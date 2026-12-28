# 🎢 Marvelous Marbles

**Zufällige, spannende Bauanleitungen für Hubelino-kompatible Kugelbahnen, die genau zu eurem Bausteine-Bestand passen.**

Ein Familienprojekt: Der Generator erfindet Kugelbahn-Baupläne im Stil der offiziellen Anleitungen, die Familie baut sie nach, prüft sie mit echten Kugeln und sagt, ob die Bahn gut war. Aus dem Feedback lernen wir für die nächste Bahn.

> **Hinweis:** Inoffizielles Fan-Projekt. Hubelino ist eine Marke der Hubelino GmbH; dieses Projekt steht in keiner Verbindung dazu. Es funktioniert mit jedem steckbausteinkompatiblen Kugelbahn-System (Hubelino, Duplo-Kombinationen etc.).

---

## Anforderungen & Vision

Diese Anforderungen sind die ursprüngliche Familien-Wunschliste (Dezember 2026). Sie sind der Maßstab für alles, was hier eingebaut wird. Die detaillierte Ausarbeitung mit Status steht in **[docs/SPEC.md](docs/SPEC.md)**.

1. **Bauplan wie im Original:** Die Website zeigt die Bausteine als fertigen Bauplan, so wie die Hubelino-Anleitungen auf deren Webseite.
2. **Immer neue Ideen:** Die App muss per Zufall immer neue Baupläne, Ideen und ganze Bauwerke generieren, uns gehen nie die Anleitungen aus.
3. **Verrückt & spannend:** Die Bahnen sollen überraschend, spannend und interessant sein (Kurven, Kehren, Tunnel, Über- und Unterführungen).
4. **Größe einstellbar:** klein, mittel, groß.
5. **Set einstellbar:** Auswahl des Hubelino-Sets, das man besitzt (Start: Baukasten maxi). Der Generator verbaut nur vorhandene Teile.
6. **Nachbauen & verifizieren:** Wir bauen die Pläne nach und sagen der App, ob sie eine gute Idee waren oder was verbessert werden muss.

## Features (Stand v0.1)

- 🎲 **Zufallsgenerator** mit Namen, Spannungs- und Schwierigkeitswert pro Bahn
- 🗺️ **Bauplan-Ansicht**: Echte 3D-Ansicht mit Three.js – Bahnelemente als massive Vollziegel mit eingelassener Laufrinne wie die Original-Teile (glatte Oberseiten, ohne Noppen), Baustein-Stütztürmen, Tunneldächern als aufgesetzte Ziegel mit Noppen, Gefälle und rollender Kugel, mit vier Perspektiven (Anleitung, Draufsicht, Vogelperspektive, Seitansicht), Drehung und Zoom per Buttons (kein Drag/Scroll) und Baufortschritt-Regler
- 🧱 **Schritt-für-Schritt-Anleitung**: Phase Stütztürme, dann jedes Teil einzeln mit Position (Spalte/Reihe), Ausrichtung, Ebene und Mini-Karte mit Hervorhebung
- 📋 **Stückliste**: gebraucht vs. vorhanden, inklusive geschätzter Stütz-Bausteine
- 🔍 **Kugel-Check**: automatische Prüfungen (stets abwärts, keine Kollisionen, keine zu langen Flachstrecken)
- 🏆 **Verifikation & Verlauf**: Bewertung gebauter Bahnen, jede Bahn über ihren Code jederzeit exakt reproduzierbar
- 📖 **Fertige Bauanleitungen**: Feste Modell-Bibliothek (8 eigene Entwürfe von mini bis riesig) mit 3D-Mini-Vorschau, 3D-Ansicht, Schritt-für-Schritt und Stückliste – darunter drei **Riesen-Bahnen mit über 200 Teilen** (bis 32 Etagen, 731 Noppen Strecke, 180 Über-/Unterführungen, 61 cm hoch) – plus Link zu den offiziellen Hubelino-Original-PDFs (urheberrechtlich geschützt, daher verlinkt statt kopiert)
- ✅ **Bahn-Prüfer**: Jede fertige Bahn wird vor dem Anzeigen nachgerechnet (Raster, Kollisionen, Ebenen, Kanal-Anschluss, Bestand). Die großen Bahnen stehen als Text in einer eigenen Bahn-Notation und werden von einem Parser gelesen; `npm test` prüft alles.
- 🧰 **Bestandsverwaltung**: Set-Vorlagen der originalen Hubelino-Kugelbahn-Sets (Baukasten mini/basis/maxi/mega, Bahnelemente-Set 55 und 128) und freie Zähler je Teiltyp
- 🐭🦊🐲 **Größen** klein/mittel/groß und **Stile** (gemischt, kurvenreich, rasant)

## Schnellstart

```bash
npm install
npm run dev      # Entwicklungsserver
npm run build    # Produktions-Build nach dist/
npm run preview  # Build lokal ansehen
npm test         # alle fertigen Bahnen prüfen (Parser + Nachrechnen, Node 22+)
```

## Projektstruktur

```
marvelous-marbles/
├── docs/
│   └── SPEC.md        # Anforderungen, Domänenmodell, Algorithmus, Roadmap
├── src/
│   ├── engine.js      # Kern: Geometrie, Kollisionsprüfung, Zufallsgenerator (pure Logik, kein React)
│   ├── models.js      # Fertige Bauanleitungen: handentworfene Modelle + Builder (nutzt die Engine)
│   ├── trackParser.js # Bahn-Notation: Parser und Prüfer (Nachrechnen der Teilefolge)
│   ├── trackTexts.js  # Die großen fertigen Bahnen als Text in der Bahn-Notation
│   ├── track3d.js     # 3D-Geometrie der Bahnelemente (Three.js, aus Engine-Daten)
│   ├── Scene3D.jsx    # 3D-Ansicht: Kamera, Licht, Orbit-Steuerung, rollende Kugel
│   ├── App.jsx        # UI: Bauplan, fertige Anleitungen, Schritt-für-Schritt, Stückliste, Bestand, Verlauf
│   ├── index.css      # Tailwind-Einbindung
│   └── main.jsx       # Einstieg
├── scripts/
│   └── check-tracks.mjs  # npm test: prüft alle fertigen Bahnen
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Wie der Generator funktioniert (Kurzfassung)

Die Engine plant auf einem Duplo-Stud-Raster (Draufsicht) mit Ebenen: Jedes Bahnelement hat einen footprint, Ein- und Ausstieg sowie ein Gefälle (Rutschen senken die Bahn um eine Baustein-Höhe). Ein gewichteter Random Walk läuft vom Startstück auf Ebene N bis zum Zielstück auf Ebene 0:

- **Gefälle-Planung** verteilt die Rutschen gleichmäßig über die Strecke (Budget je Ebene), damit die Kugel in Schwung bleibt
- **Kollisionsprüfung** verhindert Überlappungen auf gleicher Ebene und sorgt für mindestens eine Baustein-Höhe Abstand bei Kreuzungen (Über-/Unterführungen sind ausdrücklich erlaubt und erwünscht)
- **Bestands-Grenzen**: Es werden nur Teile verbaut, die im eigenen Set vorhanden sind
- **Retry**: Klemmt der Weg (eingemauert, kein Zielplatz), startet der Versuch neu (deterministisch über Seed)
- **Finalisierung**: Stütztürme, Tunnel, Höhenprofil, Stückliste, Spannungswert und Bahnname

Details und Regeln: **[docs/SPEC.md](docs/SPEC.md)**

## Neue (große) Bahn hinzufügen

Die großen fertigen Bahnen stehen in **[src/trackTexts.js](src/trackTexts.js)** als Text; sie haben mindestens
200 Teile (das prüft `npm test`) und brauchen die **Sammlung XXL** (4× Baukasten mega + 2× Bahnelemente-Set 128,
im Tab „Mein Bestand“ als Empfehlung hinterlegt). Ein Eintrag sieht so aus:

```
id: riesen-schlange
name: Riesen-Schlange
beschreibung: Kurzer Text für die Modellkarte.
set: mega585
start: 23 20 west 9
tunnel: 3 4 6 10
teile: start c2l s8 r4 c4r s8 wr6
  c4l cr4r s4 c4r r4 c4r s8
  cr4r s8 c4r cr4l x2 c4l cr4l s2
  c2l c2r c2l r2 c2l s4 r2 c4r s4 end
```

- `start:` Spalte, Reihe, Richtung (`o/ost`, `s/süd`, `w/west`, `n/nord` oder `0–3`), Start-Ebene = Anzahl der Rutschen.
- `teile:` Teil-Schlüssel aus [src/pieces.json](src/pieces.json) in Fahrtrichtung; `s8*3` heißt „Teil dreimal“, `#` ist Kommentar,
  Zeilen ohne Schlüssel setzen die Liste fort.
- `tunnel:` Indizes (ab 1) der Teile, die ein Tunneldach bekommen – nur mittlere/lange Bahnen und Rutschen.

Danach `npm test` laufen lassen: Der Prüfer rechnet die Folge Teil für Teil nach und meldet Kollisionen, Ebenensprünge,
Lücken im Laufkanal, verbotene Tunneldächer und fehlende Teile im Set – mit Zeilen- bzw. Teilnummer. Bahnen unter
200 Teilen gelten dort als Fehler.

## Roadmap

Ideen für später (Reihenfolge offen):

- [ ] Hubelino **pi-System**-Elemente als weitere Teiltypen
- [ ] Bahn-Editor: eigene Bahnen zeichnen und vom Kugel-Check prüfen lassen
- [ ] 3D-Vorschau der Bahn (drei.js)
- [ ] PDF-Export der Schritt-für-Schritt-Anleitung zum Ausdrucken
- [ ] Bessere Kugel-Physik (Geschwindigkeitsmodell je Bahnelement)
- [ ] Fotos gebauter Bahnen ans Verlauf-Ergebnis anhängen
- [ ] Mehrspieler-Modus: zwei Bahnen mit gemeinsamem Ziel

## Sicherheitshinweis

Alle Pläne sind Vorschläge. Stütztürme immer so bauen, dass nichts kippen kann, und bei kleinen Kindern auf stabile Bauweise achten.

---

*Frohes Kugelbahn-Bauen!* ⚽

### Generierte Bahn prüfen

Unter **Bahn prüfen** simuliert ein lokaler Web Worker eine einzelne Kugel über
die gesamte generierte Bahn. Die Testreihe verwendet je Start 0,20 bis 0,80 m/s
in Schritten von 0,15 m/s. Die Felder in der Ergebnistabelle starten die
Wiedergabe. Ein Wechsel der Bahn oder des Tabs beendet die Prüfung.
Die Kugel im Bauplan zeigt weiterhin nur den schematischen Verlauf.

Rapier rechnet mit 240 Schritten pro Sekunde. Die Kugel muss die Übergänge
eines verbundenen Weges in Reihenfolge und dann die Zielmitte überqueren.
Nach 20 Sekunden ist das Ergebnis offen. Die Trefferquote beschreibt nur die
getesteten Läufe. Für Standardteile und manuell definierte Formen werden
Näherungen verwendet, für erkannte Druckteile das lokale Dreiecksnetz.
Bei hinterlegten Steinformaten zählen die Stützen als Hindernisse. Fertigungstoleranzen und der Fang im Ziel sind nicht modelliert.
Die zentrierten Kurvenanschlüsse können bei älteren Bahncodes die generierte
Anordnung ändern. Feste Anleitungen behalten ihre Koordinaten.

`npm test` prüft unter anderem die Gesamtbahn. Optional testet
`node scripts/check-track-physics.mjs /pfad/zu/Swirl.3mf` vier Starts mit
dem lokal bereitgestellten Modell (Maxi, Mittel, Gemischt, Code `test`,
ein Pflichtteil). Die Datei gehört nicht zum Repository.

### Beste Bahn suchen

Im Bauplan startet **Beste Bahn suchen** einen lokalen Vergleich im Web Worker.
Die aktuelle Bahn und bis zu zwei verschiedene Varianten verwenden dieselben
Vorgaben für Größe, Stil, Bestand und Mengen. Bei Verzweigungen bleibt das
Netzbauteil gleich. Die Suche prüft höchstens 23 zusätzliche Bahncodes auf
passende Layouts. Jede ausgewählte Variante durchläuft dieselbe vollständige
Testreihe wie unter **Bahn prüfen**.

Ein Entwurf scheidet aus, sobald ein Start in allen fünf Läufen ohne Treffer
bleibt. Unter den übrigen entscheidet zuerst die Gesamtzahl der Treffer, dann
die Trefferzahl am schwächsten Start, weniger eindeutige Fehler und zuletzt
die Anzahl erreichter Ziele. Ein Zeitlimit zählt weder als Treffer noch als
eindeutiger Fehler. Bei gleichem Ergebnis hat die Ausgangsbahn Vorrang.
Wenn keine Variante geeignet ist, bleibt der ursprüngliche Plan erhalten.

Die Auswahl aktualisiert den Bahncode automatisch. Die Vergleichstabelle
bietet die Rückkehr zur Ausgangsbahn, solange der Bauplan geöffnet bleibt.
Tabwechsel und Änderungen der Vorgaben beenden die Suche. Große Druckmodelle
können mehrere Minuten brauchen. Ein einzelner Treffer pro Start garantiert
weder, dass alle Ziele erreicht werden, noch einen funktionierenden Aufbau.

Optionaler Test mit der lokal vorliegenden 3MF-Datei für vier Starts und
drei Varianten über `node scripts/check-selection.mjs /pfad/zu/Swirl.3mf`.

### Mehrstöckige Bahnen mit verzweigten Druckteilen

Nach dem Import eines verzweigten Modells unter **Mein Bestand** auf
**Einbauen** klicken und **Mehrstöckig** aktivieren. Der Modus plant für
jeden Eingang ein Startstück und für jeden Ausgang ein Ziel. Klein, Mittel
und Groß verwenden bis zu eine, zwei und drei große Platten mit jeweils
20 × 28 Noppen in einer Reihe. Der Stil beeinflusst Kurven und Gefälle.
Die bisherige Planung bleibt bei deaktivierter Option erhalten.

Die Zweige wachsen von den Anschlüssen aus. Die oberen Strecken können
untere Rinnen auf langen Geraden überspannen. Beide Brückenenden bleiben
frei für Stützen. Die Planung verteilt die Last auf 2 × 2 Auflagen. Die
Klemmung am Druckteil und die Kippsicherheit müssen beim Aufbau geprüft werden.

Beispiel mit Maxi und Mega, je einmal, ohne Bestandskorrekturen, mit
Swirl als einzigem Pflichtteil, Groß, Gemischt, Mehrstöckig und Code
`43`. Der optionale Test `node scripts/check-multilevel.mjs /pfad/zu/Swirl.3mf`
prüft auch Anschlüsse, Belegung und die 20 vollständigen Kugelläufe.

### Unterkonstruktion mit Set-Steinen

Der Generator verwendet die Stückzahlen aus den Herstellerbildern von
[Maxi 420572](https://hubelino.de/products/baukasten-maxi-213-teilig) und
[Mega 420633](https://hubelino.de/products/baukasten-mega-585-teilig).
Die glatten Decksteine werden separat gezählt. Bei Setmischungen mit
weiteren Bausteinformen ohne hinterlegten Bestand und bei festen
Anleitungen bleibt es bei der bisherigen Schätzung.

Für jede Lage werden benachbarte Auflagen zusammengefasst. Die Suche
variiert die Ausrichtung, bevorzugt längere Steine und prüft Bestand
und Mengenlimits. Sie liefert keine Garantie für das globale Minimum.
Die Ansicht „Schritt für Schritt“ nummeriert jede Lage einzeln.
„Stückliste“ zeigt den Verbrauch pro Format. Gesamtmengenänderungen
ergänzen keine unbekannten Steinformate. Die Physik berücksichtigt die
Steine als feste Quader. Noppen, Klemmkraft und Kippstabilität sind
am echten Aufbau zu prüfen.

### Start und Veröffentlichung prüfen

Bei fehlender 3D-Unterstützung bleibt der Bauplan als nummerierte Draufsicht
verfügbar. Bei einem Fehler beim Laden der Einstellungen öffnet „Temporär
starten“ eine Sitzung ohne den bisherigen Speicherstand zu überschreiben.
Der optionale Test `python3 scripts/check-startup.py` verwendet Python
Playwright und Chromium mit einer laufenden lokalen Vite-Vorschau.

Beim Veröffentlichen auf GitHub Pages die Dateien aus den letzten beiden
Builds unter `assets/` beibehalten. Eine noch zwischengespeicherte Startseite
verweist während des Versionswechsels auf diese Dateinamen.
