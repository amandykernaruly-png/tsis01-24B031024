---
id: 8
date: 2026-12-05
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: planning
---
## Prompt summary

Student pasted the list of remaining actions and asked exactly which data goes into which file; assistant gave a file-by-field list.

## Exact prompt

~~~text
то осталось только вам (по шагам):

    Впишите данные там, где стоит (fill in) или <...>: submission.json, README.md, submission/02_Source.txt, 04_Demo.txt. В app.js замените имя и email.
    Загрузите сайт на InfinityFree. Проверьте три языка на телефоне и компьютере.
    Попросите друга всё проверить. Запишите результат в docs/04_testing.md и tests.csv.
    Создайте репозиторий, залейте файлы, поставьте тег v1.0.

ЧТо надо именно заполнить точнее какими данными
~~~

## Complete response

Copied from the chat export. Lines such as `Index`, `Код·HTML`, `ZIP` are the labels of files attached to the answer.

~~~text
Вот точный список: какой файл, какое поле и что туда писать. В примерах 20260123 это условный Student ID, подставьте свой.

1. src/app.js (первые две строки)

    SITE_NAME: ваше имя, как хотите показать на сайте. Например: "Айдар Серикбаев".
    SITE_EMAIL: почта, которую не страшно публиковать. Лучше отдельный адрес, а не основной.

2. submission.json (оставляйте кавычки)

    student_id: "20260123"
    full_name: полное имя, как в списке группы
    group: ровно одно из "Tue, 13 - 16", "Tue, 16 - 19", "Thu, 14 - 17"
    site_url: "https://20260123.freedev.app" (ваш реальный адрес с InfinityFree)
    repo_url: "https://github.com/ваш-логин/tsis01-20260123"
    vibe_platform: то, чем вы пользовались. Мы делали сайт в чате, поэтому "Claude".
    vibe_project_url: ссылка на проект или общий доступ к чату. Если ссылки нет, оставьте "".
    Остальное не трогайте.

3. README.md
Впишите те же данные: имя, Student ID, группа, адрес сайта, адрес репозитория.

4. submission/02_Source.txt

    Repository: ваш адрес репозитория на GitHub
    Vibe platform project: ссылка из vibe_project_url, или напишите not applicable

5. submission/04_Demo.txt

    URL: адрес сайта по HTTPS
    Commit: сначала поставьте тег (шаг ниже), потом вставьте результат команды git rev-parse v1.0 (40 символов)
    Строки Test credentials и Known limitations оставьте как есть.

6. Тег и SHA (в папке репозитория)

    git add . и git commit -m "Final release"
    git push
    git tag v1.0 и git push origin v1.0
    git rev-parse v1.0. Скопируйте результат в 04_Demo.txt и в форму.

Важно: 04_Demo.txt с SHA нужно залить после тега. Так как SHA меняется при каждом коммите, поставьте SHA в файл, закоммитьте, потом снова создайте тег на этот коммит: git tag -f v1.0 и git push -f origin v1.0. В форму вписывайте SHA именно этого последнего тега.

7. docs/04_testing.md и docs/tests.csv
После проверки с другом добавьте строки с настоящими данными: что открывали (телефон или компьютер), даты, результат PASS или FAIL, что исправили.

Если что-то непонятно, пришлите, какой файл открыли, и я скажу, что писать.
~~~

## Output used

The field list for `app.js`, `submission.json`, `README.md`, `submission/02_Source.txt`, `04_Demo.txt` and the tag and SHA procedure.

## Problems found

The advice to re-create the tag with `git tag -f` / `git push -f` after adding the SHA changes the commit that the tag points to, so the SHA in the form must be taken from the final tag. The student must take the SHA only after the last push.

## Changes made

Not recorded in the chat.

## Verification sources

Submission Guide: the form needs the 40-character SHA of `v1.0`; only that commit is graded.
