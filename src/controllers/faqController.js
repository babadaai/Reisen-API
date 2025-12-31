const { FAQ } = require("../models/faqSchema");

// @desc    Create a new FAQ
// @route   POST /api/v1/faq
const createFAQ = async (req, res) => {
    try {
        const { title, description } = req.body;
        const faq = await FAQ.create({ title, description });
        res.status(201).json(faq);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Get all FAQs (Public)
// @route   GET /api/v1/faq
const getFAQs = async (req, res) => {
    try {
        const faqs = await FAQ.find().sort({ createdAt: -1 });
        res.status(200).json(faqs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Delete an FAQ
// @route   DELETE /api/v1/faq/:id
const deleteFAQ = async (req, res) => {
    try {
        await FAQ.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "FAQ removed" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createFAQ, getFAQs, deleteFAQ };