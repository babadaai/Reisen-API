const mongoose = require("mongoose")
require('dotenv').config();

 const connectDB=async()=>{
    try {
            await  mongoose.connect(process.env.mongo_url)
            console.log("database connected succesfully ")

    }
    catch(err){
        console.log(err)

    }
 }
 module.exports =connectDB

