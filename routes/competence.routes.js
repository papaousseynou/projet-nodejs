const express = require("express");
const router = express.Router();
const controller = require("../controllers/competence.controller");
const upload = require("../middlewares/upload"); // Multer
const auth = require("../middlewares/auth");     // JWT middleware

// Routes protégées : création, modification, suppression
router.post("/", auth, upload.single("image"), controller.add);
router.put("/:id", auth, upload.single("image"), controller.update);
router.delete("/:id", auth, controller.remove);

// Routes publiques : lecture
router.get("/", controller.getAll);
router.get("/:id", controller.getOne);

module.exports = router;
