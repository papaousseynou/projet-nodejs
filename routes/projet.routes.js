const express = require("express");
const router = express.Router();
const controller = require("../controllers/projet.controller");
const upload = require("../middlewares/upload"); // Multer pour l'image
const auth = require("../middlewares/auth");     // JWT pour protéger certaines routes

// Routes protégées : création, modification, suppression
router.post("/", auth, upload.single("image"), controller.add);
router.put("/:id", auth, upload.single("image"), controller.update);
router.delete("/:id", auth, controller.remove);

// Routes publiques : lecture
router.get("/", controller.getAll);
router.get("/:id", controller.getOne);

module.exports = router;
