const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("🔐 Cyber Lab Tools Running");
});

app.listen(3001, () => {
  console.log("Cyber Lab Tools running on port 3001");
});
