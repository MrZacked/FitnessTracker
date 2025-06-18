const express = require('express');
const router = express.Router();

const {
  createActivity,
  getActivities,
  getActivity,
  updateActivity,
  deleteActivity,
  toggleLike,
  addComment,
  getActivityStats,
  getActivityFeed
} = require('../controllers/activityController');

const { authMiddleware } = require('../middleware/auth');
const {
  activityValidation,
  paramValidation,
  queryValidation
} = require('../utils/validation');

// @route   GET /api/activities/stats
// @desc    Get activity statistics
// @access  Private
router.get('/stats', 
  authMiddleware, 
  ...queryValidation.activityStats,
  getActivityStats
);

// @route   GET /api/activities/feed
// @desc    Get activity feed (friends' activities)
// @access  Private
router.get('/feed', 
  authMiddleware, 
  ...queryValidation.pagination,
  getActivityFeed
);

// @route   POST /api/activities
// @desc    Create new activity
// @access  Private
router.post('/', 
  authMiddleware, 
  ...activityValidation.create, 
  createActivity
);

// @route   GET /api/activities
// @desc    Get user's activities
// @access  Private
router.get('/', 
  authMiddleware, 
  ...queryValidation.pagination,
  ...queryValidation.dateRange,
  getActivities
);

// @route   GET /api/activities/:id
// @desc    Get single activity
// @access  Private
router.get('/:id', 
  authMiddleware, 
  ...paramValidation.mongoId, 
  getActivity
);

// @route   PUT /api/activities/:id
// @desc    Update activity
// @access  Private
router.put('/:id', 
  authMiddleware, 
  ...paramValidation.mongoId,
  ...activityValidation.update,
  updateActivity
);

// @route   DELETE /api/activities/:id
// @desc    Delete activity
// @access  Private
router.delete('/:id', 
  authMiddleware, 
  ...paramValidation.mongoId, 
  deleteActivity
);

// @route   POST /api/activities/:id/like
// @desc    Like/Unlike activity
// @access  Private
router.post('/:id/like', 
  authMiddleware, 
  ...paramValidation.mongoId, 
  toggleLike
);

// @route   POST /api/activities/:id/comments
// @desc    Add comment to activity
// @access  Private
router.post('/:id/comments', 
  authMiddleware, 
  ...paramValidation.mongoId,
  ...activityValidation.addComment,
  addComment
);

module.exports = router; 