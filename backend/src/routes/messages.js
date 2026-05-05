const router = require('express').Router();
const auth = require('../middlewares/auth');
const { getConversation, sendMessage } = require('../controllers/messagesController');

// GET /api/messages/:userId/:otherUserId
router.get('/:userId/:otherUserId', auth, getConversation);

// POST /api/messages
router.post('/', auth, sendMessage);

module.exports = router;
