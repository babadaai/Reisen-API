const { Destination } = require("../models/destinationSchema"); 
const createDestination = async (req, res) => {
  try {
    const { name } = req.body;
    
    const imageUrls = req.files.map(file => file.path);


    const destination = await Destination.create({
      name,
      image: imageUrls 
    });

    res.status(201).json(destination);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.status(200).json(destinations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const deleteDestination = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedDestination = await Destination.findByIdAndDelete(id);

        if (!deletedDestination) {
            return res.status(404).json({ message: "Destination not found" });
        }

        res.status(200).json({ 
            message: "Destination deleted successfully",
            deletedId: id 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { 
    // ... your other exports (create, getall),
    deleteDestination 
};

module.exports = { createDestination, getAllDestinations, deleteDestination };