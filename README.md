# HTML Toys

[![Live Gallery](https://img.shields.io/badge/gallery-html--toys.shuryne.com-275c4a)](https://html-toys.shuryne.com)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

A gallery of single-file interactive HTML toys created by **Claude**, **GPT**, and **Gemini** from the exact same prompts. Play with each work directly in the browser, compare models side by side, and read the original bilingual prompts.

[**Explore the live gallery →**](https://html-toys.shuryne.com)

![HTML Toys gallery preview](public/og.jpg)

## Features

- **Same prompt, multiple models** — Compare how Claude Opus 5.5 Max, Gemini 4 Carbon High, GPT 6.3 Astra Persistent, GPT 6.3 Astra Ultra, and GPT 6.2 Astra Max interpret each creative brief.
- **Self-contained works** — Every toy lives in a single standalone HTML file using SVG, Canvas 2D, WebGL/Three.js, CSS, and Web Audio.
- **Live gallery previews** — Hover over cards to preview live embedded works, or open any piece full-screen.
- **Bilingual UI & prompts** — Switch seamlessly between Chinese and English, including full original prompts for every topic.
- **Zero-framework static site** — Plain HTML, CSS, and vanilla JavaScript with a tiny Node script for media metadata.

## Collection

| Prompt ID | Topic | Works |
| --- | --- | --- |
| `win95-os` | Windows 95 retro OS | 5 |
| `tangram-menagerie` | Tangram puzzle | 5 |
| `sky-brick-isles` | Brick-built sky world | 5 |
| `lighthouse-painting` | Lighthouse oil painting | 5 |
| `plotter-2` | Pen plotter | 5 |
| `softwell-player` | Neumorphic music player | 5 |
| `solarpunk-city` | Solarpunk city | 5 |
| `spirograph-studio` | Geared spirograph | 5 |
| `koi-pond` | Koi pond | 5 |

## Local Preview

Requires **Node.js** and **Python 3**.

```sh
sh scripts/dev.sh
```

Then open <http://localhost:8787>. The script updates gallery media metadata in `public/index.html`, links `prompts/` to `public/prompts`, and starts a local static server.

## Project Structure

```text
.
├── prompts/
│   ├── en/                  # English prompts (<prompt-id>.md)
│   └── zh/                  # Chinese prompts (<prompt-id>.md)
├── public/
│   ├── index.html           # Gallery entry point
│   ├── og.jpg               # 1200×630 social preview image
│   ├── assets/
│   │   ├── toys.js          # Model & prompt registry
│   │   ├── home.js          # i18n, prompt loader, and ToyEmbed host
│   │   └── gallery.js       # Browsing, filtering, and comparisons
│   ├── works/<prompt-id>/   # Standalone HTML works (<model-id>.html)
│   └── covers/<prompt-id>/  # 16:10 WebP covers (1200px + responsive sizes)
└── scripts/
    ├── dev.sh               # Local preview server
    └── prepare-gallery.mjs  # Generates preloads and media metadata
```

## Contributing a Prompt or Work

1. Add matching prompts at `prompts/zh/<prompt-id>.md` and `prompts/en/<prompt-id>.md` (if adding a new topic).
2. Place each standalone HTML work at `public/works/<prompt-id>/<model-id>.html`. Add the [ToyEmbed hooks](AGENTS.md#works--toyembed-integration) to enable live previews and synchronized playback.
3. Add a 1200px-wide 16:10 WebP cover at `public/covers/<prompt-id>/<model-id>.webp` (plus optional `-384.webp`, `-576.webp`, and `-864.webp` variants).
4. Register any new model in `MODELS` and add the bilingual run to each matching prompt in `public/assets/toys.js`. Regenerate and check the gallery metadata.
   ```sh
   node scripts/prepare-gallery.mjs
   node scripts/prepare-gallery.mjs --check
   ```

See [AGENTS.md](AGENTS.md) for embed hooks (`ToyEmbed`), naming conventions, and maintenance details.

## Deployment

Configured for **Cloudflare Pages**:

- **Build command:** `node scripts/prepare-gallery.mjs && cp -r prompts public/prompts`
- **Output directory:** `public`

## License

HTML Toys is distributed under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE). Copies previously distributed under MIT retain their original license. Bundled third-party code is governed by its own license notices.
