/* Deck engine: slides, navigation rail, case bar, inspector panels.
   Knows nothing about routing or search; those are separate modules. */
(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const total = slides.length;
  const data = () => window.DECK_SLIDES || {};
  const trackOf = (n) => (slides[n] && slides[n].dataset.track) || 'atlas';
  const trackConfig = (id) => (window.DECK_TRACKS || {})[id] || {};

  const $ = (id) => document.getElementById(id);
  const el = {
    title: $('slideTitle'), subtitle: $('slideSubtitle'), kicker: $('slideKicker'), count: $('slideCount'),
    prev: $('prevBtn'), next: $('nextBtn'),
    caseTitle: $('caseTitle'), caseNote: $('caseNote'), caseStatus: $('caseStatus'), phaseTrack: $('phaseTrack'),
    nav: $('desktopNav'), railGroups: $('railGroups'), mobileList: $('mobileNavList'), mobileNav: $('mobileNav'), mobileSummary: $('mobileNavSummary'),
    related: $('relatedList'), roadblocks: $('roadblockList'), roadblockDetail: $('roadblockDetail'), stateList: $('stateList'),
  };

  let current = 0;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ── navigation rail (rendered from DECK_NAV) ─────────────────────── */
  function navItem(item, withDesc) {
    const [go, label, desc] = item;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'nav-item';
    b.dataset.go = String(go);
    const num = document.createElement('span');
    num.className = 'nav-num';
    num.textContent = String(go).padStart(2, '0');
    const wrap = document.createElement('span');
    wrap.className = 'nav-label';
    wrap.textContent = label;
    if (withDesc && desc) {
      const d = document.createElement('span');
      d.className = 'nav-desc';
      d.textContent = desc;
      wrap.append(d);
    }
    b.append(num, wrap);
    return b;
  }

  function renderNav() {
    el.railGroups.replaceChildren();
    el.mobileList.replaceChildren();
    (window.DECK_NAV || []).forEach((track) => {
      const head = document.createElement('div');
      head.className = 'nav-head nav-track';
      const strong = document.createElement('strong');
      strong.textContent = track.label;
      const span = document.createElement('span');
      span.textContent = track.note || '';
      head.append(strong, span);
      el.railGroups.append(head);
      (track.groups || []).forEach((group) => {
        const details = document.createElement('details');
        details.className = 'nav-group';
        details.open = true;
        const summary = document.createElement('summary');
        summary.className = 'nav-group-label';
        const glyph = document.createElement('span');
        glyph.className = 'folder-glyph';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = '▾';
        summary.append(glyph, document.createTextNode(group.name));
        details.append(summary);
        group.items.forEach((item) => details.append(navItem(item, true)));
        el.railGroups.append(details);
        const mobileGroup = details.cloneNode(true);
        el.mobileList.append(mobileGroup);
      });
    });
  }

  /* ── case bar ─────────────────────────────────────────────────────── */
  function renderCaseBar(n) {
    const cfg = trackConfig(trackOf(n));
    const info = data()[n] || {};
    const status = (cfg.status && cfg.status[n]) || (info.state && info.state[0] && info.state[0][1]) || '';
    el.caseTitle.textContent = cfg.caseTitle || 'Running example';
    el.caseNote.textContent = cfg.caseNote || '';
    el.caseStatus.textContent = status;
    el.phaseTrack.replaceChildren();
    (cfg.phases || []).forEach((phase, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'phase-step';
      b.dataset.go = String(phase.go);
      const line = document.createElement('span');
      line.className = 'phase-line';
      const label = document.createElement('span');
      label.textContent = phase.label;
      b.append(line, label);
      const active = (cfg.phaseForSlide || {})[n];
      b.classList.toggle('active', active === i);
      b.classList.toggle('done', active !== undefined && active !== null && i < active);
      el.phaseTrack.append(b);
    });
  }

  /* ── inspector panels ─────────────────────────────────────────────── */
  function emptyNote(text) {
    const p = document.createElement('p');
    p.className = 'panel-empty';
    p.textContent = text;
    return p;
  }

  function renderRelated(n) {
    el.related.replaceChildren();
    const items = (data()[n] || {}).related || [];
    if (!items.length) { el.related.append(emptyNote('No linked ideas for this slide.')); return; }
    items.forEach(([label, slide]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'panel-card';
      const strong = document.createElement('strong');
      strong.textContent = label;
      const span = document.createElement('span');
      span.textContent = `Open slide ${String(slide).padStart(2, '0')}`;
      b.append(strong, span);
      b.addEventListener('click', () => go(slide));
      el.related.append(b);
    });
  }

  function renderRoadblocks(n) {
    el.roadblocks.replaceChildren();
    el.roadblockDetail.replaceChildren();
    const items = (data()[n] || {}).roadblocks || [];
    if (!items.length) { el.roadblocks.append(emptyNote('No roadblocks recorded for this slide.')); return; }
    items.forEach(([title, cause, response]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'panel-card roadblock-card';
      const strong = document.createElement('strong');
      strong.textContent = title;
      const span = document.createElement('span');
      span.textContent = 'Open to see cause and common response';
      b.append(strong, span);
      b.addEventListener('click', () => {
        el.roadblockDetail.replaceChildren();
        const box = document.createElement('div');
        box.className = 'detail-box';
        const h = document.createElement('h4');
        h.textContent = title;
        const p1 = document.createElement('p');
        p1.innerHTML = '<b>Why it happens:</b> ' + escapeHtml(cause);
        const p2 = document.createElement('p');
        p2.innerHTML = '<b>Common response:</b> ' + escapeHtml(response);
        box.append(h, p1, p2);
        el.roadblockDetail.append(box);
      });
      el.roadblocks.append(b);
    });
  }

  function renderState(n) {
    el.stateList.replaceChildren();
    const items = (data()[n] || {}).state || [];
    if (!items.length) { el.stateList.append(emptyNote('Nothing recorded yet for this slide.')); return; }
    items.forEach(([label, value]) => {
      const item = document.createElement('div');
      item.className = 'state-item';
      const span = document.createElement('span');
      span.textContent = label;
      const strong = document.createElement('strong');
      strong.textContent = value;
      item.append(span, strong);
      el.stateList.append(item);
    });
  }

  function selectPanel(name) {
    document.querySelectorAll('.inspector-tab').forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.panel === name)));
    document.querySelectorAll('.panel-view').forEach((panel) => panel.classList.toggle('active', panel.id === `panel-${name}`));
  }

  /* ── navigation ───────────────────────────────────────────────────── */
  /* Scroll position of the active view, read before any content swap. */
  function currentScrollTop() {
    const column = document.querySelector('.deck-column');
    if (column && !window.matchMedia('(max-width: 1120px)').matches) return column.scrollTop;
    return window.scrollY;
  }

  function go(n, updateRoute) {
    const next = Math.max(0, Math.min(total - 1, Number(n)));
    if (updateRoute !== false && window.Route && window.Route.routeFor(next, null) !== location.hash) {
      /* Capture position before the content swap so the router can memo it. */
      window.__deckMemoHint = { hash: window.Route.routeFor(current, null), top: currentScrollTop() };
    }
    current = next;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    const slide = slides[current];
    el.title.textContent = slide.dataset.title;
    el.subtitle.textContent = slide.dataset.subtitle;
    el.kicker.textContent = slide.dataset.kicker;
    el.count.textContent = `${String(current).padStart(2, '0')} / ${String(total - 1).padStart(2, '0')}`;
    el.prev.disabled = current === 0;
    el.next.disabled = current === total - 1;
    el.next.textContent = current === total - 1 ? 'You are at the end' : 'Next →';
    document.querySelectorAll('.nav-item').forEach((button) => {
      if (Number(button.dataset.go) === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    renderCaseBar(current);
    renderRelated(current);
    renderRoadblocks(current);
    renderState(current);
    selectPanel('related');
    el.mobileSummary.textContent = `Your learning route · Slide ${String(current).padStart(2, '0')}: ${slide.dataset.title}`;
    if (el.mobileNav.open) el.mobileNav.open = false;
    /* The router scrolls when it owns the navigation; only reset position when the route stays put. */
    if (updateRoute !== false) {
      const routeChanges = !window.Route || window.Route.routeFor(current) !== location.hash;
      if (!routeChanges) {
        const deckColumn = document.querySelector('.deck-column');
        if (window.matchMedia('(max-width: 1120px)').matches || !deckColumn) window.scrollTo({ top: 0, behavior: 'smooth' });
        else deckColumn.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    if (updateRoute !== false && window.__deckRoute) window.__deckRoute({ slide: current });
  }

  renderNav();

  document.addEventListener('click', (event) => {
    const navButton = event.target.closest('[data-go]');
    if (navButton) { go(Number(navButton.dataset.go)); return; }
    const tab = event.target.closest('.inspector-tab');
    if (tab) selectPanel(tab.dataset.panel);
  });
  el.prev.addEventListener('click', () => go(current - 1));
  el.next.addEventListener('click', () => go(current + 1));
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); go(current + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(current - 1); }
  });

  window.Deck = {
    slides, total, go, selectPanel, escapeHtml,
    current: () => current,
  };
})();
