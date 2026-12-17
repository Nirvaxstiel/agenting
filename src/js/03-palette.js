/* Command palette (Ctrl/⌘ K): indexes every passage of every slide, previews matches, jumps to them. */
(() => {
  const slides = window.Deck.slides;
  const slideData = () => window.DECK_SLIDES || {};
  const trackLabel = (n) => window.Deck.trackLabel(n);

  const BLOCK_SELECTOR = 'h2, h3, p, li, td, th, .criterion, .diagram-box, .branch, .file-row, .pill, .codebox, .code-line, .loop-stage, .n-title, .n-sub';
  const KIND_CLASSES = ['code-line', 'criterion', 'diagram-box', 'branch', 'file-row', 'pill', 'codebox', 'loop-stage', 'n-title', 'n-sub'];
  const KIND_LABEL = { h2: 'section', h3: 'heading', p: 'paragraph', li: 'list item', td: 'table cell', th: 'table header', criterion: 'criterion', 'diagram-box': 'diagram', branch: 'branch', 'file-row': 'file', pill: 'label', codebox: 'loop', 'code-line': 'code', 'loop-stage': 'loop step', 'n-title': 'concept', 'n-sub': 'concept note' };
  const KIND_WEIGHT = { slide: 150, roadblock: 95, concept: 110, h2: 80, h3: 70, p: 40, li: 35, td: 35, th: 35, criterion: 35, 'diagram-box': 35, branch: 35, 'file-row': 25, pill: 20, codebox: 40, 'code-line': 30, 'loop-stage': 40, 'n-title': 70, 'n-sub': 35 };

  /* ── 1. index ─────────────────────────────────────────────────────── */
  const index = [];
  let indexBuilt = false;
  const addEntry = (entry) => { entry.lower = entry.text.toLowerCase(); index.push(entry); };

  /* Built lazily on first open. 05-loop-demo and 07-atlas-map render after
     this file, so an index taken at parse time would miss their stage labels
     and graph node text. By first open every module has rendered. */
  function buildIndex() {
    if (indexBuilt) return;
    indexBuilt = true;

    slides.forEach((slide, slideIndex) => {
      addEntry({ slide: slideIndex, anchor: null, kind: 'slide', weight: KIND_WEIGHT.slide,
        text: `${slide.dataset.title}: ${slide.dataset.subtitle}` });
      let blockNo = 0;
      slide.querySelectorAll(BLOCK_SELECTOR).forEach((el) => {
        if (el.parentElement && el.parentElement.closest(BLOCK_SELECTOR)) return;
        const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (text.length < 3) return;
        const id = el.id || `s${slideIndex}-b${blockNo}`;
        el.id = id;
        blockNo += 1;
        const tag = el.tagName.toLowerCase();
        const cls = KIND_CLASSES.find((c) => el.classList.contains(c)) || tag;
        addEntry({ slide: slideIndex, anchor: id, kind: KIND_LABEL[cls] || cls, weight: KIND_WEIGHT[cls] || 30, text });
      });
    });

    const seenConcepts = new Set();
    Object.keys(slideData()).forEach((key) => {
      const slideIndex = Number(key);
      const info = slideData()[key] || {};
      (info.roadblocks || []).forEach((item, itemIndex) => {
        addEntry({ slide: slideIndex, anchor: `rb-${slideIndex}-${itemIndex}`, kind: 'roadblock', weight: KIND_WEIGHT.roadblock,
          text: `${item[0]}: ${item[1]} ${item[2]}` });
      });
      (info.related || []).forEach((item) => {
        const label = String(item[0]);
        const target = Number(item[1]);
        const signature = `${label}→${target}`;
        if (seenConcepts.has(signature)) return;
        seenConcepts.add(signature);
        addEntry({ slide: target, anchor: null, kind: 'concept', weight: KIND_WEIGHT.concept, title: label,
          text: `${label}: ${slides[target].dataset.title}` });
      });
    });
  }

  /* ── 2. search ────────────────────────────────────────────────────── */
  const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tokenize = (query) => query.toLowerCase().split(/\s+/).map((t) => t.trim()).filter(Boolean);

  function countOccurrences(haystack, needle) {
    let count = 0;
    let from = 0;
    while (true) {
      const at = haystack.indexOf(needle, from);
      if (at === -1) break;
      count += 1;
      from = at + needle.length;
    }
    return count;
  }

  function runSearch(tokens, requireAll) {
    const phrase = tokens.join(' ');
    const found = [];
    for (const entry of index) {
      const text = entry.lower;
      let occurrences = 0;
      let wordStarts = 0;
      let matched = 0;
      for (const token of tokens) {
        const hits = countOccurrences(text, token);
        if (!hits) continue;
        matched += 1;
        occurrences += hits;
        if (new RegExp('\\b' + escapeRegex(token)).test(text)) wordStarts += 1;
      }
      if (!matched || (requireAll && matched < tokens.length)) continue;
      let score = entry.weight + occurrences * 14 + wordStarts * 45;
      if (tokens.length > 1 && text.includes(phrase)) score += 140;
      if (!requireAll) score = Math.round(score * (matched / tokens.length));
      found.push({ entry, score, occurrences });
    }
    found.sort((a, b) => b.score - a.score || a.entry.slide - b.entry.slide || b.entry.weight - a.entry.weight);
    return found;
  }

  function buildSnippets(text, tokens) {
    const lower = text.toLowerCase();
    const spans = [];
    for (const token of tokens) {
      let from = 0;
      while (true) {
        const at = lower.indexOf(token, from);
        if (at === -1) break;
        spans.push([at, at + token.length]);
        from = at + token.length;
      }
    }
    spans.sort((a, b) => a[0] - b[0]);
    const clusters = [];
    for (const span of spans) {
      const last = clusters[clusters.length - 1];
      if (last && span[0] - last[1] <= 70) last[1] = Math.max(last[1], span[1]);
      else clusters.push([span[0], span[1]]);
    }
    return clusters.slice(0, 2).map(([start, end]) => {
      const from = Math.max(0, start - 52);
      const to = Math.min(text.length, end + 68);
      return { text: text.slice(from, to), lead: from > 0, tail: to < text.length };
    });
  }

  function highlightSnippet(snippet, tokens) {
    let html = window.Deck.escapeHtml(snippet.text);
    const pattern = [...tokens].sort((a, b) => b.length - a.length).map(escapeRegex).join('|');
    if (pattern) html = html.replace(new RegExp('(' + pattern + ')', 'gi'), '<mark>$1</mark>');
    return (snippet.lead ? '… ' : '') + html + (snippet.tail ? ' …' : '');
  }

  /* ── 3. palette UI ────────────────────────────────────────────────── */
  const palette = document.getElementById('cmdk');
  const input = document.getElementById('cmdkInput');
  const resultsEl = document.getElementById('cmdkResults');
  const countEl = document.getElementById('cmdkCount');
  const metaEl = document.getElementById('cmdkMeta');
  const RESULT_LIMIT = 60;
  let results = [];
  let selected = 0;
  let partial = false;
  let lastFocus = null;

  const isOpen = () => !palette.hidden;

  function open() {
    buildIndex();
    lastFocus = document.activeElement;
    palette.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    input.value = '';
    input.focus();
    refresh();
  }

  function close() {
    palette.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.blur();
    if (lastFocus && lastFocus.isConnected) lastFocus.focus();
    lastFocus = null;
  }

  const toggle = () => (isOpen() ? close() : open());

  function refresh() {
    const query = input.value.trim();
    const tokens = tokenize(query);
    selected = 0;
    if (!tokens.length) {
      results = index.filter((entry) => entry.kind === 'slide').map((entry) => ({ entry, occurrences: 0 }));
      countEl.textContent = `${slides.length} slides`;
    } else {
      results = runSearch(tokens, true);
      partial = false;
      if (!results.length && tokens.length > 1) {
        results = runSearch(tokens, false);
        partial = results.length > 0;
      }
      countEl.textContent = results.length
        ? `${results.length} match${results.length === 1 ? '' : 'es'} · ${results.reduce((sum, item) => sum + item.occurrences, 0)} hits`
        : '';
    }
    metaEl.textContent = tokens.length
      ? (partial ? 'No passage contains every term, so these are partial matches.' : `Searching ${index.length} passages across ${slides.length} slides.`)
      : 'Jump to a slide, or type to search every slide, callout, table cell and roadblock.';
    render(tokens);
  }

  function render(tokens) {
    resultsEl.replaceChildren();
    if (!results.length) {
      const empty = document.createElement('p');
      empty.className = 'cmdk-empty';
      empty.textContent = `No matches for “${input.value.trim()}”. Try one concept: harness, permissions, context, prompt injection, cost.`;
      resultsEl.append(empty);
      input.removeAttribute('aria-activedescendant');
      return;
    }
    results.slice(0, RESULT_LIMIT).forEach((result, i) => {
      const entry = result.entry;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cmdk-hit button button--ghost';
      button.setAttribute('role', 'option');
      button.id = `cmdk-opt-${i}`;
      button.setAttribute('aria-selected', String(i === selected));

      const top = document.createElement('span');
      top.className = 'cmdk-hit-top';
      const num = document.createElement('span');
      num.className = 'cmdk-num box box--xs';
      num.textContent = String(entry.slide).padStart(2, '0');
      const track = document.createElement('span');
      track.className = 'cmdk-track';
      track.textContent = trackLabel(entry.slide);
      const title = document.createElement('span');
      title.className = 'cmdk-slide';
      title.textContent = entry.title || slides[entry.slide].dataset.title;
      const kind = document.createElement('span');
      kind.className = 'cmdk-kind';
      kind.textContent = entry.kind;
      top.append(num, track, title, kind);
      if (result.occurrences > 1) {
        const count = document.createElement('span');
        count.className = 'cmdk-count';
        count.textContent = `${result.occurrences}×`;
        top.append(count);
      }
      button.append(top);

      const snippets = entry.kind === 'slide'
        ? [{ text: slides[entry.slide].dataset.subtitle, lead: false, tail: false }]
        : entry.kind === 'concept'
          ? [{ text: `Linked idea · opens slide ${String(entry.slide).padStart(2, '0')}: ${slides[entry.slide].dataset.title}`, lead: false, tail: false }]
          : buildSnippets(entry.text, tokens);
      snippets.forEach((snippet) => {
        const line = document.createElement('span');
        line.className = 'cmdk-snippet';
        line.innerHTML = highlightSnippet(snippet, tokens);
        button.append(line);
      });

      button.addEventListener('click', () => pick(i));
      resultsEl.append(button);
    });
    if (results.length > RESULT_LIMIT) {
      const more = document.createElement('p');
      more.className = 'cmdk-empty';
      more.textContent = `+ ${results.length - RESULT_LIMIT} more matches. Narrow the query to see the rest.`;
      resultsEl.append(more);
    }
    updateSelection();
  }

  function updateSelection() {
    const buttons = resultsEl.querySelectorAll('.cmdk-hit');
    buttons.forEach((button, i) => button.setAttribute('aria-selected', String(i === selected)));
    const active = buttons[selected];
    if (active) {
      active.scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', active.id);
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function move(delta) {
    /* Wrap over the rendered rows, not the full result set: only the first
       RESULT_LIMIT entries have buttons, so selection must never leave them. */
    const visible = Math.min(results.length, RESULT_LIMIT);
    if (!visible) return;
    selected = (selected + delta + visible) % visible;
    updateSelection();
  }

  function pick(i) {
    const result = results[i];
    if (!result) return;
    close();
    window.Route.goTo(result.entry.slide, result.entry.anchor || null);
  }

  input.addEventListener('input', refresh);
  input.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && (event.key || '').toLowerCase() === 'k') { event.preventDefault(); event.stopPropagation(); close(); return; }
    if (event.key === 'ArrowDown') { event.preventDefault(); move(1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); move(-1); }
    else if (event.key === 'Enter') { event.preventDefault(); pick(selected); }
    else if (event.key === 'Escape') { event.preventDefault(); close(); }
    event.stopPropagation();
  });
  palette.addEventListener('mousedown', (event) => { if (event.target === palette) close(); });

  document.addEventListener('keydown', (event) => {
    const key = (event.key || '').toLowerCase();
    if ((event.ctrlKey || event.metaKey) && key === 'k') { event.preventDefault(); toggle(); return; }
    if (event.key === 'Escape' && isOpen()) { close(); return; }
    if (event.altKey && event.key === 'ArrowLeft') { event.preventDefault(); history.back(); return; }
    if (event.altKey && event.key === 'ArrowRight') { event.preventDefault(); history.forward(); }
  });

  const backBtn = document.getElementById('histBack');
  const forwardBtn = document.getElementById('histForward');
  if (backBtn) backBtn.addEventListener('click', () => history.back());
  if (forwardBtn) forwardBtn.addEventListener('click', () => history.forward());
  const openBtn = document.getElementById('cmdkOpen');
  if (openBtn) openBtn.addEventListener('click', open);
  const mBackBtn = document.getElementById('mHistBack');
  const mForwardBtn = document.getElementById('mHistForward');
  if (mBackBtn) mBackBtn.addEventListener('click', () => history.back());
  if (mForwardBtn) mForwardBtn.addEventListener('click', () => history.forward());
  const mOpenBtn = document.getElementById('mCmdkOpen');
  if (mOpenBtn) mOpenBtn.addEventListener('click', open);

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
  document.querySelectorAll('.cmdk-key').forEach((el) => { el.textContent = isMac ? '⌘K' : 'Ctrl K'; });

  palette.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  /* open is the entry point; isOpen lets the deck know a modal is up (F4).
     close/toggle/refresh stay module-private. */
  window.Palette = { open, isOpen };
})();
