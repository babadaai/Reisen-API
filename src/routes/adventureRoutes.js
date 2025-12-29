const express = require("express");
const router = express.Router();
const { createAdventure, getAllAdventures,deleteAdventure } = require("../controllers/adventureController");
const { protect } = require("../middleware/auth");
const upload = require("../config/cloudinary");

console.log("createAdventure Function:", createAdventure);
router.get("/", getAllAdventures);
router.post("/", protect, upload.array("gallery", 10), createAdventure)
router.delete("/:id", protect, deleteAdventure);

module.exports = router;