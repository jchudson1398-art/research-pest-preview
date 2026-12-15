module.exports = (cfg, parts) => ({
  path: '/services/',
  title: 'Pest Control Services in Cedar Park & Austin, TX | Research Pest Control',
  desc: 'Residential and commercial pest control, wildlife control and termite services for Cedar Park, Austin and Central Texas from Research Pest Control.',
  body: `
${parts.pageHero('Services', 'Pest control for Austin-area homes and businesses', 'General pest control, wildlife control and termite services. Quarterly, monthly or whenever you need us.', 'house-window', 'Ants, a wasp and a spider getting in around a brick-framed window')}

<section class="band">
<div class="wrap">
<div class="duo">
<div class="duo-card" id="residential">
<p class="kicker kicker-red">For your home</p>
<h2>Residential pest control</h2>
<p>No matter what your pest issue, we can provide a solution for your home. We take care of your pests so you and your family have peace of mind.</p>
<a class="btn btn-red" href="#request">Request a service call</a>
</div>
<div class="duo-card duo-dark" id="commercial">
<p class="kicker">For your business</p>
<h2>Commercial pest control</h2>
<p>You&#39;ve got pests, we&#39;ve got solutions. Whatever your business shape or size, we have a pest control solution that fits your situation.</p>
<a class="btn btn-white" href="#request">Talk to us about your building</a>
</div>
</div>
</div>
</section>

<section class="band band-soft" id="pest-control">
<div class="wrap split">
<div>
<p class="kicker kicker-red">Pest control</p>
<h2 class="section-title">How a treatment works</h2>
<p>We treat most pest problems by applying a water-based chemical spray inside and outside of a structure.</p>
<div class="steps">
<div><span class="num">1</span><div><h3>Inside</h3><p>We apply the spray to cracks and crevices, and spot-treat the problem areas where pests hide.</p></div></div>
<div><span class="num">2</span><div><h3>Outside</h3><p>Outdoor treatments are sprayed around doors, windows and at the slab line.</p></div></div>
<div><span class="num">3</span><div><h3>On your schedule</h3><p>Treatments can be performed quarterly, monthly or as needed.</p></div></div>
</div>
</div>
<div class="note-card">
<h3>Need something different?</h3>
<p>Some pest issues require different treatments. Contact the office for more information, or request a technician to come and give you a free quote.</p>
<h3>Mosquitoes</h3>
<p>We also have Coastal Mosquito Misting Systems. Contact us for more information.</p>
<h3>Not sure what it is?</h3>
<p>Look it up in our <a href="/catalog/">pest catalog</a>, or <a href="/">look inside the house</a> to see where pests hide.</p>
</div>
</div>
</section>

<section class="band" id="wildlife">
<div class="wrap split">
<img class="rounded" src="/img/house-attic-sm.jpg" width="768" height="512" alt="A squirrel on a rafter and a mouse beside a storage box in an attic" loading="lazy">
<div>
<p class="kicker kicker-red">Wildlife control</p>
<h2 class="section-title">When it has fur, we seal it out</h2>
<p>We perform exclusions to keep rodents out of structures. During the exclusion process, we seal, patch and close up holes that already exist, or have been created by rodent activity. Setting traps and picking up captured pests is included in this service.</p>
<p>One of our technicians will come to your home or business to analyze your situation.</p>
<p>Wildlife control also includes trapping and removal of raccoons, opossums, skunks and squirrels. Snakes are controlled by a repellent.</p>
</div>
</div>
</section>

<section class="band band-soft" id="termite-services">
<div class="wrap split">
<div>
<p class="kicker kicker-red">Termite services</p>
<h2 class="section-title">Termites can cause thousands of dollars in damage</h2>
<p>To structures such as houses, decks and storage areas. A treatment for termites requires one of our certified technicians to treat slab areas outside and plumbing penetrations inside your home. The chemical used is Termidor.</p>
<p><a class="btn btn-dark" href="/termites/">More about termite treatment</a></p>
</div>
<img class="rounded" src="/img/house-foundation-sm.jpg" width="768" height="512" alt="Termite mud tubes running from the soil up a concrete pier" loading="lazy">
</div>
</section>

${parts.cta('Got a pest problem?', 'svc-cta-form')}
`,
});
