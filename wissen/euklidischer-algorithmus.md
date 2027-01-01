---
titel: Euklidischer Algorithmus
slug: euklidischer-algorithmus
bereich: mathematik
unterbereich: zahlentheorie
tags: [zahlentheorie, algorithmus, größter gemeinsamer teiler, euklid, bruchrechnung]
status: gesichert
zuletzt_geprueft: 2027-01-01
kurzfassung: "Der euklidische Algorithmus ist ein Verfahren, mit dem sich der größte gemeinsame Teiler zweier Zahlen durch wiederholte Division mit Rest bestimmen lässt. Euklid beschrieb es um 300 vor unserer Zeitrechnung in den Elementen. Das Verfahren gilt als effizient und wird in angepasster Form noch in Computern verwendet."
verwandt: [goldener-schnitt]
quellen:
  - titel: "Euclidean algorithm"
    herausgeber: "Encyclopaedia Britannica"
    url: "https://www.britannica.com/science/Euclidean-algorithm"
---

## Erklärung

Der euklidische Algorithmus dient dazu, den größten gemeinsamen Teiler zweier Zahlen zu finden. Nach der Darstellung der Encyclopaedia Britannica beschrieb ihn der griechische Mathematiker Euklid in seinen Elementen um 300 vor unserer Zeitrechnung. Das Verfahren sei recheneffizient und werde, mit geringen Änderungen, bis heute in Computern eingesetzt.

### Vorgehen

Das Verfahren besteht aus einer Folge von Divisionen mit Rest. Man teilt die größere Zahl durch die kleinere, notiert den Rest und teilt anschließend den bisherigen Divisor durch diesen Rest. Das wiederholt man, bis der Rest null ist. Der letzte von null verschiedene Rest ist der größte gemeinsame Teiler.

Die Quelle führt als Beispiel die Zahlen 56 und 12 an. Die erste Division ergibt 56 = 4 × 12 + 8. Danach folgt 12 = 1 × 8 + 4 und schließlich 8 = 2 × 4 + 0. Weil der letzte Rest null ist, ist die vorherige Zahl 4 der größte gemeinsame Teiler von 56 und 12.

### Kürzen und weitere Anwendungen

Mit dem größten gemeinsamen Teiler lässt sich ein Bruch auf seine einfachste Form bringen. Die Quelle nennt das Beispiel, dass der größte gemeinsame Teiler von 765 und 714 gleich 51 ist. Deshalb lässt sich 765/714 zu 15/14 kürzen.

Der Algorithmus wird außerdem verwendet, um ganzzahlige Lösungen für Gleichungen der Form a x + b y = c zu finden, wobei a, b und c ganze Zahlen sind. Die bei den Divisionen anfallenden Quotienten liefern zudem die Zahlen, die für die Entwicklung eines Bruchs p/q als Kettenbruch gebraucht werden.

### Bedeutung

Der Artikel hebt hervor, dass das Verfahren nicht nur ein historisches Rechenbeispiel ist. Es gehöre zu den grundlegenden Werkzeugen der Zahlentheorie und werde wegen seiner Einfachheit und Effizienz auch in der Programmierung genutzt.

### Unsicheres und Umstrittenes

Die Darstellung stützt sich auf einen kurzen Überblicksartikel der Encyclopaedia Britannica. In diesem Lauf wurde der gesamte Artikeltext gelesen, der nur aus Einleitung, Beispiel, Anwendungen und einem kurzen Hinweis auf Kettenbrüche besteht. Ein Beweis, dass das Verfahren immer endet, eine Analyse seiner Laufzeit, das erweiterte Verfahren und die vielfältigen Anwendungen in der modernen Kryptografie werden dort nicht behandelt und deshalb hier nicht behauptet.

Der Artikel nennt keine Quellen für die historische Einordnung Euklids und keine abweichenden Zuschreibungen. Die Rechenbeispiele wurden aus der Quelle übernommen und nicht selbst nachgerechnet. Ob der Algorithmus in heutigen Computersystemen unverändert oder nur dem Prinzip nach verwendet wird, lässt sich aus der kurzen Formulierung der Quelle nicht im Detail beurteilen.

## Verwandte Themen

- [[goldener-schnitt|Goldener Schnitt]] – dort spielt ein unendlicher Kettenbruch eine Rolle; der euklidische Algorithmus liefert die Quotienten einer Kettenbruchentwicklung

## Quellen

1. Encyclopaedia Britannica: Euclidean algorithm, zuletzt aktualisiert am 26. November 2026. https://www.britannica.com/science/Euclidean-algorithm (abgerufen am 01.01.2027)

## Stand

Letzte Prüfung der Angaben: 2027-01-01.
