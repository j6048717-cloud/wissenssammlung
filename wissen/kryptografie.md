---
titel: Kryptografie
slug: kryptografie
bereich: technik-informatik
unterbereich: informatik
tags: [informatik, sicherheit, verschlüsselung, schlüssel, signatur]
status: gesichert
zuletzt_geprueft: 2026-12-25
kurzfassung: Kryptografie umfasst Verfahren, mit denen Informationen vor Mitlesen geschützt und ihre Herkunft oder Unverändertheit überprüfbar gemacht werden. Sie unterscheidet symmetrische Verfahren mit einem gemeinsamen Schlüssel und asymmetrische Verfahren mit Schlüsselpaaren. Sicherheit entsteht dabei nicht durch geheime Verfahren, sondern durch geheime Schlüssel und sorgfältige Umsetzung.
verwandt: [primzahlen, entropie, internet]
quellen:
  - titel: "Arten der Verschlüsselung"
    herausgeber: "Bundesamt für Sicherheit in der Informationstechnik (BSI)"
    url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Onlinekommunikation/Verschluesselt-kommunizieren/Arten-der-Verschluesselung/arten-der-verschluesselung_node.html"
  - titel: "BSI TR-02102: Kryptografische Verfahren – Empfehlungen und Schlüssellängen"
    herausgeber: "BSI"
    url: "https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Publikationen/TechnischeRichtlinien/TR02102/BSI-TR-02102.pdf?__blob=publicationFile"
---

## Erklärung

Kryptografie beantwortet mehrere Fragen, die oft verwechselt werden: Ist eine Nachricht vertraulich (Verschlüsselung)? Stammt sie wirklich vom angegebenen Absender (Signatur, Authentifizierung)? Wurde sie unterwegs verändert (Integritätsschutz)? Ein reines Verschlüsselungsverfahren schützt nur die erste Frage.

Das **Kerckhoffs-Prinzip** besagt, dass die Sicherheit eines Verfahrens nicht davon abhängen soll, dass sein Aufbau geheim bleibt – geheim ist der Schlüssel. Historische "geheime" Verfahren sind fast ausnahmslos gebrochen worden.

### Symmetrisch und asymmetrisch

- **Symmetrisch**: Ein gemeinsamer Schlüssel verschlüsselt und entschlüsselt. Verfahren wie AES sind schnell und für große Datenmengen geeignet. Das Kernproblem ist der Schlüsselaustausch: Wie kommen beide Seiten sicher an denselben Schlüssel?
- **Asymmetrisch**: Es gibt einen öffentlichen und einen privaten Schlüssel. Was mit dem einen verschlüsselt wird, lässt sich nur mit dem anderen lesen. RSA und Verfahren auf Basis elliptischer Kurven sind verbreitet, aber rechenintensiver.
- **Hybrid**: In der Praxis wird meist kombiniert – asymmetrisch wird ein Sitzungsschlüssel vereinbart, symmetrisch werden die Daten verschlüsselt. So arbeitet etwa TLS im Web.

### Weitere Bausteine

**Hashfunktionen** bilden Daten auf eine feste Länge ab; sie werden für Integritätsprüfungen, Passwortspeicherung (mit speziellen Verfahren wie Argon2) und in Signaturen gebraucht. **Digitale Signaturen** verbinden eine Prüfsumme mit dem privaten Schlüssel und machen sie damit überprüfbar.

### Grenzen und Unsicheres

Kryptografie schützt nicht gegen schlechte Implementierung, gestohlene Schlüssel, kompromittierte Endgeräte oder Metadaten. Empfehlungen zu Mindestschlüssellängen ändern sich mit der Rechenleistung; das BSI veröffentlicht dazu regelmäßig aktualisierte Technische Richtlinien. Der Übergang zu **post-quanten** Verfahren ist derzeit in Arbeit: Asymmetrische Verfahren gelten durch künftige Quantenrechner als gefährdet, der Zeitpunkt und das Ausmaß sind aber offen. Konkrete Übergangsfristen sind politische und organisatorische Festlegungen, keine physikalischen Gewissheiten.

## Verwandte Themen

- [[primzahlen|Primzahlen]] – mathematische Grundlage von RSA
- [[entropie|Entropie]] – wie viel Ungewissheit ein Schlüssel bietet
- [[internet|Internet]] – das Netz, in dem verschlüsselte Kommunikation stattfindet

## Quellen

1. BSI: Arten der Verschlüsselung – https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Onlinekommunikation/Verschluesselt-kommunizieren/Arten-der-Verschluesselung/arten-der-verschluesselung_node.html
2. BSI TR-02102: Kryptografische Verfahren – Empfehlungen und Schlüssellängen – https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Publikationen/TechnischeRichtlinien/TR02102/BSI-TR-02102.pdf?__blob=publicationFile

## Stand

Letzte Prüfung der Angaben: 2026-12-25. Beide BSI-Quellen erreichbar; die Seite zu den Verschlüsselungsarten erneut gelesen und die Aussagen zu symmetrischen und asymmetrischen Verfahren bestätigt. Angaben zu einzelnen Verfahren, Hashfunktionen und zur Quantensicherheit nicht erneut geprüft. Ergänzt: Verweis auf Internet.
