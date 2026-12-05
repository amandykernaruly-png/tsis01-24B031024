---
id: 10
date: 2026-12-05
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: debugging
---
## Prompt summary

`git add .` failed with 'not a git repository'; assistant explained how to clone the repository and put the files into it.

## Exact prompt

~~~text
PS C:\Users\Asus\Desktop\githowто\TSIS> git add .
fatal: not a git repository (or any of the parent directories): .git
https://github.com/amandykernaruly-png/tsis01-24B030124
~~~

## Complete response

Copied from the chat export. Lines such as `Index`, `Код·HTML`, `ZIP` are the labels of files attached to the answer.

~~~text
Ошибка понятна: папка TSIS ещё не связана с GitHub. Вам не нужно ничего «инициализировать», нужно скачать (клонировать) ваш репозиторий и положить файлы в него.

Я уже вписал в файлы ваш Student ID 24B030124 и адрес репозитория (submission.json, README.md, 02_Source.txt). Скачайте новый архив tsis01-ready-files.zip.

Шаги в PowerShell:

    Перейдите в вашу папку и склонируйте репозиторий:

    cd C:\Users\Asus\Desktop\githowто
    git clone https://github.com/amandykernaruly-png/tsis01-24B030124.git

    Появится папка tsis01-24B030124. Если GitHub попросит войти, войдите в аккаунт.
    Распакуйте архив tsis01-ready-files.zip внутрь папки tsis01-24B030124. Если спросит про замену файлов, выберите «Заменить».
    Зайдите в папку и отправьте файлы:

    cd tsis01-24B030124
    git add .
    git commit -m "Add personal website and documents"
    git push

    Если git commit просит указать, кто вы, выполните один раз (подставьте свои данные), потом повторите git commit:

    git config --global user.name "Ваше Имя"
    git config --global user.email "ваша@почта"

    Откройте адрес репозитория в браузере. Там должны появиться папки src, docs и файлы README.md и другие.

Тег v1.0 ставьте в самом конце, когда всё заполнено (имя, email, адрес сайта, группа, 04_Demo.txt):

git tag v1.0
git push origin v1.0
git rev-parse v1.0

Последняя команда покажет 40 символов. Это и есть SHA для формы.

Что ещё осталось вписать вам: full_name, group, site_url, vibe_platform в submission.json, а также имя и email в src/app.js.
Tsis01 ready files
~~~

## Output used

The clone, copy, `git add`, `git commit`, `git push` sequence.

## Problems found

The folder was not a git repository. The Student ID `24B030124` that the assistant wrote into the files came from the repository address the student pasted; it was wrong (found in exchange 13).

## Changes made

The student cloned the repository and copied the files into it.

## Verification sources

The next command output (exchange 11) shows the push result.
