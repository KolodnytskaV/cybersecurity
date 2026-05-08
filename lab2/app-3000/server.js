const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

const config = JSON.parse(fs.readFileSync("./config.json", "utf-8"));
const version = fs.readFileSync("./version.txt", "utf-8");

if (config.mode === "mode1") {
  app.use(cors());
}

console.log(`[System] Starting ${config.appName} v${version}...`);

app.use(express.static("public"));

// 📧 emails data
const emails = [
  {
    id: 1,
    sender: "admin@mail.com",
    subject: "Welcome",
    body: "Welcome to SecureMail Pro!"
  },
  {
    id: 2,
    sender: "support@mail.com",
    subject: "Help",
    body: "We are here to help you 24/7."
  }
];

app.get("/emails", (req, res) => {
  res.json(emails);
});

app.use((req, res, next) => {
  if (config.mode === "csp-balanced") {
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; img-src *; style-src *; script-src 'self' http://localhost:4000 http://localhost:7000"
    );
  }
  next();
});

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});