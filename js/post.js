// Bildaufbau: Spiegelung, Szene, Ambient Occlusion, Volumennebel, Leuchten, Bewegungsunschärfe, Farbstimmung
import { THREE, shared, getNoiseTex } from './gfx.js';
import { G } from './util.js';

const V3 = THREE.Vector3, NL = 4;
// Tiefe lesen und in Kameraraum umrechnen
const depthGLSL = `uniform highp sampler2D tD;uniform vec2 uNF,uTan;
float lin(vec2 u){float d=textureLod(tD,u,0.).r;return uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*d);}
vec3 vp(vec2 u,float z){return vec3((u*2.-1.)*uTan*z,-z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;

export class PostFX {
  constructor(renderer) {
    this.r = renderer; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const val = v => ({ value: v }), vec = () => val(new THREE.Vector2()), D = this.du = { tD: val(null), uNF: vec(), uTan: vec() };
    const mk = (fs, u, defines = {}) => new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 vUv;' + fs, uniforms: u, defines, depthTest: false, depthWrite: false });

    // Umgebungsverdeckung aus der Tiefe
    this.aoM = mk(`${depthGLSL}uniform vec2 px;void main(){float z=lin(vUv);if(z>70.){gl_FragColor=vec4(1.);return;}vec3 p=vp(vUv,z);
vec2 ex=vec2(px.x,0.),ey=vec2(0.,px.y);vec3 a=vp(vUv+ex,lin(vUv+ex))-p,b=p-vp(vUv-ex,lin(vUv-ex)),c=vp(vUv+ey,lin(vUv+ey))-p,d=p-vp(vUv-ey,lin(vUv-ey));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
const float R=.95;float rad=min(R/(z*2.*uTan.y),.16),ph=ign(gl_FragCoord.xy)*6.2832,s=0.;for(int i=0;i<AO;i++){float k=(float(i)+.5)/float(AO),w=float(i)*2.39996+ph;vec2 o=vec2(cos(w)*uTan.y/uTan.x,sin(w))*rad*k,u=vUv+o;vec3 v=vp(u,lin(u))-p;float vv=dot(v,v),f=max(R*R-vv,0.);s+=f*f*f*max((dot(v,n)-.012-z*.003)/(vv+.02),0.);}
float ao=max(0.,1.-s*4.6/(R*R*R*R*R*R*float(AO)));gl_FragColor=vec4(mix(ao,1.,smoothstep(45.,70.,z)));}`, { ...D, px: vec() }, { AO: 10 });

    // Volumennebel: Sonnenstrahlen durch die Schattenkarte, dazu Lichthöfe der Lampen
    this.volM = mk(`${depthGLSL}precision highp sampler2DShadow;uniform sampler2DShadow tS;uniform sampler2D tN;uniform mat4 uCW,uSM;uniform float uSh,uDen,uY,uTime,uGlow;uniform vec3 uSun,uSunC,uAmb,uLC[${NL}];uniform vec4 uLP[${NL}];
void main(){float z=min(lin(vUv),900.);vec3 rv=vp(vUv,1.);float len=length(rv);vec3 rd=normalize((uCW*vec4(rv,0.)).xyz),ro=uCW[3].xyz;float zm=z*len,tm=min(zm,85.),dt=tm/float(VS),j=ign(gl_FragCoord.xy),T=1.;vec3 L=vec3(0.);
float cs=dot(rd,uSun),ph=.045+.055*pow(max(0.,1.45-1.2*cs),-1.5)*1.3;
if(uDen>0.)for(int i=0;i<VS;i++){vec3 p=ro+rd*(float(i)+j)*dt;vec2 w=p.xz+vec2(uTime*.55,uTime*.2);float n=textureLod(tN,w*.011+p.y*.013,0.).r*.7+textureLod(tN,w*.037-p.y*.03,0.).a*.6;float d=uDen*exp(-max(p.y-uY,0.)*.11)*max(0.,n*2.4-.75);
float sh=1.;if(uSh>0.){vec4 q=uSM*vec4(p,1.);if(all(greaterThan(q.xyz,vec3(.01)))&&all(lessThan(q.xyz,vec3(.99))))sh=texture(tS,vec3(q.xy,q.z-.001));}
float a=exp(-d*dt);L+=T*(1.-a)*(uSunC*ph*sh*6.+uAmb);T*=a;}
for(int i=0;i<${NL};i++){if(uLP[i].w<=0.)continue;vec3 q=ro-uLP[i].xyz;float b=dot(rd,q),h=sqrt(max(dot(q,q)-b*b,.05));float g=(atan((min(zm,60.)+b)/h)-atan(b/h))/h;L+=uLC[i]*g*uGlow*smoothstep(uLP[i].w,uLP[i].w*.2,h);}
gl_FragColor=vec4(min(L,vec3(6.)),T);}`, { ...D, tS: val(null), tN: val(getNoiseTex()), uCW: val(new THREE.Matrix4()), uSM: val(new THREE.Matrix4()), uSh: val(0), uDen: val(0), uY: val(0), uTime: shared.uTime, uGlow: val(0), uSun: val(new V3()), uSunC: val(new THREE.Color()), uAmb: val(new THREE.Color()), uLC: val(Array.from({ length: NL }, () => new THREE.Color())), uLP: val(Array.from({ length: NL }, () => new THREE.Vector4())) }, { VS: 12 });

    // Kantenschonendes Glätten für AO und Nebel
    this.bil = mk(`${depthGLSL}uniform sampler2D t;uniform vec2 d;void main(){float z=lin(vUv),w=1.;vec4 c=texture2D(t,vUv);for(int i=1;i<=3;i++)for(int s=0;s<2;s++){vec2 u=vUv+d*float(i)*(s==0?1.:-1.);float k=(1.-float(i)*.2)*max(0.,1.-abs(lin(u)-z)/(z*.06+.05));c+=texture2D(t,u)*k;w+=k;}gl_FragColor=c/w;}`, { ...D, t: val(null), d: vec() });

    this.bright = mk('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);vec3 s=min(texture2D(t,vUv+o*px).rgb,vec3(12.));float k=1./(1.+max(s.r,max(s.g,s.b))*.35);c+=s*k;w+=k;}c/=w;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,1.7,l),1.);}', { t: val(null), px: vec() });
    this.blur = mk('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { t: val(null), d: vec() });

    // Zusammensetzen
    this.comp = mk(`${depthGLSL}uniform sampler2D t,b1,b2,b3,tAO,tV;uniform float bloom,hurt,expo,under,uAO,uVol,uMB;uniform vec3 tint,uPl;uniform mat4 uCW,uPrev;
void main(){vec3 c=texture2D(t,vUv).rgb;
if(uMB>0.){float z=lin(vUv);vec3 w=(uCW*vec4(vp(vUv,z),1.)).xyz;vec4 q=uPrev*vec4(w,1.);vec2 v=q.w>0.?(vUv-(q.xy/q.w*.5+.5))*uMB:vec2(0.);v*=smoothstep(1.1,2.2,length(w-uPl));float l=length(v);if(l>.0016){v*=min(1.,.022/l);float k=1.,j=ign(gl_FragCoord.xy)-.5;for(int i=0;i<MB;i++){vec2 u=vUv+v*((float(i)+.5+j)/float(MB)-.5);float s=step(z*.75,lin(u));c+=textureLod(t,u,0.).rgb*s;k+=s;}c/=k;}}
if(uAO>0.){float a=texture2D(tAO,vUv).r,l=max(c.r,max(c.g,c.b));c*=mix(vec3(1.),mix(vec3(a),vec3(1.),vec3(.05,.03,.08)*a),uAO*(1.-smoothstep(.7,1.8,l)*.75));}
if(uVol>0.){vec4 f=texture2D(tV,vUv);c=c*f.a+f.rgb;}
c+=bloom*(texture2D(b1,vUv).rgb*.5+texture2D(b2,vUv).rgb*.5+texture2D(b3,vUv).rgb*.34);c*=expo*tint;
c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.05);
c*=mix(vec3(.95,1.,1.06),vec3(1.035,1.005,.955),smoothstep(.05,.65,l));c+=vec3(.0,.003,.009)*(1.-smoothstep(0.,.3,l));c=mix(c,c*c*(3.-2.*c),.1);
vec2 p=vUv-.5;float v=dot(p,p);c*=1.-v*.5;c=mix(c,vec3(.7,.03,.02),hurt*smoothstep(.1,.5,v));c=mix(c,c*vec3(.45,.8,1.1),under);c=pow(clamp(c,0.,1.),vec3(1./2.2));float n=fract(sin(dot(vUv,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.,1.);}`,
      { ...D, t: val(null), b1: val(null), b2: val(null), b3: val(null), tAO: val(null), tV: val(null), bloom: val(1), hurt: val(0), expo: val(0.72), under: val(0), uAO: val(0), uVol: val(0), uMB: val(0), tint: val(new THREE.Color(1, 1, 1)), uPl: shared.uPlayer, uCW: val(new THREE.Matrix4()), uPrev: val(new THREE.Matrix4()) }, { MB: 6 });

    this.on = true; this.samples = 4; this.q = {}; this.cut = 0; this.frame = 0; this.blurAmt = 1;
    this.mCam = new THREE.PerspectiveCamera(); this.pvp = new THREE.Matrix4(); this.ppos = new V3(); this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.black.needsUpdate = true; shared.tRef.value = this.black;
    this.v = [new V3(), new V3(), new V3(), new V3()]; this.pl = new THREE.Plane(); this.v4 = new THREE.Vector4(); this.q4 = new THREE.Vector4(); this.ref = 0; this.seeW = 0;
  }
  // Grafikstufe: ao = Proben, vol = Schritte, ref = Auflösung der Spiegelung, mb = Proben der Bewegungsunschärfe
  quality(q) {
    this.q = q; this.on = !!q.bloom; this.samples = q.aa; this.cut = 0;
    for (const [m, k, n] of [[this.aoM, 'AO', q.ao], [this.volM, 'VS', q.vol], [this.comp, 'MB', q.mb]]) if (n && m.defines[k] !== n) { m.defines[k] = n; m.needsUpdate = true; }
  }
  has(k) { return this.on && !!this.q[k] && !(this.cut > 0 && k === 'ref') && !(this.cut > 1 && k === 'ao'); }
  size(w, h) {
    const mk = (a, b, o = {}) => new THREE.WebGLRenderTarget(Math.max(2, a | 0), Math.max(2, b | 0), { type: THREE.HalfFloatType, depthBuffer: false, ...o }), T = this.T || {};
    this.main?.depthTexture?.dispose(); this.main?.dispose(); for (const k in T) T[k].dispose(); this.T = {}; this.ref = 0;
    const o = { depthBuffer: true, samples: this.samples }; if (this.on) { o.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); o.depthTexture.minFilter = o.depthTexture.magFilter = THREE.NearestFilter; }
    this.main = mk(w, h, o); this.w = w; this.h = h; if (!this.on) return; const t = this.T;
    t.a = mk(w / 4, h / 4); t.b = mk(w / 4, h / 4); t.c = mk(w / 10, h / 10); t.d = mk(w / 10, h / 10); t.e = mk(w / 24, h / 24); t.f = mk(w / 24, h / 24);
    if (this.q.ao) { const u8 = { type: THREE.UnsignedByteType }; t.ao = mk(w / 2, h / 2, u8); t.ao2 = mk(w / 2, h / 2, u8); }
    if (this.q.vol) { t.v = mk(w / 3, h / 3); t.v2 = mk(w / 3, h / 3); }
    if (this.q.ref) t.r = mk(w * this.q.ref, h * this.q.ref, { depthBuffer: true });
  }
  pass(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }

  // Welche ebene Fläche spiegelt gerade: Wasser auf Höhe 0 oder Pfützen auf Höhe der Figur?
  plane(W, cam) {
    if (!W || !this.has('ref')) return null; if (W.isDungeon) return { y: 0, w: 0 };
    const liq = W.def.liquid, can = liq && liq !== 'lava';
    if (can && this.frame % 12 === 0) { // liegt Wasser im Blickfeld?
      const [d, s] = this.v, c = cam.position; cam.getWorldDirection(d); d.y = 0; d.normalize(); this.seeW = 0; s.set(-d.z, 0, d.x);
      for (let r = 4; r < 150 && !this.seeW; r *= 1.5) for (let a = -2; a < 3; a++) { const k = a * 0.34 * r; if (W.hRaw(c.x + d.x * r + s.x * k, c.z + d.z * r + s.z * k) < -0.05) { this.seeW = 1; break; } }
    }
    const P = shared.uPlayer.value, gy = P.y > -50 ? P.y : 0;
    if (can && this.seeW && !(shared.uWet.value > 0.3 && gy > 6)) return { y: 0, w: 1 };
    return shared.uWet.value > 0.12 && P.y > -50 ? { y: W.terrain(P.x, P.z), w: 0 } : null;
  }
  mirror(scene, cam, W) {
    const pl = this.plane(W, cam), tgt = pl ? 1 : 0; this.ref += (tgt - this.ref) * 0.12; if (!pl || cam.position.y < pl.y + 0.05) { shared.uRefA.value = 0; if (!pl) this.ref = 0; return false; }
    const s = shared; if (this.q.refSkip && this.frame % 2 && s.tRef.value !== this.black) { s.uRefA.value = this.ref; return false; }
    const m = this.mCam, [d, p, n, up] = this.v, y = pl.y; cam.getWorldDirection(d); up.set(0, 1, 0).applyQuaternion(cam.quaternion); p.copy(cam.position); p.y = 2 * y - p.y; d.y *= -1; up.y *= -1;
    m.position.copy(p); m.up.copy(up); m.lookAt(n.copy(p).add(d)); m.near = cam.near; m.far = cam.far; m.updateMatrixWorld(); m.projectionMatrix.copy(cam.projectionMatrix);
    s.uRefM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
    // Alles unter der Spiegelebene abschneiden
    this.pl.setFromNormalAndCoplanarPoint(n.set(0, 1, 0), d.set(0, y - 0.06, 0)).applyMatrix4(m.matrixWorldInverse); const c = this.v4.set(this.pl.normal.x, this.pl.normal.y, this.pl.normal.z, this.pl.constant), e = m.projectionMatrix.elements, q = this.q4.set((Math.sign(c.x) + e[8]) / e[0], (Math.sign(c.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    c.multiplyScalar(2 / c.dot(q)); e[2] = c.x; e[6] = c.y; e[10] = c.z + 1; e[14] = c.w; m.projectionMatrixInverse.copy(m.projectionMatrix).invert();
    const eye = s.uEye.value; s.uEye.value = 0; s.tRef.value = this.black; s.uRefA.value = 0; this.r.setRenderTarget(this.T.r); this.r.clear(); this.r.render(scene, m); s.uEye.value = eye;
    s.tRef.value = this.T.r.texture; s.uRefY.value = y; s.uRefW.value = pl.w; s.uRefA.value = this.ref; return true;
  }
  fog(W, cam) {
    const u = this.volM.uniforms, sun = W.sun, sh = sun?.shadow?.map?.depthTexture, P = shared.uPlayer.value; u.uCW.value.copy(cam.matrixWorld); u.uSh.value = sh && this.r.shadowMap.enabled ? 1 : 0; u.tS.value = u.uSh.value ? sh : null;
    if (sun) {
      const wi = W.wI || 0, lo = 1 - Math.min(1, Math.max(0, shared.uSunD.value.y * 1.6)); u.uSM.value.copy(sun.shadow.matrix); u.uSun.value.copy(shared.uSunD.value); u.uSunC.value.copy(sun.color).multiplyScalar(sun.intensity * 0.25 * (G.night > 0.6 ? 0.5 : 1)); u.uAmb.value.copy(W.fog.color).multiplyScalar(0.75);
      u.uDen.value = (0.0018 + lo * 0.0028 + wi * 0.005) / Math.max(0.35, W.fogMul || 1); const gy = P.y > -50 ? P.y : W.terrain(cam.position.x, cam.position.z); this.fy = this.fy === undefined || Math.abs(this.fy - gy) > 30 ? gy : this.fy + (gy - this.fy) * 0.03; u.uY.value = this.fy; u.uGlow.value = 0.0026 * (G.night || 0) * (1 + wi * 0.5);
    } else { u.uSun.value.set(0, 1, 0); u.uSunC.value.setRGB(0, 0, 0); u.uAmb.value.copy(W.fog.color).multiplyScalar(1.6); u.uDen.value = 0.014; u.uY.value = 0; u.uGlow.value = 0.0034; }
    let i = 0; for (const l of W.pl || []) { if (i >= NL) break; if (l.intensity < 0.05) continue; u.uLP.value[i].set(l.position.x, l.position.y, l.position.z, l.distance || 15); u.uLC.value[i++].copy(l.color).multiplyScalar(l.intensity); } for (; i < NL; i++) u.uLP.value[i].w = 0;
  }
  render(scene, cam) {
    const r = this.r, W = G.world, T = this.T, u = this.comp.uniforms, D = this.du; this.frame++; cam.layers.enable(1);
    const did = this.mirror(scene, cam, W); r.shadowMap.autoUpdate = !did; r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); r.shadowMap.autoUpdate = true;
    u.t.value = this.main.texture; u.bloom.value = this.on ? 1 : 0; u.uAO.value = u.uVol.value = u.uMB.value = 0;
    if (this.on) {
      D.tD.value = this.main.depthTexture; D.uNF.value.set(cam.near, cam.far); const ty = Math.tan(cam.fov * Math.PI / 360); D.uTan.value.set(ty * cam.aspect, ty);
      const sm = (a, b) => { const q = this.bil.uniforms; q.t.value = a.texture; q.d.value.set(1 / a.width, 0); this.pass(this.bil, b); q.t.value = b.texture; q.d.value.set(0, 1 / a.height); this.pass(this.bil, a); };
      if (this.has('ao')) { this.aoM.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.aoM, T.ao); sm(T.ao, T.ao2); u.tAO.value = T.ao.texture; u.uAO.value = 0.85; }
      if (W && this.has('vol')) { this.fog(W, cam); this.pass(this.volM, T.v); sm(T.v, T.v2); u.tV.value = T.v.texture; u.uVol.value = 1; }
      this.bright.uniforms.t.value = this.main.texture; this.bright.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.bright, T.a);
      const bl = (a, b, x, y) => { this.blur.uniforms.t.value = a.texture; this.blur.uniforms.d.value.set(x / a.width, y / a.height); this.pass(this.blur, b); };
      bl(T.a, T.b, 1, 0); bl(T.b, T.a, 0, 1); bl(T.a, T.c, 1.6, 0); bl(T.c, T.d, 0, 1.6); bl(T.d, T.c, 1.8, 0); bl(T.c, T.d, 0, 1.8); bl(T.d, T.e, 1.5, 0); bl(T.e, T.f, 0, 1.5); u.b1.value = T.a.texture; u.b2.value = T.d.texture; u.b3.value = T.f.texture;
      // Bewegungsunschärfe aus der Kamerabewegung, unabhängig von der Bildrate
      const now = performance.now(), ms = now - (this.pt || 0), jump = this.ppos.distanceTo(cam.position) > 2.5 || ms > 120; this.pt = now; u.uCW.value.copy(cam.matrixWorld); u.uPrev.value.copy(this.pvp); if (this.has('mb') && this.blurAmt && !jump) u.uMB.value = 0.45 * Math.min(1.5, 16.7 / Math.max(ms, 8));
      this.pvp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.ppos.copy(cam.position);
    }
    this.pass(this.comp, null);
  }
}
