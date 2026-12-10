const router = require("express").Router();
const rateLimit = require("express-rate-limit");
const { register, login, logout, me } = require("../controllers/auth.controller");
const { protect } = require("../middleware/auth");

// Slows down password guessing
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again later." },
});

router.post("/register", register);
router.post("/login", loginLimiter, login);
router.post("/logout", logout);
router.get("/me", protect, me);

module.exports = router;
