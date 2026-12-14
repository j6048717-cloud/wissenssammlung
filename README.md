# Wissenssammlung

Inhaltsquelle für die Website und gleichzeitig ein Obsidian-Vault.

- `wissen/` – alle Artikel als Markdown mit Frontmatter und `[[Wiki-Links]]`
- `wissen/_struktur.json` – Hauptbereiche und Unterbereiche (die Website baut daraus die Navigation)
- `wissen/_fortschritt.md` – Stand, offene Punkte, nächste Schritte

## Als Vault öffnen

In Obsidian "Ordner als Vault öffnen" und diesen Ordner `wissen/` auswählen. Neue Artikel sind einfache `.md`-Dateien mit denselben Frontmatter-Feldern; mehr braucht die Website nicht.

## Neue Artikel

Dateiname = Slug, zum Beispiel `photosynthese.md`. Pflichtfelder im Frontmatter: `titel`, `slug`, `bereich`, `unterbereich`, `tags`, `status`, `zuletzt_geprueft`, `kurzfassung`, `verwandt`, `quellen`. `bereich` und `unterbereich` müssen in `_struktur.json` existieren.
