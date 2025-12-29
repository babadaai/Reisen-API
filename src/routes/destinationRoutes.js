const express = require("express");
const router = express.Router();
const { createDestination, getAllDestinations } = require("../controllers/destinationController");
const { protect } = require("../middleware/auth"); 
const upload = require("../config/cloudinary");

router.get("/", getAllDestinations);


router.post("/", protect, upload.array("image", 5), createDestination);

module.exports = router;