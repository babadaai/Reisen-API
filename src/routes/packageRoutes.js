const express = require("express");
const router = express.Router();
const { createPackage, getAllPackages,deletePackage } = require("../controllers/packageController");
const { protect } = require("../middleware/auth");
const upload = require("../config/cloudinary");

console.log("CreatePackage Function:", createPackage);
router.get("/", getAllPackages); 
router.delete("/:id", protect, deletePackage);
router.post("/", protect, upload.array("gallery", 10), createPackage);

module.exports = router;