---
titel: Primzahlen
slug: primzahlen
bereich: mathematik
unterbereich: zahlentheorie
tags: [mathematik, zahlentheorie, beweis, kryptografie]
status: gesichert
zuletzt_geprueft: 2026-12-16
kurzfassung: Primzahlen sind natürliche Zahlen größer als 1, die nur durch 1 und durch sich selbst teilbar sind. Es gibt unendlich viele von ihnen, und ihre Häufigkeit nimmt mit wachsender Größe langsam ab. Primzahlen sind Grundbausteine der natürlichen Zahlen und spielen in der modernen Kryptografie eine zentrale Rolle.
verwandt: [kryptografie]
quellen:
  - titel: "Fragen über Primzahlen (Einführung in die Mathematik)"
    herausgeber: "Oliver Deiser, aleph1"
    url: "https://www.aleph1.info/?call=Puc&permalink=ema21_1_2_Z4"
  - titel: "Verteilung der Primzahlen und Primzahlsatz"
    herausgeber: "mathepedia"
    url: "http://mathepedia.de/Verteilung_und_Primzahlsatz.html"
  - titel: "Primzahlsatz"
    herausgeber: "Wikipedia"
    url: "https://de.wikipedia.org/wiki/Primzahlsatz"
---

## Erklärung

Eine Primzahl ist eine natürliche Zahl p > 1, deren einzige positive Teiler 1 und p sind. Die ersten sind 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Die 2 ist die einzige gerade Primzahl; alle weiteren sind ungerade.

Der **Fundamentalsatz der Arithmetik** besagt, dass sich jede natürliche Zahl größer als 1 eindeutig (bis auf die Reihenfolge) als Produkt von Primzahlen schreiben lässt. Primzahlen sind damit die multiplikativen Atome der natürlichen Zahlen – die Bezeichnung "Bausteine" ist hier wörtlich gemeint.

Dass es **unendlich viele** Primzahlen gibt, zeigt ein sehr kurzer Widerspruchsbeweis, der Euklid zugeschrieben wird: Angenommen, es gäbe nur endlich viele, dann bilde das Produkt aller dieser Primzahlen und addiere 1. Diese Zahl ist durch keine der angenommenen Primzahlen teilbar, also müsste sie einen weiteren Primteiler haben – ein Widerspruch.

### Verteilung

Wie dicht Primzahlen liegen, beschreibt der **Primzahlsatz**: Die Anzahl der Primzahlen bis zu einer Grenze x wächst näherungsweise wie x / ln x. Für große x ist die relative Häufigkeit also etwa 1 / ln x. Der Satz wurde im 19. Jahrhundert bewiesen; genauer sind Aussagen über den Fehlerterm.

Die **Riemannsche Vermutung** würde die Schwankungen um diese Näherung sehr präzise beschreiben. Sie ist bis heute unbewiesen und gehört zu den bekanntesten offenen Problemen der Mathematik. Aussagen über Primzahlen, die auf ihr aufbauen, sind daher als "unter der Riemannschen Vermutung" gekennzeichnet.

### Anwendung

Verfahren wie RSA nutzen aus, dass die Multiplikation zweier großer Primzahlen schnell geht, das Zerlegen eines Produkts in seine Primfaktoren nach heutigem Wissen aber sehr aufwendig ist. Wie belastbar diese Annahme ist, hängt an der Entwicklung von Faktorisierungsalgorithmen und Rechnerarchitekturen; sie ist nicht bewiesen, sondern eine Konvention der Praxis.

## Verwandte Themen

- [[kryptografie|Kryptografie]] – warum Primzahlen für Verschlüsselung wichtig sind

## Quellen

1. Oliver Deiser (aleph1): Fragen über Primzahlen – https://www.aleph1.info/?call=Puc&permalink=ema21_1_2_Z4
2. mathepedia: Verteilung der Primzahlen und Primzahlsatz – http://mathepedia.de/Verteilung_und_Primzahlsatz.html
3. Wikipedia: Primzahlsatz – https://de.wikipedia.org/wiki/Primzahlsatz

## Stand

Letzte Prüfung der Angaben: 2026-12-16.
