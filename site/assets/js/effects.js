// Fancy effects. Progressive enhancement: HTML and CSS work without this file.
// Pairs with _sass/features/_effects.scss (everything there is gated behind html.fx).
(() => {
  const root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('fx');

  const $$ = (sel) => [...document.querySelectorAll(sel)];

  // --- Scroll reveal, with stagger inside groups ---
  const groups = [
    ['.why > div', 'up'],
    ['.gallery figure', 'zoom'],
    ['.portraits .person-karte', 'zoom'],
    ['main h2', 'up'],
    ['.next', 'up'],
    ['.lead', 'up'],
    ['.besetzung', 'up'],
  ];
  for (const [sel, kind] of groups) {
    $$(sel).forEach((el, i) => {
      if (el.dataset.reveal) return;
      el.dataset.reveal = kind;
      el.style.setProperty('--delay', `${(i % 4) * 0.12}s`);
    });
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el) => io.observe(el));

  // --- Scroll progress, hero parallax, header hide/show ---
  const bar = Object.assign(document.createElement('div'), { className: 'fx-progress' });
  document.body.prepend(bar);
  const header = document.querySelector('header');
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY;
    const max = root.scrollHeight - innerHeight;
    bar.style.setProperty('--progress', max > 0 ? y / max : 0);
    root.style.setProperty('--scroll', y);
    if (header) header.classList.toggle('is-hidden', y > lastY && y > 120);
    lastY = y;
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  // --- Hero spotlight follows the mouse ---
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  }

  // Hover effects only for real mouse pointers.
  if (!matchMedia('(hover: hover)').matches) return;

  // --- 3D tilt with moving shine ---
  $$('.next, .person-karte, .gallery figure, .why > div').forEach((el) => {
    el.dataset.tilt = '';
    const max = el.matches('.why > div') ? 4 : 8;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${(x - 0.5) * 2 * max}deg`);
      el.style.setProperty('--rx', `${(0.5 - y) * 2 * max}deg`);
      el.style.setProperty('--gx', `${x * 100}%`);
      el.style.setProperty('--gy', `${y * 100}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });

  // --- Magnetic buttons ---
  $$('.btn').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--bx', `${(e.clientX - r.left - r.width / 2) * 0.25}px`);
      el.style.setProperty('--by', `${(e.clientY - r.top - r.height / 2) * 0.35}px`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--bx', '0px');
      el.style.setProperty('--by', '0px');
    });
  });
})();
