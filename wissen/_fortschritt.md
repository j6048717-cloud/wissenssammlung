---
titel: Fortschritt
slug: _fortschritt
bereich: _meta
status: laufend
zuletzt_geprueft: 2026-12-14
---

# Fortschritt

Diese Datei wird zu Beginn jedes Laufs gelesen und am Ende aktualisiert.

## Stand

- Lauf 1 (2026-12-14): Struktur mit 12 Hauptbereichen, 44 Unterbereichen und 10 Artikeln angelegt. Website noch nicht gebaut, weil der Schreibzugriff auf das GitHub-Repository fehlt.

## Erledigt

- [x] 12 Hauptbereiche mit Unterbereichen festgelegt (`_struktur.json`, max. 3 Ebenen bis Artikel)
- [x] Artikel: Photosynthese, Entropie, Primzahlen, Kryptografie, Treibhauseffekt und Klimawandel, Bindungstheorie, Inflation, Utilitarismus, Erstspracherwerb, Römische Republik
- [x] Frontmatter-Schema festgelegt (titel, slug, bereich, unterbereich, tags, status, zuletzt_geprueft, kurzfassung, verwandt, quellen)
- [x] Wiki-Links zwischen Artikeln gesetzt

## Offen

- [ ] GitHub-Verbindung herstellen (blockiert das Speichern und damit die Website)
- [ ] Repository anlegen und Vault hochladen
- [ ] Website in Lovable bauen (Startseite, Suche, Brotkrumen, Tags, Hell/Dunkel, "in Arbeit"-Marker)
- [ ] Tägliche Automation einrichten (5 Artikel, Links, Prüfungen, Veröffentlichen)

## Nächste Schritte

1. Repository mit dem Ordner `/wissen` befüllen (diese Dateien unverändert übernehmen).
2. Website so bauen, dass sie Artikel und `_struktur.json` zur Laufzeit aus dem Repository liest. Dann braucht ein neuer Artikel keine Code-Änderung.
3. Automation anlegen: pro Lauf 5 neue Artikel, Verlinkung ergänzen, 1–2 ältere Artikel prüfen, Fortschritt aktualisieren.

## Arbeitsregeln

- Vor jedem neuen Artikel prüfen, ob das Thema schon existiert (Suche über `titel`, `tags`, Kurzfassung; Dateiname = Slug).
- Nur Quellen verwenden, die tatsächlich abgerufen wurden. Keine erfundenen Titel, Zahlen oder URLs.
- Unsicheres und Umstrittenes im Feld `status` und im Text kennzeichnen.
- Jeder Artikel: Kurzfassung (2–3 Sätze), Erklärung, verwandte Themen, Quellen, Datum der letzten Prüfung.
- Leere Bereiche bleiben in der Struktur und werden auf der Website als "in Arbeit" gezeigt.

## Technischer Hinweis

Die Website soll Inhalte zur Laufzeit lesen. Dafür muss das Repository öffentlich lesbar sein (Browser lädt die Markdown-Dateien direkt). Bei einem privaten Repository wäre ein anderer Weg nötig: Inhalte müssten beim Build eingebettet werden, dann wäre pro Lauf ein Neubau nötig.
