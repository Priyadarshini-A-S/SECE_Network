const router = require('express').Router();
const auth = require('../middlewares/auth');
const { sendRequest, getConnections } = require('../controllers/connectionsController');

// POST /api/connections/request
router.post('/request', auth, sendRequest);

// GET /api/connections/:userId
router.get('/:userId', auth, getConnections);

module.exports = router;
