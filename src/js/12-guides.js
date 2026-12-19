/* Without the registry or JavaScript the article's static fallback
   (a generic caption and an official docs pointer) stays. */
(() => {
  const { el: createElement, richText, commands } = window.DeckUi;
  const guides = window.DECK_GUIDES;
  const mount = document.querySelector('[data-guides-mount]');
  if (!guides || !mount) return;

  function guideEntry(guide) {
    const entry = createElement('div', 'guides-entry');
    const head = createElement('div', 'guides-head');
    head.append(createElement('h3', 'guides-name', guide.name));
    const platform = createElement('p', 'guides-platform');
    platform.append(...richText(guide.platform));
    head.append(platform);
    const links = [['guides-site', 'Website and downloads', guide.website], ['', 'Step-by-step guide', guide.stepsPage]]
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

    const steps = createElement('div', 'steps');
    guide.steps.forEach((step, index) => {
      const row = createElement('div', 'step-row box box--md');
      const body = createElement('div');
      const text = createElement('p');
      text.append(...richText(step.text));
      body.append(createElement('h3', '', step.label), text);
      const commandList = commands(step.commands);
      if (commandList) body.append(commandList);
      row.append(createElement('span', 'step-no', String(index + 1)), body);
      steps.append(row);
    });
    entry.append(steps);

    if (guide.lookFor) {
      const look = createElement('p', 'guides-look');
      look.append(createElement('b', '', 'Look for: '), ...richText(guide.lookFor));
      entry.append(look);
    }
    if (guide.caveat) {
      const caveat = createElement('div', 'callout warning');
      const paragraph = createElement('p');
      paragraph.append(createElement('b', '', 'Caveat: '), ...richText(guide.caveat));
      caveat.append(paragraph);
      entry.append(caveat);
    }
    const foot = createElement('p', 'guides-source caption');
    foot.append(document.createTextNode(guide.date ? guide.date + '.' : ''));
    entry.append(foot);
    return entry;
  }

  const recommendedId = Object.keys(guides).find((id) => guides[id].recommended === true);
  const chooser = window.DeckChooser(mount, {
    data: guides,
    label: 'Install guides',
    rememberKey: 'agenting-guide',
    allLabel: 'All',
    preferred: recommendedId,
    renderEntry: guideEntry
  });
  if (chooser) window.Guides = chooser;
})();
