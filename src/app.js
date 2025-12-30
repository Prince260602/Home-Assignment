const express = require("express");
const path = require("path");

const healthRoute = require("./routes/health");
const pasteRoutes = require("./routes/pastes");
const viewRoutes = require("./routes/view");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/healthz", healthRoute);
app.use("/api/pastes", pasteRoutes);
app.use("/p", viewRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views/create.html"));
});

module.exports = app;
