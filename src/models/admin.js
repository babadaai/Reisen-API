const bcrypt=require('bcryptjs')
const mongoose=require('mongoose')

const adminSchema= new mongoose.Schema({
    username:{type:String, required :true,unique:true},
    password:{type:String, required :true},
})
const destinationSchema= new mongoose.Schema({
    name:{type:String, required:true, unique:true},
    image:[{type:String}],

})

adminSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt= await bcrypt.genSalt(10)
    this.password=await bcrypt.hash(this.password,salt)

    
})
const faqSchema=new mongoose.Schema({
    title:{type:String,required:true,unique:true},
    description:{type:String,required:true},

},{timestamps:true})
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
    category: { type: String, default: 'Adventure' } // Helps distinguish from Packages
}, { timestamps: true });

const Adventure = mongoose.model("Adventure", adventureSchema);
const Admin=mongoose.model("Admin",adminSchema)
const FAQ=mongoose.model("FAQ",faqSchema)
const Package=mongoose.model("Package",packageSchema)
const Destination=mongoose.model("Destination",destinationSchema)

module.exports={Admin,FAQ,Package,Destination,Adventure}