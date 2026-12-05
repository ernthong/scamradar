/**
 * SCAMRADAR engine test — 5 fictional messages (made up for the hackathon,
 * any resemblance to real campaigns is coincidental).
 *
 * Run:  node test-engine.js
 * Expected:
 *   1. Fake bank (EN)       -> HIGH
 *   2. Fake parcel (BM)     -> HIGH
 *   3. Prize scam mixed BM/EN -> MEDIUM or HIGH (single money-rule push is capped)
 *   4. Threatening "officer" (BM) -> MEDIUM/HIGH
 *   5. Ordinary family chat (BM)  -> LOW, zero findings
 */
const { analyseMessage } = require("./engine");

const tests = [
  {
    name: "1. Fake bank SMS (English)",
    expect: "high",
    text:
      "MAYBANK ALERT: Dear Customer, your account will be BLOCKED within 24 hours due to suspicious activity. " +
      "Verify immediately at https://maybank2u-secure.top/verify and enter your IC number, password and TAC code. " +
      "Final warning — call officer at 012-345 6789 now.",
  },
  {
    name: "2. Fake parcel / customs fee (Bahasa Melayu)",
    expect: "high",
    text:
      "POSLAJU: Bungkusan anda ditahan di kastam. Bayar yuran kastam RM8.90 segera dalam 24 jam melalui pautan ini " +
      "https://bit.ly/poslaju-bayar untuk pelepasan pakej. Jika tidak bayar hari ini, pakej akan dimusnahkan. " +
      "Hubungi officer di 012-3456789.",
  },
  {
    name: "3. Prize scam (mixed BM + English)",
    expect: "medium|high",
    text:
      "Tahniah! Anda telah menang undian bertuah SHOPEE LOTERI. Hadiah RM250,000 cash prize untuk anda! " +
      "Untuk tuntutan hadiah, bayar cukai RM350 terlebih dahulu melalui WhatsApp 6012-3456789. Segera, sebelum 2 jam.",
  },
  {
    name: "4. Threatening fake officer (Bahasa Melayu)",
    expect: "medium|high",
    text:
      "Ini Inspektor Razak dari PDRM. Laporan polis telah dibuat terhadap anda. Waran tangkap akan dikeluarkan esok " +
      "jika anda tidak bekerjasama. Jangan beritahu keluarga. Hubungi saya SEKARANG melalui WhatsApp untuk selesaikan kes mahkamah.",
  },
  {
    name: "5. Ordinary family chat (Bahasa Melayu) — should be LOW",
    expect: "low",
    text:
      "Mak, jangan lupa ambil ubat waktu malam ya. Esok Aina balik kampung pukul 6 petang, kita makan bersama-sama. " +
      "Abang dah bayar bil electric bulan ini, jadi Mak tak perlu risau. Sayang Mak!",
  },
];

let failures = 0;
for (const t of tests) {
  const r = analyseMessage(t.text);
  const pass = t.expect.split("|").includes(r.level);
  if (!pass) failures++;
  console.log("=".repeat(70));
  console.log(
    (pass ? "PASS" : "FAIL") + "  " + t.name + "  ->  " + r.level.toUpperCase() +
    "  score=" + r.score + "  matched=" + r.matchedRules + "/" + r.checkedRules
  );
  for (const f of r.findings) {
    console.log("   [" + f.id + " " + f.category + "] phrases: " + JSON.stringify(f.phrases));
  }
}
console.log("=".repeat(70));
console.log(failures === 0 ? "ALL TESTS PASSED ✅" : failures + " TEST(S) FAILED ❌");
process.exit(failures === 0 ? 0 : 1);
