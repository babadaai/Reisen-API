const bcrypt=require('bcryptjs')
const mongoose=require('mongoose')

const destinationSchema= new mongoose.Schema({
    name:{type:String, required:true, unique:true},
    image:[{type:String}],

})

const Destination=mongoose.model("Destination",destinationSchema)
module.exports= Destination