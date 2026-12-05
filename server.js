/**
 * SCAMRADAR server
 * ----------------
 * Very simple Express app:
 *   /            -> homepage
 *   /investigate -> message investigation page (text box + Analyse button)
 *   /results     -> analysis results page (rendered by the browser)
 *   /shield      -> Family Shield shared-result page (rendered by the browser)
 *   /api/analyse -> the transparent rule engine as JSON
 *
 * Privacy by design:
 *  - Messages are analysed in memory and never saved to any file or database.
 *  - Family Shield share links contain ONLY the risk score and rule IDs
 *    (never the original message text).
 *  - The app never opens links found inside a message.
 */

const express = require("express");
const path = require("path");
const { analyseMessage, rules } = require("./engine");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json({ limit: "100kb" })); // cap request size for safety
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "index.html"))
);
app.get("/investigate", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "investigate.html"))
);
app.get("/results", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "results.html"))
);
app.get("/shield", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "shield.html"))
);

// JSON API — the transparent rule engine
app.post("/api/analyse", (req, res) => {
  const text = String((req.body && req.body.message) || "").slice(0, 5000);
  res.json({ ok: true, result: analyseMessage(text) });
});

// Rulebook endpoint — full transparency: list every rule we check
app.get("/api/rules", (req, res) => {
  res.json({
    ok: true,
    rules: rules.map((r) => ({
      id: r.id,
      category: r.category,
      weight: r.weight,
      message: r.messages,
    })),
  });
});

app.listen(PORT, () => {
  console.log("SCAMRADAR running at http://localhost:" + PORT);
  console.log("Don't just detect the scam. Expose the trap.");
});
