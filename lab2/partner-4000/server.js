import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/support", (req, res) => {
  res.json({ message: "No new messages" });
});

app.listen(4000, () => {
  console.log("Support running on 4000");
});