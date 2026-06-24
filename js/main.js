/* ============================================================
   YÙ TÁNG · 玉堂 — interaction & motion
   GSAP + ScrollTrigger + Lenis smooth scroll
   ============================================================ */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  /* ---------------- Loader ---------------- */
  function runLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return Promise.resolve();
    const bar = loader.querySelector('.loader__bar span');
    const pct = loader.querySelector('.loader__pct');
    return new Promise((resolve) => {
      let p = 0;
      const tick = () => {
        p += Math.random() * 14 + 4;
        if (p >= 100) p = 100;
        if (bar) bar.style.width = p + '%';
        if (pct) pct.textContent = String(Math.floor(p)).padStart(2, '0');
        if (p < 100) {
          setTimeout(tick, 90);
        } else {
          setTimeout(() => {
            loader.classList.add('is-done');
            resolve();
          }, 350);
        }
      };
      setTimeout(tick, 250);
    });
  }

  /* ---------------- Menu data ---------------- */
  const MENU = [
    { name: 'Imperial Peking Duck', zh: '北京烤鴨', price: '£128', cat: 'signature', desc: 'Four-day lacquered, carved tableside with osmanthus honey and twenty-year vinegar.', pair: 'Aged Shaoxing, 1998', img: 'https://loremflickr.com/900/620/peking,duck,roast?lock=24' },
    { name: 'Crystal Lobster Dumpling', zh: '水晶龍蝦餃', price: '£42', cat: 'dim-sum', desc: 'Translucent parcels of wild-caught lobster, folded in eighteen pleats.', pair: 'Jasmine Dragon Pearl', img: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Black Truffle Siu Mai', zh: '黑松露燒賣', price: '£38', cat: 'dim-sum', desc: 'Pork and prawn crowned with Périgord truffle and a leaf of gold.', pair: 'Champagne, Blanc de Blancs', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80' },
    { name: 'Nine-Hour Braised Abalone', zh: '九小時鮑魚', price: '£96', cat: 'seafood', desc: 'South African abalone, braised in superior stock until it yields to a spoon.', pair: 'Chablis Grand Cru', img: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80' },
    { name: 'Steamed Live Garoupa', zh: '清蒸石斑', price: '£74', cat: 'seafood', desc: 'Selected from our tanks at dawn, dressed in aged soy and spring ginger.', pair: 'Riesling Spätlese', img: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=800&q=80' },
    { name: 'A5 Wagyu, Black Bean', zh: '黑豆和牛', price: '£148', cat: 'meat', desc: 'A5 Miyazaki seared over binchotan, lacquered with fermented black bean.', pair: 'Barolo Riserva', img: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=800&q=80' },
    { name: 'Char Siu Iberico', zh: '伊比利叉燒', price: '£46', cat: 'meat', desc: 'Acorn-fed pluma glazed in maltose and rose wine, charred at the edges.', pair: 'Pinot Noir, Côte de Nuits', img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=800&q=80' },
    { name: 'Osmanthus & Gold Jelly', zh: '桂花金箔凍', price: '£28', cat: 'dessert', desc: 'Cloudy osmanthus wine jelly, goji, and a single leaf of edible gold.', pair: 'Osmanthus Oolong', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80' },
    { name: 'Black Sesame Sphere', zh: '黑芝麻流心', price: '£26', cat: 'dessert', desc: 'Warm liquid black sesame within a thin shell of glutinous silk.', pair: 'Aged Pu-erh', img: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=800&q=80' },
    { name: 'Seasonal Tasting Menu', zh: '時令品鑑', price: '£280', cat: 'signature', desc: 'Twelve movements following the turning of the year, never repeated.', pair: 'Sommelier flight', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80' },
  ];

  function buildMenu() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;
    grid.innerHTML = MENU.map((m, i) => `
      <article class="mcard" data-cat="${m.cat}" style="transition-delay:${(i % 3) * 60}ms">
        <div class="mcard__img"><img src="${m.img}" alt="${m.name}" loading="lazy" /></div>
        <div class="mcard__body">
          <div class="mcard__top">
            <h3 class="mcard__name">${m.name}</h3>
            <span class="mcard__price">${m.price}</span>
          </div>
          <p class="mcard__zh">${m.zh}</p>
          <p class="mcard__desc">${m.desc}</p>
          <p class="mcard__pair">Pairing · <b>${m.pair}</b></p>
        </div>
      </article>`).join('');

    const cards = Array.from(grid.querySelectorAll('.mcard'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    cards.forEach((c) => io.observe(c));

    // filtering
    const filters = document.getElementById('menuFilters');
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      filters.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
      btn.classList.add('is-active');
      const f = btn.dataset.filter;
      cards.forEach((c) => {
        const match = f === 'all' || c.dataset.cat === f;
        c.style.display = match ? '' : 'none';
        if (match) { c.classList.remove('show'); requestAnimationFrame(() => c.classList.add('show')); }
      });
    });
  }

  /* ---------------- Nav / mobile menu ---------------- */
  function initNav() {
    const nav = document.getElementById('nav');
    const burger = document.getElementById('burger');
    const overlay = document.getElementById('menuOverlay');

    overlay.querySelectorAll('a').forEach((a, i) => a.style.setProperty('--i', i));

    const close = () => {
      nav.classList.remove('is-open');
      overlay.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
    };
    burger.addEventListener('click', () => {
      const open = overlay.classList.toggle('is-open');
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('is-locked', open);
    });
    overlay.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));

    window.addEventListener('scroll', () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ---------------- Reservation modal ---------------- */
  function initReserve(lenis) {
    const modal = document.getElementById('reserve');
    const open = () => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      if (lenis) lenis.stop();
    };
    const close = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      if (lenis) lenis.start();
    };
    document.querySelectorAll('[data-open-reserve]').forEach((b) => b.addEventListener('click', open));
    document.querySelectorAll('[data-close-reserve]').forEach((b) => b.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

    // date min = today
    const dateInput = modal.querySelector('input[name="date"]');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

    // guest stepper
    const count = document.getElementById('guestCount');
    const hidden = modal.querySelector('input[name="guests"]');
    modal.querySelectorAll('[data-step]').forEach((b) => {
      b.addEventListener('click', () => {
        let v = parseInt(count.textContent, 10) + parseInt(b.dataset.step, 10);
        v = Math.max(1, Math.min(20, v));
        count.textContent = v; hidden.value = v;
      });
    });

    // submit
    const form = document.getElementById('reserveForm');
    const success = document.getElementById('reserveSuccess');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const data = new FormData(form);
      success.textContent = `Thank you, ${data.get('name') || 'guest'}. Your request for ${data.get('guests')} on ${data.get('date')} at ${data.get('time')} has been received — our concierge will confirm shortly.`;
      form.querySelector('button[type="submit"]').textContent = 'Request Sent ✦';
      setTimeout(close, 4200);
    });
  }

  /* ---------------- Private inquiry ---------------- */
  function initInquiry() {
    const form = document.getElementById('inquiryForm');
    const note = document.getElementById('inquiryNote');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const name = new FormData(form).get('name') || 'guest';
      note.textContent = `Thank you, ${name}. Our private events director will be in touch within one business day.`;
      form.querySelector('button[type="submit"]').textContent = 'Enquiry Sent ✦';
    });
  }

  /* ---------------- Dish accordion + floating preview ---------------- */
  function initDishes() {
    const dishes = Array.from(document.querySelectorAll('[data-dish]'));
    dishes.forEach((dish) => {
      const media = dish.querySelector('.dish__media');

      dish.addEventListener('click', () => {
        const wasOpen = dish.classList.contains('is-open');
        dishes.forEach((d) => d.classList.remove('is-open'));
        if (!wasOpen) dish.classList.add('is-open');
      });

      if (!isTouch && media) {
        dish.addEventListener('mouseenter', () => { dish.classList.add('is-hover'); media.style.opacity = '1'; media.style.transform = 'translate(-50%,-50%) scale(1)'; });
        dish.addEventListener('mouseleave', () => { dish.classList.remove('is-hover'); media.style.opacity = '0'; });
        dish.addEventListener('mousemove', (e) => {
          media.style.left = e.clientX + 'px';
          media.style.top = e.clientY + 'px';
        });
      }
    });
  }

  /* ---------------- Horizontal drag gallery ---------------- */
  function initGallery() {
    const gallery = document.getElementById('gallery');
    const track = document.getElementById('galleryTrack');
    if (!gallery || !track) return;
    let down = false, startX = 0, scrollStart = 0;

    const max = () => track.scrollWidth - gallery.clientWidth + 64;
    gallery.style.overflow = 'hidden';

    let x = 0;
    const apply = () => { track.style.transform = `translateX(${-x}px)`; };

    gallery.addEventListener('pointerdown', (e) => { down = true; startX = e.clientX; scrollStart = x; gallery.classList.add('is-dragging'); gallery.setPointerCapture(e.pointerId); });
    gallery.addEventListener('pointermove', (e) => {
      if (!down) return;
      x = Math.max(0, Math.min(max(), scrollStart - (e.clientX - startX)));
      apply();
    });
    const end = () => { down = false; gallery.classList.remove('is-dragging'); };
    gallery.addEventListener('pointerup', end);
    gallery.addEventListener('pointerleave', end);

    // wheel horizontal
    gallery.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const next = Math.max(0, Math.min(max(), x + e.deltaY));
      if (next !== x && next > 0 && next < max()) e.preventDefault();
      x = next; apply();
    }, { passive: false });
  }

  /* ---------------- GSAP animations ---------------- */
  function initGSAP(lenis) {
    if (typeof gsap === 'undefined' || prefersReduced) {
      document.querySelectorAll('.reveal-line > span').forEach((s) => (s.style.transform = 'none'));
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Hero headline reveal
    gsap.to('.reveal-line > span', {
      y: '0%', duration: 1.3, stagger: 0.12, ease: 'expo.out', delay: 0.3,
    });
    gsap.from('.hero__eyebrow, .hero__sub, .hero__actions, .hero__caption', {
      y: 24, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.8,
    });

    // Generic reveals
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.to(el, {
        y: 0, opacity: 1, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      });
    });

    // Parallax images
    gsap.utils.toArray('[data-parallax-img] img').forEach((img) => {
      gsap.fromTo(img, { yPercent: -8 }, {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    // Chapters fade/slide
    gsap.utils.toArray('[data-chapter]').forEach((ch) => {
      const text = ch.querySelector('.chapter__text');
      gsap.from(text, {
        y: 40, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ch, start: 'top 75%' },
      });
    });

    // Timeline fill
    const tlLine = document.querySelector('.timeline__line i');
    if (tlLine) {
      gsap.to(tlLine, {
        height: '100%', ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 60%', end: 'bottom 70%', scrub: true },
      });
    }

    // Chef quote word stagger
    gsap.to('.chef__quote .reveal-word', {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: 'power3.out',
      scrollTrigger: { trigger: '.chef__quote', start: 'top 75%' },
    });

    // Counters
    gsap.utils.toArray('[data-counter]').forEach((c) => {
      const num = c.querySelector('.counter__num');
      const to = parseInt(num.dataset.to, 10);
      ScrollTrigger.create({
        trigger: c, start: 'top 85%', once: true,
        onEnter: () => {
          const obj = { v: 0 };
          gsap.to(obj, {
            v: to, duration: 2, ease: 'power2.out',
            onUpdate: () => { num.textContent = Math.floor(obj.v).toLocaleString(); },
          });
        },
      });
    });

    // Section headings line draw
    gsap.utils.toArray('.section-head').forEach((h) => {
      gsap.from(h.children, {
        y: 16, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: h, start: 'top 88%' },
      });
    });

    // Hero media subtle scale on scroll
    gsap.to('.hero__video', {
      scale: 1.12, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  /* ---------------- Scroll progress ---------------- */
  function initProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    const update = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
      bar.style.width = (p * 100) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------------- Smooth scroll (Lenis) ---------------- */
  function initLenis() {
    if (prefersReduced || typeof Lenis === 'undefined') return null;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    if (typeof gsap === 'undefined') {
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }
    // anchor links
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -10, duration: 1.4 });
      });
    });
    return lenis;
  }

  /* ---------------- Graceful image fallbacks ----------------
     Any image that fails to load degrades to an elegant gold-on-emerald
     placeholder bearing its name — so a dead URL never shows a broken icon. */
  function applyImgFallback(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.fb) return;
    img.dataset.fb = '1';
    const wrap = img.parentElement;
    if (!wrap) return;
    wrap.classList.add('img-fallback');
    wrap.setAttribute('data-label', img.getAttribute('alt') || 'YÙ TÁNG');
    img.style.visibility = 'hidden';
  }
  function initImageFallbacks() {
    // future failures (capture — the error event does not bubble)
    document.addEventListener('error', (e) => applyImgFallback(e.target), true);
    // images that already failed before this handler attached
    sweepBrokenImages();
  }
  function sweepBrokenImages() {
    document.querySelectorAll('img').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) applyImgFallback(img);
    });
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    initImageFallbacks();
    const lenis = initLenis();
    initNav();
    buildMenu();
    initDishes();
    initGallery();
    initReserve(lenis);
    initInquiry();
    initProgress();
    initGSAP(lenis);
  }

  // Wait for deferred GSAP/Lenis scripts, then loader, then boot (run once).
  let booted = false;
  const start = () => { if (booted) return; booted = true; runLoader().then(boot); };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
