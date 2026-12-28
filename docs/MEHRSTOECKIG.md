# Mehrstöckige Bahnen

Unter „Mein Set“ einen Mega-Baukasten auswählen und „Mehrstöckig“ aktivieren. Ohne verzweigtes Pflichtdruckteil dient eine Weiche als zentraler Verteiler. Mit einem verzweigten Pflichtdruckteil kann der Planer zusätzliche Weichen hinter den Ausgängen einbauen. Unter „Mein Bestand“ lässt sich die Anzahl begrenzen. Der bisherige Planer bleibt als Ausweichlösung verfügbar, sofern keine Weiche vorgeschrieben ist.

## Planung und Grenzen

- Der Planer reserviert die Anschlüsse und verzweigt ausgewählte Ausläufe. Bei zu wenigen Terminals beginnen einzelne Einläufe auf kurzen Geraden. Die Kugel muss dort von Hand angeschoben werden.
- Jede Noppe kann mehrere getrennte Höhenintervalle aufnehmen. Der Planer prüft rechteckige Hüllräume mit zwei Ebenen Freiraum ab Rinnenbasis sowie Stützen. Ein tragendes Tunneldach kann eine darüberliegende Säule tragen. Die Druckteilanschlüsse dürfen in den Rand des Druckteils hineinreichen. Die Passung und Belastbarkeit sind am Modell zu prüfen.
- Pro Streckenarm werden bis zu zwei Alternativen verglichen. Die Suche kann frühere Arme zurücknehmen. Anschließend variiert sie die Höhe des Verteilers und die Position der Rutschen. Länge der kürzesten und mittleren Fahrt, lange flache Abschnitte, Überlagerungen, Weichen, Kehren und verbaute Teile beeinflussen die Bewertung.
- Die Anzeige zählt rechtwinklige Kreuzungen gerader Mittellinien. Die Routen im Auswahlfeld sind mögliche Verbindungen. Welche tatsächlich funktionieren, untersucht „Bahn prüfen“. Weichen sind als zwei alternative feste Kurven mit einer Ebene Gefälle angenähert. Alle Weichen werden gemeinsam nach links oder rechts gestellt. Das Modell simuliert keine Schaltmechanik. Wenderutschen werden derzeit in Rechtsrichtung geplant.
- „Beste Bahn suchen“ prüft bei Weichen beide Stellungen. Die normale Generierung verwendet eine geometrische Bewertung. Eine erfolgreiche Simulation ersetzt keinen realen Aufbau.

## Reproduzierbarer Test

Maxi und Mega je einmal, Größe Groß, Stil Gemischt, Mehrstöckig, Code 43, Swirl.3mf als einziges Pflichtdruckteil mit Minimum 1. Sonstige Mengen unverändert. Die private Druckdatei ist nicht im Repository enthalten.

```sh
npm test
node scripts/check-multilevel.mjs /pfad/zu/Swirl.3mf
```

Der zweite Test prüft Anschlüsse, Belegung, Stützen, Materialgrenzen sowie vier Starts bei fünf Geschwindigkeiten für beide festen Weichenstellungen. Die Simulation zählt einen Lauf erst nach allen Übergängen bis zum Ziel.
