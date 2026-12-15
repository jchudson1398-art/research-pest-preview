module.exports = (cfg, parts) => ({
  path: '/about/',
  title: 'About & Contact | Research Pest Control, Cedar Park, TX',
  desc: 'Research Pest Control has served Cedar Park, Austin and Central Texas since 1969. Call (512) 258-5228, Monday to Friday 8am to 5pm, or send us a note.',
  body: `
<section class="page-hero">
<div class="wrap page-hero-grid">
<div>
<p class="kicker">About us</p>
<h1>Cedar Park&#39;s pest control company since 1969</h1>
<p class="lead">We started out as Modern Pest Control. In 1980 the name changed to Research Pest Control, under the same ownership.</p>
<p class="hero-actions"><a class="btn btn-white" href="#contact">Contact us</a><a class="btn btn-ghost" href="tel:${cfg.phoneE164}">${cfg.phone}</a></p>
</div>
<img class="page-hero-scorpion" src="/img/scorpion-white.svg" width="1788" height="816" alt="">
</div>
</section>

<section class="band">
<div class="wrap">
<div class="timeline">
<div><strong>1969</strong><p>The company starts as Modern Pest Control.</p></div>
<div><strong>1980</strong><p>The name changes to Research Pest Control. Same ownership.</p></div>
<div><strong>Today</strong><p>Residential and commercial service across Central Texas, from general pest control to rodent exclusions.</p></div>
</div>
<div class="cards3 plain">
<div><h3>Licensed</h3><p>Registered and licensed with the Texas Department of Agriculture, Structural Pest Control Service Division.</p></div>
<div><h3>GPS in every vehicle</h3><p>It helps make sure our technicians are where they need to be, when they need to be there.</p></div>
<div><h3>BBB accredited</h3><p>Research Pest Control is a BBB Accredited Business.</p></div>
</div>
</div>
</section>

<section class="band band-soft">
<div class="wrap area">
<div><h2 class="section-title">Where we work</h2><p>We service residential and commercial properties in 20 Central Texas towns.</p></div>
${parts.towns()}
</div>
</section>

<section class="band" id="contact">
<div class="wrap split">
<div>
<h2 class="section-title">Contact us</h2>
<dl class="contact">
<dt>Call</dt><dd><a href="tel:${cfg.phoneE164}">${cfg.phone}</a></dd>
<dt>Hours</dt><dd>Monday to Friday, 8am to 5pm</dd>
<dt>Office</dt><dd>801 N. Park Circle<br>Cedar Park, Texas 78613<br><a href="https://www.google.com/maps/search/?api=1&query=801+N+Park+Circle+Cedar+Park+TX+78613" rel="noopener">Open in Google Maps</a></dd>
<dt>Mail</dt><dd>PO Box 1255<br>Cedar Park, TX 78630</dd>
</dl>
</div>
<div class="card card-outline" id="request"><h3>Schedule a service call</h3>${parts.form('full', 'contact-form')}</div>
</div>
</section>
`,
});
