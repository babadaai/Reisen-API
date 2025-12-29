const express = require("express");
const router = express.Router();
const { createFAQ, getFAQs, deleteFAQ } = require("../controllers/faqController");
const { protect } = require("../middleware/auth");

router.get("/", getFAQs);              // Public
router.post("/", protect, createFAQ);   // Protected
router.delete("/:id", protect, deleteFAQ); // Protected

module.exports = router;