# Вычислитель отличий (JS)

[![hexlet-check](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46/actions)
[![Node CI](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46/actions/workflows/nodejs.yml/badge.svg)](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46/actions/workflows/nodejs.yml)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/fullstack-javascript
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Установка

Для установки и тестирования нужны Node.js, npm и Make.

```bash
git clone https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46.git
cd fullstack-javascript-project-46
make install
npm link
```

## Использование

```bash
gendiff __fixtures__/file1.json __fixtures__/file2.json
gendiff --format plain __fixtures__/file1.json __fixtures__/file2.json
```

- [Сравнение плоских JSON-файлов](https://asciinema.org/a/cO9OgLV7Cs0mmuRD)
- [Сравнение плоских YAML-файлов](https://asciinema.org/a/CvQiS5BluPUCXKzB)
- [Сравнение вложенных структур в формате stylish](https://asciinema.org/a/t66RoHHnNqz5K33f)
- [Вывод в формате plain](https://asciinema.org/a/32KVU7RPMUV15ede)

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
