const router = require('express').Router();
const auth = require('../middlewares/auth');
const {
  sendInterest,
  getRequestsForPost,
  acceptRequest,
  rejectRequest,
  getMyRequests
} = require('../controllers/teammateController');

// POST /api/teammate/request
router.post('/request', auth, sendInterest);

// GET /api/teammate/requests/:postId
router.get('/requests/:postId', auth, getRequestsForPost);

// GET /api/teammate/my-requests
router.get('/my-requests', auth, getMyRequests);

// PATCH /api/teammate/request/:requestId/accept
router.patch('/request/:requestId/accept', auth, acceptRequest);

// PATCH /api/teammate/request/:requestId/reject
router.patch('/request/:requestId/reject', auth, rejectRequest);

module.exports = router;
