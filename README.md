# Annotation App

A Chrome extension that keeps a note attached to the web page you're reading.
Open the side panel, type, and it's there when you come back to that page.

![Chrome](https://img.shields.io/badge/Chrome-C%2B%20Chromium-4285F4?style=flat-square&logo=googlechrome&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
[![Code Quality Check](https://github.com/killerwolf/chrome-extension-annotation-app/actions/workflows/code-quality.yml/badge.svg)](https://github.com/killerwolf/chrome-extension-annotation-app/actions/workflows/code-quality.yml)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
[![site](https://img.shields.io/website?url=https%3A%2F%2Fh4md1.fr%2Fchrome-extension-annotation-app%2F)](https://h4md1.fr/chrome-extension-annotation-app/)

**[h4md1.fr/chrome-extension-annotation-app](https://h4md1.fr/chrome-extension-annotation-app/)** — project page with the feature tour and the permission breakdown.

> **Note:** the extension is not published on the Chrome Web Store yet. Install it from
> source — it takes about a minute. See [Install](#install).

## What it does

You are reading an article, a doc, a recipe. You hit the toolbar button, the side panel
opens next to the page, and you write a note to yourself about *that specific URL*.

Switch tabs, do something else, come back — the note is still there, because it was
attached to the page rather than to a global notepad.

Two details make it more useful than a plain notepad:

- **The toolbar icon tells you whether a page has a note.** Its tooltip flips between
  "Annotation present" and "No annotation" as you browse, so you know what's worth
  revisiting before you click.
- **Notes sync across your devices.** Storage is `chrome.storage.sync`, so a note you
  write on your laptop is there on your desktop — no account, no server.

## Is this the right tool for you?

**Yes, if you**

- re-read the same articles, docs, or papers and want to remember what you thought
  last time,
- keep a running "to think about" list tied to specific sources,
- want notes to follow you between machines without running anything.

**No, if you**

- expect **highlights or visual annotations on the page itself.** Despite the name, this
  extension does not draw on the page or mark up the text. It stores a note *about* the
  page URL. Use something like Hypothesis or Highlights for that.
- want tagging, search, folders, or export. Notes are plain text keyed by exact URL.
- need more than roughly 8 KB of text per page — that's `chrome.storage.sync`'s per-item
  limit, and over it the write fails silently.
- are on Firefox. This targets Chrome and other Chromium browsers only.

## Install from source

You need Node.js 20 or newer.

```bash
git clone https://github.com/killerwolf/chrome-extension-annotation-app.git
cd chrome-extension-annotation-app
npm install
npm run build
```

Then load it in Chrome:

1. Open `chrome://extensions` by typing it in Chrome's address bar.
2. Enable **Developer mode** (top right).
3. Click **Load unpacked** and select the **`dist`** folder created by the build.
4. Pin **Annotation App** in the toolbar, or just click it — the side panel opens.

## Usage

1. Navigate to the page you want to annotate.
2. Click the toolbar icon (or the side panel icon in the toolbar) to open the panel.
3. Type. It saves as you type.
4. Browse away and come back — the note reappears.

## Privacy

**Everything stays in your browser.** There is no backend, no analytics, and no account.

- Notes are written to `chrome.storage.sync`, which is Chrome's own storage. If you are
  signed into a Chrome profile, Chrome syncs it between your devices, under Google's
  account, exactly like bookmarks.
- The extension makes no network requests. There is no server to send anything to.
- Uninstalling the extension removes its data.
- The URL of the page you're on is used as the storage key, so the list of pages you've
  annotated is visible in your own synced Chrome storage.

If that matters to you: notes tied to a signed-in Chrome profile follow that profile, and
anyone signed into it on another device can read them.

## Permissions, and why each one is here

Chrome shows these at install time. This extension asks for four, and each one is used:

| Permission | Why it's needed |
| --- | --- |
| `storage` | Saving and reading your notes. The core of the extension. |
| `tabs` | Knowing which URL is active, so the panel can show the note for that page. |
| `activeTab` | Same, granted only when you actually open the panel. |
| `sidePanel` | Opening the panel from the toolbar button. |

Earlier versions also requested `scripting`, `identity` and `notifications`. None of them
were ever called; they only made the install warning scarier. They're gone.

## Development

```bash
npm install
npm run dev      # dev server with hot reload
npm run lint     # ESLint
npm run build    # type-check + production build into dist/
npm run preview  # serve the built bundle
```

`dist/` is the installable extension — always build and reload from there, never edit
`dist/` by hand. The source of truth for the manifest is `manifest.json` at the root, which
the build copies in.

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) for the project
structure, the storage model, and the release steps.

## How it works

A note is stored under the key `annotation-<url>` in `chrome.storage.sync`. That's it —
which is why the extension is small (a ~54 kB gzipped bundle) and why the URL's query
string matters:

`https://example.com/post?id=1` and `https://example.com/post?id=2` are **different
notes**, as are two URLs that differ only by `#section`. This is the main thing to know
before you file a bug.

## License

[MIT](LICENSE) © Hamdi LAADHARI