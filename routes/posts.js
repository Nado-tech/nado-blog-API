const express = require('express');
const {
  getPublishedPosts,
  getPostBySlug,
  getAllPosts,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');
const { validatePost } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', getPublishedPosts);
router.get('/:slug', getPostBySlug);

// Protected routes
router.use(protect);
router.get('/admin/all', getAllPosts);
router.post('/', validatePost, createPost);
router.put('/:id', validatePost, updatePost);
router.delete('/:id', deletePost);

module.exports = router;