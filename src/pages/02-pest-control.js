const PESTS = ['Ants', 'Beetles', 'Bees', 'Bed bugs', 'Cockroaches', 'Flies', 'Earwigs', 'Gnats', 'Hornets', 'Millipedes', 'Mosquitoes', 'Mites', 'Rats', 'Silverfish', 'Scorpions', 'Snakes', 'Spiders', 'Stink bugs', 'Termites', 'Weevils', 'Wasps', 'Ticks'];

module.exports = (cfg, parts) => ({
  path: '/pest-control/',
  title: 'Pest Control in Cedar Park & Austin, TX | Research Pest Control',
  desc: 'General pest control for Austin-area homes and businesses: scorpions, ants, roaches, spiders and more. Quarterly, monthly or as-needed service from Research Pest Control.',
  body: `
${parts.pageHero('Pest control', 'Pest control for Austin-area homes and businesses', 'We treat most pest problems with a water-based spray, inside and outside the building. Then we keep them from coming back.', 'house-window', 'Ants, a wasp and a spider getting in around a brick-framed window')}

<section class="band">
<div class="wrap split">
<div>
<h2 class="section-title">How a treatment works</h2>
<div class="steps">
<div><span class="num">1</span><div><h3>Inside</h3><p>We apply the spray to cracks and crevices, and spot-treat the problem areas where pests hide.</p></div></div>
<div><span class="num">2</span><div><h3>Outside</h3><p>We spray around doors and windows and along the slab line, where most pests walk in.</p></div></div>
<div><span class="num">3</span><div><h3>On your schedule</h3><p>Treatments can be done quarterly, monthly or as needed.</p></div></div>
</div>
<p>Some pest issues need a different treatment. Call the office, or ask for a technician to come out and give you a free quote.</p>
</div>
<div class="note-card">
<h3>Homes and businesses</h3>
<p><strong>At home:</strong> whatever the pest issue, we take care of it so you and your family have peace of mind.</p>
<p><strong>At work:</strong> whatever the shape or size of your business, we have a pest control solution that fits.</p>
<h3>Mosquitoes</h3>
<p>We also have Coastal Mosquito Misting Systems. Ask us about them when you call.</p>
</div>
</div>
</section>

<section class="band band-soft">
<div class="wrap">
<h2 class="section-title">What we treat</h2>
<p>Twenty-two of the pests Central Texans call us about most.</p>
<ul class="chips">${PESTS.map((p) => `<li>${p}</li>`).join('')}</ul>
<p class="small">Want to see where they hide? <a href="/">Look inside the house on our home page.</a></p>
</div>
</section>

<section class="band" id="wildlife">
<div class="wrap split">
<img class="rounded" src="/img/house-attic-sm.jpg" width="768" height="512" alt="A squirrel on a rafter and a mouse beside a storage box in an attic" loading="lazy">
<div>
<p class="kicker kicker-red">Wildlife control</p>
<h2 class="section-title">When it has fur, we seal it out</h2>
<p>We perform exclusions to keep rodents out of buildings. We seal, patch and close up holes that already exist, or that rodents have made. Setting traps and picking up what they catch is part of the service.</p>
<p>A technician comes to your home or business to look over your situation first.</p>
<p>Wildlife control also covers trapping and removing raccoons, opossums, skunks and squirrels. Snakes are controlled with a repellent.</p>
</div>
</div>
</section>

${parts.cta('Got a pest problem?', 'pc-cta-form')}
`,
});
