/* COSMOSWORKS 2026 interactions. No dependencies. Every block is optional: it only runs when its markup exists. */
window.c26 = 1; // tells the inline guard in <head> that this file arrived
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const hover = matchMedia('(hover: hover)');
const smooth = () => (calm.matches ? 'auto' : 'smooth');

/* header: solid after the first scroll, hides going down, returns going up */
const hd = $('[data-hd]');
if (hd) {
  let last = scrollY, tick = false;
  const run = () => {
    const y = Math.max(0, scrollY);
    hd.classList.toggle('is-solid', y > 24);
    if (Math.abs(y - last) > 6 || y < 200) {
      const up = y > last && y > 420 && !hd.classList.contains('is-open') && !hd.contains(document.activeElement);
      hd.classList.toggle('is-up', up);
      root.classList.toggle('hd-on', !up);
      last = y;
    }
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
}

/* product menu */
for (const drop of $$('[data-drop]')) {
  const btn = $('button', drop);
  let timer;
  const set = (open) => {
    clearTimeout(timer);
    drop.classList.toggle('is-open', open);
    hd.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', (e) => set(e.detail === 0 || !hover.matches ? btn.getAttribute('aria-expanded') !== 'true' : true));
  drop.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(set, 90, true); } });
  drop.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(set, 180, false); } });
  drop.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
  drop.addEventListener('focusout', (e) => { if (e.relatedTarget && !drop.contains(e.relatedTarget)) set(false); });
  document.addEventListener('pointerdown', (e) => { if (!drop.contains(e.target)) set(false); });
}

/* phone menu */
const burger = $('[data-burger]'), mnav = $('[data-mnav]');
if (burger && mnav) {
  const set = (open) => {
    mnav.classList.toggle('is-open', open);
    hd.classList.toggle('is-open', open);
    root.classList.toggle('is-locked', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', burger.dataset[open ? 'close' : 'open']);
    mnav.inert = !open;
    $$('main,footer').forEach((el) => { el.inert = open; });
  };
  mnav.inert = true;
  burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
  mnav.addEventListener('click', (e) => { if (e.target.closest('a,button')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('is-open')) { set(false); burger.focus(); } });
  matchMedia('(min-width:1101px)').addEventListener('change', (e) => { if (e.matches) set(false); });
}

/* background films: defer past LCP/load, skip on slow/save-data links, play only while visible */
const films = $$('video[data-film]');
if (films.length) {
  const conn = navigator.connection;
  const lite = conn?.saveData || ['slow-2g', '2g', '3g'].includes(conn?.effectiveType);
  const small = matchMedia('(max-width:760px)').matches;
  if (!lite && !calm.matches) {
    const io = new IntersectionObserver((list) => {
      for (const { target: v, isIntersecting: on } of list) {
        clearTimeout(v.hold);
        if (!on || calm.matches) { v.pause(); continue; }
        const run = () => {
          if (!v.src) { v.src = (small && v.dataset.filmM) || v.dataset.film; v.addEventListener('playing', () => v.classList.add('is-on'), { once: true }); }
          v.play().catch(() => {});
        };
        /* the first screen shows its still picture for a moment before the film fades in */
        if (!v.src && v.closest('.hero')) v.hold = setTimeout(run, small ? 4000 : 2600); else run();
      }
    }, { rootMargin: '160px 0px' });
    const start = () => {
      films.forEach((v) => io.observe(v));
      document.addEventListener('visibilitychange', () => films.forEach((v) => {
        if (document.hidden) v.pause();
        else { io.unobserve(v); io.observe(v); }
      }));
    };
    const kick = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 600));
    if (document.readyState === 'complete') kick();
    else addEventListener('load', kick, { once: true });
  }
}

/* sections ease in once */
const rise = $$('.rise');
if (rise.length) {
  const io = new IntersectionObserver((list) => {
    for (const e of list) if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -4% 0px' });
  rise.forEach((el) => io.observe(el));
}

/* swipeable tracks: model stage and owner stories */
for (const box of $$('[data-swipe]')) {
  const track = $('[data-track]', box), slides = [...track.children], picks = $$('[data-go]', box);
  const prev = $('[data-prev]', box), next = $('[data-next]', box);
  let now = 0, aim = null; /* aim: where a click is still sliding to, so quick clicks are not lost */
  const mark = (i) => {
    now = i;
    picks.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.go === i)));
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === slides.length - 1;
    const strip = picks[i]?.parentElement;
    if (strip && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: picks[i].offsetLeft - strip.clientWidth / 2, behavior: smooth() });
  };
  const go = (i) => {
    const n = Math.max(0, Math.min(slides.length - 1, i));
    const left = Math.min(slides[n].offsetLeft - slides[0].offsetLeft, track.scrollWidth - track.clientWidth);
    aim = { left, until: performance.now() + 1500 };
    track.scrollTo({ left, behavior: smooth() });
    mark(n);
  };
  let wait;
  const settle = () => {
    const x = track.scrollLeft, end = x + track.clientWidth >= track.scrollWidth - 4;
    if (aim) {
      const there = Math.abs(x - aim.left) <= 4;
      if (!there && performance.now() < aim.until) { wait = setTimeout(settle, 90); return; }
      aim = null;
      if (there) return;
    }
    let best = 0, gap = Infinity;
    slides.forEach((s, i) => { const d = Math.abs(s.offsetLeft - slides[0].offsetLeft - x); if (d < gap) { gap = d; best = i; } });
    mark(end && slides.length > 3 ? Math.max(best, now === slides.length - 1 ? now : best) : best);
  };
  track.addEventListener('scroll', () => { clearTimeout(wait); wait = setTimeout(settle, 90); }, { passive: true });
  ['pointerdown', 'touchstart', 'wheel'].forEach((t) => track.addEventListener(t, () => { aim = null; }, { passive: true }));
  picks.forEach((b) => b.addEventListener('click', () => go(+b.dataset.go)));
  prev?.addEventListener('click', () => go(now - 1));
  next?.addEventListener('click', () => go(now + 1));
  track.addEventListener('keydown', (e) => {
    if (e.target === track && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); go(now + (e.key === 'ArrowRight' ? 1 : -1)); }
  });
  mark(0);
}

/* colour viewer */
for (const cv of $$('[data-colors]')) {
  const main = $('[data-main]', cv), name = $('[data-name]', cv), opts = $$('[data-src]', cv);
  const load = (b) => { const i = new Image(); i.srcset = b.dataset.srcset || ''; i.sizes = main.sizes; i.src = b.dataset.src; return i; };
  opts.forEach((b) => {
    b.addEventListener('pointerenter', () => load(b), { once: true });
    b.addEventListener('click', () => {
      opts.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      name.textContent = b.dataset.label;
      const swap = () => {
        if (b.getAttribute('aria-pressed') !== 'true') return;
        main.srcset = b.dataset.srcset || ''; main.src = b.dataset.src; main.alt = b.dataset.label;
        if (!calm.matches) main.animate([{ opacity: 0.15, transform: 'translateX(1.6%)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' });
      };
      load(b).decode().then(swap, swap);
    });
  });
}

/* size finder: reads the ranges already printed in the geometry table */
for (const fit of $$('[data-fit]')) {
  const input = $('input', fit), out = $('output', fit), say = $('[data-say]', fit), items = $$('[data-min]', fit);
  const table = $(`#${fit.dataset.fit}`);
  const run = () => {
    const h = +input.value;
    out.textContent = `${h} cm`;
    const on = items.filter((li) => h >= +li.dataset.min && h <= +li.dataset.max);
    items.forEach((li) => li.classList.toggle('is-on', on.includes(li)));
    const names = on.map((li) => li.dataset.size);
    say.textContent = names.length === 0 ? fit.dataset.none : names.length === 1 ? fit.dataset.one.replace('%', names[0]) : fit.dataset.two.replace('%', names.join(' / '));
    if (table) $$('tr', table).forEach((tr) => [...tr.children].forEach((c, i) => c.classList.toggle('is-on', i > 0 && on.includes(items[i - 1]))));
  };
  input.addEventListener('input', run);
  run();
}

/* sticky section links on product pages */
const sub = $('[data-sub]');
if (sub) {
  const links = $$('nav a', sub), map = new Map(links.map((a) => [$(a.getAttribute('href')), a]));
  const io = new IntersectionObserver((list) => {
    for (const e of list) if (e.isIntersecting) links.forEach((a) => (a === map.get(e.target) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }, { rootMargin: '-35% 0px -60% 0px' });
  map.forEach((_, s) => s && io.observe(s));
  const top = $('.hero');
  if (top) new IntersectionObserver(([e]) => { if (e.isIntersecting) links.forEach((a) => a.removeAttribute('aria-current')); }).observe(top);
}
const bar = $('[data-bar]');
if (bar) {
  const hero = $('.hero'), buy = $('#purchase');
  let past = false, atBuy = false;
  const show = () => { const on = past && !atBuy; bar.classList.toggle('is-in', on); document.body.classList.toggle('bar-on', on); bar.inert = !on; };
  new IntersectionObserver(([e]) => { past = !e.isIntersecting; show(); }, { rootMargin: '-40% 0px 0px' }).observe(hero);
  if (buy) new IntersectionObserver(([e]) => { atBuy = e.isIntersecting; show(); }).observe(buy);
  show();
}

/* journal filter */
for (const box of $$('[data-filter-box]')) {
  const btns = $$('[data-filter]', box), grid = $('[data-grid]'), items = [...grid.children], none = $('[data-none]');
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    let shown = 0;
    items.forEach((el) => {
      const ok = b.dataset.filter === 'all' || el.dataset.kind === b.dataset.filter;
      el.hidden = !ok;
      el.classList.toggle('jr__lead', ok && shown === 0);
      if (ok) shown += 1;
    });
    if (none) none.hidden = shown > 0;
    if (!calm.matches) grid.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
  }));
}

/* reading progress */
const prog = $('[data-prog]');
if (prog) {
  const art = $('.prose');
  const run = () => {
    const r = art.getBoundingClientRect();
    prog.style.transform = `scaleX(${Math.max(0, Math.min(1, (innerHeight - r.top) / (r.height + innerHeight * 0.2)))})`;
  };
  addEventListener('scroll', () => requestAnimationFrame(run), { passive: true });
  run();
}

/* ride films: the cover is an ordinary link to Bilibili; here it plays in place. Nothing is requested from Bilibili before a click. */
for (const film of $$('[data-bili]')) {
  const frame = $('[data-frame]', film), out = $('[data-out]', film), picks = $$('button[data-bv]', film);
  const play = ({ bv, aid, cid, title }) => {
    const f = document.createElement('iframe');
    f.src = `https://player.bilibili.com/player.html?isOutside=true&aid=${aid}&bvid=${bv}&cid=${cid}&p=1&autoplay=1&danmaku=0&high_quality=1`;
    f.title = title;
    f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    f.allowFullscreen = true;
    frame.replaceChildren(f);
    const r = frame.getBoundingClientRect(), top = Math.max(72, (innerHeight - r.height) / 2);
    if (r.top < 72 || r.bottom > innerHeight) scrollBy({ top: r.top - top, behavior: calm.matches ? 'auto' : 'smooth' });
    f.focus({ preventScroll: true });
  };
  frame.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-bv]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    play(a.dataset);
  });
  picks.forEach((b) => b.addEventListener('click', () => {
    picks.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    if (out) out.href = b.dataset.href;
    play(b.dataset);
  }));
}

/* full-screen image viewer: arrows, arrow keys and swipes move between the page's pictures */
const zooms = $$('[data-zoom]');
if (zooms.length && 'HTMLDialogElement' in window) {
  const zh = !root.lang.startsWith('en'), box = document.createElement('dialog'), n = zooms.length;
  box.className = 'zoom';
  box.innerHTML = `<button type="button" aria-label="${zh ? '关闭大图' : 'Close image'}">×</button><img alt="">` + (n > 1 ? `<button type="button" data-step="-1" aria-label="${zh ? '上一张' : 'Previous image'}"></button><button type="button" data-step="1" aria-label="${zh ? '下一张' : 'Next image'}"></button><p></p>` : '');
  document.body.append(box);
  const big = $('img', box), note = $('p', box), full = (im) => im.dataset.zoom || im.currentSrc || im.src;
  let at = 0, x0 = null;
  const show = (i) => {
    at = (i + n) % n;
    big.src = full(zooms[at]);
    big.alt = zooms[at].alt;
    if (note) { note.textContent = `${at + 1} / ${n}${big.alt ? `\u2003${big.alt}` : ''}`; new Image().src = full(zooms[(at + 1) % n]); }
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) show(at + +b.dataset.step); else box.close(); });
  box.addEventListener('keydown', (e) => { if (n > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); show(at + (e.key === 'ArrowRight' ? 1 : -1)); } });
  box.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null || n < 2) return;
    const d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 48) { e.preventDefault(); show(at + (d < 0 ? 1 : -1)); }
    x0 = null;
  });
  zooms.forEach((im, i) => {
    im.tabIndex = 0;
    im.setAttribute('role', 'button');
    im.setAttribute('aria-label', `${zh ? '放大查看：' : 'Enlarge: '}${im.alt || (zh ? '图片' : 'image')}`);
    const open = () => { show(i); box.showModal(); };
    im.addEventListener('click', open);
    im.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}
