# AI Wearables

A landing page about wearable AI devices — smart glasses, smart rings,
smart watches, AI earbuds and screenless wearable assistants. Built as a
portfolio / concept site: dark cinematic theme, clean responsive layout,
calm animations.

- **Author:** Derid Daniil
- **Repository:** https://github.com/DeridDaniil/ai-wearables-landing
- **Live demo:** https://ai-wearables-landing.vercel.app/
- **Version:** 1.0.0
- **Contact:** contact@aiwearables.dev
---

## English

### What this is

A single-page marketing site for a fictional "AI Wearables" brand. The
goal was to put together a polished, modern landing — something that
could realistically sit in front of a real product launch — without any
backend, accounts, payments, or form submissions behind it. Every
section is purely presentational.

- Concept / portfolio landing page.
- No backend, no authentication, no database.
- No payment flows, no real user accounts, no data collection forms.
- The focus is visual storytelling, responsive layout, motion polish
  and product presentation.

### Features

- Fullscreen hero with a background video and a graceful fallback
  when the video can't play.
- Responsive header with a route-aware mobile menu (works from the
  landing page and from the legal pages).
- **Device Ecosystem** section with five product cards and a featured
  preview that crossfades between WebP product photos.
- **Personal Intelligence Layer** — a small dashboard-style section
  with five cards, each with its own quiet, content-aware animation
  (orbiting readiness arc, secure scan, latency curve, body-signals
  waveform, connected-devices timeline).
- **Everyday Scenarios** section with selectable scenarios and a
  sticky detail card on desktop.
- Privacy Policy (`/privacy`) and Terms of Use (`/terms`) pages.
- Tablet and mobile layouts are first-class, including very small
  viewports (≤ 400 px).
- `prefers-reduced-motion` is respected throughout — every continuous
  animation has a static resting state.
- SPA routing config for both Vercel and Netlify is included, so deep
  links like `/privacy` work in production.

### Tech stack

- **React 18** + **TypeScript**
- **Vite** as the build tool
- **Tailwind CSS** for styling
- **Framer Motion** for animation
- **lucide-react** for icons
- **react-router-dom** for the three routes

### Project structure

```
src/
  app/              App shell + ScrollManager (hash-aware scroll)
  components/
    layout/         Header, Footer, LegalLayout
    sections/       Hero, Intro, DeviceEcosystem,
                    HowItWorks, PersonalIntelligenceLayer,
                    EverydayScenarios, Benefits, RisksEthics,
                    FutureInterface
    ui/             Shared bits (SectionTitle, ScrollReveal,
                    DeviceImage, …)
  data/             Static content (devices, scenarios, navigation,
                    benefits)
  hooks/            usePageTitle, useScrollProgress,
                    usePrefersReducedMotion
  pages/            LandingPage, PrivacyPolicy, TermsOfUse
  styles/           Tailwind entry + a few globals
public/
  images/devices/   Five WebP product photos (1:1)
  videos/           hero-bg.mp4 (optional — the hero falls back if
                    it's missing)
  favicon.svg
  _redirects        Netlify SPA fallback
vercel.json         Vercel SPA rewrite
```

### Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the built dist/ locally
```

### Deployment

Both Vercel and Netlify are supported out of the box:

- **Vercel** — `vercel.json` at the repo root rewrites every path to
  `/index.html`, so `/privacy` and `/terms` resolve correctly when
  someone opens them directly.
- **Netlify** — `public/_redirects` does the same thing
  (`/*  /index.html  200`); Vite copies it into `dist/` during build.

Build command: `npm run build`. Publish directory: `dist/`.

### Legal pages

`/privacy` and `/terms` are rendered from `src/pages/PrivacyPolicy.tsx`
and `src/pages/TermsOfUse.tsx`. They're written as general-purpose
boilerplate for a concept site. **Before any commercial use, please
have them reviewed by a qualified legal professional** — the wording
needs to match the actual data flows, jurisdiction and product.

### Notes

- The five device previews are WebP images (~30–50 KB each). The
  picker swaps them with a soft crossfade — no canvas, no heavy
  runtime.
- There are no real forms, no analytics, no third-party trackers and
  no outgoing user data. If you ever add any of those, please update
  the Privacy Policy first.
- The footer copyright reads "© 2026 AI Wearables Landing".

### License

MIT — see [LICENSE](./LICENSE).

---

## Русский

### О чём это

Концептуальный лендинг про wearable AI-устройства: умные очки, кольца,
часы, AI-наушники и персональные носимые ассистенты. Сделан как
портфолио-проект — аккуратная подача, тёмная кинематографичная стилистика,
адаптив и спокойные анимации. Без backend и без бизнес-логики.

- Концепт / портфолио, не реальный продукт.
- Никакого backend, авторизации или базы данных.
- Никаких платежей, аккаунтов или сбора пользовательских данных.
- Акцент на визуале, адаптиве, моушене и презентации устройств.

### Что внутри

- Полноэкранный hero с фоновым видео и аккуратным фоллбэком, если
  видео не загрузилось.
- Responsive-хедер с мобильным меню, которое корректно работает и с
  главной, и со страниц Privacy / Terms.
- **Device Ecosystem** — пять карточек устройств и большой превью-блок
  с плавной сменой WebP-фотографий.
- **Personal Intelligence Layer** — мини-дэшборд из пяти карточек,
  у каждой свой смысловой постоянный лайв-эффект (готовность,
  privacy-скан, график задержки, waveform, связанные устройства).
- **Everyday Scenarios** — выбираемые сценарии и sticky-карточка на
  десктопе.
- Страницы `/privacy` и `/terms`.
- Десктоп, планшет, mobile (и узкие экраны ≤ 400 px) проработаны
  отдельно — без горизонтального скролла.
- `prefers-reduced-motion` уважается во всех секциях — все loop'ы
  гасятся, остаётся статичный финальный кадр.
- В сборку включены SPA-конфиги для Vercel и Netlify, чтобы прямые
  ссылки `/privacy` и `/terms` работали на проде.

### Стек

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **lucide-react**
- **react-router-dom**

### Запуск

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # типы + продакшен-сборка в dist/
npm run preview   # локально открыть собранный dist/
```

### Деплой

Поддержаны и Vercel, и Netlify:

- **Vercel** — файл `vercel.json` в корне делает rewrite всех путей
  на `/index.html`, чтобы прямые переходы на `/privacy` или `/terms`
  не падали в 404.
- **Netlify** — то же самое делает `public/_redirects`
  (`/*  /index.html  200`); Vite копирует его в `dist/` при сборке.

Build command: `npm run build`. Publish directory: `dist/`.

### Юридические страницы

`/privacy` и `/terms` — это аккуратные шаблонные тексты для
концепт-проекта. **Перед коммерческим использованием их обязательно
должен посмотреть юрист**: формулировки должны соответствовать
реальной модели данных, юрисдикции и продукту.

### Заметки

- Превью устройств — WebP-картинки 1:1, примерно 30–50 KB каждая.
  Переключение между ними — мягкий кроссфейд, без canvas и тяжёлого
  рантайма.
- В проекте нет форм, аналитики и сторонних трекеров; никакие данные
  пользователя никуда не отправляются. Если что-то из этого появится,
  Privacy Policy нужно будет обновить в первую очередь.
- В футере указано «© 2026 AI Wearables Landing».

### Лицензия

MIT — см. [LICENSE](./LICENSE).
