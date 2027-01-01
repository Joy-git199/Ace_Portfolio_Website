/**
 * ACE BY CEASAR ENYAKOIT — SHARED INTERACTIONS
 * Zero dependencies. Progressive enhancement for all 7 pages.
 */

(function () {
  'use strict';

  const C = window.ACE_CONFIG || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------
     1. Mobile Menu Drawer
     ------------------------------------------------------------ */
  function initMenu() {
    const toggle = $('.menu-toggle');
    const drawer = $('#mobile-menu');
    const closeBtn = drawer ? $('.mobile-menu__close', drawer) : null;
    if (!toggle || !drawer) return;

    const openDrawer = () => {
      if (typeof drawer.showModal === 'function') {
        drawer.showModal();
      } else {
        drawer.setAttribute('open', '');
      }
      toggle.setAttribute('aria-expanded', 'true');
    };

    const closeDrawer = () => {
      if (typeof drawer.close === 'function' && drawer.open) {
        drawer.close();
      } else {
        drawer.removeAttribute('open');
      }
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
    $$('a', drawer).forEach((a) => a.addEventListener('click', closeDrawer));
  }

  /* ------------------------------------------------------------
     2. Footer Contact Links & Year
     ------------------------------------------------------------ */
  function initFooterContacts() {
    const ct = C.contacts || {};
    $$('[data-year]').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });

    const footerContact = $('#footer-contacts');
    if (!footerContact) return;

    const rows = [
      ct.whatsapp
        ? `<li><a href="https://wa.me/${ct.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>`
        : `<li><a href="book.html#channels">WhatsApp (add number)</a></li>`,
      ct.phone
        ? `<li><a href="tel:${ct.phone.replace(/\s+/g, '')}">${ct.phone}</a></li>`
        : `<li><a href="book.html#channels">Call (add number)</a></li>`,
      ct.email
        ? `<li><a href="mailto:${ct.email}">${ct.email}</a></li>`
        : `<li><a href="book.html#channels">Email (add address)</a></li>`,
      ct.instagram
        ? `<li><a href="${ct.instagram}" target="_blank" rel="noopener">Instagram${ct.instagramHandle ? ' ' + ct.instagramHandle : ''}</a></li>`
        : `<li><a href="book.html#channels">Instagram (add link)</a></li>`
    ];
    footerContact.innerHTML = rows.join('');
  }

  /* ------------------------------------------------------------
     3. Scroll Reveal + Scroll-Zoom Hero + Kinetic Manifesto
     ------------------------------------------------------------ */
  function initScrollEffects() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = $$('.rv');

    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('see'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('see');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    }

    // Word-by-word kinetic text reveal
    $$('[data-say]').forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map((w) => `<span>${w}</span>`).join(' ');
    });

    const zoomHero = $('#zoom-hero');
    const saySpans = $$('[data-say] span');

    if (!zoomHero && !saySpans.length) return;

    const update = () => {
      if (zoomHero) {
        const rect = zoomHero.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const progress = prefersReduced ? 1 : Math.min(1, Math.max(0, -rect.top / scrollable));
        zoomHero.style.setProperty('--p', progress.toFixed(4));
      }
      if (saySpans.length) {
        const cutoff = window.innerHeight * 0.78;
        saySpans.forEach((span) => {
          span.classList.toggle('lit', prefersReduced || span.getBoundingClientRect().top < cutoff);
        });
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------
     4. Accessible Lightbox Viewer (Next / Prev / Keyboard / Swipe)
     ------------------------------------------------------------ */
  let lightboxItems = [];
  let lightboxIndex = 0;
  let lastTrigger = null;

  function ensureLightbox() {
    let lb = $('#lightbox');
    if (lb) return lb;

    lb = document.createElement('dialog');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.setAttribute('aria-label', 'Full-screen image viewer');
    lb.innerHTML = `
      <div class="lightbox__top">
        <span class="lightbox__counter" id="lb-counter">1 / 1</span>
        <button type="button" class="btn btn--ghost" id="lb-close" style="min-height:42px;padding:8px 18px;">Close ✕</button>
      </div>
      <div class="lightbox__stage">
        <button type="button" class="icon-btn" id="lb-prev" aria-label="Previous image">←</button>
        <div class="lightbox__media" id="lb-media"></div>
        <button type="button" class="icon-btn" id="lb-next" aria-label="Next image">→</button>
      </div>
      <div class="lightbox__caption">
        <span class="sample-tag" id="lb-badge" hidden>Sample</span>
        <h3 id="lb-title"></h3>
        <p id="lb-cap"></p>
      </div>
    `;
    document.body.appendChild(lb);

    const close = () => {
      lb.close();
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    };

    const step = (delta) => {
      if (!lightboxItems.length) return;
      lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
      renderLightboxSlide();
    };

    $('#lb-close', lb).addEventListener('click', close);
    $('#lb-prev', lb).addEventListener('click', () => step(-1));
    $('#lb-next', lb).addEventListener('click', () => step(1));

    // Close when clicking outer dark backdrop region
    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.classList.contains('lightbox__media')) close();
    });

    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      }
    });

    // Touch swipe support
    let touchStartX = 0;
    lb.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
    }, { passive: true });

    return lb;
  }

  function renderLightboxSlide() {
    const lb = ensureLightbox();
    const item = lightboxItems[lightboxIndex];
    if (!item) return;

    $('#lb-counter', lb).textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
    $('#lb-title', lb).textContent = item.title || '';
    $('#lb-cap', lb).textContent = item.caption || '';

    const badge = $('#lb-badge', lb);
    if (item.sample) {
      badge.textContent = item.badgeText || 'Sample — to be replaced';
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }

    const media = $('#lb-media', lb);
    if (item.htmlPreview) {
      media.innerHTML = item.htmlPreview;
    } else {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt || item.title || '';
      media.innerHTML = '';
      media.appendChild(img);
    }
  }

  function openLightbox(items, startIndex, triggerEl) {
    lightboxItems = items;
    lightboxIndex = startIndex;
    lastTrigger = triggerEl || null;
    const lb = ensureLightbox();
    renderLightboxSlide();
    lb.showModal();
  }

  /* ------------------------------------------------------------
     5. HOME PAGE: Reel + Controls
     ------------------------------------------------------------ */
  function initHomePage() {
    const heroImg = $('#home-hero-img');
    if (heroImg && C.hero) {
      heroImg.src = C.mediaUrl(C.hero.home, 2000);
      heroImg.alt = C.hero.homeAlt;
    }

    const reel = $('#home-reel');
    if (reel && Array.isArray(C.photos)) {
      const picks = C.photos.slice(0, 7);
      reel.innerHTML = picks.map((p) => `
        <figure>
          <span class="sample-tag">Sample photo</span>
          <img loading="lazy" src="${C.mediaUrl(p.src, 1200)}" alt="${p.title} — sample photo">
          <figcaption>
            <strong>${p.title}</strong>
            <span>${p.category.charAt(0).toUpperCase() + p.category.slice(1)}</span>
          </figcaption>
        </figure>
      `).join('');

      const prevBtn = $('#reel-prev');
      const nextBtn = $('#reel-next');
      const scrollStep = () => Math.min(580, window.innerWidth * 0.8);
      if (prevBtn) prevBtn.addEventListener('click', () => reel.scrollBy({ left: -scrollStep(), behavior: 'smooth' }));
      if (nextBtn) nextBtn.addEventListener('click', () => reel.scrollBy({ left: scrollStep(), behavior: 'smooth' }));
    }

    // Chapter preview images
    const map = {
      '#prev-photos': '1551357176-cef3fa140606',
      '#prev-films': '1606111267467-0f91f27e979d',
      '#prev-art': '1581918629062-2b6cfdd04060'
    };
    Object.entries(map).forEach(([sel, id]) => {
      const el = $(sel);
      if (el) el.src = C.mediaUrl(id, 900);
    });
  }

  /* ------------------------------------------------------------
     6. PHOTOS PAGE: Hero + Stories + Filterable Gallery + Lightbox
     ------------------------------------------------------------ */
  function initPhotosPage() {
    const gal = $('#photo-gallery');
    if (!gal || !Array.isArray(C.photos)) return;

    const heroImg = $('#photos-hero-img');
    if (heroImg && C.hero) {
      heroImg.src = C.mediaUrl(C.hero.photosHero, 1400);
      heroImg.alt = C.hero.photosHeroAlt;
    }

    // Featured stories
    const storiesRoot = $('#photo-stories');
    if (storiesRoot && Array.isArray(C.stories)) {
      storiesRoot.innerHTML = C.stories.map((s, idx) => `
        <article class="story-band ${s.color} ${idx % 2 === 1 ? 'story-band--flip' : ''} rv">
          <div class="story-band__img">
            ${s.sample ? '<span class="sample-tag">Sample photo</span>' : ''}
            <img loading="lazy" src="${C.mediaUrl(s.src, 1200)}" alt="${s.alt}">
          </div>
          <div class="story-band__body">
            <span class="eyebrow">${s.label}</span>
            <h3>${s.title}</h3>
            <p class="lead">${s.text}</p>
            <button type="button" class="btn ${s.color === 'lime' ? '' : 'btn--white'}" data-jump-cat="${s.category}" style="width:fit-content;">
              View ${s.category} photos →
            </button>
          </div>
        </article>
      `).join('');
    }

    const categories = ['all', 'ministry', 'weddings', 'portraits', 'events', 'nature'];
    const labels = {
      all: 'All photos',
      ministry: 'Ministry',
      weddings: 'Weddings',
      portraits: 'Portraits',
      events: 'Events',
      nature: 'Nature'
    };

    let activeCat = 'all';

    const renderGallery = () => {
      const visible = activeCat === 'all'
        ? C.photos
        : C.photos.filter((p) => p.category === activeCat);

      const countEl = $('#photo-count');
      if (countEl) {
        countEl.textContent = `${visible.length} ${visible.length === 1 ? 'photo' : 'photos'}`;
      }

      gal.innerHTML = visible.map((p, idx) => `
        <button type="button" class="photo-tile" data-idx="${idx}" aria-label="Open ${p.title} full screen">
          ${p.sample ? '<span class="sample-tag">Sample</span>' : ''}
          <img loading="lazy" src="${C.mediaUrl(p.src, 800)}" alt="${p.title} — ${p.category}">
          <span class="photo-tile__meta">
            <strong>${p.title}</strong>
            <span>${labels[p.category] || p.category}</span>
          </span>
        </button>
      `).join('');

      $$('.photo-tile', gal).forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.idx);
          const items = visible.map((p) => ({
            src: C.mediaUrl(p.src, 1800),
            alt: p.title,
            title: p.title,
            caption: p.caption,
            sample: p.sample,
            badgeText: 'Sample photo — to be replaced with Ceasar’s work'
          }));
          openLightbox(items, i, btn);
        });
      });
    };

    const setCategory = (cat) => {
      activeCat = categories.includes(cat) ? cat : 'all';
      $$('[data-photo-filter]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.photoFilter === activeCat));
      });
      renderGallery();
    };

    $$('[data-photo-filter]').forEach((btn) => {
      btn.addEventListener('click', () => setCategory(btn.dataset.photoFilter));
    });

    $$('[data-jump-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCategory(btn.dataset.jumpCat);
        const anchor = $('#gallery-section');
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Honor URL query like photos.html?cat=nature
    const urlCat = new URLSearchParams(window.location.search).get('cat');
    setCategory(urlCat || 'all');
  }

  /* ------------------------------------------------------------
     7. FILMS PAGE: Featured Reel + Filterable Grid + Preview Modal
     ------------------------------------------------------------ */
  function initFilmsPage() {
    const grid = $('#film-grid');
    if (!grid || !Array.isArray(C.films)) return;

    const featured = C.films.find((f) => f.featured) || C.films[0];
    const stageImg = $('#featured-reel-poster');
    if (stageImg && featured) {
      stageImg.src = C.mediaUrl(featured.poster, 1600);
      stageImg.alt = `${featured.title} — sample poster`;
    }

    const heroImg = $('#films-hero-img');
    if (heroImg && C.hero) {
      heroImg.src = C.mediaUrl(C.hero.filmsHero, 1200);
      heroImg.alt = C.hero.filmsHeroAlt;
    }

    const modal = $('#film-modal');
    const openFilm = (film) => {
      if (!modal) return;
      $('#film-modal-title', modal).textContent = film.title;
      $('#film-modal-meta', modal).textContent = `${film.type.toUpperCase()} · ${film.year}`;
      $('#film-modal-summary', modal).textContent = film.summary;

      const frame = $('#film-modal-frame', modal);
      if (film.embedUrl) {
        if (film.embedUrl.endsWith('.mp4')) {
          frame.innerHTML = `<video src="${film.embedUrl}" controls autoplay playsinline></video>`;
        } else {
          frame.innerHTML = `<iframe src="${film.embedUrl}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${film.title}"></iframe>`;
        }
      } else {
        frame.innerHTML = `
          <div class="film-modal__placeholder">
            <span class="sample-tag">Reel slot — no video uploaded yet</span>
            <h3>${film.title}</h3>
            <p style="max-width:44ch;opacity:0.82;">This slot is ready for Ceasar’s real YouTube, Vimeo, or MP4 link. Paste the URL into <code>embedUrl</code> inside <code>assets/config.js</code> and it plays right here.</p>
          </div>
        `;
      }
      modal.showModal();
    };

    if (modal) {
      $('#film-modal-close', modal).addEventListener('click', () => {
        $('#film-modal-frame', modal).innerHTML = '';
        modal.close();
      });
      modal.addEventListener('close', () => {
        $('#film-modal-frame', modal).innerHTML = '';
      });
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.close();
      });
    }

    const featuredPlay = $('#featured-reel-play');
    if (featuredPlay && featured) {
      featuredPlay.addEventListener('click', () => openFilm(featured));
    }

    const typeLabels = {
      all: 'All reels',
      events: 'Events',
      ministry: 'Ministry',
      nature: 'Nature',
      behind: 'Behind the lens'
    };

    let activeType = 'all';
    const renderFilms = () => {
      const list = activeType === 'all'
        ? C.films.filter((f) => !f.featured)
        : C.films.filter((f) => !f.featured && f.type === activeType);

      const countEl = $('#film-count');
      if (countEl) {
        countEl.textContent = `${list.length} ${list.length === 1 ? 'reel slot' : 'reel slots'}`;
      }

      grid.innerHTML = list.map((f, idx) => `
        <article class="film-card">
          <button type="button" class="film-card__poster" data-film-idx="${idx}" aria-label="Preview ${f.title}">
            <img loading="lazy" src="${C.mediaUrl(f.poster, 900)}" alt="${f.title} — sample frame">
            <span class="sample-tag" style="position:absolute;top:12px;left:12px;">Sample slot</span>
            <span class="film-card__play-sm" aria-hidden="true">▶</span>
          </button>
          <div class="film-card__body">
            <div class="film-meta">
              <span>${typeLabels[f.type] || f.type}</span>
              <span>·</span>
              <span>${f.duration}</span>
            </div>
            <h3>${f.title}</h3>
            <p style="opacity:0.82;font-size:0.95rem;">${f.summary}</p>
          </div>
        </article>
      `).join('');

      $$('[data-film-idx]', grid).forEach((btn) => {
        btn.addEventListener('click', () => openFilm(list[Number(btn.dataset.filmIdx)]));
      });
    };

    $$('[data-film-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeType = btn.dataset.filmFilter;
        $$('[data-film-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b.dataset.filmFilter === activeType));
        });
        renderFilms();
      });
    });

    renderFilms();
  }

  /* ------------------------------------------------------------
     8. ART & DESIGN PAGE: Paintings, Logos, Posters + Lightbox
     ------------------------------------------------------------ */
  function paintingBackground(palette, pattern) {
    const [c1, c2, c3, c4] = palette;
    if (pattern === 'horizon') {
      return `linear-gradient(180deg, ${c1} 0%, ${c1} 42%, ${c2} 52%, ${c3} 66%, ${c4} 72%, ${c1} 100%)`;
    }
    if (pattern === 'ripple') {
      return `radial-gradient(circle at 30% 35%, ${c3} 0 18%, transparent 19%), radial-gradient(circle at 65% 65%, ${c4} 0 26%, transparent 27%), linear-gradient(135deg, ${c1}, ${c2})`;
    }
    if (pattern === 'bloom') {
      return `radial-gradient(circle at 50% 44%, ${c3} 0 28%, ${c2} 29% 50%, transparent 51%), radial-gradient(circle at 22% 80%, ${c4} 0 32%, transparent 33%), ${c1}`;
    }
    return `linear-gradient(160deg, ${c1} 0 34%, ${c2} 34% 62%, ${c3} 62% 84%, ${c4} 84% 100%)`;
  }

  function initArtPage() {
    const paintGrid = $('#paintings-grid');
    const logoGrid = $('#logos-grid');
    const posterGrid = $('#posters-grid');
    if (!paintGrid || !logoGrid || !posterGrid || !C.artworks) return;

    // Paintings
    const paintings = C.artworks.paintings || [];
    paintGrid.innerHTML = paintings.map((p, i) => `
      <article class="art-card">
        <button type="button" class="art-card__visual art-card__visual--painting" data-art-group="paintings" data-art-idx="${i}" aria-label="View ${p.title}">
          ${p.sample ? '<span class="sample-tag">Sample canvas</span>' : ''}
          <div class="canvas-frame" style="background:${p.image ? 'var(--ink)' : paintingBackground(p.palette, p.pattern)};">
            ${p.image ? `<img src="${p.image}" alt="${p.title}">` : ''}
          </div>
        </button>
        <div class="art-card__body">
          <h3>${p.title}</h3>
          <p>${p.medium}</p>
          <p>${p.note}</p>
        </div>
      </article>
    `).join('');

    // Logos
    const logos = C.artworks.logos || [];
    logoGrid.innerHTML = logos.map((l, i) => `
      <article class="art-card">
        <button type="button" class="art-card__visual art-card__visual--logo" data-art-group="logos" data-art-idx="${i}" style="background:${l.bg};color:${l.fg};" aria-label="View ${l.title}">
          ${l.sample ? '<span class="sample-tag">Sample logo</span>' : ''}
          ${l.image
            ? `<img src="${l.image}" alt="${l.title}" style="object-fit:contain;">`
            : `<span class="logo-specimen">${l.mark}</span>`}
        </button>
        <div class="art-card__body">
          <h3>${l.title}</h3>
          <p>${l.clientType}</p>
          <p>${l.note}</p>
        </div>
      </article>
    `).join('');

    // Posters
    const posters = C.artworks.posters || [];
    posterGrid.innerHTML = posters.map((ps, i) => `
      <article class="art-card">
        <button type="button" class="art-card__visual art-card__visual--poster" data-art-group="posters" data-art-idx="${i}" style="background:${ps.bg};color:${ps.fg};" aria-label="View ${ps.title}">
          ${ps.sample ? '<span class="sample-tag">Sample poster</span>' : ''}
          ${ps.image
            ? `<img src="${ps.image}" alt="${ps.title}">`
            : `
              <span style="font-size:0.78rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;margin-top:34px;opacity:0.85;">ace studio slot</span>
              <div>
                <div class="poster-rule" style="background:${ps.accent};"></div>
                <div class="poster-headline">${ps.headline}</div>
                <p style="font-size:0.84rem;margin-top:12px;opacity:0.86;">${ps.sub}</p>
              </div>
            `}
        </button>
        <div class="art-card__body">
          <h3>${ps.title}</h3>
          <p>${ps.tag}</p>
        </div>
      </article>
    `).join('');

    // Lightbox previews for art cards
    $$('[data-art-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.artGroup;
        const idx = Number(btn.dataset.artIdx);
        const list = C.artworks[group] || [];
        const items = list.map((it) => {
          if (it.image) {
            return { src: it.image, title: it.title, caption: it.note || it.tag || '', sample: it.sample };
          }
          let htmlPreview = '';
          if (group === 'paintings') {
            htmlPreview = `<div style="height:min(66dvh,560px);max-width:82vw;aspect-ratio:4/5;border-radius:16px;background:${paintingBackground(it.palette, it.pattern)};box-shadow:0 24px 60px rgba(0,0,0,.45);"></div>`;
          } else if (group === 'logos') {
            htmlPreview = `<div style="height:min(64dvh,460px);max-width:82vw;aspect-ratio:1/1;border-radius:28px;background:${it.bg};color:${it.fg};display:grid;place-items:center;font-size:clamp(3.2rem,10vw,5.4rem);font-weight:800;letter-spacing:-.05em;">${it.mark}</div>`;
          } else {
            htmlPreview = `<div style="height:min(66dvh,560px);max-width:80vw;aspect-ratio:2/3;border-radius:20px;background:${it.bg};color:${it.fg};padding:28px;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;"><div style="width:56px;height:6px;background:${it.accent};border-radius:99px;"></div><div style="font-size:clamp(1.8rem,5vw,3rem);font-weight:800;line-height:.9;letter-spacing:-.04em;">${it.headline}</div><p style="font-size:.9rem;opacity:.88;">${it.sub}</p></div>`;
          }
          return {
            htmlPreview,
            title: it.title,
            caption: it.note || it.sub || '',
            sample: true,
            badgeText: 'Sample artwork slot — replace in assets/config.js'
          };
        });
        openLightbox(items, idx, btn);
      });
    });

    // Jump/filter section tabs
    const sections = {
      paintings: $('#sec-paintings'),
      logos: $('#sec-logos'),
      posters: $('#sec-posters')
    };
    $$('[data-art-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.artFilter;
        $$('[data-art-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        Object.entries(sections).forEach(([k, sec]) => {
          if (sec) sec.hidden = val !== 'all' && val !== k;
        });
      });
    });
  }

  /* ------------------------------------------------------------
     9. SERVICES PAGE: Render services, packages & FAQs
     ------------------------------------------------------------ */
  function initServicesPage() {
    const srvRoot = $('#services-grid');
    if (!srvRoot) return;

    const heroImg = $('#services-hero-img');
    if (heroImg && C.hero) {
      heroImg.src = C.mediaUrl(C.hero.servicesHero, 1200);
      heroImg.alt = C.hero.servicesHeroAlt;
    }

    if (Array.isArray(C.services)) {
      srvRoot.innerHTML = C.services.map((s, idx) => `
        <article class="card ${s.color} rv">
          <div class="stack-sm">
            <span class="card__num">0${idx + 1} · Service</span>
            <h3>${s.title}</h3>
            <p>${s.summary}</p>
            <ul class="card__list">
              ${s.includes.map((inc) => `<li>${inc}</li>`).join('')}
            </ul>
          </div>
          <a class="card-link" href="book.html?service=${encodeURIComponent(s.serviceParam)}">
            Ask about ${s.title.toLowerCase()} →
          </a>
        </article>
      `).join('');
    }

    const pkgRoot = $('#packages-grid');
    if (pkgRoot && Array.isArray(C.packages)) {
      pkgRoot.innerHTML = C.packages.map((pk) => `
        <article class="package-card ${pk.color} rv">
          <div class="stack-sm">
            <span class="eyebrow">${pk.tag}</span>
            <h3>${pk.name}</h3>
            <div class="package-price">${pk.price}</div>
            <p>${pk.bestFor}</p>
          </div>
          <ul class="card__list">
            ${pk.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
          <a class="btn ${pk.color === 'lime' ? '' : 'btn--white'}" href="book.html?service=${encodeURIComponent(pk.name + ' package')}" style="margin-top:auto;width:fit-content;">
            Request quote →
          </a>
        </article>
      `).join('');
    }

    const faqRoot = $('#faq-list');
    if (faqRoot && Array.isArray(C.faqs)) {
      faqRoot.innerHTML = C.faqs.map((item) => `
        <details class="faq-item" name="ace-faq">
          <summary>${item.q}</summary>
          <div class="faq-item__body">${item.a}</div>
        </details>
      `).join('');
    }
  }

  /* ------------------------------------------------------------
     10. ABOUT PAGE: Portrait + 10-Year Timeline
     ------------------------------------------------------------ */
  function initAboutPage() {
    const portrait = $('#about-portrait');
    if (portrait && C.hero) {
      portrait.src = C.mediaUrl(C.hero.aboutPortrait, 1200);
      portrait.alt = C.hero.aboutPortraitAlt;
    }

    const tl = $('#about-timeline');
    if (tl && Array.isArray(C.timeline)) {
      tl.innerHTML = C.timeline.map((step) => `
        <article class="timeline-item ${step.color} rv">
          <span class="timeline-item__label">${step.label}</span>
          <div class="stack-sm">
            <h3>${step.title}</h3>
            <p class="lead">${step.text}</p>
          </div>
        </article>
      `).join('');
    }
  }

  /* ------------------------------------------------------------
     11. BOOK PAGE: Interactive Booking Builder + WhatsApp + Direct
     ------------------------------------------------------------ */
  function initBookPage() {
    const form = $('#booking-form');
    if (!form) return;

    const ct = C.contacts || {};
    const nameInput = $('#b-name');
    const serviceSelect = $('#b-service');
    const dateInput = $('#b-date');
    const locInput = $('#b-location');
    const detailsInput = $('#b-details');
    const previewEl = $('#message-preview');
    const statusEl = $('#booking-status');
    const waBtn = $('#send-whatsapp');
    const copyBtn = $('#copy-message');
    const emailBtn = $('#draft-email');
    const chips = $$('[data-service-chip]');

    // Preselect service from URL ?service=...
    const paramService = new URLSearchParams(window.location.search).get('service');
    if (paramService && serviceSelect) {
      const match = Array.from(serviceSelect.options).find(
        (opt) => opt.value.toLowerCase() === paramService.toLowerCase()
      );
      if (match) {
        serviceSelect.value = match.value;
      } else {
        const extra = document.createElement('option');
        extra.value = paramService;
        extra.textContent = paramService;
        serviceSelect.appendChild(extra);
        serviceSelect.value = paramService;
      }
    }

    const syncChips = () => {
      chips.forEach((chip) => {
        chip.setAttribute('aria-pressed', String(chip.dataset.serviceChip === serviceSelect.value));
      });
    };

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        serviceSelect.value = chip.dataset.serviceChip;
        syncChips();
        updatePreview();
      });
    });

    const buildMessage = () => {
      const name = (nameInput.value || '').trim() || '[Your name]';
      const service = serviceSelect.value || 'Photography';
      const date = dateInput.value ? ` for ${dateInput.value}` : ' (date flexible / to be discussed)';
      const loc = (locInput.value || '').trim();
      const details = (detailsInput.value || '').trim();

      let msg = `Hello Ace, I'm ${name}.\nI'd like to ask about: ${service}${date}.`;
      if (loc) msg += `\nLocation: ${loc}`;
      if (details) msg += `\nDetails: ${details}`;
      msg += `\n\nLooking forward to hearing from you.`;
      return msg;
    };

    const updatePreview = () => {
      const msg = buildMessage();
      if (previewEl) previewEl.textContent = msg;
      if (emailBtn) {
        const subject = encodeURIComponent(`Booking enquiry — ${serviceSelect.value}`);
        const body = encodeURIComponent(msg);
        emailBtn.href = ct.email ? `mailto:${ct.email}?subject=${subject}&body=${body}` : '#';
      }
    };

    [nameInput, serviceSelect, dateInput, locInput, detailsInput].forEach((el) => {
      if (el) el.addEventListener('input', () => {
        syncChips();
        updatePreview();
      });
      if (el) el.addEventListener('change', () => {
        syncChips();
        updatePreview();
      });
    });

    syncChips();
    updatePreview();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!nameInput.value.trim()) {
        nameInput.focus();
        statusEl.textContent = 'Please add your name so Ceasar knows who is writing.';
        return;
      }
      const msg = buildMessage();
      if (ct.whatsapp) {
        window.open(`https://wa.me/${ct.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        statusEl.textContent = 'Opening WhatsApp with your message filled in.';
      } else {
        statusEl.textContent = 'Preview mode: add Ceasar’s WhatsApp number in assets/config.js (contacts.whatsapp) to send directly. You can copy this message right now using the button below.';
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const msg = buildMessage();
        try {
          await navigator.clipboard.writeText(msg);
          copyBtn.textContent = 'Copied! Paste anywhere ✓';
          statusEl.textContent = 'Message copied to your clipboard.';
          setTimeout(() => { copyBtn.textContent = 'Copy message'; }, 2400);
        } catch {
          statusEl.textContent = 'Select and copy the message preview above to send it.';
        }
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener('click', (e) => {
        if (!ct.email) {
          e.preventDefault();
          statusEl.textContent = 'Email address is not added yet — enter it in assets/config.js (contacts.email).';
        }
      });
    }

    if (waBtn && !ct.whatsapp) {
      waBtn.textContent = 'Preview WhatsApp message →';
    }

    // Direct contact channel cards
    const chRoot = $('#contact-channels');
    if (chRoot) {
      const channels = [
        {
          label: 'WhatsApp',
          color: 'lime',
          value: ct.whatsapp ? `+${ct.whatsapp}` : 'Number to be added',
          note: ct.whatsapp ? 'Fastest way to check a date.' : 'Set contacts.whatsapp in assets/config.js',
          href: ct.whatsapp ? `https://wa.me/${ct.whatsapp}` : '',
          cta: ct.whatsapp ? 'Open WhatsApp →' : 'Placeholder'
        },
        {
          label: 'Phone call',
          color: 'blue',
          value: ct.phone || 'Number to be added',
          note: ct.phone ? 'Tap to call directly from mobile.' : 'Set contacts.phone in assets/config.js',
          href: ct.phone ? `tel:${ct.phone.replace(/\s+/g, '')}` : '',
          cta: ct.phone ? 'Call Ceasar →' : 'Placeholder'
        },
        {
          label: 'Email',
          color: 'pink',
          value: ct.email || 'Email to be added',
          note: ct.email ? 'Great for event briefs or artwork references.' : 'Set contacts.email in assets/config.js',
          href: ct.email ? `mailto:${ct.email}` : '',
          cta: ct.email ? 'Send email →' : 'Placeholder'
        },
        {
          label: 'Instagram',
          color: 'sun',
          value: ct.instagramHandle || (ct.instagram ? 'Visit profile' : 'Link to be added'),
          note: ct.instagram ? 'Recent frames and visual studies.' : 'Set contacts.instagram in assets/config.js',
          href: ct.instagram || '',
          cta: ct.instagram ? 'Open Instagram →' : 'Placeholder'
        }
      ];

      chRoot.innerHTML = channels.map((ch) => `
        <article class="contact-card ${ch.color} rv">
          <div class="stack-sm">
            <span class="eyebrow">${ch.label}</span>
            <div class="contact-card__value">${ch.value}</div>
            <p style="font-size:0.9rem;opacity:0.86;">${ch.note}</p>
          </div>
          ${ch.href
            ? `<a class="card-link" href="${ch.href}" ${ch.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${ch.cta}</a>`
            : `<span class="card-link" style="opacity:0.65;">${ch.cta}</span>`}
        </article>
      `).join('');
    }

    // Service areas list
    const areaRoot = $('#service-areas-list');
    if (areaRoot && Array.isArray(C.serviceAreas)) {
      areaRoot.innerHTML = C.serviceAreas.map((a) => `
        <div class="area-row ${a.primary ? 'area-row--primary' : ''}">
          <div>
            <strong>${a.name}</strong>
            <div style="font-size:0.88rem;opacity:0.82;">${a.note}</div>
          </div>
          ${a.primary ? '<span class="sample-tag" style="background:var(--lime);color:var(--ink);">Home base</span>' : ''}
        </div>
      `).join('');
    }
  }

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initFooterContacts();
    initHomePage();
    initPhotosPage();
    initFilmsPage();
    initArtPage();
    initServicesPage();
    initAboutPage();
    initBookPage();
    initScrollEffects();
  });
})();
