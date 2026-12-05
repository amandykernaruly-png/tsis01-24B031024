# Agent instructions

## Scope

Static personal website of a KBTU student, in Kazakh, Russian and English. Files: `src/index.html`, `src/style.css`, `src/app.js`. No backend, no login, no build tools, no external libraries.

## Commands

- Run: open `src/index.html` in a browser.
- Check: `python docs/evidence/automated_check_1.py` and `python docs/evidence/automated_check_2.py` (Python + Playwright + Chromium).
- Deploy: upload the contents of `src/` to `htdocs` on InfinityFree.

## Conventions

- All visible text lives in the `T` dictionary in `src/app.js`; HTML elements use `data-i18n="key"`. Every key must exist in `kk`, `ru` and `en`.
- Language buttons keep `data-testid="lang-kk"`, `lang-ru`, `lang-en`. Switching also sets `<html lang>`, the page title and the meta description.
- Content blocks keep `data-section` values: intro, education, subjects, activities, projects, plans, contact, privacy.
- Semantic HTML, one CSS file, no inline styles, UTF-8, `<meta charset>` and viewport meta.
- Every image needs alt text. Use only HTTPS URLs. No third-party scripts.
- Do not invent facts about the student. Only publish what the student wrote.
- Never publish a phone number, home address, grades, documents or private photos.
- Never commit passwords, API keys, tokens or logins.

## Acceptance criteria

See `docs/requirements.csv` (AC-01 to AC-09) and `docs/tests.csv`. In short:
- KK / RU / EN switching works and sets `<html lang>`.
- Education, projects, contact and privacy content is present in all three languages.
- No horizontal scrolling at 375 px width.
- The chosen language is remembered after reload.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
