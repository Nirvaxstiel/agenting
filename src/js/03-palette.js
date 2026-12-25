(() => {
  const slides = window.Deck.slides;
  const slideData = () => window.DECK_SLIDES || {};
  const trackLabel = (n) => window.Deck.trackLabel(n);

  const BLOCK_SELECTOR = 'h2, h3, p, li, td, th, .step-row, .diagram-box, .branch, .pill, .code-line, .loop-stage, .n-title, .n-sub';
  /* One table per searchable kind: label and match weight. slide, roadblock
     and concept are added directly; the rest are block classes in each slide. */
  const KINDS = {
    slide: { weight: 150 }, roadblock: { weight: 95 }, concept: { label: 'concept', weight: 110 },
    h2: { label: 'section', weight: 80 }, h3: { label: 'heading', weight: 70 }, p: { label: 'paragraph', weight: 40 },
    li: { label: 'list item', weight: 35 }, td: { label: 'table cell', weight: 35 }, th: { label: 'table header', weight: 35 },
    'step-row': { label: 'step', weight: 35 }, 'diagram-box': { label: 'diagram', weight: 35 }, branch: { label: 'branch', weight: 35 },
    'code-line': { label: 'code', weight: 30 }, 'loop-stage': { label: 'loop step', weight: 40 },
    'n-title': { label: 'concept', weight: 70 }, 'n-sub': { label: 'concept note', weight: 35 },
  };
  const BLOCK_KINDS = Object.keys(KINDS).filter((kind) => !['slide', 'roadblock', 'concept'].includes(kind));

  const index = [];
  let indexBuilt = false;
  const addEntry = (entry) => { entry.lower = entry.text.toLowerCase(); index.push(entry); };

  /* Built lazily on first open. 05-loop-demo and 07-concept-map render after
     this file, so an index taken at parse time would miss their stage labels
     and graph node text. By first open every module has rendered. */
  function buildIndex() {
    if (indexBuilt) return;
    indexBuilt = true;

    slides.forEach((slide, slideIndex) => {
      const label = window.Deck.labelOfSlide(slideIndex);
      addEntry({ slide: slideIndex, anchor: null, kind: 'slide', weight: KINDS.slide.weight,
        text: `${label} ${slide.dataset.title}: ${slide.dataset.subtitle}` });
      let blockNo = 0;
      slide.querySelectorAll(BLOCK_SELECTOR).forEach((block) => {
        if (block.parentElement && block.parentElement.closest(BLOCK_SELECTOR)) return;
        const text = (block.textContent || '').replace(/\s+/g, ' ').trim();
        if (text.length < 3) return;
        const id = block.id || `s${slideIndex}-b${blockNo}`;
        block.id = id;
        blockNo += 1;
        const tag = block.tagName.toLowerCase();
        const blockKind = BLOCK_KINDS.find((kind) => block.classList.contains(kind)) || tag;
        const kindMeta = KINDS[blockKind];
        addEntry({ slide: slideIndex, anchor: id, kind: kindMeta ? kindMeta.label : blockKind, weight: kindMeta ? kindMeta.weight : 30, text });
      });
    });

    const seenConcepts = new Set();
    Object.keys(slideData()).forEach((key) => {
      const slideIndex = Number(key);
      const slideInfo = slideData()[key] || {};
      (slideInfo.roadblocks || []).forEach((item, itemIndex) => {
        addEntry({ slide: slideIndex, anchor: `rb-${slideIndex}-${itemIndex}`, kind: 'roadblock', weight: KINDS.roadblock.weight,
          text: `${item[0]}: ${item[1]} ${item[2]}` });
      });
      (window.Deck.refsFor(slides[slideIndex].dataset.key) || []).forEach((item) => {
        const target = window.Deck.numberForKey(item[0]);
        if (target === undefined) return;
        const label = window.Deck.labelOfSlide(target) || item[0];
        const signature = `${label}→${target}`;
        if (seenConcepts.has(signature)) return;
        seenConcepts.add(signature);
        addEntry({ slide: target, anchor: null, kind: 'concept', weight: KINDS.concept.weight, title: label,
          text: `${label}: ${slides[target].dataset.title}` });
      });
    });
  }

  const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tokenize = (query) => query.toLowerCase().split(/\s+/).map((token) => token.trim()).filter(Boolean);

  function countOccurrences(haystack, needle) {
    let count = 0;
    let from = 0;
    while (true) {
      const position = haystack.indexOf(needle, from);
      if (position === -1) break;
      count += 1;
      from = position + needle.length;
    }
    return count;
  }

  function runSearch(tokens, requireAll) {
    const phrase = tokens.join(' ');
    const matches = [];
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
      matches.push({ entry, score, occurrences });
    }
    matches.sort((left, right) => right.score - left.score || left.entry.slide - right.entry.slide || right.entry.weight - left.entry.weight);
    return matches;
  }

  function buildSnippets(text, tokens) {
    const lower = text.toLowerCase();
    const spans = [];
    for (const token of tokens) {
      let from = 0;
      while (true) {
        const position = lower.indexOf(token, from);
        if (position === -1) break;
        spans.push([position, position + token.length]);
        from = position + token.length;
      }
    }
    spans.sort((left, right) => left[0] - right[0]);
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
    /* Match the tokens against the raw text, then escape only the output:
       matching escaped text would let a query like "lt" split an entity. */
    const pattern = [...tokens].sort((left, right) => right.length - left.length).map(escapeRegex).join('|');
    const tokenPattern = pattern ? new RegExp('(' + pattern + ')', 'gi') : null;
    let html = '';
    let position = 0;
    let match;
    while (tokenPattern && (match = tokenPattern.exec(snippet.text)) !== null) {
      html += window.Deck.escapeHtml(snippet.text.slice(position, match.index));
      html += '<mark>' + window.Deck.escapeHtml(match[0]) + '</mark>';
      position = match.index + match[0].length;
    }
    html += window.Deck.escapeHtml(snippet.text.slice(position));
    return (snippet.lead ? '… ' : '') + html + (snippet.tail ? ' …' : '');
  }

  const palette = document.getElementById('cmdk');
  const shell = document.querySelector('.app-shell');
  const input = document.getElementById('cmdkInput');
  const resultsEl = document.getElementById('cmdkResults');
  const countEl = document.getElementById('cmdkCount');
  const metaEl = document.getElementById('cmdkMeta');
  const RESULT_LIMIT = 60;
  const PARTIAL_PREVIEW = 5;
  let results = [];
  let selected = 0;
  let partial = false;
  let showAllPartial = false;
  let lastFocus = null;

  /* A natural-language query falls back to partial matches, which can run to
     thousands of rows: show the best few until the reader asks for the rest. */
  const isPartialPreview = () => partial && !showAllPartial && results.length > PARTIAL_PREVIEW;

  const isOpen = () => !palette.hidden;

  function open() {
    buildIndex();
    lastFocus = document.activeElement;
    if (shell) shell.inert = true;
    palette.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    input.value = '';
    /* A hovering pointer is a mouse; a touch keyboard would cover the results
       before the reader has chosen anything. Tap the field to type. */
    if (window.matchMedia('(hover: hover)').matches) input.focus();
    refresh();
  }

  function close() {
    palette.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.blur();
    if (shell) shell.inert = false;
    if (lastFocus && lastFocus.isConnected) lastFocus.focus();
    lastFocus = null;
  }

  const toggle = () => (isOpen() ? close() : open());

  /* The Show all control sits in the listbox as one more option, so arrow
     keys reach it and Enter runs the same path as its click. */
  function showAllMatches() {
    showAllPartial = true;
    refresh(true);
    input.focus();
  }

  function refresh(keepExpanded) {
    const query = input.value.trim();
    const tokens = tokenize(query);
    selected = 0;
    if (!keepExpanded) showAllPartial = false;
    if (!tokens.length) {
      results = index.filter((entry) => entry.kind === 'slide').map((entry) => ({ entry, occurrences: 0 }));
      partial = false;
      countEl.textContent = `${slides.length} slides`;
    } else {
      results = runSearch(tokens, true);
      partial = false;
      if (!results.length && tokens.length > 1) {
        results = runSearch(tokens, false);
        partial = results.length > 0;
      }
      const hits = results.reduce((sum, item) => sum + item.occurrences, 0);
      countEl.textContent = results.length
        ? isPartialPreview()
          ? `${PARTIAL_PREVIEW} of ${results.length} matches · ${hits} hits`
          : `${results.length} match${results.length === 1 ? '' : 'es'} · ${hits} hits`
        : '';
    }
    metaEl.textContent = tokens.length
      ? (partial
        ? (isPartialPreview() ? `Showing the ${PARTIAL_PREVIEW} best partial matches. Try fewer words for exact matches.` : 'No passage contains every term, so these are partial matches.')
        : `Searching ${index.length} passages across ${slides.length} slides.`)
      : 'Jump to a slide, or type to search every slide, callout, table cell and roadblock.';
    render(tokens);
  }

  /* One option row is a button that the listbox treats as an option: the row
     loop and the Show all control share this shape. */
  function optionButton(id, className) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('role', 'option');
    button.tabIndex = -1;
    button.id = id;
    return button;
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
    const previewed = isPartialPreview();
    results.slice(0, previewed ? PARTIAL_PREVIEW : RESULT_LIMIT).forEach((result, i) => {
      const entry = result.entry;
      const button = optionButton(`cmdk-opt-${i}`, 'cmdk-hit button button--ghost');

      const header = document.createElement('span');
      header.className = 'cmdk-hit-top';
      const numberBadge = document.createElement('span');
      numberBadge.className = 'cmdk-num box box--xs';
      numberBadge.textContent = window.Deck.pad(entry.slide);
      const trackName = document.createElement('span');
      trackName.className = 'cmdk-track';
      trackName.textContent = trackLabel(entry.slide);
      const title = document.createElement('span');
      title.className = 'cmdk-slide';
      title.textContent = entry.title || slides[entry.slide].dataset.title;
      const kind = document.createElement('span');
      kind.className = 'cmdk-kind';
      kind.textContent = entry.kind;
      header.append(numberBadge, trackName, title, kind);
      if (result.occurrences > 1) {
        const count = document.createElement('span');
        count.className = 'cmdk-count';
        count.textContent = `${result.occurrences}×`;
        header.append(count);
      }
      button.append(header);

      const snippets = entry.kind === 'slide'
        ? [{ text: slides[entry.slide].dataset.subtitle, lead: false, tail: false }]
        : entry.kind === 'concept'
          ? [{ text: `Linked idea · opens slide ${window.Deck.pad(entry.slide)}: ${slides[entry.slide].dataset.title}`, lead: false, tail: false }]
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
    if (previewed) {
      const showAll = optionButton(`cmdk-opt-${PARTIAL_PREVIEW}`, 'cmdk-hit button button--ghost cmdk-empty');
      showAll.textContent = `Show all ${results.length} matches`;
      showAll.addEventListener('click', showAllMatches);
      resultsEl.append(showAll);
    } else if (results.length > RESULT_LIMIT) {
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
    /* Wrap over the rendered controls, not the full result set: the previewed
       rows plus the Show all option when partial matches are previewed. */
    const previewed = isPartialPreview();
    const rows = Math.min(results.length, previewed ? PARTIAL_PREVIEW : RESULT_LIMIT);
    const total = rows + (previewed ? 1 : 0);
    if (!total) return;
    selected = (selected + delta + total) % total;
    updateSelection();
  }

  function pick(resultIndex) {
    if (isPartialPreview() && resultIndex === PARTIAL_PREVIEW) { showAllMatches(); return; }
    const result = results[resultIndex];
    if (!result) return;
    close();
    window.Route.goTo(result.entry.slide, result.entry.anchor || null);
  }

  input.addEventListener('input', () => refresh(false));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') { event.preventDefault(); input.focus(); return; }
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
    if (window.MakingOf && window.MakingOf.isOpen()) return;
    if (isOpen() && event.key === 'Tab') { event.preventDefault(); input.focus(); return; }
    if ((event.ctrlKey || event.metaKey) && key === 'k') { event.preventDefault(); toggle(); return; }
    if (event.key === 'Escape' && isOpen()) { close(); return; }
    if (event.altKey && event.key === 'ArrowLeft') { event.preventDefault(); history.back(); return; }
    if (event.altKey && event.key === 'ArrowRight') { event.preventDefault(); history.forward(); }
  });

  /* Desktop and mobile markup duplicate the rail controls; one listener serves both. */
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-search-open]')) open();
  });

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
  document.querySelectorAll('.cmdk-key').forEach((hint) => { hint.textContent = isMac ? '⌘K' : 'Ctrl K'; });

  palette.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  window.Palette = { open, isOpen };
})();
