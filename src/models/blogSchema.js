const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true
    },
    content: {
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
    published: {
        type: Boolean,
        default: true
    },
    // Updated for multiple images with Cloudinary IDs
    gallery: [{
        url: { type: String },
        public_id: { type: String },
        caption: { type: String }
    }],
    // Updated for featured image with Cloudinary ID
    featuredImage: {
        url: { type: String, required: true },
        public_id: { type: String, required: true }
    },
}, { timestamps: true });

// --- SLUG LOGIC (Kept as per your original code) ---

blogSchema.pre('save', function(next) {
    if (this.isModified('title') || this.isNew) {
        let baseSlug = this.title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');

        this.slug = baseSlug;
    }
    next();
});

blogSchema.pre('save', async function(next) {
    if (this.isModified('slug') || this.isNew) {
        let slug = this.slug;
        let count = 0;
        while (true) {
            const currentSlug = count > 0 ? `${slug}-${count}` : slug;
            const existing = await mongoose.models.Blog.findOne({ slug: currentSlug });
            
            // If we are updating an existing document, don't flag itself as a duplicate
            if (!existing || existing._id.equals(this._id)) {
                this.slug = currentSlug;
                break;
            }
            count++;
        }
    }
    next();
});

const Blog = mongoose.model("Blog", blogSchema);
module.exports = Blog;