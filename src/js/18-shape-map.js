(() => {
  /* A diagram and the block under it that share a data-link value also share
     data-node names. Pointing at one side shades the matching rows on the other,
     so the picture can be read against its written form line by line. */
  const groups = new Map();
  document.querySelectorAll('[data-link]').forEach((element) => {
    const key = element.dataset.link;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(element);
  });

  groups.forEach((elements) => {
    if (elements.length < 2) return;
    const nodes = [];
    elements.forEach((element) => {
      element.querySelectorAll('[data-node]').forEach((node) => nodes.push(node));
    });
    let pinned = '';
    const shade = (name) => {
      const active = name || pinned;
      nodes.forEach((node) => node.classList.toggle('is-linked', !!active && node.dataset.node === active));
    };
    nodes.forEach((node) => {
      const name = node.dataset.node;
      node.addEventListener('mouseenter', () => shade(name));
      node.addEventListener('mouseleave', () => shade(''));
      node.addEventListener('click', () => {
        pinned = pinned === name ? '' : name;
        shade('');
      });
    });
  });
})();
