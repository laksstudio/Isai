# Releasing a new version of Isai

1. Change the files you want, such as `index.html`.
2. If you changed `index.html`, run `python3 fingerprint.py` in this folder. Isai only runs its own script, and this tells it which one that is. Without it, the new version won't start, and phones that have Isai will keep the old one.
3. Add an entry at the top of `CHANGELOG.md` with a new version number and what changed.
4. Commit to `main`.

Within a few minutes, everyone who opens Isai sees a message such as "Isai 15.4 beta 2 is ready" and can tap **Update**. The same words appear on the What's new page. Without a new number in `CHANGELOG.md`, nobody is told and nobody gets the change.

Isai is in beta, so every new version has `-beta` and a number at the end:

- **15.3.0-beta.1**: the first test version of 15.3.0
- **15.3.0-beta.2**: fixes and changes to it
- **15.4.0-beta.1**: the first test version with the next new features
- **15.4.0**: no `-beta` means an official release

The three main parts are **major** (16.0.0, a big release), **minor** (15.4.0, new features) and **patch** (15.4.1, a fix). Always go up: Isai only offers a version that is higher than the one installed, and a beta counts as lower than its official release. Versions up to 15.2.1 came before this naming and were betas too.

## Files

- `index.html`: the whole app
- `CHANGELOG.md`: version number and What's new text
- `fingerprint.py`: run it after changing `index.html`
- `sw.js`: keeps Isai working with no signal, and installs updates
- `manifest.webmanifest`, `font.woff2`, `icon-*.png`: name, font and icons
- `README.md`, `screens-*`, `preview.jpg`: the GitHub page and the picture shown when you share the link
- `font-bricolage-grotesque.txt`: license for the font
