document.getElementById("year").textContent = new Date().getFullYear();

const FISH_DB = [
  { id: "neon-tetra", name: "Neon Tetra", sizeCm: 4, minLitres: 40, tempMin: 21, tempMax: 26, schoolMin: 6, temperament: "Peaceful" },
  { id: "betta", name: "Betta (Siamese Fighting Fish)", sizeCm: 6.5, minLitres: 20, tempMin: 24, tempMax: 28, schoolMin: 1, temperament: "Semi-Aggressive" },
  { id: "guppy", name: "Guppy", sizeCm: 5, minLitres: 40, tempMin: 22, tempMax: 28, schoolMin: 3, temperament: "Peaceful" },
  { id: "corydoras", name: "Corydoras Catfish", sizeCm: 6, minLitres: 60, tempMin: 22, tempMax: 26, schoolMin: 6, temperament: "Peaceful" },
  { id: "cherry-shrimp", name: "Cherry Shrimp", sizeCm: 2.5, minLitres: 15, tempMin: 18, tempMax: 26, schoolMin: 5, temperament: "Peaceful" },
  { id: "harlequin-rasbora", name: "Harlequin Rasbora", sizeCm: 4.5, minLitres: 40, tempMin: 22, tempMax: 27, schoolMin: 6, temperament: "Peaceful" },
  { id: "platy", name: "Platy", sizeCm: 6, minLitres: 40, tempMin: 20, tempMax: 26, schoolMin: 3, temperament: "Peaceful" },
  { id: "bristlenose-pleco", name: "Bristlenose Pleco", sizeCm: 13, minLitres: 95, tempMin: 22, tempMax: 27, schoolMin: 1, temperament: "Peaceful" },
  { id: "angelfish", name: "Freshwater Angelfish", sizeCm: 15, minLitres: 150, tempMin: 24, tempMax: 29, schoolMin: 1, temperament: "Semi-Aggressive" },
  { id: "fancy-goldfish", name: "Fancy Goldfish", sizeCm: 20, minLitres: 115, tempMin: 18, tempMax: 23, schoolMin: 1, temperament: "Peaceful (Coldwater)" },
  { id: "zebra-danio", name: "Zebra Danio", sizeCm: 5, minLitres: 40, tempMin: 18, tempMax: 24, schoolMin: 6, temperament: "Peaceful" },
  { id: "dwarf-gourami", name: "Dwarf Gourami", sizeCm: 8.5, minLitres: 60, tempMin: 24, tempMax: 28, schoolMin: 1, temperament: "Peaceful" }
];

let unit = "metric";
let stockedFish = [];

const selFish = document.getElementById("sel-fish");
FISH_DB.forEach(f => {
  const opt = document.createElement("option");
  opt.value = f.id;
  opt.textContent = `${f.name} (Adult: ${f.sizeCm}cm | Min: ${f.minLitres}L)`;
  selFish.appendChild(opt);
});

function initFromURL() {
  const params = new URLSearchParams(window.location.search);
  if (params.has("l")) document.getElementById("inp-length").value = params.get("l");
  if (params.has("w")) document.getElementById("inp-width").value = params.get("w");
  if (params.has("h")) document.getElementById("inp-height").value = params.get("h");

  if (params.has("fish")) {
    const fishObj = FISH_DB.find(f => f.id === params.get("fish"));
    const qty = parseInt(params.get("qty")) || (fishObj ? fishObj.schoolMin : 6);
    if (fishObj) {
      stockedFish.push({ ...fishObj, qty });
      document.getElementById("main-heading").textContent = `${fishObj.name} Tank & Stocking Calculator`;
      document.getElementById("page-title").textContent = `Can ${qty} ${fishObj.name}s Live in This Tank? | Aquarium Calculator`;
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
    document.getElementById("lbl-length").textContent = "Length (inches)";
    document.getElementById("lbl-width").textContent = "Width / Depth (inches)";
    document.getElementById("lbl-height").textContent = "Height (inches)";
    document.getElementById("lbl-sub-depth").textContent = "Substrate Depth (inches)";
    document.getElementById("btn-imperial").classList.add("active");
    document.getElementById("btn-metric").classList.remove("active");
  } else {
    lenEl.value = Math.round(parseFloat(lenEl.value) * 2.54);
    widEl.value = Math.round(parseFloat(widEl.value) * 2.54);
    heiEl.value = Math.round(parseFloat(heiEl.value) * 2.54);
    subEl.value = (parseFloat(subEl.value) * 2.54).toFixed(1);
    document.getElementById("lbl-length").textContent = "Length (cm)";
    document.getElementById("lbl-width").textContent = "Width / Depth (cm)";
    document.getElementById("lbl-height").textContent = "Height (cm)";
    document.getElementById("lbl-sub-depth").textContent = "Substrate Depth (cm)";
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
}

function removeFish(id) {
  stockedFish = stockedFish.filter(f => f.id !== id);
  renderFishList();
  calculateAll();
}

function renderFishList() {
  const list = document.getElementById("fish-list");
  list.innerHTML = "";
  stockedFish.forEach(f => {
    const div = document.createElement("div");
    div.className = "fish-item";
    div.innerHTML = `
      <span><strong>${f.qty}x ${f.name}</strong> (${f.tempMin}–${f.tempMax}°C, ${f.temperament})</span>
      <button class="btn-remove" onclick="removeFish('${f.id}')">Remove</button>
    `;
    list.appendChild(div);
  });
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

  if (stockedFish.length === 0 || litres <= 0) {
    document.getElementById("res-stocking").innerHTML = `Stocking Level: 0% (Empty Tank)`;
    document.getElementById("res-compat").textContent = "Add fish above to check tank capacity, temperature, and temperament.";
  } else {
    let totalBioloadLitres = 0;
    let warnings = [];
    let minTempOverlap = 0;
    let maxTempOverlap = 100;

    stockedFish.forEach(f => {
      const bodyFactor = f.sizeCm > 10 ? 4.5 : 2.5;
      totalBioloadLitres += (f.sizeCm * bodyFactor * f.qty);

      if (litres < f.minLitres) {
        warnings.push(`⚠️ Tank is smaller than the ${f.minLitres}L minimum recommended for ${f.name}.`);
      }
      if (f.qty < f.schoolMin) {
        warnings.push(`⚠️ ${f.name} is a schooling fish (keep at least ${f.schoolMin}).`);
      }
      minTempOverlap = Math.max(minTempOverlap, f.tempMin);
      maxTempOverlap = Math.min(maxTempOverlap, f.tempMax);
    });

    if (minTempOverlap > maxTempOverlap) {
      warnings.push(`🌡️ Temperature mismatch! Selected species require incompatible water temperatures.`);
    }

    const pct = Math.round((totalBioloadLitres / litres) * 100);
    let statusClass = "status-good";
    let statusLabel = "Well Stocked";
    if (pct > 100) { statusClass = "status-bad"; statusLabel = "Overstocked"; }
    else if (pct > 85) { statusClass = "status-warn"; statusLabel = "Near Capacity"; }

    document.getElementById("res-stocking").innerHTML =
      `Stocking Level: <span class="${statusClass}">${pct}% (${statusLabel})</span>`;

    const tempNote = minTempOverlap <= maxTempOverlap
      ? `✅ Ideal shared water temp: <strong>${minTempOverlap}°C – ${maxTempOverlap}°C</strong>.`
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
  const standardHeaters =;
  const recHeater = standardHeaters.find(w => w >= rawWatts) || Math.ceil(rawWatts / 50) * 50;

  document.getElementById("res-heater").textContent =
    `Recommended Heater: ${recHeater}W Aquarium Heater`;
}

initFromURL();
