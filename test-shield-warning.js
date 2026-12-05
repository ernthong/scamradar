/**
 * Test the Family Shield warning generator (buildWarning + avoidAndSafer)
 * from the real results.js, in both English and Bahasa Melayu,
 * using the real analysis engine output for the 5 fictional messages.
 *
 * Run: node test-shield-warning.js
 */
const fs = require("fs");
const vm = require("vm");
const { analyseMessage } = require("./engine");

// Minimal browser stubs so results.js loads outside a browser
const sandbox = {
  document: { addEventListener: () => {}, getElementById: () => null, querySelectorAll: () => [] },
  sessionStorage: { getItem: () => null, setItem: () => {} },
  currentLang: () => "en",
  setInterval: () => 0,
  clearInterval: () => {},
  btoa: (s) => Buffer.from(s).toString("base64"),
  location: { origin: "http://localhost:3000" },
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync("./public/js/results.js", "utf8"), sandbox);

const SEVERITY_ORDER = ["credentials", "device", "money", "links", "urgency", "threats", "prize", "authority", "contact", "generic", "shouting"];

const messages = {
  bank:
    "MAYBANK ALERT: Dear Customer, your account will be BLOCKED within 24 hours. Verify immediately at https://maybank2u-secure.top/verify and enter your IC number, password and TAC code.",
  parcelBM:
    "POSLAJU: Bungkusan anda ditahan di kastam. Bayar yuran kastam RM8.90 segera dalam 24 jam melalui https://bit.ly/poslaju-bayar.",
  prize:
    "Tahniah! Anda telah menang undian bertuah SHOPEE LOTERI. Hadiah RM250,000. Bayar cukai RM350 melalui WhatsApp 6012-3456789. Segera.",
  officerBM:
    "Ini Inspektor Razak dari PDRM. Laporan polis telah dibuat terhadap anda. Waran tangkap akan dikeluarkan esok. Hubungi saya SEKARANG melalui WhatsApp.",
  familyBM:
    "Mak, esok Aina balik kampung pukul 6 petang. Kita makan bersama-sama. Sayang Mak!",
};

let failures = 0;
function check(name, cond, extra) {
  if (!cond) { failures++; console.log("  ❌ FAIL: " + name + (extra ? " — " + extra : "")); }
  else console.log("  ✅ " + name);
}

for (const [key, msg] of Object.entries(messages)) {
  const result = analyseMessage(msg);
  const analysis = { text: msg, result };

  for (const lang of ["en", "ms"]) {
    // `analysis` is a top-level `let` inside results.js, so it must be set
    // from within the same VM context (a property on the sandbox won't work).
    vm.runInContext("analysis = " + JSON.stringify(analysis) + ";", sandbox);
    const warn = vm.runInContext(
      "buildWarning(" + JSON.stringify(lang) + ")",
      sandbox
    );
    console.log("=".repeat(70));
    console.log(key.toUpperCase() + " / " + lang.toUpperCase() + "  (level: " + result.level + ")");
    console.log("-".repeat(70));
    console.log(warn);
    console.log("-".repeat(70));

    const isMs = lang === "ms";
    check("has WhatsApp bold header", /\*.*\*/.test(warn));
    check("header language", isMs ? warn.includes("AMARAN PENIPUAN KELUARGA") : warn.includes("FAMILY SCAM WARNING"));
    check("mentions risk level", warn.includes(result.level === "high" ? (isMs ? "RISIKO TINGGI" : "HIGH RISK") : result.level === "medium" ? (isMs ? "SEDERHANA" : "MEDIUM") : (isMs ? "RENDAH" : "LOW")));
    check("has avoid section", warn.includes(isMs ? "ELAKKAN" : "WHAT TO AVOID"));
    check("has safer action section", warn.includes(isMs ? "LANGKAH LEBIH SELAMAT" : "SAFER ACTION"));
    // The warning must explicitly say the message is NOT confirmed fraudulent
    const bare = warn.replace(/\*/g, "");
    check("no 'confirmed scam' claim (negation present)",
      bare.includes("not confirmed to be a scam") || bare.includes("tidak disahkan sebagai penipuan"));
    check("heuristic disclaimer present", warn.includes(isMs ? "amaran automatik" : "automatic warning"));
    check("mentions 997", warn.includes("997"));
    check("short enough for WhatsApp (<1500 chars)", warn.length < 1500, warn.length + " chars");
    if (result.findings.length) {
      check("lists actual finding phrases", result.findings.some((f) => (f.phrases || []).some((p) => warn.includes('"' + p + '"'))));
    }
  }
}

console.log("=".repeat(70));
console.log(failures === 0 ? "ALL WARNING TESTS PASSED ✅" : failures + " CHECK(S) FAILED ❌");
process.exit(failures === 0 ? 0 : 1);
