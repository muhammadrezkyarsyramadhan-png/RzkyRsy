/* =========================================================
   RzkyRsy Portfolio — Interactions & Anime.js Motion
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const hasAnime = typeof window.anime === 'function';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  /* ---------- Projects (Featured Spotlight + Browser Mockup from library/data.js) ---------- */
  const projectGrid = document.getElementById('projectGrid');

  if (projectGrid && window.LIBRARY) {
    const rawProjects = window.LIBRARY.projects;
    const featuredIdx = rawProjects.findIndex((p) => Boolean(p.live));
    const orderedProjects = featuredIdx > 0
      ? [rawProjects[featuredIdx], ...rawProjects.slice(0, featuredIdx), ...rawProjects.slice(featuredIdx + 1)]
      : rawProjects;

    projectGrid.replaceChildren(
      ...orderedProjects.map((project, idx) => {
        const isFeatured = idx === 0 && Boolean(project.live);
        const card = document.createElement('article');
        card.className = `project-card spotlight-card${isFeatured ? ' is-featured' : ''}`;
        if (!isFeatured) card.dataset.tilt = '';
        card.dataset.title = `${project.title} — ${project.issuer}`;
        card.dataset.desc = project.desc;
        card.dataset.role = project.role;
        card.dataset.tech = (project.tech || []).join(',');
        card.dataset.images = (project.imgs || []).map((img) => `library/${img}`).join(',');
        card.dataset.imgLabels = (project.imgLabels || []).join(',');
        card.dataset.live = project.live || '';
        card.dataset.source = project.source || '';
        card.dataset.url = `${project.id || 'project'}.rzky.dev`;
        card.dataset.reveal = '';

        const frame = document.createElement('div');
        frame.className = 'browser-frame';

        const bar = document.createElement('div');
        bar.className = 'browser-bar';
        bar.setAttribute('aria-hidden', 'true');
        bar.innerHTML = `<span class="b-dots"><i></i><i></i><i></i></span><span class="b-url">${project.live ? project.live.replace(/^https?:\/\//, '').replace(/\/$/, '') : `${project.id || 'app'}.rzky.dev`}</span>${project.live ? '<span class="live-badge">LIVE</span>' : ''}`;

        const media = document.createElement('div');
        media.className = 'project-media';
        const slides = document.createElement('div');
        slides.className = 'slides';
        const img = document.createElement('img');
        img.src = `library/${project.imgs[0]}`;
        img.alt = `Tampilan ${project.title}`;
        img.loading = idx === 0 ? 'eager' : 'lazy';
        slides.appendChild(img);
        media.append(slides);
        frame.append(bar, media);

        const body = document.createElement('div');
        body.className = 'project-body';

        if (isFeatured) {
          const feat = document.createElement('span');
          feat.className = 'featured-pill';
          feat.textContent = '★ Featured Live Project';
          body.appendChild(feat);
        }

        const titleRow = document.createElement('div');
        titleRow.className = 'project-title-row';
        const titleWrap = document.createElement('div');
        const title = document.createElement('h3');
        title.textContent = project.title;
        const issuerSub = document.createElement('div');
        issuerSub.className = 'project-issuer-sub';
        issuerSub.textContent = project.issuer;
        titleWrap.append(title, issuerSub);
        titleRow.appendChild(titleWrap);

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
        detailBtn.className = isFeatured ? 'btn btn-outline btn-sm' : 'btn btn-ghost btn-sm';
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
          note.textContent = 'Private';
          links.appendChild(note);
        }

        body.append(titleRow, desc, techBadges, links);
        card.append(frame, body);
        return card;
      })
    );
  }

  /* ---------- Library Bento Showcase (dynamic previews from library/data.js) ---------- */
  if (window.LIBRARY) {
    const certFan = document.getElementById('libraryCertFan');
    if (certFan) {
      const fanCerts = window.LIBRARY.certs.slice(0, 3);
      certFan.replaceChildren(
        ...fanCerts.map((c) => {
          const div = document.createElement('div');
          div.className = 'fan-card';
          const img = document.createElement('img');
          img.src = `library/${c.img}`;
          img.alt = c.title;
          img.loading = 'lazy';
          div.appendChild(img);
          return div;
        })
      );
    }

    const projectCollage = document.getElementById('libraryProjectCollage');
    if (projectCollage) {
      const collageProjects = window.LIBRARY.projects.slice(0, 4);
      projectCollage.replaceChildren(
        ...collageProjects.map((p) => {
          const tile = document.createElement('div');
          tile.className = 'collage-tile';
          const img = document.createElement('img');
          img.src = `library/${p.imgs[0]}`;
          img.alt = p.title;
          img.loading = 'lazy';
          tile.appendChild(img);
          return tile;
        })
      );
    }

    const issuers = new Set(window.LIBRARY.certs.map((c) => c.issuer.split(' (')[0])).size;
    const verified = window.LIBRARY.certs.filter((c) => Boolean(c.url)).length;
    const liveApps = window.LIBRARY.projects.filter((p) => Boolean(p.live)).length;
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
    setTxt('libIssuersCount', issuers);
    setTxt('libVerifiedCount', verified);
    setTxt('libLiveCount', liveApps);
  }

  /* ---------- Project Grid / List View Switcher ---------- */
  const viewBtns = document.querySelectorAll('.view-btn');
  if (projectGrid && viewBtns.length) {
    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.viewMode;
        viewBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        projectGrid.classList.toggle('list-view', mode === 'list');

        if (hasAnime && !reducedMotion) {
          const visibleCards = projectGrid.querySelectorAll('.project-card:not(.hidden-card)');
          anime({
            targets: visibleCards,
            opacity: [0.2, 1],
            translateY: [10, 0],
            duration: 380,
            delay: anime.stagger(35),
            easing: 'easeOutCubic',
          });
        }
      });
    });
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

  /* ---------- Header scroll state, parallax, timeline draw & progress ring ---------- */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const bttRingFill = document.getElementById('bttRingFill');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const heroTextEl = document.querySelector('.hero-text');
  const heroVisualEl = document.querySelector('.hero-visual');
  const timelineEl = document.getElementById('journeyTimeline');
  const timelineProgress = document.getElementById('timelineProgress');
  const marqueeEl = document.querySelector('.stack-marquee');
  const RING_CIRCUMFERENCE = 125.66;

  let ticking = false;
  function updateScrollEffects() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    header.classList.toggle('scrolled', y > 16);

    const doc = document.documentElement;
    const scrollTotal = doc.scrollHeight - doc.clientHeight;
    const ratio = scrollTotal > 0 ? Math.min(Math.max(y / scrollTotal, 0), 1) : 0;
    scrollProgress.style.width = `${ratio * 100}%`;

    if (bttRingFill) {
      bttRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
    }

    backToTop.classList.toggle('show', y > 420);

    if (!reducedMotion) {
      // Ambient hero orb parallax
      if (parallaxEls.length && y < vh * 1.4) {
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0;
          el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
        });
      }

      // Hero depth scroll-out
      if (y < vh * 1.05) {
        const hp = Math.min(y / (vh * 0.85), 1);
        if (heroTextEl) {
          heroTextEl.style.transform = `translate3d(0, ${(-hp * 38).toFixed(1)}px, 0)`;
          heroTextEl.style.opacity = String((1 - hp * 0.68).toFixed(3));
        }
        if (heroVisualEl) {
          heroVisualEl.style.transform = `translate3d(0, ${(hp * 26).toFixed(1)}px, 0) scale(${(1 - hp * 0.06).toFixed(3)})`;
          heroVisualEl.style.opacity = String((1 - hp * 0.5).toFixed(3));
        }
      }

      // Subtle marquee horizontal drift linked to scroll
      if (marqueeEl) {
        const mRect = marqueeEl.getBoundingClientRect();
        if (mRect.bottom > 0 && mRect.top < vh) {
          const drift = ((vh - mRect.top) / (vh + mRect.height) - 0.5) * -40;
          marqueeEl.style.setProperty('--marquee-drift', `${drift.toFixed(1)}px`);
        }
      }

      // Self-drawing timeline vertical progress bar
      if (timelineEl && timelineProgress) {
        const tRect = timelineEl.getBoundingClientRect();
        const triggerPoint = vh * 0.68;
        const progress = (triggerPoint - tRect.top) / Math.max(tRect.height, 1);
        const clamped = Math.min(Math.max(progress, 0), 1);
        timelineProgress.style.height = `${(clamped * 100).toFixed(2)}%`;
      }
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

  /* ---------- Scroll Reveal (Anime.js bidirectional replay + fallback) ---------- */
  const staggerGrids = document.querySelectorAll('[data-stagger-grid]');
  const staggeredItems = new Set();
  staggerGrids.forEach((grid) => {
    grid.querySelectorAll('[data-reveal]').forEach((item) => staggeredItems.add(item));
  });

  function playReveal(el) {
    if (!hasAnime) {
      el.classList.add('in-view');
      return;
    }
    anime.remove(el);
    if (el.classList.contains('bento-lead')) {
      anime({ targets: el, opacity: [0, 1], translateX: [-32, 0], duration: 760, easing: 'easeOutExpo' });
    } else if (el.classList.contains('terminal-card')) {
      anime({ targets: el, opacity: [0, 1], translateX: [32, 0], scale: [0.97, 1], duration: 780, easing: 'easeOutExpo' });
    } else if (el.classList.contains('section-head')) {
      anime({ targets: el, opacity: [0, 1], translateY: [26, 0], scale: [0.96, 1], duration: 720, easing: 'easeOutExpo' });
    } else if (el.classList.contains('lib-showcase')) {
      anime({ targets: el, opacity: [0, 1], translateY: [32, 0], scale: [0.95, 1], duration: 780, easing: 'easeOutExpo' });
    } else if (el.classList.contains('timeline-item')) {
      anime({ targets: el, opacity: [0, 1], translateX: [-20, 0], duration: 640, easing: 'easeOutCubic' });
    } else {
      anime({ targets: el, opacity: [0, 1], translateY: [24, 0], duration: 680, easing: 'easeOutCubic' });
    }
  }

  function resetReveal(el) {
    if (!hasAnime) {
      el.classList.remove('in-view');
      return;
    }
    anime.remove(el);
    el.style.opacity = '0';
    if (el.classList.contains('bento-lead')) {
      el.style.transform = 'translateX(-32px)';
    } else if (el.classList.contains('terminal-card')) {
      el.style.transform = 'translateX(32px) scale(0.97)';
    } else if (el.classList.contains('timeline-item')) {
      el.style.transform = 'translateX(-20px)';
    } else {
      el.style.transform = 'translateY(24px)';
    }
  }

  if ('IntersectionObserver' in window && !reducedMotion) {
    // Staggered grids (Tech stack, tools & projects) — replay on re-enter
    const gridObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const cards = entry.target.querySelectorAll('[data-reveal]');
          if (entry.isIntersecting) {
            if (hasAnime) {
              anime.remove(cards);
              anime({
                targets: cards,
                opacity: [0, 1],
                translateY: [22, 0],
                scale: [0.96, 1],
                duration: 620,
                delay: anime.stagger(48),
                easing: 'easeOutCubic',
              });
            } else {
              cards.forEach((c) => c.classList.add('in-view'));
            }
          } else {
            if (hasAnime) {
              anime.remove(cards);
              cards.forEach((c) => {
                c.style.opacity = '0';
                c.style.transform = 'translateY(22px) scale(0.96)';
              });
            } else {
              cards.forEach((c) => c.classList.remove('in-view'));
            }
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );
    staggerGrids.forEach((g) => gridObserver.observe(g));

    // Individual reveal elements — replay on scroll up & down
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playReveal(entry.target);
          } else {
            resetReveal(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -4% 0px' }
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

  /* ---------- Project Detail Modal ---------- */
  const modal = document.getElementById('projectModal');
  const modalImage = document.getElementById('modalImage');
  const modalUrl = document.getElementById('modalUrl');
  const modalViews = document.getElementById('modalViews');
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
    const images = card.dataset.images ? card.dataset.images.split(',').filter(Boolean) : [];
    const imgLabels = card.dataset.imgLabels ? card.dataset.imgLabels.split(',') : [];
    const firstImg = images[0] || (card.querySelector('.slides img') ? card.querySelector('.slides img').src : '');
    const live = card.dataset.live;
    const source = card.dataset.source;

    if (modalUrl) {
      modalUrl.textContent = live ? live.replace(/^https?:\/\//, '').replace(/\/$/, '') : (card.dataset.url || 'rzkyrsy.dev');
    }

    modalImage.src = firstImg;
    modalImage.alt = title;
    if (modalViews) {
      modalViews.innerHTML = '';
      if (images.length > 1) {
        images.forEach((src, i) => {
          const vb = document.createElement('button');
          vb.type = 'button';
          vb.textContent = imgLabels[i] || `View ${i + 1}`;
          vb.setAttribute('aria-pressed', String(i === 0));
          vb.addEventListener('click', () => {
            modalImage.src = src;
            modalViews.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === vb)));
          });
          modalViews.appendChild(vb);
        });
      }
    }
    modalCategory.textContent = categoryLabel;
    modalCategory.style.display = categoryLabel ? 'inline-block' : 'none';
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

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-detail]');
    if (!btn) return;
    const card = btn.closest('.project-card');
    if (card) openModal(card);
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
});
