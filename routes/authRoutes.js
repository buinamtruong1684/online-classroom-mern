const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getProfile,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const {
  authorizeRoles,
} = require("../middleware/roleMiddleware");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", protect, getProfile);
router.get(
  "/teacher-only",
  protect,
  authorizeRoles("teacher"),
  (req, res) => {
    res.json({
      message: "Teacher access granted",
    });
  }
);
module.exports = router;