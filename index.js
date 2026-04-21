const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("SmartTag App is running");
});

app.get("/auth", (req, res) => {
  res.send("Auth working");
});

app.get("/auth/callback", (req, res) => {
  res.send("Callback working");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running");
});
