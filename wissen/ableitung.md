---
titel: Ableitung
slug: ableitung
bereich: mathematik
unterbereich: analysis
tags: [analysis, ableitung, differentialrechnung, grenzwert, steigung]
status: gesichert
zuletzt_geprueft: 2026-12-27
kurzfassung: "Die Ableitung einer Funktion beschreibt ihre momentane Änderungsrate an einer Stelle. Geometrisch ist sie die Steigung der Tangente an den Graphen; berechnet wird sie als Grenzwert eines Differenzenquotienten. Ableitungen sind Grundlage der Differentialrechnung und werden unter anderem für Extremstellen, Bewegungen und Differentialgleichungen verwendet."
verwandt: [grenzwert]
quellen:
  - titel: "Derivative"
    herausgeber: "Encyclopaedia Britannica"
    url: "https://www.britannica.com/science/derivative-mathematics"
  - titel: "Derivative"
    herausgeber: "Wolfram MathWorld"
    url: "https://mathworld.wolfram.com/Derivative.html"
---

## Erklärung

Die Encyclopaedia Britannica bezeichnet die Ableitung als Änderungsrate einer Funktion in Bezug auf eine Variable. Ableitungen seien grundlegend für die Lösung von Problemen der Differential- und Integralrechnung und von Differentialgleichungen. Im Allgemeinen beobachteten Wissenschaftler veränderliche Systeme, um die Änderungsrate einer Größe zu erhalten, setzten diese Information in eine Differentialgleichung ein und nutzten Integration, um eine Funktion zu gewinnen, mit der sich das Verhalten des ursprünglichen Systems vorhersagen lasse.

### Geometrische Deutung

Geometrisch lasse sich die Ableitung einer Funktion als Steigung ihres Graphen deuten, genauer als Steigung der Tangente in einem Punkt. Ihre Berechnung gehe von der Steigungsformel für eine Gerade aus, wobei für Kurven ein Grenzprozess nötig sei. Die Steigung werde oft als Verhältnis von Höhenunterschied zu horizontalem Unterschied ausgedrückt, also als Verhältnis der Änderung von y zur Änderung von x. Bei einer Geraden sei das der Quotient aus der Differenz der y-Werte und der Differenz der x-Werte. Für eine Kurve hänge dieses Verhältnis davon ab, welche Punkte gewählt werden, weil Kurven keine konstante Steigung haben.

### Definition als Grenzwert

Wolfram MathWorld definiert die Ableitung als momentane Änderungsrate einer Funktion in Bezug auf eine ihrer Variablen. Für eine reellwertige Funktion f auf einem reellen Intervall ist die Ableitung an einer inneren Stelle x demnach der Grenzwert

f'(x) = lim (h gegen 0) [f(x+h) − f(x)] / h,

sofern dieser Grenzwert existiert. Daneben nennt MathWorld eine symmetrische Variante mit f(x+h) und f(x−h), die ebenfalls verwendet werden kann, wenn die Ableitung existiert.

Für die Schreibweise führt MathWorld f'(x) und df/dx an; bei Ableitungen nach der Zeit werde oft Newtons Punktnotation verwendet. Höhere Ableitungen werden als f''(x), f'''(x) oder mit Potenzen im Zähler und Nenner geschrieben. Hängt eine Funktion von mehreren Variablen ab, lässt sich die Ableitung nach einer von ihnen als partielle Ableitung angeben. Die Ableitung einer Funktion ist nach dieser Darstellung ein linearer Operator: Für differenzierbare Funktionen und Konstanten a und b gilt, dass die Ableitung von a·f(x) + b·g(x) gleich a·f'(x) + b·g'(x) ist; die Ableitung einer konstanten Funktion ist null, weil ihr Differenzenquotient null ist.

### Stetigkeit und höhere Ableitungen

MathWorld hält fest, dass für die Existenz des Grenzwerts sowohl der linksseitige als auch der rechtsseitige Grenzwert existieren und gleich sein müssen; die Funktion muss also stetig sein. Stetigkeit sei jedoch eine notwendige, aber keine hinreichende Bedingung für Differenzierbarkeit. Als Beispiel nennt MathWorld den Betrag der reellen Zahl x: Dessen Ableitung sei für x kleiner als null gleich minus eins und für x größer als null gleich eins, an der Stelle null existiere sie nicht, weil links- und rechtsseitige Steigung nicht übereinstimmen.

Die zweite Ableitung wird als Ableitung der ersten definiert und ebenfalls über einen Grenzwert ausgedrückt. Numerische Differentiation könne kleine Fehler in Funktionswerten verstärken, weil eine endliche Differenz durch eine kleine Schrittweite geteilt werde.

### Komplexe Ableitung

Für Funktionen einer komplexen Variablen verlangt die komplexe Ableitung nach MathWorld, dass der Differenzenquotient für h gegen null entlang jedes Weges in der komplexen Ebene denselben endlichen Grenzwert erreicht; Übereinstimmung entlang gerader Linien genüge nicht. Die Cauchy-Riemann-Gleichungen seien notwendig und unter zusätzlichen Differenzierbarkeitsannahmen hinreichend. Der Betrag einer komplexen Zahl habe an keiner Stelle eine komplexe Ableitung, obwohl die reelle Betragsfunktion außerhalb der null differenzierbar ist.

### Unsicheres und Umstrittenes

Beide Quellen sind Nachschlagewerke und keine Lehrbücher; Beweise und die Systematik der Differentialrechnung werden hier nicht wiedergegeben. Die Darstellung deckt reelle und komplexe Ableitungen nur in Grundzügen ab; partielle Ableitungen, Richtungsableitungen und Regeln wie Produkt- oder Kettenregel werden nur erwähnt. Die Aussagen der beiden Quellen stimmen in der Definition überein; die unterschiedliche Ausführlichkeit ist kein Widerspruch. Für Anwendungen in Physik oder Technik enthält dieser Artikel keine eigenen Beispiele.

## Verwandte Themen

- [[grenzwert|Grenzwert]] – die Ableitung ist selbst als Grenzwert eines Differenzenquotienten definiert

## Quellen

1. The Editors of Encyclopaedia Britannica: Derivative. In: Encyclopaedia Britannica, zuletzt aktualisiert am 9. Dezember 2026. https://www.britannica.com/science/derivative-mathematics (abgerufen am 27.12.2026)
2. Weisstein, Eric W.: Derivative. In: Wolfram MathWorld. https://mathworld.wolfram.com/Derivative.html (abgerufen am 27.12.2026)

## Stand

Letzte Prüfung der Angaben: 2026-12-27.
