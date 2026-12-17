/* Install guides: window.DECK_GUIDES rendered as a chooser over the harness
   entries plus an All view, into the [data-guides-mount] slot on the
   first-run-install slide. The chooser itself is js/11-chooser.js; this file
   only knows what one guide entry looks like. Without the registry or
   JavaScript the article's static fallback (the OpenCode steps) stays. */
(() => {
  const { el, richText, commands } = window.DeckUi;
  const data = window.DECK_GUIDES;
  const mount = document.querySelector('[data-guides-mount]');
  if (!data || !mount) return;

  function guideEntry(guide) {
    const entry = el('div', 'guides-entry');
    const head = el('div', 'guides-head');
    head.append(el('h3', 'guides-name', guide.name));
    const platform = el('p', 'guides-platform');
    platform.append(...richText(guide.platform));
    head.append(platform);
    const links = [['guides-site', 'Website and downloads', guide.website], ['', 'Step-by-step guide', guide.stepsPage]]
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

    const steps = el('div', 'steps');
    guide.steps.forEach((step, index) => {
      const row = el('div', 'step-row box box--md');
      const body = el('div');
      const text = el('p');
      text.append(...richText(step.text));
      body.append(el('h3', '', step.label), text);
      const cmds = commands(step.commands);
      if (cmds) body.append(cmds);
      row.append(el('span', 'step-no', String(index + 1)), body);
      steps.append(row);
    });
    entry.append(steps);

    if (guide.lookFor) {
      const look = el('p', 'guides-look');
      look.append(el('b', '', 'Look for: '), ...richText(guide.lookFor));
      entry.append(look);
    }
    if (guide.caveat) {
      const caveat = el('div', 'callout warning');
      const p = el('p');
      p.append(el('b', '', 'Caveat: '), ...richText(guide.caveat));
      caveat.append(p);
      entry.append(caveat);
    }
    const foot = el('p', 'guides-source caption');
    foot.append(document.createTextNode(guide.date ? guide.date + '.' : ''));
    entry.append(foot);
    return entry;
  }

  const chooser = window.DeckChooser(mount, {
    data,
    label: 'Install guides',
    rememberKey: 'agenting-guide',
    allLabel: 'All',
    preferred: 'opencode',
    renderEntry: guideEntry
  });
  if (chooser) window.Guides = chooser;
})();
