# Isai

A private, offline music player that runs in the browser and installs on your Home Screen: https://laksstudio.github.io/Isai/

## Releasing a new version

1. Change the files you want, such as `index.html`.
2. Add an entry at the top of `CHANGELOG.md` with a new version number and what changed.
3. Commit to `main`.

Within a few minutes, everyone who opens Isai sees a message such as "Isai 15.3 beta 2 is ready" and can tap **Update**. The same words appear on the What's new page. Without a new number in `CHANGELOG.md`, nobody is told and nobody gets the change.

Isai is in beta, so every new version has `-beta` and a number at the end:

- **15.3.0-beta.1**: the first test version of 15.3.0
- **15.3.0-beta.2**: fixes and changes to it
- **15.4.0-beta.1**: the first test version with the next new features
- **15.4.0**: no `-beta` means an official release

The three main parts are **major** (16.0.0, a big release), **minor** (15.4.0, new features) and **patch** (15.4.1, a fix). Always go up: Isai only offers a version that is higher than the one installed, and a beta counts as lower than its official release. Versions up to 15.2.1 came before this naming and were betas too.

## Files

- `index.html`: the whole app
- `CHANGELOG.md`: version number and What's new text
- `sw.js`: keeps Isai working with no signal, and installs updates
- `manifest.webmanifest`, `font.woff2`, `icon-*.png`: name, font and icons
