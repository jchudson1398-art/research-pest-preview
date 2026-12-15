// Menu toggle and forms for every page.
(function () {
  var t = document.querySelector('.nav-toggle'), nav = document.getElementById('site-nav');
  if (t && nav) t.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open'); t.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  var filter = document.getElementById('catalog-filter');
  if (filter) {
    var cards = [].slice.call(document.querySelectorAll('.pest')), empty = document.getElementById('catalog-empty'), jump = document.querySelector('.catalog-jump');
    filter.addEventListener('input', function () {
      var q = filter.value.trim().toLowerCase(), shown = 0;
      cards.forEach(function (c) { var ok = !q || c.dataset.name.indexOf(q) > -1 || c.textContent.toLowerCase().indexOf(q) > -1; c.hidden = !ok; if (ok) shown++; });
      empty.hidden = shown > 0; if (jump) jump.hidden = !!q;
    });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.pest-flip'); if (!b) return;
    var card = b.closest('.pest'), on = card.classList.toggle('is-flipped');
    var front = card.querySelector('.pest-front'), back = card.querySelector('.pest-back');
    if (on) { front.setAttribute('inert', ''); back.removeAttribute('inert'); } else { back.setAttribute('inert', ''); front.removeAttribute('inert'); }
    card.querySelector('.pest-front .pest-flip').setAttribute('aria-expanded', on ? 'true' : 'false');
    var next = (on ? back : front).querySelector('.pest-flip'); if (next) next.focus({ preventScroll: true });
  });

  var KEY = window.RPC_FORM_KEY || '';
  [].forEach.call(document.querySelectorAll('form[data-form]'), function (f) {
    var note = f.querySelector('[data-form-note]'), btn = f.querySelector('button[type=submit]');
    function say(msg, err) { note.textContent = msg; note.hidden = false; note.classList.toggle('is-error', !!err); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {}; new FormData(f).forEach(function (v, k) { data[k] = v; });
      if (data.botcheck) return;
      if (!String(data.name || '').trim() || !String(data.phone || '').trim()) { say('Please add your name and a phone number so we can call you back.', true); return; }
      if (!KEY) { say('Thanks! This is a design preview, so nothing was sent. On the live site this request goes to the office by email.'); return; }
      btn.disabled = true;
      data.access_key = KEY; data.subject = 'Website request from ' + data.name; data.from_name = 'Research Pest Control website';
      fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j && j.success) { f.reset(); say('Thanks! We have your request and will call you back during office hours.'); }
          else say('Sorry, that did not go through. Please call us at (512) 258-5228.', true);
        })
        .catch(function () { say('Sorry, that did not go through. Please call us at (512) 258-5228.', true); })
        .then(function () { btn.disabled = false; });
    });
  });
})();
