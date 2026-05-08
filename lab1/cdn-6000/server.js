const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

// читаємо config
const config = JSON.parse(fs.readFileSync("./config.json"));
const version = fs.readFileSync("./version.txt", "utf-8");

if (config.mode === "mode1") {
  app.use(cors());
}

console.log(`[System] Starting ${config.appName} v${version}...`);

app.use(express.static("public"));

// emails API
const emails = [
  {
    sender: "admin@mail.com",
    subject: "Welcome!",
    body: "Welcome to SecureMail Pro!"
  },
  {
    sender: "support@mail.com",
    subject: "Help",
    body: "Contact us anytime."
  }
];

app.get("/emails", (req, res) => {
  res.json(emails);
});

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});