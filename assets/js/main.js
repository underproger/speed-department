/* SPEED DEPARTMENT — інтерактив сайту. Без залежностей. */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement, win = window;
  html.classList.add('sd-js');

  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  var desktop = win.matchMedia('(min-width: 1101px)');
  var reduce = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PRICES = win.SD_PRICES || {}, SITE = win.SD_SITE || {};
  function track(event, params) { (win.dataLayer = win.dataLayer || []).push(Object.assign({ event: event }, params || {})); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }

  /* ---------- Плавний скрол (Lenis) ---------- */
  var lenis = null;
  if (win.Lenis && !reduce) {
    lenis = new win.Lenis({
      lerp: 0.09, wheelMultiplier: 1, smoothWheel: true, syncTouch: false,
      prevent: function (node) { return !!(node && node.closest && node.closest('[data-lenis-prevent],.sd-psearch__tabs,.sd-est__list')); }
    });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    html.classList.add('sd-smooth');
  }
  // єдине блокування прокрутки: модалка, кошторис, мобільне меню
  function syncLock() {
    var locked = !!(doc.querySelector('.sd-modal.is-open') || doc.querySelector('.sd-drawer.is-open') || doc.querySelector('.sd-mnav.is-open'));
    html.classList.toggle('sd-lock', locked);
    if (lenis) { if (locked) lenis.stop(); else lenis.start(); }
  }

  // заголовки «виїжджають» рядками після завантаження
  requestAnimationFrame(function () { requestAnimationFrame(function () { html.classList.add('is-loaded'); }); });

  /* ---------- Шапка ---------- */
  var header = $('#sdHeader'), totop = $('.sd-totop');
  function onScroll() {
    var y = win.pageYOffset || html.scrollTop;
    header && header.classList.toggle('is-scrolled', y > 40);
    totop && totop.classList.toggle('is-visible', y > 900);
  }
  win.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  totop && totop.addEventListener('click', function () { if (lenis) lenis.scrollTo(0, { duration: 1.4 }); else win.scrollTo({ top: 0, behavior: 'smooth' }); });
  function headerOffset() { return header ? header.querySelector('.sd-header__bar').getBoundingClientRect().height + 16 : 0; }

  /* ---------- Мега-меню ---------- */
  var megaItem = $('.sd-nav__item--mega'), mega = $('#sdMega'), megaTimer;
  if (header && megaItem && mega) {
    var openMega = function () { clearTimeout(megaTimer); header.classList.add('is-mega'); megaItem.classList.add('is-open'); };
    var closeMega = function (now) {
      clearTimeout(megaTimer);
      megaTimer = setTimeout(function () { header.classList.remove('is-mega'); megaItem.classList.remove('is-open'); }, now ? 0 : 180);
    };
    megaItem.addEventListener('mouseenter', function () { if (desktop.matches) openMega(); });
    megaItem.addEventListener('mouseleave', function () { closeMega(); });
    mega.addEventListener('mouseenter', function () { clearTimeout(megaTimer); });
    mega.addEventListener('mouseleave', function () { closeMega(); });
    $('.sd-nav__link', megaItem).addEventListener('focus', openMega);
    mega.addEventListener('focusout', function (e) { if (!header.contains(e.relatedTarget)) closeMega(true); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMega(true); });
  }

  /* ---------- Мобільне меню ---------- */
  var mnav = $('#sdMnav'), burger = $('.sd-burger');
  function mnavToggle(state) {
    if (!mnav) return;
    mnav.classList.toggle('is-open', state);
    mnav.setAttribute('aria-hidden', state ? 'false' : 'true');
    syncLock();
    burger && burger.setAttribute('aria-expanded', state ? 'true' : 'false');
  }
  burger && burger.addEventListener('click', function () { mnavToggle(true); });
  if (mnav) {
    $('.sd-mnav__close', mnav).addEventListener('click', function () { mnavToggle(false); });
    $$('.sd-mnav__toggle', mnav).forEach(function (b) {
      b.addEventListener('click', function () {
        var li = b.closest('.sd-mnav__item'), sub = $('.sd-mnav__sub', li), o = li.classList.toggle('is-open');
        b.setAttribute('aria-expanded', o ? 'true' : 'false');
        sub.style.maxHeight = o ? sub.scrollHeight + 'px' : null;
      });
    });
    desktop.addEventListener && desktop.addEventListener('change', function (e) { if (e.matches) mnavToggle(false); });
  }

  /* ---------- Модалка запису ---------- */
  var modal = $('#sdModal'), modalLast = null, modalTimer;
  function modalOpen(opts) {
    if (!modal) return;
    opts = opts || {};
    clearTimeout(modalTimer);
    modalLast = doc.activeElement;
    var f = $('form', modal);
    resetForm(f);
    var sel = $('select[name="service"]', f);
    if (sel) sel.value = opts.service || '';
    if (sel && opts.service && sel.value !== opts.service) { sel.selectedIndex = 0; }
    fillEstimate(f, opts.est);
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    modal.scrollTop = 0;
    void modal.offsetWidth;
    modal.classList.add('is-open');
    syncLock();
    modalTimer = setTimeout(function () {
      var inp = $('input[name="phone"]', modal);
      if (inp && win.matchMedia('(min-width: 768px)').matches) inp.focus({ preventScroll: true });
    }, 260);
    track('sd_modal_open', { service: opts.service || '' });
  }
  function modalClose() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    syncLock();
    modalTimer = setTimeout(function () { modal.hidden = true; }, 320);
    modalLast && modalLast.focus && modalLast.focus({ preventScroll: true });
  }
  if (modal) {
    $$('[data-modal-close]', modal).forEach(function (el) { el.addEventListener('click', modalClose); });
    doc.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') return modalClose();
      if (e.key === 'Tab') {
        var f = $$('a[href],button:not([disabled]),input:not([type="hidden"]):not(.sd-hp),select,textarea', modal).filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && doc.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && doc.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* ---------- Делегування кліків ---------- */
  function scrollToEl(el) {
    if (lenis) { lenis.scrollTo(el, { offset: -headerOffset(), duration: 1.2 }); return; }
    var top = el.getBoundingClientRect().top + (win.pageYOffset || html.scrollTop) - headerOffset();
    win.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a,button') : null;
    if (!a) return;
    if (a.hasAttribute('data-modal')) {
      e.preventDefault();
      mnavToggle(false);
      if (a.hasAttribute('data-modal-est')) drawerToggle(false);
      header && header.classList.remove('is-mega');
      modalOpen({ service: a.getAttribute('data-service'), est: true });
      return;
    }
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) track('sd_contact_click', { channel: 'phone' });
    else if (/t\.me|viber:|wa\.me/.test(href)) track('sd_contact_click', { channel: /t\.me/.test(href) ? 'telegram' : /viber/.test(href) ? 'viber' : 'whatsapp' });
    if (a.tagName === 'A' && href.charAt(0) === '#' && href.length > 1) {
      var el = null;
      try { el = doc.querySelector(href); } catch (err) { el = null; }
      if (el) { e.preventDefault(); mnavToggle(false); scrollToEl(el); }
    }
  });

  /* ---------- Форми ---------- */
  function phoneDigits(v) {
    var d = v.replace(/\D/g, '');
    if (d.indexOf('380') === 0) d = d.slice(2);
    else if (d.indexOf('80') === 0 && d.length > 10) d = d.slice(1);
    if (d && d.charAt(0) !== '0') d = '0' + d;
    return d.slice(0, 10);
  }
  function phoneMask(d) {
    var out = '+38 (' + d.slice(0, 3);
    if (d.length >= 3) out += ') ' + d.slice(3, 6);
    if (d.length >= 6) out += '-' + d.slice(6, 8);
    if (d.length >= 8) out += '-' + d.slice(8, 10);
    return d.length ? out : '';
  }
  $$('[data-phone]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      var d = phoneDigits(inp.value);
      inp.value = phoneMask(d);
      inp.closest('.sd-field').classList.remove('is-error');
    });
    inp.addEventListener('focus', function () { if (!inp.value) inp.value = '+38 ('; });
    inp.addEventListener('blur', function () { if (inp.value === '+38 (') inp.value = ''; });
  });
  function resetForm(f) {
    if (!f) return;
    var ok = $('.sd-form__ok', f);
    if (ok && !ok.hidden) { ok.hidden = true; f.reset(); }
  }
  function fillEstimate(f, on) {
    var inp = $('[data-form-est]', f), view = $('[data-form-est-view]', f);
    if (!inp) return;
    var ids = on ? est.get() : [];
    if (!ids.length) { inp.value = ''; if (view) view.hidden = true; return; }
    inp.value = estText(ids);
    if (view) {
      view.innerHTML = '<b>Кошторис (' + ids.length + '):</b>' + ids.map(function (id) { return PRICES[id] ? PRICES[id][0] : ''; }).join('; ') + ' — <b style="display:inline">' + estTotal(ids) + '</b>';
      view.hidden = false;
    }
  }
  $$('[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.website && f.website.value) return; // антиспам
      var phone = $('input[name="phone"]', f), d = phoneDigits(phone.value);
      if (d.length !== 10) { phone.closest('.sd-field').classList.add('is-error'); phone.focus(); return; }
      var btnEl = $('.sd-form__submit', f); btnEl.disabled = true;
      var data = new FormData(f);
      data.set('phone', phoneMask(d));
      data.set('url', location.href);
      // Підключення на бекенді: задайте window.SD_FORM_ENDPOINT (WordPress: admin-ajax / REST / CF7) —
      // туди піде POST із полями name, phone, service, comment, estimate, page, url.
      var done = function () {
        btnEl.disabled = false;
        $('.sd-form__ok', f).hidden = false;
        track('generate_lead', { form: data.get('page') || '', service: data.get('service') || '' });
      };
      if (win.SD_FORM_ENDPOINT) {
        fetch(win.SD_FORM_ENDPOINT, { method: 'POST', body: data }).then(done, function () { btnEl.disabled = false; alert('Не вдалося надіслати. Зателефонуйте нам: ' + (SITE.phone || '')); });
      } else { setTimeout(done, 500); }
    });
  });

  /* ---------- Акордеон ---------- */
  $$('.sd-acc').forEach(function (acc) {
    var b = $('.sd-acc__btn', acc), p = $('.sd-acc__panel', acc);
    b.addEventListener('click', function () {
      var o = acc.classList.toggle('is-open');
      b.setAttribute('aria-expanded', o ? 'true' : 'false');
      p.style.maxHeight = o ? p.scrollHeight + 'px' : null;
    });
  });

  /* ---------- Картки, що «темніють» за курсором ---------- */
  $$('[data-rules],[data-hovercards]').forEach(function (list) {
    var cards = $$('.sd-rule,.sd-card', list);
    cards.forEach(function (c) {
      var set = function () { cards.forEach(function (x) { x.classList.toggle('is-active', x === c); }); };
      c.addEventListener('mouseenter', set);
      c.addEventListener('focusin', set);
    });
  });

  /* ---------- Етапи: sticky-номер ---------- */
  $$('[data-steps]').forEach(function (sec) {
    var items = $$('.sd-step', sec), num = $('[data-steps-num]', sec), cur = $('[data-steps-cur]', sec), bar = $('[data-steps-bar]', sec), last = -1;
    if (!items.length) return;
    function set(i) {
      if (i === last) return; last = i;
      var n = items[i].getAttribute('data-n');
      items.forEach(function (it, k) { it.classList.toggle('is-active', k === i); it.classList.toggle('is-past', k < i); });
      if (num && num.textContent !== n) { num.classList.remove('is-swap'); void num.offsetWidth; num.textContent = n; num.classList.add('is-swap'); }
      if (cur) cur.textContent = n;
      if (bar) bar.style.width = ((i + 1) / items.length * 100) + '%';
    }
    function check() {
      var mid = win.innerHeight * 0.5, best = 0, bd = Infinity;
      items.forEach(function (it, k) { var r = it.getBoundingClientRect(), dd = Math.abs(r.top + r.height / 2 - mid); if (dd < bd) { bd = dd; best = k; } });
      set(best);
    }
    win.addEventListener('scroll', function () { requestAnimationFrame(check); }, { passive: true });
    win.addEventListener('resize', check);
    check();
  });

  /* ---------- Цитата: слова проявляються ---------- */
  $$('[data-words]').forEach(function (q) {
    var words = [];
    (function wrap(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var frag = doc.createDocumentFragment();
          ch.nodeValue.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(doc.createTextNode(part)); return; }
            var sp = doc.createElement('span'); sp.className = 'sd-w'; sp.textContent = part; words.push(sp); frag.appendChild(sp);
          });
          ch.parentNode.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) wrap(ch);
      });
    })(q);
    if (reduce) { words.forEach(function (w) { w.classList.add('is-on'); }); return; }
    function upd() {
      var r = q.getBoundingClientRect(), vh = win.innerHeight;
      var p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
      var n = Math.round(p * words.length);
      words.forEach(function (w, k) { w.classList.toggle('is-on', k < n); });
    }
    win.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
    win.addEventListener('resize', upd);
    upd();
  });

  /* ---------- Шестерні обертаються (час + прокрутка) ---------- */
  var gears = $$('.sd-hero__gear,.sd-phero__gear,.sd-gal__gear'), visible = [];
  if (gears.length && !reduce && 'IntersectionObserver' in win) {
    var gio = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        var i = visible.indexOf(x.target);
        if (x.isIntersecting && i < 0) visible.push(x.target);
        if (!x.isIntersecting && i > -1) visible.splice(i, 1);
      });
    });
    gears.forEach(function (g) { gio.observe(g); });
    (function loop(t) {
      if (visible.length) {
        var rot = (t * 0.004 + (win.pageYOffset || 0) * 0.08) % 360;
        visible.forEach(function (g, k) { g.style.setProperty('--rot', (k % 2 ? -rot : rot).toFixed(2) + 'deg'); });
      }
      requestAnimationFrame(loop);
    })(0);
  }

  /* ---------- Поява, лічильники, сканер, карта ---------- */
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count')), t0 = null, dur = 1400;
    if (reduce || !to) return;
    (function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  function runScan(el) {
    el.classList.add('is-run');
    setTimeout(function () {
      el.classList.add('is-done');
      var st = $('[data-scan-state]', el); if (st) st.textContent = 'Готово';
    }, reduce ? 0 : 2900);
  }
  var reveal = $$('[data-reveal]'), counts = $$('[data-count]'), scans = $$('[data-scan]'), maps = $$('iframe[data-src]');
  if ('IntersectionObserver' in win) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var el = x.target;
        if (el.hasAttribute('data-count')) countUp(el);
        else if (el.hasAttribute('data-scan')) runScan(el);
        else if (el.hasAttribute('data-src')) { el.src = el.getAttribute('data-src'); el.removeAttribute('data-src'); }
        else el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveal.concat(counts, scans).forEach(function (el) { io.observe(el); });
    var mio = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.src = x.target.getAttribute('data-src'); x.target.removeAttribute('data-src'); mio.unobserve(x.target); } }); }, { rootMargin: '400px 0px' });
    maps.forEach(function (m) { mio.observe(m); });
  } else {
    reveal.forEach(function (el) { el.classList.add('is-in'); });
    scans.forEach(runScan);
    maps.forEach(function (m) { m.src = m.getAttribute('data-src'); });
  }

  /* ---------- «Що з авто?» ---------- */
  $$('[data-doctor]').forEach(function (box) {
    var tabs = $$('[data-doctor-tab]', box);
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        var id = t.getAttribute('data-doctor-tab');
        tabs.forEach(function (x) { var on = x === t; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
        $$('.sd-doctor__panel', box).forEach(function (p) { var on = p.id === 'doc-' + id; p.hidden = !on; p.classList.toggle('is-active', on); });
        track('sd_symptom', { symptom: id });
        if (!desktop.matches) { var p = $('#doc-' + id); p && scrollToEl(p); }
      });
    });
  });

  /* ---------- Відкрито / зачинено (час Києва) ---------- */
  (function () {
    var els = $$('[data-open-status]'), h = SITE.hours;
    if (!els.length || !h) return;
    var now;
    try { now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Kyiv' })); } catch (e) { now = new Date(); }
    var day = now.getDay(), hr = now.getHours() + now.getMinutes() / 60, open = h.days.indexOf(day) > -1 && hr >= h.open && hr < h.close, text;
    if (open) text = 'Відчинено до ' + h.close + ':00';
    else {
      var today = h.days.indexOf(day) > -1 && hr < h.open;
      var next = today ? day : (function () { for (var i = 1; i < 8; i++) { var d = (day + i) % 7; if (h.days.indexOf(d) > -1) return d; } })();
      var names = ['у неділю', 'у понеділок', 'у вівторок', 'у середу', 'у четвер', 'у пʼятницю', 'у суботу'];
      text = 'Зачинено · відкриємо ' + (today ? 'сьогодні' : next === (day + 1) % 7 ? 'завтра' : names[next]) + ' о ' + h.open + ':00';
    }
    els.forEach(function (el) { el.textContent = text; el.classList.toggle('is-open', open); });
  })();

  /* ================================================================
     КОШТОРИС
     ================================================================ */
  var KEY = 'sd-estimate';
  var est = {
    get: function () { try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.filter(function (id) { return PRICES[id]; }) : []; } catch (e) { return est._mem || []; } },
    set: function (ids) { est._mem = ids; try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) { } render(); },
    toggle: function (id) { var ids = est.get(), i = ids.indexOf(id); if (i > -1) ids.splice(i, 1); else ids.push(id); est.set(ids); return i < 0; }
  };
  function estSum(ids) { return ids.reduce(function (s, id) { var v = PRICES[id] && PRICES[id][2]; return s + (v || 0); }, 0); }
  function estTotal(ids) {
    var sum = estSum(ids), hasNull = ids.some(function (id) { return PRICES[id] && PRICES[id][2] == null; });
    return sum ? 'від ' + fmt(sum) + '\u00a0грн' + (hasNull ? ' +' : '') : 'за запитом';
  }
  function estText(ids) {
    return 'Кошторис Speed Department:\n' + ids.map(function (id, k) { var p = PRICES[id]; return (k + 1) + '. ' + p[0] + ' — ' + p[1]; }).join('\n') + '\nРазом за роботи: ' + estTotal(ids);
  }
  var estBtn = $('[data-est-open]'), drawer = $('#sdEst');
  function render() {
    var ids = est.get();
    $$('[data-add]').forEach(function (b) {
      var on = ids.indexOf(b.getAttribute('data-add')) > -1;
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.title = on ? 'Прибрати з кошторису' : 'Додати до кошторису';
    });
    $$('[data-est]').forEach(function (box) {
      var list = $('[data-est-list]', box);
      $('[data-est-empty]', box).hidden = ids.length > 0;
      $('[data-est-foot]', box).hidden = !ids.length;
      list.innerHTML = ids.map(function (id) {
        var p = PRICES[id];
        return '<li class="sd-est__item"><span>' + p[0] + '<small>' + p[3] + '</small></span><b>' + p[1] + '</b><button type="button" class="sd-est__rm" data-est-rm="' + id + '" aria-label="Прибрати">' +
          '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></li>';
      }).join('');
      $$('[data-est-total]', box).forEach(function (t) { t.textContent = estTotal(ids); });
      var wa = $('[data-est-wa]', box); if (wa) wa.href = (SITE.whatsapp || 'https://wa.me/') + '?text=' + encodeURIComponent(estText(ids));
    });
    if (estBtn) {
      estBtn.hidden = !ids.length;
      $('[data-est-count]', estBtn).textContent = ids.length;
      $('[data-est-total]', estBtn).textContent = estTotal(ids);
    }
    if (!ids.length) drawerToggle(false);
  }
  function drawerToggle(state) {
    if (!drawer) return;
    if (state === drawer.classList.contains('is-open')) return;
    drawer.classList.toggle('is-open', state);
    drawer.setAttribute('aria-hidden', state ? 'false' : 'true');
    syncLock();
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    var add = t.closest('[data-add]');
    if (add) {
      var added = est.toggle(add.getAttribute('data-add'));
      add.classList.remove('is-pop'); void add.offsetWidth; add.classList.add('is-pop');
      if (estBtn && added) { estBtn.classList.remove('is-bump'); void estBtn.offsetWidth; estBtn.classList.add('is-bump'); }
      if (added) track('sd_estimate_add', { item: add.getAttribute('data-add') });
      return;
    }
    var rm = t.closest('[data-est-rm]');
    if (rm) { est.toggle(rm.getAttribute('data-est-rm')); return; }
    if (t.closest('[data-est-clear]')) { est.set([]); return; }
    if (t.closest('[data-est-open]')) { drawerToggle(true); return; }
    if (t.closest('[data-est-close]')) { drawerToggle(false); return; }
    if (t.closest('[data-est-wa]')) track('sd_estimate_send', { channel: 'whatsapp', items: est.get().length });
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') drawerToggle(false); });
  win.addEventListener('storage', function (e) { if (e.key === KEY) render(); });
  render();

  /* ---------- Пошук по прайсу ---------- */
  var search = $('[data-psearch]');
  if (search) {
    var rows = $$('[data-prow]'), groups = $$('[data-pgroup]'), none = $('[data-psearch-none]');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase(), any = false;
      rows.forEach(function (r) { var hit = !q || r.getAttribute('data-search').indexOf(q) > -1; r.classList.toggle('is-hidden', !hit); if (hit) any = true; });
      groups.forEach(function (g) { g.classList.toggle('is-empty', !$$('[data-prow]:not(.is-hidden)', g).length); });
      if (none) none.hidden = any;
    });
    // підсвічування активного розділу
    var tabs = $$('.sd-psearch__tabs a');
    if ('IntersectionObserver' in win && tabs.length) {
      var tio = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) tabs.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + x.target.id); }); });
      }, { rootMargin: '-40% 0px -55% 0px' });
      groups.forEach(function (g) { tio.observe(g); });
    }
  }
})();
