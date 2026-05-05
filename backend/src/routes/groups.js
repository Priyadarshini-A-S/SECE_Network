const router = require('express').Router();
const auth = require('../middlewares/auth');
const { getMyGroups, getGroupById, getGroupMessages, sendGroupMessage } = require('../controllers/groupsController');

// GET /api/groups/my
router.get('/my', auth, getMyGroups);

// GET /api/groups/:id
router.get('/:id', auth, getGroupById);

// GET /api/groups/:id/messages
router.get('/:id/messages', auth, getGroupMessages);

// POST /api/groups/:id/messages
router.post('/:id/messages', auth, sendGroupMessage);

module.exports = router;
