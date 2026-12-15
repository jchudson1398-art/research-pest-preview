const PESTS = require('../catalog-data.js');
const slug = (n) => n.replace(/&[a-z]+;/g, ' ').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

module.exports = (cfg, parts) => ({
  path: '/catalog/',
  title: 'Pest Catalog: Central Texas Pests We Treat | Research Pest Control',
  desc: 'A catalog of 22 pests Research Pest Control treats in Cedar Park, Austin and Central Texas, from ants and bed bugs to scorpions, termites and ticks.',
  body: `
<section class="page-hero page-hero-slim">
<div class="wrap">
<p class="kicker">Pest catalog</p>
<h1>Know what you&#39;re looking at</h1>
<p class="lead">Twenty-two pests we deal with across Central Texas. Find yours, then give us a call.</p>
<label class="catalog-search">Find a pest<input type="search" id="catalog-filter" placeholder="Try &ldquo;scorpions&rdquo;" autocomplete="off"></label>
</div>
</section>

<section class="band">
<div class="wrap">
<nav class="catalog-jump" aria-label="Pests">${PESTS.map(([n]) => `<a href="#${slug(n)}">${n.replace('Rodents &ndash; ', '')}</a>`).join('')}</nav>
<div class="catalog" id="catalog">
${PESTS.map(([n, icon, text]) => { const short = n.replace('Rodents &ndash; ', ''); return `<article class="pest" id="${slug(n)}" data-name="${n.replace(/&[a-z]+;/g, ' ').toLowerCase()}">
<div class="pest-inner">
<div class="pest-front">
<img src="/img/catalog/${slug(n)}.jpg" width="480" height="480" alt="${short}" loading="lazy">
<div class="pest-label"><h2>${n}</h2><button type="button" class="pest-flip" aria-expanded="false">See info</button></div>
</div>
<div class="pest-back" inert>
<h2>${n}</h2>
<div class="pest-text" tabindex="0"><p>${text}</p></div>
<div class="pest-actions"><button type="button" class="pest-flip">&larr; Picture</button><a class="more" href="#request">Get help &rarr;</a></div>
</div>
</div>
</article>`; }).join('\n')}
</div>
<p class="catalog-empty" id="catalog-empty" hidden>No match in the catalog. Call us at <a href="tel:${cfg.phoneE164}">${cfg.phone}</a> and describe what you&#39;re seeing.</p>
</div>
</section>

${parts.cta('Found your pest?', 'catalog-cta-form')}
`,
});
