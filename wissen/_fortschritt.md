---
titel: Fortschritt
slug: _fortschritt
bereich: _meta
status: laufend
zuletzt_geprueft: 2026-12-16
---

# Fortschritt

Diese Datei wird zu Beginn jedes Laufs gelesen und am Ende aktualisiert.

## Stand

- Lauf 1 (2026-12-14): Struktur mit 12 Hauptbereichen, 44 Unterbereichen und 10 Artikeln angelegt. Repository ist öffentlich; Website gebaut und veröffentlicht; tägliche Automation eingerichtet.
- Lauf 2 (2026-12-15): 5 neue Artikel (Antibiotikaresistenz, Depression, Bauhaus, Stummfilm, Fünf Säulen des Islam). Damit hat jeder der 12 Hauptbereiche mindestens einen Artikel. 15 Artikel insgesamt. Inflation und Kryptografie geprüft; bei Inflation fehlte eine Quelle für das 2-Prozent-Ziel der EZB, sie wurde ergänzt.
- Lauf 3 (2026-12-16): 5 neue Artikel (Immunsystem, Diabetes mellitus, Buddhismus, Kubismus, Jazz). Erstmals Artikel in Medizin-Grundlagen, Krankheiten, asiatischer Religion, bildender Kunst und Musik. 20 Artikel insgesamt. Photosynthese und Primzahlen geprüft: alle sechs Quellen erreichbar, Aussagen gültig, keine Inhaltsänderung nötig, nur Prüfdatum aktualisiert.

## Erledigt

- [x] 12 Hauptbereiche mit Unterbereichen festgelegt (`_struktur.json`, max. 3 Ebenen bis Artikel)
- [x] Artikel: Photosynthese, Entropie, Primzahlen, Kryptografie, Treibhauseffekt und Klimawandel, Bindungstheorie, Inflation, Utilitarismus, Erstspracherwerb, Römische Republik
- [x] Frontmatter-Schema festgelegt (titel, slug, bereich, unterbereich, tags, status, zuletzt_geprueft, kurzfassung, verwandt, quellen)
- [x] Wiki-Links zwischen Artikeln gesetzt
- [x] GitHub-Verbindung über die Kommandozeile (`gh`, `git`), Repository `j6048717-cloud/wissenssammlung` öffentlich
- [x] Vault als Dateien im Ordner `/wissen` im Repository
- [x] Website gebaut: Startseite mit Bereichen, Volltextsuche, Brotkrumen, Tags, Hell/Dunkel, "in Arbeit"-Marker; Quelle der Inhalte sind die Markdown-Dateien und `_struktur.json` aus dem Repository (kein Neubau pro Artikel nötig)
- [x] Website veröffentlicht: https://www.perplexity.ai/computer/a/wissenssammlung-Mrhut05aTpKef41VWHmugA
- [x] Quellcode der Website zusätzlich im Repository unter `website/`
- [x] Tägliche Automation eingerichtet (5 neue Artikel, Links ergänzen, ältere Artikel prüfen, Fortschritt aktualisieren)
- [x] Lauf 2: Medizin & Gesundheit (Antibiotikaresistenz, Depression), Kunst & Musik (Bauhaus, Stummfilm), Religionen & Weltanschauungen (Fünf Säulen des Islam) begonnen
- [x] Lauf 2: Kryptografie geprüft, beide BSI-Quellen erreichbar, Aussagen unverändert
- [x] Lauf 2: Inflation geprüft, Quelle für das EZB-Inflationsziel ergänzt
- [x] Lauf 3: Medizin & Gesundheit (Immunsystem, Diabetes mellitus), Religionen & Weltanschauungen (Buddhismus), Kunst & Musik (Kubismus, Jazz) ergänzt
- [x] Lauf 3: Photosynthese und Primzahlen geprüft, Quellen erreichbar, Aussagen unverändert

## Offen

- [ ] Lovable-Fassung der Website (der Lovable-Connector hat im ersten Lauf kein Projekt angelegt; die Website läuft stattdessen auf der Perplexity-Hosting-Fläche und liest dieselben Dateien)
- [ ] Unterbereiche ohne Artikel füllen (die meisten der 44 Unterbereiche sind noch leer)
- [ ] Artikelzahl pro Bereich ausbauen (aktuell 20 Artikel bei 44 Unterbereichen)
- [ ] Medizin & Gesundheit ausbauen: Prävention hat einen Artikel, Grundlagen und Krankheiten je einen; Psychische Gesundheit und Prävention vertiefen
- [ ] Kunst & Musik ausbauen: Film/Medien und Architektur haben je einen Artikel, bildende Kunst und Musik je einen; weitere Kunstepochen und Musikgattungen fehlen
- [ ] Psychologie: Kognition und Sozialpsychologie haben noch keine Artikel
- [ ] Gesellschaft, Politik & Wirtschaft: Staat/Recht, Soziologie und Internationale Beziehungen sind noch leer
- [ ] Geschichte: Mittelalter, Neuzeit und Zeitgeschichte sind noch leer
- [ ] Sprache & Literatur: Sprachen, Literatur und Schreiben sind noch leer
- [ ] Technik & Informatik: KI, Energie/Werkstoffe und Verkehr/Infrastruktur sind noch leer

## Nächste Schritte

1. Pro Lauf 5 neue Artikel in unterbelegten Bereichen anlegen, als Nächstes Psychologie (Kognition, Sozialpsychologie), Geschichte (Mittelalter, Neuzeit) und Technik & Informatik (KI, Energie).
2. Nach jedem Lauf `python3 werkzeuge/index_bauen.py` ausführen, damit `_index.json` (Suche) aktuell ist, dann committen und pushen.
3. Diese Datei fortschreiben: erledigte Punkte abhaken, offene Punkte ergänzen.

## Arbeitsregeln

- Vor jedem neuen Artikel prüfen, ob das Thema schon existiert (Suche über `titel`, `tags`, Kurzfassung; Dateiname = Slug).
- Nur Quellen verwenden, die tatsächlich abgerufen wurden. Keine erfundenen Titel, Zahlen oder URLs.
- Unsicheres und Umstrittenes im Feld `status` und im Text kennzeichnen.
- Jeder Artikel: Kurzfassung (2–3 Sätze), Erklärung, verwandte Themen, Quellen, Datum der letzten Prüfung.
- Leere Bereiche bleiben in der Struktur und werden auf der Website als "in Arbeit" gezeigt.

## Technischer Hinweis zur Website

Die Website liest `_struktur.json`, `_index.json` und die Artikeldateien zur Laufzeit über `https://raw.githubusercontent.com/j6048717-cloud/wissenssammlung/main/wissen/`. Neue Artikel brauchen deshalb keine Code-Änderung und keine neue Veröffentlichung, es genügt Commit und Push. Nur Änderungen an `website/` (index.html, app.js, styles.css) erfordern eine neue Veröffentlichung.

Die veröffentlichte Seite ist eine Kopie von `website/`; die Dateien im Ordner `website/` sind die maßgebliche Fassung.

## Technischer Hinweis

Die Website liest Inhalte zur Laufzeit. Dafür muss das Repository öffentlich lesbar sein (Browser lädt die Markdown-Dateien direkt). Bei einem privaten Repository wäre ein anderer Weg nötig: Inhalte müssten beim Build eingebettet werden, dann wäre pro Lauf ein Neubau nötig.
