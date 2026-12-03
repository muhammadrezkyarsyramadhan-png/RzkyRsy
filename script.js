/* =========================================================
   RzkyRsy Portfolio — Interactions
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Projects (shared with the Library data) ---------- */
  const projectGrid = document.getElementById('projectGrid');
  const projectFilters = document.getElementById('projectFilters');

  if (projectGrid && projectFilters && window.LIBRARY) {
    const projects = window.LIBRARY.projects;
    const categories = [...new Set(projects.map(project => project.category))];

    projectFilters.replaceChildren();
    ['all', ...categories].forEach(category => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-btn';
      button.dataset.filter = category;
      button.textContent = category === 'all' ? 'All' : category;
      if (category === 'all') button.classList.add('active');
      projectFilters.appendChild(button);
    });

    projectGrid.replaceChildren(...projects.map((project, index) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.dataset.category = project.category;
      card.dataset.title = `${project.title} — ${project.issuer}`;
      card.dataset.categoryLabel = project.category;
      card.dataset.desc = project.desc;
      card.dataset.role = project.role;
      card.dataset.tech = project.tech.join(',');
      card.dataset.images = project.imgs.map(image => `library/${image}`).join(',');
      card.dataset.live = project.live || '';
      card.dataset.source = project.source || '';
      card.dataset.reveal = '';
      card.dataset.revealDelay = String(Math.min(index + 1, 4));

      const media = document.createElement('div');
      media.className = 'project-media';
      const categoryTag = document.createElement('span');
      categoryTag.className = 'project-category-tag';
      categoryTag.textContent = project.category;
      const slides = document.createElement('div');
      slides.className = 'slides';
      const image = document.createElement('img');
      image.src = `library/${project.imgs[0]}`;
      image.alt = `Tampilan ${project.title}`;
      image.loading = 'lazy';
      slides.appendChild(image);
      media.append(categoryTag, slides);

      const body = document.createElement('div');
      body.className = 'project-body';
      const titleRow = document.createElement('div');
      titleRow.className = 'project-title-row';
      const title = document.createElement('h3');
      title.textContent = project.title;
      titleRow.appendChild(title);
      const description = document.createElement('p');
      description.className = 'project-desc';
      description.textContent = project.desc;

      const techBadges = document.createElement('div');
      techBadges.className = 'tech-badges';
      project.tech.forEach(technology => {
        const badge = document.createElement('span');
        badge.className = 'tech-badge';
        badge.textContent = technology;
        techBadges.appendChild(badge);
      });

      const links = document.createElement('div');
      links.className = 'project-links';
      const detailButton = document.createElement('button');
      detailButton.type = 'button';
      detailButton.className = 'btn btn-ghost btn-sm';
      detailButton.dataset.openDetail = '';
      detailButton.textContent = 'Lihat Detail';
      links.appendChild(detailButton);

      if (project.live) {
        const liveButton = document.createElement('a');
        liveButton.href = project.live;
        liveButton.target = '_blank';
        liveButton.rel = 'noopener';
        liveButton.className = 'btn btn-primary btn-sm';
        liveButton.textContent = 'Live Demo';
        links.appendChild(liveButton);
      }

      if (project.source) {
        const sourceButton = document.createElement('a');
        sourceButton.href = project.source;
        sourceButton.target = '_blank';
        sourceButton.rel = 'noopener';
        sourceButton.className = 'btn btn-outline btn-sm';
        sourceButton.textContent = 'Source Code';
        links.appendChild(sourceButton);
      }

      if (!project.live && !project.source) {
        const linkNote = document.createElement('span');
        linkNote.className = 'link-note';
        linkNote.textContent = 'Belum tersedia secara publik';
        links.appendChild(linkNote);
      }
      body.append(titleRow, description, techBadges, links);
      card.append(media, body);
      return card;
    }));
  }

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const scrolled = window.scrollY > 12;
    header.classList.toggle('scrolled', scrolled);

    const doc = document.documentElement;
    const scrollTotal = doc.scrollHeight - doc.clientHeight;
    const pct = scrollTotal > 0 ? (window.scrollY / scrollTotal) * 100 : 0;
    scrollProgress.style.width = pct + '%';

    backToTop.classList.toggle('show', window.scrollY > 500);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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

  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  }

  hamburgerBtn.addEventListener('click', toggleMobileMenu);

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('open') &&
        !mobileMenu.contains(e.target) &&
        !hamburgerBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* ---------- Scrollspy active nav link ---------- */
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(sec => spy.observe(sec));
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- Skill bar fill on view ---------- */
  const bars = document.querySelectorAll('.bar-fill');
  if ('IntersectionObserver' in window && bars.length) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.style.width = el.dataset.width + '%';
          barObserver.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach(bar => barObserver.observe(bar));
  } else {
    bars.forEach(bar => { bar.style.width = bar.dataset.width + '%'; });
  }

  /* ---------- Project media slider (per card) ---------- */
  document.querySelectorAll('.project-media').forEach(media => {
    const slides = media.querySelector('.slides');
    if (!slides) return;
    const images = slides.querySelectorAll('img');
    const dots = media.querySelectorAll('.mdot');
    const prevBtn = media.querySelector('.media-prev');
    const nextBtn = media.querySelector('.media-next');
    if (images.length <= 1) return;

    let index = 0;

    function update() {
      slides.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    }

    function move(dir) {
      index = (index + dir + images.length) % images.length;
      update();
    }

    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); move(-1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); move(1); });
  });

  /* ---------- Project filter ---------- */
  if (projectFilters && projectGrid) {
    projectFilters.addEventListener('click', (e) => {
      const button = e.target.closest('.filter-btn');
      if (!button) return;

      projectFilters.querySelectorAll('.filter-btn').forEach(filterButton => {
        filterButton.classList.toggle('active', filterButton === button);
      });
      projectGrid.querySelectorAll('.project-card').forEach(card => {
        card.classList.toggle('hidden-card',
          button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter);
      });
    });
  }

  /* ---------- Project detail modal ---------- */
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
    tech.forEach(t => {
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

  document.querySelectorAll('[data-open-detail]').forEach(btn => {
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

  /* ---------- Jumlah di bagian Library (dari library/data.js) ---------- */
  if (window.LIBRARY) {
    const totals = { certs: window.LIBRARY.certs.length, projects: window.LIBRARY.projects.length };
    document.querySelectorAll('[data-count]').forEach(el => { el.textContent = totals[el.dataset.count]; });
  }

});
