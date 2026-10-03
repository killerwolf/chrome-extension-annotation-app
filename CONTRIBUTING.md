# Contributing

Thanks for looking at Annotation App. It's a small extension, so the bar for a change
is mostly "does it work in a real Chrome side panel".

## Requirements

- Node.js >= 20 (see `engines` in `package.json`)
- npm 10+
- Google Chrome, or any Chromium-based browser

## Setup

```bash
git clone https://github.com/killerwolf/chrome-extension-annotation-app.git
cd chrome-extension-annotation-app
npm install
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server with hot reload, for working on the side panel UI |
| `npm run build` | Type-check (`tsc`) then build the unpacked extension into `dist/` |
| `npm run lint` | ESLint over the whole repo |
| `npm run preview` | Serve the built `dist/` locally to check the production bundle |

There is no test suite and no formatter yet. CI runs `npm ci`, `npm run lint` and
`npm run build` — run those three before opening a pull request, because they are
exactly what CI will run.

## Loading the extension locally

`dist/` is the installable extension, not the repository root.

1. `npm run build`
2. Open `chrome://extensions`
3. Turn on **Developer mode**
4. **Load unpacked** → select the `dist/` folder
5. Click the toolbar icon to open the side panel

After changing anything under `src/`, rebuild and hit **Reload** on the extension card.
The service worker in `src/service-worker.js` is copied verbatim by the build, so it
also needs a rebuild, not just a reload.

## Project structure

```
├── .github/workflows/     # Lint/build CI and extension packaging
├── docs/                 # Landing page served by GitHub Pages
├── images/               # Extension icons, copied into dist/images on build
├── src/
│   ├── components/        # UI, including ui/ primitives
│   ├── hooks/            # use-toast
│   ├── App.tsx
│   └── service-worker.js # Toolbar tooltip + side panel behaviour
├── index.html            # Vite entry, becomes dist/index.html
├── manifest.json         # MV3 manifest — edit here, never in dist/
└── vite.config.ts        # Builds to dist/ and copies manifest + icons in
```

## Where notes are stored

The whole product is one idea: a note is stored under the key `annotation-<url>` in
`chrome.storage.sync`. Consequences worth knowing before you touch
`src/components/annotation-sidebar.tsx`:

- The URL is the key verbatim, so `?utm_source=...` or `#section` create *separate*
  notes for what a human considers the same page.
- `chrome.storage.sync` has a per-item quota (8 KB) and a total quota, and it only
  syncs for signed-in Chrome profiles. A long note can fail to save silently.
- There is no backend. Nothing leaves the browser.

If you change the storage key format, existing users lose their notes. Say so in the
pull request and bump the version.

## Making a change

1. Branch from `main`.
2. Make the change, keeping `npm run lint` and `npm run build` green.
3. Add a `CHANGELOG.md` entry under `## [Unreleased]` if it changes behaviour.
4. Open a pull request describing what changed and why.

### Adding a permission

Permissions are the main trust decision a user makes at install time. Only add one if
the feature genuinely cannot work without it, and update the permissions table in
`README.md` in the same pull request. An unused permission is a bug.

## Releasing

1. Move the `## [Unreleased]` entries in `CHANGELOG.md` into a new version section
   with today's date, and add the compare links at the bottom.
2. Bump `version` in **both** `package.json` and `manifest.json`. They must match —
   the build copies the manifest as-is.
3. Commit and merge to `main`.
4. Tag and push: `git tag v1.1.0 && git push origin v1.1.0`
5. `package-extension.yml` builds `dist/`, zips it, and attaches the zip to the
   GitHub Release for that tag.

## Reporting bugs

Open an issue with your Chrome version, what you expected, and what happened. If the
note you expected to find is missing, include the URL shape (query string, fragment)
— that is usually the cause.