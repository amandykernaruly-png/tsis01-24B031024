# Testing, security and quality

Traceability: every acceptance criterion (AC-01 to AC-09) is linked to a test in `docs/tests.csv`. Test results are in the same file: 17 tests, 17 PASS (T-01 to T-13 automated, T-14 to T-17 on the hosted site).

## Automated checks

Date: 2026-12-05. Tool: Python + Playwright, Chromium, run on the local files in `src/`. Scripts: `docs/evidence/automated_check_1.py` and `automated_check_2.py`. Screenshots: `docs/evidence/desktop_kk.png`, `mobile_en.png`.

Result: 13 tests, 13 PASS (T-01 to T-13):
- language switching kk / ru / en, `<html lang>`, page titles, remembered language
- required content in the Education and Projects sections in all three languages
- 375 px wide screen: no horizontal scrolling in all three languages
- all 9 anchor links work; meta charset and viewport present; no image without alt; 8 `data-section` blocks present
- no `http://` assets and no console errors; no phone-like number in the text

Not covered by the automated tests: browsers other than Chromium and the deployed site (the deployed site was checked by hand, see below).

## Hosted-site checks (manual, by the student)

Date: 2026-12-05. The student opened `https://24b031024.freedev.app` on a computer (T-14, Russian view) and used the site; no defects or errors were found. T-16: the Kazakh view was also checked on the hosted site on a computer; Kazakh letters are shown correctly (screenshot `docs/evidence/hosted_desktop_kk.png`, only the top of the page is visible in it). T-17: the Kazakh view was checked on the hosted site on a phone at 22:29; Kazakh letters are shown correctly and the page fits the screen (screenshot `docs/evidence/hosted_mobile_kk.png`, only the top of the page is visible in it). The test by another person is in the next section (T-15). Screenshots: `docs/evidence/hosted_desktop.png` and `docs/evidence/hosted_mobile.png` (dark theme; the pressed language button has dark text, which confirms that the contrast fix is live).

## Manual user testing

Date and time: 2026-12-05, 22:11. Tester: a friend of the student (the name is not published, see `docs/02_content_privacy.md`). Device: the friend's own iPhone 14 Pro. The friend opened `https://24b031024.freedev.app` and used the site; no defects or errors were found (T-15). Screenshot: `docs/evidence/hosted_mobile.png` (English view, dark theme). The result was reported to the student, who wrote it down. Defects: none, so no corrections were needed.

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
