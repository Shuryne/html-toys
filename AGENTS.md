# Agent & Maintenance Notes

See [README.md](README.md) for repository layout, local preview (`sh scripts/dev.sh`), and Cloudflare Pages settings.

## Naming & Registry (`public/assets/toys.js`)

- **Prompt IDs**: lowercase, hyphen-separated (e.g. `tangram-menagerie`, `koi-pond`). Matching files must exist at `prompts/zh/<prompt-id>.md` and `prompts/en/<prompt-id>.md`.
- **Order**: `PROMPTS` array order controls gallery display order (newest or featured first).
- **Model IDs**: lowercase `<model>-<version>-<tier>` (e.g. `opus-5.5-max`). Register in `MODELS` with `name` (card credit), `short` (filter label), and `color` (dot/legend accent).
- **Run entries**: each entry under `runs` needs `title`, `medium`, and `blurb` in both `zh` and `en`. Use the work's own title in `title`.

## Works & `ToyEmbed` Integration

- Keep works self-contained so they run standalone; any external font or asset should degrade gracefully offline.
- Call `try { if (window !== parent) parent.Home?.prepareWork(window); } catch {}` in `<head>` before any animation starts so `public/assets/home.js` can pause/resume `requestAnimationFrame` and scale the preview iframe.
- Call `window.ToyEmbed?.ready?.()` once the first frame is painted so the live preview replaces the cover.
- If rendering cannot start (e.g. WebGL is unavailable), call `window.ToyEmbed?.unavailable?.()` to keep the cover visible and let other comparisons start.
- Size Canvas/WebGL buffers with `window.ToyEmbed?.pixelRatio ?? (window.devicePixelRatio || 1)`.
- Register any `AudioContext` via `window.ToyEmbed?.trackAudio?.(ctx)` so audio suspends automatically when the preview is inactive.
- Optional embed state: `window.ToyEmbed?.active`, `window.ToyEmbed?.autoplay`, and the `toyvisibilitychange` window event.
- Keep `gpt-6.2-astra-max-fallback.mp4` and `gpt-6.3-astra-persistent-fallback.mp4` beside their matching works in `public/works/sky-brick-isles/` (loaded if WebGL fails).

## Covers & Generated Metadata

- Covers are 16:10 WebP images at `public/covers/<prompt-id>/<model-id>.webp` (1200×750), with optional responsive widths `-384.webp`, `-576.webp`, and `-864.webp`.
- Always run `node scripts/prepare-gallery.mjs` after adding/reordering works or covers (verify with `node scripts/prepare-gallery.mjs --check`). Never hand-edit the generated block in `public/index.html`.
- If a sharing platform requires an absolute `og:image` URL, use `https://html-toys.shuryne.com/og.jpg`.
