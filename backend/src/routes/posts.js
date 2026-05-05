const router = require('express').Router();
const auth = require('../middlewares/auth');
const { getAllPosts, createPost, likePost, commentPost } = require('../controllers/postsController');

// GET /api/posts  (optional ?type=LOOKING_FOR_TEAMMATE)
router.get('/', auth, getAllPosts);

// POST /api/posts
router.post('/', auth, createPost);

// POST /api/posts/:id/like
router.post('/:id/like', auth, likePost);

// POST /api/posts/:id/comment
router.post('/:id/comment', auth, commentPost);

module.exports = router;
