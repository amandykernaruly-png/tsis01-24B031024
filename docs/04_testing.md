# Testing, security and quality

Traceability: every acceptance criterion (AC-01 to AC-09) is linked to a test in `docs/tests.csv`. Test results are in the same file.

## Automated checks

Date: 2026-12-05. Tool: Python + Playwright, Chromium, run on the local files in `src/`. Scripts: `docs/evidence/automated_check_1.py` and `automated_check_2.py`. Screenshots: `docs/evidence/desktop_kk.png`, `mobile_en.png`.

Result: 13 tests, 13 PASS (T-01 to T-13):
- language switching kk / ru / en, `<html lang>`, page titles, remembered language
- required content in the Education and Projects sections in all three languages
- 375 px wide screen: no horizontal scrolling in all three languages
- all 9 anchor links work; meta charset and viewport present; no image without alt; 8 `data-section` blocks present
- no `http://` assets and no console errors; no phone-like number in the text

Not covered yet: browsers other than Chromium, and the deployed site.

## Manual user testing

Status: not yet performed. To do: another person opens the site on a phone and a computer, switches all three languages, and the results (name, date, defects, corrections) are written here and added to `docs/tests.csv`.

## Defects and corrections

- Found by automated tests: none.
- Found by T-06: the email was still a placeholder; it was replaced with the real address in `src/app.js` and T-06 was re-run (PASS).

## HTTPS, input validation, secrets, authentication, failure handling, backup

- HTTPS: the site is meant to be opened only through the HTTPS address of the InfinityFree subdomain; the code uses only relative links and no `http://` assets (T-12). Hosted check: after deployment.
- Input validation: the site has no forms or input fields, so there is nothing to validate.
- Secrets: no passwords, keys or tokens in the files (checked by searching the source and documents for such words). Do not commit hosting credentials.
- Authentication: none. The site has no private content, so there is nothing to protect with a login.
- Graceful failure: if `localStorage` is blocked, the site still works (try/catch); if JavaScript fails, the page still shows the Russian text from the HTML.
- Backup: source files are kept in the public GitHub repository and in a local copy.
