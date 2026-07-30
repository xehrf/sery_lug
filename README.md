# Серый Луг

Сайт базы отдыха «Серый Луг». Next.js (App Router) + TypeScript + Tailwind CSS 4.
Пока одноязычный (русский), контент вынесен в `src/content/site.ts`, чтобы
позже было проще добавить другие языки.

## Разработка

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # прод-сборка
npm run lint    # eslint
```

## Структура

- `src/content/site.ts` — весь текстовый контент сайта в одном месте.
- `src/components/` — секции страницы (Hero, About, Gallery, Pricing, MapSection, Contact, Header, Footer) и мелкие переиспользуемые части (`Reveal`, `icons`).
- `src/app/page.tsx` — сборка секций на главной странице.

## Что нужно доделать перед запуском (помечено `TODO` в `site.ts`)

- **Фото** — в `gallery.items` сейчас иконки-заглушки вместо реальных снимков.
- **Цены и варианты размещения** — в `stay.options` стоит «Цена уточняется».
- **Контакты** — телефон/WhatsApp/Telegram/e-mail в `contact` пока заглушки.

Карта встроена по координатам `50.356906, 83.896981` (см. `site.coords`) через
OpenStreetMap embed, плюс ссылки на Яндекс.Карты и Google Maps.

## Деплой

Проект — обычное Next.js-приложение, деплоится на [Vercel](https://vercel.com/new)
без дополнительной настройки.
# sery_lug
