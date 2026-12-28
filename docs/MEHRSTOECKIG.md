# Mehrstöckige Bahnen

Unter „Mein Set“ einen Mega-Baukasten auswählen und „Mehrstöckig“ aktivieren. Ohne verzweigtes Pflichtdruckteil dient eine Weiche als zentraler Verteiler. Mit einem verzweigten Pflichtdruckteil kann der Planer zusätzliche Weichen hinter den Ausgängen einbauen. Unter „Mein Bestand“ lässt sich die Anzahl der Weichen und Wippen begrenzen. Minimum 1 macht ein Bauteil zur Pflicht, Maximum 0 schließt es aus.

## Streckenlänge

„Gemischt“ bedient alle Einläufe. „Langstrecke“ bevorzugt lange durchgehende Fahrten. Dafür wählt der Planer schrittweise die Einläufe, über die möglichst viele bisher unerreichbare Ausgänge des Druckteils erreichbar werden. Die restlichen Einläufe bleiben frei. Bei wenigen Start- und Zielstücken beginnen einzelne Einläufe auf kurzen Geraden. Dort muss die Kugel von Hand angeschoben werden.

Die Längen im Bauplan sind Näherungen entlang der Rinnenmitten mit Höhenunterschieden. Sie lassen den unbekannten Weg im zentralen Verteiler aus. Unter „Bahn prüfen“ wird der simulierte Weg der Kugel einschließlich Verteiler in Schritten von 1/240 Sekunde gemessen. Die automatisch verglichenen Varianten werden zuerst nach der Zuverlässigkeit und den erreichten Zielen bewertet. Bei Gleichstand zählt die mittlere Länge erfolgreicher Fahrten.

## Weichen und Wippen

- Jede Weiche hat zwei Kollisionsmodelle. Sobald die Kugel den Ausgang passiert und die Weiche verlassen hat, wechselt die betreffende Weiche im Automatikmodus zur anderen Stellung. Sie behält die Stellung für den nächsten Einzellauf. Jede Testreihe beginnt mit der gewählten Ausgangsstellung. Bei „Fest links“ und „Fest rechts“ entfällt der Wechsel.
- Die Umschaltung ist ein vereinfachtes Modell mit zwei Zuständen. Die Bewegung in der Wiedergabe veranschaulicht den Wechsel. Die konkrete Lagermechanik und gleichzeitige Kontakte mehrerer Kugeln werden nicht simuliert.
- Die Wippe hat eine mittige 2×2-Auflage und einen reservierten Bewegungsraum. Die Kollisionsrinne bewegt sich nach einem Drehmomentmodell mit Kugellast, Trägheit, Dämpfung, Rückstellung und Anschlägen. Die Berechnung verwendet als Annahmen 10×2 Noppen, eine Ebene Höhenverlust, 8 g Wippenmasse und rund 14° maximalen Kippwinkel. Die Werte sind nicht am Original vermessen. Die Wippe beginnt jede Fahrt unbelastet.
- Im Bauplan sind Wippen pink und Weichen orange. „Bahn prüfen“ zeigt den Verlauf, die betätigten Weichen und den maximalen Kippwinkel während der gewählten Fahrt. Ohne WebGL bleiben die Ergebnisse als Text verfügbar.

## Planung und Grenzen

Jede Noppe kann mehrere getrennte Höhenintervalle aufnehmen. Der Planer prüft rechteckige Hüllräume, Freiraum und Stützen. Ein tragendes Tunneldach kann eine darüberliegende Säule tragen. Druckteilanschlüsse dürfen in den Rand des Druckteils hineinreichen. Wenderutschen werden derzeit in Rechtsrichtung geplant. Die Anzeige zählt rechtwinklige Kreuzungen gerader Mittellinien.

Pro Streckenarm werden bis zu zwei Alternativen verglichen. Die Suche kann frühere Arme zurücknehmen. Anschließend variiert sie die Höhe des Verteilers und die Position der Rutschen. Bei Verlängerungen an den Enden prüft sie erneut die Belegung, den Materialbestand und die Stützsteine. Der bisherige Planer bleibt als Ausweichlösung verfügbar, sofern keine Aktionsteile vorgeschrieben sind. Die generierten Wege sind Entwürfe. Passung, Standfestigkeit und mechanische Funktion müssen am Modell geprüft werden.

## Reproduzierbarer Test

Maxi und Mega je einmal, Größe Groß, Mehrstöckig, Code 43, Swirl.3mf als einziges Pflichtdruckteil mit Minimum 1. Sonstige Mengen unverändert. Die private Druckdatei ist nicht im Repository enthalten.

```sh
npm test
node scripts/check-multilevel.mjs /pfad/zu/Swirl.3mf
```

Der zweite Test prüft Anschlüsse, Belegung, Stützen, Materialgrenzen und Bewegungen. Er startet für beide anfänglichen Weichenstellungen je fünf Geschwindigkeiten pro Start. Für „Gemischt“ sind es 40 Fahrten und für „Langstrecke“ zehn. Ein Lauf zählt nur nach allen Übergängen bis zum Ziel.
