# Requirements baseline

## Target audience

- Teachers and the course instructor who grade the project.
- Classmates, other students and possible employers or mentors who want to learn about the student.
- Readers who speak Kazakh, Russian or English.

## User goals

- Quickly understand who the student is: education, interests, projects, plans.
- Read everything in their own language (kk / ru / en) without getting lost.
- Use the site comfortably on a phone and on a computer.
- Contact the student safely.

## Scope

A static one-page personal website with 8 sections (intro, education, subjects, activities, projects, plans, contact, privacy) and a language switch KK / RU / EN. Full list of requirements: `docs/requirements.csv` (11 FR, 7 NFR, 8 user stories, 9 acceptance criteria).

## Constraints

- Free hosting only: InfinityFree with a free subdomain (no purchases).
- Everything must work over HTTPS.
- Built with an AI coding assistant in a documented workflow.
- Deadline: 6 December 2026, 23:59 (UTC+5).
- Individual work; the student must be able to explain every line.

## Risks

| Risk | Effect | Answer |
|------|--------|--------|
| Translations contain mistakes (especially Kazakh) | Misleading text | Student reviews all three languages; a Kazakh speaker should read the Kazakh text before release |
| Publishing too much personal data | Privacy harm | Only the details listed in `02_content_privacy.md` are published |
| Hosting is unavailable (InfinityFree outages) | Site cannot be graded | Check the site after upload; keep the source in GitHub |
| Little time before the deadline | Missing documents | Small scope: static site, no backend |
| AI text contains invented claims | False information | Student checks every statement against their own facts |

## Exclusions

- No login, no database, no forms, no comments.
- No private photos, phone number, home address, grades or documents.
- No languages other than kk, ru, en.
- No external frameworks or libraries.

## Backlog and iterations

Priorities: high = needed for the grade and the automated checks, medium = important content, low = nice to have.

| Iteration | Items |
|-----------|-------|
| 1 | FR-01 to FR-10, all NFR, US-01 to US-07: language switch, all content sections, responsive layout, privacy |
| 2 | FR-11 and US-08 (remember language); the Projects section was extended with the Unreal Engine game and the Ren'Py translator |

Changes after each teacher checkpoint are written in `docs/08_checkpoints.md`.
