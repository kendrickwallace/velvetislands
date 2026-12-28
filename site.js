// Velvet Islands. One small script for every page; no libraries.
{
  // The course's Payhip link. While this is empty, the buy buttons say that checkout opens soon.
  const CHECKOUT = '';
  // true only in the private preview, where forms and downloads can't work.
  const PREVIEW = false;

  const $ = (id) => document.getElementById(id);
  const all = (s) => [...document.querySelectorAll(s)];

  // ---- Buttons whose destination isn't ready show the note beside or below them
  const say = (b) => {
    const p = b.parentElement.querySelector('[data-status]') || b.closest('section').querySelector('[data-status]');
    if (p) p.hidden = false;
  };
  for (const b of all('[data-buy]')) b.addEventListener('click', () => { if (CHECKOUT) location.href = CHECKOUT; else say(b); });
  for (const b of all('[data-say]')) b.addEventListener('click', () => say(b));

  // ---- Animations start by themselves, unless the visitor prefers less motion
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const b of all('[data-toggle]')) {
    const v = b.parentElement.querySelector('video');
    const text = b.querySelector('span') || b;
    const label = () => {
      text.textContent = v.paused ? b.dataset.toggle : 'Pause';
      if (b.dataset.of) b.setAttribute('aria-label', text.textContent + ' ' + b.dataset.of);
    };
    for (const e of ['play', 'pause', 'ended']) v.addEventListener(e, label);
    b.addEventListener('click', () => { if (v.paused) v.play().catch(() => {}); else v.pause(); });
    v.muted = true;
    if (!still) v.play().catch(() => {});
    label();
  }

  // ---- Community: filter by topic
  for (const b of all('.topic')) b.addEventListener('click', () => {
    for (const o of all('.topic')) o.setAttribute('aria-pressed', o === b);
    for (const p of all('[data-post]')) p.hidden = b.dataset.topic !== 'All' && p.dataset.post !== b.dataset.topic;
  });

  // ---- The page-turning reader, over the page
  const reader = $('reader');
  if (reader) {
    const frame = $('reader-frame');
    let from = null;
    const behind = () => [...reader.parentElement.children].filter((n) => n !== reader && n.tagName !== 'SCRIPT');
    const open = (b) => {
      from = b;
      $('reader-title').textContent = b.dataset.title;
      reader.hidden = false;
      for (const n of behind()) n.inert = true;
      document.body.style.overflow = 'hidden';
      frame.onload = () => frame.contentWindow.focus();
      frame.src = 'reader/reader-' + b.dataset.read + '.html';
    };
    const close = () => {
      if (reader.hidden) return;
      reader.hidden = true;
      for (const n of behind()) n.inert = false;
      document.body.style.overflow = '';
      frame.onload = null;
      frame.removeAttribute('src');
      if (from) from.focus();
    };
    for (const b of all('[data-read]')) b.addEventListener('click', () => open(b));
    $('reader-close').addEventListener('click', close);
    reader.querySelector('a').addEventListener('click', close);
    addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    addEventListener('message', (e) => { if (e.source === frame.contentWindow && e.data === 'close-reader') close(); });
  }

  // ---- Free lesson: Netlify saves the email address, then the lesson opens
  const form = $('lesson-form');
  if (form) {
    const KEY = 'velvet-islands-lesson';
    const unlock = () => { form.hidden = $('lesson-intro').hidden = true; $('lesson-open').hidden = false; };
    try { if (localStorage.getItem(KEY)) unlock(); } catch { /* storage is off: ask again next time */ }
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const button = form.querySelector('[type=submit]');
      const error = $('form-error');
      error.hidden = true;
      button.disabled = true;
      try {
        if (!PREVIEW) {
          const r = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(new FormData(form)).toString(),
          });
          if (!r.ok) throw new Error(r.status);
        }
        try { localStorage.setItem(KEY, '1'); } catch { /* fine without it */ }
        unlock();
        $('lesson-open').querySelector('button').focus();
      } catch {
        error.textContent = "That didn't go through. Please try again, or write to info@velvetislands.com.";
        error.hidden = false;
      }
      button.disabled = false;
    });
  }
}
