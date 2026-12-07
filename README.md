# Roman Groiss portfolio

A personal game-development portfolio for [coldwetgames.com](https://coldwetgames.com), hosted with GitHub Pages. The Screening Room layout uses local game artwork, fonts and a short gameplay clip. No build step, backend, or CDN connection is needed at runtime.

## Local preview

From this repository:

~~~powershell
node scripts/preview.mjs
~~~

Open http://127.0.0.1:8000. To use another port, run `node scripts/preview.mjs 8001`. The preview server binds only to the loopback interface and disables browser caching. Refresh after editing files.

A generic static HTTP server also works.

## Validation

~~~powershell
node scripts/validate-site.mjs
node --check localization.js
node --check gallery.js
node --check lava.mjs
node --check scripts/preview.mjs
git diff --check
~~~

Validation covers localisation bindings, unlocalised HTML text, HTML/CSS/module asset references, dependency and font licence files, project order, public section anchors, required portfolio information, neutral project references and static metadata, motion-control semantics, and encoding.

Browser checks cover 320px, 390px, 768px, 1280px and 1440px layouts, playback and retry, keyboard controls, direct project links, reduced motion and the saved motion preference.

## Content and localisation

All visible copy, metadata, image alternatives and control labels live in `localization.js`. Bind text using `data-i18n` and attributes using `data-i18n-attr`. English is currently the only dictionary; unknown document languages fall back to English. Keep information in the DOM, outside the decorative canvas. After editing `meta.title` or `meta.description`, run `node scripts/sync-metadata.mjs` and commit the updated HTML. This keeps the static title, description, OpenGraph and Twitter metadata available to crawlers and link previews using the same localisation source.

The featured title links to the Cat Mafia [Working Title] project entry. The Preview button plays a silent excerpt from the December 4 gameplay recording. The same recording supplied Nacho's portrait and the pizzeria raid still. The working-title label is separate from the project name in `localization.js`.

YSIITU's artwork, release status and informational Steam links are static. The game was released on 9 November 2026, as listed on its [Steam page](https://store.steampowered.com/app/5017960/Your_Suffering_Is_Important_to_Us/). Its release labels and description live in `localization.js`. External project references have no campaign tracking. The older Steam-publication scripts and status JSON remain in the repository for historical compatibility; the page does not load or poll them.

## Motion and rendering

The footer motion toggle pauses the portrait parallax, circular video reveal, paw texture and lava shader. It stores the visitor's choice locally. The operating system's reduced-motion preference takes precedence. Gameplay loads and plays on request and pauses when the feature leaves view or the tab is hidden.

The Cat Mafia detail panel scrolls the lair's staggered paw print down and left. The YSIITU detail panel uses the game's lava shader on supported desktops. It pauses offscreen and in hidden tabs. Mobile and graphics failures retain the local lava still.

## Dependencies and design

See `docs/design-system.md` for the current visual system, `docs/external-sources.md` for asset origins and pinned dependencies, and `docs/validation.md` for the local review record. Earlier research documents describe previous designs and are not the specification for this redesign.

## Publishing

GitHub Pages continues to deploy the repository root from `main`. The CNAME and DNS setup are unchanged. Review the local preview before pushing or merging the redesign branch.
