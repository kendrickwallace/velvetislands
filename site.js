// Velvet Islands. One small script for every page; no libraries.
{
  // true only in the private preview, where forms and downloads can't work.
  const PREVIEW = false;

  const $ = (id) => document.getElementById(id);
  const all = (s) => [...document.querySelectorAll(s)];

  // ---- After Payhip's checkout, people come back to us, on whichever address they started from
  const buyLinks = (doc) => doc.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="https://payhip.com/buy"]');
    if (!a) return;
    const to = new URL(a.href);
    to.searchParams.set('success_url', location.origin + (to.searchParams.get('link') === 'TCUyF' ? '/free-lesson.html?lesson=open' : '/thank-you.html'));
    a.href = to;
  }, true);
  buyLinks(document);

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
      frame.onload = () => { buyLinks(frame.contentDocument); frame.contentWindow.focus(); };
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
    addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    addEventListener('message', (e) => { if (e.source === frame.contentWindow && e.data === 'close-reader') close(); });
  }

  // ---- The detailed descriptions open over the page. Each is also a page of its own, used if anything fails here
  let sheet = null;
  document.addEventListener('click', async (e) => {
    const a = e.target.closest('a[data-details]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !window.HTMLDialogElement) return;
    e.preventDefault();
    try {
      const r = await fetch(a.href);
      const text = r.ok && new DOMParser().parseFromString(await r.text(), 'text/html').querySelector('.details');
      if (!text) throw new Error(r.status);
      if (!sheet) {
        sheet = document.createElement('dialog');
        sheet.id = 'details';
        sheet.setAttribute('aria-labelledby', 'details-title');
        sheet.innerHTML = '<div class="bar"><b id="details-title"></b><button type="button">Close</button></div><div class="scroll" tabindex="0"></div>';
        document.body.append(sheet);
        sheet.querySelector('button').addEventListener('click', () => sheet.close());
        sheet.addEventListener('click', (c) => { if (c.target === sheet) sheet.close(); });
        sheet.addEventListener('close', () => { document.body.style.overflow = ''; });
      }
      const box = sheet.querySelector('.scroll');
      sheet.querySelector('b').textContent = a.dataset.details;
      box.replaceChildren(document.adoptNode(text));
      if (!sheet.open) sheet.showModal();
      document.body.style.overflow = 'hidden';
      box.scrollTop = 0;
      box.focus({ preventScroll: true });
    } catch {
      location.href = a.href;
    }
  });

  // ---- The free lesson opens when someone comes back from its Payhip checkout, and stays open in that browser
  const KEY = 'velvet-islands-lesson';
  if ($('lesson-get')) {
    const back = new URLSearchParams(location.search).get('lesson') === 'open';
    let before = false;
    try {
      if (back) localStorage.setItem(KEY, '1');
      before = !!localStorage.getItem(KEY);
    } catch { /* storage is off: the lesson still opens this time */ }
    if (back || before) {
      $('lesson-get').hidden = $('lesson-intro').hidden = true;
      $('lesson-open').hidden = false;
    }
    if (back) {
      history.replaceState(null, '', location.pathname);
      $('lesson-open').scrollIntoView({ block: 'center' });
    }
  }

  // ---- The community form: Netlify saves the address, then the page says thank you
  for (const form of all('[data-signup]')) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = form.querySelector('[type=submit]');
    const error = form.querySelector('[data-error]');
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
      form.hidden = true;
      form.parentElement.querySelector('[data-done]').hidden = false;
    } catch {
      error.textContent = "That didn't go through. Please try again, or write to info@velvetislands.com.";
      error.hidden = false;
    }
    button.disabled = false;
  });
}
