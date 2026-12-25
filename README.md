# Вычислитель отличий (JS)

[![hexlet-check](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46/actions)
[![Node CI](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46/actions/workflows/nodejs.yml/badge.svg)](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46/actions/workflows/nodejs.yml)

Вычислитель отличий (`gendiff`) — консольная утилита для сравнения двух файлов конфигурации в форматах JSON и YAML. Она показывает изменения во вложенных структурах данных в форматах `stylish` (по умолчанию), `plain` или `json`.

Учебный проект Хекслета: https://ru.hexlet.io/programs/fullstack-javascript
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Установка

Для установки и тестирования нужны Node.js (22.12+ в ветке 22, 24.x или 26+), npm и Make.

```bash
git clone https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-46.git
cd fullstack-javascript-project-46
make install
npm link
```

## Использование

```bash
gendiff --help
gendiff __fixtures__/file1.json __fixtures__/file2.json
gendiff --format plain __fixtures__/file1.json __fixtures__/file2.json
gendiff --format json __fixtures__/file1.yml __fixtures__/file2.yaml
```

## Демонстрации

- [Сравнение плоских JSON-файлов](https://asciinema.org/a/PiAiGIFKHKOvQXfS)
- [Сравнение плоских YAML-файлов](https://asciinema.org/a/6D7WDEZVbuk14s0G)
- [Сравнение вложенных структур в формате stylish](https://asciinema.org/a/JesoCGZA2vWiD9We)
- [Вывод в формате plain](https://asciinema.org/a/ixXAcu6LMoZdHFwt)
- [Вывод в формате JSON](https://asciinema.org/a/EGyf18GxPeysbSvU)

## Проверка кода

```bash
make lint
make test
make test-coverage
```

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Node CI запускает тесты и линтер при каждом коммите в `main`. Автотесты Хекслета запускаются после отправки проекта на проверку. За них отвечает файл `.github/workflows/hexlet-check.yml`.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
