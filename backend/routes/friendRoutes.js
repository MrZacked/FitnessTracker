const express = require('express');
const router = express.Router();

const {
  sendFriendRequest,
  acceptFriendRequest,
  rejectFriendRequest,
  removeFriend,
  getFriends,
  getFriendRequests,
  searchUsers
} = require('../controllers/friendController');

const { authMiddleware } = require('../middleware/auth');
const {
  friendValidation,
  paramValidation,
  queryValidation
} = require('../utils/validation');

// @route   GET /api/friends
// @desc    Get user's friends list
// @access  Private
router.get('/', authMiddleware, getFriends);

// @route   GET /api/friends/requests
// @desc    Get friend requests
// @access  Private
router.get('/requests', authMiddleware, getFriendRequests);

// @route   GET /api/friends/search
// @desc    Search for users
// @access  Private
router.get('/search', 
  authMiddleware, 
  ...queryValidation.pagination,
  searchUsers
);

// @route   POST /api/friends/request
// @desc    Send friend request
// @access  Private
router.post('/request', 
  authMiddleware, 
  ...friendValidation.sendRequest, 
  sendFriendRequest
);

// @route   PUT /api/friends/accept/:userId
// @desc    Accept friend request
// @access  Private
router.put('/accept/:userId', 
  authMiddleware, 
  ...paramValidation.userId, 
  acceptFriendRequest
);

// @route   PUT /api/friends/reject/:userId
// @desc    Reject friend request
// @access  Private
router.put('/reject/:userId', 
  authMiddleware, 
  ...paramValidation.userId, 
  rejectFriendRequest
);

// @route   DELETE /api/friends/:userId
// @desc    Remove friend
// @access  Private
router.delete('/:userId', 
  authMiddleware, 
  ...paramValidation.userId, 
  removeFriend
);

module.exports = router; 