---
id: 7
date: 2026-12-05
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: planning
---
## Prompt summary

Student asked which domain extension to choose on InfinityFree; assistant recommended freedev.app and gave the steps.

## Exact prompt

~~~text
Domain Extension Какой выбрать?
~~~

## Complete response

Copied from the chat export. Lines such as `Index`, `Код·HTML`, `ZIP` are the labels of files attached to the answer.

~~~text
Выбирайте freedev.app. Именно его показывает преподаватель в примере: YourStudentID.freedev.app.

По шагам:

    В поле имени напишите свой Student ID (цифры или буквы без пробелов), например 20260123.
    В списке расширений (Domain Extension) выберите freedev.app.
    Нажмите создать. Получится адрес вида 20260123.freedev.app.
    После создания откройте сайт через https://. Если сразу не открывается по HTTPS, подождите немного: сертификат выпускается не мгновенно. Потом проверьте ещё раз.

Если freedev.app в списке нет:

    Возьмите любое другое бесплатное расширение из списка.
    Главное, чтобы оно открывалось по HTTPS. Если сайт не открывается по https://, этот вариант не подходит, выберите другое.

Не покупайте домен, это запрещено заданием.

Этот адрес потом нужно вписать в три места: submission.json (site_url), submission/04_Demo.txt и форму на MS Teams.
~~~

## Output used

The subdomain `24b031024.freedev.app`.

## Problems found

None recorded in the chat.

## Changes made

None in this exchange.

## Verification sources

The lecture slides name `YourStudentID.freedev.app` as an acceptable address; no domain was bought.
