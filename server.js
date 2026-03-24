const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("🚀 BigSmartSMS is LIVE!");
});

app.listen(3000, () => {
  console.log("Server running");
});
