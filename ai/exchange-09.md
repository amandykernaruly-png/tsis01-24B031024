---
id: 9
date: 2026-12-05
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: refactoring
---
## Prompt summary

Student noticed that the name must also change with the language; assistant replaced the single name by a per-language dictionary.

## Exact prompt

~~~text
Тут же должно быть на 3 языках и имя нет?
~~~

## Complete response

Copied from the chat export. Lines such as `Index`, `Код·HTML`, `ZIP` are the labels of files attached to the answer.

~~~text
Да, вы правы. Раньше имя было одно для всех языков. Я исправил: теперь имя меняется вместе с языком.

Что сделать в src/app.js (самое начало файла):
Там три строки, замените Your Name в каждой:

    kk: имя кириллицей по-казахски. Например: "Айдар Серікбаев"
    ru: имя кириллицей по-русски. Например: "Айдар Серикбаев"
    en: имя латиницей. Например: "Aidar Serikbayev"

Пишите имя так, как оно записано в вашем удостоверении или в списке группы. Тогда на английском оно будет таким же, как в submission.json.

Email остаётся один для всех языков. Его переводить не нужно.

Что ещё сделать:

    Скачайте новый app.js (или весь архив) и замените старый файл в src/ и в htdocs.
    Откройте сайт и нажмите KK, RU, EN. Имя должно меняться.

Я перепроверил сайт после правки: ошибок нет, переключение и запоминание языка работают, на телефоне нет горизонтальной прокрутки.
App
Код·JS
Tsis01 ready files
~~~

## Output used

`SITE_NAME` (kk, ru, en) in `src/app.js`; `setLang()` writes the name for the chosen language.

## Problems found

None recorded in the chat.

## Changes made

The single name constant was replaced by the three-language dictionary.

## Verification sources

The assistant re-ran the site after the change; the student's archive was checked in exchange 12. `docs/tests.csv` T-01 to T-03.
