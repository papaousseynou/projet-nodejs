const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth");


router.get("/users", authMiddleware, authController.getAllUsers);
router.post("/register", authController.register);
router.post("/login", authController.login);
router.delete("/deluser", authMiddleware, authController.deleteAccount); 

module.exports = router;
