const jwt = require("jsonwebtoken");
const db = require("../config/db");

// Reads the token from the cookie or from "Authorization: Bearer <token>"
function getToken(req) {
  if (req.cookies && req.cookies.token) return req.cookies.token;
  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) return header.slice(7);
  return null;
}

// Blocks the request unless a valid token is present
async function protect(req, res, next) {
  const token = getToken(req);
  if (!token) {
    return res.status(401).json({ message: "Not logged in. Please log in first." });
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Session expired or invalid. Please log in again." });
  }

  const { rows } = await db.query(
    "SELECT id, name, email, room_no, phone, role, points, created_at FROM users WHERE id = $1",
    [payload.id]
  );
  if (rows.length === 0) {
    return res.status(401).json({ message: "Account no longer exists." });
  }

  req.user = rows[0];
  next();
}

// Allows only the listed roles, for example authorizeRoles("warden")
function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "You do not have permission to do this." });
    }
    next();
  };
}

module.exports = { protect, authorizeRoles };
