# AI workflow and agentic review

## Context given to the agent

- Chat in claude.ai (exchanges 1 to 15 in `ai/`): the student attached the Submission Guide, the lecture PDF and the template, and gave personal information in the first prompt. Later the student sent screenshots, error text from PowerShell and an archive of the site files (exchange 12).
- `AGENTS.md` describes scope, commands, conventions and acceptance criteria; `docs/requirements.csv` holds FR, NFR, US and AC; `docs/tests.csv` holds the tests.
- Agentic review (below): Claude in a Claude Code session on 2026-12-05 (configured model `claude-sonnet-5-5`). It received the Submission Guide, the lecture slides, the template, the project archive with `src/`, `docs/` and the check scripts, and the full text of the chat.

## Agentic review

The review compared `src/index.html`, `src/style.css` and `src/app.js` with the requirements (accessibility NFR-02, privacy NFR-03, maintainability NFR-06) and the rules for automated checks. It was a part of finishing the documents; it is not one of the numbered chat exchanges. In the chat itself no separate code review took place; exchange 12 was a check of the student's archive.

Three findings:

1. `index.html` still contained the placeholders `Your Name` and `you@example.com`. `app.js` replaces them when JavaScript runs, so a visitor without JavaScript saw the placeholders. This also contradicts the statement in `docs/04_testing.md` that the page works without JavaScript.
2. In the dark theme the pressed language button had white text on the light accent colour `#5fc7d2`: contrast 1.98 : 1 (WCAG AA needs 4.5 : 1 for normal text). Measured with `docs/evidence/review_contrast.py`.
3. The decorative SVG timeline had an English title read by screen readers on the Kazakh and Russian pages.

Another finding was found by comparing files: in the archive `02_Source.zip` the plans and the intro text in `app.js` still said that the goal is to work as a teacher (see R-05).

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Add the Unreal Engine game to Projects in three languages (exchange 2) | accepted | It is the student's own project and the student asked for it | `src/app.js` key `prj_ue`; `docs/tests.csv` T-05 |
| R-02 | Choose the extension `freedev.app` for the InfinityFree subdomain (exchange 7) | accepted | The lecture slides give `YourStudentID.freedev.app` as an acceptable address; nothing is bought | `submission.json` `site_url`; `docs/06_deployment.md` |
| R-03 | Keep the name in three languages: Kazakh and Russian in Cyrillic, English in Latin letters (exchange 9) | accepted | The name has to change with the language | `src/app.js` `SITE_NAME`; `docs/tests.csv` T-01 to T-03 |
| R-04 | Fix the git push errors with `git branch -M main` and `git push -u origin main` (exchanges 10 and 11) | accepted | The commands removed both errors and the files reached GitHub | push output `Writing objects: 100% (31/31)` in exchange 11 |
| R-05 | The plans text with the teacher job as the goal (first version, exchange 1) | corrected | The student's plan is to work in PC application development, mainly for Windows and ideally for all operating systems; teaching with part-time freelancing is only the last fallback (the plan was refined again on 2026-12-05 at the student's request) | `src/app.js` `pl_1` to `pl_3`, `intro_text`; `docs/tests.csv` T-13; exchange 15 |
| R-06 | Student ID `24B030124` in the files and in the repository name (exchange 10) | corrected | The InfinityFree domain was `24b031024` and the student confirmed that `24B031024` is the right ID; the repository was renamed | `submission.json`; commit range `e8ec046..b05b638` in the chat; exchange 13 |
| R-07 | Add a gameplay video link and a screenshot of the game (exchange 2) | rejected | The student did not give a link or a picture, so nothing was added; the site has no images and `LICENSES.md` needs no image entry | `src/index.html` has no `<img>`; `LICENSES.md` |
| R-08 | Replace the placeholders `Your Name` and `you@example.com` in `index.html` (agentic review) | accepted | A visitor without JavaScript saw placeholder text | `src/index.html`; check with JavaScript switched off; `docs/tests.csv` T-06 |
| R-09 | Use dark text on the pressed language button in the dark theme (agentic review) | accepted | Contrast was 1.98 : 1; with `#141a24` it is 8.8 : 1; AA needs 4.5 : 1 | `src/style.css` `--on-accent`; `docs/evidence/review_contrast.py` |
| R-10 | Hide the decorative SVG timeline from screen readers (agentic review) | accepted | Its English title was read on Kazakh and Russian pages and it carries no information | `src/index.html` `aria-hidden="true"` |

## How to repeat the checks

- `python docs/evidence/review_contrast.py` prints the three contrast ratios.
- Open `src/index.html` with JavaScript disabled: the heading and the email address are the real ones.
- `python docs/evidence/automated_check_1.py` and `automated_check_2.py` (Python and Playwright) repeat the 13 tests in `docs/tests.csv`.
