const express = require("express");
const router = express.Router();
const { getUsers } = require("../controllers/admin/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const isAdmin  = require("../middleware/isAdmin");

router.get("/get-users", authMiddleware, isAdmin, getUsers);

module.exports = router;