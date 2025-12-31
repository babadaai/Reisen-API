const bcrypt=require('bcryptjs')
const mongoose=require('mongoose')


const faqSchema=new mongoose.Schema({
    title:{type:String,required:true,unique:true},
    description:{type:String,required:true},

},{timestamps:true})

const FAQ=mongoose.model("FAQ",faqSchema)
module.exports=FAQ