/* ==========================================================================
   TIM DENNING — EMBER EDITION
   Vanilla JS. No dependencies.
   Built by developerstudio.org
   ========================================================================== */
(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- THEME */
  const root = document.documentElement;
  const stored = localStorage.getItem('td-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', stored || (prefersDark ? 'dark' : 'light'));

  $('#themeToggle')?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('td-theme', next);
  });

  /* ------------------------------------------------------- YEAR IN FOOTER */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* --------------------------------------------- NAV: STICKY + PROGRESS */
  const nav = $('#nav');
  const progress = $('#progress');
  const toTop = $('#toTop');

  const onScroll = () => {
    const y = window.scrollY;
    nav?.classList.toggle('is-stuck', y > 24);
    toTop?.classList.toggle('is-visible', y > 700);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ------------------------------------------------------ MOBILE DRAWER */
  const burger = $('#burger');
  const drawer = $('#drawer');

  const setDrawer = (open) => {
    drawer?.classList.toggle('is-open', open);
    drawer?.setAttribute('aria-hidden', String(!open));
    burger?.setAttribute('aria-expanded', String(open));
    burger?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('is-locked', open);
  };

  burger?.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
  $$('.drawer__link').forEach(a => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setDrawer(false); });

  /* ------------------------------------------------- SCROLLSPY NAV LINKS */
  const navLinks = $$('.nav__link');
  const sections = navLinks
    .map(a => $(a.getAttribute('href')))
    .filter(Boolean);

  if (sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ------------------------------------------------------ REVEAL ON VIEW */
  const revealables = $$('[data-reveal]');
  if (revealables.length) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealables.forEach(el => io.observe(el));
  }

  /* ------------------------------------------------------ COUNT-UP STATS */
  const counters = $$('[data-count]');
  const formatNum = (n) => n >= 1000 ? n.toLocaleString('en-US') : String(n);

  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = formatNum(target) + suffix; return; }

    const duration = 1500;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNum(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (counters.length) {
    const cio = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => cio.observe(el));
  }

  /* --------------------------------------------------------- TABLE BARS */
  const bars = $$('.bar i');
  if (bars.length) {
    const bio = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.style.width = `${entry.target.dataset.w}%`;
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    bars.forEach(b => bio.observe(b));
  }

  /* --------------------------------------------------------------- TABS */
  const tabsList = $('.tabs__list');
  const tabs = $$('.tab');
  const thumb = $('#tabsThumb');

  const moveThumb = (tab) => {
    if (!thumb || !tab) return;
    thumb.style.width = `${tab.offsetWidth}px`;
    thumb.style.transform = `translateX(${tab.offsetLeft - (tabsList?.scrollLeft || 0) - 0}px)`;
  };

  const selectTab = (tab) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    moveThumb(tab);
  };

  if (tabs.length) {
    // Populate track panels by cloning matching course cards.
    const allCourses = $$('#panel-all .course');
    $$('[data-clone]').forEach(container => {
      const track = container.dataset.clone;
      allCourses
        .filter(c => $$('.chip', c).some(chip => chip.textContent.trim() === track))
        .forEach(c => container.appendChild(c.cloneNode(true)));
    });

    tabs.forEach(tab => tab.addEventListener('click', () => selectTab(tab)));

    // Roving arrow-key navigation
    tabsList?.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft')  next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home')       next = tabs[0];
      if (e.key === 'End')        next = tabs[tabs.length - 1];
      if (!next) return;
      e.preventDefault();
      next.focus();
      selectTab(next);
    });

    tabsList?.addEventListener('scroll', () => moveThumb($('.tab[aria-selected="true"]')), { passive: true });
    window.addEventListener('resize', () => moveThumb($('.tab[aria-selected="true"]')));
    // Fonts can shift widths — settle the thumb after load.
    window.addEventListener('load', () => moveThumb($('.tab[aria-selected="true"]')));
    selectTab(tabs[0]);
  }

  /* ------------------------------------------------- COURSE CARD SPOTLIGHT */
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.course');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ------------------------------------------------------- SORTABLE TABLE */
  const table = $('#compareTable');
  if (table) {
    const tbody = $('tbody', table);
    $$('thead button', table).forEach(btn => {
      btn.addEventListener('click', () => {
        const col = Number(btn.dataset.col);
        const type = btn.dataset.sort;
        const th = btn.closest('th');
        const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';

        $$('thead th', table).forEach(h => h.setAttribute('aria-sort', 'none'));
        th.setAttribute('aria-sort', dir);

        const read = (row) => {
          const cell = row.children[col];
          if (type === 'num') return parseFloat(cell.dataset.v ?? cell.textContent) || 0;
          return cell.textContent.trim().toLowerCase();
        };

        const rows = Array.from(tbody.rows).sort((a, b) => {
          const x = read(a), y = read(b);
          const cmp = type === 'num' ? x - y : String(x).localeCompare(String(y));
          return dir === 'ascending' ? cmp : -cmp;
        });

        rows.forEach(r => tbody.appendChild(r));
      });
    });
  }

  /* ------------------------------------------------------------ CAROUSEL */
  $$('[data-carousel]').forEach(root_ => {
    const viewport = $('.carousel__viewport', root_);
    const prev = $('[data-prev]', root_);
    const next = $('[data-next]', root_);
    const rail = $('[data-rail]', root_);
    if (!viewport) return;

    const step = () => {
      const slide = $('.carousel__slide', viewport);
      const gap = parseFloat(getComputedStyle(viewport).gap) || 16;
      return slide ? slide.offsetWidth + gap : viewport.clientWidth * 0.8;
    };

    const sync = () => {
      const max = viewport.scrollWidth - viewport.clientWidth;
      const p = max > 0 ? viewport.scrollLeft / max : 0;
      if (prev) prev.disabled = viewport.scrollLeft < 4;
      if (next) next.disabled = viewport.scrollLeft > max - 4;
      if (rail) {
        const w = Math.max(12, (viewport.clientWidth / viewport.scrollWidth) * 100);
        rail.style.width = `${w}%`;
        rail.style.transform = `translateX(${p * (100 / w) * 100 - p * 100}%)`;
      }
    };

    prev?.addEventListener('click', () => viewport.scrollBy({ left: -step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => viewport.scrollBy({ left:  step(), behavior: 'smooth' }));
    viewport.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);

    // Drag to scroll (pointer events cover mouse + pen; touch scrolls natively)
    let down = false, startX = 0, startLeft = 0, moved = false;
    viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      down = true; moved = false;
      startX = e.clientX;
      startLeft = viewport.scrollLeft;
      viewport.style.scrollBehavior = 'auto';
      viewport.style.cursor = 'grabbing';
    });
    viewport.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      viewport.scrollLeft = startLeft - dx;
    });
    const release = () => {
      if (!down) return;
      down = false;
      viewport.style.scrollBehavior = '';
      viewport.style.cursor = '';
    };
    viewport.addEventListener('pointerup', release);
    viewport.addEventListener('pointerleave', release);
    viewport.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);

    sync();
    window.addEventListener('load', sync);
  });

  /* -------------------------------------------------------- POST FILTERS */
  const filters = $$('.filter');
  const posts = $$('#postGrid .post');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.toggle('is-active', b === btn));
      const want = btn.dataset.filter;
      posts.forEach(p => {
        p.classList.toggle('is-hidden', want !== 'all' && p.dataset.topic !== want);
      });
    });
  });

  /* ----------------------------------------------------------- ACCORDION */
  $$('.acc__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc__item');
      const open = item.classList.contains('is-open');
      // Single-open accordion
      $$('.acc__item', item.parentElement).forEach(i => {
        i.classList.remove('is-open');
        $('.acc__btn', i)?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------ SUBSCRIBE FORM */
  const form = $('#subForm');
  const msg = $('#formMsg');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#email', form);
    const value = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    if (!valid) {
      msg.textContent = 'Please enter a valid email address.';
      input.focus();
      return;
    }
    // No backend wired up yet — swap this for the real subscribe endpoint.
    msg.textContent = `Thanks — check ${value} to confirm your subscription.`;
    form.reset();
  });

  /* -------------------------------------------------------- HERO PARALLAX */
  if (!reduceMotion) {
    const layers = $$('[data-parallax]');
    let ticking = false;
    if (layers.length) {
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          layers.forEach(l => { l.style.transform = `translate3d(0, ${y * parseFloat(l.dataset.parallax)}px, 0)`; });
          ticking = false;
        });
      }, { passive: true });
    }

    /* Hero card 3D tilt */
    const card = $('#tiltCard');
    if (card && window.matchMedia('(pointer: fine)').matches) {
      const wrap = card.parentElement;
      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg)`;
      });
      wrap.addEventListener('pointerleave', () => { card.style.transform = ''; });
    }
  }
})();
