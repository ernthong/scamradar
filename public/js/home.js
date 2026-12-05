/* SCAMRADAR homepage: fetch live rule count from the engine for the stats row */

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch("/api/rules");
    const data = await res.json();
    if (data.ok && Array.isArray(data.rules)) {
      document.getElementById("statRules").textContent = data.rules.length;
    }
  } catch (e) {
    /* keep the static fallback value */
  }
});
