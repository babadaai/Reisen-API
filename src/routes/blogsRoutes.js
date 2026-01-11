const express = require('express');
const router = express.Router();
const upload = require('../config/cloudinary'); 


const {
    getAllBlogs,
    getBlogBySlug,
    getAllBlogsAdmin,
    createBlog,
    updateBlog,
    deleteBlog
} = require('../controllers/blogContoller'); 

const { protect } = require('../middleware/auth');

// Public routes
router.get('/posts', getAllBlogs);
router.get('/posts/:slug', getBlogBySlug);

// Admin routes
router.get('/admin/all', protect, getAllBlogsAdmin);

// ADDED upload middleware here for images
console.log("1. Protect is:", typeof protect);
console.log("2. Upload Fields is:", typeof upload.fields);
console.log("3. CreateBlog is:", typeof createBlog);
router.post('/', protect(), createBlog);


router.put('/:id', 
    protect, 
    upload.fields([
        { name: 'featuredImage', maxCount: 1 },
        { name: 'gallery', maxCount: 10 }
    ]), 
    updateBlog
);

router.delete('/:id', protect, deleteBlog);

module.exports = router;