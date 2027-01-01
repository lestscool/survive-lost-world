# SURVIVE: The Lost World

Open-World-Survival-Abenteuer im Browser, allein oder mit bis zu acht Freunden. Optimiert für iPad und Safari, läuft auch auf Handy und Computer. Keine Installation, kein Build-Schritt.

## Online stellen mit GitHub Pages

1. Auf [github.com](https://github.com) anmelden und ein neues Repository anlegen, zum Beispiel `survive-lost-world`. Sichtbarkeit: **Public**.
2. Im leeren Repository auf **uploading an existing file** klicken.
3. Den **Inhalt** dieses Ordners in das Fenster ziehen (nicht den Ordner selbst). `index.html` muss ganz oben im Repository liegen. Danach **Commit changes**.
4. **Settings → Pages** öffnen. Unter **Source** „Deploy from a branch“ wählen, darunter den Branch `main` und den Ordner `/ (root)`. **Save**.
5. Nach ein bis zwei Minuten steht dort die Adresse: `https://DEIN-NAME.github.io/survive-lost-world/`

Zum Aktualisieren die geänderten Dateien auf demselben Weg erneut hochladen. Zeigt das iPad noch die alte Fassung, die Seite einmal neu laden.

**Wie eine App auf dem iPad:** Adresse in Safari öffnen, **Teilen → Zum Home-Bildschirm**. Das Spiel startet dann im Vollbild. Die App auf dem Home-Bildschirm kann eigene Spielstände haben; über **Optionen** lässt sich ein Stand als Datei sichern und unter **Spielstände** wieder laden.

## Steuerung

| Aktion | Touch | Tastatur und Maus |
| --- | --- | --- |
| Laufen | Finger links aufsetzen und ziehen | W A S D |
| Umsehen | rechts wischen | Maus ziehen |
| Zoom | zwei Finger rechts | Mausrad |
| Angreifen, Abbauen | großer Knopf | linke Maustaste |
| Springen, Gleiten | Pfeil nach oben | Leertaste |
| Ausweichen | Windsymbol | Umschalt |
| Spezialfähigkeit | Knopf über dem Angriff | Q |
| Waffe wechseln | kleiner Knopf | R |
| Benutzen, Sprechen | eingeblendeter Knopf | E |
| Rucksack, Bauen, Karte | Leiste oben rechts | I, B, M |

Linkshänder-Modus, Empfindlichkeit, Grafikqualität und Lautstärke stehen in den Optionen.

## Mit Freunden spielen

**Freunde → Meine Welt öffnen** zeigt einen Code. Die anderen wählen im Startmenü **Freunden beitreten** und geben ihn ein. Die Geräte verbinden sich direkt miteinander (WebRTC). Für den Verbindungsaufbau wird der kostenlose öffentliche Vermittlungsdienst von PeerJS benutzt. Manche Schul- oder Firmennetze blockieren solche Verbindungen.

## Spielstände

Spielstände liegen nur im Browser des jeweiligen Geräts. Wer die Websitedaten löscht, löscht auch den Spielstand. Safari kann Daten lange nicht besuchter Seiten selbst entfernen, darum wichtige Stände in den Optionen als Datei sichern.

## Lokal testen

Mit [Node.js](https://nodejs.org):

```
node tools/dev-server.mjs
```

Danach `http://localhost:8130` öffnen. Ein Doppelklick auf `index.html` reicht nicht, weil Browser Module nur über einen Server laden.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `js/main.js` | Start, Spielschleife, Weltenwechsel, Ereignisse |
| `js/data.js` | alle Werte: Gegenstände, Karten, Gegner, Gebäude, Story |
| `js/world.js`, `js/dungeon.js`, `js/structures.js` | Welten, Dungeons, Bauwerke |
| `js/gfx.js`, `js/models.js`, `js/fx.js` | Materialien, Modelle, Partikel |
| `js/post.js` | Spiegelung, Ambient Occlusion, Nebel, Bloom, Bewegungsunschärfe, Farben (Stufen: `QL` in `js/main.js`) |
| `js/player.js`, `js/creatures.js`, `js/input.js` | Figur und Kamera, Gegner und Begleiter, Eingabe |
| `js/battle.js`, `js/battleui.js` | Kartenkampf: Regeln und Darstellung |
| `js/building.js`, `js/progress.js` | Bauen, Fortschritt und Speichern |
| `js/ui.js`, `js/menus.js`, `js/icons.js` | Anzeigen, Menüs, Symbole |
| `js/net.js`, `js/audio.js` | Mehrspieler, Klang |

## Lizenzen

[Three.js](https://threejs.org) und [PeerJS](https://peerjs.com): MIT. Schriftfamilie Alegreya: SIL Open Font License. Die Lizenztexte liegen in `lib/` und `fonts/`.
