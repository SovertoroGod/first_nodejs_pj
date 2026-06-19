const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/auth/authController");
const authMiddleware = require("../middleware/authMiddleware");
const { registerValidation, loginValidation } = require("./../validations/auth/authValidation");
const validateMiddleware = require('../middleware/validateMiddleware');
const User = require('./../models/User');

router.post("/register", registerValidation, validateMiddleware, register);
router.post("/login", loginValidation, validateMiddleware, login);


router.get("/profile", authMiddleware, async(req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  console.log(user)
  res.json({ message: "User data", user });
}); 

module.exports = router;
