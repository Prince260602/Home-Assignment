const express = require("express");
const db = require("../db/database");
const { now } = require("../utils/time");
const { escapeHtml } = require("../utils/sanitize");
const path = require("path");

const router = express.Router();

router.get("/:id", (req, res) => {
  const currentTime = now(req);

  db.get(
    "SELECT * FROM pastes WHERE id = ?",
    [req.params.id],
    (err, paste) => {
      if (!paste) {
        return res.status(404).sendFile(
          path.join(__dirname, "../views/error.html")
        );
      }

      if (
        (paste.expires_at && currentTime >= paste.expires_at) ||
        (paste.max_views && paste.views >= paste.max_views)
      ) {
        return res.status(404).sendFile(
          path.join(__dirname, "../views/error.html")
        );
      }

      db.run(
        "UPDATE pastes SET views = views + 1 WHERE id = ?",
        [paste.id]
      );

      res.send(`
        <html>
          <body>
            <pre>${escapeHtml(paste.content)}</pre>
          </body>
        </html>
      `);
    }
  );
});

module.exports = router;
