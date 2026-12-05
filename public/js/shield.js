/* SCAMRADAR Family Shield page: decode the safe share payload from the URL.
   The payload contains ONLY score, level and matched rule IDs — never the message. */

let RULES = [];

function esc(s) {
  const d = document.createElement("div");
  d.textContent = s === undefined || s === null ? "" : String(s);
  return d.innerHTML;
}

function b64urlDecode(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
  return atob(b64 + pad);
}

function levelKey(level) {
  return { critical: "level-critical", warning: "level-warning", caution: "level-caution", low: "level-low" }[level] || "level-low";
}

function levelLabel(level, lang) {
  const en = { critical: "⚠ HIGH RISK", warning: "⚠ WARNING", caution: "CAUTION", low: "✅ LOW RISK" };
  const ms = { critical: "⚠ RISIKO TINGGI", warning: "⚠ AMARAN", caution: "AWAS", low: "✅ RISIKO RENDAH" };
  return (lang === "ms" ? ms : en)[level] || en[level];
}

async function init() {
  // Fetch the public rulebook so we can show the explanation of each rule ID
  try {
    const res = await fetch("/api/rules");
    const data = await res.json();
    RULES = data.rules || [];
  } catch (e) {
    RULES = [];
  }

  const lang = currentLang();
  const params = new URLSearchParams(location.search);
  let shared = { s: 0, l: "low", f: [] };
  try {
    const d = params.get("d");
    if (d) {
      const decoded = JSON.parse(b64urlDecode(d));
      if (decoded && typeof decoded.s === "number") shared = decoded;
    }
  } catch (e) {}

  // verdict
  const lvlEl = document.getElementById("verdictLevel");
  lvlEl.className = "verdict-level " + levelKey(shared.l);
  lvlEl.textContent = levelLabel(shared.l, lang);

  const fill = document.getElementById("gaugeFill");
  const colour =
    shared.l === "critical" ? "#ff3b3b" : shared.l === "low" ? "#2ecc71" : "#ffb300";
  fill.style.stroke = colour;
  setTimeout(() => {
    fill.style.strokeDashoffset = 327 - 327 * (shared.s / 100);
  }, 80);
  const scoreEl = document.getElementById("scoreNum");
  let cur = 0;
  const timer = setInterval(() => {
    cur += Math.max(1, Math.round(shared.s / 25));
    if (cur >= shared.s) { cur = shared.s; clearInterval(timer); }
    scoreEl.textContent = cur;
  }, 40);

  // flags with full rule explanations
  const list = document.getElementById("flagList");
  if (shared.f.length === 0) {
    list.innerHTML =
      '<div class="no-flags">' +
      (lang === "ms"
        ? "✅ Tiada taktik penipuan dikenal pasti dalam mesej tersebut."
        : "✅ No scam tactics were identified in that message.") +
      "</div>";
    return;
  }
  shared.f.forEach((id, i) => {
    const rule = RULES.find((r) => r.id === id);
    const item = document.createElement("div");
    item.className = "flag-item";
    item.style.animationDelay = i * 0.08 + "s";
    item.innerHTML =
      '<div class="flag-id">' + esc(id) + "</div>" +
      '<div class="flag-body">' +
      (rule ? '<div class="flag-tag">[' + esc(rule.category) + "]</div>" : "") +
      "<p>" +
      esc(rule ? (lang === "ms" ? rule.message.ms : rule.message.en) : id) +
      "</p></div>";
    list.appendChild(item);
  });
}

document.addEventListener("DOMContentLoaded", init);
