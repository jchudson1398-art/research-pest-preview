// Shared page pieces.
module.exports = (cfg) => {
  const PESTS = ['Not sure', 'Scorpions', 'Ants', 'Cockroaches', 'Termites', 'Spiders', 'Rats or mice', 'Wasps', 'Mosquitoes', 'Raccoons, squirrels or other wildlife', 'Something else'];
  const pestSelect = `<label>What are you seeing?<select name="pest">${PESTS.map((p) => `<option>${p}</option>`).join('')}</select></label>`;

  // kind: 'short' (name, phone, pest), 'note' (adds email, zip, message), 'full' (adds address, customer type)
  function form(kind, id, button) {
    let fields = '';
    if (kind === 'short') {
      fields = `<label>Name<input type="text" name="name" autocomplete="name" required></label>
<label>Phone<input type="tel" name="phone" autocomplete="tel" required></label>
${pestSelect}`;
    } else if (kind === 'note') {
      fields = `<div class="two"><label>Name<input type="text" name="name" autocomplete="name" required></label>
<label>Phone<input type="tel" name="phone" autocomplete="tel" required></label></div>
<div class="two"><label>Email<input type="email" name="email" autocomplete="email"></label>
<label>ZIP code<input type="text" name="zip" inputmode="numeric" autocomplete="postal-code"></label></div>
<label>What are you seeing, and where?<textarea name="message" rows="4"></textarea></label>`;
    } else {
      fields = `<div class="two"><label>Name<input type="text" name="name" autocomplete="name" required></label>
<label>Phone<input type="tel" name="phone" autocomplete="tel" required></label></div>
<div class="two"><label>Email<input type="email" name="email" autocomplete="email"></label>
<label>Service address<input type="text" name="address" autocomplete="street-address"></label></div>
<div class="two">${pestSelect}
<label>Type of customer<select name="customer_type"><option>First time</option><option>Occasional</option><option>Quarterly</option><option>Monthly</option></select></label></div>
<label>Anything else we should know?<textarea name="message" rows="4"></textarea></label>`;
    }
    return `<form class="rform" id="${id}" data-form novalidate>
${fields}
<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<button type="submit" class="btn btn-red">${button || 'Request a service call'}</button>
<p class="form-note" data-form-note role="status" hidden></p>
</form>`;
  }

  const towns = () => `<ul class="chips">${cfg.towns.map((t) => `<li${t === 'Cedar Park' ? ' class="on"' : ''}>${t}</li>`).join('')}</ul>`;

  const cta = (h, formId) => `<section class="band band-red" id="request">
<div class="wrap cta-grid">
<div>
<h2>${h || 'Seeing pests around the house?'}</h2>
<p class="lead">Give us a call. We&#39;ll track down the culprit and protect your home.</p>
<p><a class="phone-big" href="tel:${cfg.phoneE164}">${cfg.phone}</a></p>
<p class="muted-on-red">Monday to Friday, 8am to 5pm</p>
</div>
<div class="card"><h3>Or we&#39;ll call you</h3>${form('short', formId || 'cta-form')}</div>
</div>
</section>`;

  const pageHero = (kicker, h1, lead, img, alt) => `<section class="page-hero">
<div class="wrap page-hero-grid">
<div>
<p class="kicker">${kicker}</p>
<h1>${h1}</h1>
<p class="lead">${lead}</p>
<p class="hero-actions"><a class="btn btn-white" href="#request">Request a service call</a><a class="btn btn-ghost" href="tel:${cfg.phoneE164}">${cfg.phone}</a></p>
</div>
${img ? `<img class="page-hero-img" src="/img/${img}.jpg" width="1536" height="1024" alt="${alt}">` : ''}
</div>
</section>`;

  return { form, towns, cta, pageHero };
};
