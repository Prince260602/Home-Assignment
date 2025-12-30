const express = require("express");
const db = require("../db/database");

const router = express.Router();

router.get("/", (req, res) => {
  db.get("SELECT 1", [], err => {
    if (err) {
      return res.status(500).json({ ok: false });
    }
    res.json({ ok: true });
  });
});

module.exports = router;
