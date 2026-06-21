/* ============================================================
   TUMELO KOBOLA — PORTFOLIO  /  main.js
   Preloader, cursor, scroll reveals, progress rail,
   nav behaviour, work carousel, project pages, lightbox
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     PRELOADER
  --------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  const hero = document.getElementById('hero');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader && preloader.classList.add('loaded');
      hero && hero.classList.add('loaded');
      document.body.classList.add('ready');
    }, 1200);
  });
  // Fallback in case load event already fired
  setTimeout(() => {
    preloader && preloader.classList.add('loaded');
    hero && hero.classList.add('loaded');
  }, 2600);

  /* ---------------------------------------------------------
     CUSTOM CURSOR
  --------------------------------------------------------- */
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  if (window.matchMedia('(hover: hover)').matches) {
    document.body.append(dot, ring);
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    function ringLoop(){
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(ringLoop);
    }
    ringLoop();

    const hoverables = 'a, button, .work-card, .pp-asset-card, [role="button"], .skill-tag';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(hoverables)) ring.classList.add('is-active');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(hoverables)) ring.classList.remove('is-active');
    });
  }

  /* ---------------------------------------------------------
     SCROLL-TRIGGERED REVEALS
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------
     NAV: scroll state, hide on scroll-down, active link
  --------------------------------------------------------- */
  const nav = document.getElementById('mainNav');
  const sections = document.querySelectorAll('#mainSite section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .drawer-link');
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);

    if (y > lastY && y > 200) nav.classList.add('nav-hidden');
    else nav.classList.remove('nav-hidden');
    lastY = y;

    // progress rail
    updateRail();
  });

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => sectionObserver.observe(s));

  /* ---------------------------------------------------------
     MOBILE NAV DRAWER
  --------------------------------------------------------- */
  const menuBtn = document.getElementById('menuBtn');
  const drawer = document.getElementById('navDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      drawer.classList.toggle('open');
      document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  /* ---------------------------------------------------------
     PROGRESS RAIL
  --------------------------------------------------------- */
  const railFill = document.getElementById('railFill');
  const railIndex = document.getElementById('railIndex');
  const allSections = ['hero','about','work','services','process','contact'];

  function updateRail(){
    const doc = document.documentElement;
    const scrollTop = window.scrollY;
    const scrollH = doc.scrollHeight - window.innerHeight;
    const pct = scrollH > 0 ? (scrollTop / scrollH) * 100 : 0;
    if (railFill) railFill.style.height = Math.min(100, Math.max(0, pct)) + '%';

    // current section index
    let current = 0;
    allSections.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - window.innerHeight * 0.5) current = i;
    });
    if (railIndex) {
      const num = String(current + 1).padStart(2,'0');
      const total = String(allSections.length).padStart(2,'0');
      railIndex.innerHTML = `<em>${num}</em> / ${total}`;
    }
  }
  updateRail();

  /* ---------------------------------------------------------
     WORK CAROUSEL ARROWS
  --------------------------------------------------------- */
  window.scrollWork = function(dir) {
    const track = document.getElementById('workCarousel');
    if (!track) return;
    const card = track.querySelector('.work-card');
    const step = card ? card.offsetWidth + 28 : 320;
    track.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
  };

  /* ---------------------------------------------------------
     PROJECT PAGES (full-screen overlays)
  --------------------------------------------------------- */
  window.openProject = function(id) {
    const page = document.getElementById('page-' + id);
    if (!page) return;
    document.querySelectorAll('.project-page.open').forEach(p => p.classList.remove('open'));
    page.classList.add('open');
    page.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  };

  window.closeProject = function() {
    document.querySelectorAll('.project-page.open').forEach(p => p.classList.remove('open'));
    document.body.style.overflow = '';
  };

  /* ---------------------------------------------------------
     PROJECT BLOCK ACCORDIONS
  --------------------------------------------------------- */
  window.togglePPBlock = function(headerEl) {
    const body = headerEl.nextElementSibling;
    const isOpen = body.classList.contains('open');
    body.classList.toggle('open', !isOpen);
    headerEl.classList.toggle('active', !isOpen);
  };

  /* ---------------------------------------------------------
     ASSET HORIZONTAL SCROLL BUTTONS
  --------------------------------------------------------- */
  window.scrollAssets = function(btn, dir) {
    const wrap = btn.closest('.pp-asset-scroll-wrap');
    const track = wrap.querySelector('.pp-asset-scroll');
    const card = track.querySelector('.pp-asset-card');
    const step = card ? card.offsetWidth + 18 : 260;
    track.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
  };

  /* ---------------------------------------------------------
     LIGHTBOX
  --------------------------------------------------------- */
  const lightbox = document.getElementById('assetLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxCaption = document.getElementById('lightboxCaption');

  window.openLightbox = function(src, caption) {
    if (!lightbox) return;
    const isVideo = /\.(mp4|webm|mov)$/i.test(src);
    if (isVideo) {
      lightboxImg.style.display = 'none';
      lightboxVideo.style.display = 'block';
      lightboxVideo.querySelector('source').src = src;
      lightboxVideo.load();
      lightboxVideo.play().catch(()=>{});
    } else {
      lightboxVideo.pause();
      lightboxVideo.style.display = 'none';
      lightboxImg.style.display = 'block';
      lightboxImg.src = src;
      lightboxImg.alt = caption || '';
    }
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
  };

  window.closeLightbox = function() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightboxVideo.pause();
  };

  lightbox && lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---------------------------------------------------------
     ESC KEY: close lightbox / project pages
  --------------------------------------------------------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) closeLightbox();
      else if (document.querySelector('.project-page.open')) closeProject();
    }
  });

});
