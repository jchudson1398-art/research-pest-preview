module.exports = (cfg, parts) => ({
  path: '/',
  cls: 'home',
  title: 'Research Pest Control | Pest Control in Cedar Park & Austin, TX',
  desc: 'Pest control, termite services and wildlife control for homes and businesses in Cedar Park, Austin and Central Texas. Locally run since 1969.',
  scripts: ['/js/house-data.js', '/js/house.js'],
  body: `
<section class="hero" aria-label="Look inside the house">
<div class="slides">
<div class="slide is-on" data-slide="0">
<div class="hero-grid">
<div>
<div class="stage-wrap" id="stage-wrap" data-view="out">
<div class="stage" id="stage" data-view="out"></div>
</div>
<p class="stage-hint">Move the magnifying glass over a red dot to look inside. On a phone, press and drag; let go to come back out.</p>
</div>
<div class="panel">
<div data-panel="out">
<h1>Seeing pests around the house?</h1>
<p class="panel-sub">Give us a call!</p>
<p><a class="phone-big" href="tel:${cfg.phoneE164}">${cfg.phone}</a></p>
<div class="card"><h2 class="card-title">Or we&#39;ll call you</h2>${parts.form('short', 'hero-form')}</div>
<p class="hours"><span>Open</span> Mon to Fri, 8am to 5pm</p>
</div>
<div data-panel="in" hidden>
<button class="btn btn-white btn-small" data-back>&larr; Back outside</button>
<h2 class="panel-title" data-view-title></h2>
<p class="panel-blurb" data-view-blurb></p>
<div class="card glass"><p class="glass-label">Under the glass</p><p class="glass-name" data-glass-name></p><p class="glass-note" data-glass-note></p></div>
<ul class="chips chips-on-red" data-view-chips></ul>
<a class="btn btn-dark btn-block" href="#request">Send a technician</a>
</div>
</div>
</div>
</div>
<div class="slide" data-slide="1" inert>
<div class="hero-grid hero-grid-2">
<img class="pitch-mark" src="/img/scorpion-white.svg" width="1788" height="816" alt="">
<div class="pitch">
<p class="kicker">Since 1969 &middot; Cedar Park, Texas</p>
<h2 class="pitch-title">We&#39;ve done the research!</h2>
<p class="pitch-lead">Started in 1969, Research Pest Control knows what&#39;s found where.</p>
<p class="pitch-body">Give us a call, and we&#39;ll track down the culprit and protect your home from all your pest intruders.</p>
<p><a class="btn btn-white btn-big" href="tel:${cfg.phoneE164}">${cfg.phone}</a></p>
</div>
<div class="card"><h2 class="card-title">Tell us what you&#39;re seeing</h2><p class="card-sub">Your note goes to our office by email. We reply Monday to Friday, 8am to 5pm.</p>${parts.form('note', 'pitch-form', 'Send it to Research')}</div>
</div>
</div>
</div>
<div class="slide-ctl">
<button class="arrow" data-prev aria-label="Previous slide">&lsaquo;</button>
<button class="dot is-on" data-dot="0" aria-label="Slide 1"></button>
<button class="dot" data-dot="1" aria-label="Slide 2"></button>
<button class="arrow" data-next aria-label="Next slide">&rsaquo;</button>
</div>
</section>

<section class="band">
<div class="wrap">
<h2 class="section-title">What we do</h2>
<div class="cards3">
<a class="svc" href="/services/"><img src="/img/house-window-sm.jpg" width="768" height="512" alt="Ants and a wasp getting in around a window" loading="lazy"><div><h3>Pest Control</h3><p>A water-based spray inside and out: cracks, crevices, doors, windows and the slab line. Quarterly, monthly or as needed.</p><span class="more">How it works &rarr;</span></div></a>
<a class="svc" href="/termites/"><img src="/img/house-foundation-sm.jpg" width="768" height="512" alt="Termite mud tubes climbing a foundation pier" loading="lazy"><div><h3>Termite Services</h3><p>Certified technicians treat the slab outside and the plumbing penetrations inside, using Termidor.</p><span class="more">Termite treatment &rarr;</span></div></a>
<a class="svc" href="/services/#wildlife"><img src="/img/house-attic-sm.jpg" width="768" height="512" alt="A squirrel and a mouse in an attic" loading="lazy"><div><h3>Wildlife Control</h3><p>We seal the holes, set the traps and remove raccoons, opossums, skunks and squirrels.</p><span class="more">Wildlife control &rarr;</span></div></a>
</div>
</div>
</section>

<section class="band band-soft">
<div class="wrap facts">
<div><strong>1969</strong><span>The year we started, as Modern Pest Control</span></div>
<div><strong>20</strong><span>Central Texas towns on our routes</span></div>
<div><strong>GPS</strong><span>In every vehicle, so technicians are where they need to be</span></div>
<div><strong>Licensed</strong><span>By the Texas Department of Agriculture</span></div>
</div>
</section>

<section class="band">
<div class="wrap">
<h2 class="section-title">What customers tell us</h2>
<div class="cards3 quotes">
<figure><blockquote>I truly appreciate you taking the time to show me the difference between a termite and an ant!</blockquote><figcaption>Mr. Robertson</figcaption></figure>
<figure><blockquote>We had over 40 people here on Sunday, doors open, food inside and outside, kids in the pool, and not a single insect.</blockquote><figcaption>Loye and John</figcaption></figure>
<figure><blockquote>He is very thorough, listens with an interest in solving problems, and he&#39;s kind to our kitties.</blockquote><figcaption>Laura, about her technician Michael</figcaption></figure>
</div>
</div>
</section>

<section class="band band-soft">
<div class="wrap area">
<div><h2 class="section-title">Where we work</h2><p>Based in Cedar Park, we service homes and businesses across Central Texas.</p><p><a class="btn btn-dark" href="/about/">About us &amp; contact</a> <a class="btn btn-outline" href="/catalog/">Pest catalog</a></p></div>
${parts.towns()}
</div>
</section>

${parts.cta('Seeing pests around the house?', 'home-cta-form')}
`,
});
