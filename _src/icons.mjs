// Лінійні іконки 24×24, колір — currentColor.
const s = (body, extra = '') =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${body}</svg>`;

export const icons = {
  suspension: s('<path d="M7 3h10M7 21h10M12 3v2.4M12 18.6V21"/><path d="M12 5.4l5 1.7-10 3.2 10 3.2-10 3.2 5 1.9"/>'),
  snow: s('<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2M4 10.5l3.5-.5-1-3.3M20 13.5l-3.5.5 1 3.3M4 13.5l3.5.5-1 3.3M20 10.5l-3.5-.5 1-3.3"/>'),
  brake: s('<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="2.5"/><path d="M15.5 4.6A9.5 9.5 0 0 1 21 11"/><path d="M14 2.8a11 11 0 0 1 8.2 7.4"/>'),
  bolt: s('<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>'),
  scan: s('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M5 11h3l2-4 3 7 2-3h4M8 21h8M12 17v4"/>'),
  oil: s('<path d="M12 3s6 6.4 6 10.5A6 6 0 0 1 6 13.5C6 9.4 12 3 12 3z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>'),
  smoke: s('<path d="M4 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2"/><path d="M6 13c0-2 2-2 2-4s-2-2-2-4M12 13c0-2 2-2 2-4s-2-2-2-4M18 13c0-2 2-2 2-4s-2-2-2-4"/>'),
  heat: s('<path d="M14 14.8V4a2 2 0 1 0-4 0v10.8a4 4 0 1 0 4 0z"/><path d="M12 9v8"/><path d="M18 6h3M18 10h3M3 6h3M3 10h3"/>'),
  chip: s('<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'),
  body: s('<path d="M3 16v-3l2-5h9l4 4h2a2 2 0 0 1 2 2v2h-2"/><path d="M3 16h2M9 16h6"/><circle cx="7" cy="16.5" r="2"/><circle cx="17" cy="16.5" r="2"/><path d="M6.5 8 6 12h11"/>'),
  phone: s('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  telegram: s('<path d="m21.5 3.5-19 7.3c-.7.3-.7 1.3.1 1.5l4.9 1.5 1.8 5.8c.2.7 1.1.9 1.6.3l2.7-2.6 4.9 3.6c.6.4 1.4.1 1.6-.6l3.3-15.4c.2-.9-.6-1.6-1.4-1.3z"/><path d="m7.5 13.8 10-6.3-7.6 8"/>'),
  viber: s('<path d="M12 2.5c5 0 8.5 1.6 8.5 7.8 0 6.2-3.5 7.8-8.5 7.8-.8 0-1.6 0-2.3-.1L6 21v-3.6C4 16.2 3.5 14 3.5 10.3c0-6.2 3.5-7.8 8.5-7.8z"/><path d="M8.6 7.6c.3-.3.8-.2 1 .1l.7 1.2c.2.3.1.7-.1.9l-.4.4c.4.9 1.1 1.6 2 2l.4-.4c.2-.2.6-.3.9-.1l1.2.7c.3.2.4.7.1 1-.5.7-1.4 1-2.2.6a7 7 0 0 1-4.1-4.1c-.3-.8 0-1.7.5-2.3z"/><path d="M13 5.6a4 4 0 0 1 3.4 3.4M13.2 7.6a2 2 0 0 1 1.3 1.3"/>'),
  whatsapp: s('<path d="M3.5 20.5 5 16.3A8.5 8.5 0 1 1 8 19.2l-4.5 1.3z"/><path d="M9 8.3c.3-.4.8-.4 1 0l.8 1.5c.1.3 0 .6-.2.8l-.4.5c.5 1 1.4 1.9 2.5 2.4l.5-.4c.2-.2.5-.3.8-.1l1.4.8c.4.2.4.7.1 1-.6.6-1.4.9-2.2.6A7 7 0 0 1 8.6 11c-.3-.9 0-1.9.4-2.7z"/>'),
  pin: s('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),
  clock: s('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  mail: s('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  arrow: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowUp: s('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  plus: s('<path d="M12 5v14M5 12h14"/>'),
  minus: s('<path d="M5 12h14"/>'),
  check: s('<path d="M20 6 9 17l-5-5"/>'),
  close: s('<path d="M18 6 6 18M6 6l12 12"/>'),
  chevron: s('<path d="m6 9 6 6 6-6"/>'),
  search: s('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  star: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
  list: s('<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>'),
  gift: s('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>'),
};

// Шестерня (мотив логотипа) — генерується програмно.
export function gearPath(cx, cy, rOuter, rInner, teeth, toothW = 0.42) {
  const pts = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const a1 = a - step * toothW / 2, a2 = a + step * toothW / 2;
    const b1 = a - step * (toothW / 2 + 0.12), b2 = a + step * (toothW / 2 + 0.12);
    const p = (r, ang) => `${(cx + r * Math.cos(ang)).toFixed(2)} ${(cy + r * Math.sin(ang)).toFixed(2)}`;
    pts.push(`${i === 0 ? 'M' : 'L'}${p(rInner, b1)}`, `L${p(rOuter, a1)}`, `L${p(rOuter, a2)}`, `L${p(rInner, b2)}`);
    const next = a + step - step * (toothW / 2 + 0.12);
    pts.push(`A${rInner} ${rInner} 0 0 1 ${p(rInner, next)}`);
  }
  return pts.join(' ') + 'Z';
}
