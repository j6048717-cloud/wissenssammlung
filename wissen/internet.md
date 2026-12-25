---
titel: Internet
slug: internet
bereich: technik-informatik
unterbereich: informatik
tags: [netzwerk, tcp-ip, arpanet, paketvermittlung, internetgeschichte]
status: gesichert
zuletzt_geprueft: 2026-12-25
kurzfassung: "Das Internet ist ein Verbund unabhängiger Computernetzwerke, die über gemeinsame Protokolle Daten austauschen; Grundlagen sind Paketvermittlung sowie die Protokolle TCP und IP. Es ging aus dem ARPANET hervor, das 1969 mit vier Knoten begann, und wurde ab 1983 mit der Umstellung auf TCP/IP zum offenen Verbundnetz. Die hier genutzte Darstellung stammt von Mitwirkenden der frühen Jahre und reicht bis in die 1990er Jahre."
verwandt: [kryptografie]
quellen:
  - titel: "A Brief History of the Internet"
    herausgeber: "Internet Society"
    url: "https://www.internetsociety.org/internet/history-internet/brief-history-internet/"
---

## Erklärung

Die Darstellung der Internet Society wurde 1997 veröffentlicht und stammt von neun Personen, die an der Entwicklung beteiligt waren, darunter Vinton Cerf, Robert Kahn, Leonard Kleinrock und Lawrence Roberts. Sie schildert die Geschichte in vier Strängen: technische Entwicklung, Betrieb und Verwaltung der Infrastruktur, die entstehende Gemeinschaft und die Kommerzialisierung.

### Technische Grundidee

Ausgangspunkt ist die Paketvermittlung. Leonard Kleinrock veröffentlichte im Juli 1961 einen Aufsatz zur Theorie der Paketvermittlung und 1964 ein Buch dazu. 1965 verbanden Roberts und Thomas Merrill einen Rechner in Massachusetts über eine langsame Telefonleitung mit einem Rechner in Kalifornien; dabei zeigte sich nach dieser Darstellung, dass leitungsvermittelte Telefonnetze für die Datenübertragung ungeeignet waren.

Das Internet beruht nach dem Artikel auf der Idee offener Architekturen: Mehrere unabhängige Netze sollten miteinander verbunden werden, ohne dass eines die Technik der anderen vorschreibt. Jedes Netz sollte eigene Schnittstellen haben können und über eine übergeordnete Vermittlungsschicht mit den anderen zusammenarbeiten. Früher übliche Verbindungen auf Leitungsebene verlangten dagegen, dass ein Netz Teil des anderen wird.

### Vom ARPANET zum Verbund

1962 beschrieb J.C.R. Licklider in Memos ein weltweit verbundenes Rechnernetz. 1967 veröffentlichte Roberts seinen Plan für das ARPANET. Ähnliche Arbeiten liefen zur selben Zeit bei RAND in den USA und am britischen National Physical Laboratory, ohne dass die Gruppen voneinander wussten; das Wort Paket wurde aus der britischen Arbeit übernommen. 1968 schrieb die Forschungsbehörde DARPA den Bau der paketvermittelnden Schnittstellenrechner aus, den im Dezember 1968 eine Gruppe um Frank Heart bei Bolt Beranek and Newman gewann.

Im September 1969 wurde der erste dieser Rechner an der UCLA installiert und der erste Host angeschlossen. Als zweiter Knoten folgte das Stanford Research Institute, von wo aus die erste Nachricht zwischen zwei Hosts gesendet wurde. Bis Ende 1969 waren vier Rechner verbunden: UCLA, Stanford Research Institute, University of California Santa Barbara und University of Utah. Im Dezember 1970 war das erste Host-zu-Host-Protokoll NCP fertig; 1972 wurde das ARPANET öffentlich vorgeführt, und die elektronische Post begann ihren Aufstieg.

### TCP/IP

Die Beschränkungen von NCP führten zu einem neuen Ansatz. NCP konnte keine Netze jenseits eines bestimmten Knotens adressieren und verließ sich darauf, dass das ARPANET selbst für zuverlässige Übertragung sorgte. Robert Kahn entwarf deshalb ab 1972 Regeln für ein Verbundnetz: Jedes Netz sollte eigenständig bleiben und keine internen Änderungen brauchen; die Übertragung sollte auf Bemühen beruhen, verlorene Pakete sollten von der Quelle erneut gesendet werden; Verbindungsknoten sollten keine Informationen über einzelne Datenströme behalten; eine zentrale Steuerung des Betriebs sollte es nicht geben.

1973 arbeitete Kahn mit Vinton Cerf die Einzelheiten aus. Die erste schriftliche Fassung wurde im September 1973 verteilt, eine überarbeitete Fassung 1974 veröffentlicht. Ursprünglich war ein Protokoll namens TCP für Vermittlung und Weitergabe zuständig. Weil Anwendungen wie Paketsprache mit Paketverlusten anders umgehen wollten, wurde es in IP für Adressierung und Weiterleitung sowie TCP für Flusskontrolle und Wiederherstellung geteilt; für Anwendungen ohne diese Leistungen kam UDP hinzu.

Die Adressen waren zunächst 32 Bit lang, wobei acht Bit das Netz und 24 Bit den Rechner bezeichneten. Die Annahme, 256 Netze würden genügen, erwies sich mit dem Aufkommen lokaler Netze in den späten 1970er Jahren als zu eng.

### Ausbreitung und Verwaltung

Mit dem Wachstum wurden weitere Verfahren nötig. Das Domain Name System von Paul Mockapetris löste eine zentrale Tabelle aller Rechnernamen ab und erlaubte hierarchische Namen. Die einheitliche Wegewahl wurde durch ein Modell mit Protokollen innerhalb und zwischen Regionen ersetzt; später kam eine Zusammenfassung von Adressbereichen hinzu, um die Tabellen der Router klein zu halten. Die Aufnahme von TCP/IP in Unix-Versionen der University of California in Berkeley trug nach dieser Darstellung wesentlich zur Verbreitung bei. Zum 1. Januar 1983 wurde das ARPANET von NCP auf TCP/IP umgestellt; TCP/IP war bereits 1980 als Verteidigungsstandard übernommen worden, und das militärische MILNET wurde abgetrennt. 1985 war das Internet als Technik für eine breite Forschungsgemeinschaft etabliert. Eigenständige Forschungsnetze wie JANET in Großbritannien 1984 und NSFNET in den USA 1985 weiteten den Kreis, indem sie alle Hochschulangehörigen zuließen.

Der Artikel betont, dass das Internet nicht für eine einzelne Anwendung gebaut wurde, sondern als allgemeine Infrastruktur, auf der neue Anwendungen entstehen konnten; das World Wide Web wird als späteres Beispiel genannt.

### Unsicheres und Umstrittenes

Die Quelle ist eine Selbstdarstellung von Beteiligten und keine unabhängige Geschichtsschreibung. Aussagen darüber, wer etwas zuerst entwickelte, sind daher Darstellungen dieser Autoren; andere Schilderungen und Prioritätsdebatten wurden in diesem Lauf nicht geprüft. Der Text endet in den 1990er Jahren und enthält keine Angaben zur späteren Entwicklung, zur heutigen Größe oder zur Nutzung des Internets. Technische Einzelheiten sind vereinfacht; für die Wirkung von Verschlüsselung und anderen Sicherheitsverfahren siehe den verlinkten Artikel.

## Verwandte Themen

- [[kryptografie|Kryptografie]]

## Quellen

1. Leiner, Barry M.; Cerf, Vinton G.; Clark, David D.; Kahn, Robert E.; Kleinrock, Leonard; Lynch, Daniel C.; Postel, Jon; Roberts, Lawrence G.; Wolff, Stephen: A Brief History of the Internet. Internet Society, veröffentlicht 1997. https://www.internetsociety.org/internet/history-internet/brief-history-internet/ (abgerufen am 25.12.2026)

## Stand

Letzte Prüfung der Angaben: 2026-12-25.
