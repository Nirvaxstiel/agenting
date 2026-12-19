/* Without the registry or JavaScript the article's static fallback stays in place. */
(() => {
  const { el: createElement, richText, commands } = window.DeckUi;
  const switches = window.DECK_SWITCHES;
  const mount = document.querySelector('[data-switches-mount]');
  if (!switches || !mount) return;

  const SIDES = [['ui', 'In the app'], ['cli', 'On the command line']];

  function switchRow(item) {
    const row = createElement('div', 'switch-row box box--md');
    row.append(createElement('h3', '', item.name));
    if (item.question) {
      const question = createElement('p', 'switch-question');
      question.append(...richText(item.question));
      row.append(question);
    }
    const columns = createElement('div', 'switch-cols');
    const lists = item.commands || {};
    for (const [side, label] of SIDES) {
      const text = item[side];
      const lines = lists[side];
      if (!text && !(lines && lines.length)) continue;
      const cell = createElement('div', 'switch-cell');
      cell.append(createElement('span', 'switch-cell-label', label));
      if (text) {
        const paragraph = createElement('p');
        paragraph.append(...richText(text));
        cell.append(paragraph);
      }
      const strip = commands(lines);
      if (strip) cell.append(strip);
      columns.append(cell);
    }
    if (columns.childElementCount) row.append(columns);
    if (item.source) {
      const source = createElement('p', 'switch-source caption');
      const link = createElement('a', '', 'Docs');
      link.href = item.source;
      link.target = '_blank';
      link.rel = 'noopener';
      link.title = item.source;
      source.append(document.createTextNode('Where this comes from: '), link);
      row.append(source);
    }
    return row;
  }

  function starterBlock(startHere) {
    if (!startHere || !Array.isArray(startHere.items) || !startHere.items.length) return null;
    const block = createElement('div', 'mini-card box box--md switch-starter');
    block.append(createElement('span', 'tag', 'OPTIONAL ADDITIONS YOU CAN CONSIDER'));
    for (const option of startHere.items) {
      const row = createElement('div', 'switch-starter-item');
      row.append(createElement('span', 'tag', option.kind === 'community' ? 'COMMUNITY' : 'OFFICIAL'));
      const text = createElement('p');
      text.append(...richText(option.text || ''));
      row.append(text);
      if (option.source) {
        const source = createElement('p', 'switch-source caption');
        const link = createElement('a', '', option.sourceLabel || 'Source');
        link.href = option.source;
        link.target = '_blank';
        link.rel = 'noopener';
        link.title = option.source;
        source.append(link, document.createTextNode(' ' + (option.date || '')));
        row.append(source);
      }
      block.append(row);
    }
    return block;
  }

  function harnessEntry(harness) {
    const entry = createElement('div', 'switches-entry');
    const head = createElement('div', 'guides-head');
    head.append(createElement('h3', 'guides-name', harness.name));
    if (harness.scope) {
      const scope = createElement('p', 'guides-platform');
      scope.append(...richText(harness.scope));
      head.append(scope);
    }
    const links = [['guides-site', harness.docsLabel || 'Docs', harness.docs], ['', harness.setupLabel || 'Setup guide', harness.setup]]
      .filter(([, , href]) => href);
    if (links.length) {
      const row = createElement('p', 'guides-links');
      for (const [className, label, href] of links) {
        const link = createElement('a', className, label);
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener';
        link.title = href;
        row.append(link);
      }
      head.append(row);
    }
    entry.append(head);
    const rows = createElement('div', 'switches');
    (harness.switches || []).forEach((item) => rows.append(switchRow(item)));
    entry.append(rows);
    const starter = starterBlock(harness.startHere);
    if (starter) entry.append(starter);
    entry.append(createElement('p', 'guides-source caption', harness.date || ''));
    return entry;
  }

  const recommendedId = Object.keys(switches).find((id) => switches[id].recommended === true);
  const chooser = window.DeckChooser(mount, {
    data: switches,
    label: 'Settings by harness',
    rememberKey: 'agenting-switches',
    allLabel: 'All',
    preferred: recommendedId,
    renderEntry: harnessEntry
  });
  if (chooser) window.Switches = chooser;
})();
