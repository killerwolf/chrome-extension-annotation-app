# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Side panel that shows a note attached to the web page you are reading, keyed by URL
- Notes persist in `chrome.storage.sync`, so they follow you across signed-in Chrome profiles
- Toolbar icon reflects whether the current page has a note
- Continuous checks on push: lint, type-check and build
- Every push and tag packages the built extension as a zip, attached to the GitHub Release
- MIT licence, and a README documenting what the extension does and why it needs each permission

### Changed

- Manifest now requests only the four permissions the code actually uses. `scripting`,
  `identity` and `notifications` were declared but never called, and each one widened the
  install-time warning. `identity` was only there to support an OAuth block that never got a
  real client ID, so removing it also removes the placeholder `oauth2` section.

### Removed

- Unused `slate`, `slate-react`, `slate-history`, `@types/slate` and `shadcn` dependencies.
  Nothing imported them, so the shipped bundle is unchanged — but `npm ci` no longer installs
  108 packages nobody uses.
- `images/icon24.png`, `icon32.png` and `icon64.png`, leftover duplicates that no manifest entry
  referenced. The manifest points at the `icon-NN.png` files.

## [1.0.0] - 2024-10-22

### Added

- First working version: one note per URL, reachable from the side panel.

[unreleased]: https://github.com/killerwolf/chrome-extension-annotation-app/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/killerwolf/chrome-extension-annotation-app/releases/tag/v1.0.0