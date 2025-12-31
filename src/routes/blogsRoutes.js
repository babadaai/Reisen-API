// routes/blog.js
const express = require('express');
const router = express.Router();
const {
    getAllBlogs,
    getBlogBySlug,
    getAllBlogsAdmin,
    createBlog,
    updateBlog,
    deleteBlog
} = require('../controllers/blogController');

// Your admin auth middleware (you probably already have this)
const { protectAdmin } = require('../middleware/auth'); // adjust path/name

// Public routes
router.get('/posts', getAllBlogs);
router.get('/posts/:slug', getBlogBySlug);

// Admin protected routes
router.get('/admin/all', protectAdmin, getAllBlogsAdmin);
router.post('/', protectAdmin, createBlog);
router.put('/:id', protectAdmin, updateBlog);
router.delete('/:id', protectAdmin, deleteBlog);

module.exports = router;