# Architecture

How this repository is organised, and why. Read this before adding a folder, a layout or a new kind of page.
For editing content (events, people, photos) see [redaktion.md](redaktion.md).

## Principles

1. **Content, presentation and behaviour are separate.** Content lives in `site/content/` and the page files, presentation in layouts, includes and Sass, behaviour in `assets/js/`. An editor never needs to open a layout.
2. **The data is the source of truth, pages are views of it.** An event, a person and a venue are things. The next-event box, the archive and the person pages are views. Never write a fact twice and never compute the same view twice.
3. **Layers point one way.** `tokens → base → components → features`, in Sass and in includes alike. A lower layer never knows about a higher one: a component never mentions a page.
4. **Experiments are isolated by default, integrated by choice.** A gadget is one self-contained folder that can be deleted or promoted without touching the rest.
5. **HTML first, JavaScript as a layer.** Dates, places and tickets must work without JS. JS adds delight on top.
6. **Small, boring, predictable conventions.** One concept per file, named after it. If a folder needs explaining, it is in the wrong place. No `misc/`, `utils/` or `common/`.
7. **The build is part of the design.** Time-dependent output (archive, "next event") means the site rebuilds itself every night.
8. **YAGNI.** Create a folder when it has content, not before.

## Three zones

```
swing-zu-hauf/
├─ .github/workflows/pages.yml   build + deploy (push, manual, nightly)
├─ _config.yml                   Jekyll config (source: site)
├─ Gemfile
├─ README.md                     short entry point
├─ docs/                         documentation (this file, editor guide, checklist)
└─ site/                         = Jekyll source = everything that is the website
```

The repository root holds tooling and docs only. Everything under `site/` is the website. That is why no `exclude:` list is needed.

## The underscore rule

In Jekyll an underscore folder is **input to the build and never becomes a URL by itself**. A folder without underscore is copied to the output.

- **Underscore** = the machine reads this (layouts, includes, data, collections, Sass).
- **No underscore** = visitors can reach this (pages, assets, gadgets).

## Inside `site/`

```
site/
├─ content/                      everything an editor writes (collections_dir, data_dir)
│   ├─ _events/                  one file per evening
│   ├─ _personen/                one file per person
│   └─ _data/                    orte, veranstalter, texte, navigation
├─ _layouts/                     default, event, person, join   (flat, few)
├─ _includes/
│   ├─ shell/                    head, header, footer: the frame of every page
│   ├─ event/                    event domain: see "Includes: resolvers and partials" below
│   └─ ui/                       generic building blocks: sentence (later: button, card, badge)
├─ _sass/                        styles, one layer per folder (see "Styles" below)
│   ├─ tokens/  base/  layout/  components/  features/
├─ assets/                       static files, copied as is
│   ├─ css/main.scss             entry point: only @import lines
│   ├─ js/  fonts/
│   └─ img/
│       ├─ site/                 design images (brothers photo, logo, favicons)
│       ├─ personen/<slug>.jpg
│       └─ events/<event-file-name>/plakat.jpg, fotos/01.jpg …
├─ index.html  ueber-uns.md  lindy-hop.md  kontakt.html
├─ impressum.md  datenschutz.md  404.md
├─ events/index.html             next event and archive
├─ dabei/                        "I'm coming" pages (layout: join)
└─ CNAME                         custom domain
```

Dependency direction inside includes: `event/` may use `ui/`, never the reverse. `shell/` uses neither domain code nor events.

### Pages mirror their URLs
`site/ueber-uns.md` is served at `/ueber-uns/` (`permalink: pretty` is set globally). Pages do not need a `permalink:`. A section with more than one page gets a folder (`events/`, `dabei/`). The only explicit permalink is `404.md`.

### Media mirrors content by name
The file name of the event (without `.md`, lower case) is the key for its image folder:

```
site/content/_events/2025-01-18-klosterkirche.md
site/assets/img/events/2025-01-18-klosterkirche/plakat.jpg
```

Convention replaces configuration: a template finds the media from the name alone. The full name, not just the date, stays unique if two events fall on one day.

## Naming language

- **German** for everything a visitor or editor sees: URLs, content folders (`_events`, `_personen`), file names of pages, front-matter keys, data keys.
- **English** for code-level structure: layouts, includes, Sass, JS, CSS classes, variable names in new code.

Liquid variables are English and prefixed by the thing they describe (`venue_*`, `org_*`, `person_*`, `ev_*`). Front-matter keys and `texte.yml` keys stay German because they are content. CSS classes in the event markup are still German (`besetzung`, `kommen`, …); renaming them is a separate step.

## Includes: resolvers and partials

Jekyll includes share one variable scope, so the event includes are split by job:

- **Resolvers** compute and export variables, they render nothing. They take the event as `e=e` and list what they set in their header comment: `assets` (`ev_poster`, `ev_photos`, `ev_preview`), `venue` (`venue_*`), `organizer` (`org_*`), `admission` (`status_info`, `join_url`, …), `lineup` (`dance_people`, `music_people`, …), `person` (`person_*`, for one cast entry), `next-event` (`today`, `events_asc`, `next_event`: the one place that decides which event is next; used by the start page and the events page).
- **Partials** only render markup and list what they read in their header comment: `header`, `schedule`, `poster`, `join`, `thanks`, `cast`, `infos`, `calendar-link`, `gallery`.
- **`event/body.html`** composes them: it runs the resolvers, then decides *when* each partial is shown (upcoming vs. past, cancelled, has poster, …).

Rules: a partial never assigns a variable another file depends on, and a resolver never prints. A new section of the event page is a new partial plus one line in `body.html`.

## Build and deploy

`.github/workflows/pages.yml` builds with the Gemfile and publishes with GitHub Actions. It runs on every push to `main`, manually, and nightly at about midnight Berlin time, so events whose date has passed move to the archive by themselves.
In the GitHub repository settings, Pages must use **GitHub Actions** as the source.

Locally: `bundle exec jekyll serve` from the repository root (the source folder is configured).

## Styles

`assets/css/main.scss` only imports, in layer order. Sass files live in `site/_sass/`:

| Folder | Contains | May use |
|---|---|---|
| `tokens/` | colours (CSS custom properties, light and dark), shape (`$radius-*`), breakpoints (`$bp-*`) | nothing |
| `base/` | element defaults, no classes | tokens |
| `layout/` | header, main container, footer | tokens, base |
| `components/` | button, badge, text helpers, next-event box | tokens, base |
| `features/` | one file per page or page section (hero, event, cast, archive, …) | everything above |

Rules: only `tokens/` gives a value to a colour or radius; a component never mentions a page; a media query uses `$bp-*`. Inside a layer, files keep the cascade order they had in the old single stylesheet, so a new rule that must win goes into a later layer, not behind `!important`.

Styles are compiled with the `@import` syntax because the `github-pages` gem ships the older Sass converter (no `@use`). `sass: style: compressed` is set in `_config.yml`. Class names in the event markup are still German (`besetzung`, `kommen`, …).

No inline `style=""` attributes: give the element a class and put the rule in the matching `features/` file.

## Page hooks

A page can add its own assets without touching global files:

```yaml
---
layout: default
title: Beat trainer
extra_css: [/spielwiese/beat-trainer/beat-trainer.css]
extra_js:  [/spielwiese/beat-trainer/beat-trainer.js]
---
```

`extra_css` is rendered in `shell/head.html`, `extra_js` (with `defer`) in `shell/footer.html`.

## Where does X go?

| Thing | Location |
|---|---|
| A new event | `site/content/_events/<date>-<name>.md` |
| Its poster and photos | `site/assets/img/events/<same file name>/` |
| A new venue or organiser | `site/content/_data/orte.yml`, `veranstalter.yml` |
| Wording of a standard text | `site/content/_data/texte.yml` |
| A menu entry | `site/content/_data/navigation.yml` |
| A new top-level page | `site/<name>.md` |
| Page frame (head, header, footer) | `site/_includes/shell/` |
| Event-specific markup | `site/_includes/event/` |
| A reusable button or card | `site/_includes/ui/` and `site/_sass/components/` |
| A colour, corner radius or breakpoint | `site/_sass/tokens/` |
| Styles for one page or section | `site/_sass/features/` (add the `@import` in `main.scss`) |
| A gadget | `site/spielwiese/<name>/` |
| A decision that affects structure | this file |

## Target, not yet done

The migration is done in steps. Open items:

- [ ] **`bare` layout and `spielwiese/`**: a blank-canvas layout and the first gadget, once there is one to build.
- [ ] **Head extras**: favicon, Open Graph tags, sitemap.
- [ ] **Images**: a rule or build step for 1200 px WebP and thumbnails.
- [ ] **Gemfile**: with Actions the `github-pages` gem is no longer required. Switching to current Jekyll lifts the plugin whitelist.
