/* The switch table: window.DECK_SWITCHES rendered as a chooser over the
   harness entries plus an All view, into the [data-switches-mount] slot on the
   first-run-settings slide. The chooser is js/11-chooser.js, the same one the
   install guides use; this file only knows what one harness row looks like.
   Without the registry or JavaScript the article's static fallback (the four
   generic switches) stays in place. */
(() => {
  const { el, richText, commands } = window.DeckUi;
  const data = window.DECK_SWITCHES;
  const mount = document.querySelector('[data-switches-mount]');
  if (!data || !mount) return;

  const SIDES = [['ui', 'In the app'], ['cli', 'On the command line']];

  function switchRow(item) {
    const row = el('div', 'switch-row box box--md');
    row.append(el('h3', '', item.name));
    if (item.question) {
      const q = el('p', 'switch-question');
      q.append(...richText(item.question));
      row.append(q);
    }
    const cols = el('div', 'switch-cols');
    const lists = item.commands || {};
    for (const [side, label] of SIDES) {
      const text = item[side];
      const lines = lists[side];
      if (!text && !(lines && lines.length)) continue;
      const cell = el('div', 'switch-cell');
      cell.append(el('span', 'switch-cell-label', label));
      if (text) {
        const p = el('p');
        p.append(...richText(text));
        cell.append(p);
      }
      const strip = commands(lines);
      if (strip) cell.append(strip);
      cols.append(cell);
    }
    if (cols.childElementCount) row.append(cols);
    if (item.source) {
      const source = el('p', 'switch-source caption');
      const link = el('a', '', 'Docs');
      link.href = item.source;
      link.target = '_blank';
      link.rel = 'noopener';
      link.title = item.source;
      source.append(document.createTextNode('Where this comes from: '), link);
      row.append(source);
    }
    return row;
  }

  function harnessEntry(harness) {
    const entry = el('div', 'switches-entry');
    const head = el('div', 'guides-head');
    head.append(el('h3', 'guides-name', harness.name));
    if (harness.scope) {
      const scope = el('p', 'guides-platform');
      scope.append(...richText(harness.scope));
      head.append(scope);
    }
    const links = [['guides-site', 'Docs', harness.docs], ['', 'Setup guide', harness.setup]]
      .filter(([, , href]) => href);
    if (links.length) {
      const row = el('p', 'guides-links');
      for (const [className, label, href] of links) {
        const link = el('a', className, label);
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener';
        link.title = href;
        row.append(link);
      }
      head.append(row);
    }
    entry.append(head);
    const rows = el('div', 'switches');
    (harness.switches || []).forEach((item) => rows.append(switchRow(item)));
    entry.append(rows);
    entry.append(el('p', 'guides-source caption', harness.date || ''));
    return entry;
  }

  const chooser = window.DeckChooser(mount, {
    data,
    label: 'Settings by harness',
    rememberKey: 'agenting-switches',
    allLabel: 'All',
    preferred: 'opencode',
    renderEntry: harnessEntry
  });
  if (chooser) window.Switches = chooser;
})();
