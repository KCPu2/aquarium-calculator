const fs = require("fs");
const domain = ["https:/", "thefishtankcalculator.com"].join("/");
global.window = { RAW_SPECIES: [] };

for (let i = 1; i <= 12; i++) {
  if (fs.existsSync(`fish-data-${i}.js`)) {
    eval(fs.readFileSync(`fish-data-${i}.js`, "utf8"));
  }
}

const manualGuides = [
  {
    slug: "how-many-neon-tetras-in-a-20-gallon.html",
    title: "How Many Neon Tetras in a 20-Gallon Tank? (10-15, Explained)",
    desc: "A 20-gallon (75-litre) tank comfortably holds 10 to 15 neon tetras on its own, or 8 to 10 in a community tank.",
    answer: "A 20-gallon (about 75-litre) aquarium holds <strong>10-15 neon tetras</strong> on its own, or 8-10 with tank mates.",
    body: "<p>Keeping neon tetras in groups of 10 or more keeps them calm and brightly coloured. Longer tanks like a 20-gallon long (76x30x30 cm) provide ideal horizontal swimming space.</p>",
    calcUrl: "/?l=76&w=30&h=30&fish=neon-tetra&qty=12",
    calcLabel: "Open 20-Gallon Neon Tetra Setup"
  },
  {
    slug: "how-many-guppies-in-a-10-gallon-tank.html",
    title: "How Many Guppies in a 10-Gallon Tank? (3-5, Explained)",
    desc: "A 10-gallon (38-litre) tank holds 3 to 5 adult guppies safely.",
    answer: "A 10-gallon (38-litre) tank safely supports <strong>3 to 5 adult guppies</strong> with regular weekly water changes.",
    body: "<p>To prevent rapid overpopulation in a 38-litre aquarium, keep an all-male trio or quartet, or maintain a 1:2 male-to-female ratio.</p>",
    calcUrl: "/?l=50&w=25&h=30&fish=guppy&qty=4",
    calcLabel: "Open 10-Gallon Guppy Setup"
  },
  {
    slug: "betta-fish-tank-size-guide.html",
    title: "What Size Tank Does a Betta Fish Need? (Minimum 20L / 5 Gal)",
    desc: "A single betta fish needs at least a 5-gallon (20-litre) heated, filtered tank.",
    answer: "A single betta fish needs a minimum tank size of <strong>20 litres (5 US gallons)</strong> with a gentle filter and heater set to 25-27C.",
    body: "<p>A 20-40 litre planted tank is ideal for a solo betta, while 55-75 litres (15-20 gallons) allows peaceful tank mates like ember tetras or pygmy corydoras.</p>",
    calcUrl: "/?l=40&w=25&h=25&fish=betta&qty=1",
    calcLabel: "Test Your Betta Tank Dimensions"
  },
  {
    slug: "bristlenose-pleco-tank-size.html",
    title: "Bristlenose Pleco Minimum Tank Size (75L / 20 Gal)",
    desc: "A single bristlenose pleco needs at least 75 to 95 litres (20-25 US gallons).",
    answer: "A single adult bristlenose pleco requires at least <strong>75 to 95 litres (20-25 US gallons)</strong> with driftwood and strong filtration.",
    body: "<p>Bristlenose plecos stay around 12-15 cm and make peaceful community algae eaters. Always provide natural driftwood for digestion.</p>",
    calcUrl: "/?l=75&w=30&h=35&fish=bristlenose-pleco&qty=1",
    calcLabel: "Check Bristlenose Pleco Stocking"
  },
  {
    slug: "goldfish-tank-size-guide.html",
    title: "Goldfish Tank Size Guide: Fancy vs Common Goldfish",
    desc: "Fancy goldfish need 75-110L (20-30 gal) while common goldfish need 200+ litres.",
    answer: "<strong>Fancy goldfish</strong> require at least <strong>75-110 litres (20-30 US gallons)</strong>, whereas <strong>common goldfish</strong> need <strong>200+ litres (55+ gallons)</strong>.",
    body: "<p>Goldfish produce heavy ammonia waste and thrive in cool, well-oxygenated water (18-22C) with oversized filtration.</p>",
    calcUrl: "/?l=90&w=38&h=40&fish=fancy-goldfish&qty=1",
    calcLabel: "Calculate Goldfish Tank Stocking"
  },
  {
    slug: "angelfish-tank-size-and-mates.html",
    title: "Angelfish Minimum Tank Size & Tank Mates (110L / 30 Gal)",
    desc: "Freshwater angelfish grow tall and need at least a 30-gallon (110-litre) aquarium.",
    answer: "A pair of freshwater angelfish needs at least a <strong>110-litre (30 US gallon)</strong> aquarium at least <strong>45-50 cm high</strong>.",
    body: "<p>Keep angelfish at 25-28C alongside deeper-bodied community fish like rummy-nose tetras and corydoras rather than tiny neon tetras.</p>",
    calcUrl: "/?l=80&w=35&h=45&fish=angelfish&qty=2",
    calcLabel: "Load Angelfish Setup in Calculator"
  },
  {
    slug: "cherry-shrimp-tank-size-guide.html",
    title: "How Many Cherry Shrimp Per Gallon / Litre? (5-10 per Gal)",
    desc: "Keep 5 to 10 Neocaridina cherry shrimp per US gallon (1.5 to 2.5 per litre).",
    answer: "A cycled aquarium comfortably supports <strong>5 to 10 cherry shrimp per US gallon</strong> (roughly <strong>1.5 to 2.5 shrimp per litre</strong>).",
    body: "<p>Start with 10-15 cherry shrimp in a 20-40 litre planted tank with live moss and a sponge filter.</p>",
    calcUrl: "/?l=40&w=25&h=25&fish=cherry-shrimp&qty=15",
    calcLabel: "Open Cherry Shrimp Nano Setup"
  },
  {
    slug: "oscar-fish-tank-size-guide.html",
    title: "Oscar Fish Minimum Tank Size: 280L (75 Gal) for One",
    desc: "A single adult Oscar cichlid needs at least a 75-gallon (280-litre) aquarium.",
    answer: "One adult Oscar cichlid requires at least a <strong>280-litre (75 US gallon)</strong> aquarium, and a pair requires <strong>470+ litres (125+ gallons)</strong>.",
    body: "<p>Oscars grow 30-35 cm and require heavy external canister filtration and large, sturdy tank mates.</p>",
    calcUrl: "/?l=120&w=45&h=50&fish=oscar&qty=1",
    calcLabel: "Check Oscar Tank Volume & Bioload"
  },
  {
    slug: "clownfish-tank-size-guide.html",
    title: "Ocellaris Clownfish Minimum Tank Size (75L / 20 Gal Marine)",
    desc: "A pair of Ocellaris clownfish needs at least a 20-gallon (75-litre) marine tank.",
    answer: "A pair of Ocellaris clownfish requires a minimum saltwater tank size of <strong>75 litres (20 US gallons)</strong> at 24-27C.",
    body: "<p>Larger marine tanks (110-150+ litres) keep salinity and nitrate levels far more stable for beginners.</p>",
    calcUrl: "/?l=60&w=35&h=38&fish=ocellaris-clownfish&qty=2",
    calcLabel: "Open Saltwater Clownfish Setup"
  },
  {
    slug: "corydoras-catfish-tank-size.html",
    title: "Corydoras Catfish Tank Size & Schooling Guide (6+ Group)",
    desc: "Corydoras catfish need a 60-75 litre (15-20 gallon) tank with soft sand.",
    answer: "Standard corydoras species thrive in <strong>60-75+ litres (15-20+ US gallons)</strong> kept in groups of <strong>6 or more</strong> over smooth sand.",
    body: "<p>For nano tanks around 38-40 litres (10 gallons), choose Pygmy Corydoras, which stay under 2.5 cm.</p>",
    calcUrl: "/?l=60&w=30&h=35&fish=corydoras-panda&qty=6",
    calcLabel: "Test Corydoras School Stocking"
  },
  {
    slug: "how-much-gravel-or-sand-for-fish-tank.html",
    title: "How Much Gravel or Sand Do I Need for My Fish Tank?",
    desc: "Use 1.5 kg of gravel or sand per 10 litres (1-1.5 lbs per gallon) for a 4-5 cm bed.",
    answer: "Plan on roughly <strong>1.5 kg of gravel or sand per 10 litres of tank volume</strong> (1 to 1.5 lbs per US gallon) for a 4-5 cm substrate bed.",
    body: "<p>Multiply length x width x depth (cm) / 1000 x material density (1.55 gravel, 1.70 sand, 0.90 aqua soil) for exact weight.</p>",
    calcUrl: "/?l=60&w=30&h=35",
    calcLabel: "Calculate Exact Substrate Weight"
  },
  {
    slug: "aquarium-heater-wattage-chart.html",
    title: "Aquarium Heater Wattage Guide: Watts Per Litre / Gallon",
    desc: "Choose 1 to 1.5 watts per litre (3 to 5 watts per US gallon).",
    answer: "Use <strong>1.0 to 1.5 watts per litre</strong> (roughly <strong>3 to 5 watts per US gallon</strong>) to heat tropical aquariums.",
    body: "<p>For large tanks over 200 litres, splitting wattage across two heaters provides even heat distribution and redundancy.</p>",
    calcUrl: "/?l=90&w=40&h=45",
    calcLabel: "Calculate Recommended Heater Wattage"
  },
  {
    slug: "fish-for-a-10-gallon-tank.html",
    title: "Best Fish for a 10-Gallon (38-Litre) Tank: Stocking Ideas",
    desc: "Top stocking ideas for a 10-gallon (38L) aquarium including Betta, Ember Tetras, and Shrimp.",
    answer: "A 10-gallon (38-litre) aquarium suits <strong>1 Betta</strong>, or <strong>8-10 nano schooling fish</strong> (Ember Tetras or Chili Rasboras) with shrimp.",
    body: "<p>Avoid high-waste or active swimmers like goldfish, plecos, mollies, or tiger barbs in a 38-litre tank.</p>",
    calcUrl: "/?l=50&w=25&h=30&fish=ember-tetra&qty=8",
    calcLabel: "Build a 10-Gallon Stocking Plan"
  },
  {
    slug: "fish-for-a-120-litre-tank.html",
    title: "Best Fish for a 120-Litre (32-Gallon) Community Tank",
    desc: "A 120-litre (80x35x43 cm) aquarium holds a centrepiece pair, 12-fish school, and bottom crew.",
    answer: "A 120-litre (32 US gallon) community tank supports <strong>12-15 schooling fish</strong>, <strong>6-8 corydoras</strong>, <strong>1 bristlenose pleco</strong>, and a centrepiece pair.",
    body: "<p>With 120 litres of volume, water temperature and pH remain far more stable than nano tanks.</p>",
    calcUrl: "/?l=80&w=35&h=43",
    calcLabel: "Build a 120-Litre Tank Setup"
  },
  {
    slug: "how-much-does-a-fish-tank-weigh.html",
    title: "How Much Does a Full Fish Tank Weigh? (Litres & Gallons)",
    desc: "Freshwater weighs 1 kg per litre (8.34 lbs/gal) plus 20-25% for glass and substrate.",
    answer: "Water weighs <strong>1 kg per litre</strong> (8.34 lbs/gal) for freshwater and <strong>1.025 kg/L</strong> for saltwater—add <strong>20%-25%</strong> for glass and substrate.",
    body: "<p>A 60x30x35 cm (63L) tank weighs roughly 78-82 kg filled, while a 240L tank weighs ~300 kg total.</p>",
    calcUrl: "/?l=60&w=30&h=35",
    calcLabel: "Calculate Your Tank Water Weight"
  }
];

const tankSizes = [
  { l: 30, w: 30, h: 30, label: "30x30x30 cm (27L / 7 Gal Cube)" },
  { l: 45, w: 28, h: 30, label: "45x28x30 cm (38L / 10 Gal)" },
  { l: 60, w: 30, h: 30, label: "60x30x30 cm (54L / 14 Gal)" },
  { l: 60, w: 30, h: 35, label: "60x30x35 cm (63L / 16.6 Gal)" },
  { l: 76, w: 30, h: 30, label: "30x12x12 in / 76x30x30 cm (20 Gal Long)" },
  { l: 61, w: 31, h: 41, label: "24x12x16 in / 61x31x41 cm (20 Gal High)" },
  { l: 91, w: 31, h: 41, label: "36x12x16 in / 91x31x41 cm (30 Gal)" },
  { l: 91, w: 46, h: 41, label: "36x18x16 in / 91x46x41 cm (40 Gal Breeder)" },
  { l: 122, w: 33, h: 53, label: "48x13x21 in / 122x33x53 cm (55 Gal)" },
  { l: 122, w: 46, h: 53, label: "48x18x21 in / 122x46x53 cm (75 Gal)" }
];
tankSizes.forEach(t => {
  const litres = ((t.l * t.w * t.h) / 1000).toFixed(1);
  const gals = (litres * 0.264172).toFixed(1);
  const subKg = ((t.l * t.w * 5) / 1000 * 1.55).toFixed(1);
  const heaterW = Math.ceil((litres * 1.3) / 25) * 25;
  const slug = `${t.l}x${t.w}x${t.h}-aquarium-volume-litres-gallons.html`;
  manualGuides.push({
    slug,
    title: `${t.label} Aquarium Volume, Weight & Stocking`,
    desc: `A ${t.l}x${t.w}x${t.h} cm tank holds ${litres}L (${gals} gal), needs ${subKg} kg substrate, and uses a ${heaterW}W heater.`,
    answer: `A <strong>${t.l} x ${t.w} x ${t.h} cm</strong> aquarium holds <strong>${litres} litres (${gals} US gallons)</strong> and weighs ~<strong>${Math.round(litres)} kg</strong> in water alone.`,
    body: `<p>For a 5 cm substrate bed, you need roughly <strong>${subKg} kg</strong> of gravel (${(subKg * 2.20462).toFixed(1)} lbs) and a <strong>${heaterW}W</strong> heater.</p>`,
    calcUrl: `/?l=${t.l}&w=${t.w}&h=${t.h}`,
    calcLabel: `Load ${t.l}x${t.w}x${t.h} cm Tank in Calculator`
  });
});

const relatedNav = manualGuides.map(g => {
  const short = g.title.split("?")[0].split("(")[0].split(":")[0].trim();
  return `<a class="species-pill" href="/${g.slug}">${short}</a>`;
}).join(" ");

manualGuides.forEach(g => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${g.title} | TheFishTankCalculator.com</title>
  <meta name="description" content="${g.desc}" />
  <link rel="canonical" href="${domain}/${g.slug}" />
  <link rel="stylesheet" href="style.css?v=21" />
</head>
<body>
<nav class="top-nav">
  <div class="container nav-inner">
    <a href="/" class="brand-link"><span class="brand-name">TheFishTankCalculator<span class="brand-dot">.com</span></span></a>
    <a href="/" class="badge-pill" style="text-decoration:none;">Open Calculator &rarr;</a>
  </div>
</nav>
<header class="hero-sub">
  <div class="container">
    <h1>${g.title}</h1>
    <p>Aquarium Sizing, Stocking &amp; Compatibility Guide</p>
  </div>
</header>
<main class="container">
  <section class="card">
    <div class="result-box" style="margin-top:0; margin-bottom:14px;">
      <div class="compat-note" style="margin-top:0; font-size:0.95rem;">${g.answer}</div>
    </div>
    <div class="compat-note" style="line-height:1.6;">${g.body}</div>
    <div class="share-row" style="margin-top:16px;">
      <a href="${g.calcUrl}" class="btn-add" style="display:inline-flex; align-items:center; justify-content:center; padding:0 18px; text-decoration:none;">${g.calcLabel} &rarr;</a>
    </div>
  </section>
  <section class="card">
    <div class="card-header"><span class="step-badge">&#9733;</span><h2>25 Aquarium Sizing &amp; Stocking Guides</h2></div>
    <div class="species-links-grid">${relatedNav}</div>
  </section>
  <footer>
    <div class="result-box" style="margin-top:0; margin-bottom:14px; background:#fffbeb; border-color:#fde68a;">
      <strong style="color:#92400e; display:block; margin-bottom:4px;">&#9888; Important Disclaimer &amp; Limitation of Liability</strong>
      <p style="margin:0; font-size:0.8rem; color:#78350f; line-height:1.5;">All calculations, stocking estimates, and species guidelines on this page are general informational approximations only and may contain errors. You assume sole risk for your aquarium setup and livestock. <a href="/#disclaimer" style="color:#92400e; font-weight:700; text-decoration:underline;">Read our full Disclaimer &amp; Complete Limitation of Liability on the homepage &rarr;</a></p>
    </div>
    <p>&copy; 2026 <strong>TheFishTankCalculator.com</strong>. All rights reserved.</p>
  </footer>
</main>
</body>
</html>`;
  fs.writeFileSync(g.slug, html);
});

const urls = [`  <url><loc>${domain}/</loc><priority>1.0</priority></url>`];
manualGuides.forEach(g => urls.push(`  <url><loc>${domain}/${g.slug}</loc><priority>0.9</priority></url>`));

const seen = new Set();
window.RAW_SPECIES.forEach(s => {
  if (!seen.has(s[0])) {
    seen.add(s[0]);
    urls.push(`  <url><loc>${domain}/?fish=${s[0]}</loc><priority>0.8</priority></url>`);
  }
});

const ns = ["http:/", "www.sitemaps.org", "schemas", "sitemap", "0.9"].join("/");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${ns}">\n${urls.join("\n")}\n</urlset>`;
fs.writeFileSync("sitemap.xml", xml);
