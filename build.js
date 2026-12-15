// Research Pest Control spec site. Static build: node build.js -> public/
const fs = require('fs');
const path = require('path');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'site.config.json'), 'utf8'));
const OUT = path.join(__dirname, 'public');
const SRC = path.join(__dirname, 'src');

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b); else fs.copyFileSync(a, b);
  }
}

const NAV = [
  ['/', 'Home'],
  ['/services/', 'Services'],
  ['/catalog/', 'Pest Catalog'],
  ['/termites/', 'Termites'],
  ['/about/', 'About & Contact'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'PestControlService',
  name: cfg.name,
  telephone: cfg.phoneE164,
  address: { '@type': 'PostalAddress', streetAddress: '801 N. Park Circle', addressLocality: 'Cedar Park', addressRegion: 'TX', postalCode: '78613', addressCountry: 'US' },
  openingHours: 'Mo-Fr 08:00-17:00',
  foundingDate: '1969',
  areaServed: cfg.towns,
};

function layout(p) {
  const nav = NAV.map(([href, label]) => `<a href="${href}"${href === p.path ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const robots = cfg.preview ? '<meta name="robots" content="noindex, nofollow">' : '';
  const strip = cfg.preview ? '<div class="preview-strip">Design preview, not the company&#39;s official website.</div>' : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
${robots}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
<link rel="icon" href="/img/scorpion-red.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body class="${p.cls || ''}">
${strip}
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
<a class="brand" href="/"><img src="/img/logo.png" width="196" height="84" alt="Research Pest Control"></a>
<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><span class="bars" aria-hidden="true"></span><span class="menu-word" aria-hidden="true">Menu</span></button>
<nav id="site-nav" class="site-nav" aria-label="Main">${nav}</nav>
<a class="btn btn-dark header-phone" href="tel:${cfg.phoneE164}">${cfg.phone}</a>
</header>
<main id="main">
${p.body}
</main>
<footer class="site-footer">
<div class="wrap footer-grid">
<div><img src="/img/logo.png" width="168" height="72" alt="Research Pest Control" loading="lazy">
<p>Pest control, termite services and wildlife control for homes and businesses across Central Texas, since 1969.</p></div>
<div><h2>Visit or write</h2><p>801 N. Park Circle<br>Cedar Park, Texas 78613</p><p>PO Box 1255<br>Cedar Park, TX 78630</p></div>
<div><h2>Call</h2><p><a href="tel:${cfg.phoneE164}">${cfg.phone}</a><br>Monday to Friday, 8am to 5pm</p><p>Registered and licensed with the Texas Department of Agriculture, Structural Pest Control Service.</p></div>
<div><h2>Pages</h2><p class="footer-links">${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('<br>')}</p></div>
</div>
</footer>
<script>window.RPC_FORM_KEY=${JSON.stringify(cfg.web3formsKey || '')};</script>
<script src="/js/site.js" defer></script>
${(p.scripts || []).map((s) => `<script src="${s}" defer></script>`).join('\n')}
</body>
</html>
`;
}

fs.rmSync(OUT, { recursive: true, force: true });
copyDir(path.join(__dirname, 'static'), OUT);
copyDir(path.join(SRC, 'css'), path.join(OUT, 'css'));
copyDir(path.join(SRC, 'js'), path.join(OUT, 'js'));

const parts = require('./src/parts.js')(cfg);
for (const f of fs.readdirSync(path.join(SRC, 'pages')).sort()) {
  const p = require(path.join(SRC, 'pages', f))(cfg, parts);
  const dir = path.join(OUT, p.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), layout(p));
  console.log('built', p.path);
}
fs.writeFileSync(path.join(OUT, 'robots.txt'), cfg.preview ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n');
