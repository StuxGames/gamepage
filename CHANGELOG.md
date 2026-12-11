# Changelog

All notable changes to Stux.Games Gamepage are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Date Versioning](https://datevers.ing) since v26.10.23 (`YY.MM.DD`, the UTC release date, with `-1`, `-2`… for later releases the same day); earlier releases used [Semantic Versioning](https://semver.org/).

## v26.12.11

### Added

- `assets/footer.css` and `assets/footer.js`: the footer's styles and its version link, shared by every page

### Changed

- **One footer on every page.** The Changelog, Sitemap, Boring Legal Stuff and legal pages now have the same footer
  as the home page: the copyright, the version (linking to the changelog) · Boring Legal Stuff · Sitemap, the
  Stux.Games logo and "Created with". Before, they only had the copyright line

### Removed

- The "Every Stux.Games Game" link next to the footer logo, and the "Every game" button in the home page's Discord
  embed: games.stux.games is moving into stux.games

## v26.11.15-1

### Changed

- **Branches: `test` → `staging` → `main`.** Work and releases happen on `test`. The new `staging` branch is
  pre-production and changes only through a pull request from `test`. `main` is live and changes only through a
  pull request from `staging`. `commit.sh`/`.bat` refuse to run on `staging` as well as `main`, and print the push
  command plus both `gh pr create` commands after tagging. CONTRIBUTING's "Branches and going live" section and the
  README's Versioning section describe the flow
- CI also runs on pushes to `staging`

## v26.11.15

### Added

- `dev-server.sh`/`.bat` take `--lan`: it listens on all interfaces (`0.0.0.0`) instead of `127.0.0.1`, so phones and
  other devices on the local network can open the dev server, and prints one URL per IPv4 address (usually the
  `192.168.x.x` one) with a firewall hint. Without it the server stays on `127.0.0.1`. README and CONTRIBUTING
  describe it

### Fixed

- `dev-server.bat`'s PHP version check works when PHP is found at a full path (such as
  `%LOCALAPPDATA%\Programs\PHP.4\php.exe`); it used to print an error and an empty version

## v26.11.13

### Changed

- The imprint (`legal/imprint.html`) gives Stux Group Ltd's new registered office, 124 City Road, London, EC1V 2NX, England, United Kingdom. The company
  number (13160574) and "registered in England and Wales" are unchanged

## v26.11.06-2

### Added

- A `test` branch: work happens on `test` (or a branch off it), and reaches `main` only through a pull request from
  `test` that Leo reviews and merges. Release commits and tags are made on `test`. CONTRIBUTING has a Branches section
  and the README's Versioning section says so

### Changed

- CI runs on pushes to `test` as well as `main`
- `commit.sh` and `commit.bat` suggest `git push origin test --tags`

## v26.11.06-1

### Fixed

- CI's `html-validate` step failed on the `discord:component-embed` id, which Discord needs for the link preview: the
  `valid-id` rule now runs in relaxed mode, which allows the colon

## v26.11.06

### Added

- A `.gitignore` that keeps Python's `__pycache__/` out of the repo

### Changed

- Its name is now **Stux.Games Gamepage** throughout (it was Game Page), in the README, CONTRIBUTING and this changelog, matching the
  name used on games.stux.games and status.stux.games
- The README describes the icon set and Discord link previews, as the other Stux.Games templates' do

### Removed

- The committed Python bytecode in `scripts/__pycache__/`

## v26.10.26

### Security

- The CI workflow runs on Node.js 24 instead of the end-of-life Node.js 20, which has no fix for the Brotli decoder vulnerability CVE-2026-111497

## v26.10.23-1

### Added

- A Discord link preview for every page except the 404 page: a `discord:component-embed` in each `<head>` with the page's name and description, Stux.Games's colour and icon, and a link back to Stux.Games. The Open Graph and other tags are unchanged. `python scripts/build-embeds.py` writes them from each page's `<title>` and meta description, and `scripts/build-sitemap.py` does the same for the sitemap page
- A full favicon set at the web root: `favicon.ico` (16, 32 and 48), `apple-touch-icon.png` (180) and `site.webmanifest`, with 192, 512 and maskable 512 icons in `assets/img/`, all made from the Stux.Games icon. The same four tags are in every page's `<head>`
- `tests/site.sh`, which checks that every Discord embed is valid JSON under 3,000 bytes, that the 404 page has none, that the favicon files have the right sizes, and that every `<head>` has the favicon tags

### Changed

- The favicon is now served from this site instead of following the browser's light or dark theme from the media host, so it is the same everywhere (browser tab, home screen, bookmarks)

## v26.10.23

### Added

- `tests/version.sh`, which checks that `VERSION.md` is a valid Date Version, a real calendar date not in the future, and the same as the newest entry in this changelog

### Changed

- Switched from Semantic Versioning to [Date Versioning](https://datevers.ing): releases are numbered by their UTC release date as `YY.MM.DD`, with `-1`, `-2`… for later releases the same day. This release follows v1.0.3
- `commit.sh` and `commit.bat` refuse a `VERSION.md` that isn't a valid Date Version or is dated in the future (UTC), and warn when it's dated before today
- `README.md` and `CONTRIBUTING.md` describe Date Versioning and the release steps

## v1.0.3

### Changed

- The favicon follows the browser's light or dark theme: the deep icon (`icon-dark.png`) on light and the bright one (`icon-light.png`) on dark, straight from the brand's media host, so a brand colour change is just a new file there
- The logos and icons in the Markdown docs (README and the like) follow GitHub's light or dark theme, using each brand's `logo-light`/`logo-dark` and `icon-light`/`icon-dark` files

## v1.0.2

### Changed

- The favicon follows the browser's light or dark theme: the deep icon (`icon-dark.png`) on light and the bright one (`icon-light.png`) on dark, straight from the brand's media host, so a brand colour change is just a new file there
- The logos and icons in the Markdown docs (README and the like) follow GitHub's light or dark theme, using each brand's `logo-light`/`logo-dark` and `icon-light`/`icon-dark` files

## v1.0.1

### Added

- The home page's footer has a copyright line ("© 2026 Stux.Games. All rights reserved."), like the legal pages, with the years kept current automatically

### Fixed

- The legal, changelog and sitemap footers name Stux.Games in the copyright line instead of Stux.Group, and no longer say Stux.Games is operated by Stux Group Ltd: that belongs on the Imprint only, which still says it

## v1.0.0

### Added

- A placeholder page for a Stux.Games game whose page hasn't been set up yet: a handheld console whose screen reads GAME PAGE NOT FOUND, with a D-pad, A/B buttons, and Visit Stux.Games and Ask About It links
- Light and dark themes in Stux.Games' gold pair (`#FFBA1A` on dark, `#855D00` on light), with the matching logo for each, a pixel-dot grid and faint CRT scanlines; the theme follows the system until the toggle is used, and is remembered in `localStorage`
- Oxanium, self-hosted under `assets/fonts/` with its SIL Open Font License
- The Boring Legal Stuff hub (`/legal`) with Privacy Policy, Terms and Ethics, Cookies Policy, Imprint, Disclaimer and Opt-Out Preferences, a changelog page that renders this file (sections sorted Added, Changed, Fixed, Removed, Security, Deprecated), a themed 404 page, and `/sitemap/` + `sitemap.xml` + `robots.txt`
- Footer with the Stux.Games logo, "Every Stux.Games Game" (games.stux.games) and "Created with love / code / coffee by Stux.Games"
- `dev-server.sh` / `dev-server.bat`: PHP 7.4's built-in server with a router that serves the folder like GitHub Pages, with DEV_MODE on by default (dev banner, `?banner=` previews) and `--no-dev-mode` to render as production
- GitHub Actions: Pages deployment, plus CI that validates `index.html` and lints the Markdown
- `README.md`, `CONTRIBUTING.md`, `VERSION.md` and `commit.sh` / `commit.bat`
