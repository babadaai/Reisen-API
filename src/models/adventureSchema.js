const bcrypt=require('bcryptjs')
const mongoose=require('mongoose')

const adventureSchema = new mongoose.Schema({
    title: { type: String, required: true },
    duration: { type: String, required: true },
    description: { type: String, required: true },
    included: [String],
    excluded: [String],
    highlights: [String],
    itinerary: [{
        day: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true }
    }],
    gallery: [String],
    category: { type: String, default: 'Adventure' } 
}, { timestamps: true });

const Adventure = mongoose.model("Adventure", adventureSchema);

module.exports=Adventure;