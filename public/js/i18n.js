/* ============================================================
   SCAMRADAR i18n — Bahasa Melayu / English
   Stores choice in localStorage. Every element with a
   data-i18n attribute gets its text swapped automatically.
   ============================================================ */

const I18N = {
  en: {
    nav_home: "Home",
    nav_investigate: "Investigate",
    nav_tips: "Safety Tips",
    nav_rules: "Rulebook",
    hero_badge: "Malaysia's family scam checker",
    hero_title_1: "Don't just detect the scam.",
    hero_title_2: "Expose the trap.",
    hero_sub:
      "Paste a suspicious SMS, WhatsApp message or email. SCAMRADAR shows you exactly which scam tactics it uses — with a transparent, rule-based engine. No AI guessing, no data saved, no links ever opened.",
    hero_cta: "Investigate a message",
    hero_cta2: "Learn safety tips",
    trust_1: "100% rule-based (no fake AI)",
    trust_2: "Nothing is stored",
    trust_3: "Links are never opened",
    how_title: "How SCAMRADAR works",
    how_1_t: "Paste the message",
    how_1_d: "Copy the suspicious SMS, WhatsApp text or email into the investigation box. One click on \"Analyse\".",
    how_2_t: "See the tactics exposed",
    how_2_d: "The engine checks 12 known scam patterns — urgency, fake prizes, OTP requests, threatening \"officers\" and more — and shows you every rule that matched.",
    how_3_t: "Protect your family",
    how_3_d: "Share the result with Family Shield so parents, kids and grandparents learn the trap — without ever exposing the private message itself.",
    stat_rules: "scam rules checked",
    stat_lang: "languages (EN / BM)",
    stat_store: "messages stored",
    stat_links: "links opened",
    slogan: "Don't just detect the scam. Expose the trap.",
    footer_note:
      "Educational tool for the ILMUcode Jom Bina Hackathon. If you have lost money, call the National Scam Response Centre at 997 immediately.",

    inv_title: "🔍 Message Investigation",
    inv_sub:
      "Paste the suspicious message below. SCAMRADAR checks it against 12 known Malaysian scam patterns and shows you exactly what matched — and why. Your text is analysed in memory only and never stored.",
    inv_label: "Suspicious message",
    inv_try: "Try an example:",
    ex_bank: "Fake bank",
    ex_parcel: "Fake parcel",
    ex_prize: "Prize scam",
    ex_harmless: "Harmless chat",
    inv_btn: "Analyse message",
    inv_privacy:
      "🔒 Analysed in your browser & server memory only — nothing is saved. Suspicious links are never opened.",
    tips_title: "📚 Family Safety Tips",
    tip_1: "🏦 <b>Banks never ask for OTP/TAC</b> by SMS, WhatsApp or email. Anyone who does is a scammer.",
    tip_2: "📞 <b>Hang up and call back</b> using the official hotline on the company's website — not the number in the message.",
    tip_3: "🔗 <b>Check the domain</b>: maybank2u.com.my is official; maybank2u-secure.xyz is not.",
    tip_4: "⏰ <b>Urgency is a weapon.</b> \"Act within 24 hours or your account is blocked\" is designed to stop you from thinking.",
    tip_5: "🎁 <b>You can't win a contest you never entered.</b> Prize, lottery and inheritance messages are traps.",
    tip_6: "👮 <b>No real officer arrests you by phone</b> or demands payment to avoid a \"police case\".",
    tip_7: "📦 <b>Parcels don't need \"customs fees\"</b> paid to a personal bank account.",
    tip_8: "🚨 <b>Lost money?</b> Call the National Scam Response Centre <b>997</b> immediately.",

    res_title: "📊 Analysis Results",
    res_sub: "The trap, exposed. Every matched rule is shown with its explanation.",
    res_empty: "No result to display. Please analyse a message first.",
    res_go: "Go to investigation",
    res_msg_title: "📄 Message investigated",
    res_link_warn: "🚫 Any links above were NOT opened and will never be opened by SCAMRADAR.",
    res_flags_title: "🔍 Scam Message X-Ray",
    res_noflags: "✅ No known scam rules matched — but stay alert. Scammers evolve; rules can't catch everything.",
    res_heuristic: "ℹ️ These findings are heuristic signals — indicators to check, not proof of fraud. Read each one and judge for yourself.",
    res_next_title: "✅ What to do next",
    res_shield_title: "Family Shield",
    res_shield_desc:
      "Create a safe report to warn your family. The share link contains <b>only the risk score and which rules matched</b> — never the message text itself.",
    res_protect: "Protect My Family",
    res_share: "Create Family Shield link",
    res_preview: "Preview shield card",
    res_warn_lang: "Warning language:",
    res_warn_copy: "Copy for WhatsApp",
    res_warn_wa: "Open in WhatsApp",
    res_warn_note: "⚠️ This warning is a heuristic alert based on suspicious signs — it does not confirm the message is fraudulent.",
    res_again: "↩️ Analyse another message",

    sh_title: "Family Shield Report",
    sh_sub:
      "Someone in your family analysed a suspicious message and shared this safe report with you. It shows the risk score and the scam tactics found — the private message itself is NOT included.",
    sh_from: "Shared via SCAMRADAR Family Shield • generated by a family member",
    sh_flags: "🚩 Tactics found in that message",
    sh_discuss: "💬 Talk about it together",
    sh_d1: "Share this page with grandparents and kids — one warning today prevents one scam tomorrow.",
    sh_d2: "Agree on a family rule: <b>no OTP, no transfers, no app installs</b> — ever, no matter who asks.",
    sh_d3: "Save the emergency numbers: National Scam Response Centre <b>997</b>, and your bank's official hotline.",
    sh_cta: "🔍 Investigate your own message",
  },

  ms: {
    nav_home: "Utama",
    nav_investigate: "Siasat Mesej",
    nav_tips: "Tip Keselamatan",
    nav_rules: "Buku Peraturan",
    hero_badge: "Pemeriksa penipuan keluarga Malaysia",
    hero_title_1: "Jangan hanya mengesan penipuan.",
    hero_title_2: "Dedahkan perangkapnya.",
    hero_sub:
      "Tampal mesej SMS, WhatsApp atau e-mel yang mencurigakan. SCAMRADAR menunjukkan dengan tepat taktik penipuan yang digunakan — menggunakan enjin berasaskan peraturan yang telus. Tiada AI rekaan, tiada data disimpan, tiada pautan dibuka.",
    hero_cta: "Siasat mesej",
    hero_cta2: "Belajar tip keselamatan",
    trust_1: "100% berasaskan peraturan (bukan AI rekaan)",
    trust_2: "Tiada apa-apa disimpan",
    trust_3: "Pautan tidak pernah dibuka",
    how_title: "Cara SCAMRADAR berfungsi",
    how_1_t: "Tampal mesej",
    how_1_d: "Salin SMS, teks WhatsApp atau e-mel mencurigakan ke dalam kotak siasatan. Satu klik pada \"Analisis\".",
    how_2_t: "Lihat taktik yang didedahkan",
    how_2_d: "Enjin menyemak 12 corak penipuan yang dikenali — desakan, hadiah palsu, permintaan OTP, \"pegawai\" yang mengugut dan banyak lagi — dan menunjukkan setiap peraturan yang sepadan.",
    how_3_t: "Lindungi keluarga anda",
    how_3_d: "Kongsi keputusan dengan Family Shield supaya ibu bapa, anak-anak dan datuk nenek mengenali perangkapnya — tanpa mendedahkan mesej peribadi itu sendiri.",
    stat_rules: "peraturan penipuan disemak",
    stat_lang: "bahasa (EN / BM)",
    stat_store: "mesej disimpan",
    stat_links: "pautan dibuka",
    slogan: "Jangan hanya mengesan penipuan. Dedahkan perangkapnya.",
    footer_note:
      "Alat pendidikan untuk ILMUcode Jom Bina Hackathon. Jika anda telah kehilangan wang, hubungi National Scam Response Centre di talian 997 dengan segera.",

    inv_title: "🔍 Siasatan Mesej",
    inv_sub:
      "Tampal mesej mencurigakan di bawah. SCAMRADAR menyemaknya terhadap 12 corak penipuan Malaysia yang dikenali dan menunjukkan dengan tepat apa yang sepadan — dan sebabnya. Teks anda dianalisis dalam memori sahaja dan tidak pernah disimpan.",
    inv_label: "Mesej mencurigakan",
    inv_try: "Cuba contoh:",
    ex_bank: "Bank palsu",
    ex_parcel: "Pakej palsu",
    ex_prize: "Penipuan hadiah",
    ex_harmless: "Perbualan biasa",
    inv_btn: "Analisis mesej",
    inv_privacy:
      "🔒 Dianalisis dalam memori pelayar & pelayan sahaja — tiada apa-apa disimpan. Pautan mencurigakan tidak pernah dibuka.",
    tips_title: "📚 Tip Keselamatan Keluarga",
    tip_1: "🏦 <b>Bank tidak pernah meminta OTP/TAC</b> melalui SMS, WhatsApp atau e-mel. Sesiapa yang berbuat demikian ialah penipu.",
    tip_2: "📞 <b>Tamatkan panggilan dan hubungi semula</b> menggunakan talian panas rasmi di laman web syarikat — bukan nombor dalam mesej.",
    tip_3: "🔗 <b>Semak domain</b>: maybank2u.com.my adalah rasmi; maybank2u-secure.xyz tidak.",
    tip_4: "⏰ <b>Kedesakan adalah senjata.</b> \"Bertindak dalam 24 jam atau akaun anda disekat\" direka untuk menghalang anda berfikir.",
    tip_5: "🎁 <b>Anda tidak boleh menang undian yang tidak anda sertai.</b> Mesej hadiah, loteri dan pusaka adalah perangkap.",
    tip_6: "👮 <b>Tiada pegawai sebenar menangkap anda melalui telefon</b> atau meminta wang untuk mengelak \"kes polis\".",
    tip_7: "📦 <b>Pakej tidak memerlukan \"yuran kastam\"</b> dibayar ke akaun bank peribadi.",
    tip_8: "🚨 <b>Kehilangan wang?</b> Hubungi National Scam Response Centre <b>997</b> dengan segera.",

    res_title: "📊 Keputusan Analisis",
    res_sub: "Perangkap telah didedahkan. Setiap peraturan yang sepadan ditunjukkan bersama penjelasannya.",
    res_empty: "Tiada keputusan untuk dipaparkan. Sila analisis mesej terlebih dahulu.",
    res_go: "Ke halaman siasatan",
    res_msg_title: "📄 Mesej yang disiasat",
    res_link_warn: "🚫 Sebarang pautan di atas TIDAK dibuka dan tidak akan pernah dibuka oleh SCAMRADAR.",
    res_flags_title: "🔍 Sinar-X Mesej Penipuan",
    res_noflags: "✅ Tiada peraturan penipuan sepadan — tetapi kekal berwaspada. Penipu sentiasa berubah; peraturan tidak boleh menangkap semuanya.",
    res_heuristic: "ℹ️ Penemuan ini adalah petunjuk heuristik — indikator untuk disemak, bukan bukti penipuan. Baca setiap satu dan nilai sendiri.",
    res_next_title: "✅ Langkah seterusnya",
    res_shield_title: "Family Shield",
    res_shield_desc:
      "Cipta laporan selamat untuk memberi amaran kepada keluarga anda. Pautan kongsi mengandungi <b>skor risiko dan peraturan yang sepadan sahaja</b> — bukan teks mesej.",
    res_protect: "Lindungi Keluarga Saya",
    res_share: "Cipta pautan Family Shield",
    res_preview: "Lihat kad shield",
    res_warn_lang: "Bahasa amaran:",
    res_warn_copy: "Salin untuk WhatsApp",
    res_warn_wa: "Buka dalam WhatsApp",
    res_warn_note: "⚠️ Amaran ini adalah amaran heuristik berdasarkan tanda mencurigakan — ia tidak mengesahkan mesej tersebut sebagai penipuan.",
    res_again: "↩️ Analisis mesej lain",

    sh_title: "Laporan Family Shield",
    sh_sub:
      "Seseorang dalam keluarga anda telah menganalisis mesej mencurigakan dan berkongsi laporan selamat ini dengan anda. Ia menunjukkan skor risiko dan taktik penipuan yang ditemui — mesej peribadi itu sendiri TIDAK disertakan.",
    sh_from: "Dikongsi melalui SCAMRADAR Family Shield • dijana oleh ahli keluarga",
    sh_flags: "🚩 Taktik ditemui dalam mesej tersebut",
    sh_discuss: "💬 Bincang bersama-sama",
    sh_d1: "Kongsi halaman ini dengan datuk nenek dan anak-anak — satu amaran hari ini mencegah satu penipuan esok.",
    sh_d2: "Sepakati peraturan keluarga: <b>tiada OTP, tiada pindahan wang, tiada pemasangan aplikasi</b> — selamanya, siapa pun yang meminta.",
    sh_d3: "Simpan nombor kecemasan: National Scam Response Centre <b>997</b>, dan talian panas rasmi bank anda.",
    sh_cta: "🔍 Siasat mesej anda sendiri",
  },
};

function applyI18n(lang) {
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
}

function currentLang() {
  return localStorage.getItem("scamradar_lang") || "en";
}

function setLang(lang) {
  localStorage.setItem("scamradar_lang", lang);
  applyI18n(lang);
}

document.addEventListener("DOMContentLoaded", () => {
  applyI18n(currentLang());
  const sw = document.getElementById("langSwitch");
  if (sw) {
    sw.addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-btn");
      if (btn) setLang(btn.dataset.lang);
    });
  }
});
