---
id: 12
date: 2026-12-05
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: review
---
## Prompt summary

Student sent the archive `src.zip`; assistant checked it against the requirements and found that `submission.json` was empty.

## Exact prompt

~~~text
src.zip
~~~

## Complete response

Copied from the chat export. Lines such as `Index`, `Код·HTML`, `ZIP` are the labels of files attached to the answer.

~~~text
Вот что я сделал

Я проверил ваш архив. Имя на трёх языках и email в app.js вписаны правильно, сайт с ними работает без ошибок. Хорошо.

Но в вашем архиве submission.json пустой (нет ID, имени, группы, репозитория). Я заполнил его и поправил README.md:

    student_id: 24B030124
    full_name: Yernaruly Amandyk
    group: Tue, 16 - 19 (именно так, с пробелами. В README.md у вас было Tue,16-19, я исправил, чтобы совпадало с формой.)
    repo_url: ваш GitHub
    В README ссылка на репозиторий выглядела как [***], теперь обычный адрес.

Ваш gmail теперь виден всем на сайте. Это ваш выбор, но помните, что письма от незнакомых людей будут приходить именно туда.

Что сделать по шагам:

    Скачайте submission.json и README.md и замените ими файлы в папке tsis01-24B030124. Ваш app.js менять не нужно, он уже правильный.
    Загрузите сайт на InfinityFree (папка src, файлы в htdocs) и откройте адрес по HTTPS.
    Когда будет адрес, впишите его в submission.json (site_url), в README.md (Website) и в submission/04_Demo.txt (URL).
    В submission.json впишите ещё vibe_platform. Если сайт делали в этом чате, пишите Claude.
    Отправьте на GitHub:

    git add .
    git commit -m "Fill in student data"
    git push

Как дела с InfinityFree: аккаунт уже есть? Если на каком-то шаге застряли, напишите, что видите на экране.
Submission
Код·JSON
README
Документ·MD
Tsis01 ready files
ZIP
~~~

## Output used

Corrected `submission.json` (id, name, group, repository) and `README.md` (group written exactly as the form needs).

## Problems found

`submission.json` was empty; in `README.md` the group was `Tue,16-19` instead of `Tue, 16 - 19` and the repository link was a placeholder. The assistant also pointed out that the email is public on the site.

## Changes made

The files were corrected and the student pushed them.

## Verification sources

Submission Guide: the `group` value must be exactly one of the three listed forms.
