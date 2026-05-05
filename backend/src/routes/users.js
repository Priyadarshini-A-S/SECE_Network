const router = require('express').Router();
const auth = require('../middlewares/auth');
const { getAllUsers, getUserById, updateUser } = require('../controllers/usersController');

// GET /api/users
router.get('/', auth, getAllUsers);

// GET /api/users/:id
router.get('/:id', auth, getUserById);

// PUT /api/users/:id
router.put('/:id', auth, updateUser);

module.exports = router;
