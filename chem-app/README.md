# Реагируй! — химически возможно

Образовательный веб-проект по химии для школьников (10 класс). Маскот — Пробирчикус. Три модуля: pH и индикаторы, химические реакции, таблица Менделеева. PWA, работает офлайн.

## Стек

React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + React Router + vite-plugin-pwa.

## Разработка

```bash
npm install
npm run dev
```

## Google Sheets (база реакций)

Модуль реакций может тянуть данные из Google Sheets, а при отсутствии настройки или ошибке сети — использует локальный офлайн-датасет `src/data/reactions.sample.json`.

Скопируйте `.env.example` в `.env` и заполните реальными значениями:

```
VITE_GOOGLE_SHEETS_ID=...
VITE_GOOGLE_SHEETS_API_KEY=...
```

`.env` не должен попадать в git.

## Сборка

```bash
npm run build
```

## Структура

```
src/
  components/
    Layout/           — шапка, навигация, главная страница
    PhModule/          — pH и индикаторы
    ReactionsModule/   — химические реакции
    PeriodicTable/     — таблица Менделеева
  data/                — локальные датасеты (элементы, вещества, индикаторы, реакции)
  hooks/               — useGoogleSheets, useReactions
  types/               — общие TypeScript-типы
```

## Планы

- VK Mini App — как дополнительная платформа (архитектура уже это учитывает).
- Замена CSS-заглушек анимаций эффектов реакций на видео (поле `videoUrl` в датасете реакций).
- Миграция базы реакций с Google Sheets на полноценную БД.
