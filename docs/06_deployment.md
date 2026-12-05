# Deployment and launch

## Hosting platforms (all must use HTTPS)

- GitHub, public repository: https://github.com/amandykernaruly-png/tsis01-24B031024
- InfinityFree free hosting (account at dash.infinityfree.com) with the free subdomain `24b031024.freedev.app`
- No other platform is used. Claude (claude.ai) was the AI assistant; it does not host anything.

## Public URL

https://24b031024.freedev.app

## Release tag

`v1.0`, created on the final commit with `git tag v1.0` and `git push origin v1.0`. The full 40-character SHA (`git rev-parse v1.0`) is given in the submission form, as the Submission Guide asks.

## Launch date

- Domain created and the first three files uploaded: 2026-12-05.
- Upload of the final release (`index.html`, `app.js`, `style.css` with the corrected plans, placeholders and contrast fix): 2026-12-05. After the upload the student confirmed that the site works.

## Screenshots

- Local runs: `docs/evidence/desktop_kk.png` (desktop, Kazakh) and `docs/evidence/mobile_en.png` (375 px, English).
- Hosted site, 2026-12-05: `docs/evidence/hosted_desktop.png` (computer, Russian) and `docs/evidence/hosted_mobile.png` (a friend's iPhone 14 Pro, English), `docs/evidence/hosted_desktop_kk.png` (computer, Kazakh) and `docs/evidence/hosted_mobile_kk.png` (phone, Kazakh).

## Checks on hosted site

What happened during deployment (from the chat, exchanges 7 and 14):

1. The three files were first uploaded into a folder `src` inside `htdocs`. The site answered with HTTP 403 because `index.html` was not in `htdocs` itself.
2. The files were moved directly into `htdocs`. The sizes in the File Manager (`app.js` 12.48 KB, `index.html` 7.47 KB, `style.css` 2.54 KB) matched the local files.

Checks of the final release on `https://24b031024.freedev.app` (2026-12-05, by the student): the student opened and used the site on a computer (T-14, Russian view), the Kazakh view was checked on a computer (T-16) and on a phone (T-17), and a friend opened and used the site on an iPhone 14 Pro (T-15); no defects or errors were found. The results are in `docs/tests.csv`. The test by another person is described in `docs/04_testing.md`.

## Hosting limitations

- Free InfinityFree hosting: the page showing a new domain warned that it can take up to 72 hours to work; after the files were moved the domain worked (exchange 14); the student confirmed this on 2026-12-05.
- The site is static: no server code, no database, no login.
- Automated checks so far ran only in Chromium on local files.
