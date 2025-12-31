const bcrypt=require('bcryptjs')
const mongoose=require('mongoose')

const packageSchema=new mongoose.Schema({
    title:{type:String,required:true},
    duration:{type:String,required:true},
    description:{type:String},
    included:[String],
    excluded:[String],
    highlights:[String],
    itinerary:[{
        day:{type:String,required:true},
        title:{type:String,required:true},
        description:{type:String,required:true}

    }],
    gallery:[String],
    destination:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Destination'
    },

},{timestamps:true})

const Package=mongoose.model("Package",packageSchema)
module.exports=Package