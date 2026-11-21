# Swing zu Hauf

Website für Live-Swing-Musik und Social Dance, gebaut mit [Jekyll](https://jekyllrb.com/) und veröffentlicht über GitHub Pages.

- **Inhalte pflegen** (Events, Personen, Fotos): [docs/redaktion.md](docs/redaktion.md)
- **Aufbau und Konventionen** (für alle, die am Code arbeiten): [docs/architektur.md](docs/architektur.md)
- **Vor dem Livegang**: [docs/checkliste-livegang.md](docs/checkliste-livegang.md)

## Lokal ansehen
Ruby installieren, dann im Repository-Ordner:

    bundle install
    bundle exec jekyll serve

Die Seite läuft unter http://localhost:4000. Der Quellordner `site/` ist in `_config.yml` eingestellt.

## Veröffentlichen
Ein Push auf `main` startet den Workflow `.github/workflows/pages.yml`. Er läuft zusätzlich jede Nacht, damit vergangene Events von selbst ins Archiv wandern.
Einmalig nötig: auf GitHub unter Settings > Pages als Source **GitHub Actions** wählen.
