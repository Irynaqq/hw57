# Homework 57.1 — HTTP сервер на чистому Node.js

## Опис
У проєкті реалізовано базовий HTTP сервер з використанням вбудованого модуля `http` у Node.js без сторонніх бібліотек.

Сервер:
- обробляє GET-запити
- обробляє POST-запит на `/submit`
- повертає HTML-сторінки
- виконує базову валідацію та санітизацію даних
- обмежує розмір тіла запиту до 1 МБ

## Запуск
npm install
npm start 
або
node server.js


## Маршрути
GET /

Повертає сторінку Home.

GET /about

Повертає сторінку About.

GET /contact

Повертає сторінку Contact.

POST /submit

Приймає дані у форматі application/x-www-form-urlencoded.

## Обробка помилок
400 Bad Request — некоректні дані форми
404 Not Found — маршрут не існує
413 Payload Too Large — занадто великий запит
500 Internal Server Error — внутрішня помилка сервера
Обмеження
Максимальний розмір POST-запиту: 1 МБ
Використовуються лише вбудовані модулі Node.js: http, url, querystring