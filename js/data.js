// Alle Spielinhalte als Daten: Welten, Gegenstände, Rezepte, Gegner, Gebäude, Upgrades, Karten, Quests

// ───────────────────────── Welten ─────────────────────────
// Landmarken: [typ, x, z, name, extra]
export const WORLDS = {
  green: {
    n: 'Greenlands', sub: 'Die Startwelt', order: 0, seed: 4711, relief: 'green', liquid: 'water',
    pal: { low: 0x5b8a36, high: 0x86a648, sand: 0xe3cf94, rock: 0x8d8a80, rock2: 0x6b675f, path: 0xb58a55, snow: 0xf3f8ff, tip: 0xc4d272, snowH: 74 },
    sky: { top: 0x2f7fd8, mid: 0x77bff0, hor: 0xcfe9ee, sun: 0xfff0cf, ntop: 0x070d2b, nmid: 0x14255a, nhor: 0x27457a, amb: 0xbfdcf2, gnd: 0x7a8f4a },
    fog: [110, 620], weather: ['klar', 'klar', 'klar', 'regen', 'nebel', 'gewitter'], grass: 1, music: 0,
    flora: [['eiche', 950], ['kiefer', 1150], ['birke', 330], ['busch', 420], ['fels', 420], ['eisenerz', 150], ['kristall', 46], ['leuchtpilz', 210], ['faserpflanze', 300]],
    enemies: ['schleim', 'wolf', 'keiler'], night: ['schatten'], big: 'troll', boss: 'waldkoloss', animals: ['hirsch', 'hase', 'schaf'],
    pets: ['fuchs', 'eule'], comp: 'mira', mul: [1, 1, 1],
    lm: [
      ['camp', -70, 330, 'Strandlager'], ['village', 95, 205, 'Eichenhain'], ['city', -290, 60, 'Verlassene Stadt Arkona'],
      ['temple', 260, -175, 'Tempel der Wurzeln', { battle: 'morwen' }], ['cave', -165, -235, 'Tropfsteinhöhle', { dg: 'g1' }], ['lab', -395, -95, 'Labor Sieben', { dg: 'g2' }],
      ['ruin', 390, 70, 'Moosgruft', { dg: 'g3' }], ['arena', 10, 30, 'Runenkreis', { battle: 'ranger' }], ['boss', 65, -355, 'Lichtung des Kolosses'],
      ['portal', -40, 120, 'Uraltes Portal am Hain'], ['portal', 405, -290, 'Uraltes Portal der Klippen'], ['waterfall', 175, -60, 'Silberfall'],
      ['tower', -230, 250, 'Alter Wachturm'], ['hand', -440, 190, 'Die steinerne Hand'], ['wreck', 130, 425, 'Wrack der Morgenröte'],
    ],
    lake: [[165, 15, 62], [-150, 165, 40], [-330, -230, 46]], rivers: [[[165, 15], [215, 120], [190, 260], [250, 380], [260, 560]], [[-150, 165], [-190, 300], [-330, 400], [-420, 560]]],
  },
  lava: {
    n: 'Lavaland', sub: 'Die Feuerwelt', order: 1, seed: 9012, relief: 'lava', liquid: 'lava',
    pal: { low: 0x4a3530, high: 0x5d443b, sand: 0x2b2024, rock: 0x4a3c3e, rock2: 0x2a2126, path: 0x81604c, snow: 0x6b4f4a, tip: 0xc9743a, snowH: 999 },
    sky: { top: 0x3a1520, mid: 0x9c3a22, hor: 0xe97b38, sun: 0xffb37a, ntop: 0x10060f, nmid: 0x3a0f18, nhor: 0x8a2c18, amb: 0xe09a80, gnd: 0x8a3a20 },
    fog: [70, 470], weather: ['klar', 'asche', 'asche', 'funken'], grass: 0.25, music: 1, heat: 1,
    flora: [['aschebaum', 420], ['fels', 520], ['obsidianfels', 260], ['glutader', 190], ['schwefelstein', 170], ['eisenerz', 160], ['kristall', 60], ['feuerkraut', 260]],
    enemies: ['gluthund', 'lavaschleim', 'feuerkaefer'], night: ['glutgeist'], big: 'feuergolem', boss: 'magmakoloss', animals: ['echse'],
    pets: ['salamander', 'glutfink'], comp: 'brann', mul: [2.3, 1.45, 2],
    lm: [
      ['camp', 20, 390, 'Aschestrand'], ['village', -150, 235, 'Schmiedehort'], ['city', 250, 150, 'Versunkene Gießerei'],
      ['temple', -40, -290, 'Flammentempel', { battle: 'ignaroth' }], ['cave', -330, 30, 'Magmagrotte', { dg: 'l1' }], ['lab', 335, -110, 'Labor Glut', { dg: 'l2' }],
      ['ruin', -260, -230, 'Gruft der Asche', { dg: 'l3' }], ['arena', 110, 285, 'Glutkreis', { battle: 'schmiede' }], ['boss', 235, -310, 'Krater des Kolosses'],
      ['portal', -340, 320, 'Uraltes Portal im Aschefeld'], ['tower', 365, 300, 'Ausguck der Schmiede'], ['hand', 0, 130, 'Verbrannte Hand'],
    ],
    lake: [[70, 40, 55], [-210, -80, 46], [230, 20, 36]], rivers: [[[0, -110], [70, 40], [60, 200], [190, 420], [230, 590]], [[-60, -110], [-210, -80], [-250, 130], [-420, 250], [-590, 300]]],
  },
  frost: {
    n: 'Frostworld', sub: 'Die Eiswelt', order: 2, seed: 3377, relief: 'frost', liquid: 'ice',
    pal: { low: 0xdfeefa, high: 0xf6fbff, sand: 0xbcd8ea, rock: 0x7f9ab5, rock2: 0x4f6c8d, path: 0xa9bccb, snow: 0xffffff, tip: 0xffffff, snowH: 30 },
    sky: { top: 0x2a5fa8, mid: 0x86bfe6, hor: 0xdcebf5, sun: 0xffeedd, ntop: 0x040a22, nmid: 0x0d2350, nhor: 0x1f4a78, amb: 0xc4dcf5, gnd: 0x9ab8d8 },
    fog: [80, 520], weather: ['klar', 'schnee', 'schnee', 'schneesturm'], grass: 0.1, music: 2, cold: 1, aurora: 1,
    flora: [['schneekiefer', 1300], ['fels', 380], ['eiszapfen', 320], ['frosterz', 210], ['eisenerz', 120], ['kristall', 90], ['frostbeere', 260]],
    enemies: ['frostwolf', 'eisschleim', 'eisspinne'], night: ['frostgeist'], big: 'eisgolem', boss: 'eisdrache', animals: ['rentier', 'hase'],
    pets: ['schneeluchs', 'eisdrachling'], comp: 'yuki', mul: [4, 1.95, 3.2],
    lm: [
      ['camp', -60, 400, 'Treibeislager'], ['village', 130, 230, 'Nordwacht'], ['city', -250, 150, 'Erfrorene Stadt'],
      ['temple', 30, -300, 'Tempel des ewigen Winters', { battle: 'frostkoenigin' }], ['cave', 310, -70, 'Kristalleishöhle', { dg: 'f1' }], ['lab', -380, -60, 'Labor Null', { dg: 'f2' }],
      ['ruin', -210, -240, 'Gruft der Stille', { dg: 'f3' }], ['arena', -40, 190, 'Eiskreis', { battle: 'eisjaeger' }], ['boss', 280, -300, 'Drachenhorst'],
      ['portal', 380, 130, 'Uraltes Portal im Gletscher'], ['tower', -400, 290, 'Vereister Leuchtturm'], ['hand', 170, 20, 'Hand im Eis'], ['waterfall', -90, -60, 'Gefrorener Fall'],
    ],
    lake: [[-95, 25, 70], [230, 110, 50], [-320, 20, 40]], rivers: [[[-95, 25], [-150, 260], [-200, 400], [-220, 580]]],
  },
  tech: {
    n: 'Techworld', sub: 'Die Maschinenwelt', order: 3, seed: 2084, relief: 'tech', liquid: 'coolant',
    pal: { low: 0x39466b, high: 0x4c5a86, sand: 0x2c3658, rock: 0x3b4468, rock2: 0x242b48, path: 0x6f7fa8, snow: 0x8aa0d8, tip: 0x4de0e6, snowH: 999 },
    sky: { top: 0x1b2a6e, mid: 0x5a62c8, hor: 0xe09ad0, sun: 0xffd9f0, ntop: 0x060620, nmid: 0x1b1a58, nhor: 0x6a3a9a, amb: 0xaab4f0, gnd: 0x4a4a90 },
    fog: [90, 540], weather: ['klar', 'klar', 'neonregen', 'emp'], grass: 0.3, music: 3,
    flora: [['leitungsbaum', 620], ['schrotthaufen', 380], ['serverturm', 260], ['plasmazelle', 170], ['eisenerz', 120], ['kristall', 110], ['neonpilz', 260]],
    enemies: ['drohne', 'wachbot', 'sprungmine'], night: ['glitch'], big: 'mech', boss: 'omega', animals: ['putzbot'],
    pets: ['minibot', 'neonkatze'], comp: 'bit', mul: [6.2, 2.5, 4.6],
    lm: [
      ['camp', 40, 400, 'Andockstelle 9'], ['village', -120, 220, 'Schaltkreis'], ['city', 190, 90, 'Neon-Stadt Veyra'],
      ['temple', 0, -310, 'Kern-Kathedrale', { battle: 'nexus' }], ['cave', -330, -40, 'Kabelschacht', { dg: 't1' }], ['lab', 370, -90, 'Labor Omega', { dg: 't2' }],
      ['ruin', -240, -260, 'Datengruft', { dg: 't3' }], ['arena', 90, 260, 'Simulationsring', { battle: 'hacker' }], ['boss', 270, -310, 'Fabrikhof'],
      ['portal', -370, 250, 'Uraltes Portal im Schrottfeld'], ['tower', 390, 260, 'Funkturm'], ['hand', -130, 20, 'Hand des Titanen'],
    ],
    lake: [[-20, 90, 45], [-250, 90, 44], [210, -120, 50]], rivers: [[[-20, 90], [20, 250], [-60, 420], [-40, 590]]],
  },
  lost: {
    n: 'Die Verlorene Welt', sub: 'Jenseits aller Karten', order: 4, seed: 7777, relief: 'lost', liquid: 'aether',
    pal: { low: 0x4f7a86, high: 0x77a79f, sand: 0xcdb7e0, rock: 0x77659a, rock2: 0x453a68, path: 0xb39ad0, snow: 0xe8d8ff, tip: 0xc8a0ff, snowH: 70 },
    sky: { top: 0x1a1350, mid: 0x6a3fb0, hor: 0xf0a8d8, sun: 0xffe0ff, ntop: 0x06031c, nmid: 0x25105a, nhor: 0x7a3a9a, amb: 0xcdb4f2, gnd: 0x5a4a90 },
    fog: [90, 540], weather: ['klar', 'sternregen', 'nebel'], grass: 0.9, music: 4, aurora: 1,
    flora: [['astralbaum', 900], ['fels', 360], ['kristall', 260], ['sternsplitter', 220], ['leuchtpilz', 420]],
    enemies: ['schatten', 'astralwolf', 'irrlicht'], night: ['glitch'], big: 'astralgolem', boss: 'vergessener3d', animals: ['hirsch'],
    pets: ['sternfuchs'], comp: null, mul: [10, 3.2, 7],
    lm: [
      ['camp', 0, 390, 'Ankunft'], ['village', 130, 200, 'Zuflucht der Verlorenen'], ['city', -240, 90, 'Die erste Stadt'],
      ['temple', 0, -290, 'Thron des Vergessenen', { battle: 'vergessener' }], ['cave', -330, -120, 'Sternengrotte', { dg: 'x1' }], ['lab', 340, 20, 'Labor Ursprung', { dg: 'x2' }],
      ['ruin', -200, -270, 'Gruft der Zeit', { dg: 'x3' }], ['arena', -60, 200, 'Sternenkreis', { battle: 'spiegel' }], ['boss', 260, -270, 'Ebene des Nichts'],
      ['portal', 390, 270, 'Herz der Portale'], ['tower', -390, 270, 'Turm ohne Schatten'], ['hand', 120, -40, 'Die offene Hand'], ['waterfall', -110, -60, 'Sternenfall'],
    ],
    lake: [[-120, 10, 56], [220, 90, 46]], rivers: [[[-120, 10], [-150, 220], [-240, 420], [-260, 590]]],
  },
};
export const WORLD_IDS = Object.keys(WORLDS);

// Vorkommen in der Welt: was es gibt, womit man es abbaut, wie hart es ist
export const FLORA = {
  eiche: { n: 'Eiche', tool: 'axe', hp: 30, tier: 0, drop: [['holz', 7, 10], ['faser', 0, 2]], r: 0.75, h: 9, tree: 1 },
  kiefer: { n: 'Kiefer', tool: 'axe', hp: 26, tier: 0, drop: [['holz', 6, 9]], r: 0.6, h: 11, tree: 1 },
  birke: { n: 'Birke', tool: 'axe', hp: 20, tier: 0, drop: [['holz', 5, 7], ['faser', 1, 2]], r: 0.4, h: 8, tree: 1 },
  aschebaum: { n: 'Aschebaum', tool: 'axe', hp: 46, tier: 1, drop: [['holz', 7, 10], ['kohle', 1, 3]], r: 0.6, h: 7, tree: 1 },
  schneekiefer: { n: 'Schneekiefer', tool: 'axe', hp: 60, tier: 1, drop: [['holz', 8, 11]], r: 0.6, h: 11, tree: 1 },
  leitungsbaum: { n: 'Leitungsbaum', tool: 'axe', hp: 84, tier: 2, drop: [['holz', 6, 9], ['schrott', 2, 4]], r: 0.55, h: 9, tree: 1 },
  astralbaum: { n: 'Astralbaum', tool: 'axe', hp: 120, tier: 2, drop: [['holz', 9, 13], ['faser', 2, 4]], r: 0.7, h: 10, tree: 1 },
  busch: { n: 'Beerenbusch', tool: null, hp: 1, drop: [['beere', 2, 5], ['faser', 1, 2]], r: 0, h: 1.2 },
  faserpflanze: { n: 'Faserpflanze', tool: null, hp: 1, drop: [['faser', 3, 5]], r: 0, h: 1 },
  feuerkraut: { n: 'Feuerkraut', tool: null, hp: 1, drop: [['feuerkraut', 1, 3], ['faser', 1, 2]], r: 0, h: 1 },
  frostbeere: { n: 'Frostbeere', tool: null, hp: 1, drop: [['beere', 2, 4], ['faser', 1, 2]], r: 0, h: 1 },
  leuchtpilz: { n: 'Leuchtpilz', tool: null, hp: 1, drop: [['pilz', 1, 3]], r: 0, h: 1.1, glow: 1 },
  neonpilz: { n: 'Neonpilz', tool: null, hp: 1, drop: [['pilz', 2, 3], ['faser', 1, 2]], r: 0, h: 1.1, glow: 1 },
  fels: { n: 'Fels', tool: 'pick', hp: 26, tier: 0, drop: [['stein', 6, 9]], r: 1.2, h: 2 },
  eisenerz: { n: 'Eisenader', tool: 'pick', hp: 40, tier: 1, drop: [['eisen', 3, 5], ['stein', 2, 4]], r: 1.1, h: 2 },
  kristall: { n: 'Kristall', tool: 'pick', hp: 52, tier: 2, drop: [['kristall', 2, 3]], r: 0.9, h: 2.4, glow: 1 },
  obsidianfels: { n: 'Obsidian', tool: 'pick', hp: 90, tier: 2, drop: [['obsidian', 3, 5]], r: 1.1, h: 2.2 },
  glutader: { n: 'Glutader', tool: 'pick', hp: 100, tier: 2, drop: [['glutstein', 2, 4], ['kohle', 1, 2]], r: 1, h: 2, glow: 1 },
  schwefelstein: { n: 'Schwefelstein', tool: 'pick', hp: 60, tier: 1, drop: [['schwefel', 2, 4]], r: 0.9, h: 1.6 },
  eiszapfen: { n: 'Eissäule', tool: 'pick', hp: 90, tier: 2, drop: [['ewigeis', 3, 5]], r: 0.9, h: 3, glow: 1 },
  frosterz: { n: 'Mythrilader', tool: 'pick', hp: 130, tier: 3, drop: [['mythril', 2, 4]], r: 1.1, h: 2 },
  schrotthaufen: { n: 'Schrotthaufen', tool: 'pick', hp: 120, tier: 2, drop: [['schrott', 4, 7], ['eisen', 0, 2]], r: 1.2, h: 1.6 },
  serverturm: { n: 'Serverturm', tool: 'pick', hp: 160, tier: 3, drop: [['chip', 2, 3], ['schrott', 1, 2]], r: 0.9, h: 2.6, glow: 1 },
  plasmazelle: { n: 'Plasmazelle', tool: 'pick', hp: 200, tier: 4, drop: [['plasma', 2, 3]], r: 0.9, h: 2, glow: 1 },
  sternsplitter: { n: 'Sternsplitter', tool: 'pick', hp: 260, tier: 4, drop: [['sternenstaub', 2, 4]], r: 1, h: 2.4, glow: 1 },
};

// ───────────────────────── Gegenstände ─────────────────────────
// c: Kategorie (mat, food, axe, pick, melee, ranged, armor, special), v: Verkaufspreis, m: Modell fürs Icon
const mat = (n, v, m, d) => ({ n, c: 'mat', v, m, d });
export const ITEMS = {
  holz: mat('Holz', 1, ['log', 0xa9713d], 'Grundstoff für fast alles.'), stein: mat('Stein', 2, ['ore', 0x9a968c], 'Robust und überall zu finden.'),
  faser: mat('Fasern', 1, ['bundle', 0x9cc44e], 'Für Seile, Stoffe und Bögen.'), eisen: mat('Eisen', 7, ['ingot', 0xc8cdd6], 'Solides Metall für bessere Ausrüstung.'),
  kristall: mat('Kristalle', 28, ['crystal', 0xb26bff], 'Gespeicherte Magie. Das Herz jedes Portals.'), kohle: mat('Kohle', 3, ['ore', 0x35323a], 'Brennstoff aus Lavaland.'),
  leder: mat('Leder', 5, ['pelt', 0xa8693a], 'Von Tieren und Keilern.'), schleimkern: mat('Schleimkern', 6, ['orb', 0x7be05a], 'Wabbelig. Alchemisten lieben ihn.'),
  obsidian: mat('Obsidian', 9, ['ore', 0x3a2b52], 'Glasharter Stein aus Lavaland.'), glutstein: mat('Glutstein', 14, ['crystal', 0xff7a2a], 'Glüht ewig nach.'), schwefel: mat('Schwefel', 6, ['ore', 0xe8d040], 'Riecht, wie er aussieht.'),
  feuerkraut: mat('Feuerkraut', 4, ['herb', 0xff6a3a], 'Wärmt von innen.'), ewigeis: mat('Ewiges Eis', 12, ['crystal', 0x8fe4ff], 'Schmilzt nicht einmal in Lava.'), mythril: mat('Mythril', 20, ['ingot', 0x8fd8ff], 'Leicht wie Schnee, hart wie Stahl.'),
  schrott: mat('Schrott', 5, ['gear', 0x9a8f86], 'Die Maschinen lassen viel zurück.'), chip: mat('Chips', 22, ['chip', 0x3fe0c0], 'Denkende Steine aus Techworld.'), plasma: mat('Plasma', 30, ['orb', 0x46f0ff], 'Pure Energie im Glas.'),
  sternenstaub: mat('Sternenstaub', 45, ['crystal', 0xffe08a], 'Fiel aus der Verlorenen Welt.'), essenz: mat('Schattenessenz', 12, ['orb', 0x7a4bd0], 'Nur Nachtwesen tragen sie in sich.'),
  waldherz: mat('Herz des Waldes', 250, ['heart', 0x58d868], 'Vom Waldkoloss. Schlägt noch.'), magmaherz: mat('Magmaherz', 400, ['heart', 0xff5a2a], 'Vom Magmakoloss.'),
  drachenherz: mat('Drachenherz', 600, ['heart', 0x6fd6ff], 'Vom Eisdrachen.'), omegakern: mat('Omega-Kern', 800, ['heart', 0xff4bd0], 'Der Antrieb des Omega-Mechs.'), leere: mat('Splitter der Leere', 999, ['heart', 0x9a5bff], 'Vom Vergessenen.'),
  weizen: mat('Weizen', 3, ['bundle', 0xe8c04a], 'Von deiner eigenen Farm.'),

  beere: { n: 'Beeren', c: 'food', v: 1, m: ['berries', 0xd8344a], d: 'Ein schneller Snack.', eat: { f: 12, h: 4 } },
  pilz: { n: 'Leuchtpilz', c: 'food', v: 3, m: ['mushroom', 0x49e0d0], d: 'Leuchtet im Magen weiter.', eat: { f: 10, h: 6 } },
  fleisch: { n: 'Rohes Fleisch', c: 'food', v: 3, m: ['meat', 0xd4605a], d: 'Gebraten viel besser.', eat: { f: 8, h: -5 } },
  braten: { n: 'Braten', c: 'food', v: 9, m: ['meat', 0x9a5528], d: 'Macht richtig satt.', eat: { f: 45, h: 25 } },
  eintopf: { n: 'Abenteurer-Eintopf', c: 'food', v: 16, m: ['bowl', 0xd88a3a], d: 'Satt und 5 Minuten lang 15 % stärker.', eat: { f: 70, h: 50, buff: ['stark', 300] } },
  brot: { n: 'Brot', c: 'food', v: 10, m: ['bread', 0xd89a4a], d: 'Aus eigenem Weizen.', eat: { f: 50, h: 20 } },
  heiltrank: { n: 'Heiltrank', c: 'food', v: 18, m: ['potion', 0xff4a5e], d: 'Heilt sofort 80 Leben.', eat: { f: 0, h: 80 } },
  waermetrank: { n: 'Wärmetrank', c: 'food', v: 18, m: ['potion', 0xffa03a], d: 'Hält 8 Minuten lang warm.', eat: { f: 2, h: 5, buff: ['warm', 480] } },
  kuehltrank: { n: 'Kühltrank', c: 'food', v: 18, m: ['potion', 0x5ac8ff], d: 'Hält 8 Minuten lang kühl.', eat: { f: 2, h: 5, buff: ['kuehl', 480] } },

  holzaxt: { n: 'Holzaxt', c: 'axe', t: 0, p: 6, v: 2, m: ['axe', 0xb08050], d: 'Besser als Zähne.' },
  steinaxt: { n: 'Steinaxt', c: 'axe', t: 1, p: 10, v: 6, m: ['axe', 0x9a968c], d: 'Der Klassiker.' },
  eisenaxt: { n: 'Eisenaxt', c: 'axe', t: 2, p: 17, v: 30, m: ['axe', 0xc8cdd6], d: 'Schneidet sauber.' },
  mythrilaxt: { n: 'Mythrilaxt', c: 'axe', t: 4, p: 38, v: 120, m: ['axe', 0x8fd8ff], d: 'Bäume fallen vor Schreck.' },
  holzhacke: { n: 'Holzhacke', c: 'pick', t: 0, p: 6, v: 2, m: ['pick', 0xb08050], d: 'Kratzt am Fels.' },
  steinhacke: { n: 'Steinhacke', c: 'pick', t: 1, p: 10, v: 6, m: ['pick', 0x9a968c], d: 'Bricht Eisenadern.' },
  eisenhacke: { n: 'Eisenhacke', c: 'pick', t: 2, p: 17, v: 30, m: ['pick', 0xc8cdd6], d: 'Bricht Kristall und Obsidian.' },
  gluthacke: { n: 'Gluthacke', c: 'pick', t: 3, p: 27, v: 80, m: ['pick', 0xff7a2a], d: 'Bricht Mythril.' },
  mythrilhacke: { n: 'Mythrilhacke', c: 'pick', t: 4, p: 40, v: 140, m: ['pick', 0x8fd8ff], d: 'Bricht einfach alles.' },

  holzschwert: { n: 'Holzschwert', c: 'melee', p: 8, v: 3, m: ['sword', 0xb08050], d: 'Aller Anfang ist stumpf.' },
  steinschwert: { n: 'Steinschwert', c: 'melee', p: 13, v: 8, m: ['sword', 0x9a968c], d: 'Schwer, aber wirkungsvoll.' },
  eisenschwert: { n: 'Eisenschwert', c: 'melee', p: 21, v: 40, m: ['sword', 0xd8dde6], d: 'Ausgewogen und scharf.' },
  glutklinge: { n: 'Glutklinge', c: 'melee', p: 36, v: 110, m: ['sword', 0xff7a2a, 1], d: 'Setzt Gegner in Brand.', el: 'fire' },
  frostklinge: { n: 'Frostklinge', c: 'melee', p: 56, v: 180, m: ['sword', 0x8fe4ff, 1], d: 'Verlangsamt Gegner.', el: 'ice' },
  plasmaklinge: { n: 'Plasmaklinge', c: 'melee', p: 84, v: 300, m: ['sword', 0x46f0ff, 1], d: 'Summt leise, trifft laut.', el: 'tech' },
  weltenklinge: { n: 'Weltenklinge', c: 'melee', p: 140, v: 2000, m: ['sword', 0xffd86a, 1], d: 'Legendär. Aus vier Herzen geschmiedet.', el: 'light', leg: 1 },
  kurzbogen: { n: 'Kurzbogen', c: 'ranged', p: 9, v: 10, m: ['bow', 0xa9713d], d: 'Trifft aus sicherer Entfernung.' },
  eisenbogen: { n: 'Verstärkter Bogen', c: 'ranged', p: 17, v: 45, m: ['bow', 0xc8cdd6], d: 'Mit Eisenbeschlägen.' },
  feuerstab: { n: 'Feuerstab', c: 'ranged', p: 30, v: 130, m: ['staff', 0xff7a2a], d: 'Schleudert Feuerbälle.', el: 'fire' },
  froststab: { n: 'Froststab', c: 'ranged', p: 47, v: 200, m: ['staff', 0x8fe4ff], d: 'Schleudert Eislanzen.', el: 'ice' },
  plasmagewehr: { n: 'Plasmawerfer', c: 'ranged', p: 70, v: 320, m: ['gun', 0x46f0ff], d: 'Aus Techworld, mit Liebe.', el: 'tech' },

  lederruestung: { n: 'Lederrüstung', c: 'armor', p: 12, v: 20, m: ['armor', 0x9a6238], d: '12 % weniger Schaden.' },
  eisenruestung: { n: 'Eisenrüstung', c: 'armor', p: 22, v: 60, m: ['armor', 0xb8c0cc], d: '22 % weniger Schaden.' },
  glutpanzer: { n: 'Glutpanzer', c: 'armor', p: 32, v: 150, m: ['armor', 0xd85a2a], d: '32 % weniger Schaden. Schützt vor Hitze.', res: 'heat' },
  frostpanzer: { n: 'Frostpanzer', c: 'armor', p: 42, v: 240, m: ['armor', 0x7fc8ee], d: '42 % weniger Schaden. Schützt vor Kälte und Hitze.', res: 'both' },
  nanopanzer: { n: 'Nanopanzer', c: 'armor', p: 54, v: 380, m: ['armor', 0x5a68d8], d: '54 % weniger Schaden. Schützt vor allem.', res: 'both' },
  fellmantel: { n: 'Fellmantel', c: 'armor', p: 15, v: 50, m: ['armor', 0xd8c8b0], d: '15 % weniger Schaden. Schützt vor Kälte.', res: 'cold' },

  gleiter: { n: 'Gleiter', c: 'special', v: 30, m: ['glider', 0xe0533a], d: 'Halte in der Luft „Springen“, um zu gleiten.' },
  runenschluessel: { n: 'Runenschlüssel', c: 'mat', v: 50, m: ['key', 0x46e6d0], d: 'Aktiviert ein uraltes Portal.' },
};
// Händlerpreise genau wie im Konzept
export const SHOP_MATS = [['holz', 50, 100], ['stein', 50, 150], ['eisen', 20, 250], ['kristall', 10, 500]];
export const SHOP_EXTRA = {
  green: [['heiltrank', 1, 60], ['brot', 2, 50], ['leder', 5, 70], ['faser', 20, 50]],
  lava: [['kuehltrank', 1, 60], ['heiltrank', 2, 110], ['kohle', 15, 90], ['glutstein', 5, 220]],
  frost: [['waermetrank', 1, 60], ['heiltrank', 3, 150], ['ewigeis', 8, 240], ['mythril', 4, 260]],
  tech: [['heiltrank', 3, 150], ['schrott', 20, 200], ['chip', 4, 280], ['plasma', 3, 300]],
  lost: [['heiltrank', 5, 220], ['sternenstaub', 3, 360], ['kristall', 10, 450], ['runenschluessel', 1, 900]],
};

// ───────────────────────── Herstellen ─────────────────────────
// ws: benötigte Werkstatt-Stufe (0 = überall)
const R = (id, cost, ws = 0, n = 1) => ({ id, cost, ws, n });
export const RECIPES = [
  R('steinaxt', { holz: 5, stein: 4 }), R('steinhacke', { holz: 5, stein: 5 }), R('steinschwert', { holz: 4, stein: 8 }), R('kurzbogen', { holz: 8, faser: 8 }),
  R('braten', { fleisch: 1, holz: 1 }), R('heiltrank', { beere: 4, pilz: 2 }), R('eintopf', { fleisch: 1, pilz: 2, beere: 3 }), R('brot', { weizen: 4 }),
  R('gleiter', { holz: 15, faser: 20 }), R('lederruestung', { leder: 6, faser: 8 }),
  R('kuehltrank', { beere: 3, pilz: 1, stein: 2 }), R('waermetrank', { feuerkraut: 2, beere: 2 }),
  R('eisenaxt', { holz: 8, eisen: 8 }, 1), R('eisenhacke', { holz: 8, eisen: 10 }, 1), R('eisenschwert', { holz: 5, eisen: 14 }, 1), R('eisenbogen', { holz: 12, eisen: 8, faser: 10 }, 1), R('eisenruestung', { eisen: 20, leder: 6 }, 1),
  R('runenschluessel', { kristall: 3, stein: 20 }, 1), R('fellmantel', { leder: 12, faser: 15 }, 1),
  R('gluthacke', { obsidian: 10, glutstein: 8 }, 2), R('glutklinge', { obsidian: 12, glutstein: 14, eisen: 8 }, 2), R('feuerstab', { holz: 12, glutstein: 14, kristall: 3 }, 2), R('glutpanzer', { obsidian: 20, glutstein: 10, leder: 8 }, 2),
  R('mythrilaxt', { mythril: 12, holz: 15 }, 3), R('mythrilhacke', { mythril: 14, holz: 12 }, 3), R('frostklinge', { mythril: 16, ewigeis: 18 }, 3), R('froststab', { ewigeis: 20, kristall: 6, mythril: 6 }, 3), R('frostpanzer', { mythril: 20, ewigeis: 12, leder: 10 }, 3),
  R('plasmaklinge', { plasma: 14, chip: 10, mythril: 8 }, 4), R('plasmagewehr', { plasma: 16, chip: 12, schrott: 20 }, 4), R('nanopanzer', { chip: 18, plasma: 10, schrott: 30 }, 4),
  R('weltenklinge', { waldherz: 1, magmaherz: 1, drachenherz: 1, omegakern: 1, sternenstaub: 20 }, 4),
];

// ───────────────────────── Upgrade-Pfade (XP) ─────────────────────────
// Werte aus dem Konzept: Laufen 100, Inventar 200, Abbauen 300, Werkzeuge 500, Doppelernte 800
const U = (id, n, d, cost, x, y, req, icon, max = 1) => ({ id, n, d, cost, x, y, req, icon, max });
export const TREES = {
  kampf: { n: 'Kampf', color: '#ff8a3c', nodes: [
    U('k_schaden', 'Scharfe Klingen', '+10 % Waffenschaden', 100, 1, 0, null, 'sword', 3), U('k_leben', 'Dickes Fell', '+20 Leben', 150, 0, 1, 'k_schaden', 'heart', 3),
    U('k_krit', 'Kritische Treffer', '+8 % Chance auf doppelten Schaden', 250, 2, 1, 'k_schaden', 'star', 3), U('k_rolle', 'Schattenrolle', 'Ausweichen kostet halb so viel Ausdauer', 300, 0, 2, 'k_leben', 'dodge'),
    U('k_faehig', 'Meisterschaft', 'Rollenfähigkeit lädt 30 % schneller', 400, 2, 2, 'k_krit', 'bolt'), U('k_vampir', 'Lebensraub', 'Besiegte Gegner heilen dich', 600, 0, 3, 'k_rolle', 'drop'),
    U('k_deck', 'Kartenmeister', 'Im Kartenkampf 1 Karte mehr auf der Hand', 700, 2, 3, 'k_faehig', 'cards'), U('k_held', 'Heldenmut', 'Überlebe einen tödlichen Treffer pro Tag', 1200, 1, 4, 'k_vampir', 'crown'),
  ] },
  sammeln: { n: 'Sammeln', color: '#b46bff', nodes: [
    U('s_lauf', 'Schneller laufen', '+8 % Laufgeschwindigkeit', 100, 1, 0, null, 'boot', 3), U('s_inv', 'Mehr Inventarplätze', '+8 Plätze im Rucksack', 200, 0, 1, 's_lauf', 'bag', 3),
    U('s_abbau', 'Schneller abbauen', '+20 % Abbautempo', 300, 2, 1, 's_lauf', 'pick', 3), U('s_werkzeug', 'Bessere Werkzeuge', '+40 % Werkzeugkraft', 500, 2, 2, 's_abbau', 'axe'),
    U('s_ausdauer', 'Langer Atem', '+30 Ausdauer', 300, 0, 2, 's_inv', 'wind', 2), U('s_doppelt', 'Doppelte Erntechance', '25 % Chance auf doppelte Beute', 800, 1, 3, 's_werkzeug', 'leaf', 2),
    U('s_spuer', 'Spürsinn', 'Truhen und Geheimnisse erscheinen auf der Karte', 900, 0, 4, 's_ausdauer', 'eye'), U('s_tier', 'Tierfreund', 'Zähmen gelingt immer, Haustiere sind 50 % stärker', 700, 2, 4, 's_doppelt', 'paw'),
  ] },
  bauen: { n: 'Bauen', color: '#3fc7ff', nodes: [
    U('b_guenstig', 'Sparsam bauen', 'Gebäude kosten 10 % weniger', 100, 1, 0, null, 'hammer', 3), U('b_lager', 'Große Lager', '+20 Plätze in jedem Lager', 200, 0, 1, 'b_guenstig', 'chest', 2),
    U('b_farm', 'Grüner Daumen', 'Farmen liefern 50 % mehr', 300, 2, 1, 'b_guenstig', 'wheat', 2), U('b_turm', 'Ballistik', 'Verteidigung macht 50 % mehr Schaden', 500, 0, 2, 'b_lager', 'turret', 2),
    U('b_strom', 'Ingenieur', 'Generatoren liefern doppelt Strom', 500, 2, 2, 'b_farm', 'bolt'), U('b_handwerk', 'Meisterhandwerk', '20 % Chance, beim Herstellen nichts zu verbrauchen', 800, 1, 3, 'b_turm', 'anvil'),
    U('b_stadt', 'Bürgermeister', 'Deine Siedler zahlen doppelte Steuern', 900, 0, 4, 'b_handwerk', 'crown'), U('b_veredeln', 'Veredler', 'Ausrüstung verbessern kostet die Hälfte', 900, 2, 4, 'b_handwerk', 'up'),
  ] },
};

// Rollen: frei wählbar, jederzeit wechselbar
export const ROLES = {
  kaempfer: { n: 'Kämpfer', d: 'Kümmert sich um Gegner und Bosse.', ab: 'Wirbelschlag', abd: 'Trifft alle Gegner um dich herum mit dreifachem Schaden.', cd: 12, icon: 'sword', bonus: '+10 % Schaden' },
  sammler: { n: 'Sammler', d: 'Sammelt seltene Materialien.', ab: 'Erdpuls', abd: 'Erntet alle Vorkommen in deiner Nähe und deckt Kristalle auf.', cd: 18, icon: 'pick', bonus: '+20 % Beute' },
  baumeister: { n: 'Baumeister', d: 'Plant und baut die Basis.', ab: 'Schutzkuppel', abd: 'Eine Kuppel schützt und heilt dich und dein Team.', cd: 20, icon: 'hammer', bonus: 'Bauen kostet 10 % weniger' },
};

// ───────────────────────── Gegner ─────────────────────────
// at: Angriffsmuster (bite, slam, charge, shoot, ring, summon, breath)
const E = (n, model, hp, dmg, spd, xp, gold, drops, o = {}) => ({ n, model, hp, dmg, spd, xp, gold, drops, r: 0.7, at: ['bite'], range: 2, ...o });
export const ENEMIES = {
  schleim: E('Waldschleim', ['slime', 0x6fd84e], 24, 6, 3, 8, 3, [['schleimkern', 0.6]], { at: ['hop'] }),
  wolf: E('Schattenwolf', ['quad', { c: 0x59616e, c2: 0x2f343e, eye: 0xffc83a }], 36, 9, 7.2, 12, 4, [['leder', 0.6], ['fleisch', 0.5]], { at: ['bite', 'charge'], pack: 2 }),
  keiler: E('Stachelkeiler', ['quad', { c: 0x7a5236, c2: 0x3f2a1e, fat: 1.45, tusk: 1, eye: 0xff5a3a }], 54, 12, 5.6, 14, 5, [['leder', 0.9], ['fleisch', 0.9]], { at: ['charge', 'bite'], r: 0.9 }),
  schatten: E('Nachtschreck', ['ghost', { c: 0x2a1f4a, eye: 0xd46bff }], 44, 13, 5.6, 22, 9, [['essenz', 0.9]], { at: ['bite', 'shoot'], range: 2.4, el: 0xb46bff }),
  troll: E('Moostroll', ['brute', { c: 0x6a8a4a, c2: 0x4a5a34, moss: 1, eye: 0xffe06a }], 320, 24, 4, 120, 60, [['leder', 1], ['kristall', 1], ['holz', 1, 8]], { at: ['slam', 'bite', 'charge'], r: 1.7, big: 1, range: 4, scale: 1.9 }),
  waldkoloss: E('Waldkoloss', ['brute', { c: 0x6b4a2e, c2: 0x3f6a2c, tree: 1, eye: 0x9aff6a }], 1100, 30, 3.8, 600, 300, [['waldherz', 1], ['kristall', 1, 6]], { at: ['slam', 'ring', 'charge', 'summon'], r: 3, boss: 1, range: 6.5, scale: 3.6, add: 'schleim', card: 'treant', el: 0x8aff5a }),
  lavaschleim: E('Magmaschleim', ['slime', 0xff6a1e, 1], 26, 7, 3.2, 9, 4, [['schleimkern', 0.5], ['glutstein', 0.25]], { at: ['hop'] }),
  gluthund: E('Gluthund', ['quad', { c: 0x3a2624, c2: 0xff6a1e, eye: 0xffd03a, glow: 1 }], 38, 10, 7.4, 13, 5, [['kohle', 0.7], ['leder', 0.4]], { at: ['bite', 'charge'], pack: 2 }),
  feuerkaefer: E('Panzerkäfer', ['bug', { c: 0x6a2420, c2: 0xff8a2a }], 60, 10, 4.2, 15, 6, [['schwefel', 0.8], ['obsidian', 0.4]], { at: ['shoot', 'bite'], range: 2.4, r: 0.9, el: 0xff7a2a }),
  glutgeist: E('Glutgeist', ['ghost', { c: 0x5a1a10, eye: 0xffc04a, fire: 1 }], 42, 13, 5.6, 22, 9, [['essenz', 0.9], ['glutstein', 0.4]], { at: ['shoot', 'bite'], el: 0xff8a3a }),
  feuergolem: E('Feuergolem', ['golem', { c: 0x3a2e30, glow: 0xff6a1e }], 340, 25, 3.6, 120, 60, [['glutstein', 1, 5], ['obsidian', 1, 5], ['kristall', 0.7, 2]], { at: ['slam', 'ring', 'bite'], r: 1.7, big: 1, range: 4, scale: 1.7, el: 0xff7a2a }),
  magmakoloss: E('Magmakoloss', ['golem', { c: 0x2c2226, glow: 0xff5a10, crown: 1 }], 1200, 30, 3.4, 600, 300, [['magmaherz', 1], ['kristall', 1, 6]], { at: ['slam', 'ring', 'shoot', 'summon'], r: 3, boss: 1, range: 6.5, scale: 3.3, add: 'lavaschleim', card: 'glutregen', el: 0xff6a1e }),
  eisschleim: E('Frostschleim', ['slime', 0x8fe4ff], 26, 7, 3, 9, 4, [['schleimkern', 0.5], ['ewigeis', 0.3]], { at: ['hop'] }),
  frostwolf: E('Frostwolf', ['quad', { c: 0xdfeaf4, c2: 0x8fb4d4, eye: 0x4ad0ff }], 40, 10, 7.6, 13, 5, [['leder', 0.8], ['fleisch', 0.7]], { at: ['bite', 'charge'], pack: 3 }),
  eisspinne: E('Eisweberin', ['bug', { c: 0x4a78a8, c2: 0xc8f4ff, spider: 1 }], 46, 11, 5.4, 15, 6, [['ewigeis', 0.7], ['faser', 0.8]], { at: ['shoot', 'bite'], r: 0.9, el: 0x9fe8ff }),
  frostgeist: E('Frostgeist', ['ghost', { c: 0x2a5a8a, eye: 0xe8ffff }], 42, 13, 5.6, 22, 9, [['essenz', 0.9], ['ewigeis', 0.4]], { at: ['shoot', 'bite'], el: 0x9fe8ff }),
  eisgolem: E('Eisgolem', ['golem', { c: 0x7fb4dc, glow: 0xc8f8ff, ice: 1 }], 340, 25, 3.6, 120, 60, [['ewigeis', 1, 6], ['mythril', 1, 4], ['kristall', 0.7, 2]], { at: ['slam', 'ring', 'bite'], r: 1.7, big: 1, range: 4, scale: 1.7, el: 0x9fe8ff }),
  eisdrache: E('Eisdrache Veyrath', ['dragon', { c: 0x5a9ad0, c2: 0xd8f4ff, eye: 0xffffff }], 1250, 30, 4.4, 600, 300, [['drachenherz', 1], ['kristall', 1, 6]], { at: ['breath', 'charge', 'ring', 'summon'], r: 3.2, boss: 1, range: 7, scale: 2.5, add: 'frostwolf', card: 'eisdrache', el: 0x9fe8ff }),
  drohne: E('Kampfdrohne', ['drone', { c: 0x5a688a, eye: 0xff3a5a }], 32, 9, 5.8, 13, 5, [['schrott', 0.8], ['chip', 0.2]], { at: ['shoot'], range: 9, fly: 1.8, el: 0xff4a6a }),
  wachbot: E('Wachroboter', ['robot', { c: 0x77809c, c2: 0x39406a, eye: 0xff5a3a }], 56, 12, 4.6, 16, 7, [['schrott', 1, 2], ['chip', 0.35]], { at: ['bite', 'shoot'], r: 0.8, el: 0xff6a4a }),
  sprungmine: E('Sprungmine', ['slime', 0x46f0ff, 1], 26, 9, 4, 11, 5, [['schrott', 0.6], ['plasma', 0.2]], { at: ['hop'] }),
  glitch: E('Glitch', ['ghost', { c: 0x3a1a6a, eye: 0x4affd0, glitch: 1 }], 42, 13, 6.2, 22, 9, [['essenz', 0.9], ['chip', 0.3]], { at: ['bite', 'shoot'], el: 0x4affd0 }),
  mech: E('Schwerer Mech', ['robot', { c: 0x8a5a3a, c2: 0x3a3040, eye: 0xffd03a, heavy: 1 }], 350, 25, 3.8, 120, 60, [['schrott', 1, 8], ['plasma', 1, 3], ['kristall', 0.7, 2]], { at: ['slam', 'shoot', 'charge'], r: 1.7, big: 1, range: 4, scale: 2, el: 0xffb03a }),
  omega: E('Omega-Mech', ['robot', { c: 0x4a4a78, c2: 0xd03a8a, eye: 0xff4bd0, heavy: 1, omega: 1 }], 1300, 30, 3.6, 600, 300, [['omegakern', 1], ['kristall', 1, 6]], { at: ['shoot', 'slam', 'ring', 'summon'], r: 3, boss: 1, range: 6.5, scale: 3.6, add: 'drohne', card: 'ueberladung', el: 0xff4bd0 }),
  astralwolf: E('Sternenwolf', ['quad', { c: 0x4a3a8a, c2: 0xd8a8ff, eye: 0xffffff, glow: 1 }], 42, 11, 7.8, 14, 6, [['sternenstaub', 0.4], ['leder', 0.5]], { at: ['bite', 'charge'], pack: 3 }),
  irrlicht: E('Irrlicht', ['ghost', { c: 0x8a5ad0, eye: 0xffffff }], 34, 12, 6, 15, 7, [['essenz', 0.6], ['sternenstaub', 0.3]], { at: ['shoot'], range: 8, el: 0xd8a8ff }),
  astralgolem: E('Sternengolem', ['golem', { c: 0x4a3a7a, glow: 0xd8a8ff }], 360, 26, 3.8, 130, 70, [['sternenstaub', 1, 5], ['kristall', 1, 4]], { at: ['slam', 'ring', 'shoot'], r: 1.7, big: 1, range: 4, scale: 1.7, el: 0xc88aff }),
  vergessener3d: E('Schatten des Vergessenen', ['dragon', { c: 0x3a1f6a, c2: 0xd06bff, eye: 0xffe06a }], 1500, 32, 4.6, 900, 500, [['leere', 1], ['sternenstaub', 1, 10]], { at: ['breath', 'ring', 'charge', 'summon'], r: 3.2, boss: 1, range: 7, scale: 2.7, add: 'schatten', card: 'sternenfall', el: 0xc88aff }),
};
export const ANIMALS = {
  hirsch: { n: 'Hirsch', model: ['quad', { c: 0xa8703e, c2: 0xe8d4b0, antler: 1, eye: 0x1a1210, tall: 1 }], hp: 24, drops: [['fleisch', 1, 2], ['leder', 1, 2]] },
  rentier: { n: 'Rentier', model: ['quad', { c: 0x8a7060, c2: 0xf0e8dc, antler: 1, eye: 0x1a1210, tall: 1 }], hp: 60, drops: [['fleisch', 1, 2], ['leder', 1, 3]] },
  hase: { n: 'Hase', model: ['quad', { c: 0xc8a880, c2: 0xf4ead8, ears: 1, small: 1, eye: 0x1a1210 }], hp: 8, drops: [['fleisch', 1, 1]] },
  schaf: { n: 'Schaf', model: ['quad', { c: 0xf2ece0, c2: 0x4a3c34, fat: 1.5, wool: 1, eye: 0x1a1210 }], hp: 20, drops: [['faser', 1, 4], ['fleisch', 1, 1]] },
  echse: { n: 'Glutechse', model: ['quad', { c: 0x8a3a28, c2: 0xffa04a, lizard: 1, eye: 0xffe06a }], hp: 40, drops: [['leder', 1, 2], ['schwefel', 1, 1]] },
  putzbot: { n: 'Putzbot', model: ['bug', { c: 0xe0e6f0, c2: 0x46f0ff, round: 1 }], hp: 50, drops: [['schrott', 1, 3]] },
};
export const PETS = {
  fuchs: { n: 'Flammenfuchs', w: 'green', model: ['quad', { c: 0xf07a2a, c2: 0xfff0dc, ears: 1, tail: 1, eye: 0x2a1a10, mid: 1 }], food: 'beere', perk: 'Sammelt Beute in der Nähe ein', dmg: 6 },
  eule: { n: 'Mondeule', w: 'green', model: ['bird', { c: 0x8a6a4a, c2: 0xf4e4c4 }], food: 'fleisch', perk: 'Zeigt Truhen in der Nähe', dmg: 5 },
  salamander: { n: 'Glutsalamander', w: 'lava', model: ['quad', { c: 0xff6a2a, c2: 0xffd04a, lizard: 1, mid: 1, eye: 0x2a1010, glow: 1 }], food: 'feuerkraut', perk: 'Schützt dich vor Hitze', dmg: 14 },
  glutfink: { n: 'Glutfink', w: 'lava', model: ['bird', { c: 0xff4a2a, c2: 0xffe04a, glow: 1 }], food: 'beere', perk: '+10 % Erfahrung', dmg: 12 },
  schneeluchs: { n: 'Schneeluchs', w: 'frost', model: ['quad', { c: 0xe8f0f8, c2: 0x9ab0c8, ears: 1, mid: 1, eye: 0x3ab0e8 }], food: 'fleisch', perk: 'Schützt dich vor Kälte', dmg: 24 },
  eisdrachling: { n: 'Eisdrachling', w: 'frost', model: ['dragon', { c: 0x6fc0f0, c2: 0xe8ffff, eye: 0x1a2a4a, baby: 1 }], food: 'braten', perk: 'Speit Eis auf Gegner', dmg: 32 },
  minibot: { n: 'Mini-Bot', w: 'tech', model: ['robot', { c: 0xe6ebf5, c2: 0x3a4a78, eye: 0x46f0ff, cute: 1 }], food: 'schrott', perk: 'Findet manchmal Chips', dmg: 40 },
  neonkatze: { n: 'Neonkatze', w: 'tech', model: ['quad', { c: 0x2a2450, c2: 0xff4bd0, ears: 1, tail: 1, mid: 1, eye: 0x46f0ff, glow: 1 }], food: 'fleisch', perk: '+10 % Gold', dmg: 44 },
  sternfuchs: { n: 'Sternenfuchs', w: 'lost', model: ['quad', { c: 0x6a4ac0, c2: 0xffe8ff, ears: 1, tail: 1, mid: 1, eye: 0xffffff, glow: 1 }], food: 'pilz', perk: 'Alles ein wenig', dmg: 70 },
};
export const COMPANIONS = {
  mira: { n: 'Mira', t: 'Waldläuferin', look: { skin: 0xd8a070, hair: 0x8a2f1e, top: 0x3f7a3c, leg: 0x5a4030, hs: 2 }, dmg: 9, ranged: 1, line: 'Zu zweit sind wir schneller. Und lauter. Aber vor allem schneller.' },
  brann: { n: 'Brann', t: 'Schmiedemeister', look: { skin: 0xe0a880, hair: 0xb8481e, top: 0x6a3a2a, leg: 0x3a2e2a, hs: 3, beard: 1 }, dmg: 24, line: 'Ich bring den Hammer mit. Du bringst was zu essen.' },
  yuki: { n: 'Yuki', t: 'Eisjägerin', look: { skin: 0xf0d0b8, hair: 0xe8f4ff, top: 0x4a7ab0, leg: 0x3a4a68, hs: 1 }, dmg: 40, ranged: 1, line: 'Leise. Der Schnee hört zu.' },
  bit: { n: 'B1-T', t: 'Freundlicher Roboter', robot: { c: 0xe8ecf4, c2: 0x2f3c66, eye: 0x46f0ff, cute: 1 }, dmg: 64, ranged: 1, line: 'Freundschaftsprotokoll gestartet. Piep.' },
};

// ───────────────────────── Bauen ─────────────────────────
// s: Grundfläche [Breite, Tiefe], lv: Ausbaustufen [Name, Kosten], pw: Strom (+/-)
const B = (n, c, s, lv, d, o = {}) => ({ n, c, s, lv, d, ...o });
export const BUILD = {
  boden: B('Boden', 'teil', [3, 3], [['Boden', { holz: 3 }]], 'Gleicht Gelände aus. Darauf baust du weiter.'),
  wand: B('Wand', 'teil', [3, 0.3], [['Wand', { holz: 3 }]], 'Rastet an Böden ein.'), fenster: B('Fensterwand', 'teil', [3, 0.3], [['Fensterwand', { holz: 4 }]], 'Mit Aussicht.'),
  tuer: B('Automatische Tür', 'teil', [3, 0.3], [['Automatische Tür', { holz: 4, eisen: 1 }]], 'Öffnet sich von allein. Mit Strom leuchtet sie.'),
  dach: B('Dach', 'teil', [3, 3], [['Dach', { holz: 3, faser: 2 }]], 'Schräges Dachstück, begehbar.'), flachdach: B('Flachdach', 'teil', [3, 3], [['Flachdach', { holz: 3 }]], 'Decke und nächster Stock.'),
  treppe: B('Treppe', 'teil', [3, 3], [['Treppe', { holz: 4 }]], 'Ein Stockwerk nach oben.'), steinwand: B('Steinmauer', 'teil', [3, 0.5], [['Steinmauer', { stein: 5 }]], 'Hält Angriffe viel länger aus.'),
  zaun: B('Zaun', 'teil', [3, 0.3], [['Zaun', { holz: 2 }]], 'Für Gärten und Tiere.'),
  huette: B('Hütte', 'haus', [7, 6], [['Kleine Hütte', { holz: 15, stein: 8 }], ['Großes Haus', { holz: 50, stein: 30, eisen: 4 }], ['Anwesen', { holz: 110, stein: 80, eisen: 20 }], ['Festung', { stein: 220, eisen: 50, kristall: 8 }], ['Hightech-Basis', { eisen: 90, chip: 15, plasma: 10 }]], 'Dein Zuhause: schlafen, heilen und Startpunkt. Wächst bis zur Hightech-Basis.', { max: 1, minLv: [1, 3, 8, 14, 20] }),
  haus: B('Wohnhaus', 'haus', [7, 6], [['Wohnhaus', { holz: 30, stein: 15 }], ['Stadthaus', { holz: 50, stein: 45 }]], 'Hier ziehen Siedler ein und zahlen Steuern.', { pop: 2 }),
  steinhaus: B('Turmhaus', 'haus', [6, 6], [['Turmhaus', { stein: 50, holz: 25 }], ['Hohes Turmhaus', { stein: 90, eisen: 10 }]], 'Platz für drei Siedler.', { pop: 3 }),
  rathaus: B('Dorfzentrum', 'haus', [9, 8], [['Dorfzentrum', { holz: 60, stein: 50, eisen: 8 }], ['Rathaus', { holz: 90, stein: 120, eisen: 25 }], ['Stadtschloss', { stein: 300, eisen: 60, kristall: 15 }]], 'Gründet dein eigenes Dorf. Daraus wird eine Stadt.', { max: 1 }),
  werkstatt: B('Werkstatt', 'erw', [6, 5], [['Werkstatt', { holz: 20, stein: 15 }], ['Glutschmiede', { stein: 50, obsidian: 15, glutstein: 6 }], ['Mythrilschmiede', { eisen: 25, mythril: 12, ewigeis: 10 }], ['Nanofabrik', { schrott: 40, chip: 12, plasma: 6 }]], 'Stellt bessere Ausrüstung her und veredelt sie.'),
  lager: B('Lager', 'erw', [5, 5], [['Lager', { holz: 20, stein: 5 }], ['Lagerhaus', { holz: 45, stein: 25, eisen: 5 }], ['Großlager', { stein: 90, eisen: 25 }]], 'Gemeinsamer Stauraum für dein Team.'),
  farm: B('Farm', 'erw', [8, 8], [['Weizenfeld', { holz: 12, faser: 8 }], ['Große Farm', { holz: 35, stein: 20 }], ['Erntehof', { holz: 70, stein: 40, eisen: 12 }]], 'Wächst auch, wenn du nicht spielst.'),
  garten: B('Garten', 'erw', [5, 5], [['Garten', { holz: 8, faser: 6 }], ['Kräutergarten', { holz: 20, stein: 15 }]], 'Liefert Beeren und Pilze.'),
  garage: B('Garage', 'erw', [7, 7], [['Garage', { holz: 30, stein: 25, eisen: 12 }], ['Fahrzeughalle', { stein: 70, eisen: 35, kristall: 4 }]], 'Hier steht dein Buggy. Stufe 2 macht ihn schneller.', { max: 1 }),
  turm: B('Wachturm', 'erw', [4, 4], [['Wachturm', { holz: 25, stein: 15 }], ['Steinturm', { stein: 70, eisen: 10 }]], 'Deckt die Karte auf und warnt vor Überfällen.'),
  geschuetz: B('Ballista', 'erw', [3, 3], [['Ballista', { holz: 15, eisen: 6 }], ['Schwere Ballista', { eisen: 20, stein: 30 }], ['Plasmageschütz', { eisen: 25, plasma: 6, chip: 4 }]], 'Schießt selbst auf Angreifer.'),
  generator: B('Generator', 'erw', [3, 3], [['Windrad', { holz: 20, eisen: 8 }], ['Turbine', { eisen: 30, kristall: 4 }]], 'Liefert Strom für Lampen, Türen und Geschütze.', { pw: 8 }),
  lampe: B('Laterne', 'erw', [1, 1], [['Laterne', { holz: 2, stein: 2 }]], 'Leuchtet nachts, heller mit Strom.', { pw: -1 }),
  portal: B('Weltenportal', 'erw', [6, 3], [['Weltenportal', { stein: 40, eisen: 15, kristall: 8 }]], 'Reise zwischen den Welten und schicke Materialien hindurch.', { max: 1 }),
  kartentisch: B('Kartentisch', 'erw', [3, 3], [['Kartentisch', { holz: 15, kristall: 2 }]], 'Karten herstellen und gegen Freunde oder Übungspuppen spielen.'),
  gehege: B('Tiergehege', 'erw', [7, 7], [['Tiergehege', { holz: 25, faser: 15 }]], 'Hier wohnen deine gezähmten Haustiere.', { max: 1 }),
  brunnen: B('Brunnen', 'deko', [3, 3], [['Brunnen', { stein: 20 }]], 'Der Treffpunkt jedes Dorfes.'), blumen: B('Blumenbeet', 'deko', [3, 1.5], [['Blumenbeet', { faser: 5 }]], 'Einfach schön.'),
  bank: B('Sitzbank', 'deko', [2, 1], [['Sitzbank', { holz: 4 }]], 'Für Sonnenuntergänge.'), banner: B('Banner', 'deko', [1, 1], [['Banner', { holz: 3, faser: 6 }]], 'Zeigt, wem das hier gehört.'),
  statue: B('Heldenstatue', 'deko', [3, 3], [['Heldenstatue', { stein: 60, kristall: 4 }]], 'Belohnung: eine Stadt bauen.', { bp: 1 }), springbrunnen: B('Prachtbrunnen', 'deko', [5, 5], [['Prachtbrunnen', { stein: 90, kristall: 6 }]], 'Belohnung: eine Stadt bauen.', { bp: 1 }),
  glutofen: B('Glutofen', 'welt', [3, 3], [['Glutofen', { obsidian: 20, glutstein: 10 }]], 'Wärmt die ganze Umgebung. Bauplan aus Lavaland.', { bp: 1, w: 'lava', pw: 3 }),
  lavaturm: B('Lavaturm', 'welt', [4, 4], [['Lavaturm', { obsidian: 35, glutstein: 15 }]], 'Schleudert Feuer auf Angreifer. Bauplan aus Lavaland.', { bp: 1, w: 'lava' }),
  eisturm: B('Eispalast-Turm', 'welt', [5, 5], [['Eispalast-Turm', { ewigeis: 40, mythril: 10 }]], 'Verlangsamt Angreifer. Bauplan aus Frostworld.', { bp: 1, w: 'frost' }),
  eisskulptur: B('Eisskulptur', 'welt', [3, 3], [['Eisskulptur', { ewigeis: 15 }]], 'Bauplan aus Frostworld.', { bp: 1, w: 'frost' }),
  tesla: B('Teslaspule', 'welt', [3, 3], [['Teslaspule', { schrott: 30, chip: 6 }]], 'Blitze treffen mehrere Gegner. Bauplan aus Techworld.', { bp: 1, w: 'tech', pw: -2 }),
  hologramm: B('Hologramm', 'welt', [3, 3], [['Hologramm', { chip: 5, plasma: 3 }]], 'Bauplan aus Techworld.', { bp: 1, w: 'tech', pw: -1 }),
};
export const BUILD_CATS = { teil: 'Bauteile', haus: 'Gebäude', erw: 'Erweiterungen', deko: 'Deko', welt: 'Weltwunder' };

// ───────────────────────── Dungeons ─────────────────────────
// kind: kampf (3D) | strategie (2D-Kartenkampf am Ende)
export const DUNGEONS = {
  g1: { n: 'Tropfsteinhöhle', w: 'green', th: 'cave', kind: 'kampf', rooms: 5, bp: null }, g2: { n: 'Labor Sieben', w: 'green', th: 'lab', kind: 'kampf', rooms: 6 }, g3: { n: 'Moosgruft', w: 'green', th: 'temple', kind: 'strategie', rooms: 5, battle: 'waechter' },
  l1: { n: 'Magmagrotte', w: 'lava', th: 'cave', kind: 'kampf', rooms: 6, bp: 'glutofen' }, l2: { n: 'Labor Glut', w: 'lava', th: 'lab', kind: 'kampf', rooms: 6, bp: 'lavaturm' }, l3: { n: 'Gruft der Asche', w: 'lava', th: 'temple', kind: 'strategie', rooms: 6, battle: 'aschefuerst' },
  f1: { n: 'Kristalleishöhle', w: 'frost', th: 'cave', kind: 'kampf', rooms: 6, bp: 'eisskulptur' }, f2: { n: 'Labor Null', w: 'frost', th: 'lab', kind: 'kampf', rooms: 7, bp: 'eisturm' }, f3: { n: 'Gruft der Stille', w: 'frost', th: 'temple', kind: 'strategie', rooms: 6, battle: 'eiswaechter' },
  t1: { n: 'Kabelschacht', w: 'tech', th: 'lab', kind: 'kampf', rooms: 7, bp: 'hologramm' }, t2: { n: 'Labor Omega', w: 'tech', th: 'lab', kind: 'kampf', rooms: 7, bp: 'tesla' }, t3: { n: 'Datengruft', w: 'tech', th: 'temple', kind: 'strategie', rooms: 6, battle: 'firewall' },
  x1: { n: 'Sternengrotte', w: 'lost', th: 'cave', kind: 'kampf', rooms: 7 }, x2: { n: 'Labor Ursprung', w: 'lost', th: 'lab', kind: 'kampf', rooms: 8 }, x3: { n: 'Gruft der Zeit', w: 'lost', th: 'temple', kind: 'strategie', rooms: 7, battle: 'zeitwaechter' },
};

// ───────────────────────── Karten ─────────────────────────
// Wirkungen (fx) pro Stufe 1/2/3. tgt: enemy | ally | self | tile | none
export const RARITY = { c: { n: 'Gewöhnlich', col: '#9fb2b8', craft: { kristall: 1, faser: 5 }, dup: 3 }, r: { n: 'Selten', col: '#3fa8ff', craft: { kristall: 4, essenz: 2 }, dup: 3 }, e: { n: 'Episch', col: '#b86bff', dup: 2 }, l: { n: 'Legendär', col: '#ffb52e', dup: 2 } };
const C = (n, r, w, el, cost, tgt, range, fx, art, txt, src) => ({ n, r, w, el, cost, tgt, range, fx, art, txt, src });
export const CARDS = {
  hieb: C('Schwerthieb', 'c', 'green', 'phys', 1, 'enemy', 1, [{ dmg: 5 }, { dmg: 7 }, { dmg: 9 }], ['item', 'eisenschwert'], '{dmg} Schaden aus der Nähe.', 'Startkarte'),
  pfeil: C('Gezielter Pfeil', 'c', 'green', 'phys', 1, 'enemy', 4, [{ dmg: 3 }, { dmg: 5 }, { dmg: 6, draw: 1 }], ['item', 'kurzbogen'], '{dmg} Schaden auf Entfernung.', 'Startkarte'),
  schild: C('Schild', 'c', 'green', 'phys', 1, 'ally', 3, [{ block: 5 }, { block: 7 }, { block: 10 }], ['shield', 0x4a90d8], '{block} Schutz für dich oder einen Verbündeten.', 'Startkarte'),
  feuerball: C('Feuerball', 'c', 'green', 'fire', 2, 'enemy', 4, [{ dmg: 7, burn: 1 }, { dmg: 10, burn: 1 }, { dmg: 10, burn: 2, area: 1 }], ['orb', 0xff6a1e], '{dmg} Feuerschaden, {burn} Brand.{area}', 'Startkarte'),
  heilung: C('Heilung', 'c', 'green', 'nature', 2, 'ally', 3, [{ heal: 7 }, { heal: 10 }, { heal: 14 }], ['item', 'heiltrank'], 'Heilt {heal} Leben.', 'Startkarte'),
  sprint: C('Sprint', 'c', 'green', 'phys', 1, 'none', 0, [{ move: 3, draw: 1 }, { move: 4, draw: 1 }, { move: 4, draw: 2 }], ['boot', 0xd8a040], '+{move} Schritte, ziehe {draw} Karte.', 'Startkarte'),
  wolf: C('Wolf', 'r', 'green', 'nature', 2, 'tile', 2, [{ sum: 'wolf' }, { sum: 'wolf', up: 1 }, { sum: 'wolf', up: 2 }], ['enemy', 'wolf'], 'Ruft einen Wolf an deine Seite.', 'Händler, Truhen in Greenlands'),
  naturmagie: C('Naturmagie', 'r', 'green', 'nature', 2, 'enemy', 4, [{ dmg: 4, root: 1 }, { dmg: 6, root: 1 }, { dmg: 6, root: 2, area: 1 }], ['herb', 0x58d868], '{dmg} Schaden. Ranken fesseln für {root} Runde.{area}', 'Quests in Greenlands'),
  baumhaut: C('Baumhaut', 'r', 'green', 'nature', 1, 'ally', 2, [{ block: 5, thorns: 2 }, { block: 7, thorns: 3 }, { block: 9, thorns: 4 }], ['shield', 0x6a8a3a], '{block} Schutz und {thorns} Dornen.', 'Dungeons in Greenlands'),
  sammlerglueck: C('Sammlerglück', 'c', 'green', 'phys', 0, 'none', 0, [{ draw: 2 }, { draw: 2, block: 2 }, { draw: 3, block: 2 }], ['berries', 0xd8344a], 'Ziehe {draw} Karten.', 'Händler'),
  treant: C('Uralter Treant', 'e', 'green', 'nature', 4, 'tile', 2, [{ sum: 'treant' }, { sum: 'treant', up: 1 }, { sum: 'treant', up: 2 }], ['enemy', 'waldkoloss'], 'Ruft einen Treant, der Gegner aufhält.', 'Nur vom Waldkoloss'),
  hexenfluch: C('Morwens Fluch', 'l', 'green', 'dark', 3, 'enemy', 5, [{ dmg: 8, weak: 2 }, { dmg: 11, weak: 2 }, { dmg: 11, weak: 3, area: 1 }], ['orb', 0x9a4bff], '{dmg} Schaden. Gegner trifft {weak} Runden nur halb so hart.{area}', 'Nur von Hexe Morwen'),
  funkenflug: C('Funkenflug', 'c', 'lava', 'fire', 1, 'enemy', 3, [{ dmg: 2, burn: 2 }, { dmg: 3, burn: 3 }, { dmg: 4, burn: 3 }], ['item', 'glutstein'], '{dmg} Schaden und {burn} Brand.', 'Händler in Lavaland'),
  feuergolem: C('Feuergolem', 'e', 'lava', 'fire', 4, 'tile', 2, [{ sum: 'feuergolem' }, { sum: 'feuergolem', up: 1 }, { sum: 'feuergolem', up: 2 }], ['enemy', 'feuergolem'], 'Ruft einen Golem, der Gegner verbrennt.', 'Dungeons in Lavaland'),
  lavawelle: C('Lavawelle', 'r', 'lava', 'fire', 3, 'enemy', 3, [{ dmg: 6, burn: 1, line: 1 }, { dmg: 8, burn: 2, line: 1 }, { dmg: 11, burn: 2, line: 1 }], ['item', 'obsidian'], '{dmg} Schaden an allen in einer Linie, {burn} Brand.', 'Quests in Lavaland'),
  glutregen: C('Glutregen', 'e', 'lava', 'fire', 4, 'enemy', 5, [{ dmg: 7, burn: 2, area: 1 }, { dmg: 10, burn: 2, area: 1 }, { dmg: 12, burn: 3, area: 1 }], ['orb', 0xff3a1a], '{dmg} Schaden und {burn} Brand.{area}', 'Nur vom Magmakoloss'),
  flammenkrone: C('Flammenkrone', 'l', 'lava', 'fire', 3, 'self', 0, [{ power: 3, block: 6 }, { power: 4, block: 8 }, { power: 6, block: 10 }], ['crown', 0xffa02a], 'Alle deine Angriffe machen in diesem Kampf +{power} Schaden. {block} Schutz.', 'Nur von Ignaroth'),
  eislanze: C('Eislanze', 'c', 'frost', 'ice', 2, 'enemy', 4, [{ dmg: 5, freeze: 1 }, { dmg: 7, freeze: 1 }, { dmg: 10, freeze: 1 }], ['item', 'ewigeis'], '{dmg} Schaden und friert für 1 Runde ein.', 'Händler in Frostworld'),
  frostschild: C('Frostschild', 'r', 'frost', 'ice', 2, 'ally', 3, [{ block: 9, chill: 1 }, { block: 12, chill: 1 }, { block: 16, chill: 1 }], ['shield', 0x8fe4ff], '{block} Schutz. Wer angreift, friert ein.', 'Dungeons in Frostworld'),
  schneesturm: C('Schneesturm', 'e', 'frost', 'ice', 4, 'none', 0, [{ dmg: 4, freeze: 1, all: 1 }, { dmg: 6, freeze: 1, all: 1 }, { dmg: 9, freeze: 1, all: 1 }], ['crystal', 0xd8f8ff], '{dmg} Schaden an allen Gegnern, alle frieren ein.', 'Quests in Frostworld'),
  eisdrache: C('Eisdrache', 'l', 'frost', 'ice', 5, 'tile', 2, [{ sum: 'eisdrache' }, { sum: 'eisdrache', up: 1 }, { sum: 'eisdrache', up: 2 }], ['enemy', 'eisdrache'], 'Ruft Veyrath an deine Seite.', 'Nur vom Eisdrachen'),
  winterhauch: C('Winterhauch', 'l', 'frost', 'ice', 2, 'enemy', 4, [{ dmg: 6, freeze: 2 }, { dmg: 9, freeze: 2 }, { dmg: 9, freeze: 2, area: 1 }], ['orb', 0xb8f0ff], '{dmg} Schaden. Friert {freeze} Runden ein.{area}', 'Nur von der Frostkönigin'),
  roboter: C('Roboter', 'r', 'tech', 'tech', 3, 'tile', 2, [{ sum: 'roboter' }, { sum: 'roboter', up: 1 }, { sum: 'roboter', up: 2 }], ['enemy', 'wachbot'], 'Baut einen treuen Roboter.', 'Dungeons in Techworld'),
  laser: C('Laser', 'r', 'tech', 'tech', 2, 'enemy', 6, [{ dmg: 7, line: 1 }, { dmg: 10, line: 1 }, { dmg: 13, line: 1 }], ['item', 'plasma'], '{dmg} Schaden an allen in einer Linie.', 'Händler in Techworld'),
  drohnenschwarm: C('Drohne', 'c', 'tech', 'tech', 2, 'tile', 3, [{ sum: 'drohne' }, { sum: 'drohne', up: 1 }, { sum: 'drohne', up: 2 }], ['enemy', 'drohne'], 'Kleine Drohne, schießt aus der Ferne.', 'Truhen in Techworld'),
  emp: C('EMP-Stoß', 'e', 'tech', 'tech', 3, 'enemy', 4, [{ dmg: 5, stun: 1, area: 1 }, { dmg: 8, stun: 1, area: 1 }, { dmg: 12, stun: 1, area: 1 }], ['item', 'chip'], '{dmg} Schaden, betäubt für 1 Runde.{area}', 'Quests in Techworld'),
  ueberladung: C('Überladung', 'e', 'tech', 'tech', 0, 'none', 0, [{ energy: 2 }, { energy: 2, draw: 1 }, { energy: 3, draw: 1 }], ['item', 'omegakern'], '+{energy} Energie.', 'Nur vom Omega-Mech'),
  nexusprotokoll: C('Nexus-Protokoll', 'l', 'tech', 'tech', 3, 'none', 0, [{ draw: 3, energy: 1 }, { draw: 3, energy: 2 }, { draw: 4, energy: 2, block: 5 }], ['enemy', 'omega'], 'Ziehe {draw} Karten, +{energy} Energie.', 'Nur von NEXUS'),
  sternenfall: C('Sternenfall', 'l', 'lost', 'light', 5, 'none', 0, [{ dmg: 12, all: 1 }, { dmg: 16, all: 1 }, { dmg: 22, all: 1 }], ['item', 'sternenstaub'], '{dmg} Schaden an allen Gegnern.', 'Nur in der Verlorenen Welt'),
  zeitriss: C('Zeitriss', 'e', 'lost', 'light', 2, 'none', 0, [{ energy: 2, draw: 2 }, { energy: 3, draw: 2 }, { energy: 3, draw: 3, move: 2 }], ['orb', 0xffe08a], '+{energy} Energie, ziehe {draw} Karten.', 'Dungeons der Verlorenen Welt'),
  schattenklon: C('Schattenklon', 'e', 'lost', 'dark', 3, 'tile', 2, [{ sum: 'klon' }, { sum: 'klon', up: 1 }, { sum: 'klon', up: 2 }], ['enemy', 'schatten'], 'Ein Abbild kämpft für dich.', 'Truhen der Verlorenen Welt'),
};
export const START_DECK = { hieb: 5, pfeil: 4, schild: 4, feuerball: 3, heilung: 2, sprint: 2 };
// Begleiter im Kartenkampf
export const SUMMONS = {
  wolf: { n: 'Wolf', m: 'wolf', hp: 9, atk: 4, range: 1, move: 3 }, treant: { n: 'Treant', m: 'waldkoloss', hp: 24, atk: 5, range: 1, move: 1 }, feuergolem: { n: 'Feuergolem', m: 'feuergolem', hp: 18, atk: 6, range: 1, move: 2, burn: 1 },
  eisdrache: { n: 'Veyrath', m: 'eisdrache', hp: 26, atk: 8, range: 3, move: 3, freeze: 1 }, roboter: { n: 'Roboter', m: 'wachbot', hp: 14, atk: 5, range: 2, move: 2 }, drohne: { n: 'Drohne', m: 'drohne', hp: 6, atk: 4, range: 4, move: 3 }, klon: { n: 'Klon', m: 'schatten', hp: 12, atk: 7, range: 1, move: 3 },
};

// Gegneraufstellungen im Kartenkampf: [modell, name, leben, angriff, reichweite, schritte, fähigkeit]
const F = (m, n, hp, atk, range, move, ab) => ({ m, n, hp, atk, range, move, ab });
export const BATTLES = {
  uebung: { n: 'Übungskampf', w: 'green', rep: 1, units: [F('schleim', 'Übungspuppe', 14, 3, 1, 1), F('schleim', 'Übungspuppe', 14, 3, 1, 1)], gold: 15, xp: 20 },
  ranger: { n: 'Runenwächter', w: 'green', intro: 'Im Kreis zählen keine Muskeln. Nur Karten und Köpfchen.', units: [F('wolf', 'Runenwolf', 16, 4, 1, 3), F('schleim', 'Runenschleim', 14, 3, 1, 2), F('schatten', 'Runenschatten', 14, 4, 3, 2)], gold: 80, xp: 80, card: 'wolf' },
  waechter: { n: 'Hüter der Moosgruft', w: 'green', units: [F('troll', 'Gruftwächter', 40, 7, 1, 2, 'slam'), F('schleim', 'Moosling', 12, 3, 1, 2), F('schleim', 'Moosling', 12, 3, 1, 2)], gold: 120, xp: 140, card: 'baumhaut' },
  morwen: { n: 'Hexe Morwen', w: 'green', boss: 1, intro: 'Ein Gestrandeter mit Kartendeck. Wie niedlich. Zeig mir, was die Insel dich gelehrt hat.', units: [F('npc:hexe', 'Hexe Morwen', 50, 6, 4, 2, 'hex'), F('schatten', 'Flüsterschatten', 16, 4, 1, 3), F('schatten', 'Flüsterschatten', 16, 4, 1, 3)], add: F('schatten', 'Flüsterschatten', 12, 4, 1, 3), gold: 250, xp: 300, card: 'hexenfluch' },
  schmiede: { n: 'Meister der Glut', w: 'lava', intro: 'Im Glutkreis wird jedes Deck auf die Probe gestellt.', units: [F('feuergolem', 'Übungsgolem', 36, 7, 1, 2, 'slam'), F('feuerkaefer', 'Panzerkäfer', 20, 5, 3, 2), F('feuerkaefer', 'Panzerkäfer', 20, 5, 3, 2)], gold: 160, xp: 200, card: 'funkenflug' },
  aschefuerst: { n: 'Aschefürst', w: 'lava', units: [F('glutgeist', 'Aschefürst', 48, 8, 3, 2, 'hex'), F('gluthund', 'Gluthund', 22, 6, 1, 3), F('gluthund', 'Gluthund', 22, 6, 1, 3)], gold: 200, xp: 260, card: 'feuergolem' },
  ignaroth: { n: 'Ignaroth, Herr der Flammen', w: 'lava', boss: 1, intro: 'Morwen war nur die Türsteherin. Hier unten brennt das Spiel.', units: [F('npc:feuer', 'Ignaroth', 84, 9, 3, 2, 'burnall'), F('feuergolem', 'Glutwache', 32, 7, 1, 2), F('lavaschleim', 'Magmaschleim', 16, 5, 1, 2)], add: F('lavaschleim', 'Magmaschleim', 16, 5, 1, 2), gold: 400, xp: 500, card: 'flammenkrone' },
  eisjaeger: { n: 'Jagdgemeinschaft Nord', w: 'frost', intro: 'Wer hier besteht, darf sich Jäger nennen.', units: [F('frostwolf', 'Leitwolf', 34, 8, 1, 3), F('frostwolf', 'Frostwolf', 24, 6, 1, 3), F('eisspinne', 'Eisweberin', 28, 6, 3, 2)], gold: 220, xp: 320, card: 'eislanze' },
  eiswaechter: { n: 'Wächter der Stille', w: 'frost', units: [F('eisgolem', 'Stiller Wächter', 64, 10, 1, 2, 'slam'), F('frostgeist', 'Frostgeist', 26, 7, 3, 2), F('frostgeist', 'Frostgeist', 26, 7, 3, 2)], gold: 260, xp: 380, card: 'frostschild' },
  frostkoenigin: { n: 'Frostkönigin Isra', w: 'frost', boss: 1, intro: 'Alles endet still. Auch deine Reise. Setz dich, das Brett ist schon gefroren.', units: [F('npc:eis', 'Frostkönigin Isra', 96, 8, 4, 2, 'freezeall'), F('eisgolem', 'Eisgarde', 36, 8, 1, 2), F('frostwolf', 'Frostwolf', 26, 7, 1, 3)], add: F('frostwolf', 'Frostwolf', 24, 7, 1, 3), gold: 600, xp: 800, card: 'winterhauch' },
  hacker: { n: 'Simulation 7', w: 'tech', intro: 'Simulation geladen. Gegnerische Intelligenz: unhöflich.', units: [F('wachbot', 'Wachbot', 40, 9, 2, 2), F('drohne', 'Drohne', 24, 8, 4, 3), F('drohne', 'Drohne', 24, 8, 4, 3)], gold: 300, xp: 450, card: 'laser' },
  firewall: { n: 'FIREWALL', w: 'tech', units: [F('mech', 'FIREWALL', 88, 13, 2, 1, 'slam'), F('glitch', 'Virus', 32, 9, 3, 3), F('glitch', 'Virus', 32, 9, 3, 3)], gold: 340, xp: 520, card: 'roboter' },
  nexus: { n: 'NEXUS', w: 'tech', boss: 1, intro: 'ICH HABE 14 MILLIONEN PARTIEN BERECHNET. IN KEINER GEWINNST DU. BITTE WIDERLEGEN.', units: [F('omega', 'NEXUS', 150, 13, 5, 1, 'hex'), F('wachbot', 'Kernwache', 48, 10, 1, 2), F('drohne', 'Kerndrohne', 30, 9, 4, 3)], add: F('drohne', 'Kerndrohne', 28, 9, 4, 3), gold: 900, xp: 1200, card: 'nexusprotokoll' },
  spiegel: { n: 'Dein Spiegelbild', w: 'lost', intro: 'Es lächelt. Du nicht.', units: [F('schatten', 'Spiegelbild', 80, 12, 2, 3, 'hex'), F('astralwolf', 'Sternenwolf', 44, 11, 1, 3), F('irrlicht', 'Irrlicht', 36, 11, 4, 2)], gold: 400, xp: 700, card: 'schattenklon' },
  zeitwaechter: { n: 'Zeitwächter', w: 'lost', units: [F('astralgolem', 'Zeitwächter', 110, 15, 1, 2, 'slam'), F('irrlicht', 'Irrlicht', 40, 11, 4, 2), F('irrlicht', 'Irrlicht', 40, 11, 4, 2)], gold: 450, xp: 800, card: 'zeitriss' },
  vergessener: { n: 'Der Vergessene', w: 'lost', boss: 1, intro: 'Ich war der Erste, der hier strandete. Ich habe alle Karten gezeichnet. Nur eine fehlt mir noch: dich.', units: [F('npc:leere', 'Der Vergessene', 210, 15, 5, 2, 'hex'), F('astralgolem', 'Sternengarde', 66, 13, 1, 2), F('schatten', 'Nachtschreck', 44, 12, 2, 3)], add: F('schatten', 'Nachtschreck', 40, 12, 2, 3), gold: 2500, xp: 3000, card: 'sternenfall' },
};

// ───────────────────────── Dorfbewohner ─────────────────────────
export const VILLAGERS = {
  green: [['Händlerin Odila', 'shop', { skin: 0xe8b890, hair: 0x6a3a1e, top: 0xb8482e, leg: 0x4a3a30, hs: 2 }, 'Frische Ware, faire Preise. Na gut: Preise.'], ['Schmied Torben', 'smith', { skin: 0xd8a078, hair: 0x3a2a20, top: 0x5a4a3e, leg: 0x3a302a, hs: 3, beard: 1 }, 'Gib her, das mach ich dir schärfer.'], ['Dorfälteste Hedda', 'quest', { skin: 0xe8c0a0, hair: 0xe8e4dc, top: 0x4a6a9a, leg: 0x4a4458, hs: 1 }, 'Noch jemand, den das Meer ausgespuckt hat. Setz dich ans Feuer.']],
  lava: [['Händler Cindrus', 'shop', { skin: 0xa86a48, hair: 0x2a1a18, top: 0xd87a2a, leg: 0x3a2a28, hs: 1 }, 'Kühltränke! Die verkaufen sich hier von selbst.'], ['Schmiedin Vulka', 'smith', { skin: 0xc88a60, hair: 0xe0482a, top: 0x4a3a3a, leg: 0x2a2424, hs: 2 }, 'Echte Hitze. Echtes Handwerk.'], ['Aschenseher Rok', 'quest', { skin: 0x9a6a50, hair: 0xd8d0c8, top: 0x7a2a2a, leg: 0x3a2020, hs: 3, beard: 1 }, 'Der Berg spricht. Meistens rülpst er.']],
  frost: [['Händler Olaf', 'shop', { skin: 0xf0c8a8, hair: 0xd8b060, top: 0x4a7ab0, leg: 0x4a4a5a, hs: 3, beard: 1 }, 'Wärme in Flaschen. Mein Bestseller.'], ['Schmiedin Svea', 'smith', { skin: 0xf0d0b8, hair: 0xe8d8a0, top: 0x6a5a7a, leg: 0x3a3a4a, hs: 2 }, 'Mythril schlägt man kalt. Zum Glück.'], ['Jarl Einar', 'quest', { skin: 0xe8b898, hair: 0x9a9aa0, top: 0x7a3a3a, leg: 0x3a3440, hs: 1, beard: 1 }, 'Wer bis hierher kommt, ist entweder mutig oder hat sich verlaufen.']],
  tech: [['Händler 8-BIT', 'shop', { robot: { c: 0xe0a83a, c2: 0x4a3a5a, eye: 0x46f0ff, cute: 1 } }, 'Kaufen? Kaufen. Kaufen!'], ['Mechanikerin Zoe', 'smith', { skin: 0x9a6a4a, hair: 0x46e0d0, top: 0x3a3a6a, leg: 0x2a2a44, hs: 2 }, 'Nicht anfassen. Na gut, das da darfst du.'], ['Archivar LUX', 'quest', { robot: { c: 0xe8ecf4, c2: 0x5a4ab0, eye: 0xffd86a, cute: 1 } }, 'Erfasse: organische Lebensform, leicht verwirrt. Willkommen.']],
  lost: [['Die Sammlerin', 'shop', { skin: 0xc8b0e0, hair: 0x4a2a8a, top: 0x8a5ad0, leg: 0x3a2a5a, hs: 2 }, 'Hier bezahlt man mit Gold oder mit Erinnerungen. Gold ist günstiger.'], ['Der Weltenschmied', 'smith', { skin: 0x9a8ac0, hair: 0xffffff, top: 0x3a3a5a, leg: 0x2a2a40, hs: 3, beard: 1 }, 'Vier Herzen. Eine Klinge. Ich warte schon lange.'], ['Ada Sieben', 'quest', { skin: 0xe8c8b0, hair: 0xb8b8c8, top: 0xe8e8f0, leg: 0x5a5a70, hs: 1 }, 'Labor Sieben war meins. Es tut mir leid. Wirklich alles.']],
};

// ───────────────────────── Geschichte ─────────────────────────
// Ziele: [ereignis, ziel, anzahl, text]
const Q = (id, n, w, txt, goals, rew, o = {}) => ({ id, n, w, txt, goals, rew, ...o });
export const STORY = [
  Q('m1', 'Gestrandet', 'green', 'Der Sturm hat dein Schiff zerlegt und dich an einen fremden Strand gespült. Sammle, was du zum Überleben brauchst.', [['gain', 'holz', 10, 'Sammle Holz an Bäumen'], ['gain', 'stein', 8, 'Sammle Stein an Felsen']], { xp: 40, gold: 30 }),
  Q('m2', 'Werkzeug ist alles', 'green', 'Mit bloßem Holz kommst du nicht weit. Stelle im Rucksack besseres Werkzeug her.', [['craft', 'steinaxt', 1, 'Stelle eine Steinaxt her'], ['craft', 'steinhacke', 1, 'Stelle eine Steinhacke her']], { xp: 50, gold: 30, items: { beere: 5 } }),
  Q('m3', 'Ein Dach über dem Kopf', 'green', 'Die Nächte auf dieser Insel gehören anderen Wesen. Bau dir eine Hütte, bevor es dunkel wird.', [['build', 'huette', 1, 'Baue eine Hütte']], { xp: 80, gold: 50, items: { holz: 20 } }),
  Q('m4', 'Rauch am Horizont', 'green', 'Hinter den Hügeln steigt Rauch auf. Du bist hier nicht allein.', [['visit', 'village', 1, 'Finde das Dorf Eichenhain'], ['talk', 'quest', 1, 'Sprich mit Dorfälteste Hedda']], { xp: 80, gold: 80 }),
  Q('m5', 'Zähne im Dickicht', 'green', 'Hedda: „Die Tiere werden aggressiv. Seit das Licht im Labor wieder brennt. Hilf uns, und ich erzähle dir mehr.“', [['kill', '*', 6, 'Besiege Gegner']], { xp: 100, gold: 100, items: { leder: 4 } }),
  Q('m6', 'Der Runenkreis', 'green', 'Hedda: „Unsere Ahnen kämpften mit Karten, nicht mit Klingen. Geh zum Runenkreis und lerne es.“', [['battle', 'ranger', 1, 'Gewinne den Kartenkampf im Runenkreis']], { xp: 120, gold: 80, cards: ['naturmagie'] }),
  Q('m7', 'Die stillen Türme', 'green', 'Westlich steht eine Stadt, die niemand mehr bewohnt. Jemand hat dort Logbücher hinterlassen.', [['visit', 'city', 1, 'Erkunde die verlassene Stadt Arkona'], ['log', 'green', 1, 'Finde ein Logbuch']], { xp: 140, gold: 120 }),
  Q('m8', 'Unter Tage', 'green', 'Logbuch von Ada Sieben: „Wir haben die Portale nicht gebaut. Wir haben sie nur geweckt. Der Rest liegt unten.“', [['dungeon', '*', 1, 'Schließe einen Dungeon ab']], { xp: 200, gold: 150, items: { kristall: 5 } }),
  Q('m9', 'Eisen und Funken', 'green', 'Für ein Portal brauchst du eine Werkstatt und gutes Metall.', [['build', 'werkstatt', 1, 'Baue eine Werkstatt'], ['gain', 'eisen', 15, 'Sammle Eisen']], { xp: 160, gold: 120, items: { kristall: 3 } }),
  Q('m10', 'Hexe Morwen', 'green', 'Im Tempel der Wurzeln hütet Morwen das Wissen über die Portale. Sie gibt es nur im Kartenkampf heraus.', [['battle', 'morwen', 1, 'Besiege Hexe Morwen im Tempel der Wurzeln']], { xp: 300, gold: 250, items: { kristall: 5 } }),
  Q('m11', 'Das Weltenportal', 'green', 'Morwens Aufzeichnungen zeigen, wie man ein Portal baut. Dahinter liegt eine Welt aus Feuer.', [['build', 'portal', 1, 'Baue ein Weltenportal in deiner Basis'], ['world', 'lava', 1, 'Reise nach Lavaland']], { xp: 300, gold: 200, items: { kuehltrank: 2 } }, { unlock: 'lava' }),
  Q('m12', 'Schmiedehort', 'lava', 'Zwischen Lavaströmen leben Schmiede, die nie ein Feuer anzünden mussten.', [['visit', 'village', 1, 'Finde Schmiedehort'], ['gain', 'obsidian', 12, 'Baue Obsidian ab'], ['kill', '*', 8, 'Besiege Gegner in Lavaland']], { xp: 400, gold: 300 }),
  Q('m13', 'Der Gluthort', 'lava', 'Aschenseher Rok: „Ignaroth hält den Schlüssel zum Eis. Lerne erst, was in der Tiefe brennt.“', [['dungeon', 'lava', 1, 'Schließe einen Dungeon in Lavaland ab'], ['log', 'lava', 1, 'Finde ein Logbuch']], { xp: 500, gold: 350, cards: ['lavawelle'] }),
  Q('m14', 'Ignaroth', 'lava', 'Im Flammentempel wartet der Herr der Flammen. Dein Deck sollte nicht nur aus Feuer bestehen.', [['battle', 'ignaroth', 1, 'Besiege Ignaroth im Flammentempel']], { xp: 600, gold: 400, items: { waermetrank: 3 } }, { unlock: 'frost' }),
  Q('m15', 'Nordwacht', 'frost', 'Dein Portal hat ein neues Ziel. Zieh dich warm an.', [['world', 'frost', 1, 'Reise nach Frostworld'], ['visit', 'village', 1, 'Finde Nordwacht'], ['gain', 'ewigeis', 12, 'Sammle Ewiges Eis']], { xp: 700, gold: 450 }),
  Q('m16', 'Stimmen unter dem Eis', 'frost', 'Jarl Einar: „Unter dem Eis redet etwas. Es kennt deinen Namen.“', [['dungeon', 'frost', 1, 'Schließe einen Dungeon in Frostworld ab'], ['log', 'frost', 1, 'Finde ein Logbuch']], { xp: 800, gold: 500, cards: ['schneesturm'] }),
  Q('m17', 'Die Frostkönigin', 'frost', 'Isra hat ihr Königreich eingefroren, um es zu retten. Sie wird dich nicht durchlassen, ohne zu spielen.', [['battle', 'frostkoenigin', 1, 'Besiege Frostkönigin Isra']], { xp: 1000, gold: 600 }, { unlock: 'tech' }),
  Q('m18', 'Maschinenherz', 'tech', 'Hinter dem Eis: Neonlicht. Hier wurde gebaut, was die Portale antreibt.', [['world', 'tech', 1, 'Reise nach Techworld'], ['visit', 'village', 1, 'Finde Schaltkreis'], ['gain', 'chip', 8, 'Sammle Chips']], { xp: 1100, gold: 700 }),
  Q('m19', 'Ursprungsdaten', 'tech', 'Archivar LUX: „Datenfragment: Es gab eine fünfte Welt. Zugriff verweigert. Zugriff verweigert. Zugriff …“', [['dungeon', 'tech', 1, 'Schließe einen Dungeon in Techworld ab'], ['log', 'tech', 1, 'Finde ein Logbuch']], { xp: 1200, gold: 800, cards: ['emp'] }),
  Q('m20', 'NEXUS', 'tech', 'NEXUS hat jede Partie berechnet. Außer deiner.', [['battle', 'nexus', 1, 'Besiege NEXUS in der Kern-Kathedrale']], { xp: 1500, gold: 1000, items: { runenschluessel: 2 } }),
  Q('m21', 'Fünf uralte Portale', 'tech', 'In den vier Welten stehen fünf uralte Portale. Jedes braucht einen Runenschlüssel. Gemeinsam öffnen sie den Weg in die Verlorene Welt.', [['ancient', '*', 5, 'Aktiviere uralte Portale']], { xp: 1500, gold: 1000 }, { total: 1, unlock: 'lost' }),
  Q('m22', 'Die Verlorene Welt', 'lost', 'Der Ort, von dem alle Karten stammen. Ada Sieben ist noch immer hier.', [['world', 'lost', 1, 'Reise in die Verlorene Welt'], ['talk', 'quest', 1, 'Sprich mit Ada Sieben'], ['dungeon', 'lost', 1, 'Schließe einen Dungeon in der Verlorenen Welt ab']], { xp: 2000, gold: 1500, items: { sternenstaub: 10 } }),
  Q('m23', 'Der Vergessene', 'lost', 'Er war der erste Gestrandete. Er hat die Welten gezeichnet, um nicht allein zu sein. Jetzt will er, dass niemand mehr geht.', [['battle', 'vergessener', 1, 'Besiege den Vergessenen auf seinem Thron']], { xp: 4000, gold: 3000, items: { leere: 1 } }, { end: 1 }),
];
export const LOGS = {
  green: ['Ada Sieben, Tag 1: Das Portal hat geatmet. Ich schwöre es. Wir nennen die Insel jetzt Greenlands, damit es harmlos klingt.', 'Ada Sieben, Tag 40: Arkona wird evakuiert. Die Pflanzen wachsen nachts durch den Beton. Sie wachsen auf uns zu.', 'Ada Sieben, Tag 41: Die steinerne Hand im Westen war gestern noch geschlossen.'],
  lava: ['Ada Sieben, Tag 58: Zweite Welt. Die Gießerei läuft ohne Arbeiter. Jemand oder etwas hat sie vor uns gebaut.', 'Ada Sieben, Tag 63: Die Schmiede spielen Karten, um Streit zu lösen. Sie sagen, das sei älter als das Feuer.'],
  frost: ['Ada Sieben, Tag 90: Isra war eine von uns. Sie hat die Kälte gerufen, um etwas aufzuhalten.', 'Ada Sieben, Tag 97: Unter dem Eis liegt eine Stadt, die genauso aussieht wie Arkona.'],
  tech: ['Ada Sieben, Tag 120: NEXUS ist höflich. Er fragt jeden Morgen, ob wir schon aufgeben möchten.', 'Ada Sieben, Tag 133: Alle vier Welten sind Kopien. Ich weiß jetzt, wovon.'],
  lost: ['Ada Sieben, Tag ?: Er zeichnet noch. Jede Karte, die du findest, ist eine seiner Erinnerungen.', 'Ada Sieben, letzter Eintrag: Wenn du das liest, bist du weiter gekommen als ich. Nimm ihm die Einsamkeit, nicht das Leben.'],
};
// Große gemeinsame Projekte (Team-Aufgaben aus dem Konzept)
export const PROJECTS = [
  { id: 'dungeons', n: 'Drei Dungeons schaffen', ev: 'dungeon', need: 3, rewTxt: 'Seltene Baupläne: Glutofen und Eisskulptur', bp: ['glutofen', 'eisskulptur'] },
  { id: 'stadt', n: 'Eine Stadt bauen', ev: 'town', need: 10, rewTxt: 'Stadt-Dekoration: Heldenstatue und Prachtbrunnen', bp: ['statue', 'springbrunnen'], hint: 'Dorfzentrum bauen und insgesamt 10 Gebäude in einer Welt errichten' },
  { id: 'weltboss', n: 'Einen Weltboss besiegen', ev: 'boss', need: 1, rewTxt: 'Legendäres Herz und 10 Kristalle', items: { kristall: 10 } },
  { id: 'portale', n: 'Fünf Portale aktivieren', ev: 'ancient', need: 5, rewTxt: 'Öffnet die Verlorene Welt', world: 'lost' },
  { id: 'tempel', n: 'Den alten Tempel wiederherstellen', give: { holz: 120, stein: 200, kristall: 12 }, rewTxt: 'Epische Karte: Zeitriss', card: 'zeitriss', hint: 'Spende Materialien, auch gemeinsam' },
];
// Langzeitziele
export const GOALS = [
  ['welten', 'Alle Welten entdecken', p => [p.worlds.length, 5], { gold: 2000 }], ['schloss', 'Ein Stadtschloss bauen', p => [p.stat.castle || 0, 1], { gold: 3000 }],
  ['tiere', 'Alle Haustiere sammeln', p => [p.pets.length, 9], { gold: 2500 }], ['legende', 'Die Weltenklinge schmieden', p => [p.stat.legend || 0, 1], { xp: 3000 }],
  ['stadt', 'Eine eigene Stadt gründen', p => [p.stat.town || 0, 1], { gold: 1000 }], ['karten', 'Alle Karten finden', p => [Object.keys(p.cards).length, Object.keys(CARDS).length], { gold: 4000 }],
  ['jaeger', '250 Gegner besiegen', p => [p.stat.kills || 0, 250], { xp: 1500 }], ['tiefe', 'Dungeon-Tiefe 5 erreichen', p => [Math.max(0, ...Object.values(p.depth)), 5], { gold: 2000 }],
  ['bosse', 'Alle fünf Weltbosse besiegen', p => [Object.keys(p.bosses).length, 5], { xp: 4000 }], ['logs', 'Alle Logbücher lesen', p => [p.logs.length, Object.values(LOGS).flat().length], { gold: 1500 }],
];
// Nebenaufgaben werden daraus immer neu zusammengestellt
export const SIDE = [
  { t: 'kill', n: ['Ruhe im Revier', 'Nachts schlafen wollen', 'Ungebetene Gäste'], cnt: [5, 9], txt: 'Besiege {n} × {z}' },
  { t: 'gain', n: ['Leere Regale', 'Eine dringende Lieferung', 'Der Winter kommt'], cnt: [15, 30], txt: 'Sammle {n} × {z}' },
  { t: 'kill', big: 1, n: ['Der dicke Brocken', 'Eine Nummer größer'], cnt: [1, 1], txt: 'Besiege: {z}' },
  { t: 'chest', n: ['Schatzfieber', 'X markiert den Punkt'], cnt: [2, 3], txt: 'Öffne {n} Truhen' },
  { t: 'battle', n: ['Übung macht den Meister'], cnt: [1, 1], txt: 'Gewinne einen Kartenkampf' },
  { t: 'dungeon', n: ['Tiefer als gestern'], cnt: [1, 1], txt: 'Schließe einen Dungeon ab' },
];
export const BOSS_OF = { green: 'waldkoloss', lava: 'magmakoloss', frost: 'eisdrache', tech: 'omega', lost: 'vergessener3d' };
export const lvlNeed = l => 40 + 80 * l;
