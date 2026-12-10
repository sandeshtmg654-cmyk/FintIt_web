const router = require("express").Router();
const { listUsers } = require("../controllers/user.controller");
const { protect, authorizeRoles } = require("../middleware/auth");

router.get("/", protect, authorizeRoles("warden"), listUsers);

module.exports = router;
