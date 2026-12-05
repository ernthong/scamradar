/* SCAMRADAR investigation page: example messages, char count, analyse button */

const EXAMPLES = [
  "MAYBANK ALERT: Your account has been suspended due to suspicious activity. Verify your credentials within 24 HOURS or your account will be permanently blocked. Click here now: http://maybank2u-secure.top/verify — Enter your IC, password and TAC code immediately.",
  "POS LAJU: Your parcel is held at customs. Please pay RM8.90 processing fee via this link to release your package: https://bit.ly/poslaju-fee. Failure to pay today means your parcel will be destroyed. Contact officer at 012-3456789.",
  "CONGRATULATIONS! You have WON the MAYBANG TENDER LOTTERY draw. Cash prize RM250,000! You did not enter but you won anyway! To claim your prize money, transfer RM350 tax fee immediately to our agent WhatsApp 60123456789. Do not tell anyone. Act within 2 HOURS.",
];

const box = document.getElementById("messageBox");
const count = document.getElementById("charCount");
const btn = document.getElementById("analyseBtn");

box.addEventListener("input", () => {
  count.textContent = box.value.length + " / 5000";
});

// Example chips
document.querySelectorAll(".chip[data-example]").forEach((chip) => {
  chip.addEventListener("click", () => {
    box.value = EXAMPLES[Number(chip.dataset.example)];
    box.dispatchEvent(new Event("input"));
    box.focus();
  });
});

async function analyse() {
  const text = box.value.trim();
  if (!text) {
    box.focus();
    box.placeholder =
      currentLang() === "ms"
        ? "Sila tampal mesej mencurigakan dahulu..."
        : "Please paste a suspicious message first...";
    return;
  }
  btn.disabled = true;
  const original = btn.innerHTML;
  btn.innerHTML =
    currentLang() === "ms" ? "⏳ Menganalisis..." : "⏳ Analysing...";
  try {
    const res = await fetch("/api/analyse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error("analysis failed");
    // Keep result in the browser only (sessionStorage) — the server never saves it.
    sessionStorage.setItem(
      "scamradar_result",
      JSON.stringify({ text: text, result: data.result })
    );
    window.location.href = "/results";
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = original;
    alert(
      currentLang() === "ms"
        ? "Analisis gagal. Sila cuba lagi."
        : "Analysis failed. Please try again."
    );
  }
}

btn.addEventListener("click", analyse);
box.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") analyse();
});
