// Home page hero: two slides, and the "look inside the house" stage.
// The visitor carries a magnifying glass over the house. Bringing it near the garage door,
// front door, window, attic vent or foundation opens that spot; holding it there zooms inside.
// Dropping the glass (mouse leaves the picture, or finger lifts) zooms back out.
(function () {
  var H = window.RPC_HOUSE, stage = document.getElementById('stage'), wrap = document.getElementById('stage-wrap');
  var hero = document.querySelector('.hero');
  if (!hero) return;

  // ---- slides
  var slides = [].slice.call(hero.querySelectorAll('.slide')), dots = [].slice.call(hero.querySelectorAll('.dot')), cur = 0;
  function show(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) { s.classList.toggle('is-on', n === cur); if (n === cur) s.removeAttribute('inert'); else s.setAttribute('inert', ''); });
    dots.forEach(function (d, n) { d.classList.toggle('is-on', n === cur); });
  }
  hero.querySelector('[data-prev]').addEventListener('click', function () { show(cur - 1); });
  hero.querySelector('[data-next]').addEventListener('click', function () { show(cur + 1); });
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); }); });

  if (!H || !stage) return;
  var D = H.D, N = H.N, W = 870, HT = 580;
  var INFO = {
    attic: ['In the attic.', 'Roof off. Warm, dark and quiet. We seal, patch and close up the holes, set the traps, and remove raccoons, opossums, skunks and squirrels.'],
    plan: ['Inside, room by room.', 'Roof off. Every room in an Austin home has its regulars, and scorpions get everywhere. Indoors we treat cracks and crevices and spot-treat where pests hide.'],
    garage: ['In the garage.', 'The easiest way in, and full of places to hide. Scorpions follow the bugs they eat, so we treat those too, then seal up the gaps.'],
    crawl: ['Under the house.', 'Slab, crawlspace or basement: dark, damp and out of sight, so problems get a head start. We treat termites and varmints, and block off access where they get in.'],
    window: ['Windows, cracks and the slab.', 'Most bugs walk in from outside. We spray around doors, windows and the slab line, and treat the slab for termites.']
  };
  // x,y: where the hint dot sits. r: the spot the glass has to reach [x0,y0,x1,y1]. All in stage units (870 x 580).
  var SP = [
    { v: 'attic', label: 'Attic', x: 667, y: 201, r: [640, 176, 695, 238] },
    { v: 'window', label: 'Window', x: 152, y: 317, r: [104, 275, 202, 364] },
    { v: 'plan', label: 'Front door', x: 283, y: 334, r: [262, 284, 305, 382] },
    { v: 'garage', label: 'Garage', x: 666, y: 340, r: [538, 281, 793, 403] },
    { v: 'crawl', label: 'Foundation', x: 57, y: 391, r: [28, 368, 92, 412] }
  ];
  var IMG = {
    plan: ['house-plan', 'Overhead view of the home with the roof off'], attic: ['house-attic', 'Cutaway of the attic'],
    window: ['house-window', 'Close-up of a front window'], garage: ['house-garage', 'Inside the garage'], crawl: ['house-foundation', 'Cutaway under the floor']
  };
  var NEAR = 150, DWELL = 320;
  var st = { view: 'out', px: 430, py: 300, glass: false, armed: true, touch: false }, k = 1, dwell = null, dwellFor = null;

  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  function place(e, b, z) { e.style.left = (b.x - b.s / 2) * z + 'px'; e.style.top = (b.y - b.s / 2) * z + 'px'; e.style.width = b.s * z + 'px'; e.style.height = b.s * z + 'px'; e.style.transform = 'rotate(' + b.r + 'deg)'; }
  function box(e, r) { e.style.left = r[0] + 'px'; e.style.top = r[1] + 'px'; e.style.width = r[2] - r[0] + 'px'; e.style.height = r[3] - r[1] + 'px'; }
  function nm(b) { return b.n ? [b.n, b.d] : N[b.k]; }

  // ---- outside layer
  var out = el('div', 'layer out', stage);
  var front = el('img', '', out); front.src = '/img/house-front.jpg'; front.alt = 'A brick Central Texas home, seen from the street'; front.width = 1536; front.height = 1024; front.draggable = false;
  el('div', 'door-dark', out);
  var leaf = el('div', 'door-leaf', out);
  var gdoor = el('div', 'gdoor', out), gleaf = el('div', 'gleaf', gdoor);
  SP.forEach(function (s) {
    s.ring = el('div', 'zone-ring', out); box(s.ring, s.r);
    var b = el('button', 'hs', out); b.type = 'button'; b.textContent = '+'; b.setAttribute('aria-label', 'Look inside: ' + s.label);
    b.style.left = s.x + 'px'; b.style.top = s.y + 'px';
    var t = el('span', 'hs-tag', out); t.textContent = s.label; t.style.left = s.x + 'px'; t.style.top = s.y + 'px';
    b.addEventListener('click', function () { st.px = s.x; st.py = s.y; enter(s); });
  });

  // ---- inside layers
  var layers = {};
  Object.keys(IMG).forEach(function (v) {
    var l = el('div', 'layer', stage); layers[v] = l;
    var im = el('img', '', l); im.dataset.src = '/img/' + IMG[v][0] + '.jpg'; im.alt = IMG[v][1]; im.width = 1536; im.height = 1024; im.draggable = false;
    D[v].forEach(function (b) { if (!b.h) place(el('div', 'bg b-' + b.k, l), b, 1); });
  });
  function loadImg(v) { var im = layers[v].querySelector('img'); if (!im.src) im.src = im.dataset.src; }

  var handle = el('div', 'lens-handle', stage), lens = el('div', 'lens', stage), lensIn = el('div', 'lens-in', lens);
  lens.hidden = handle.hidden = true; lens.dataset.v = 'out';

  var panelOut = hero.querySelector('[data-panel=out]'), panelIn = hero.querySelector('[data-panel=in]');
  var tTitle = hero.querySelector('[data-view-title]'), tBlurb = hero.querySelector('[data-view-blurb]'), tChips = hero.querySelector('[data-view-chips]');
  var gName = hero.querySelector('[data-glass-name]'), gNote = hero.querySelector('[data-glass-note]');

  function openness(s, o) {
    s.ring.style.opacity = o;
    if (s.v === 'plan') leaf.style.transform = 'perspective(400px) rotateY(' + (-80 * o) + 'deg)';
    if (s.v === 'garage') gleaf.style.transform = 'translateY(' + (-96 * o) + '%)';
  }
  function closeAll() { SP.forEach(function (s) { openness(s, 0); }); clearTimeout(dwell); dwell = dwellFor = null; }

  function enter(s) {
    clearTimeout(dwell); dwell = dwellFor = null;
    loadImg(s.v);
    out.style.transformOrigin = (s.r[0] + s.r[2]) / 2 + 'px ' + (s.r[1] + s.r[3]) / 2 + 'px';
    openness(s, 1);
    st.view = s.v; stage.dataset.view = wrap.dataset.view = s.v;
    out.classList.add('is-off');
    Object.keys(layers).forEach(function (v) { layers[v].classList.toggle('is-on', v === s.v); });
    lensIn.innerHTML = '';
    D[s.v].forEach(function (b) { if (!b.h) place(el('div', 'bg b-' + b.k, lensIn), b, 3); });
    lens.dataset.v = s.v;
    lens.hidden = handle.hidden = false;
    tTitle.textContent = INFO[s.v][0]; tBlurb.textContent = INFO[s.v][1];
    var seen = {}; tChips.innerHTML = '';
    D[s.v].forEach(function (b) { var t = nm(b)[0]; if (b.k && !seen[t]) { seen[t] = 1; el('li', '', tChips).textContent = t; } });
    panelOut.hidden = true; panelIn.hidden = false;
    fit();
  }
  function back() {
    if (st.view === 'out') return;
    st.view = 'out'; stage.dataset.view = wrap.dataset.view = 'out'; st.armed = false;
    out.classList.remove('is-off');
    Object.keys(layers).forEach(function (v) { layers[v].classList.remove('is-on'); });
    lensIn.innerHTML = ''; lens.dataset.v = 'out';
    closeAll();
    panelOut.hidden = false; panelIn.hidden = true;
    fit();
  }
  function drop() {
    st.glass = false; st.armed = true;
    lens.hidden = handle.hidden = true; wrap.classList.remove('has-glass');
    if (st.view !== 'out') back(); else closeAll();
    st.armed = true;
  }

  function move() {
    var inside = st.view !== 'out', Z = inside ? 3 : 2, R = (st.touch ? 58 : 80) * k, IR = R - 8, x = st.px, y = st.py;
    lens.hidden = handle.hidden = !st.glass && !inside;
    lens.style.width = lens.style.height = R * 2 + 'px';
    lens.style.left = x - R + 'px'; lens.style.top = y - R + 'px';
    lens.style.backgroundSize = W * Z + 'px auto';
    lens.style.backgroundPosition = (IR - x * Z) + 'px ' + (IR - y * Z) + 'px';
    lensIn.style.transform = 'translate(' + (IR - x * 3) + 'px,' + (IR - y * 3) + 'px)';
    handle.style.left = x + R * 0.71 + 8 + 'px'; handle.style.top = y + R * 0.71 - 18 + 'px';
    if (inside) {
      var near = null, nd = 40 * k;
      D[st.view].forEach(function (b) { var d = Math.hypot(b.x - x, b.y - y); if (d < nd) { nd = d; near = b; } });
      gName.textContent = near ? nm(near)[0] : 'Nothing yet.';
      gNote.textContent = near ? nm(near)[1] : 'Move the magnifying glass over a bug to see what it is.';
      return;
    }
    if (!st.glass) return;
    // outside: open whatever the glass is getting close to, and go in once it is on the spot
    var best = null, bestD = 1e9;
    SP.forEach(function (s) {
      var dx = Math.max(s.r[0] - x, 0, x - s.r[2]), dy = Math.max(s.r[1] - y, 0, y - s.r[3]), d = Math.hypot(dx, dy);
      s.d = d; if (d < bestD) { bestD = d; best = s; }
    });
    if (!st.armed) { if (bestD > 12) st.armed = true; else return; }
    var reach = NEAR * Math.max(1, k * 0.8);
    SP.forEach(function (s) { openness(s, s === best ? Math.max(0, Math.min(1, 1 - s.d / reach)) : 0); });
    if (best && bestD === 0) {
      if (dwellFor !== best) { clearTimeout(dwell); dwellFor = best; dwell = setTimeout(function () { if (st.glass && st.view === 'out') enter(best); }, DWELL); }
    } else { clearTimeout(dwell); dwell = dwellFor = null; }
  }

  function at(e) {
    var r = stage.getBoundingClientRect(), s = r.width / W; if (!s) return;
    // on a touch screen the glass floats above the fingertip, so the finger does not hide it
    st.touch = e.pointerType && e.pointerType !== 'mouse';
    var lift = st.touch ? 62 : 0;
    st.px = Math.max(0, Math.min(W, (e.clientX - r.left) / s)); st.py = Math.max(0, Math.min(HT, (e.clientY - lift - r.top) / s));
  }
  function pick(e) { st.glass = true; wrap.classList.add('has-glass'); at(e); move(); }
  wrap.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.hs')) return;
    if (e.pointerType !== 'mouse') { try { wrap.setPointerCapture(e.pointerId); } catch (x) {} }
    pick(e);
  });
  wrap.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' && !st.glass) return;
    pick(e);
  });
  wrap.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') drop(); });
  wrap.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') drop(); });
  wrap.addEventListener('pointercancel', drop);
  // stop phones from treating a press on the picture as "save image", text selection or a page scroll
  wrap.addEventListener('touchstart', function (e) { if (!e.target.closest('.hs')) e.preventDefault(); }, { passive: false });
  wrap.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
  wrap.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  wrap.addEventListener('dragstart', function (e) { e.preventDefault(); });
  hero.querySelector('[data-back]').addEventListener('click', function () { st.glass = false; lens.hidden = handle.hidden = true; back(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && st.view !== 'out') back(); });

  var wide = window.matchMedia('(min-width:981px)'), phone = window.matchMedia('(max-width:720px) and (pointer:coarse)');
  function fit() {
    var w = wrap.clientWidth, h = wrap.clientHeight, s, ox = 0, oy = 0;
    if (!wide.matches) s = w / W;
    else if (st.view === 'out') { s = Math.max(w / W, h / HT); ox = (w - W * s) / 2; oy = -(HT * s - h) * 0.27; }
    else {
      var p = 14, aw = w - p * 2, ah = h - p * 2;
      s = Math.min(aw / W, ah / HT); ox = p + (aw - W * s) / 2; oy = p + (ah - HT * s) / 2;
    }
    k = Math.max(0.4, Math.min(2.4, 1 / s));
    stage.style.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(' + s + ')';
    stage.style.setProperty('--k', k); stage.style.setProperty('--dk', phone.matches ? k * 0.5 : k);
    move();
  }
  if (window.ResizeObserver) new ResizeObserver(fit).observe(wrap); else window.addEventListener('resize', fit);
  fit();
})();
