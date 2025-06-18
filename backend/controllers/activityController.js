const { validationResult } = require('express-validator');
const Activity = require('../models/Activity');
const User = require('../models/User');

// @desc    Create new activity
// @route   POST /api/activities
// @access  Private
const createActivity = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const activityData = {
      ...req.body,
      user: req.user._id
    };

    const activity = new Activity(activityData);
    await activity.save();

    // Update user stats
    await updateUserStats(req.user._id, activity);

    // Populate user data for response
    await activity.populate('user', 'firstName lastName profilePicture');

    res.status(201).json({
      success: true,
      message: 'Activity created successfully',
      data: { activity }
    });

  } catch (error) {
    console.error('Create activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating activity'
    });
  }
};

// @desc    Get user's activities
// @route   GET /api/activities
// @access  Private
const getActivities = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      type,
      startDate,
      endDate,
      sort = '-startTime'
    } = req.query;

    // Build query
    const query = { user: req.user._id };

    if (type) {
      query.type = type;
    }

    if (startDate || endDate) {
      query.startTime = {};
      if (startDate) query.startTime.$gte = new Date(startDate);
      if (endDate) query.startTime.$lte = new Date(endDate);
    }

    // Execute query with pagination
    const activities = await Activity.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'firstName lastName profilePicture')
      .populate('likes.user', 'firstName lastName profilePicture')
      .populate('comments.user', 'firstName lastName profilePicture');

    // Get total count for pagination
    const total = await Activity.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        activities,
        pagination: {
          current: page,
          pages: Math.ceil(total / limit),
          total
        }
      }
    });

  } catch (error) {
    console.error('Get activities error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching activities'
    });
  }
};

// @desc    Get single activity
// @route   GET /api/activities/:id
// @access  Private
const getActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id)
      .populate('user', 'firstName lastName profilePicture')
      .populate('likes.user', 'firstName lastName profilePicture')
      .populate('comments.user', 'firstName lastName profilePicture');

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    // Check if user has access to this activity
    if (activity.user._id.toString() !== req.user._id.toString() && !activity.isPublic) {
      return res.status(403).json({
        success: false,
        message: 'Access denied to this activity'
      });
    }

    res.status(200).json({
      success: true,
      data: { activity }
    });

  } catch (error) {
    console.error('Get activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching activity'
    });
  }
};

// @desc    Update activity
// @route   PUT /api/activities/:id
// @access  Private
const updateActivity = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    let activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    // Check if user owns this activity
    if (activity.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only update your own activities.'
      });
    }

    activity = await Activity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'firstName lastName profilePicture');

    res.status(200).json({
      success: true,
      message: 'Activity updated successfully',
      data: { activity }
    });

  } catch (error) {
    console.error('Update activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating activity'
    });
  }
};

// @desc    Delete activity
// @route   DELETE /api/activities/:id
// @access  Private
const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    // Check if user owns this activity
    if (activity.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only delete your own activities.'
      });
    }

    await Activity.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Activity deleted successfully'
    });

  } catch (error) {
    console.error('Delete activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting activity'
    });
  }
};

// @desc    Like/Unlike activity
// @route   POST /api/activities/:id/like
// @access  Private
const toggleLike = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    const isLiked = activity.isLikedBy(req.user._id);

    if (isLiked) {
      await activity.removeLike(req.user._id);
    } else {
      await activity.addLike(req.user._id);
    }

    await activity.populate('likes.user', 'firstName lastName profilePicture');

    res.status(200).json({
      success: true,
      message: isLiked ? 'Activity unliked' : 'Activity liked',
      data: {
        liked: !isLiked,
        likeCount: activity.likeCount
      }
    });

  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({
      success: false,
      message: 'Error toggling activity like'
    });
  }
};

// @desc    Add comment to activity
// @route   POST /api/activities/:id/comments
// @access  Private
const addComment = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { text } = req.body;
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    await activity.addComment(req.user._id, text);
    await activity.populate('comments.user', 'firstName lastName profilePicture');

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      data: {
        comments: activity.comments,
        commentCount: activity.commentCount
      }
    });

  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding comment'
    });
  }
};

// @desc    Get activity statistics
// @route   GET /api/activities/stats
// @access  Private
const getActivityStats = async (req, res) => {
  try {
    const { period = 'month' } = req.query;
    
    let startDate;
    const endDate = new Date();

    switch (period) {
      case 'week':
        startDate = new Date(endDate.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
        break;
      case 'year':
        startDate = new Date(endDate.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(endDate.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    const stats = await Activity.aggregate([
      {
        $match: {
          user: req.user._id,
          startTime: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: null,
          totalActivities: { $sum: 1 },
          totalDuration: { $sum: '$duration' },
          totalSteps: { $sum: '$metrics.steps' },
          totalDistance: { $sum: '$metrics.distance' },
          totalCalories: { $sum: '$metrics.calories' },
          avgDuration: { $avg: '$duration' },
          activitiesByType: {
            $push: {
              type: '$type',
              duration: '$duration',
              calories: '$metrics.calories'
            }
          }
        }
      }
    ]);

    // Get activity type breakdown
    const typeBreakdown = await Activity.aggregate([
      {
        $match: {
          user: req.user._id,
          startTime: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          totalDuration: { $sum: '$duration' },
          totalCalories: { $sum: '$metrics.calories' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        period,
        dateRange: { startDate, endDate },
        summary: stats[0] || {
          totalActivities: 0,
          totalDuration: 0,
          totalSteps: 0,
          totalDistance: 0,
          totalCalories: 0,
          avgDuration: 0
        },
        typeBreakdown
      }
    });

  } catch (error) {
    console.error('Get activity stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching activity statistics'
    });
  }
};

// @desc    Get friends' recent activities (activity feed)
// @route   GET /api/activities/feed
// @access  Private
const getActivityFeed = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    // Get user's friends
    const user = await User.findById(req.user._id).populate('friends.user');
    const friendIds = user.friends.map(friend => friend.user._id);

    // Get recent activities from friends (and user)
    const activities = await Activity.find({
      user: { $in: [...friendIds, req.user._id] },
      isPublic: true
    })
      .sort({ startTime: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'firstName lastName profilePicture')
      .populate('likes.user', 'firstName lastName profilePicture')
      .populate('comments.user', 'firstName lastName profilePicture');

    res.status(200).json({
      success: true,
      data: { activities }
    });

  } catch (error) {
    console.error('Get activity feed error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching activity feed'
    });
  }
};

// Helper function to update user stats
const updateUserStats = async (userId, activity) => {
  try {
    const user = await User.findById(userId);
    if (!user) return;

    // Update stats
    user.stats.totalWorkouts += 1;
    user.stats.totalMinutes += activity.duration;
    if (activity.metrics.steps) {
      user.stats.totalSteps += activity.metrics.steps;
    }

    // Update streak (simplified logic)
    const today = new Date();
    const activityDate = new Date(activity.startTime);
    
    if (activityDate.toDateString() === today.toDateString()) {
      user.stats.currentStreak += 1;
      if (user.stats.currentStreak > user.stats.longestStreak) {
        user.stats.longestStreak = user.stats.currentStreak;
      }
    }

    await user.save();
  } catch (error) {
    console.error('Error updating user stats:', error);
  }
};

module.exports = {
  createActivity,
  getActivities,
  getActivity,
  updateActivity,
  deleteActivity,
  toggleLike,
  addComment,
  getActivityStats,
  getActivityFeed
}; 