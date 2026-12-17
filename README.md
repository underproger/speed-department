# Speed Department — верстка сайту СТО

Статична верстка (HTML/CSS/JS, без залежностей) для перенесення на WordPress.
Мова: українська (EN — наступний етап, перемикач поки неактивний).

## Сторінки

| Файл | Сторінка |
|---|---|
| `index.html` | Головна |
| `poslugy.html` | Усі послуги |
| `remont-hodovoi.html`, `kondytsionery.html`, `halmivna-systema.html`, `avtoelektryka.html`, `kompyuterna-diahnostyka.html`, `tekhobsluhovuvannya.html`, `dymohenerator.html`, `pichka-vyparnyk.html`, `chip-tyuninh.html`, `kuzovnyi-remont.html` | Шаблон послуги (10 шт.) |
| `tsiny.html` | Прайс + пошук + онлайн-кошторис |
| `pro-nas.html` | Про нас |
| `kontakty.html` | Контакти |
| `polityka-konfidentsiinosti.html`, `404.html` | Службові |

## Структура

```
assets/css/main.css   — усі стилі (префікс sd-)
assets/js/main.js     — інтерактив
assets/js/prices.js   — прайс для кошторису (генерується)
assets/fonts/         — Exo 2 + Manrope, self-hosted woff2
assets/img/           — лого (з PSD), фавікон, OG
_src/                 — генератор сторінок
```

HTML генерується з даних — правки текстів і цін робіть у `_src/data.mjs`, потім:

```
node _src/build.mjs
```

## Фішки

- **«Що з вашим авто?»** (головна) — клієнт обирає симптом і бачить ймовірну причину, роботи та ціни.
- **Онлайн-кошторис** — кнопка «+» біля будь-якої роботи на сайті. Кошторис живе між сторінками (localStorage), відправляється в заявку або у WhatsApp одним кліком.
- **Швидка заявка всюди**: форма в першому екрані, модалка «Записатися», нижня панель на мобільному (дзвінок / Telegram / Viber / заявка).
- Статус «Відчинено / Зачинено» за київським часом.
- Анімації як на референсі akpp-expert.com.ua/o-nas/: поява блоків, sticky-номер етапів, слова цитати проявляються при скролі, картки «темніють» за курсором, бігучий рядок + шестерні, що обертаються від скролу.

## Підключення на WordPress

- **Форми**: задайте `window.SD_FORM_ENDPOINT` — JS шле туди POST з полями `name, phone, service, comment, estimate, page, url`. Сповіщення в Telegram/SMS — на бекенді.
- **Аналітика**: у `dataLayer` пушаться події `generate_lead` (відправка форми), `sd_contact_click` (дзвінок/месенджер), `sd_estimate_add`, `sd_estimate_send`, `sd_symptom`, `sd_modal_open` — готово для GTM → GA4 / Google Ads / Meta.
- **Фото**: блоки з атрибутом `data-photo-slot` — місця під фото СТО (додайте `<img>` всередину й приберіть атрибут).
- Schema.org: AutoRepair (адреса, гео, графік, рейтинг), FAQPage, BreadcrumbList, Service.
