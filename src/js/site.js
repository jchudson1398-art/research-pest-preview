// Menu toggle and forms for every page.
(function () {
  var t = document.querySelector('.nav-toggle'), nav = document.getElementById('site-nav');
  if (t && nav) t.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open'); t.setAttribute('aria-expanded', open ? 'true' : 'false');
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
