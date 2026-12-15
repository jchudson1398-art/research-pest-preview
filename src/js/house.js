// Home page hero: two slides, and the "look inside the house" stage with a magnifying glass.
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
  var D = H.D, N = H.N, W = 870, Z = 3;
  var INFO = {
    attic: ['In the attic.', 'Roof off. Warm, dark and quiet. We seal, patch and close up the holes, set the traps, and remove raccoons, opossums, skunks and squirrels.'],
    plan: ['Inside, room by room.', 'Roof off. Every room in an Austin home has its regulars, and scorpions get everywhere. Indoors we treat cracks and crevices and spot-treat where pests hide.'],
    garage: ['In the garage.', 'The easiest way in, and full of places to hide. Scorpions follow the bugs they eat, so we treat those too, then seal up the gaps.'],
    crawl: ['Under the house.', 'Slab, crawlspace or basement: dark, damp and out of sight, so problems get a head start. We treat for termites, seal up the holes and trap what has moved in.'],
    window: ['Windows, cracks and the slab.', 'Most bugs walk in from outside. We spray around doors, windows and the slab line, and treat the slab for termites.']
  };
  var SP = [
    { v: 'attic', label: 'Attic', x: 667, y: 201, px: 170, py: 323 },
    { v: 'window', label: 'Window', x: 152, y: 317, px: 575, py: 373 },
    { v: 'plan', label: 'Front door', x: 283, y: 334, px: 176, py: 140 },
    { v: 'garage', label: 'Garage', x: 666, y: 340, px: 770, py: 464 },
    { v: 'crawl', label: 'Foundation', x: 57, y: 391, px: 300, py: 340 }
  ];
  var IMG = {
    plan: ['house-plan', 'Overhead view of the home with the roof off'], attic: ['house-attic', 'Cutaway of the attic'],
    window: ['house-window', 'Close-up of a front window'], garage: ['house-garage', 'Inside the garage'], crawl: ['house-foundation', 'Cutaway under the floor']
  };
  var st = { view: 'out', px: 430, py: 300 }, k = 1, timer = null;

  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  function place(e, b, z) { e.style.left = (b.x - b.s / 2) * z + 'px'; e.style.top = (b.y - b.s / 2) * z + 'px'; e.style.width = b.s * z + 'px'; e.style.height = b.s * z + 'px'; e.style.transform = 'rotate(' + b.r + 'deg)'; }
  function nm(b) { return b.n ? [b.n, b.d] : N[b.k]; }

  // ---- build layers
  var out = el('div', 'layer out', stage);
  var front = el('img', '', out); front.src = '/img/house-front.jpg'; front.alt = 'A brick Central Texas home, seen from the street'; front.width = 1536; front.height = 1024;
  el('div', 'door-dark', out);
  var leaf = el('div', 'door-leaf', out);
  SP.forEach(function (s) {
    var b = el('button', 'hs', out); b.type = 'button'; b.textContent = '+'; b.setAttribute('aria-label', 'Look inside: ' + s.label);
    b.style.left = s.x + 'px'; b.style.top = s.y + 'px';
    var t = el('span', 'hs-tag', out); t.textContent = s.label; t.style.left = s.x + 'px'; t.style.top = s.y + 'px';
    b.addEventListener('click', function () { go(s); });
  });
  var layers = {};
  Object.keys(IMG).forEach(function (v) {
    var l = el('div', 'layer', stage); layers[v] = l;
    var im = el('img', '', l); im.dataset.src = '/img/' + IMG[v][0] + '.jpg'; im.alt = IMG[v][1]; im.width = 1536; im.height = 1024;
    D[v].forEach(function (b) { if (!b.h) place(el('div', 'bg b-' + b.k, l), b, 1); });
  });
  var handle = el('div', 'lens-handle', stage), lens = el('div', 'lens', stage), lensIn = el('div', 'lens-in', lens);
  lens.hidden = handle.hidden = true;

  var panelOut = hero.querySelector('[data-panel=out]'), panelIn = hero.querySelector('[data-panel=in]');
  var tTitle = hero.querySelector('[data-view-title]'), tBlurb = hero.querySelector('[data-view-blurb]'), tChips = hero.querySelector('[data-view-chips]');
  var gName = hero.querySelector('[data-glass-name]'), gNote = hero.querySelector('[data-glass-note]');

  function loadImg(v) { var im = layers[v].querySelector('img'); if (!im.src) im.src = im.dataset.src; }

  function go(s) {
    loadImg(s.v);
    out.style.transformOrigin = s.x + 'px ' + s.y + 'px';
    if (s.v === 'plan') { leaf.classList.add('is-open'); clearTimeout(timer); timer = setTimeout(function () { enter(s); }, 560); }
    else enter(s);
  }
  function enter(s) {
    st.view = s.v; st.px = s.px; st.py = s.py;
    stage.dataset.view = wrap.dataset.view = s.v; fit();
    out.classList.add('is-off');
    Object.keys(layers).forEach(function (v) { layers[v].classList.toggle('is-on', v === s.v); });
    lensIn.innerHTML = '';
    D[s.v].forEach(function (b) { if (!b.h) place(el('div', 'bg b-' + b.k, lensIn), b, Z); });
    lens.dataset.v = s.v; lens.style.backgroundSize = W * Z + 'px auto';
    lens.hidden = handle.hidden = false;
    tTitle.textContent = INFO[s.v][0]; tBlurb.textContent = INFO[s.v][1];
    var seen = {}; tChips.innerHTML = '';
    D[s.v].forEach(function (b) { var t = nm(b)[0]; if (b.k && !seen[t]) { seen[t] = 1; el('li', '', tChips).textContent = t; } });
    panelOut.hidden = true; panelIn.hidden = false;
    move();
  }
  function back() {
    clearTimeout(timer);
    st.view = 'out'; stage.dataset.view = wrap.dataset.view = 'out'; fit();
    out.classList.remove('is-off'); leaf.classList.remove('is-open');
    Object.keys(layers).forEach(function (v) { layers[v].classList.remove('is-on'); });
    lens.hidden = handle.hidden = true;
    panelOut.hidden = false; panelIn.hidden = true;
  }
  function move() {
    var R = 80 * k, IR = R - 8, x = st.px, y = st.py;
    lens.style.width = lens.style.height = R * 2 + 'px';
    lens.style.left = x - R + 'px'; lens.style.top = y - R + 'px';
    lens.style.backgroundPosition = (IR - x * Z) + 'px ' + (IR - y * Z) + 'px';
    lensIn.style.transform = 'translate(' + (IR - x * Z) + 'px,' + (IR - y * Z) + 'px)';
    handle.style.left = x + R * 0.71 + 8 + 'px'; handle.style.top = y + R * 0.71 - 18 + 'px';
    var near = null, nd = 40 * k;
    D[st.view].forEach(function (b) { var d = Math.hypot(b.x - x, b.y - y); if (d < nd) { nd = d; near = b; } });
    gName.textContent = near ? nm(near)[0] : 'Nothing yet.';
    gNote.textContent = near ? nm(near)[1] : 'Move the magnifying glass over a bug to see what it is.';
  }
  function pointer(e) {
    if (st.view === 'out') return;
    var r = stage.getBoundingClientRect(), s = r.width / W; if (!s) return;
    st.px = Math.max(0, Math.min(W, (e.clientX - r.left) / s)); st.py = Math.max(0, Math.min(580, (e.clientY - r.top) / s));
    move();
  }
  stage.addEventListener('pointermove', pointer);
  stage.addEventListener('pointerdown', pointer);
  hero.querySelector('[data-back]').addEventListener('click', back);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && st.view !== 'out') back(); });

  var wide = window.matchMedia('(min-width:981px)');
  function fit() {
    var w = wrap.clientWidth, h = wrap.clientHeight, s, ox = 0, oy = 0;
    if (!wide.matches) s = w / W;
    else if (st.view === 'out') { s = Math.max(w / W, h / 580); ox = (w - W * s) / 2; oy = -(580 * s - h) * 0.27; }
    else {
      var pl = 14, pr = 14, pt = 14, pb = 14, aw = w - pl - pr, ah = h - pt - pb;
      s = Math.min(aw / W, ah / 580); ox = pl + (aw - W * s) / 2; oy = pt + (ah - 580 * s) / 2;
    }
    k = Math.max(0.4, Math.min(2.4, 1 / s));
    stage.style.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(' + s + ')';
    stage.style.setProperty('--k', k);
    if (st.view !== 'out') move();
  }
  if (window.ResizeObserver) new ResizeObserver(fit).observe(wrap); else window.addEventListener('resize', fit);
  fit();
})();
