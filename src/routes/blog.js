const express = require('express');
const router = express.Router();
const controller = require('../controllers/blog');

router.post('/', controller.createBlog);
router.get('/', controller.getBlogs);
router.get('/:id', controller.getBlogById)
router.put('/:id', controller.updateBlog);
router.delete('/:id', controller.deleteBlog);

module.exports = router;