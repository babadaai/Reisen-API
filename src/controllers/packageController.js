const { Package } = require("../models/packageSchema");

const createPackage = async (req, res) => {
    try {
        const { title, duration, description, included, excluded, highlights, itinerary } = req.body;
        const galleryUrls = req.files.map(file => file.path);

        const newPackage = await Package.create({
            title,
            duration,
            description,
            included: typeof included === 'string' ? JSON.parse(included) : included,
            excluded: typeof excluded === 'string' ? JSON.parse(excluded) : excluded,
            highlights: typeof highlights === 'string' ? JSON.parse(highlights) : highlights,
            itinerary: typeof itinerary === 'string' ? JSON.parse(itinerary) : itinerary,
            gallery: galleryUrls
        });

        res.status(201).json(newPackage);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getAllPackages = async (req, res) => {
    try {
        const packages = await Package.find().sort({ createdAt: -1 });
        res.status(200).json(packages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
const deletePackage = async (req, res) => {
    try {
        const deletedPackage = await Package.findByIdAndDelete(req.params.id);
        
        if (!deletedPackage) {
            return res.status(404).json({ message: "Package not found" });
        }

        res.status(200).json({ message: "Package deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 2. CRITICAL: Make sure these names match what you import in your routes!
module.exports = { createPackage, getAllPackages,deletePackage };