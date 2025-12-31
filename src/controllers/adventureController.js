const { Adventure } = require("../models/adventureSchema");

const createAdventure = async (req, res) => {
    try {
        const { title, duration, description, included, excluded, highlights, itinerary } = req.body;
        
       
        const galleryUrls = req.files ? req.files.map(file => file.path) : [];

        const newAdventure = await Adventure.create({
            title,
            duration,
            description,
            
            included: typeof included === 'string' ? JSON.parse(included) : included,
            excluded: typeof excluded === 'string' ? JSON.parse(excluded) : excluded,
            highlights: typeof highlights === 'string' ? JSON.parse(highlights) : highlights,
            itinerary: typeof itinerary === 'string' ? JSON.parse(itinerary) : itinerary,
            gallery: galleryUrls
        });

        res.status(201).json(newAdventure);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getAllAdventures = async (req, res) => {
    try {
        const adventures = await Adventure.find().sort({ createdAt: -1 });
        res.status(200).json(adventures);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
const deleteAdventure = async (req, res) => {
    try {
        const deletedAdventure = await Adventure.findByIdAndDelete(req.params.id);
        if (!deletedAdventure) return res.status(404).json({ message: "Adventure not found" });
        res.status(200).json({ message: "Adventure deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createAdventure, getAllAdventures ,deleteAdventure};