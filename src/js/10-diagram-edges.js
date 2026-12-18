/* A .diagram[data-edges] declares its connections as "from>to" pairs, with
   "a<>b" for a bidirectional pair, and each node carries data-node="id". The
   arrow glyphs stay in the markup as the no-JS fallback and CSS hides them
   once the diagram has this module's class. */
(() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const END_GAP = 3;
  const HEAD_LENGTH = 8;
  const HEAD_HALF_WIDTH = 4.2;
  const LANE_INSET = 7;
  const LANE_SPACING = 4;
  const LABEL_PAD_X = 5;
  const LABEL_PAD_Y = 2;

  const round = (value) => Math.round(value * 10) / 10;

  function parseEdges(list) {
    const edges = [];
    String(list || '').split(',').forEach((part) => {
      const match = part.trim().match(/^([\w-]+)(<>|>)([\w-]+)$/);
      if (!match) return;
      edges.push([match[1], match[3]]);
      if (match[2] === '<>') edges.push([match[3], match[1]]);
    });
    return edges;
  }

  /* Optional labels, declared on the same element as a sibling attribute:
     data-edge-labels="from>to:label text|from>to:another label". A label
     names the connection, so a "<>" pair labels both directions. Parts that
     do not match the shape are ignored, and a diagram without the attribute
     gets an empty map. */
  function parseLabels(list) {
    const labels = new Map();
    String(list || '').split('|').forEach((part) => {
      const match = part.trim().match(/^([\w-]+)(<>|>)([\w-]+)\s*:\s*([\s\S]+)$/);
      if (!match) return;
      const text = match[4].trim();
      if (!text) return;
      labels.set(`${match[1]}>${match[3]}`, text);
      if (match[2] === '<>') labels.set(`${match[3]}>${match[1]}`, text);
    });
    return labels;
  }

  function makeLabel(text) {
    const group = document.createElementNS(SVG_NS, 'g');
    group.setAttribute('class', 'diagram-edge-label');
    group.style.visibility = 'hidden';
    const rect = document.createElementNS(SVG_NS, 'rect');
    const label = document.createElementNS(SVG_NS, 'text');
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('dominant-baseline', 'central');
    label.textContent = text;
    group.append(rect, label);
    return { group, rect, label };
  }

  /* The label sits at the middle of its path on a surface-coloured plate, so
     the stroke passes behind the words. It is measured while hidden by
     visibility (display:none would give no box to measure). */
  function placeLabel(label, path, width, height) {
    const length = path.getTotalLength ? path.getTotalLength() : 0;
    if (!length) {
      label.group.style.visibility = 'hidden';
      return;
    }
    const point = path.getPointAtLength(length / 2);
    let textWidth = 0;
    let textHeight = 0;
    try {
      const bounds = label.label.getBBox();
      textWidth = bounds.width;
      textHeight = bounds.height;
      const advance = label.label.getComputedTextLength ? label.label.getComputedTextLength() : 0;
      if (advance > textWidth) textWidth = advance;
    } catch (error) {
      textWidth = 0;
    }
    if (!textWidth) {
      label.group.style.visibility = 'hidden';
      return;
    }
    if (!textHeight) textHeight = 12;
    const plateWidth = textWidth + LABEL_PAD_X * 2;
    const plateHeight = textHeight + LABEL_PAD_Y * 2;
    const halfWidth = plateWidth / 2;
    const halfHeight = plateHeight / 2;
    const maxX = Math.max(halfWidth, width - halfWidth);
    const maxY = Math.max(halfHeight, height - halfHeight);
    const x = Math.min(Math.max(point.x, halfWidth), maxX);
    const y = Math.min(Math.max(point.y, halfHeight), maxY);
    label.rect.setAttribute('x', round(-halfWidth));
    label.rect.setAttribute('y', round(-halfHeight));
    label.rect.setAttribute('width', round(plateWidth));
    label.rect.setAttribute('height', round(plateHeight));
    label.group.setAttribute('transform', `translate(${round(x)} ${round(y)})`);
    label.group.style.visibility = 'visible';
  }

  function rectsOf(item, origin) {
    const rects = {};
    item.nodes.forEach((element, id) => {
      const box = element.getBoundingClientRect();
      if (!box.width && !box.height) return;
      const left = box.left - origin.x;
      const top = box.top - origin.y;
      const right = box.right - origin.x;
      const bottom = box.bottom - origin.y;
      rects[id] = { id, left, top, right, bottom, centerX: (left + right) / 2, centerY: (top + bottom) / 2 };
    });
    return rects;
  }

  function sides(fromRect, toRect) {
    const overlapY = Math.min(fromRect.bottom, toRect.bottom) - Math.max(fromRect.top, toRect.top);
    const overlapX = Math.min(fromRect.right, toRect.right) - Math.max(fromRect.left, toRect.left);
    const dx = toRect.centerX - fromRect.centerX;
    const dy = toRect.centerY - fromRect.centerY;
    if (overlapY > 0 && (overlapX <= 0 || Math.abs(dx) >= Math.abs(dy))) {
      return dx >= 0 ? ['right', 'left'] : ['left', 'right'];
    }
    return dy >= 0 ? ['bottom', 'top'] : ['top', 'bottom'];
  }

  function anchor(rect, side) {
    if (side === 'right') return { x: rect.right + END_GAP, y: rect.centerY, normal: [1, 0] };
    if (side === 'left') return { x: rect.left - END_GAP, y: rect.centerY, normal: [-1, 0] };
    if (side === 'bottom') return { x: rect.centerX, y: rect.bottom + END_GAP, normal: [0, 1] };
    return { x: rect.centerX, y: rect.top - END_GAP, normal: [0, -1] };
  }

  function sample(start, controlA, controlB, end) {
    const points = [];
    for (let i = 0; i <= 16; i += 1) {
      const step = i / 16;
      const inverse = 1 - step;
      points.push({
        x: inverse * inverse * inverse * start.x + 3 * inverse * inverse * step * controlA.x + 3 * inverse * step * step * controlB.x + step * step * step * end.x,
        y: inverse * inverse * inverse * start.y + 3 * inverse * inverse * step * controlA.y + 3 * inverse * step * step * controlB.y + step * step * step * end.y,
      });
    }
    return points;
  }

  function crossesBox(points, rects, skipFrom, skipTo) {
    for (const point of points) {
      for (const rect of Object.values(rects)) {
        if (rect.id === skipFrom || rect.id === skipTo) continue;
        if (point.x > rect.left + 0.5 && point.x < rect.right - 0.5 && point.y > rect.top + 0.5 && point.y < rect.bottom - 0.5) return true;
      }
    }
    return false;
  }

  function headPoints(tip, unitX, unitY, base) {
    const perpendicularX = -unitY;
    const perpendicularY = unitX;
    return [
      [tip.x, tip.y],
      [base.x + perpendicularX * HEAD_HALF_WIDTH, base.y + perpendicularY * HEAD_HALF_WIDTH],
      [base.x - perpendicularX * HEAD_HALF_WIDTH, base.y - perpendicularY * HEAD_HALF_WIDTH],
    ].map((point) => `${round(point[0])},${round(point[1])}`).join(' ');
  }

  function direct(fromRect, toRect, rects) {
    const pair = sides(fromRect, toRect);
    const start = anchor(fromRect, pair[0]);
    const tip = anchor(toRect, pair[1]);
    const normalStart = start.normal;
    const normalEnd = tip.normal;
    const unitX = -normalEnd[0];
    const unitY = -normalEnd[1];
    const span = (tip.x - start.x) * unitX + (tip.y - start.y) * unitY;
    if (span <= 1) return { pathData: '', arrowPoints: '', crosses: true };
    const headLength = Math.min(HEAD_LENGTH, Math.max(3, span - 1));
    const end = { x: tip.x - unitX * headLength, y: tip.y - unitY * headLength };
    const bend = Math.max(1, Math.min(36, (span - 2 * END_GAP - headLength) * 0.45));
    const controlA = { x: start.x + normalStart[0] * bend, y: start.y + normalStart[1] * bend };
    const controlB = { x: end.x + normalEnd[0] * bend, y: end.y + normalEnd[1] * bend };
    const pathData = `M ${round(start.x)} ${round(start.y)} C ${round(controlA.x)} ${round(controlA.y)} ${round(controlB.x)} ${round(controlB.y)} ${round(end.x)} ${round(end.y)}`;
    return { pathData, arrowPoints: headPoints(tip, unitX, unitY, end), crosses: crossesBox(sample(start, controlA, controlB, end), rects, fromRect.id, toRect.id) };
  }

  function hClear(fromX, toX, y, rects, skipFrom, skipTo) {
    const low = Math.min(fromX, toX);
    const high = Math.max(fromX, toX);
    for (const rect of Object.values(rects)) {
      if (rect.id === skipFrom || rect.id === skipTo) continue;
      if (high > rect.left + 1 && low < rect.right - 1 && y > rect.top + 0.5 && y < rect.bottom - 0.5) return false;
    }
    return true;
  }

  function vClear(x, fromY, toY, rects, skipFrom, skipTo) {
    const low = Math.min(fromY, toY);
    const high = Math.max(fromY, toY);
    for (const rect of Object.values(rects)) {
      if (rect.id === skipFrom || rect.id === skipTo) continue;
      if (x > rect.left + 1 && x < rect.right - 1 && high > rect.top + 1 && low < rect.bottom - 1) return false;
    }
    return true;
  }

  function roundedPath(points, radius) {
    let pathData = `M ${round(points[0].x)} ${round(points[0].y)}`;
    for (let i = 1; i < points.length - 1; i += 1) {
      const previous = points[i - 1];
      const current = points[i];
      const next = points[i + 1];
      const lengthIn = Math.hypot(current.x - previous.x, current.y - previous.y);
      const lengthOut = Math.hypot(next.x - current.x, next.y - current.y);
      if (!lengthIn || !lengthOut) continue;
      const corner = Math.min(radius, lengthIn / 2, lengthOut / 2);
      const bendStart = { x: current.x - ((current.x - previous.x) / lengthIn) * corner, y: current.y - ((current.y - previous.y) / lengthIn) * corner };
      const bendEnd = { x: current.x + ((next.x - current.x) / lengthOut) * corner, y: current.y + ((next.y - current.y) / lengthOut) * corner };
      pathData += ` L ${round(bendStart.x)} ${round(bendStart.y)} Q ${round(current.x)} ${round(current.y)} ${round(bendEnd.x)} ${round(bendEnd.y)}`;
    }
    const last = points[points.length - 1];
    return `${pathData} L ${round(last.x)} ${round(last.y)}`;
  }

  /* Used only when the straight connection would pass through another box:
     leave downward, run down a lane inside the padding, then enter the target side. */
  function laneRoute(fromRect, toRect, rects, laneX, side) {
    const down = toRect.centerY >= fromRect.centerY;
    const startY = down ? fromRect.bottom + END_GAP : fromRect.top - END_GAP;
    const startX = fromRect.centerX;
    const unitX = side === 'left' ? 1 : -1;
    const edgeX = side === 'left' ? toRect.left : toRect.right;
    const tip = { x: edgeX - unitX * END_GAP, y: toRect.centerY };
    const end = { x: tip.x - unitX * HEAD_LENGTH, y: toRect.centerY };
    if (!hClear(startX, laneX, startY, rects, fromRect.id, toRect.id)) return null;
    if (!vClear(laneX, startY, toRect.centerY, rects, fromRect.id, toRect.id)) return null;
    if (!hClear(laneX, end.x, toRect.centerY, rects, fromRect.id, toRect.id)) return null;
    if ((end.x - laneX) * unitX < 2) return null;
    const pathData = roundedPath([{ x: startX, y: startY }, { x: laneX, y: startY }, { x: laneX, y: toRect.centerY }, { x: end.x, y: toRect.centerY }], 6);
    return { pathData, arrowPoints: headPoints(tip, unitX, 0, end), crosses: false };
  }

  function draw(item) {
    const element = item.element;
    const box = element.getBoundingClientRect();
    if (box.width < 4 || box.height < 4) return;
    const origin = { x: box.left + element.clientLeft, y: box.top + element.clientTop };
    const rects = rectsOf(item, origin);
    if (Object.keys(rects).length < item.nodes.size) return;
    const width = element.clientWidth;
    const lanes = { left: 0, right: 0 };
    item.edges.forEach((pair, i) => {
      const fromRect = rects[pair[0]];
      const toRect = rects[pair[1]];
      if (!fromRect || !toRect) return;
      let route = direct(fromRect, toRect, rects);
      if (route.crosses) {
        const side = lanes.left <= lanes.right ? 'left' : 'right';
        const index = lanes[side];
        lanes[side] += 1;
        const laneX = side === 'left' ? LANE_INSET + index * LANE_SPACING : width - LANE_INSET - index * LANE_SPACING;
        const lane = laneRoute(fromRect, toRect, rects, laneX, side);
        if (lane) route = lane;
      }
      item.parts[i].path.setAttribute('d', route.pathData);
      item.parts[i].head.setAttribute('points', route.arrowPoints);
      if (item.parts[i].label) placeLabel(item.parts[i].label, item.parts[i].path, width, element.clientHeight);
    });
    if (!item.drawn) {
      item.drawn = true;
      element.classList.add('diagram--draw');
    }
  }

  function setup(element) {
    const edges = parseEdges(element.getAttribute('data-edges'));
    if (!edges.length) return null;
    const labels = parseLabels(element.getAttribute('data-edge-labels'));
    const nodes = new Map();
    element.querySelectorAll('[data-node]').forEach((node) => nodes.set(node.getAttribute('data-node'), node));
    if (edges.some((pair) => !nodes.has(pair[0]) || !nodes.has(pair[1]))) return null;
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'diagram-edge-layer');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const parts = edges.map(() => {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('pathLength', '1');
      const head = document.createElementNS(SVG_NS, 'polygon');
      svg.append(path, head);
      return { path, head, label: null };
    });
    /* Labels go last so every stroke and arrowhead stays under the plates. */
    edges.forEach((pair, i) => {
      const text = labels.get(`${pair[0]}>${pair[1]}`);
      if (!text) return;
      parts[i].label = makeLabel(text);
      svg.append(parts[i].label.group);
    });
    element.append(svg);
    element.classList.add('diagram--edges');
    return { element, nodes, edges, parts, drawn: false, frame: 0 };
  }

  const items = [...document.querySelectorAll('.diagram[data-edges]')].map(setup).filter(Boolean);
  if (!items.length) return;

  function schedule(item) {
    if (item.frame) return;
    /* Background tabs throttle animation frames; draw at once there so a
       diagram is never left without its edges until the tab is shown. */
    if (document.hidden) {
      draw(item);
      return;
    }
    item.frame = requestAnimationFrame(() => {
      item.frame = 0;
      draw(item);
    });
  }

  const found = new Map();
  items.forEach((item) => {
    found.set(item.element, item);
    item.nodes.forEach((node) => found.set(node, item));
  });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver((entries) => {
      const pending = new Set();
      entries.forEach((entry) => {
        const item = found.get(entry.target);
        if (item) pending.add(item);
      });
      pending.forEach(schedule);
    });
    items.forEach((item) => {
      observer.observe(item.element);
      item.nodes.forEach((node) => observer.observe(node));
    });
  } else {
    window.addEventListener('resize', () => items.forEach(schedule));
  }
  /* Redraw on resize as well, once now and once after layout settles, for
     engines that throttle observers in background tabs. */
  const refresh = () => items.forEach(schedule);
  window.addEventListener('resize', () => {
    refresh();
    setTimeout(refresh, 120);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => items.forEach(schedule));
  }
  /* Slide changes only toggle a class on the slide element; watch that as
     well as resizes so a newly shown diagram is drawn at once. */
  const slides = [...document.querySelectorAll('.slide')];
  if ('MutationObserver' in window && slides.length) {
    const watched = new MutationObserver(() => items.forEach(schedule));
    slides.forEach((slide) => watched.observe(slide, { attributes: true, attributeFilter: ['class', 'hidden', 'style'] }));
  }
  items.forEach(schedule);
})();
