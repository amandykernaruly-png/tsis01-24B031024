# TSIS #01 personal website

## Student

- Name: Yernaruly Amandyk
- Student ID: 24B031024
- Group: Tue, 16 - 19
- University: KBTU, 3rd year, Computer Engineering and Software

## Links

- Website (HTTPS): https://24b031024.freedev.app
- Repository: https://github.com/amandykernaruly-png/tsis01-24B031024
- Release tag: v1.0

## Scope

A static personal website in Kazakh, Russian and English, with a language switch (KK / RU / EN) at the top of the page. One page with 8 sections: intro, education, subjects, activities, projects, plans, contact, privacy.

Not included: login, database, private photos, phone number, home address, grades, documents.

## How to run

1. Open `src/index.html` in a browser. No build step and no install.
2. To publish: upload everything inside `src/` to the `htdocs` folder on InfinityFree and open the HTTPS address.
3. To repeat the automated checks (needs Python and Playwright with Chromium):
   `python docs/evidence/automated_check_1.py` and `python docs/evidence/automated_check_2.py`

## Repository map

- `src/index.html` — page structure
- `src/style.css` — styles
- `src/app.js` — all texts in kk / ru / en and the language switch
- `docs/` — requirements, tests, evidence and other course documents
- `ai/` — records of AI exchanges
- `submission/` — files for submission
- `submission.json` — data for automated checks
- `AGENTS.md`, `LICENSES.md` — AI instructions and licenses

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
