const { Destination } = require("../models/admin"); 
const createDestination = async (req, res) => {
  try {
    const { name } = req.body;
    
    const imageUrls = req.files.path; 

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

module.exports = { createDestination, getAllDestinations };