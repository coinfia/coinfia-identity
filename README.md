# Coinfia Identity

Build Coinfia logos, icons, favicons and a downloadable VitePress gallery from the SVG masters in `src/`.

## Build and preview

Use Node.js 22 or newer. CI uses Node.js 24 from `.nvmrc`.

```sh
npm ci
npm run build
npm run vite:serve
```

The full build clears `build/`, runs `@p8ec/identity-builder`, builds the gallery and copies the downloads into
`build/.vitepress/dist/`. For a live gallery preview, run `npm run dicc:build` followed by `npm run vite:dev`.
Rerun the asset builder after changing the masters or `src/src.json`.

## Artwork

| Master | Use |
| --- | --- |
| `src/icon.svg` | White mark on Coinfia ink (`#1C1C1B`) for app icons and favicons |
| `src/icon-transparent.svg` | Black mark on transparent backgrounds |
| `src/logo.svg` | Tightly cropped black wordmark, transparent or on white |
| `src/logo-white.svg` | Tightly cropped white wordmark for dark backgrounds |
| `src/logo-black-on-white.svg` | Black wordmark on white with the original margins |
| `src/logo-white-on-black.svg` | White wordmark on Coinfia ink with the original margins |

Keep the Illustrator files in `src/ai/` and their SVG exports in sync. The two tight wordmarks use the same
crop as the Coinfia design system. Preserve their viewBox when updating artwork because the aspect ratio
determines the generated filenames.

The original PNGs are archived in `src/legacy/`. The TT Norms Pro fonts in `src/fonts/`, Jetix artwork in
`src/ai/jetix/` and Visor file in `src/afdesign/` are also excluded from the build and npm package.

## Downloads and package

The gallery serves individual files under `/coinfia/icons/`, `/coinfia/favicons/` and `/coinfia/logo/`.
Each variant has a ZIP in its directory. Download the full collection at `/assets.zip`.
The web app manifest is at `/coinfia/favicons/manifest.json`.

The `@coinfia/identity` npm package exports the same asset directories and the SVG masters.
For example, a bundler with asset imports can use these paths.

```js
import logo from '@coinfia/identity/logo/color-transparent-500x115.svg';
import icon from '@coinfia/identity/icons/icon-256x256.png';
import master from '@coinfia/identity/src/icon.svg';
```

## Release

- The Cloudflare Pages workflow deploys to `coinfia-identity` on a `v*` tag, a push to `release` or a manual run.
  Configure the project and the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets first.
- The npm workflow publishes publicly on a `v*` tag matching the version in `package.json`.
  Configure npm trusted publishing for `coinfia/coinfia-identity` and `publish-npm.yml` before using it.
  The `prepublishOnly` script regenerates the assets.
- Pushes to `main` alone trigger neither workflow.
