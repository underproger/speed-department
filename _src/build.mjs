// Генератор статичної верстки Speed Department.
// Запуск: node _src/build.mjs  → HTML-сторінки в корені репозиторію.
import { writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, nav, prices, priceGroup, priceItem, services, service, symptoms, steps, rules, faqHome } from './data.mjs';
import { icons as I, gearPath } from './icons.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const VER = '1.1.0';
const YEAR = 2026;

/* ---------------- утиліти ---------------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nb = s => String(s).replace(/\d{5,}/g, d => d.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'));
const priceText = p => (/^[\d\sвід/–\-]+$/.test(p) ? `${nb(p)}\u00a0грн` : nb(p));
const fromText = v => (v == null ? 'за запитом' : `від ${nb(v)}\u00a0грн`);
// Фото: assets/img/photo/<name>.webp (+ .jpg). Якщо файлу немає — лишається заглушка з data-photo-slot.
const hasPhoto = name => existsSync(join(ROOT, `assets/img/photo/${name}.webp`));
const photo = (name, alt, cls = '', sizes = '(max-width: 767px) 100vw, 50vw') => `<picture class="${cls}"><source srcset="assets/img/photo/${name}-800.webp 800w, assets/img/photo/${name}.webp 1600w" sizes="${sizes}" type="image/webp"><img src="assets/img/photo/${name}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async"></picture>`;
const R = (i = 0) => ` data-reveal${i ? ` style="--d:${i}"` : ''}`;

/* ---------------- спільні шматки ---------------- */
const logo = (light = false) => `<a class="sd-logo" href="index.html" aria-label="Speed Department — на головну">
  <picture><source srcset="assets/img/logo-h${light ? '-light' : ''}.webp" type="image/webp"><img src="assets/img/logo-h${light ? '-light' : ''}.png" width="360" height="43" alt="Speed Department — станція технічного обслуговування"></picture>
</a>`;

const messengers = (cls = '') => `<div class="sd-msg ${cls}">
  <a class="sd-msg__i sd-msg__i--tg" href="${site.telegram}" target="_blank" rel="noopener" aria-label="Написати в Telegram">${I.telegram}</a>
  <a class="sd-msg__i sd-msg__i--vb" href="${site.viber}" aria-label="Написати у Viber">${I.viber}</a>
  <a class="sd-msg__i sd-msg__i--wa" href="${site.whatsapp}" target="_blank" rel="noopener" aria-label="Написати у WhatsApp">${I.whatsapp}</a>
</div>`;

const btn = (label, { href = '#zapys', cls = 'yellow', icon = 'arrow', attrs = '' } = {}) =>
  `<a class="sd-btn sd-btn--${cls}" href="${href}"${attrs}><span>${label}</span>${icon ? I[icon] : ''}</a>`;
const btnModal = (label, cls = 'yellow', extra = '') => btn(label, { cls, attrs: ` data-modal${extra}` });

const header = active => `
<header class="sd-header" id="sdHeader">
  <div class="sd-topbar">
    <div class="wrap sd-topbar__in">
      <a href="${site.mapUrl}" target="_blank" rel="noopener">${I.pin}<span>${site.address}</span></a>
      <span>${I.clock}<span>${site.hoursText}</span><b class="sd-status" data-open-status></b></span>
      <a href="mailto:${site.email}">${I.mail}<span>${site.email}</span></a>
    </div>
  </div>
  <div class="wrap sd-header__bar">
    ${logo()}
    <nav class="sd-nav" aria-label="Головне меню">
      <ul>
        ${nav.map(n => `<li class="sd-nav__item${n.mega ? ' sd-nav__item--mega' : ''}${active === n.href ? ' is-active' : ''}"><a class="sd-nav__link" href="${n.href}">${n.label}${n.mega ? I.chevron : ''}</a></li>`).join('')}
      </ul>
    </nav>
    <div class="sd-header__actions">
      <a class="sd-phone" href="tel:${site.phone}">${I.phone}<span>${site.phoneView}</span></a>
      ${messengers('sd-msg--header')}
      <div class="sd-lang"><a class="is-active" href="index.html" hreflang="uk" lang="uk">UA</a><a class="is-soon" href="#" lang="en" aria-disabled="true" title="English version — coming soon">EN</a></div>
      ${btnModal('Записатися', 'yellow sd-btn--sm')}
      <button class="sd-burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="sdMnav"><i></i><i></i><i></i></button>
    </div>
  </div>
  <div class="sd-mega" id="sdMega">
    <div class="wrap sd-mega__in">
      <ul class="sd-mega__grid">
        ${services.map(s => `<li><a class="sd-mega__link" href="${s.slug}.html"><span class="sd-mega__ico">${I[s.icon]}</span><span><b>${s.menu}</b><small>${fromText(s.from)}</small></span></a></li>`).join('')}
      </ul>
      <aside class="sd-mega__promo">
        <span class="sd-mega__promo-tag">${I.gift} Для нових клієнтів</span>
        <b>Комп\u2019ютерна діагностика — 0&nbsp;грн</b>
        <p>Перше звернення — безкоштовно. Читаємо й пояснюємо помилки всіх блоків.</p>
        ${btnModal('Записатися', 'dark sd-btn--sm', ' data-service="Комп\u2019ютерна діагностика"')}
      </aside>
    </div>
  </div>
</header>
<div class="sd-mnav" id="sdMnav" data-lenis-prevent aria-hidden="true">
  <div class="sd-mnav__head">${logo()}<button class="sd-mnav__close" type="button" aria-label="Закрити меню">${I.close}</button></div>
  <div class="sd-mnav__body">
    <ul class="sd-mnav__list">
      <li class="sd-mnav__item"><button class="sd-mnav__toggle" type="button" aria-expanded="false">Послуги ${I.chevron}</button>
        <ul class="sd-mnav__sub"><li><a href="poslugy.html">Усі послуги</a></li>${services.map(s => `<li><a href="${s.slug}.html">${s.menu}</a></li>`).join('')}</ul></li>
      ${nav.filter(n => !n.mega).map(n => `<li class="sd-mnav__item"><a href="${n.href}">${n.label}</a></li>`).join('')}
    </ul>
    <div class="sd-mnav__foot">
      <a class="sd-phone sd-phone--big" href="tel:${site.phone}">${I.phone}<span>${site.phoneView}</span></a>
      <p>${site.hoursText} · ${site.hoursOff}<br>${site.address}</p>
      ${messengers()}
      ${btnModal('Записатися на ремонт')}
      <div class="sd-lang sd-lang--m"><a class="is-active" href="index.html">UA</a><a class="is-soon" href="#" aria-disabled="true">EN</a></div>
    </div>
  </div>
</div>`;

const footer = () => `
<footer class="sd-footer">
  <div class="wrap">
    <div class="sd-footer__top">
      <div class="sd-footer__brand">
        ${logo(true)}
        <p>Станція технічного обслуговування в Києві. Ходова, кондиціонери, гальма, автоелектрика, діагностика та чіп-тюнінг.</p>
        ${messengers('sd-msg--dark')}
      </div>
      <div class="sd-footer__col">
        <b>Послуги</b>
        <ul>${services.map(s => `<li><a href="${s.slug}.html">${s.menu}</a></li>`).join('')}</ul>
      </div>
      <div class="sd-footer__col">
        <b>Клієнтам</b>
        <ul><li><a href="tsiny.html">Ціни та кошторис</a></li><li><a href="pro-nas.html">Про нас</a></li><li><a href="kontakty.html">Контакти</a></li><li><a href="polityka-konfidentsiinosti.html">Політика конфіденційності</a></li></ul>
      </div>
      <div class="sd-footer__col sd-footer__contacts">
        <b>Контакти</b>
        <a class="sd-footer__phone" href="tel:${site.phone}">${site.phoneFull}</a>
        <a href="mailto:${site.email}">${site.email}</a>
        <a href="${site.mapUrl}" target="_blank" rel="noopener">${site.address}</a>
        <span>${site.hoursText}<br>${site.hoursOff}</span>
      </div>
    </div>
    <div class="sd-footer__bottom">
      <span>© ${YEAR} Speed Department. Усі права захищені.</span>
      <span>Ціни на сайті є орієнтовними й не є публічною офертою.</span>
      <a href="https://impulse-design.com.ua/" target="_blank" rel="noopener">Розробка сайту — Impulse Design</a>
    </div>
  </div>
</footer>
<nav class="sd-mbar" aria-label="Швидкий зв\u2019язок">
  <a href="tel:${site.phone}">${I.phone}<span>Дзвінок</span></a>
  <a href="${site.telegram}" target="_blank" rel="noopener">${I.telegram}<span>Telegram</span></a>
  <a href="${site.viber}">${I.viber}<span>Viber</span></a>
  <a class="is-cta" href="#zapys" data-modal>${I.arrow}<span>Записатися</span></a>
</nav>
<button class="sd-estbtn" type="button" data-est-open hidden aria-controls="sdEst">${I.list}<span class="sd-estbtn__t">Кошторис</span><b data-est-count>0</b><span class="sd-estbtn__sum" data-est-total></span></button>
<aside class="sd-drawer" id="sdEst" data-lenis-prevent aria-hidden="true" aria-label="Ваш кошторис">
  <div class="sd-drawer__bg" data-est-close></div>
  <div class="sd-drawer__panel">
    <div class="sd-drawer__head"><b>Ваш кошторис</b><button type="button" class="sd-drawer__x" data-est-close aria-label="Закрити">${I.close}</button></div>
    ${estimateBox()}
  </div>
</aside>
<div class="sd-modal" id="sdModal" data-lenis-prevent hidden aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="sdModalTitle">
  <div class="sd-modal__bg" data-modal-close></div>
  <div class="sd-modal__box">
    <button class="sd-modal__x" type="button" data-modal-close aria-label="Закрити">${I.close}</button>
    <p class="sd-eyebrow">Запис на СТО</p>
    <h2 class="sd-modal__title" id="sdModalTitle">Залиште заявку — <span>передзвонимо</span></h2>
    <p class="sd-modal__text">Уточнимо, що з авто, і підберемо зручний час. ${site.hoursText}.</p>
    ${form({ id: 'modal', estimate: true })}
  </div>
</div>
<button class="sd-totop" type="button" aria-label="Нагору">${I.arrowUp}</button>`;

function estimateBox() {
  return `<div class="sd-est" data-est>
    <div class="sd-est__empty" data-est-empty>
      ${I.list}
      <p>Кошторис порожній. Натисніть <b>+</b> біля потрібних робіт — і побачите орієнтовну суму.</p>
    </div>
    <ul class="sd-est__list" data-est-list></ul>
    <div class="sd-est__foot" data-est-foot hidden>
      <div class="sd-est__total"><span>Орієнтовно за роботи</span><b data-est-total></b></div>
      <p class="sd-est__note">Без урахування запчастин. Точну вартість назвемо після діагностики.</p>
      <div class="sd-est__actions">
        <a class="sd-btn sd-btn--yellow" href="#zapys" data-modal data-modal-est><span>Записатися з кошторисом</span>${I.arrow}</a>
        <a class="sd-btn sd-btn--ghost" href="${site.whatsapp}" target="_blank" rel="noopener" data-est-wa>${I.whatsapp}<span>Надіслати у WhatsApp</span></a>
        <button class="sd-est__clear" type="button" data-est-clear>Очистити</button>
      </div>
    </div>
  </div>`;
}

function form({ id, estimate = false, dark = false, compact = false } = {}) {
  const opts = services.map(s => `<option>${s.menu}</option>`).join('');
  return `<form class="sd-form${dark ? ' sd-form--dark' : ''}${compact ? ' sd-form--compact' : ''}" data-form novalidate>
    ${compact ? '' : `<label class="sd-field"><span>Ваше ім\u2019я</span><input type="text" name="name" autocomplete="name" placeholder="Як до вас звертатися"></label>`}
    <label class="sd-field"><span>Телефон *</span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="+38 (0__) ___-__-__" required data-phone></label>
    ${compact ? '' : `<label class="sd-field sd-field--wide"><span>Що потрібно зробити</span><select name="service"><option value="">Оберіть послугу або залиште порожнім</option>${opts}<option>Інше / не знаю — потрібна діагностика</option></select></label>
    <label class="sd-field sd-field--wide"><span>Коментар</span><textarea name="comment" rows="2" placeholder="Марка, модель, що турбує"></textarea></label>`}
    ${estimate ? '<input type="hidden" name="estimate" data-form-est><div class="sd-form__est" data-form-est-view hidden></div>' : ''}
    <button class="sd-btn sd-btn--yellow sd-form__submit" type="submit"><span>${compact ? 'Передзвоніть мені' : 'Надіслати заявку'}</span>${I.arrow}</button>
    <p class="sd-form__legal">Натискаючи кнопку, ви погоджуєтеся з <a href="polityka-konfidentsiinosti.html">політикою конфіденційності</a>.</p>
    <div class="sd-form__ok" role="status" hidden>${I.check}<b>Дякуємо! Заявку отримано.</b><span>Передзвонимо найближчим часом у робочі години (${site.hoursText}).</span></div>
    <input type="text" name="website" class="sd-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <input type="hidden" name="page" value="${id}">
  </form>`;
}

const crumbs = list => `<nav class="sd-crumbs" aria-label="Хлібні крихти"><ol>${list.map(([t, h], i) => `<li>${h && i < list.length - 1 ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`}</li>`).join('')}</ol></nav>`;

const eyebrow = (t, dark) => `<p class="sd-eyebrow${dark ? ' sd-eyebrow--dark' : ''}">${t}</p>`;

const gearSvg = (cls, teeth = 14) => `<svg class="${cls}" viewBox="0 0 400 400" aria-hidden="true"><path d="${gearPath(200, 200, 196, 168, teeth)}" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="200" cy="200" r="48" fill="none" stroke="currentColor" stroke-width="1.2"/>${Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return `<line x1="${(200 + 52 * Math.cos(a)).toFixed(1)}" y1="${(200 + 52 * Math.sin(a)).toFixed(1)}" x2="${(200 + 114 * Math.cos(a)).toFixed(1)}" y2="${(200 + 114 * Math.sin(a)).toFixed(1)}" stroke="currentColor" stroke-width="1.2"/>`; }).join('')}</svg>`;

const marquee = (words, dark = false) => {
  const row = words.map((w, i) => `<span class="sd-marquee__item${i % 2 ? ' is-muted' : ''}">${w}</span><i class="sd-marquee__dot"></i>`).join('');
  return `<div class="sd-marquee${dark ? ' sd-marquee--dark' : ''}" aria-hidden="true"><div class="sd-marquee__track">${row}${row}</div></div>`;
};

const addBtn = it => `<button class="sd-add" type="button" data-add="${it.id}" aria-label="Додати до кошторису: ${esc(it.n)}" title="Додати до кошторису">${I.plus}${I.check}</button>`;

const priceTable = (g, filter) => {
  const items = filter ? g.items.filter(i => filter.includes(i.id)) : g.items;
  return `<div class="sd-ptable" id="p-${g.id}" data-pgroup>
  <h3 class="sd-ptable__title">${g.title}</h3>
  <ul class="sd-ptable__list">
    ${items.map(it => `<li class="sd-prow" data-prow data-search="${esc((it.n + ' ' + g.title).toLowerCase())}">
      <div class="sd-prow__name"><span>${it.n}</span>${it.note ? `<small>${it.note}</small>` : ''}${it.promo ? `<em class="sd-prow__promo">${I.gift}${it.promo}</em>` : ''}</div>
      <div class="sd-prow__price">${priceText(it.p)}</div>
      ${addBtn(it)}
    </li>`).join('')}
  </ul>
</div>`;
};

const stepsBlock = () => `
<section class="sd-steps" data-steps>
  <div class="wrap">
    <div class="sd-head sd-head--dark">
      <div>${eyebrow('Як ми працюємо', true)}<h2 class="sd-h2 sd-h2--light"${R()}>П\u2019ять кроків <span>від дзвінка до справного авто</span></h2></div>
      <p class="sd-head__text"${R(1)}>Жодних робіт без вашої згоди. Ви знаєте ціну до ремонту й бачите, за що платите.</p>
    </div>
    <div class="sd-steps__grid">
      <div class="sd-steps__aside"><div class="sd-steps__sticky">
        <div class="sd-steps__num" data-steps-num>01</div>
        <div class="sd-steps__count"><b data-steps-cur>01</b> / 0${steps.length}</div>
        <span class="sd-steps__bar"><i data-steps-bar></i></span>
      </div></div>
      <ol class="sd-steps__list">
        ${steps.map(([t, d], i) => `<li class="sd-step" data-n="0${i + 1}"><span class="sd-step__n">0${i + 1}</span><h3 class="sd-step__title">${t}</h3><p class="sd-step__text">${d}</p></li>`).join('')}
      </ol>
    </div>
  </div>
</section>`;

const rulesBlock = (title = 'Чому <span>їдуть до нас</span>', text = 'Клієнти повертаються не через знижки, а тому що ми говоримо як є і тримаємо слово.') => `
<section class="sd-sec sd-rules">
  <div class="wrap">
    <div class="sd-head"><div>${eyebrow('Наші правила')}<h2 class="sd-h2"${R()}>${title}</h2></div><p class="sd-head__text"${R(1)}>${text}</p></div>
    <ul class="sd-rules__grid" data-rules>
      ${rules.map(([t, d], i) => `<li class="sd-rule${i === 0 ? ' is-active' : ''}" tabindex="0"${R(i)}><span class="sd-rule__n">0${i + 1}</span><h3 class="sd-rule__title">${t}</h3><p class="sd-rule__text">${d}</p></li>`).join('')}
    </ul>
  </div>
</section>`;

const quoteBlock = () => `
<section class="sd-sec sd-quote">
  <div class="wrap">
    ${eyebrow('Наш принцип')}
    <blockquote class="sd-quote__text" data-words>Ми не продаємо зайвого. Називаємо ціну до початку робіт, ремонтуємо те, що справді зламалося, і віддаємо авто тоді, коли воно їде як треба. <em>Без сюрпризів на касі.</em></blockquote>
    <div class="sd-quote__author"><span class="sd-quote__avatar"><img src="assets/img/mark-light.png" width="40" height="32" alt=""></span><span class="sd-quote__who"><b>Команда Speed Department</b><small>СТО на Прип\u2019ятській, 5</small></span></div>
  </div>
</section>`;

const faqBlock = (list, title = 'Часті <span>запитання</span>') => `
<section class="sd-sec sd-faq">
  <div class="wrap sd-faq__grid">
    <div class="sd-faq__head">${eyebrow('FAQ')}<h2 class="sd-h2"${R()}>${title}</h2><p class="sd-head__text"${R(1)}>Не знайшли відповідь? Напишіть у месенджер — відповімо.</p>${messengers()}</div>
    <div class="sd-faq__list">
      ${list.map(([q, a], i) => `<div class="sd-acc"${R(i)}><button class="sd-acc__btn" type="button" aria-expanded="false"><span>${q}</span><i>${I.plus}</i></button><div class="sd-acc__panel"><p>${a}</p></div></div>`).join('')}
    </div>
  </div>
</section>`;

const contactBlock = (title = 'Запишіться <span>на ремонт</span>') => `
<section class="sd-sec sd-contact" id="zapys">
  <div class="wrap">
    <div class="sd-contact__grid">
      <div class="sd-contact__info">
        ${eyebrow('Контакти')}
        <h2 class="sd-h2"${R()}>${title}</h2>
        <ul class="sd-contact__list">
          <li${R(1)}>${I.phone}<div><small>Телефон · Telegram · Viber · WhatsApp</small><a href="tel:${site.phone}">${site.phoneFull}</a></div></li>
          <li${R(2)}>${I.pin}<div><small>Адреса</small><a href="${site.mapUrl}" target="_blank" rel="noopener">${site.address}</a></div></li>
          <li${R(3)}>${I.clock}<div><small>Графік</small><span>${site.hoursText}, ${site.hoursOff.toLowerCase()}</span><b class="sd-status" data-open-status></b></div></li>
          <li${R(4)}>${I.mail}<div><small>Email</small><a href="mailto:${site.email}">${site.email}</a></div></li>
        </ul>
        ${messengers('sd-msg--big')}
      </div>
      <div class="sd-contact__form"${R(1)}>
        <h3>Залиште заявку</h3>
        <p>Передзвонимо, уточнимо проблему й підберемо час.</p>
        ${form({ id: 'contact', estimate: true })}
      </div>
    </div>
    <div class="sd-map"${R()}>
      <iframe title="Speed Department на карті" data-src="${site.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <a class="sd-map__btn sd-btn sd-btn--dark" href="${site.mapUrl}" target="_blank" rel="noopener"><span>Прокласти маршрут</span>${I.arrow}</a>
    </div>
  </div>
</section>`;

const otherServices = exclude => `
<section class="sd-sec sd-more">
  <div class="wrap">
    <div class="sd-head"><div>${eyebrow('Інші послуги')}<h2 class="sd-h2"${R()}>Що ще <span>ремонтуємо</span></h2></div><a class="sd-link" href="poslugy.html">Усі послуги ${I.arrow}</a></div>
    <ul class="sd-mini">${services.filter(s => s.slug !== exclude).map((s, i) => `<li${R(i % 6)}><a href="${s.slug}.html"><span class="sd-mini__ico">${I[s.icon]}</span><b>${s.menu}</b><small>${fromText(s.from)}</small>${I.arrow}</a></li>`).join('')}</ul>
  </div>
</section>`;

/* ---------------- schema.org ---------------- */
const orgSchema = () => ({
  '@context': 'https://schema.org', '@type': 'AutoRepair', name: 'Speed Department', description: 'Станція технічного обслуговування в Києві: ремонт ходової, кондиціонерів, гальм, автоелектрика, діагностика, чіп-тюнінг.',
  image: 'assets/img/og-image.jpg', logo: 'assets/img/logo.png', telephone: site.phone, email: site.email, priceRange: '₴₴',
  address: { '@type': 'PostalAddress', streetAddress: 'вул. Прип\u2019ятська, 5', addressLocality: 'Київ', postalCode: '02000', addressCountry: 'UA' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.mapUrl,
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '11:00', closes: '20:00' }],
  aggregateRating: { '@type': 'AggregateRating', ratingValue: site.rating.value, reviewCount: site.rating.count },
});
const faqSchema = list => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbSchema = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([t, h], i) => ({ '@type': 'ListItem', position: i + 1, name: t, ...(h ? { item: h } : {}) })) });

/* ---------------- обгортка сторінки ---------------- */
function page({ file, title, desc, body, active = '', bodyClass = '', schema = [] }) {
  const html = `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#121110">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="Speed Department">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="assets/img/og-image.jpg">
<link rel="icon" href="assets/img/favicon.ico" sizes="any">
<link rel="icon" href="assets/img/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/exo-2-cyrillic-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/manrope-cyrillic-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/main.css?v=${VER}">
${[orgSchema(), ...schema].map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body class="${bodyClass}">
<a class="sd-skip" href="#main">Перейти до змісту</a>
${header(active)}
<main id="main" class="sd-main">
${body}
</main>
${footer()}
<script src="assets/js/lenis.min.js?v=${VER}" defer></script>
<script src="assets/js/prices.js?v=${VER}" defer></script>
<script src="assets/js/main.js?v=${VER}" defer></script>
</body>
</html>
`;
  writeFileSync(join(ROOT, file), html);
  console.log('✓', file);
}

/* ================================================================== */
/* ГОЛОВНА                                                             */
/* ================================================================== */
function home() {
  const top = services.slice(0, 4), rest = services.slice(4);
  const popular = ['diag-1', 'to-1', 'halma-1', 'halma-3', 'hodova-7', 'hodova-1', 'kondytsioner-1', 'diag-2'].map(priceItem);
  const scanRows = [
    ['Ходова', 'ok', 'Норма', 100], ['Гальма', 'ok', 'Колодки 64%', 64], ['Кондиціонер', 'warn', 'Тиск низький', 38],
    ['АКБ / генератор', 'ok', '12.6 V · 14.2 V', 90], ['Двигун', 'warn', 'P0171 · бідна суміш', 55],
  ];
  const body = `
<section class="sd-hero">
  <div class="sd-hero__bg" aria-hidden="true">
    ${gearSvg('sd-hero__gear', 16)}
    <div class="sd-hero__lines"><i></i><i></i><i></i><i></i></div>
    <span class="sd-hero__year">16</span>
  </div>
  <div class="wrap sd-hero__grid">
    <div class="sd-hero__content">
      <p class="sd-eyebrow sd-eyebrow--dark sd-hero__eyebrow"><span class="sd-dot"></span>СТО · Київ, вул. Прип\u2019ятська, 5</p>
      <h1 class="sd-hero__title" data-lines><span class="ln"><span>СТО в Києві,</span></span><span class="ln"><span>де ціну знаєте</span></span><span class="ln"><span class="y">до ремонту</span></span></h1>
      <p class="sd-hero__text">Ремонт ходової, кондиціонерів, гальм і автоелектрика. Спершу діагностуємо й називаємо вартість — потім ремонтуємо тільки те, що справді потрібно.</p>
      <ul class="sd-hero__offers">
        <li>${I.gift}<span><b>0 грн</b> — комп\u2019ютерна діагностика при першому зверненні</span></li>
        <li>${I.oil}<span><b>0 грн</b> — заміна мастила, якщо купуєте мастило в нас</span></li>
      </ul>
      <div class="sd-hero__actions">
        ${btnModal('Записатися на ремонт')}
        <a class="sd-btn sd-btn--outline-light" href="tsiny.html"><span>Ціни та кошторис</span>${I.list}</a>
      </div>
    </div>
    <div class="sd-scan" data-scan>
      <div class="sd-scan__head"><span class="sd-scan__live"><i></i>SPEED·SCAN</span><span class="sd-scan__state" data-scan-state>Діагностика…</span></div>
      <ul class="sd-scan__rows">
        ${scanRows.map(([n, st, v, p], i) => `<li class="sd-scan__row is-${st}" style="--p:${p};--i:${i}"><span class="sd-scan__name">${n}</span><span class="sd-scan__val">${v}</span><span class="sd-scan__bar"><i></i></span></li>`).join('')}
      </ul>
      <div class="sd-scan__sum"><span>Знайдено:</span><b>2 несправності</b><small>ремонт від 1 400 грн</small></div>
      <div class="sd-scan__form">
        <p><b>Не знаєте, що з авто?</b> Залиште номер — передзвонимо й запишемо на діагностику.</p>
        ${form({ id: 'hero', compact: true, dark: true })}
      </div>
    </div>
  </div>
  <ul class="wrap sd-hero__stats">
    <li><b data-count="16">16</b><span>років<br>в автоелектриці</span></li>
    <li><b data-count="13">13</b><span>років чіп-тюнінгу<br>та діностенду</span></li>
    <li><b data-count="10">10</b><span>років працюємо<br>з кондиціонерами</span></li>
    <li><b>${site.rating.value}</b><span>${I.star}${I.star}${I.star}${I.star}${I.star}<br>рейтинг у Google</span></li>
  </ul>
</section>
${marquee(['Ходова', 'Кондиціонери', 'Гальма', 'Автоелектрика', 'Діагностика', 'Чіп-тюнінг', 'Діностенд', 'ТО'])}

<section class="sd-sec sd-svc">
  <div class="wrap">
    <div class="sd-head"><div>${eyebrow('Послуги')}<h2 class="sd-h2"${R()}>Що ми <span>ремонтуємо</span></h2></div><p class="sd-head__text"${R(1)}>Основні напрями — ходова, кондиціонери, гальма та автоелектрика. Ціни на кожну роботу — на сайті.</p></div>
    <ul class="sd-svc__grid" data-hovercards>
      ${top.map((s, i) => `<li class="sd-card sd-card--big${i === 0 ? ' is-active' : ''}"${R(i)}><a href="${s.slug}.html">
        <span class="sd-card__ico">${I[s.icon]}</span>
        ${s.exp && !s.exp.zero ? `<span class="sd-card__exp"><b>${s.exp.n}</b> ${s.exp.t.replace(/^років /, 'років ')}</span>` : ''}
        <h3 class="sd-card__title">${s.menu}</h3><p class="sd-card__text">${s.card}</p>
        <span class="sd-card__foot"><span class="sd-card__price">${fromText(s.from)}</span><span class="sd-card__go">${I.arrow}</span></span></a></li>`).join('')}
    </ul>
    <ul class="sd-svc__small">
      ${rest.map((s, i) => `<li${R(i)}><a class="sd-card sd-card--small" href="${s.slug}.html"><span class="sd-card__ico">${I[s.icon]}</span><span class="sd-card__body"><h3 class="sd-card__title">${s.menu}</h3><span class="sd-card__price">${fromText(s.from)}</span></span>${I.arrow}</a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="sd-doctor" id="shcho-z-avto">
  <div class="wrap">
    <div class="sd-head sd-head--dark"><div>${eyebrow('Онлайн-підказка', true)}<h2 class="sd-h2 sd-h2--light"${R()}>Що з вашим <span>авто?</span></h2></div><p class="sd-head__text"${R(1)}>Оберіть, що турбує, — покажемо ймовірну причину та скільки коштує ремонт. Точний діагноз — на підйомнику.</p></div>
    <div class="sd-doctor__grid" data-doctor>
      <div class="sd-doctor__chips" role="tablist" aria-label="Симптоми">
        ${symptoms.map((s, i) => `<button class="sd-chip${i === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${i === 0}" aria-controls="doc-${s.id}" data-doctor-tab="${s.id}">${I[s.icon]}<span>${s.label}</span></button>`).join('')}
      </div>
      <div class="sd-doctor__panels">
        ${symptoms.map((s, i) => {
          const items = s.items.map(priceItem);
          const sum = items.filter(x => x.v).map(x => x.v);
          const min = sum.length ? Math.min(...sum) : null;
          const sv = service(s.service);
          return `<div class="sd-doctor__panel${i === 0 ? ' is-active' : ''}" id="doc-${s.id}" role="tabpanel"${i ? ' hidden' : ''}>
            <div class="sd-doctor__cause"><span class="sd-doctor__label">Ймовірна причина</span><p>${s.cause}</p></div>
            <ul class="sd-doctor__list">${items.map(it => `<li><span>${it.n}</span><b>${priceText(it.p)}</b>${addBtn(it)}</li>`).join('')}</ul>
            <div class="sd-doctor__foot">
              <span class="sd-doctor__from">Ремонт <b>${min ? `від ${nb(min)} грн` : 'за запитом'}</b></span>
              ${btnModal('Записатися', 'yellow', ` data-service="${esc(sv.menu)}"`)}
              <a class="sd-link sd-link--light" href="${sv.slug}.html">Про послугу ${I.arrow}</a>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>
</section>

<section class="sd-sec sd-offers">
  <div class="wrap">
    <div class="sd-offers__grid">
      <article class="sd-offer sd-offer--yellow"${R()}>
        <span class="sd-offer__tag">${I.gift} Для нових клієнтів</span>
        <p class="sd-offer__big">0<small>грн</small></p>
        <h3>Комп\u2019ютерна діагностика</h3>
        <p>Перше звернення — безкоштовно. Читаємо помилки всіх блоків і пояснюємо, що з ними робити.</p>
        ${btnModal('Записатися на діагностику', 'dark', ' data-service="Комп\u2019ютерна діагностика"')}
      </article>
      <article class="sd-offer sd-offer--dark"${R(1)}>
        <span class="sd-offer__tag">${I.oil} Технічне обслуговування</span>
        <p class="sd-offer__big">0<small>грн</small></p>
        <h3>Заміна мастила</h3>
        <p>Купуєте мастило в нас — заміну робимо безкоштовно. Підберемо за допуском виробника.</p>
        ${btnModal('Записатися на заміну', 'yellow', ' data-service="ТО: мастила та фільтри"')}
      </article>
    </div>
  </div>
</section>

<section class="sd-sec sd-ptease">
  <div class="wrap sd-ptease__grid">
    <div class="sd-ptease__head">
      ${eyebrow('Ціни')}
      <h2 class="sd-h2"${R()}>Скільки <span>це коштує?</span></h2>
      <p class="sd-head__text"${R(1)}>Найчастіше запитання — тому відповідаємо одразу. Натисніть <b>+</b>, щоб зібрати кошторис, і надішліть його нам.</p>
      <a class="sd-btn sd-btn--dark"${R(2)} href="tsiny.html"><span>Весь прайс</span>${I.arrow}</a>
    </div>
    <div class="sd-ptable sd-ptable--card"${R(1)}>
      <ul class="sd-ptable__list">
        ${popular.map(it => `<li class="sd-prow"><div class="sd-prow__name"><span>${it.n}</span>${it.promo ? `<em class="sd-prow__promo">${I.gift}${it.promo}</em>` : ''}</div><div class="sd-prow__price">${priceText(it.p)}</div>${addBtn(it)}</li>`).join('')}
      </ul>
    </div>
  </div>
</section>

${stepsBlock()}
${quoteBlock()}
${rulesBlock()}

<section class="sd-sec sd-reviews">
  <div class="wrap">
    <div class="sd-reviews__card"${R()}>
      <div class="sd-reviews__score"><b>${site.rating.value}</b><span class="sd-reviews__stars">${I.star}${I.star}${I.star}${I.star}${I.star}</span><small>${site.rating.count} відгуків у Google</small></div>
      <div class="sd-reviews__text"><h2 class="sd-h2">Нас <span>рекомендують</span></h2><p>Почитайте, що пишуть клієнти, і залиште свій відгук після ремонту — для нас це важливо.</p></div>
      <div class="sd-reviews__actions">${btn('Читати відгуки', { href: site.mapUrl, cls: 'dark', attrs: ' target="_blank" rel="noopener"' })}${btn('Залишити відгук', { href: site.mapUrl, cls: 'ghost', attrs: ' target="_blank" rel="noopener"', icon: 'star' })}</div>
    </div>
  </div>
</section>

${faqBlock(faqHome)}
${contactBlock()}`;
  page({ file: 'index.html', title: 'СТО Speed Department у Києві — ремонт ходової, кондиціонерів, автоелектрика', desc: 'СТО в Києві на Прип\u2019ятській, 5: ремонт ходової, гальм, кондиціонерів, автоелектрика, комп\u2019ютерна діагностика, чіп-тюнінг. Ціни на сайті. Вт–Нд 11:00–20:00. 093 654 95 04.', body, bodyClass: 'is-home', schema: [faqSchema(faqHome)] });
}

/* ================================================================== */
/* СТОРІНКА ПОСЛУГИ                                                    */
/* ================================================================== */
function servicePage(s) {
  const cr = [['Головна', 'index.html'], ['Послуги', 'poslugy.html'], [s.menu]];
  const groups = s.groups.map(priceGroup);
  const big = s.exp ? s.exp.n : '';
  const body = `
<section class="sd-phero">
  <span class="sd-phero__big" aria-hidden="true">${big || 'СТО'}</span>
  <div class="wrap sd-phero__grid">
    <div class="sd-phero__content">
      ${crumbs(cr)}
      <h1 class="sd-phero__title" data-lines><span class="ln"><span>${s.h1[0]}</span></span><span class="ln"><span class="g">${s.h1[1]}</span></span></h1>
      <p class="sd-phero__text">${s.lead}</p>
      <ul class="sd-phero__stats">
        <li><b>${s.from ? `від ${nb(s.from)}` : 'Ціна'}</b><span>${s.from ? 'грн за роботу' : 'за запитом'}</span></li>
        ${s.exp ? `<li><b>${s.exp.n}</b><span>${s.exp.t}</span></li>` : ''}
        <li><b>Вт–Нд</b><span>з 11:00 до 20:00</span></li>
      </ul>
      <div class="sd-phero__actions">${btnModal('Записатися', 'yellow', ` data-service="${esc(s.menu)}"`)}<a class="sd-btn sd-btn--light" href="#tsiny"><span>Ціни</span>${I.list}</a></div>
    </div>
    <div class="sd-phero__card">
      ${gearSvg('sd-phero__gear', 12)}
      <span class="sd-phero__ico">${I[s.icon]}</span>
      <div class="sd-phero__cap"><b>${s.menu}</b><span>${site.address} · ${site.hoursText}</span></div>
    </div>
  </div>
</section>

<section class="sd-sec sd-symp">
  <div class="wrap">
    <div class="sd-head"><div>${eyebrow('Коли час до нас')}<h2 class="sd-h2"${R()}>Симптоми, з якими <span>не варто тягнути</span></h2></div><p class="sd-head__text"${R(1)}>Помітили щось із цього? Запишіться на огляд — знайдемо причину до того, як поломка стане дорожчою.</p></div>
    <ul class="sd-symp__grid">${s.symptoms.map((t, i) => `<li${R(i)}><span class="sd-symp__n">0${i + 1}</span><span>${t}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="sd-sec sd-prices" id="tsiny">
  <div class="wrap">
    <div class="sd-head"><div>${eyebrow('Ціни')}<h2 class="sd-h2"${R()}>Вартість <span>робіт</span></h2></div><p class="sd-head__text"${R(1)}>Ціни за роботу, без запчастин. Натисніть <b>+</b>, щоб додати до кошторису.</p></div>
    <div class="sd-prices__wrap"${R()}>${groups.map(g => priceTable(g, s.groupFilter && s.groupFilter[g.id])).join('')}</div>
    <p class="sd-prices__note">Точну вартість називаємо після діагностики — вона залежить від моделі авто та доступу до вузла. <a href="tsiny.html">Повний прайс →</a></p>
  </div>
</section>

<section class="sd-sec sd-about-svc">
  <div class="wrap sd-about-svc__grid">
    <div class="sd-text">
      ${eyebrow('Про послугу')}
      <h2 class="sd-h2"${R()}>${s.menu} <span>у Speed Department</span></h2>
      ${s.text.map((p, i) => `<p${R(i + 1)}>${p}</p>`).join('')}
    </div>
    <aside class="sd-cta-card"${R(1)}>
      <span class="sd-cta-card__ico">${I.phone}</span>
      <b>Не впевнені, що саме зламалося?</b>
      <p>Опишіть симптоми в месенджері або зателефонуйте — підкажемо, з чого почати.</p>
      <a class="sd-phone sd-phone--big" href="tel:${site.phone}">${I.phone}<span>${site.phoneView}</span></a>
      ${messengers()}
    </aside>
  </div>
</section>

${stepsBlock()}
${rulesBlock()}
${faqBlock(s.faq)}
${contactBlock(`Запис на <span>${s.menu.toLowerCase()}</span>`)}
${otherServices(s.slug)}`;
  page({ file: `${s.slug}.html`, title: s.title, desc: s.desc, body, active: 'poslugy.html', bodyClass: 'is-service', schema: [faqSchema(s.faq), crumbSchema(cr), { '@context': 'https://schema.org', '@type': 'Service', name: s.menu, serviceType: s.menu, provider: { '@type': 'AutoRepair', name: 'Speed Department' }, areaServed: 'Київ', ...(s.from ? { offers: { '@type': 'Offer', priceCurrency: 'UAH', price: s.from } } : {}) }] });
}

/* ================================================================== */
/* ВСІ ПОСЛУГИ                                                         */
/* ================================================================== */
function servicesIndex() {
  const cr = [['Головна', 'index.html'], ['Послуги']];
  const body = `
<section class="sd-phero sd-phero--compact">
  <span class="sd-phero__big" aria-hidden="true">СТО</span>
  <div class="wrap">
    ${crumbs(cr)}
    <h1 class="sd-phero__title" data-lines><span class="ln"><span>Послуги</span></span><span class="ln"><span class="g">СТО Speed Department</span></span></h1>
    <p class="sd-phero__text">Ремонтуємо легкові авто в Києві: від заміни мастила до пошуку складних несправностей в електриці. Ціни на роботи — на кожній сторінці.</p>
  </div>
</section>
<section class="sd-sec sd-svc sd-svc--all">
  <div class="wrap">
    <ul class="sd-svc__grid sd-svc__grid--all" data-hovercards>
      ${services.map((s, i) => `<li class="sd-card sd-card--big${i === 0 ? ' is-active' : ''}"${R(i % 4)}><a href="${s.slug}.html">
        <span class="sd-card__ico">${I[s.icon]}</span>
        ${s.exp && !s.exp.zero ? `<span class="sd-card__exp"><b>${s.exp.n}</b> ${s.exp.t}</span>` : ''}
        <h2 class="sd-card__title">${s.menu}</h2><p class="sd-card__text">${s.card}</p>
        <span class="sd-card__foot"><span class="sd-card__price">${fromText(s.from)}</span><span class="sd-card__go">${I.arrow}</span></span></a></li>`).join('')}
    </ul>
  </div>
</section>
${stepsBlock()}
${contactBlock()}`;
  page({ file: 'poslugy.html', title: 'Послуги СТО в Києві — ремонт авто | Speed Department', desc: 'Усі послуги СТО Speed Department у Києві: ремонт ходової, кондиціонерів, гальм, автоелектрика, діагностика, ТО, димогенератор, пічка, чіп-тюнінг, кузовні роботи.', body, active: 'poslugy.html', schema: [crumbSchema(cr)] });
}

/* ================================================================== */
/* ЦІНИ + КОШТОРИС                                                     */
/* ================================================================== */
function pricesPage() {
  const cr = [['Головна', 'index.html'], ['Ціни']];
  const body = `
<section class="sd-phero sd-phero--compact sd-phero--prices">
  <span class="sd-phero__big" aria-hidden="true">₴</span>
  <div class="wrap">
    ${crumbs(cr)}
    <h1 class="sd-phero__title" data-lines><span class="ln"><span>Ціни на ремонт</span></span><span class="ln"><span class="g">та онлайн-кошторис</span></span></h1>
    <p class="sd-phero__text">Додайте потрібні роботи кнопкою <b>+</b> — побачите орієнтовну суму й зможете надіслати кошторис нам. Ціни вказано за роботу, без запчастин.</p>
    <div class="sd-psearch">
      <label class="sd-psearch__field">${I.search}<input type="search" placeholder="Знайти роботу: колодки, фреон, амортизатор…" data-psearch aria-label="Пошук по прайсу"></label>
      <nav class="sd-psearch__tabs" aria-label="Розділи прайсу">${prices.map(g => `<a href="#p-${g.id}">${g.title}</a>`).join('')}</nav>
    </div>
  </div>
</section>
<section class="sd-sec sd-pricelist">
  <div class="wrap sd-pricelist__grid">
    <div class="sd-pricelist__tables">
      ${prices.map(g => priceTable(g)).join('')}
      <p class="sd-psearch__none" data-psearch-none hidden>Нічого не знайшли. Напишіть нам у месенджер — підкажемо ціну.</p>
      <p class="sd-prices__note">Ціни є орієнтовними й не є публічною офертою. Остаточну вартість називаємо після діагностики, до початку робіт.</p>
    </div>
    <aside class="sd-pricelist__aside" id="koshtorys">
      <div class="sd-pricelist__sticky">
        <div class="sd-pricelist__head">${I.list}<b>Ваш кошторис</b></div>
        ${estimateBox()}
      </div>
    </aside>
  </div>
</section>
${contactBlock()}`;
  page({ file: 'tsiny.html', title: 'Ціни на ремонт авто в Києві — прайс СТО | Speed Department', desc: 'Ціни на ремонт ходової, кондиціонерів, гальм, автоелектрику та ТО в СТО Speed Department (Київ). Онлайн-кошторис: зберіть роботи й надішліть нам.', body, active: 'tsiny.html', bodyClass: 'is-prices', schema: [crumbSchema(cr)] });
}

/* ================================================================== */
/* ПРО НАС                                                             */
/* ================================================================== */
function aboutPage() {
  const cr = [['Головна', 'index.html'], ['Про нас']];
  const reasons = [
    ['Спеціалізація', 'Автоелектрика', 'З неї ми починали 16 років тому. Складні несправності в проводці й блоках — наша сильна сторона.'],
    ['Кондиціонери', '10 років', 'Пошук витоків, R134a, R1234yf та R744, компресори, випарники.'],
    ['Ходова та гальма', 'Безпека', 'Ремонтуємо те, від чого залежить, як авто гальмує й тримає дорогу.'],
    ['Чіп-тюнінг', 'Діностенд', 'Заміри потужності до та після — результат у цифрах.'],
  ];
  const gallery = [['zona', 'Робоча зона'], ['pidiomnyk', 'Підйомник'], ['diahnostyka', 'Діагностичне обладнання'], ['dynostend', 'Діностенд'], ['kondytsioner', 'Заправка кондиціонерів'], ['hodova', 'Ремонт ходової']];
  const body = `
<section class="sd-phero sd-phero--about">
  <span class="sd-phero__big" aria-hidden="true">16</span>
  <div class="wrap sd-phero__grid">
    <div class="sd-phero__content">
      ${crumbs(cr)}
      <h1 class="sd-phero__title" data-lines><span class="ln"><span>Не просто СТО.</span></span><span class="ln"><span class="g">Спеціалісти.</span></span></h1>
      <p class="sd-phero__text">Speed Department — станція технічного обслуговування в Києві. Ми виросли з автоелектрики й діагностики, а сьогодні беремося за ходову, гальма, кондиціонери та чіп-тюнінг.</p>
      <ul class="sd-phero__stats"><li><b>16</b><span>років автоелектрики</span></li><li><b>13</b><span>років діностенду</span></li><li><b>${site.rating.value}</b><span>рейтинг у Google</span></li></ul>
      <div class="sd-phero__actions">${btnModal('Записатися')}<a class="sd-btn sd-btn--light" href="tsiny.html"><span>Ціни</span>${I.list}</a></div>
    </div>
    <div class="sd-phero__card sd-phero__card--photo"${hasPhoto('about-hero') ? '' : ' data-photo-slot="Фото СТО"'}>
      ${hasPhoto('about-hero') ? photo('about-hero', 'СТО Speed Department у Києві', 'sd-phero__pic', '(max-width: 1100px) 100vw, 470px') : `${gearSvg('sd-phero__gear', 12)}
      <img class="sd-phero__mark" src="assets/img/mark-light.png" width="240" height="193" alt="">`}
      <div class="sd-phero__cap"><b>Speed Department</b><span>${site.address}</span></div>
    </div>
  </div>
</section>
${marquee(['Автоелектрика', 'Кондиціонери', 'Ходова', 'Гальма', 'Діностенд', 'Чіп-тюнінг'])}

<section class="sd-sec sd-story">
  <div class="wrap sd-story__grid">
    <div>${eyebrow('Про сервіс')}<h2 class="sd-h2"${R()}>Чесно, <span>зрозуміло, по ділу</span></h2></div>
    <div class="sd-text">
      <p${R(1)}>Ми починали з автоелектрики та діагностики — найскладнішого, з чим стикаються водії. Звідси звичка спершу знайти причину, а вже потім щось міняти.</p>
      <blockquote class="sd-story__quote"${R(2)}>Клієнт має знати ціну до ремонту й розуміти, за що платить.</blockquote>
      <p${R(3)}>Ціни на роботи ми публікуємо на сайті. Перед ремонтом погоджуємо кошторис, а якщо по ходу знаходимо ще щось — спершу телефонуємо.</p>
      <ul class="sd-chips"${R(4)}>${services.map(s => `<li><a href="${s.slug}.html">${s.menu}</a></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="sd-sec sd-numbers">
  <div class="wrap">
    <ul class="sd-numbers__grid">
      <li${R()}><b data-count="16">16</b><sup>років</sup><span>в автоелектриці та діагностиці</span></li>
      <li${R(1)}><b data-count="13">13</b><sup>років</sup><span>працюємо з діностендом і чіп-тюнінгом</span></li>
      <li${R(2)}><b data-count="10">10</b><sup>років</sup><span>ремонтуємо й заправляємо кондиціонери</span></li>
      <li${R(3)}><b>0</b><sup>грн</sup><span>перша комп\u2019ютерна діагностика</span></li>
    </ul>
  </div>
</section>

${stepsBlock()}
${quoteBlock()}
${rulesBlock('Правила, <span>яких тримаємося</span>', 'Те, що ми обіцяємо кожному клієнту — від заміни двірників до складного ремонту.')}

<section class="sd-sec sd-gal">
  <div class="wrap">
    <div class="sd-head"><div>${eyebrow('Наша СТО')}<h2 class="sd-h2"${R()}>Де ремонтуємо <span>ваше авто</span></h2></div><p class="sd-head__text"${R(1)}>Київ, вул. Прип\u2019ятська, 5. Приїжджайте — покажемо.</p></div>
    <div class="sd-gal__grid">
      ${gallery.map(([f, g], i) => hasPhoto(f) ? `<figure class="sd-gal__item"${R(i % 4)}>${photo(f, `${g} — СТО Speed Department, Київ`, 'sd-gal__pic')}<figcaption class="sd-gal__cap">${g}</figcaption></figure>` : `<figure class="sd-gal__item" data-photo-slot="${g}"${R(i % 4)}>${gearSvg('sd-gal__gear', 12)}<figcaption class="sd-gal__cap">${g}</figcaption></figure>`).join('')}
    </div>
  </div>
</section>

<section class="sd-sec sd-reasons">
  <div class="wrap">
    ${eyebrow('Напрями')}
    <h2 class="sd-h2"${R()}>У чому ми <span>сильні</span></h2>
    <ul class="sd-reasons__list">${reasons.map(([t, tag, d], i) => `<li class="sd-reason"${R(i)}><h3 class="sd-reason__title">${t}</h3><span class="sd-reason__tag">${tag}</span><p class="sd-reason__text">${d}</p></li>`).join('')}</ul>
  </div>
</section>
${contactBlock()}`;
  page({ file: 'pro-nas.html', title: 'Про СТО Speed Department — автосервіс у Києві', desc: 'Speed Department — СТО в Києві на Прип\u2019ятській, 5. 16 років в автоелектриці, 13 років чіп-тюнінгу та діностенду, 10 років ремонту кондиціонерів.', body, active: 'pro-nas.html', bodyClass: 'is-about', schema: [crumbSchema(cr)] });
}

/* ================================================================== */
/* КОНТАКТИ                                                            */
/* ================================================================== */
function contactsPage() {
  const cr = [['Головна', 'index.html'], ['Контакти']];
  const body = `
<section class="sd-phero sd-phero--compact">
  <span class="sd-phero__big" aria-hidden="true">5</span>
  <div class="wrap">
    ${crumbs(cr)}
    <h1 class="sd-phero__title" data-lines><span class="ln"><span>Контакти</span></span><span class="ln"><span class="g">Speed Department</span></span></h1>
    <p class="sd-phero__text">Київ, вул. Прип\u2019ятська, 5. Працюємо з вівторка по неділю, з 11:00 до 20:00. Телефонуйте або пишіть у месенджер.</p>
    <ul class="sd-cbar">
      <li${R()}><a href="tel:${site.phone}">${I.phone}<small>Телефон</small><b>${site.phoneFull}</b></a></li>
      <li${R(1)}><a href="${site.mapUrl}" target="_blank" rel="noopener">${I.pin}<small>Адреса</small><b>${site.address}</b></a></li>
      <li${R(2)}><div>${I.clock}<small>Графік <span class="sd-status" data-open-status></span></small><b>${site.hoursText}</b></div></li>
      <li${R(3)}><a href="mailto:${site.email}">${I.mail}<small>Email</small><b>${site.email}</b></a></li>
    </ul>
  </div>
</section>
${contactBlock('Залиште <span>заявку</span>')}`;
  page({ file: 'kontakty.html', title: 'Контакти СТО Speed Department — Київ, вул. Прип\u2019ятська, 5', desc: 'СТО Speed Department: Київ, вул. Прип\u2019ятська, 5. Тел. 093 654 95 04 (Telegram, Viber, WhatsApp). Вт–Нд 11:00–20:00, понеділок — вихідний.', body, active: 'kontakty.html', bodyClass: 'is-contacts', schema: [crumbSchema(cr)] });
}

/* ================================================================== */
/* ПОЛІТИКА, 404                                                       */
/* ================================================================== */
function privacyPage() {
  const cr = [['Головна', 'index.html'], ['Політика конфіденційності']];
  const body = `
<section class="sd-phero sd-phero--compact">
  <div class="wrap">${crumbs(cr)}<h1 class="sd-phero__title"><span class="ln"><span>Політика</span></span><span class="ln"><span class="g">конфіденційності</span></span></h1></div>
</section>
<section class="sd-sec sd-legal"><div class="wrap sd-text sd-legal__text">
  <p>Ця політика пояснює, які дані збирає сайт СТО Speed Department і як ми їх використовуємо.</p>
  <h2>Які дані ми отримуємо</h2>
  <p>Ім\u2019я, номер телефону, обрану послугу, коментар і склад кошторису — лише те, що ви самі вказали у формі заявки.</p>
  <h2>Для чого</h2>
  <p>Щоб зв\u2019язатися з вами, уточнити деталі ремонту та записати авто на обслуговування. Ми не передаємо ваші дані третім особам для реклами.</p>
  <h2>Файли cookie та аналітика</h2>
  <p>Сайт може використовувати файли cookie та сервіси аналітики (Google Analytics, Google Ads, Meta) для вимірювання відвідуваності й ефективності реклами. Ви можете вимкнути cookie в налаштуваннях браузера.</p>
  <h2>Кошторис</h2>
  <p>Список робіт, який ви додаєте до кошторису, зберігається лише у вашому браузері, доки ви не надішлете заявку.</p>
  <h2>Зв\u2019язок</h2>
  <p>Щодо обробки даних пишіть на <a href="mailto:${site.email}">${site.email}</a> або телефонуйте: <a href="tel:${site.phone}">${site.phoneFull}</a>.</p>
</div></section>`;
  page({ file: 'polityka-konfidentsiinosti.html', title: 'Політика конфіденційності | Speed Department', desc: 'Політика конфіденційності сайту СТО Speed Department.', body });
}

function notFound() {
  const body = `
<section class="sd-404">
  ${gearSvg('sd-404__gear', 14)}
  <div class="wrap">
    <p class="sd-404__code">404</p>
    <h1 class="sd-h2">Сторінку <span>не знайдено</span></h1>
    <p>Можливо, її перенесли. Поверніться на головну або подивіться послуги.</p>
    <div class="sd-phero__actions">${btn('На головну', { href: 'index.html' })}${btn('Послуги', { href: 'poslugy.html', cls: 'light', icon: 'list' })}</div>
  </div>
</section>`;
  page({ file: '404.html', title: 'Сторінку не знайдено | Speed Department', desc: 'Сторінку не знайдено.', body, bodyClass: 'is-404' });
}

/* ---------------- дані для JS ---------------- */
function pricesJs() {
  const data = {};
  prices.forEach(g => g.items.forEach(it => { data[it.id] = [it.n, priceText(it.p), it.v, g.title]; }));
  writeFileSync(join(ROOT, 'assets/js/prices.js'), `/* Згенеровано _src/build.mjs — не редагуйте вручну */\nwindow.SD_PRICES=${JSON.stringify(data)};\nwindow.SD_SITE=${JSON.stringify({ phone: site.phone, whatsapp: site.whatsapp, hours: site.hours })};\n`);
  console.log('✓ assets/js/prices.js');
}

home();
servicesIndex();
services.forEach(servicePage);
pricesPage();
aboutPage();
contactsPage();
privacyPage();
notFound();
pricesJs();
