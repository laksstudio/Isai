# Isai

A private, offline music player that runs in the browser and installs on your Home Screen: https://laksstudio.github.io/Isai/

## Releasing a new version

1. Change the files you want, such as `index.html`.
2. Add an entry at the top of `CHANGELOG.md` with a new version number and what changed.
3. Commit to `main`.

Within a few minutes, everyone who opens Isai sees "Isai 15.0.1 is ready" and can tap **Update**. The same words appear on the What's new page. Without a new number in `CHANGELOG.md`, nobody is told and nobody gets the change.

Version numbers have three parts:

- **Major** (15.0.0): a big release
- **Minor** (15.1.0): a new feature
- **Patch** (15.0.1): a fix

## Files

- `index.html`: the whole app
- `CHANGELOG.md`: version number and What's new text
- `sw.js`: keeps Isai working with no signal, and installs updates
- `manifest.webmanifest`, `font.woff2`, `icon-*.png`: name, font and icons
