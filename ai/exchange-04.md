---
id: 4
date: 2026-12-05
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: testing
---
## Prompt summary

Student chose requirements.csv, tests.csv and submission.json and said 'Делай'; assistant wrote them and ran the site in Chromium.

## Exact prompt

~~~text
requirements.csv, tests.csv и submission.json
Делай
~~~

## Complete response

Copied from the chat export. Lines such as `Index`, `Код·HTML`, `ZIP` are the labels of files attached to the answer.

~~~text
Готово, все три файла сделаны. Я проверил их скриптом: требований достаточно (11 FR, 7 NFR, 8 US, 9 AC), каждый AC есть в тестах, JSON валидный.

Тесты настоящие. Я сам прогнал сайт в браузере (Chromium) и записал реальные результаты. Всего 13 тестов, все PASS. В папке docs/evidence/ лежат два скриншота и два скрипта, которыми я проверял.

Что нужно сделать вам (по шагам):

    Откройте submission.json и впишите: student_id, full_name, group, site_url, repo_url, vibe_platform. Группа должна быть ровно одна из: Tue, 13 - 16, Tue, 16 - 19, Thu, 14 - 17.
    В app.js замените Your Name и you@example.com на настоящие. Иначе тест T-06 в tests.csv не соответствует правде.
    Положите файлы в репозиторий по тем же путям: docs/requirements.csv, docs/tests.csv, docs/evidence/*, submission.json в корне.

Чего я не мог сделать за вас, и без этого работа неполная:

    Тест с другим человеком: попросите друга открыть сайт на телефоне, потом добавьте строку в tests.csv (результат и дату вписываете реальные).
    Тест уже на InfinityFree по HTTPS: после загрузки проверьте три языка на телефоне и компьютере и добавьте строки.
    Если какой-то тест провалится, пишите FAIL и что исправили. Так честнее и это даже плюс.

Дальше могу заполнить README.md, AGENTS.md и LICENSES.md. Это быстро, и без них минус.
Requirements
Таблица·CSV
Tests
Таблица·CSV
Submission
Код·JSON
Desktop kk
Изображение·PNG
Mobile en
Изображение·PNG
Automated check 1
Код·PY
Automated check 2
Код·PY
~~~

## Output used

`docs/requirements.csv`, `docs/tests.csv`, `submission.json` (partly filled), two screenshots and two check scripts in `docs/evidence/`.

## Problems found

Test T-06 was recorded with the placeholder email, and the assistant warned that the placeholder must be replaced. `submission.json` still had empty personal fields.

## Changes made

The email was replaced in `app.js` and T-06 was re-run on 2026-12-05 (PASS with the real address). `submission.json` was filled in exchanges 12 and 13.

## Verification sources

The checks are scripts in `docs/evidence/automated_check_1.py` and `automated_check_2.py`; they can be re-run (see `README.md`).
