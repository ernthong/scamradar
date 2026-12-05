/* SCAMRADAR results page: render analysis with highlighted phrases,
   per-finding explanations + advice, heuristic disclaimer, Family Shield link */

const SEVERITY = {
  urgency: "high",
  links: "high",
  credentials: "high",
  device: "high",
  money: "high",
  authority: "medium",
  threats: "high",
  prize: "medium",
  contact: "medium",
  generic: "low",
  shouting: "low",
};

let analysis = null;

function esc(s) {
  const d = document.createElement("div");
  d.textContent = s === undefined || s === null ? "" : String(s);
  return d.innerHTML;
}

function loadResult() {
  try {
    const raw = sessionStorage.getItem("scamradar_result");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.result) return parsed;
  } catch (e) {}
  return null;
}

function levelKey(level) {
  return { high: "level-critical", medium: "level-warning", low: "level-low" }[level] || "level-low";
}

function levelLabel(level, lang) {
  const en = { high: "⚠ HIGH RISK", medium: "⚠ MEDIUM RISK", low: "✅ LOW RISK" };
  const ms = { high: "⚠ RISIKO TINGGI", medium: "⚠ RISIKO SEDERHANA", low: "✅ RISIKO RENDAH" };
  return (lang === "ms" ? ms : en)[level] || en[level];
}

/* Escape the message text, then highlight the phrases reported by the engine. */
function highlightPhrases(rawText, phrases) {
  let html = esc(rawText);
  for (const p of (phrases || []).slice().sort((a, b) => b.length - a.length)) {
    const escP = esc(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Highlight only the first occurrence of each phrase, and never inside
    // an existing highlight tag (match fragments not starting mid-tag).
    html = html.replace(
      new RegExp("(?<!<mark[^>]*>)" + escP, "i"),
      '<mark class="ph">$&</mark>'
    );
  }
  return html;
}

function render() {
  const data = loadResult();
  const lang = currentLang();

  if (!data) {
    document.getElementById("emptyState").classList.remove("hidden");
    document.getElementById("resultArea").classList.add("hidden");
    return;
  }
  analysis = data;
  const r = data.result;

  document.getElementById("emptyState").classList.add("hidden");
  document.getElementById("resultArea").classList.remove("hidden");

  // verdict panel
  const lvlEl = document.getElementById("verdictLevel");
  lvlEl.className = "verdict-level " + levelKey(r.level);
  lvlEl.textContent = levelLabel(r.level, lang);
  document.getElementById("verdictText").textContent = lang === "ms" ? r.verdict.ms : r.verdict.en;
  const disc = document.getElementById("verdictDisclaimer");
  disc.textContent = "ℹ️ " + (lang === "ms" ? r.disclaimer.ms : r.disclaimer.en);

  // score explainer: what the number is + which rules contributed
  const se = r.scoreExplainer;
  if (se) {
    const s = se[lang] || se.en;
    document.getElementById("scoreWhat").textContent =
      (lang === "ms" ? "📊 Apakah maksud skor ini? " : "📊 What does this score mean? ") + s.what;
    document.getElementById("scoreContributes").textContent = s.contributes;
  }

  const verdictMeta = document.getElementById("verdictMeta");
  verdictMeta.textContent =
    (lang === "ms"
      ? "Enjin: " + r.engine + " • " + r.matchedRules + "/" + r.checkedRules + " peraturan sepadan"
      : "Engine: " + r.engine + " • " + r.matchedRules + "/" + r.checkedRules + " rules matched");

  // gauge colour
  const fill = document.getElementById("gaugeFill");
  const colour =
    r.level === "high" ? "#ff3b3b" : r.level === "medium" ? "#ffb300" : "#2ecc71";
  fill.style.stroke = colour;
  setTimeout(() => {
    fill.style.strokeDashoffset = 327 - 327 * (r.score / 100);
  }, 80);
  const scoreEl = document.getElementById("scoreNum");
  let cur = 0;
  const timer = setInterval(() => {
    cur += Math.max(1, Math.round(r.score / 25));
    if (cur >= r.score) { cur = r.score; clearInterval(timer); }
    scoreEl.textContent = cur;
  }, 40);

  // message preview with highlighted phrases (all findings' phrases combined)
  const allPhrases = r.findings.flatMap((f) => f.phrases || []);
  document.getElementById("msgPreview").innerHTML = highlightPhrases(data.text, allPhrases);

  // findings (Scam Message X-Ray)
  const list = document.getElementById("flagList");
  list.innerHTML = "";
  if (r.findings.length === 0) {
    const head = document.getElementById("noFlagsHead");
    const body = document.getElementById("noFlagsBody");
    head.textContent = lang === "ms"
      ? "✅ Tiada tanda amaran dikesan — 0 daripada 12 peraturan sepadan."
      : "✅ No warning signs detected — 0 of 12 rules matched.";
    body.textContent = lang === "ms"
      ? "Ini bermaksud tiada corak penipuan yang diketahui ditemui dalam teks tersebut — perkara ini biasa bagi perbualan biasa. Walau bagaimanapun, ini BUKAN jaminan mesej itu selamat: enjin ini hanya mengenali corak yang diketahui dan tidak boleh memahami konteks, tipu helah baharu, atau manipulasi halus. Sentiasa gunakan pertimbangan sendiri dan semak dengan saluran rasmi sebelum berkongsi maklumat atau wang."
      : "This means none of the known scam patterns were found in the text — common for ordinary conversations. However, this is NOT a guarantee the message is safe: this engine only recognises known patterns and cannot understand context, new tricks, or subtle manipulation. Always use your own judgement and check with official channels before sharing information or money.";
    document.getElementById("noFlags").classList.remove("hidden");
  } else {
    r.findings.forEach((f, i) => {
      const sev = SEVERITY[f.category] || "medium";
      const item = document.createElement("div");
      item.className = "flag-item sev-" + sev;
      item.style.animationDelay = i * 0.08 + "s";
      const chips = (f.phrases || [])
        .map((p) => '<span class="phrase-chip">“' + esc(p) + "”</span>")
        .join("");
      const tacticName = TACTIC_NAMES[f.category]
        ? (lang === "ms" ? TACTIC_NAMES[f.category].ms : TACTIC_NAMES[f.category].en)
        : f.category;
      item.innerHTML =
        '<div class="flag-id">' + esc(f.id) + "</div>" +
        '<div class="flag-body">' +
        '<div class="flag-tag">[' + esc(tacticName) + " • +" + esc(f.weight) + "]</div>" +
        '<div class="phrase-row"><span class="phrase-label">' + (lang === "ms" ? "Frasa dikesan:" : "Exact phrase:") + "</span>" + chips + "</div>" +
        "<p><b>" + (lang === "ms" ? "Kenapa membimbangkan:" : "Why it's concerning:") +
        "</b> " + esc(lang === "ms" ? f.why.ms : f.why.en) + "</p>" +
        '<p class="flag-advice"><b>' + (lang === "ms" ? "✅ Langkah selamat:" : "✅ Safe next step:") +
        "</b> " + esc(lang === "ms" ? f.advice.ms : f.advice.en) + "</p>" +
        "</div>";
      list.appendChild(item);
    });
  }

  // next steps from the engine
  const ns = document.getElementById("nextSteps");
  ns.innerHTML = (r.nextSteps[lang] || r.nextSteps.en)
    .map((s) => "<li>" + s + "</li>")
    .join("");
}

/* ---------- Family Shield: warning generator ---------- */

/* Family-friendly names for each tactic category (EN + BM). */
const TACTIC_NAMES = {
  urgency: { en: "Time pressure", ms: "Tekanan masa" },
  links: { en: "Suspicious link", ms: "Pautan mencurigakan" },
  money: { en: "Money request", ms: "Permintaan wang" },
  credentials: { en: "Asks for OTP/password/personal data", ms: "Minta OTP/kata laluan/maklumat peribadi" },
  prize: { en: "Unexpected prize or winnings", ms: "Hadiah atau kemenangan tidak dijangka" },
  authority: { en: "Claims to be a bank/government/company", ms: "Kononnya bank/agensi kerajaan/syarikat" },
  threats: { en: "Threats and scare tactics", ms: "Ugutan dan taktik menakutkan" },
  generic: { en: "Generic greeting, no real name", ms: "Sapaan generik, tiada nama sebenar" },
  shouting: { en: "Shouting text (ALL CAPS)", ms: "Teks menjerit (HURUF BESAR)" },
  contact: { en: "Pushes you to a private number/WhatsApp", ms: "Mendesak anda ke nombor peribadi/WhatsApp" },
  device: { en: "Asks to install an app / remote access", ms: "Minta pasang aplikasi / akses jauh" },
};

/* The ONE action to avoid + ONE safer action, chosen by the strongest finding. */
function avoidAndSafer(findings, lang) {
  const priority = ["credentials", "device", "money", "links", "urgency", "threats", "prize", "authority", "contact", "generic", "shouting"];
  const strongest = priority.map((c) => findings.find((f) => f.category === c)).find(Boolean);
  const cat = strongest ? strongest.category : "generic";

  const avoid = {
    credentials: {
      en: "Do NOT share any OTP, TAC, password or IC details, and do not 'verify' anything they ask for.",
      ms: "JANGAN kongsi OTP, TAC, kata laluan atau butiran IC, dan jangan 'sahkan' apa sahaja yang mereka minta.",
    },
    device: {
      en: "Do NOT install any app or allow screen sharing that the message asks for.",
      ms: "JANGAN pasang sebarang aplikasi atau benarkan perkongsian skrin seperti yang diminta mesej itu.",
    },
    money: {
      en: "Do NOT transfer or pay any money mentioned in the message.",
      ms: "JANGAN pindahkan atau bayar sebarang wang seperti yang disebut dalam mesej.",
    },
    links: {
      en: "Do NOT tap any link in the message.",
      ms: "JANGAN tekan sebarang pautan dalam mesej itu.",
    },
    urgency: {
      en: "Do NOT rush — ignore the deadline pressure in the message.",
      ms: "JANGAN tergesa-gesa — abaikan desakan tempoh masa dalam mesej itu.",
    },
    threats: {
      en: "Do NOT panic or pay 'to settle' anything — real agencies don't operate this way.",
      ms: "JANGAN panik atau bayar 'untuk selesaikan' apa-apa — agensi sebenar tidak beroperasi begini.",
    },
    prize: {
      en: "Do NOT believe the prize — never pay a fee or give bank details to 'claim' it.",
      ms: "JANGAN percaya hadiah itu — jangan bayar yuran atau beri butiran bank untuk 'menuntutnya'.",
    },
    authority: {
      en: "Do NOT trust the sender's name — the real company is not necessarily the sender.",
      ms: "JANGAN percaya nama penghantar — syarikat sebenar tidak semestinya penghantar mesej itu.",
    },
    contact: {
      en: "Do NOT call or WhatsApp the private number in the message.",
      ms: "JANGAN hubungi atau WhatsApp nombor peribadi dalam mesej itu.",
    },
    generic: {
      en: "Do NOT act on this message before verifying it.",
      ms: "JANGAN bertindak atas mesej ini sebelum disahkan.",
    },
    shouting: {
      en: "Do NOT let the loud formatting rush you into a decision.",
      ms: "JANGAN biarkan format menjerit itu mendesak anda membuat keputusan.",
    },
  };

  const safer = {
    credentials: {
      en: "If you already shared anything, call your bank's official hotline NOW, then NSRC 997. Otherwise, delete the message.",
      ms: "Jika anda telah berkongsi apa-apa, hubungi talian panas rasmi bank anda SEKARANG, kemudian NSRC 997. Jika tidak, padamkan mesej itu.",
    },
    device: {
      en: "Uninstall anything you installed, scan your phone, and change important passwords from a different device.",
      ms: "Nyahpasang apa yang dipasang, imbas telefon anda, dan tukar kata laluan penting dari peranti lain.",
    },
    money: {
      en: "If money was already sent, call your bank immediately to try to stop it, then NSRC 997.",
      ms: "Jika wang telah dihantar, hubungi bank anda dengan segera untuk cuba hentikannya, kemudian NSRC 997.",
    },
    links: {
      en: "If you need the service, type the official website yourself or use the official app.",
      ms: "Jika anda perlukan perkhidmatan itu, taip sendiri laman web rasmi atau guna aplikasi rasmi.",
    },
    urgency: {
      en: "Wait, then verify with the official app or the hotline on the official website.",
      ms: "Bertenang, kemudian sahkan melalui aplikasi rasmi atau talian panas di laman web rasmi.",
    },
    threats: {
      en: "Call the agency's official hotline yourself to check if any case really exists.",
      ms: "Hubungi sendiri talian panas rasmi agensi untuk menyemak sama ada kes itu benar-benar wujud.",
    },
    prize: {
      en: "Delete it. You can never win a contest you never entered.",
      ms: "Padamkannya. Anda tidak boleh menang undian yang tidak anda sertai.",
    },
    authority: {
      en: "Open the official app or website yourself and use the contact details published there.",
      ms: "Buka sendiri aplikasi atau laman web rasmi dan gunakan maklumat hubungan yang diterbitkan di sana.",
    },
    contact: {
      en: "Contact the organisation only through numbers on its official website.",
      ms: "Hubungi organisasi hanya melalui nombor di laman web rasminya.",
    },
    generic: {
      en: "Check with the official app/hotline before replying to anything.",
      ms: "Semak melalui aplikasi/talian panas rasmi sebelum membalas apa-apa.",
    },
    shouting: {
      en: "Judge the content calmly — official messages are written normally.",
      ms: "Nilai kandungannya dengan tenang — mesej rasmi ditulis dengan normal.",
    },
  };

  return {
    avoid: avoid[cat][lang],
    safer: safer[cat][lang],
  };
}

/* Build the WhatsApp-formatted warning text from the actual findings. */
function buildWarning(lang) {
  if (!analysis) return "";
  const r = analysis.result;
  const en = lang === "en";
  const L = (enObj, msObj) => (en ? enObj : msObj);

  const levelText = L(
    { high: "HIGH RISK", medium: "MEDIUM RISK", low: "LOW RISK" },
    { high: "RISIKO TINGGI", medium: "RISIKO SEDERHANA", low: "RISIKO RENDAH" }
  )[r.level];

  const header = L(
    "🛡️ *FAMILY SCAM WARNING* 🛡️",
    "🛡️ *AMARAN PENIPUAN KELUARGA* 🛡️"
  );

  const intro = L(
    "Someone checked a suspicious message with SCAMRADAR. Result: *" + levelText + "* (score " + r.score + "/100).",
    "Seseorang telah menyemak mesej mencurigakan dengan SCAMRADAR. Keputusan: *" + levelText + "* (skor " + r.score + "/100)."
  );

  const signsTitle = r.findings.length
    ? L("⚠️ *Warning signs found in the message:*", "⚠️ *Tanda amaran ditemui dalam mesej:*")
    : L("✅ No strong scam signs found — but always double-check.", "✅ Tiada tanda penipuan yang kukuh — tetapi sentiasa semak semula.");

  const signs = r.findings
    .map((f) => {
      const name = TACTIC_NAMES[f.category] ? TACTIC_NAMES[f.category][lang] : f.category;
      const quotes = (f.phrases || []).slice(0, 2).map((p) => '"' + p + '"').join(", ");
      return "• " + name + (quotes ? " — " + quotes : "");
    })
    .join("\n");

  const { avoid, safer } = avoidAndSafer(r.findings, lang);

  const avoidTitle = L("🚫 *WHAT TO AVOID:*", "🚫 *ELAKKAN:*");
  const saferTitle = L("✅ *SAFER ACTION:*", "✅ *LANGKAH LEBIH SELAMAT:*");

  const disclaimer = L(
    "ℹ️ This is an automatic warning based on suspicious signs — the message is *not* confirmed to be a scam. When in doubt, verify with the official company/agency.",
    "ℹ️ Ini amaran automatik berdasarkan tanda mencurigakan — mesej ini *tidak* disahkan sebagai penipuan. Jika ragu, sahkan dengan syarikat/agensi rasmi."
  );

  const footer = L(
    "Family rule: banks NEVER ask for OTP. Lost money? Call NSRC *997* now.",
    "Peraturan keluarga: bank TIDAK PERNAH minta OTP. Hilang wang? Hubungi NSRC *997* segera."
  );

  const parts = [header, "", intro, "", signsTitle];
  if (signs) parts.push(signs, "");
  parts.push(avoidTitle, avoid, "", saferTitle, safer, "", disclaimer, "", footer);
  return parts.join("\n");
}

/* ---------- Family Shield sharing (link) ---------- */
function buildShareLink() {
  if (!analysis) return null;
  const payload = btoa(
    JSON.stringify({
      s: analysis.result.score,
      l: analysis.result.level,
      f: analysis.result.findings.map((x) => x.id),
    })
  ).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return location.origin + "/shield?d=" + payload + "&lang=" + currentLang();
}

document.addEventListener("DOMContentLoaded", () => {
  render();

  const shareBtn = document.getElementById("shareBtn");
  const out = document.getElementById("shareOutput");
  const openBtn = document.getElementById("openShieldBtn");
  let link = null;

  shareBtn.addEventListener("click", () => {
    link = buildShareLink();
    if (!link) return;
    out.textContent = link;
    out.classList.remove("hidden");
    openBtn.href = link;
    openBtn.classList.remove("hidden");
    shareBtn.querySelector("span").textContent =
      currentLang() === "ms" ? "✅ Pautan sedia!" : "✅ Link ready!";
    setTimeout(() => {
      shareBtn.querySelector("span").textContent =
        currentLang() === "ms" ? "Cipta pautan Family Shield" : "Create Family Shield link";
    }, 2500);
  });

  /* ----- Protect My Family (WhatsApp warning) ----- */
  const protectBtn = document.getElementById("protectBtn");
  const warningArea = document.getElementById("warningArea");
  const warningText = document.getElementById("warningText");
  const copyWarnBtn = document.getElementById("copyWarnBtn");
  const waBtn = document.getElementById("waBtn");
  let warnLang = "en";

  function renderWarning() {
    const text = buildWarning(warnLang);
    warningText.textContent = text;
    waBtn.href =
      "https://wa.me/?text=" + encodeURIComponent(text);
    warningArea.classList.remove("hidden");
    warningArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  protectBtn.addEventListener("click", () => {
    if (!analysis) return;
    warnLang = currentLang(); // start with the page language
    document.querySelectorAll(".warn-lang").forEach((b) =>
      b.classList.toggle("active", b.dataset.wlang === warnLang)
    );
    renderWarning();
  });

  document.querySelectorAll(".warn-lang").forEach((btn) => {
    btn.addEventListener("click", () => {
      warnLang = btn.dataset.wlang;
      document.querySelectorAll(".warn-lang").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderWarning();
    });
  });

  copyWarnBtn.addEventListener("click", async () => {
    const text = warningText.textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyWarnBtn.querySelector("span").textContent =
        currentLang() === "ms" ? "✅ Disalin! Tekan tampal dalam WhatsApp" : "✅ Copied! Paste it in WhatsApp";
    } catch (e) {
      // fallback for browsers without clipboard permission
      const range = document.createRange();
      range.selectNodeContents(warningText);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copyWarnBtn.querySelector("span").textContent =
        currentLang() === "ms" ? "Tekan Ctrl+C" : "Press Ctrl+C";
    }
    setTimeout(() => {
      copyWarnBtn.querySelector("span").textContent =
        currentLang() === "ms" ? "Salin untuk WhatsApp" : "Copy for WhatsApp";
    }, 3000);
  });
});
