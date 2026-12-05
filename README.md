# harsh.

Personal one-pager — a minimal, cartoon-style biography site.

## What's inside

- `index.html` — the whole site (HTML + CSS + JS, no build step)
- `assets/harsh-toon4.png` — cartoon portrait

## Run locally

Just open `index.html` in a browser, or serve the folder

```bash
npx serve .
# or
python3 -m http.server
```

## Deploy on GitHub Pages

1. Push this folder to a repo (e.g. `reachharsh.github.io`).
2. Repo → Settings → Pages → Source: `main` branch, `/ (root)`.
3. Your site will be live at `https://<username>.github.io`.

## Editing content

Everything lives in `index.html`:

- **Work (project cards)** — edit the `READS` array near the bottom of the file.
  - Entries with `links` (or `tag: "Article"`) become project cards; the first `body` paragraph is the card description.
  - The `EMOJI` map sets each card's icon; the `FEATURED` set marks the big cards.
- **Writing (notes)** — entries with `tag: "Note"` + `body: [...]` render as the notes list and open in a popup reader.
  - Each item gets a shareable link: `yoursite.com/#read-<id>`
- **Ticker** — the scrolling strip under the hero is static HTML (`.ticker__group`, duplicated for the seamless loop).
- **Rexy the dino** — hobby animations are in the `P` object (`guitar`, `karate`, `car`, …). Titles and one-liners are the `t` and `l` fields.
- **Speech bubble lines** — the `lines` array.
- **Colors** — CSS variables at the top (`--paper`, `--ink`, `--accent`).

## Fonts

[Fredoka](https://fonts.google.com/specimen/Fredoka) and [DM Mono](https://fonts.google.com/specimen/DM+Mono) via Google Fonts.
