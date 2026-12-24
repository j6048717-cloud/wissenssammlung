---
titel: Wahrscheinlichkeit
slug: wahrscheinlichkeit
bereich: mathematik
unterbereich: statistik
tags: [wahrscheinlichkeit, stochastik, axiome, kolmogorov, statistik]
status: gesichert
zuletzt_geprueft: 2026-12-24
kurzfassung: "Wahrscheinlichkeit ist ein Maß dafür, wie sicher oder unsicher ein Ereignis ist, ausgedrückt durch eine Zahl zwischen 0 und 1. Die moderne mathematische Theorie geht auf ein Axiomensystem von Andrej Kolmogorow von 1933 zurück, in dem Wahrscheinlichkeiten nichtnegativ, normiert und additiv sind. Was eine Wahrscheinlichkeitsaussage inhaltlich bedeutet, ist dagegen philosophisch umstritten."
verwandt: [korrelation]
quellen:
  - titel: "Interpretations of Probability"
    herausgeber: "Stanford Encyclopedia of Philosophy"
    url: "https://plato.stanford.edu/entries/probability-interpret/"
---

## Erklärung

Die Stanford Encyclopedia of Philosophy (SEP) beginnt mit Beispielen für Wahrscheinlichkeitsaussagen: dass eine Partei die nächste Wahl wahrscheinlich gewinnt, dass eine Münze ebenso wahrscheinlich Kopf wie Zahl zeigt, dass morgen zu 30 Prozent Regen zu erwarten ist, oder dass ein Radiumatom mit einer Wahrscheinlichkeit von etwa 0,0004 in einem Jahr zerfällt.

Der Artikel unterscheidet zwei Fragen. Die eine betrifft die Bedeutung solcher Sätze, die andere die Deutung einer formalen Theorie. In der engeren Verwendung gibt eine "Interpretation" den Grundbegriffen eines formalen Systems Bedeutungen, sodass dessen Axiome und Sätze zu wahren Aussagen über einen Gegenstand werden. Für die Wahrscheinlichkeit sei das übliche formale System die Axiomatisierung von Kolmogorow.

### Die Axiome

Nach dieser Darstellung liegen Wahrscheinlichkeiten zwischen 0 und 1 einschließlich und sind additiv. Formal wird eine nichtleere Menge Ω betrachtet, die "Allmenge", und eine Menge F von Teilmengen von Ω, die Ω enthält und unter Komplementbildung und Vereinigung abgeschlossen ist. Eine Funktion P von F in die reellen Zahlen heißt Wahrscheinlichkeitsfunktion, wenn gilt: P(A) ist größer oder gleich 0 für alle A aus F; P(Ω) ist gleich 1; und für zwei disjunkte Mengen A und B aus F gilt P(A ∪ B) = P(A) + P(B). Das Tripel aus Ω, F und P heißt Wahrscheinlichkeitsraum; die SEP nennt dies Kolmogorows "elementare Theorie der Wahrscheinlichkeit".

Die Axiome der Nichtnegativität und der Normierung seien weitgehend Konvention, so der Artikel. Nicht trivial sei aber, dass Wahrscheinlichkeitsfunktionen mindestens die Werte 0 und 1 annehmen und einen größten Wert haben, anders als etwa Länge oder Volumen, die unbeschränkt sind.

Als Beispiel dient ein einmaliger Würfelwurf mit Ω = {1, 2, 3, 4, 5, 6} und F als Menge aller Teilmengen. Bei natürlicher Zuweisung ergeben sich Werte wie P({1}) = 1/6, P(gerade) = 3/6 und für "ungerade oder kleiner als 4" der Wert 1/2 + 1/2 − 2/6 = 4/6.

Statt Ereignissen könnten Wahrscheinlichkeiten auch Sätzen einer formalen Sprache zugeordnet werden, die unter wahrheitsfunktionalen Verknüpfungen abgeschlossen ist. Die Axiome lauten dann entsprechend: P(A) ist größer oder gleich 0; ist T eine logische Wahrheit, so ist P(T) = 1; und für logisch unvereinbare A und B gilt P(A oder B) = P(A) + P(B). Die Träger von Wahrscheinlichkeiten würden auch Ereignisse, Ergebnisse oder Aussagen genannt; der Formalismus bleibe derselbe.

### Erweiterungen

Für fortgeschrittene Anwendungen in Mathematik, Statistik und Wissenschaft reiche die elementare Theorie nicht immer. Dann werde F zu einer Sigma-Algebra erweitert, die auch unter abzählbarer Vereinigung abgeschlossen ist, und die endliche Additivität unter Umständen zu einer abzählbaren Additivität verstärkt. Ob diese Verstärkung sinnvoll ist, sei umstritten. Kolmogorow selbst bemerke, unendliche Wahrscheinlichkeitsräume seien idealisierte Modelle realer Zufallsprozesse, und er beschränke sich willkürlich auf Modelle mit abzählbarer Additivität; dieses Axiom sei der Eckstein dafür, dass die Wahrscheinlichkeitstheorie an die Maßtheorie anschließt.

Die bedingte Wahrscheinlichkeit von A unter der Bedingung B ist dem Artikel zufolge als Quotient der unbedingten Wahrscheinlichkeiten definiert: P(A|B) = P(A ∩ B) / P(B), sofern P(B) größer als 0 ist. Das werde oft als Definition genommen, sei aber ein technischer Sprachgebrauch, der nicht vollständig mit dem vorwissenschaftlichen Begriff übereinstimmen müsse. Einige Autoren behandelten die bedingte Wahrscheinlichkeit als Grundbegriff und axiomatisierten sie direkt.

Es gebe weitere Formalisierungen, die auf Normierung, auf abzählbare Additivität oder ganz auf Additivität verzichten, infinitesimale Werte zulassen, ungenaue oder intervallförmige Wahrscheinlichkeiten erlauben oder Wahrscheinlichkeiten vergleichend statt zahlenmäßig fassen.

### Was die Axiome nicht leisten

Die Axiome erlaubten es, aus gegebenen Wahrscheinlichkeiten weitere zu berechnen. Abgesehen von der Zuordnung 1 zur Allmenge und 0 zur leeren Menge sagten sie aber nichts darüber, wie die Ausgangswerte zuzuweisen sind. Dafür brauche man die Deutungen der Wahrscheinlichkeit.

Die SEP nennt als Hauptdeutungen die klassische, die logische beziehungsweise evidentielle, die subjektive, die Häufigkeitsdeutung, die Dispositionsdeutung und die Deutung als bestes System. Sie diskutiert zudem Kriterien für angemessene Deutungen, darunter Zulässigkeit, Feststellbarkeit und Anwendbarkeit, und weist darauf hin, dass einige verbreitete Deutungen nicht alle Axiome Kolmogorows erfüllen. Es gebe keine allgemein anerkannte beste Axiomatisierung.

### Unsicheres und Umstrittenes

Der Artikel stützt sich auf eine einzige Quelle, einen Übersichtsartikel der Stanford Encyclopedia of Philosophy, und gibt vor allem die mathematische Grundlegung und die philosophische Fragestellung wieder. Die einzelnen Deutungen werden hier nur benannt, nicht erklärt; die zugehörigen Abschnitte der Quelle wurden nicht im Volltext gelesen.

Praktische Statistik, Schätzverfahren, Wahrscheinlichkeitsverteilungen und Anwendungen wie Risikobewertung oder Glücksspiel sind nicht Gegenstand des Artikels. Die Deutung von Wahrscheinlichkeiten ist ein offenes philosophisches Problem; der Status "gesichert" bezieht sich auf die mathematischen Aussagen der Axiome, nicht auf die Frage, was Wahrscheinlichkeit inhaltlich ist.

## Verwandte Themen

- [[korrelation|Korrelation]]: ein statistisches Konzept, das Häufigkeiten und Zusammenhänge beschreibt. Korrelation ist kein Wahrscheinlichkeitsmaß und sagt nichts über Ursachen; beide Begriffe werden in der Statistik häufig gemeinsam verwendet.

## Quellen

1. Stanford Encyclopedia of Philosophy: "Interpretations of Probability", https://plato.stanford.edu/entries/probability-interpret/ (abgerufen am 24.12.2026)

## Stand

Letzte Prüfung der Angaben: 2026-12-24.
