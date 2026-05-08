import express from "express";

const app = express();

const mode = "breach"; 

app.get("/react-mock.js", (req, res) => {
  if (mode === "breach") {
    res.send(`
      alert("CRITICAL: CDN Compromised! Stealing data...");
    `);
  } else {
    res.send(`
      console.log("React v1.0.0 loaded from CDN");
    `);
  }
});

app.listen(7000, () => {
  console.log("CDN running on 6000");
});