/* Deck engine: slides, navigation rail, case bar, inspector panels.
   Knows nothing about routing or search; those are separate modules. */
(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const total = slides.length;
  const lastSlide = total - 1;
  const data = () => window.DECK_SLIDES || {};
  const trackOf = (n) => (slides[n] && slides[n].dataset.track) || 'atlas';
  const trackConfig = (id) => (window.DECK_TRACKS || {})[id] || {};
  /* Single home for track lookup; the palette delegates to this (F9). */
  const trackLabel = (n) => trackConfig(trackOf(n)).label || trackOf(n);

  const $ = (id) => document.getElementById(id);
  const el = {
    title: $('slideTitle'), subtitle: $('slideSubtitle'), kicker: $('slideKicker'), count: $('slideCount'),
    prev: $('prevBtn'), next: $('nextBtn'),
    caseTitle: $('caseTitle'), caseNote: $('caseNote'), caseStatus: $('caseStatus'), phaseTrack: $('phaseTrack'),
    railGroups: $('railGroups'), mobileList: $('mobileNavList'), mobileNav: $('mobileNav'), mobileSummary: $('mobileNavSummary'),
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
    b.className = 'nav-item row';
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
      span.className = 'caption';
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
    const status = (info.state && info.state[0] && info.state[0][1]) || '';
    el.caseTitle.textContent = cfg.caseTitle || 'Running example';
    el.caseNote.textContent = cfg.caseNote || '';
    el.caseStatus.textContent = status;
    el.phaseTrack.replaceChildren();
    (cfg.phases || []).forEach((phase, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'phase-step row';
      b.dataset.go = String(phase.go);
      const line = document.createElement('span');
      line.className = 'phase-line';
      const label = document.createElement('span');
      label.textContent = phase.label;
      b.append(line, label);
      const active = (cfg.phaseForSlide || {})[n];
      b.classList.toggle('active', active === i);
      b.classList.toggle('done', active !== undefined && active !== null && i < active);
      /* The case bar is no longer a live region (F12); mark the current step
         so assistive tech can still report progress through the phases. */
      if (active === i) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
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
      b.className = 'panel-card box';
      const strong = document.createElement('strong');
      strong.textContent = label;
      const span = document.createElement('span');
      span.textContent = `Open slide ${String(slide).padStart(2, '0')}`;
      b.append(strong, span);
      b.addEventListener('click', () => window.Route.goTo(slide, null));
      el.related.append(b);
    });
  }

  /* Rendered by index so the router can deep-link one roadblock open
     (#slide-N~rb-N-M) instead of synthesising a click on a card (F16). */
  function openRoadblock(index) {
    const item = ((data()[current] || {}).roadblocks || [])[index];
    if (!item) return;
    const [title, cause, response] = item;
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
  }

  function renderRoadblocks(n) {
    el.roadblocks.replaceChildren();
    el.roadblockDetail.replaceChildren();
    const items = (data()[n] || {}).roadblocks || [];
    if (!items.length) { el.roadblocks.append(emptyNote('No roadblocks recorded for this slide.')); return; }
    items.forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'panel-card box roadblock-card';
      const strong = document.createElement('strong');
      strong.textContent = item[0];
      const span = document.createElement('span');
      span.textContent = 'Open to see cause and common response';
      b.append(strong, span);
      b.addEventListener('click', () => openRoadblock(i));
      el.roadblocks.append(b);
    });
  }

  function renderState(n) {
    el.stateList.replaceChildren();
    const items = (data()[n] || {}).state || [];
    if (!items.length) { el.stateList.append(emptyNote('Nothing recorded yet for this slide.')); return; }
    items.forEach(([label, value]) => {
      const item = document.createElement('div');
      item.className = 'state-item box box--soft';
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
  /* Render one slide. The router owns navigation, history and scrolling:
     every jump enters through Route.goTo, so this runs exactly once per
     change and the memo is always captured before the DOM swap (F10/F11). */
  function go(n) {
    const next = Math.max(0, Math.min(lastSlide, Number(n)));
    current = next;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    const slide = slides[current];
    el.title.textContent = slide.dataset.title;
    el.subtitle.textContent = slide.dataset.subtitle;
    el.kicker.textContent = slide.dataset.kicker;
    el.count.textContent = `${String(current).padStart(2, '0')} / ${String(lastSlide).padStart(2, '0')}`;
    el.prev.disabled = current === 0;
    el.next.disabled = current === lastSlide;
    el.next.textContent = current === lastSlide ? 'You are at the end' : 'Next →';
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
  }

  renderNav();

  document.addEventListener('click', (event) => {
    const navButton = event.target.closest('[data-go]');
    if (navButton) { window.Route.goTo(Number(navButton.dataset.go), null); return; }
    const tab = event.target.closest('.inspector-tab');
    if (tab) selectPanel(tab.dataset.panel);
  });
  el.prev.addEventListener('click', () => window.Route.goTo(current - 1, null));
  el.next.addEventListener('click', () => window.Route.goTo(current + 1, null));
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    /* The palette is a modal above the deck: its keys belong to it, not
       to the slides underneath (F4). */
    if (window.Palette && window.Palette.isOpen()) return;
    const target = event.target;
    /* Widgets that own arrow keys (editable regions, the inspector
       tablist) keep them; the deck navigates from neutral focus only. */
    if (target && (target.isContentEditable || (target.closest && target.closest('[role="tablist"]')))) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    /* At the first or last slide there is nowhere to go: re-rendering the
       same slide would reset the inspector tab and scroll for nothing (F3). */
    if (event.key === 'ArrowRight' && current < lastSlide) { event.preventDefault(); window.Route.goTo(current + 1, null); }
    if (event.key === 'ArrowLeft' && current > 0) { event.preventDefault(); window.Route.goTo(current - 1, null); }
  });

  window.Deck = {
    slides, go, selectPanel, escapeHtml, trackLabel, openRoadblock,
    current: () => current,
  };
})();
