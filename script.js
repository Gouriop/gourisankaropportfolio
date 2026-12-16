(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (selector) => document.querySelector(selector);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  /* ------------------------------------------------------------------------
     Theme Switcher
     ------------------------------------------------------------------------ */
  const themeToggle = $('#theme-toggle');
  const themeLabel = $('#theme-label');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (themeLabel) {
      themeLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
    }
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------------------
     Profile & Hero
     ------------------------------------------------------------------------ */
  const { profile } = data;
  document.title = `${profile.name} — Robotics, 3D Printing Control & Instrumentation`;

  const brandText = $('.brand-text');
  if (brandText) brandText.textContent = profile.name;

  const heroStatus = $('#hero-status');
  if (heroStatus) heroStatus.textContent = profile.status;

  const heroTitle = $('#hero-title');
  if (heroTitle && profile.titleHtml) heroTitle.innerHTML = profile.titleHtml;

  const heroSummary = $('#hero-summary');
  if (heroSummary) heroSummary.textContent = profile.summary;

  const heroMeta = $('#hero-meta');
  if (heroMeta) {
    heroMeta.innerHTML = '';
    profile.meta.forEach((item) => {
      const wrap = el('div', 'hero-meta-item');
      wrap.appendChild(el('dt', '', item.label));
      wrap.appendChild(el('dd', '', item.value));
      heroMeta.appendChild(wrap);
    });
  }

  const footerCopy = $('#footer-copy');
  if (footerCopy) {
    footerCopy.textContent = `© ${new Date().getFullYear()} ${profile.name}`;
  }

  const footerCoords = $('#footer-coords');
  if (footerCoords) footerCoords.textContent = profile.footerCoords;

  /* ------------------------------------------------------------------------
     Copy Email Action
     ------------------------------------------------------------------------ */
  const copyHeroBtn = $('#copy-email-hero');
  const copyHeroLabel = $('#copy-email-label');

  async function copyToClipboard(text, labelNode, defaultText) {
    try {
      await navigator.clipboard.writeText(text);
      if (labelNode) {
        labelNode.textContent = 'Copied to clipboard';
        setTimeout(() => {
          labelNode.textContent = defaultText;
        }, 1800);
      }
    } catch {
      window.location.href = `mailto:${text}`;
    }
  }

  if (copyHeroBtn) {
    copyHeroBtn.addEventListener('click', () => {
      copyToClipboard(profile.email, copyHeroLabel, 'Copy Email');
    });
  }

  /* ------------------------------------------------------------------------
     Projects & Filtering
     ------------------------------------------------------------------------ */
  let activeFilter = 'All';
  const filtersContainer = $('#project-filters');
  const projectList = $('#project-list');

  function renderFilters() {
    if (!filtersContainer) return;
    filtersContainer.innerHTML = '';
    data.filters.forEach((filterName) => {
      const btn = el('button', 'filter-btn', filterName);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(filterName === activeFilter));
      btn.addEventListener('click', () => {
        activeFilter = filterName;
        renderFilters();
        renderProjects();
      });
      filtersContainer.appendChild(btn);
    });
  }

  function renderProjects() {
    if (!projectList) return;
    projectList.innerHTML = '';
    const filtered =
      activeFilter === 'All'
        ? data.projects
        : data.projects.filter((p) => p.category === activeFilter);

    filtered.forEach((project) => {
      const row = el('button', 'project-row');
      row.type = 'button';
      row.setAttribute('aria-label', `Inspect ${project.title} specification sheet`);

      const indexNode = el('span', 'project-index mono', project.index);

      const mainNode = el('div', 'project-main');
      mainNode.appendChild(el('h3', 'project-main-title', project.title));
      mainNode.appendChild(el('p', 'project-domain mono', project.domain));
      mainNode.appendChild(el('p', 'project-summary', project.summary));

      const metricsNode = el('div', 'project-metrics');
      project.tags.forEach((tag) => {
        metricsNode.appendChild(el('span', 'tag', tag));
      });

      const ctaNode = el('span', 'project-cta', 'Specs →');

      row.append(indexNode, mainNode, metricsNode, ctaNode);
      row.addEventListener('click', () => openModal(project, row));
      projectList.appendChild(row);
    });
  }

  renderFilters();
  renderProjects();

  /* ------------------------------------------------------------------------
     Capabilities
     ------------------------------------------------------------------------ */
  const capGrid = $('#capabilities-grid');
  if (capGrid) {
    capGrid.innerHTML = '';
    data.capabilities.forEach((cap) => {
      const card = el('article', 'cap-card');
      card.appendChild(el('p', 'cap-number mono', cap.number));
      card.appendChild(el('h3', 'cap-title', cap.title));
      card.appendChild(el('p', 'cap-desc', cap.description));

      const ul = el('ul', 'cap-list');
      cap.items.forEach((item) => ul.appendChild(el('li', '', item)));
      card.appendChild(ul);
      capGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Experience
     ------------------------------------------------------------------------ */
  const expList = $('#experience-list');
  if (expList) {
    expList.innerHTML = '';
    data.experience.forEach((item) => {
      const row = el('article', 'timeline-item');
      row.appendChild(el('div', 'timeline-period mono', item.period));

      const body = el('div');
      body.appendChild(el('h3', 'timeline-role', item.role));
      body.appendChild(el('p', 'timeline-org', item.org));
      body.appendChild(el('p', 'timeline-detail', item.detail));

      row.appendChild(body);
      expList.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     Contact
     ------------------------------------------------------------------------ */
  const contactCopy = $('#contact-copy');
  if (contactCopy) contactCopy.textContent = data.contact.copy;

  const contactLinks = $('#contact-links');
  if (contactLinks) {
    contactLinks.innerHTML = '';
    data.contact.links.forEach((link) => {
      const anchor = el('a', 'contact-row');
      anchor.href = link.url;
      if (link.url.startsWith('http')) {
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
      }

      const label = el('span', 'contact-row-label', link.label);
      const value = el('span', 'contact-row-value', `${link.value} ↗`);
      anchor.append(label, value);

      if (link.copyable) {
        anchor.addEventListener('click', (e) => {
          e.preventDefault();
          copyToClipboard(link.value, value, `${link.value} ↗`);
        });
      }

      contactLinks.appendChild(anchor);
    });
  }

  /* ------------------------------------------------------------------------
     Project Specification Modal
     ------------------------------------------------------------------------ */
  const modalBackdrop = $('#project-modal');
  const modalClose = $('#modal-close');
  let lastTrigger = null;

  function openModal(project, triggerEl) {
    if (!modalBackdrop) return;
    lastTrigger = triggerEl || document.activeElement;

    $('#modal-index').textContent = `${project.index} // SPECIFICATION SHEET`;
    $('#modal-domain').textContent = project.domain;
    $('#modal-title').textContent = project.title;
    $('#modal-summary').textContent = project.summary;
    $('#modal-architecture').textContent = project.architecture;

    const specsGrid = $('#modal-specs');
    specsGrid.innerHTML = '';
    project.specs.forEach((spec) => {
      const item = el('dl', 'spec-item');
      item.style.margin = '0';
      item.appendChild(el('dt', '', spec.label));
      item.appendChild(el('dd', '', spec.value));
      specsGrid.appendChild(item);
    });

    const outcomesList = $('#modal-outcomes');
    outcomesList.innerHTML = '';
    project.outcomes.forEach((outcome) => {
      outcomesList.appendChild(el('li', '', outcome));
    });

    const linksWrap = $('#modal-links');
    linksWrap.innerHTML = '';
    project.links.forEach((link, idx) => {
      const btn = el(
        'a',
        idx === 0 ? 'btn btn-primary' : 'btn btn-secondary',
        `${link.label} ↗`
      );
      btn.href = link.url;
      if (link.url.startsWith('http')) {
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
      } else {
        btn.addEventListener('click', closeModal);
      }
      linksWrap.appendChild(btn);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();

