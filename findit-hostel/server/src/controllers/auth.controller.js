const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\- ]{7,15}$/;

function signToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

function setTokenCookie(res, token) {
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function publicUser(u) {
  return { id: u.id, name: u.name, email: u.email, room_no: u.room_no, phone: u.phone, role: u.role, points: u.points };
}

// POST /api/auth/register
async function register(req, res) {
  const { name, email, password, room_no, phone } = req.body || {};

  if (!name || name.trim().length < 2 || name.trim().length > 60) {
    return res.status(400).json({ message: "Name must be 2 to 60 characters." });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }
  if (!password || password.length < 8) {
    return res.status(400).json({ message: "Password must be at least 8 characters." });
  }
  if (phone && !PHONE_RE.test(phone)) {
    return res.status(400).json({ message: "Phone number format is not valid." });
  }

  const cleanEmail = email.trim().toLowerCase();
  const exists = await db.query("SELECT id FROM users WHERE email = $1", [cleanEmail]);
  if (exists.rows.length > 0) {
    return res.status(409).json({ message: "This email is already registered." });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // Anyone who registers is a hosteller. Wardens are created by the seed script only.
  const { rows } = await db.query(
    `INSERT INTO users (name, email, password_hash, room_no, phone)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, email, room_no, phone, role, points`,
    [name.trim(), cleanEmail, passwordHash, room_no || null, phone || null]
  );

  const user = rows[0];
  const token = signToken(user);
  setTokenCookie(res, token);
  res.status(201).json({ message: "Registration successful.", user: publicUser(user), token });
}

// POST /api/auth/login
async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const { rows } = await db.query("SELECT * FROM users WHERE email = $1", [email.trim().toLowerCase()]);
  const user = rows[0];

  // Same message for both cases so nobody can find out which emails exist
  const ok = user && (await bcrypt.compare(password, user.password_hash));
  if (!ok) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const token = signToken(user);
  setTokenCookie(res, token);
  res.json({ message: "Login successful.", user: publicUser(user), token });
}

// POST /api/auth/logout
function logout(req, res) {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully." });
}

// GET /api/auth/me
function me(req, res) {
  res.json({ user: publicUser(req.user) });
}

module.exports = { register, login, logout, me };
