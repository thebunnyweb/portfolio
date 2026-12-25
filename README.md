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

- **Work (the sketchbook)** — edit the `PROJECTS` array in the script. Each project gets one spread, in array order: its live preview taped in on the left, its story on the right. `emoji` is the sticker, `note` the scribble under the preview, `light: true` gives a light preview screen; the first `body` paragraph shows on the page and the rest open under "More". The opening (contents) and closing spreads are in `SPREADS`. Grab a page corner and drag to turn it (the fold follows the pointer); the buttons and ← → keys turn it for you. A Sketchbook / Grid switch shows the projects as the classic card grid instead (`WIDE` picks the big cards); the choice is remembered.
- **Live previews** — one function per project (`moka`, `boop`, `filemag`, `ghostsay`, `park`, `mug`) registered in `DEMOS`. They only advance while on screen and render a single static frame under `prefers-reduced-motion`.
- **Ticker** — the scrolling strip under the hero is static HTML (`.ticker__group`, duplicated for the seamless loop).
- **Rexy the dino** — hobby animations are in the `P` object (`guitar`, `karate`, `car`, `cook`, `chip`, `game`). Titles and one-liners are the `t` and `l` fields.
- **Stickers section** — the four pack cards (`#stickers`: coding, boss, english, hindi) are static HTML. Each shows previews from `stickers/out/<pack>/` and links to its Sticker.ly page, which hands off to WhatsApp.
- **Speech bubble lines** — the `lines` array.
- **Colors** — CSS variables at the top (`--paper`, `--ink`, `--accent`).

## Sticker packs

Everything for the WhatsApp stickers lives in `stickers/`:

- `packs.html` — the engine, the chibi Harsh rig (outfits, hats, hands that grip props) and the coding pack, playing live (`#coding`, `#music`, … jump to a pack). Add `?sheet=gaming/rage` to see every frame of one sticker, or `?overview=cooking` for key frames of a whole pack.
- `packs/` — one file per pack (`boss`, `english`, `hindi`, plus the unpublished `cooking`, `gaming`, `karate`, `cars`, `electronics`, `music`, `sarcasm`), plus `kit.js` with the shared props and helpers. Props go in a hand with the arm's `hold` option, so they move with the hand; `reach()` aims an arm at a point.
- `export.mjs` — renders each scene frame by frame in Chrome and writes `out/<pack>/<sticker>.webp` (512 × 512, under 500 KB), a GIF backup and `tray.png`. Run `npm install` once, then `npm run export -- cooking` (or no argument for every pack).
- `out/` — only the four published packs' WebPs and tray icons are committed; GIFs, zips and other packs are regenerated with `export.mjs`. The gallery (`packs.html`) shows the four published packs.
- `fonts/` — local copies of Fredoka and DM Mono so exports work offline.

## Fonts

[Fredoka](https://fonts.google.com/specimen/Fredoka) and [DM Mono](https://fonts.google.com/specimen/DM+Mono) via Google Fonts.
