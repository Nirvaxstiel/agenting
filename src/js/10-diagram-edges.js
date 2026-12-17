/* Diagram edges: draws SVG arrows as paths between HTML nodes.
   Boxes stay real HTML (text wraps, is selectable, and takes its colours from
   the CSS tokens). A .diagram[data-edges] declares its connections as
   "from>to" pairs, with "a<>b" for a bidirectional pair, and each node carries
   data-node="id". This module adds one absolutely positioned SVG layer, picks
   the side of each box to leave from and enter, keeps the arrowhead tip a few
   pixels from the target border, and redraws on resize, slide change and font
   load. The arrow glyphs stay in the markup as the no-JS fallback and CSS hides
   them once the diagram has this module's class. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const GAP = 3;      /* clearance between an arrow end and the box border */
  const HEAD = 8;     /* arrowhead length */
  const HALF = 4.2;   /* arrowhead half width */
  const LANE = 7;     /* distance from the diagram inner edge to a routing lane */
  const STEP = 4;     /* spacing between stacked lanes */

  const round = (v) => Math.round(v * 10) / 10;

  function parse(list) {
    const edges = [];
    String(list || '').split(',').forEach((part) => {
      const m = part.trim().match(/^([\w-]+)(<>|>)([\w-]+)$/);
      if (!m) return;
      edges.push([m[1], m[3]]);
      if (m[2] === '<>') edges.push([m[3], m[1]]);
    });
    return edges;
  }

  function rectsOf(item, origin) {
    const out = {};
    item.nodes.forEach((el, id) => {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return;
      const l = r.left - origin.x;
      const t = r.top - origin.y;
      const rr = r.right - origin.x;
      const b = r.bottom - origin.y;
      out[id] = { id, l, t, r: rr, b, cx: (l + rr) / 2, cy: (t + b) / 2 };
    });
    return out;
  }

  /* Same visual row: leave and enter through the sides that face each other.
     Otherwise the boxes sit on different rows: leave the bottom or top. */
  function sides(a, b) {
    const overlapY = Math.min(a.b, b.b) - Math.max(a.t, b.t);
    const overlapX = Math.min(a.r, b.r) - Math.max(a.l, b.l);
    const dx = b.cx - a.cx;
    const dy = b.cy - a.cy;
    if (overlapY > 0 && (overlapX <= 0 || Math.abs(dx) >= Math.abs(dy))) {
      return dx >= 0 ? ['right', 'left'] : ['left', 'right'];
    }
    return dy >= 0 ? ['bottom', 'top'] : ['top', 'bottom'];
  }

  function anchor(r, side) {
    if (side === 'right') return { x: r.r + GAP, y: r.cy, n: [1, 0] };
    if (side === 'left') return { x: r.l - GAP, y: r.cy, n: [-1, 0] };
    if (side === 'bottom') return { x: r.cx, y: r.b + GAP, n: [0, 1] };
    return { x: r.cx, y: r.t - GAP, n: [0, -1] };
  }

  function sample(p0, c1, c2, p3) {
    const out = [];
    for (let i = 0; i <= 16; i += 1) {
      const t = i / 16;
      const m = 1 - t;
      out.push({
        x: m * m * m * p0.x + 3 * m * m * t * c1.x + 3 * m * t * t * c2.x + t * t * t * p3.x,
        y: m * m * m * p0.y + 3 * m * m * t * c1.y + 3 * m * t * t * c2.y + t * t * t * p3.y,
      });
    }
    return out;
  }

  function crossesBox(points, rects, skipA, skipB) {
    for (const point of points) {
      for (const r of Object.values(rects)) {
        if (r.id === skipA || r.id === skipB) continue;
        if (point.x > r.l + 0.5 && point.x < r.r - 0.5 && point.y > r.t + 0.5 && point.y < r.b - 0.5) return true;
      }
    }
    return false;
  }

  function headPoints(tip, ux, uy, E) {
    const px = -uy;
    const py = ux;
    return [
      [tip.x, tip.y],
      [E.x + px * HALF, E.y + py * HALF],
      [E.x - px * HALF, E.y - py * HALF],
    ].map((p) => `${round(p[0])},${round(p[1])}`).join(' ');
  }

  /* Straight or gently curved connection: cubic with tangents normal to the
     box sides, so the curve meets each border square on. */
  function direct(A, B, rects) {
    const pair = sides(A, B);
    const p0 = anchor(A, pair[0]);
    const tip = anchor(B, pair[1]);
    const n0 = p0.n;
    const nB = tip.n;
    const ux = -nB[0];
    const uy = -nB[1];
    const span = (tip.x - p0.x) * ux + (tip.y - p0.y) * uy;
    if (span <= 1) return { d: '', pts: '', crosses: true };
    const h = Math.min(HEAD, Math.max(3, span - 1));
    const E = { x: tip.x - ux * h, y: tip.y - uy * h };
    const k = Math.max(1, Math.min(36, (span - 2 * GAP - h) * 0.45));
    const c1 = { x: p0.x + n0[0] * k, y: p0.y + n0[1] * k };
    const c2 = { x: E.x + nB[0] * k, y: E.y + nB[1] * k };
    const d = `M ${round(p0.x)} ${round(p0.y)} C ${round(c1.x)} ${round(c1.y)} ${round(c2.x)} ${round(c2.y)} ${round(E.x)} ${round(E.y)}`;
    return { d, pts: headPoints(tip, ux, uy, E), crosses: crossesBox(sample(p0, c1, c2, E), rects, A.id, B.id) };
  }

  function hClear(x0, x1, y, rects, skipA, skipB) {
    const lo = Math.min(x0, x1);
    const hi = Math.max(x0, x1);
    for (const r of Object.values(rects)) {
      if (r.id === skipA || r.id === skipB) continue;
      if (hi > r.l + 1 && lo < r.r - 1 && y > r.t + 0.5 && y < r.b - 0.5) return false;
    }
    return true;
  }

  function vClear(x, y0, y1, rects, skipA, skipB) {
    const lo = Math.min(y0, y1);
    const hi = Math.max(y0, y1);
    for (const r of Object.values(rects)) {
      if (r.id === skipA || r.id === skipB) continue;
      if (x > r.l + 1 && x < r.r - 1 && hi > r.t + 1 && lo < r.b - 1) return false;
    }
    return true;
  }

  function roundedPath(pts, radius) {
    let d = `M ${round(pts[0].x)} ${round(pts[0].y)}`;
    for (let i = 1; i < pts.length - 1; i += 1) {
      const a = pts[i - 1];
      const b = pts[i];
      const c = pts[i + 1];
      const l1 = Math.hypot(b.x - a.x, b.y - a.y);
      const l2 = Math.hypot(c.x - b.x, c.y - b.y);
      if (!l1 || !l2) continue;
      const r = Math.min(radius, l1 / 2, l2 / 2);
      const p = { x: b.x - ((b.x - a.x) / l1) * r, y: b.y - ((b.y - a.y) / l1) * r };
      const q = { x: b.x + ((c.x - b.x) / l2) * r, y: b.y + ((c.y - b.y) / l2) * r };
      d += ` L ${round(p.x)} ${round(p.y)} Q ${round(b.x)} ${round(b.y)} ${round(q.x)} ${round(q.y)}`;
    }
    const last = pts[pts.length - 1];
    return `${d} L ${round(last.x)} ${round(last.y)}`;
  }

  /* Used only when the straight connection would pass through another box
     (for example stacked branches on a phone): leave the source downward,
     run down a lane inside the diagram padding, then enter the target side. */
  function laneRoute(A, B, rects, laneX, side) {
    const down = B.cy >= A.cy;
    const sy = down ? A.b + GAP : A.t - GAP;
    const sx = A.cx;
    const ux = side === 'left' ? 1 : -1;
    const edgeX = side === 'left' ? B.l : B.r;
    const tip = { x: edgeX - ux * GAP, y: B.cy };
    const E = { x: tip.x - ux * HEAD, y: B.cy };
    if (!hClear(sx, laneX, sy, rects, A.id, B.id)) return null;
    if (!vClear(laneX, sy, B.cy, rects, A.id, B.id)) return null;
    if (!hClear(laneX, E.x, B.cy, rects, A.id, B.id)) return null;
    if ((E.x - laneX) * ux < 2) return null;
    const d = roundedPath([{ x: sx, y: sy }, { x: laneX, y: sy }, { x: laneX, y: B.cy }, { x: E.x, y: B.cy }], 6);
    return { d, pts: headPoints(tip, ux, 0, E), crosses: false };
  }

  function draw(item) {
    const el = item.el;
    const box = el.getBoundingClientRect();
    if (box.width < 4 || box.height < 4) return;
    const origin = { x: box.left + el.clientLeft, y: box.top + el.clientTop };
    const rects = rectsOf(item, origin);
    if (Object.keys(rects).length < item.nodes.size) return;
    const width = el.clientWidth;
    const lanes = { left: 0, right: 0 };
    item.edges.forEach((pair, i) => {
      const A = rects[pair[0]];
      const B = rects[pair[1]];
      if (!A || !B) return;
      let geo = direct(A, B, rects);
      if (geo.crosses) {
        const side = lanes.left <= lanes.right ? 'left' : 'right';
        const index = lanes[side];
        lanes[side] += 1;
        const laneX = side === 'left' ? LANE + index * STEP : width - LANE - index * STEP;
        const alt = laneRoute(A, B, rects, laneX, side);
        if (alt) geo = alt;
      }
      item.parts[i].path.setAttribute('d', geo.d);
      item.parts[i].head.setAttribute('points', geo.pts);
    });
    if (!item.drawn) {
      item.drawn = true;
      el.classList.add('diagram--draw');
    }
  }

  function setup(el) {
    const edges = parse(el.getAttribute('data-edges'));
    if (!edges.length) return null;
    const nodes = new Map();
    el.querySelectorAll('[data-node]').forEach((node) => nodes.set(node.getAttribute('data-node'), node));
    if (edges.some((pair) => !nodes.has(pair[0]) || !nodes.has(pair[1]))) return null;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'diagram-edge-layer');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const parts = edges.map(() => {
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('pathLength', '1');
      const head = document.createElementNS(NS, 'polygon');
      svg.append(path, head);
      return { path, head };
    });
    el.append(svg);
    el.classList.add('diagram--edges');
    return { el, nodes, edges, parts, drawn: false, frame: 0 };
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
    found.set(item.el, item);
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
      observer.observe(item.el);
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
