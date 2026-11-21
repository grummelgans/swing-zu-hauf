# Inhalte pflegen

Alles, was ihr schreibt, liegt in `site/content/`. Bilder liegen in `site/assets/img/`.

## Neues Event anlegen
1. In `site/content/_events/` die Beispieldatei kopieren und umbenennen, z. B. `2027-06-20-sommerswing.md`.
2. Oben (zwischen den `---`) ausfüllen, darunter den freien Text schreiben. Alle Felder sind im Beispiel erklärt.
3. Uhrzeiten immer in Anführungszeichen schreiben ("18:00"), sonst versteht Jekyll sie falsch.
4. Speichern und hochladen. Das Event erscheint auf der Startseite (als "Als Nächstes"), unter "Events" und später im Archiv.

## Bilder
Der **Dateiname des Events** (ohne `.md`) ist der Schlüssel für den Bilderordner, immer kleingeschrieben:

    site/content/_events/2027-06-20-sommerswing.md
    site/assets/img/events/2027-06-20-sommerswing/plakat.jpg
    site/assets/img/events/2027-06-20-sommerswing/fotos/01.jpg

- Plakat: `plakat.jpg` (auch .png / .webp). Webversion, ca. 1200 px breit.
- Fotos nach dem Abend: alle Bilder in `fotos/`. Sie erscheinen automatisch, sortiert nach Dateiname.
  Ca. 1600 px Breite und unter 400 KB pro Bild, es gibt keine automatischen Vorschaubilder.
- Hinweis zu geplanten Fotos: Im Event `foto_vorab: true` setzen. Standardmäßig wird der Hinweis nicht angezeigt.
- Personenfotos: `site/assets/img/personen/<kuerzel>.jpg`. Bilder, die zum Design gehören (z. B. das Brüderfoto): `site/assets/img/site/`.

## Stammdaten
- Orte: `site/content/_data/orte.yml`. Veranstalter: `site/content/_data/veranstalter.yml`. Im Event steht nur das Kürzel.
- Hauptmenü: `site/content/_data/navigation.yml`.
- Personen (mit Foto/Beschreibung): `site/content/_personen/kuerzel.md`. Die Beschreibung erscheint auf der Personenseite, nicht in den Besetzungskarten. Social-Media-Links können dort als Liste mit frei wählbarem Namen und URL gepflegt werden:
  ```yaml
  social_links:
    - name: Instagram
      url: https://instagram.com/beispiel
    - name: Bandcamp
      url: https://beispiel.bandcamp.com
  ```
  In der Besetzung dann `person: kuerzel`.
  Wer keine eigene Seite braucht, wird direkt mit `name:` eingetragen.
- Alle Standardtexte: `site/content/_data/texte.yml`.

## Seiten
Normale Seiten (Über uns, Kontakt, …) liegen direkt in `site/`. Die URL entspricht dem Dateinamen: `site/ueber-uns.md` wird zu `/ueber-uns/`.

## Archiv
Ein Event, dessen Datum vorbei ist, wandert in der Nacht danach automatisch ins Archiv (der Workflow baut die Seite jede Nacht neu).
