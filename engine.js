/**
 * SCAMRADAR Investigation Engine v2
 * ---------------------------------
 * Transparent, rule-based analysis. No AI, no fake intelligence.
 *
 * IMPORTANT (shown to users in the UI):
 *   The risk category (Low / Medium / High) is a HEURISTIC — a rule-of-thumb
 *   signal based on text patterns. It is NOT a probability and NOT a
 *   confirmation of fraud. A clean result does not prove a message is safe,
 *   and a flag does not prove a message is a scam.
 *
 * Safeguard against over-flagging:
 *   - A single low/medium-weight keyword match can never produce "High" risk
 *     (singleMatchCap). One word alone is a hint, not proof.
 *   - Each finding stores the EXACT phrase(s) found so the user can judge.
 *
 * Every rule has:
 *   id, category, weight
 *   why    : {en, ms}  — why this pattern can be concerning
 *   advice : {en, ms}  — recommended safe next step
 *   patterns: array of global regexes (EN + BM phrasing)
 */

const rules = [
  {
    id: "R1",
    category: "urgency",
    weight: 18,
    why: {
      en: "Time pressure ('within 24 hours', 'segera', 'account will be blocked') is a classic manipulation tactic: it rushes you into acting before you can think or verify. Real banks and agencies give you time and never force decisions in minutes.",
      ms: "Tekanan masa ('dalam 24 jam', 'segera', 'akaun akan disekat') ialah taktik manipulasi klasik: ia mendesak anda bertindak sebelum sempat berfikir atau menyemak. Bank dan agensi sebenar memberi masa dan tidak memaksa keputusan dalam beberapa minit.",
    },
    advice: {
      en: "Slow down. Close the message, wait, and verify directly using the official app or the hotline on the company's official website.",
      ms: "Bertenang. Tutup mesej itu, ambil masa, dan sahkan terus melalui aplikasi rasmi atau talian panas di laman web rasmi syarikat.",
    },
    patterns: [
      /within\s*\d*\s*(hours?|minutes?|mins?)/gi,
      /\d+\s*(jam|minit)\s*(sahaja)?\s*(sebelum|lagi)?/gi,
      /segera/gi,
      /immediately/gi,
      /(account|akaun)\s*(will|akan)\s*(be\s*)?(blocked|bloked|frozen|sekat|beku|disekat|dibekukan|suspend(ed)?)\b/gi,
      /(before|sebelum)\s*(it'?s?\s*)?too\s*late/gi,
      /(avoid|elak(?:kan)?)\s*(suspension|penyekatan|pengecualian)/gi,
      /final\s*(warning|notice|reminder)/gi,
      /amaran\s*(akhir|terakhir)/gi,
      /(expires?|tamat\s*tempoh)\s*(today|hari\s*ini|in\s*\d+\s*(h|hours?|jam))?/gi,
    ],
  },
  {
    id: "R2",
    category: "links",
    weight: 15,
    why: {
      en: "The message contains a web link. Links in unexpected messages often lead to fake login pages that steal your credentials. Scammers use look-alike domains (e.g. maybank2u-secure.top) instead of the official one.",
      ms: "Mesej mengandungi pautan web. Pautan dalam mesej yang tidak dijangka sering membawa ke halaman log masuk palsu yang mencuri maklumat anda. Penipu guna domain tiruan (cth. maybank2u-secure.top) dan bukan domain rasmi.",
    },
    advice: {
      en: "Do NOT tap the link. If you need the service, type the official website address yourself or use the official app. SCAMRADAR never opens links.",
      ms: "JANGAN tekan pautan itu. Jika anda perlukan perkhidmatan tersebut, taip sendiri alamat laman web rasmi atau guna aplikasi rasmi. SCAMRADAR tidak pernah membuka pautan.",
    },
    patterns: [
      /https?:\/\/[^\s"<>]+/gi,
      /www\.[^\s"<>]+/gi,
      /\b[a-z0-9-]+\.(com|net|xyz|top|info|my|click|link|online|site)\/[^\s]*/gi,
    ],
  },
  {
    id: "R3",
    category: "links",
    weight: 15,
    why: {
      en: "The link uses a shortener (bit.ly, tinyurl, t.me, wa.me, cutt.ly...). Short links hide the real destination, which is a common way to disguise phishing pages behind an innocent-looking address.",
      ms: "Pautan menggunakan pemendek pautan (bit.ly, tinyurl, t.me, wa.me, cutt.ly...). Pautan pendek menyembunyikan destinasinya — cara biasa untuk menyembunyikan halaman phishing di sebalik alamat yang kelihatan tidak berbahaya.",
    },
    advice: {
      en: "Never open shortened links from unknown senders. Ask the sender to prove who they are through an official channel first.",
      ms: "Jangan buka pautan pendek daripada penghantar yang tidak dikenali. Minta penghantar membuktikan identitinya melalui saluran rasmi terlebih dahulu.",
    },
    patterns: [
      /\b(bit\.ly|tinyurl|t\.me|cutt\.ly|wa\.me|s\.id|rebrand\.ly|is\.gd|goo\.gl|rb\.gy|tr\.ee|shorturl|bit\.do|ow\.ly)\/[^\s]*/gi,
    ],
  },
  {
    id: "R4",
    category: "money",
    weight: 20,
    why: {
      en: "The message asks for money — a payment, deposit, 'tax', 'customs fee' or transfer. Requests to pay to 'release' a parcel, prize or service are a hallmark of advance-fee fraud, and no legitimate body collects fees to a personal account.",
      ms: "Mesej meminta wang — bayaran, deposit, 'cukai', 'yuran kastam' atau pindahan. Permintaan bayar untuk 'melepaskan' pakej, hadiah atau perkhidmatan adalah ciri penipuan yuran pendahuluan, dan tiada badan sah mengutip yuran ke akaun peribadi.",
    },
    advice: {
      en: "Never transfer money based on a message alone. Contact the company through its official hotline to confirm any real fee or bill.",
      ms: "Jangan pindahkan wang berdasarkan mesej sahaja. Hubungi syarikat melalui talian panas rasmi untuk mengesahkan sebarang yuran atau bil sebenar.",
    },
    patterns: [
      /\brm\s?\d[\d,\.]*/gi,
      /\b(pay|payment|transfer|deposit)\s+(now|to|via|through|immediately|kepada|ke)\b/gi,
      /(sila\s*)?bayar(an)?\s*(sekarang|terus|segera|via|melalui|yuran|cukai|deposit|kastam)/gi,
      /(minta|meminta|ask|request|demand|desak)\s*(anda|you|saya|me)?\s*(untuk|to)?\s*(bayar|pay|transfer|pindah|deposit)/gi,
      /(processing|handling|customs|gst|delivery|release|unlock)\s*(fee|charge|cost)/gi,
      /(yuran|cukai|kos)\s*(penghantaran|pemprosesan|kastam|tender|pelepasan)?/gi,
      /fee\s*(kastam|pemprosesan|pembebasan)/gi,
      /(gift\s*card|kad\s*hadiah|top\s*up)\b/gi,
    ],
  },
  {
    id: "R5",
    category: "credentials",
    weight: 22,
    why: {
      en: "The message tries to collect personal or banking data — OTP/TAC codes, passwords, IC number, card details. No legitimate bank, agency or company ever asks for these by SMS, WhatsApp or email; an OTP is the key to your account.",
      ms: "Mesej cuba mengumpul data peribadi atau perbankan — kod OTP/TAC, kata laluan, nombor IC, butiran kad. Tiada bank, agensi atau syarikat sah meminta maklumat ini melalui SMS, WhatsApp atau e-mel; OTP ialah kunci kepada akaun anda.",
    },
    advice: {
      en: "Never share OTP/TAC, passwords or IC details with anyone. If you already did, call your bank's hotline immediately and then NSRC 997.",
      ms: "Jangan kongsi OTP/TAC, kata laluan atau butiran IC dengan sesiapa. Jika anda telah melakukannya, hubungi talian panas bank anda dengan segera dan kemudian NSRC 997.",
    },
    patterns: [
      /\b(otp|tac|pin)\b/gi,
      /(one[-\s]?time|kali\s*ke[-\s]?\d+|sekali)\s*(password|code|kod|pin)?/gi,
      /\b(password|passcode|kata\s*laluan)\b/gi,
      /\b(ic\s*(no|number|nombor)?|no\.?\s*ic|nombor\s*ic|mykad)\b/gi,
      /\b(cvv|cvc|card\s*(number|no)|nombor\s*kad)\b/gi,
      /(verify|confirm|sahkan|log\s*in|login|log\s*masuk)\s*(your|anda|akaun|account)?\s*(account|bank|identity|credential|detail|maklumat|butiran|akaun)/gi,
      /(enter|masukkan|isi)\s*(your|anda)?\s*(otp|tac|password|ic|kad|card|credential)/gi,
    ],
  },
  {
    id: "R6",
    category: "prize",
    weight: 16,
    why: {
      en: "The message announces a prize, lottery win, lucky draw, inheritance or 'free' money. If you never entered a contest, you cannot win one — 'winnings' that require a fee or your bank details first are a well-known fraud format.",
      ms: "Mesej mengumumkan hadiah, kemenangan loteri, undian bertuah, pusaka atau wang 'percuma'. Jika anda tidak menyertai sebarang undian, anda tidak boleh menang — 'hadiah' yang memerlukan yuran atau butiran bank anda terlebih dahulu ialah format penipuan yang terkenal.",
    },
    advice: {
      en: "Ignore and delete. Never pay a 'tax' or 'fee' to receive a prize, and never give bank details to claim one.",
      ms: "Abaikan dan padam. Jangan bayar 'cukai' atau 'yuran' untuk menerima hadiah, dan jangan beri butiran bank untuk menuntutnya.",
    },
    patterns: [
      /\b(prize|hadiah|lottery|loteri|lucky\s*draw|undian\s*(bertuah|ahir)?)\b/gi,
      /\b(winner|pemenang|you\s*(have\s*)?won|anda\s*(telah\s*)?menang|menang\s*(saudara|puan|encik))\b/gi,
      /\b(inherit(a|e)nce|pusaka|wasiat)\b/gi,
      /(free|percuma)\s*(money|cash|wang|duit|iphone|gift)/gi,
      /\b(cash\s*(reward|prize|bonus)|reward\s*point|ganjaran|bonus\s*tunai)\b/gi,
      /congratulations/gi,
      /tahniah/gi,
      /\btender\b/gi,
    ],
  },
  {
    id: "R7",
    category: "authority",
    weight: 14,
    why: {
      en: "The message borrows the name of a bank, government agency or well-known company. Impersonation is the #1 scam tactic in Malaysia — the real organisation is not necessarily the sender. Always assume the 'name' is stolen until you verify through an official channel.",
      ms: "Mesej menggunakan nama bank, agensi kerajaan atau syarikat terkenal. Penyamaran ialah taktik penipuan nombor 1 di Malaysia — organisasi sebenar tidak semestinya penghantar mesej. Anggap 'nama' itu dicuri sehingga anda mengesahkan melalui saluran rasmi.",
    },
    advice: {
      en: "Do not reply or call any number in the message. Open the official app or the official website yourself and use the contact details published there.",
      ms: "Jangan balas atau hubungi sebarang nombor dalam mesej. Buka aplikasi rasmi atau laman web rasmi sendiri dan gunakan maklumat hubungan yang diterbitkan di sana.",
    },
    patterns: [
      /\b(lhdn|jpj|pdrm|polis|police|bank\s*negara|kwsp|epf|perkeso|sosco|jpn|imigresen|immigration)\b/gi,
      /\b(maybank|mbb|cimb|public\s*bank|rhb|bsn|ambank|bank\s*islam|hong\s*leong|ocbc|hsbc|standard\s*chartered|affin|agro ?bank)\b/gi,
      /\b(touch\s*'?n\s*go|tng\s*(e)?wallet|boost|grabpay|shopee ?pay|vox\s*cash)\b/gi,
      /\b(pos ?laju|pos\s*malaysia|dhl|fedex|gdex|j&t|city[-\s]?link|ninjavan)\b/gi,
      /\b(maxis|celcom ?digi|digi|u ?mobile|unifi|time\s*dotcom|tm)\b/gi,
      /\b(gov\.my|\.gov\b)/gi,
    ],
  },
  {
    id: "R8",
    category: "threats",
    weight: 14,
    why: {
      en: "The message threatens legal action, a court case, an arrest warrant, a police report or blacklisting. No real agency operates by threatening you over text — this fear tactic exists to make you panic and comply without checking.",
      ms: "Mesej mengugut dengan tindakan undang-undang, kes mahkamah, waran tangkap, laporan polis atau senarai hitam. Tiada agensi sebenar beroperasi dengan mengugut anda melalui teks — taktik ketakutan ini wujud untuk membuat anda panik dan patuh tanpa menyemak.",
    },
    advice: {
      en: "Do not panic and do not pay. Real legal notices come by registered mail, not SMS. Call the agency's official hotline to check.",
      ms: "Jangan panik dan jangan bayar. Notis undang-undang sebenar datang melalui pos berdaftar, bukan SMS. Hubungi talian panas rasmi agensi untuk menyemak.",
    },
    patterns: [
      /(police\s*report|lapor(an)?\s*polis)/gi,
      /\b(court|mahkamah|lawsuit|legal\s*action|tindakan\s*undang[-\s]?undang|saman)\b/gi,
      /\b(warrant|waran)\s*(of\s*arrest|tangkap)?/gi,
      /\b(black ?list(ed|ed)?|senarai\s*hitam)\b/gi,
      /\b(arrest(ed|ing)?|tangkap|ditangkap)\b/gi,
      /\b(jail|penjara)\b/gi,
      /(action|tindakan)\s*(will\s*be|akan)\s*(taken|diambil)/gi,
    ],
  },
  {
    id: "R9",
    category: "generic",
    weight: 8,
    why: {
      en: "The message greets you as 'Dear customer / Pelanggan yang dihormati' instead of using your name or account ID. Organisations that genuinely hold your account normally address you personally; a generic greeting can indicate a mass-sent phishing message.",
      ms: "Mesej memanggil anda 'Pelanggan yang dihormati / Dear customer' tanpa nama atau ID akaun anda. Organisasi yang benar-benar memegang akaun anda biasanya memanggil anda dengan nama; sapaan generik boleh menandakan mesej phishing dihantar secara pukal.",
    },
    advice: {
      en: "Treat the message as unaddressed bulk mail: low trust. Verify any claim independently before believing it.",
      ms: "Anggap mesej ini sebagai mel pukal tanpa alamat: kepercayaan rendah. Sahkan sebarang dakwaan secara berasingan sebelum mempercayainya.",
    },
    patterns: [
      /dear\s*(customer|user|client|sir|madam|account\s*holder)/gi,
      /pelanggan\s*yang\s*dihormati/gi,
      /pengguna\s*yang\s*dihormati/gi,
      /pelanggan\s*yang\s*dikasi ?mi/gi,
      /diar\s*pelanggan/gi,
    ],
  },
  {
    id: "R10",
    category: "shouting",
    weight: 8,
    why: {
      en: "Heavy ALL-CAPS text, spaced-out letters or odd formatting is a psychological trick to make the message feel official and urgent. Professional organisations proofread their messages and use normal typography.",
      ms: "Teks HURUF BESAR yang banyak, huruf berjarak atau format pelik ialah helah psikologi untuk membuat mesej kelihatan rasmi dan mendesak. Organisasi profesional menyemak mesej mereka dan menggunakan tipografi biasa.",
    },
    advice: {
      en: "Formatting is not authority. Judge the content, not the styling.",
      ms: "Format bukan bukti kuasa. Nilai kandungan mesej, bukan gaya penulisannya.",
    },
    patterns: [
      // handled specially below (needs the whole text, not per-phrase)
    ],
    special: "shouting",
  },
  {
    id: "R11",
    category: "contact",
    weight: 10,
    why: {
      en: "The message pushes you to a personal phone number, WhatsApp or a non-official channel to 'resolve' the issue. Scammers prefer private channels because they are untraceable and unaccountable.",
      ms: "Mesej mendesak anda ke nombor peribadi, WhatsApp atau saluran tidak rasmi untuk 'menyelesaikan' masalah. Penipu lebih suka saluran peribadi kerana ia tidak dapat dikesan dan tiada pertanggungjawaban.",
    },
    advice: {
      en: "Only contact the company through numbers and addresses published on its official website or printed on official documents.",
      ms: "Hubungi syarikat hanya melalui nombor dan alamat yang diterbitkan di laman web rasmi atau dicetak pada dokumen rasmi.",
    },
    patterns: [
      /(whats ?app|wasap|whatsap)\s*(no|number|nombor|saya|me)?\s*[:\-]?\s*(\+?\d[\d\s\-]{7,})?/gi,
      /(call|hubungi|contact|sms|text)\s*(this|me|us|saya|kami|no|number|nombor)?\s*[:\-]?\s*(\+?\d[\d\s\-]{7,})/gi,
      /(officer|agens?i|ej ?en|agent|staff)\s*(at|di|no|nombor)\s*[:\-]?\s*(\+?\d[\d\s\-]{7,})/gi,
      /\b(\+?6?01\d[-\s]?\d{3,4}[-\s]?\d{4})\b/gi,
    ],
  },
  {
    id: "R12",
    category: "device",
    weight: 15,
    why: {
      en: "The message mentions installing an app, APK file or giving remote access (TeamViewer, AnyDesk, screen sharing). This is how scammers take full control of your phone and banking apps within minutes.",
      ms: "Mesej menyebut memasang aplikasi, fail APK atau memberi akses jauh (TeamViewer, AnyDesk, perkongsian skrin). Inilah cara penipu mengambil alih telefon dan aplikasi perbankan anda dalam beberapa minit.",
    },
    advice: {
      en: "Never install apps or share your screen because a message told you to. Uninstall anything you already installed and run a security scan.",
      ms: "Jangan pasang aplikasi atau kongsi skrin kerana mesej menyuruh. Buat uninstall apa yang telah dipasang dan jalankan imbasan keselamatan.",
    },
    patterns: [
      /\bapk\b/gi,
      /(install|pasang|download|muat\s*turun)\s*(this|the|an)?\s*(app|application|apk|aplikasi)/gi,
      /\b(teamviewer|anydesk|ultraviewer|radeon ?relive|remote\s*(access|support|desktop)|akses\s*jauh)\b/gi,
      /(screen\s*share|sharing|kongsi\s*skrin|perkongsian\s*skrin|mira)/gi,
    ],
  },
];

/**
 * Collect the actual matched phrases for a rule (max 3, deduplicated,
 * trimmed, max 60 chars each) so the UI can highlight them.
 */
function collectMatches(text, patterns) {
  const found = [];
  for (const re of patterns) {
    let m;
    const rx = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    while ((m = rx.exec(text)) !== null) {
      let phrase = m[0].trim().replace(/\s+/g, " ");
      if (phrase.length > 60) phrase = phrase.slice(0, 57) + "...";
      if (phrase.length >= 3 && !found.some((f) => f.toLowerCase() === phrase.toLowerCase())) {
        found.push(phrase);
      }
      if (found.length >= 3) return found;
      if (m.index === rx.lastIndex) rx.lastIndex++; // avoid infinite loops on zero-width matches
    }
  }
  return found;
}

/** Rule R10 (shouting) needs whole-text statistics. */
function shoutingEvidence(text) {
  const words = text.split(/\s+/).filter((w) => w.replace(/[^A-Za-z]/g, "").length > 4);
  const capsWords = words.filter((w) => w === w.toUpperCase()).slice(0, 3);
  const spaced = /\b[A-Z]\s+[A-Z]\s+[A-Z]\s+[A-Z]\b/.exec(text);
  if (capsWords.length >= 3) return capsWords;
  if (spaced) return [spaced[0].slice(0, 40)];
  return null;
}

/**
 * Analyse a message. Returns a structured result.
 * Risk levels: low | medium | high  (heuristic categories, NOT probabilities)
 */
function analyseMessage(text) {
  const s = (text || "").trim();
  const findings = [];
  let rawScore = 0;

  if (s.length > 0) {
    for (const rule of rules) {
      let evidence = null;
      if (rule.special === "shouting") {
        evidence = shoutingEvidence(s);
      } else {
        const m = collectMatches(s, rule.patterns);
        evidence = m.length ? m : null;
      }
      if (evidence) {
        findings.push({
          id: rule.id,
          category: rule.category,
          weight: rule.weight,
          phrases: evidence,
          why: rule.why,
          advice: rule.advice,
        });
        rawScore += rule.weight;
      }
    }
  }

  // ---- Scoring -----------------------------------------------------------
  // Cap so the score is meaningful but never exceeds 100.
  let score = Math.min(100, rawScore);

  // Safeguard: a SINGLE rule match — especially a light one — is a hint,
  // not proof. Cap the score so one keyword can never reach "High".
  const matched = findings.length;
  if (matched === 1) {
    const w = findings[0].weight;
    const singleCap = w >= 20 ? 45 : w >= 14 ? 35 : 25; // credentials/money vs links vs style hints
    score = Math.min(score, singleCap);
  }

  // ---- Category (heuristic!) --------------------------------------------
  let level;
  if (matched === 0) {
    level = "low";
  } else if (score >= 60 || (matched >= 3 && score >= 50)) {
    level = "high";
  } else if (score >= 30) {
    level = "medium";
  } else {
    level = "low";
  }
  // Multiple independent signals reinforce each other.
  if (matched >= 4 && score < 60) level = level === "low" ? "medium" : level;

  const disclaimer = {
    en: "This category is a HEURISTIC — a rule-of-thumb signal, not a probability and not a confirmation of fraud. 'Low' does not guarantee safety and 'High' does not prove a scam. You make the final judgement, ideally together with your family.",
    ms: "Kategori ini adalah HEURISTIK — petunjuk berdasarkan peraturan, bukan kebarangkalian dan bukan pengesahan penipuan. 'Rendah' tidak menjamin keselamatan dan 'Tinggi' tidak membuktikan penipuan. Andailah keputusan akhir, sebaik-baiknya bersama keluarga anda.",
  };

  const verdicts = {
    low: {
      en: "LOW RISK — none of the 12 known scam patterns were found in this text. This often means an ordinary conversation, but it is NOT a safety guarantee: this engine only recognises known patterns and can miss new tricks, context, or subtle manipulation. Never treat a low score as permission to share OTPs, money, or personal data.",
      ms: "RISIKO RENDAH — tiada satu pun daripada 12 corak penipuan yang dikenali ditemui dalam teks ini. Ini selalunya bermaksud perbualan biasa, tetapi ia BUKAN jaminan keselamatan: enjin ini hanya mengenali corak yang diketahui dan boleh terlepas tipu helah baharu, konteks, atau manipulasi halus. Jangan jadikan skor rendah sebagai kebenaran untuk berkongsi OTP, wang, atau maklumat peribadi.",
    },
    medium: {
      en: "MEDIUM RISK — some suspicious signs exist, but they can also appear in legitimate messages. Verify each finding below before taking any action.",
      ms: "RISIKO SEDERHANA — terdapat beberapa tanda mencurigakan, tetapi ia juga muncul dalam mesej yang sah. Sahkan setiap penemuan di bawah sebelum bertindak.",
    },
    high: {
      en: "HIGH RISK — multiple scam hallmarks detected. Do NOT reply, tap links, call numbers in the message, or transfer anything. Verify through official channels only.",
      ms: "RISIKO TINGGI — banyak ciri penipuan dikesan. JANGAN balas, tekan pautan, hubungi nombor dalam mesej, atau pindahkan wang. Sahkan melalui saluran rasmi sahaja.",
    },
  };

  const nextSteps = {
    low: {
      en: [
        "No action needed — but remember no legitimate body ever asks for OTP or passwords by message.",
        "If anything feels off, verify with the official app or hotline before replying.",
      ],
      ms: [
        "Tiada tindakan diperlukan — tetapi ingat, tiada badan sah meminta OTP atau kata laluan melalui mesej.",
        "Jika ada yang terasa tidak kena, sahkan melalui aplikasi rasmi atau talian panas sebelum membalas.",
      ],
    },
    medium: {
      en: [
        "Read each finding below and check the highlighted phrases yourself.",
        "Verify the sender through the official app or the hotline on the official website — never the number in the message.",
        "Share the Family Shield report with your family for a second opinion.",
      ],
      ms: [
        "Baca setiap penemuan di bawah dan semak sendiri frasa yang ditanda.",
        "Sahkan penghantar melalui aplikasi rasmi atau talian panas di laman web rasmi — bukan nombor dalam mesej.",
        "Kongsi laporan Family Shield dengan keluarga anda untuk pendapat kedua.",
      ],
    },
    high: {
      en: [
        "Do NOT reply, click links, or call any number inside the message.",
        "Verify directly using the official app or the hotline published on the official website.",
        "If you already gave information or money: call your bank immediately, then NSRC 997.",
        "Warn your family with a Family Shield report below.",
      ],
      ms: [
        "JANGAN balas, klik pautan, atau hubungi sebarang nombor dalam mesej.",
        "Sahkan terus melalui aplikasi rasmi atau talian panas yang diterbitkan di laman web rasmi.",
        "Jika anda telah memberi maklumat atau wang: hubungi bank anda dengan segera, kemudian NSRC 997.",
        "Beri amaran kepada keluarga anda dengan laporan Family Shield di bawah.",
      ],
    },
  };

  // Explain the score: what it is, how it was built. The phrase weights are
  // shown to the user so the number is never a black box.
  const scoreExplainer = {
    en: {
      what: "This score is a RULE-BASED SIGNAL SCORE, not a probability of fraud. Each matched rule adds a fixed number of points (shown per rule below) and the total is capped at 100. A single match is capped lower — one keyword alone is a hint, not proof. The score measures how many scam-tactic signals are present, not how likely fraud is.",
      contributes:
        findings.length === 0
          ? "No rules matched, so no points were added. The score of 0 means 'no known signals found', not 'verified safe'."
          : "The score is the sum of these rule contributions: " +
            findings.map((f) => f.id + " (" + f.category + ", +" + f.weight + ")").join(", ") +
            (rawScore > 100 ? ", then capped at 100." : "."),
    },
    ms: {
      what: "Skor ini adalah SKOR ISYARAT BERASASKAN PERATURAN, bukan kebarangkalian penipuan. Setiap peraturan yang sepadan menambah mata tetap (ditunjukkan bagi setiap peraturan di bawah) dan jumlahnya dibatasi pada 100. Satu padanan sahaja dibatasi lebih rendah — satu kata kunci sahaja adalah petunjuk, bukan bukti. Skor mengukur berapa banyak isyarat taktik penipuan wujud, bukan betapa berkemungkinan penipuan berlaku.",
      contributes:
        findings.length === 0
          ? "Tiada peraturan sepadan, jadi tiada mata ditambah. Skor 0 bermaksud 'tiada isyarat dikenali ditemui', bukan 'disahkan selamat'."
          : "Skor ini ialah jumlah sumbangan peraturan berikut: " +
            findings.map((f) => f.id + " (" + f.category + ", +" + f.weight + ")").join(", ") +
            (rawScore > 100 ? ", kemudian dibatasi pada 100." : "."),
    },
  };

  return {
    score,
    level,
    verdict: verdicts[level],
    scoreExplainer,
    disclaimer,
    nextSteps: nextSteps[level],
    findings,
    checkedRules: rules.length,
    matchedRules: matched,
    engine: "SCAMRADAR Investigation Engine v2.1 (transparent rule-based heuristic — not AI, not a probability)",
  };
}

module.exports = { analyseMessage, rules };
