const Blog = require('../models/blogSchema');

// GET ALL PUBLISHED
exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ published: true }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: blogs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET BY SLUG
exports.getBlogBySlug = async (req, res) => {
    try {
        const blog = await Blog.findOne({ slug: req.params.slug, published: true });
        if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
        res.status(200).json({ success: true, data: blog });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// CREATE BLOG
exports.createBlog = async (req, res) => {
console.log("BODY:", req.body);
console.log("FILES:", req.files);
console.log(req.headers['content-type'])


    try {
      
        const blogData = { ...req.body };

        
        if (req.files && req.files.featuredImage) {
            blogData.featuredImage = {
                url: req.files.featuredImage[0].path,     
                public_id: req.files.featuredImage[0].filename 
            };
        }

      
        if (req.files && req.files.gallery) {
            blogData.gallery = req.files.gallery.map(file => ({
                url: file.path,
                public_id: file.filename
            }));
        }

        
        if (req.body.seo) {
            blogData.seo = JSON.parse(req.body.seo);
        }

       
        const blog = await Blog.create(blogData);

        res.status(201).json({
            success: true,
            data: blog
        });

    } catch (error) {
        console.error("Creation Error:", error);
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

exports.deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
        res.status(200).json({ success: true, message: 'Blog deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getAllBlogsAdmin = async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: blogs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.updateBlog = async (req, res) => {
    try {
       
        const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ success: true, data: blog });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};