/* =========================================================
   RzkyRsy Portfolio — Interactions & Anime.js Motion
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const hasAnime = typeof window.anime === 'function';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  /* ---------- Projects (rendered dynamically from library/data.js) ---------- */
  const projectGrid = document.getElementById('projectGrid');
  const projectFilters = document.getElementById('projectFilters');

  if (projectGrid && projectFilters && window.LIBRARY) {
    const projects = window.LIBRARY.projects;
    const categories = [...new Set(projects.map((p) => p.category))];

    projectFilters.replaceChildren();
    ['all', ...categories].forEach((category) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn';
      btn.dataset.filter = category;
      btn.textContent = category === 'all' ? 'All' : category;
      if (category === 'all') btn.classList.add('active');
      projectFilters.appendChild(btn);
    });

    projectGrid.replaceChildren(
      ...projects.map((project) => {
        const card = document.createElement('article');
        card.className = 'project-card spotlight-card';
        card.dataset.tilt = '';
        card.dataset.category = project.category;
        card.dataset.title = `${project.title} — ${project.issuer}`;
        card.dataset.categoryLabel = project.category;
        card.dataset.desc = project.desc;
        card.dataset.role = project.role;
        card.dataset.tech = (project.tech || []).join(',');
        card.dataset.images = (project.imgs || []).map((img) => `library/${img}`).join(',');
        card.dataset.live = project.live || '';
        card.dataset.source = project.source || '';
        card.dataset.reveal = '';

        const media = document.createElement('div');
        media.className = 'project-media';
        const categoryTag = document.createElement('span');
        categoryTag.className = 'project-category-tag';
        categoryTag.textContent = project.category;
        const slides = document.createElement('div');
        slides.className = 'slides';
        const img = document.createElement('img');
        img.src = `library/${project.imgs[0]}`;
        img.alt = `Tampilan ${project.title}`;
        img.loading = 'lazy';
        slides.appendChild(img);
        media.append(categoryTag, slides);

        const body = document.createElement('div');
        body.className = 'project-body';
        const titleRow = document.createElement('div');
        titleRow.className = 'project-title-row';
        const title = document.createElement('h3');
        title.textContent = project.title;
        titleRow.appendChild(title);
        const desc = document.createElement('p');
        desc.className = 'project-desc';
        desc.textContent = project.desc;

        const techBadges = document.createElement('div');
        techBadges.className = 'tech-badges';
        (project.tech || []).forEach((t) => {
          const badge = document.createElement('span');
          badge.className = 'tech-badge';
          badge.textContent = t;
          techBadges.appendChild(badge);
        });

        const links = document.createElement('div');
        links.className = 'project-links';
        const detailBtn = document.createElement('button');
        detailBtn.type = 'button';
        detailBtn.className = 'btn btn-ghost btn-sm';
        detailBtn.dataset.openDetail = '';
        detailBtn.textContent = 'Lihat Detail';
        links.appendChild(detailBtn);

        if (project.live) {
          const liveBtn = document.createElement('a');
          liveBtn.href = project.live;
          liveBtn.target = '_blank';
          liveBtn.rel = 'noopener';
          liveBtn.className = 'btn btn-primary btn-sm';
          liveBtn.textContent = 'Live Demo';
          links.appendChild(liveBtn);
        }

        if (project.source) {
          const sourceBtn = document.createElement('a');
          sourceBtn.href = project.source;
          sourceBtn.target = '_blank';
          sourceBtn.rel = 'noopener';
          sourceBtn.className = 'btn btn-outline btn-sm';
          sourceBtn.textContent = 'Source Code';
          links.appendChild(sourceBtn);
        }

        if (!project.live && !project.source) {
          const note = document.createElement('span');
          note.className = 'link-note';
          note.textContent = 'Private project';
          links.appendChild(note);
        }

        body.append(titleRow, desc, techBadges, links);
        card.append(media, body);
        return card;
      })
    );
  }

  /* ---------- Sync counts from library/data.js ---------- */
  if (window.LIBRARY) {
    const totals = {
      certs: window.LIBRARY.certs.length,
      projects: window.LIBRARY.projects.length,
    };
    document.querySelectorAll('[data-count]').forEach((el) => {
      const val = totals[el.dataset.count];
      if (typeof val === 'number') {
        el.textContent = String(val);
        if (el.hasAttribute('data-count-up')) {
          el.dataset.countUp = String(val);
        }
      }
    });
  }

  /* ---------- Header scroll state & parallax orbs ---------- */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const parallaxEls = document.querySelectorAll('[data-parallax]');

  let ticking = false;
  function updateScrollEffects() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 16);

    const doc = document.documentElement;
    const scrollTotal = doc.scrollHeight - doc.clientHeight;
    const pct = scrollTotal > 0 ? (y / scrollTotal) * 100 : 0;
    scrollProgress.style.width = pct + '%';

    backToTop.classList.toggle('show', y > 480);

    if (!reducedMotion && parallaxEls.length && y < window.innerHeight * 1.4) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0;
        el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
      });
    }
    ticking = false;
  }

  document.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }, { passive: true });
  updateScrollEffects();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile hamburger menu ---------- */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (e) => {
    if (
      mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburgerBtn.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* ---------- Scrollspy active nav link ---------- */
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = Array.from(navLinks)
    .map((link) => {
      const href = link.getAttribute('href');
      return href && href.startsWith('#') ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  const uniqueSections = [...new Set(sections)];
  function setActiveLink(id) {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  }

  if ('IntersectionObserver' in window && uniqueSections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );
    uniqueSections.forEach((sec) => spy.observe(sec));
  }

  /* ---------- Anime.js Hero Entrance & Floating Chips ---------- */
  const heroItems = document.querySelectorAll('.hero-anim');
  if (hasAnime && !reducedMotion) {
    anime({
      targets: heroItems,
      opacity: [0, 1],
      translateY: [26, 0],
      duration: 850,
      delay: anime.stagger(85, { start: 120 }),
      easing: 'easeOutExpo',
    });

    // Subtle floating motion on hero tech badges
    document.querySelectorAll('[data-float]').forEach((chip, i) => {
      anime({
        targets: chip,
        translateY: [i % 2 === 0 ? -7 : 7, i % 2 === 0 ? 7 : -7],
        duration: 2800 + i * 350,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine',
      });
    });

    // Hero stat counters
    document.querySelectorAll('[data-count-up]').forEach((el) => {
      const target = parseInt(el.dataset.countUp, 10) || parseInt(el.textContent, 10) || 0;
      const obj = { val: 0 };
      anime({
        targets: obj,
        val: target,
        round: 1,
        duration: 1200,
        delay: 480,
        easing: 'easeOutExpo',
        update: () => {
          el.textContent = obj.val;
        },
      });
    });
  } else {
    heroItems.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  /* ---------- Role typing animation ---------- */
  const roleEl = document.getElementById('roleTyped');
  if (roleEl && !reducedMotion) {
    const roles = [
      'Frontend & Fullstack Developer',
      'React & Next.js Builder',
      'Laravel Web Developer',
      'AI Engineering Enthusiast',
    ];
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = true;

    const tickRole = () => {
      const current = roles[rIdx];
      if (!deleting) {
        cIdx++;
        roleEl.textContent = current.slice(0, cIdx);
        if (cIdx >= current.length) {
          deleting = true;
          setTimeout(tickRole, 1900);
          return;
        }
        setTimeout(tickRole, 55);
      } else {
        cIdx--;
        roleEl.textContent = current.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          setTimeout(tickRole, 320);
          return;
        }
        setTimeout(tickRole, 32);
      }
    };
    setTimeout(tickRole, 2200);
  }

  /* ---------- Scroll Reveal (Anime.js + fallback) ---------- */
  const staggerGrids = document.querySelectorAll('[data-stagger-grid]');
  const staggeredItems = new Set();
  staggerGrids.forEach((grid) => {
    grid.querySelectorAll('[data-reveal]').forEach((item) => staggeredItems.add(item));
  });

  if ('IntersectionObserver' in window && !reducedMotion) {
    // Staggered grids (Tech stack & tools)
    const gridObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cards = entry.target.querySelectorAll('[data-reveal]');
          if (hasAnime) {
            anime({
              targets: cards,
              opacity: [0, 1],
              translateY: [22, 0],
              scale: [0.96, 1],
              duration: 680,
              delay: anime.stagger(55),
              easing: 'easeOutCubic',
            });
          } else {
            cards.forEach((c) => c.classList.add('in-view'));
          }
          gridObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    staggerGrids.forEach((g) => gridObserver.observe(g));

    // Individual reveal elements
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (hasAnime) {
            anime({
              targets: el,
              opacity: [0, 1],
              translateY: [24, 0],
              duration: 720,
              easing: 'easeOutCubic',
            });
          } else {
            el.classList.add('in-view');
          }
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (!staggeredItems.has(el)) revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Interactive Spotlight Glow on Cards ---------- */
  if (!isTouch) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    /* ---------- Subtle 3D Tilt on Desktop ---------- */
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------- Project Filter with Anime.js ---------- */
  if (projectFilters && projectGrid) {
    projectFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      projectFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      const filter = btn.dataset.filter;
      const visible = [];

      projectGrid.querySelectorAll('.project-card').forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !match);
        if (match) visible.push(card);
      });

      if (hasAnime && !reducedMotion && visible.length) {
        anime({
          targets: visible,
          opacity: [0, 1],
          translateY: [14, 0],
          scale: [0.97, 1],
          duration: 420,
          delay: anime.stagger(55),
          easing: 'easeOutCubic',
        });
      }
    });
  }

  /* ---------- Project Detail Modal ---------- */
  const modal = document.getElementById('projectModal');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalRole = document.getElementById('modalRole');
  const modalTech = document.getElementById('modalTech');
  const modalLinks = document.getElementById('modalLinks');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  let lastFocusedEl = null;

  function openModal(card) {
    const title = card.dataset.title || card.querySelector('h3').textContent;
    const categoryLabel = card.dataset.categoryLabel || '';
    const desc = card.dataset.desc || '';
    const role = card.dataset.role || 'Belum ada detail peran untuk proyek ini.';
    const tech = (card.dataset.tech || '').split(',').filter(Boolean);
    const images = card.dataset.images ? card.dataset.images.split(',') : [];
    const firstImg = images[0] || (card.querySelector('.slides img') ? card.querySelector('.slides img').src : '');
    const live = card.dataset.live;
    const source = card.dataset.source;

    modalImage.src = firstImg;
    modalImage.alt = title;
    modalCategory.textContent = categoryLabel;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalRole.textContent = role;

    modalTech.innerHTML = '';
    tech.forEach((t) => {
      const span = document.createElement('span');
      span.className = 'tech-badge';
      span.textContent = t;
      modalTech.appendChild(span);
    });

    modalLinks.innerHTML = '';
    if (live) {
      const a = document.createElement('a');
      a.href = live;
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = 'btn btn-primary btn-sm';
      a.textContent = 'Live Demo';
      modalLinks.appendChild(a);
    }
    if (source) {
      const a = document.createElement('a');
      a.href = source;
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = 'btn btn-outline btn-sm';
      a.textContent = 'Source Code';
      modalLinks.appendChild(a);
    }
    if (!live && !source) {
      const p = document.createElement('span');
      p.className = 'link-note';
      p.textContent = 'Belum tersedia secara publik.';
      modalLinks.appendChild(p);
    }

    lastFocusedEl = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  document.querySelectorAll('[data-open-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      if (card) openModal(card);
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
});
