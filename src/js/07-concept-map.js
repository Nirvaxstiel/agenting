(() => {
  const svg = document.getElementById('conceptMap');
  if (!svg) return;
  const graph = window.DECK_GRAPH;
  const detail = document.getElementById('conceptDetail');
  const reset = document.getElementById('conceptReset');
  const slides = [...document.querySelectorAll('.slide')];
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const BOX_W = 140;
  const BOX_H = 60;
  const GAP = 7;
  const byId = {};
  graph.nodes.forEach((node) => { byId[node.id] = node; });

  /* Tighten the viewBox to the node boxes so the same labels render larger
     at the panel's fixed width; the padding keeps the edge strokes clear. */
  const xs = graph.nodes.map((node) => node.x);
  const ys = graph.nodes.map((node) => node.y);
  const PAD = 3;
  const vx = Math.min(...xs) - BOX_W / 2 - PAD;
  const vy = Math.min(...ys) - BOX_H / 2 - PAD;
  svg.setAttribute('viewBox', [
    vx,
    vy,
    Math.max(...xs) - Math.min(...xs) + BOX_W + PAD * 2,
    Math.max(...ys) - Math.min(...ys) + BOX_H + PAD * 2,
  ].join(' '));

  const make = (name, attrs) => {
    const element = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach((key) => element.setAttribute(key, attrs[key]));
    return element;
  };

  /* A straight line leaves each box at its edge, not at its centre, so no edge
     is drawn underneath a node. */
  function exitPoint(node, ux, uy) {
    const across = ux === 0 ? Infinity : (BOX_W / 2) / Math.abs(ux);
    const down = uy === 0 ? Infinity : (BOX_H / 2) / Math.abs(uy);
    const reach = Math.min(across, down) + GAP;
    return [node.x + ux * reach, node.y + uy * reach];
  }

  const edgeLayer = make('g', { class: 'concept-edges' });
  const nodeLayer = make('g', { class: 'concept-nodes' });
  svg.append(edgeLayer, nodeLayer);

  graph.edges.forEach(([fromId, toId]) => {
    const from = byId[fromId];
    const to = byId[toId];
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    const ux = dx / length;
    const uy = dy / length;
    const [x1, y1] = exitPoint(from, ux, uy);
    const [x2, y2] = exitPoint(to, -ux, -uy);
    const line = make('line', {
      class: 'concept-edge',
      x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1),
    });
    line.dataset.a = fromId;
    line.dataset.b = toId;
    edgeLayer.append(line);
  });

  graph.nodes.forEach((node) => {
    const group = make('g', { class: 'concept-node', tabindex: '0', role: 'button', 'aria-label': node.label + ': ' + node.sub });
    group.dataset.id = node.id;
    group.append(make('rect', {
      x: node.x - BOX_W / 2, y: node.y - BOX_H / 2, width: BOX_W, height: BOX_H, rx: 0,
    }));
    const title = make('text', { class: 'n-title', x: node.x, y: node.y - 3 });
    title.textContent = node.label;
    const subtitle = make('text', { class: 'n-sub', x: node.x, y: node.y + 16 });
    subtitle.textContent = node.sub;
    group.append(title, subtitle);
    nodeLayer.append(group);
  });

  let selected = null;

  function neighboursOf(id) {
    const out = [];
    graph.edges.forEach(([fromId, toId]) => {
      if (fromId === id) out.push(toId);
      else if (toId === id) out.push(fromId);
    });
    return out;
  }

  function el(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  }

  function renderDetail(id) {
    detail.replaceChildren();
    if (!id) {
      detail.append(el('h2', '', 'The map'));
      detail.append(el('p', '', 'Select a point to see what it means and what it touches, then open its slide.'));
      return;
    }
    const node = byId[id];
    const slide = slides[node.slide] ? slides[node.slide].dataset : {};
    const eyebrow = el('div', 'concept-eyebrow');
    eyebrow.append(
      el('span', 'tag', node.sub),
      el('span', 'concept-count', window.Deck.pad(graph.nodes.indexOf(node) + 1) + ' / ' + graph.nodes.length)
    );
    detail.append(eyebrow);
    detail.append(el('h2', '', node.label));
    detail.append(el('p', '', node.note));

    detail.append(el('h3', '', 'Keep this in mind'));
    detail.append(el('p', '', slide.subtitle || slide.tip || ''));

    detail.append(el('h3', '', 'Related points'));
    const links = el('div', 'concept-links');
    neighboursOf(id).forEach((neighbourId) => {
      const button = el('button', 'button button--accent', byId[neighbourId].label);
      button.type = 'button';
      button.addEventListener('click', () => select(neighbourId));
      links.append(button);
    });
    detail.append(links);

    detail.append(el('h3', '', 'Open the slide'));
    const open = el('button', 'button button--accent', window.Deck.pad(node.slide) + ' · ' + (slide.title || node.label));
    open.type = 'button';
    open.dataset.go = String(node.slide);
    detail.append(open);
  }

  function select(id) {
    selected = id;
    svg.classList.toggle('has-selection', !!id);
    const neighbours = new Set(id ? neighboursOf(id) : []);
    svg.querySelectorAll('.concept-node').forEach((group) => {
      group.classList.toggle('active', group.dataset.id === id);
      group.classList.toggle('related', neighbours.has(group.dataset.id));
      group.setAttribute('aria-pressed', String(group.dataset.id === id));
    });
    svg.querySelectorAll('.concept-edge').forEach((line) => {
      line.classList.toggle('active', !!id && (line.dataset.a === id || line.dataset.b === id));
    });
    renderDetail(id);
  }

  function toggle(id) {
    select(id === selected ? null : id);
  }

  nodeLayer.addEventListener('click', (event) => {
    const group = event.target.closest('.concept-node');
    if (group) toggle(group.dataset.id);
  });
  nodeLayer.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const group = event.target.closest('.concept-node');
    if (!group) return;
    event.preventDefault();
    toggle(group.dataset.id);
  });
  if (reset) reset.addEventListener('click', () => select(null));

  select(byId.harness ? 'harness' : graph.nodes[0].id);
})();
