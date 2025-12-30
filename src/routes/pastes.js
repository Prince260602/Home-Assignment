const express = require("express");
const { v4: uuidv4 } = require("uuid");
const db = require("../db/database");
const { now } = require("../utils/time");

const router = express.Router();


router.post("/", (req, res) => {
  const { content, ttl_seconds, max_views } = req.body;

  if (!content || typeof content !== "string") {
    return res.status(400).json({ error: "Invalid content" });
  }

  if (ttl_seconds && ttl_seconds < 1) {
    return res.status(400).json({ error: "Invalid ttl_seconds" });
  }

  if (max_views && max_views < 1) {
    return res.status(400).json({ error: "Invalid max_views" });
  }

  const id = uuidv4();
  const createdAt = now(req);
  const expiresAt = ttl_seconds
    ? createdAt + ttl_seconds * 1000
    : null;

  db.run(
    `
    INSERT INTO pastes (id, content, created_at, expires_at, max_views)
    VALUES (?, ?, ?, ?, ?)
    `,
    [id, content, createdAt, expiresAt, max_views || null],
    () => {
      res.status(201).json({
        id,
        url: `${req.protocol}://${req.get("host")}/p/${id}`
      });
    }
  );
});

router.get("/:id", (req, res) => {
  const currentTime = now(req);

  db.get(
    "SELECT * FROM pastes WHERE id = ?",
    [req.params.id],
    (err, paste) => {
      if (!paste) return res.status(404).json({ error: "Not found" });

      if (paste.expires_at && currentTime >= paste.expires_at) {
        return res.status(404).json({ error: "Expired" });
      }

      if (paste.max_views && paste.views >= paste.max_views) {
        return res.status(404).json({ error: "View limit exceeded" });
      }

      db.run(
        "UPDATE pastes SET views = views + 1 WHERE id = ?",
        [paste.id]
      );

      res.json({
        content: paste.content,
        remaining_views: paste.max_views
          ? paste.max_views - (paste.views + 1)
          : null,
        expires_at: paste.expires_at
          ? new Date(paste.expires_at).toISOString()
          : null
      });
    }
  );
});

module.exports = router;
