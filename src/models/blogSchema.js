const bcrypt=require('bcryptjs')
const mongoose=require('mongoose')


const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    content: {
        type: String,
        required: true
    },
    featuredImage: {
        type: String, 
        required: true
    },
    category: {
        type: String,
        required: true
    },
    seo: {
        metaTitle: { type: String },
        metaDescription: { type: String },
        keywords: [{ type: String }]
    },
    gallery: [{
        image: { type: String },      
        caption: { type: String }     
    }],
    published: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });


blogSchema.pre('save', function(next) {
    if (this.isModified('title') || this.isNew) {
        let baseSlug = this.title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')           // remove special chars
            .replace(/\s+/g, '-')               // spaces to dashes
            .replace(/-+/g, '-');               // multiple dashes to single

        this.slug = baseSlug;
    }
    next();
});
blogSchema.pre('save', async function(next) {
    if (this.isModified('slug') || this.isNew) {
        let slug = this.slug;
        let count = 0;
        while (true) {
            const existing = await mongoose.models.Blog.findOne({ slug: count > 0 ? `${slug}-${count}` : slug });
            if (!existing) {
                this.slug = count > 0 ? `${slug}-${count}` : slug;
                break;
            }
            count++;
        }
    }
    next();
});

const Blog = mongoose.model("Blog", blogSchema);

module.exports=Blog