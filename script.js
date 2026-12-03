/*!
 * TheFishTankCalculator.com - Proprietary Source Code
 * Copyright (c) 2026 TheFishTankCalculator.com. All rights reserved.
 * Digital Signature: TFTC-AU-2026-8841-PROPRIETARY
 */
(function () {
  const allowedHosts = [
    "thefishtankcalculator.com",
    "://thefishtankcalculator.com",
    "localhost",
    "127.0.0.1"
  ];
  const host = window.location.hostname.toLowerCase();
  const isPreview = host.endsWith(".pages.dev");

  if (host && !allowedHosts.includes(host) && !isPreview) {
    window.RAW_SPECIES = [];
    document.addEventListener("DOMContentLoaded", function () {
      document.body.innerHTML =
        '<div style="font-family:sans-serif;padding:40px;text-align:center;">' +
        '<h2>Unauthorized Copy</h2>' +
        '<p>This calculator is licensed exclusively to <a href="https://thefishtankcalculator.com">TheFishTankCalculator.com</a>.</p>' +
        '</div>';
    });
  }
})();

document.getElementById("year").textContent = new Date().getFullYear();

const FISH_DB = (window.RAW_SPECIES || []).map(s => ({
  id: s.at(0),
  name: s.at(1),
  category: s.at(2),
  water: s.at(3),
  sizeCm: Number(s.at(4)),
  minLitres: Number(s.at(5)),
  tempMin: Number(s.at(6)),
  tempMax: Number(s.at(7)),
  schoolMin: Number(s.at(8)),
  temperament: s.at(9)
}));

let unit = "metric";
let stockedFish = [];

function populateDropdown(Text = "") {
  const selFish = document.getElementById("sel-fish");
  const term = filterText.toLowerCase().trim();
  selFish.innerHTML = "";

  const filtered = FISH_DB.filter(f =>
    f.name.toLowerCase().includes(term) ||
    f.category.toLowerCase().includes(term) ||
    f.water.toLowerCase().includes(term)
  );

  document.getElementById("species-count").textContent = filtered.length;

  if (filtered.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "No matching species found";
    selFish.appendChild(opt);
    return;
  }

  filtered.forEach(f => {
    const opt = document.createElement("option");
    opt.value = f.id;
    opt.textContent = `[${f.water}] ${f.name} (${f.sizeCm}cm | Min ${f.minLitres}L)`;
    selFish.appendChild(opt);
  });
}

function filterFish() {
  const query = document.getElementById("inp-search").value;
  populateDropdown(query);

  const acBox = document.getElementById("autocomplete-list");
  if (!acBox) return;
  const term = query.toLowerCase().trim();

  if (term.length < 2) {
    acBox.innerHTML = "";
    return;
  }

  const matches = FISH_DB.filter(f =>
    f.name.toLowerCase().includes(term) ||
    f.category.toLowerCase().includes(term)
  ).slice(0, 8);

  acBox.innerHTML = matches.map(f =>
    `<button type="button" class="ac-pill" onclick="pickAutocomplete('${f.id}')">+ ${f.name} (${f.minLitres}L)</button>`
  ).join("");
}

function pickAutocomplete(id) {
  const sel = document.getElementById("sel-fish");
  sel.value = id;
  const fishObj = FISH_DB.find(f => f.id === id);
  if (fishObj && fishObj.schoolMin) {
    document.getElementById("inp-qty").value = fishObj.schoolMin;
  }
  addFish();
  document.getElementById("inp-search").value = "";
  document.getElementById("autocomplete-list").innerHTML = "";
  populateDropdown("");
}

function triggerPulse() {
  const bar = document.getElementById("stock-bar-fill");
  if (!bar) return;
  bar.classList.remove("pulse-active");
  void bar.offsetWidth;
  bar.classList.add("pulse-active");
}

function renderPopularLinks() {
  const container = document.getElementById("popular-species-links");
  if (!container || FISH_DB.length === 0) return;

  const topIds = [
    "neon-tetra", "cardinal-tetra", "betta", "guppy", "platy", "molly", "swordtail",
    "zebra-danio", "harlequin-rasbora", "chili-rasbora", "white-cloud-mountain-minnow",
    "cherry-barb", "tiger-barb", "rummy-nose-tetra", "black-skirt-tetra", "ember-tetra",
    "corydoras-panda", "bronze-corydoras", "peppered-corydoras", "pygmy-corydoras",
    "bristlenose-pleco", "common-pleco", "otocinclus", "kuhli-loach", "clown-loach",
    "angelfish", "discus", "german-blue-ram", "oscar", "convict-cichlid", "kribensis",
    "dwarf-gourami", "pearl-gourami", "honey-gourami", "common-goldfish", "fancy-goldfish",
    "cherry-shrimp", "amano-shrimp", "nerite-snail", "mystery-snail", "axolotl",
    "ocellaris-clownfish", "royal-gramma", "firefish-goby", "yellow-tang", "blue-tang",
    "cleaner-shrimp", "banggai-cardinalfish"
  ];

  const picked = [];
  topIds.forEach(id => {
    const found = FISH_DB.find(f => f.id === id);
    if (found) picked.push(found);
  });

  if (picked.length < 24) {
    FISH_DB.slice(0, 48).forEach(f => {
      if (!picked.some(p => p.id === f.id) && picked.length < 48) picked.push(f);
    });
  }

  container.innerHTML = picked.map(f =>
    `<a class="species-pill" href="?fish=${f.id}">${f.name} Tank Size</a>`
  ).join("");
}

function initFromURL() {
  populateDropdown();
  renderPopularLinks();
  const params = new URLSearchParams(window.location.search);
  if (params.has("l")) document.getElementById("inp-length").value = params.get("l");
  if (params.has("w")) document.getElementById("inp-width").value = params.get("w");
  if (params.has("h")) document.getElementById("inp-height").value = params.get("h");

  if (params.has("stock")) {
    params.get("stock").split(",").forEach(entry => {
      const [id, qtyStr] = entry.split(":");
      const fishObj = FISH_DB.find(f => f.id === id);
      const qty = parseInt(qtyStr, 10) || 1;
      if (fishObj) stockedFish.push({ ...fishObj, qty });
    });
  } else if (params.has("fish")) {
    const fishObj = FISH_DB.find(f => f.id === params.get("fish"));
    const qty = parseInt(params.get("qty"), 10) || (fishObj ? fishObj.schoolMin : 6);
    if (fishObj) {
      stockedFish.push({ ...fishObj, qty });
      const gal = (fishObj.minLitres * 0.264172).toFixed(0);
      document.getElementById("main-heading").textContent = `${fishObj.name} Tank & Stocking Calculator`;
      document.getElementById("page-title").textContent = `${fishObj.name} Tank Size & Stocking Calculator (${fishObj.minLitres}L / ${gal} Gal)`;
    }
  }
  renderFishList();
  calculateAll();
}
function setUnit(newUnit) {
  if (unit === newUnit) return;
  const lenEl = document.getElementById("inp-length");
  const widEl = document.getElementById("inp-width");
  const heiEl = document.getElementById("inp-height");
  const subEl = document.getElementById("inp-sub-depth");

  if (newUnit === "imperial") {
    lenEl.value = (parseFloat(lenEl.value) / 2.54).toFixed(1);
    widEl.value = (parseFloat(widEl.value) / 2.54).toFixed(1);
    heiEl.value = (parseFloat(heiEl.value) / 2.54).toFixed(1);
    subEl.value = (parseFloat(subEl.value) / 2.54).toFixed(1);
    document.getElementById("lbl-length").textContent = "Length (in)";
    document.getElementById("lbl-width").textContent = "Width (in)";
    document.getElementById("lbl-height").textContent = "Height (in)";
    document.getElementById("lbl-sub-depth").textContent = "Depth (in)";
    document.getElementById("btn-imperial").classList.add("active");
    document.getElementById("btn-metric").classList.remove("active");
  } else {
    lenEl.value = Math.round(parseFloat(lenEl.value) * 2.54);
    widEl.value = Math.round(parseFloat(widEl.value) * 2.54);
    heiEl.value = Math.round(parseFloat(heiEl.value) * 2.54);
    subEl.value = (parseFloat(subEl.value) * 2.54).toFixed(1);
    document.getElementById("lbl-length").textContent = "Length (cm)";
    document.getElementById("lbl-width").textContent = "Width (cm)";
    document.getElementById("lbl-height").textContent = "Height (cm)";
    document.getElementById("lbl-sub-depth").textContent = "Depth (cm)";
    document.getElementById("btn-metric").classList.add("active");
    document.getElementById("btn-imperial").classList.remove("active");
  }
  unit = newUnit;
  calculateAll();
}

function addFish() {
  const id = document.getElementById("sel-fish").value;
  const qty = parseInt(document.getElementById("inp-qty").value) || 1;
  const fishObj = FISH_DB.find(f => f.id === id);
  if (!fishObj) return;

  const existing = stockedFish.find(f => f.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    stockedFish.push({ ...fishObj, qty });
  }
  renderFishList();
  calculateAll();
  triggerPulse();
}

function removeFish(id) {
  stockedFish = stockedFish.filter(f => f.id !== id);
  renderFishList();
  calculateAll();
  triggerPulse();
}

function clearTank() {
  stockedFish = [];
  renderFishList();
  calculateAll();
  triggerPulse();
}

function renderFishList() {
  const list = document.getElementById("fish-list");
  list.innerHTML = "";
  stockedFish.forEach(f => {
    const div = document.createElement("div");
    div.className = "fish-item";
    div.innerHTML = `
      <span><strong>${f.qty}x ${f.name}</strong> [${f.water}] (${f.tempMin}–${f.tempMax}°C, ${f.temperament})</span>
      <button class="btn-remove" onclick="removeFish('${f.id}')">Remove</button>
    `;
    list.appendChild(div);
  });
}

function shareTank() {
  let l = parseFloat(document.getElementById("inp-length").value) || 60;
  let w = parseFloat(document.getElementById("inp-width").value) || 30;
  let h = parseFloat(document.getElementById("inp-height").value) || 35;
  if (unit === "imperial") {
    l = Math.round(l * 2.54);
    w = Math.round(w * 2.54);
    h = Math.round(h * 2.54);
  }
  const params = new URLSearchParams();
  params.set("l", l);
  params.set("w", w);
  params.set("h", h);

  if (stockedFish.length === 1) {
    params.set("fish", stockedFish[0].id);
    params.set("qty", stockedFish[0].qty);
  } else if (stockedFish.length > 1) {
    const stockList = stockedFish.map(f => `${f.id}:${f.qty}`).join(",");
    params.set("stock", stockList);
  }

  const shareUrl = `${window.location.origin}/?${params.toString()}`;
  const btn = document.getElementById("btn-share");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).then(() => {
      btn.textContent = "✅ Tank Setup Link Copied!";
      setTimeout(() => { btn.textContent = "🔗 Copy Shareable Tank Link"; }, 2500);
    });
  } else {
    prompt("Copy your tank link:", shareUrl);
  }
}

function calculateAll() {
  let l = parseFloat(document.getElementById("inp-length").value) || 0;
  let w = parseFloat(document.getElementById("inp-width").value) || 0;
  let h = parseFloat(document.getElementById("inp-height").value) || 0;
  let subD = parseFloat(document.getElementById("inp-sub-depth").value) || 0;

  if (unit === "imperial") {
    l *= 2.54; w *= 2.54; h *= 2.54; subD *= 2.54;
  }

  const litres = (l * w * h) / 1000;
  const gallons = litres * 0.264172;
  const waterKg = litres;
  const waterLbs = waterKg * 2.20462;

  document.getElementById("res-volume").textContent =
    unit === "metric"
      ? `${litres.toFixed(1)} Litres (${gallons.toFixed(1)} US Gallons)`
      : `${gallons.toFixed(1)} US Gallons (${litres.toFixed(1)} Litres)`;

  document.getElementById("res-water-weight").textContent =
    `Estimated water weight: ${Math.round(waterKg)} kg (${Math.round(waterLbs)} lbs)`;

  const barFill = document.getElementById("stock-bar-fill");
  const badge = document.getElementById("stock-badge");

  if (stockedFish.length === 0 || litres <= 0) {
    document.getElementById("res-stocking").innerHTML = `Stocking: 0%`;
    document.getElementById("res-compat").textContent = "Add fish above to check tank capacity, water type, temperature, and temperament.";
    barFill.style.width = "0%";
    barFill.className = "progress-fill";
    badge.textContent = "Empty Tank";
  } else {
    let totalBioloadLitres = 0;
    let warnings = [];
    let minTempOverlap = 0;
    let maxTempOverlap = 100;
    const waterTypes = new Set();

    stockedFish.forEach(f => {
      waterTypes.add(f.water);
      const bodyFactor = f.water === "Saltwater" ? 4.5 : (f.sizeCm > 10 ? 4.5 : 2.5);
      totalBioloadLitres += (f.sizeCm * bodyFactor * f.qty);

      if (litres < f.minLitres) {
        warnings.push(`⚠️ Tank is smaller than the ${f.minLitres}L minimum recommended for ${f.name}.`);
      }
      if (f.qty < f.schoolMin) {
        warnings.push(`⚠️ ${f.name} is a social species (recommended group: ${f.schoolMin}+).`);
      }
      minTempOverlap = Math.max(minTempOverlap, f.tempMin);
      maxTempOverlap = Math.min(maxTempOverlap, f.tempMax);
    });

    if (waterTypes.size > 1) {
      warnings.unshift(`🚨 Water type mismatch! You cannot mix ${Array.from(waterTypes).join(" and ")} species in the same tank.`);
    }
    if (minTempOverlap > maxTempOverlap) {
      warnings.push(`🌡️ Temperature mismatch! Selected species require incompatible water temperatures.`);
    }

    const pct = Math.round((totalBioloadLitres / litres) * 100);
    let statusClass = "status-good";
    let statusLabel = "Well Stocked";
    barFill.className = "progress-fill";

    if (pct > 100) {
      statusClass = "status-bad";
      statusLabel = "Overstocked";
      barFill.classList.add("bar-bad");
    } else if (pct > 85) {
      statusClass = "status-warn";
      statusLabel = "Near Capacity";
      barFill.classList.add("bar-warn");
    }

    barFill.style.width = `${Math.min(pct, 100)}%`;
    badge.textContent = statusLabel;

    document.getElementById("res-stocking").innerHTML =
      `Stocking: <span class="${statusClass}">${pct}%</span>`;

    const tempNote = minTempOverlap <= maxTempOverlap
      ? `✅ Ideal shared water temp: <strong>${minTempOverlap}°C – ${maxTempOverlap}°C</strong> (${Array.from(waterTypes).join("/")}).`
      : "";

    document.getElementById("res-compat").innerHTML =
      [tempNote, ...warnings].filter(Boolean).join("<br>");
  }

  const density = parseFloat(document.getElementById("sel-sub-type").value);
  const subLitres = (l * w * subD) / 1000;
  const subKg = subLitres * density;
  const subLbs = subKg * 2.20462;

  document.getElementById("res-substrate").textContent =
    unit === "metric"
      ? `Substrate Needed: ${subKg.toFixed(1)} kg (${subLbs.toFixed(1)} lbs)`
      : `Substrate Needed: ${subLbs.toFixed(1)} lbs (${subKg.toFixed(1)} kg)`;

  const wattFactor = parseFloat(document.getElementById("sel-temp-rise").value);
  const rawWatts = litres * wattFactor;
  const standardHeaters = new Array(25, 50, 75, 100, 150, 200, 300, 400, 500);
  const recHeater = standardHeaters.find(w => w >= rawWatts) || Math.ceil(rawWatts / 50) * 50;

  document.getElementById("res-heater").textContent =
    `Recommended Heater: ${recHeater}W Aquarium Heater`;
}

initFromURL();
