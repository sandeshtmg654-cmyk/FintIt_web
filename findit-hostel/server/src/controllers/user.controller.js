const db = require("../config/db");

// GET /api/users  (warden only)
async function listUsers(req, res) {
  const { rows } = await db.query(
    "SELECT id, name, email, room_no, role, points, created_at FROM users ORDER BY created_at DESC"
  );
  res.json({ count: rows.length, users: rows });
}

module.exports = { listUsers };
