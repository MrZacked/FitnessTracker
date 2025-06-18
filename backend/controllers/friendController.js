const { validationResult } = require('express-validator');
const User = require('../models/User');
const Activity = require('../models/Activity');

// @desc    Get user's friends list
// @route   GET /api/friends
// @access  Private
const getFriends = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('friends.user', 'firstName lastName profilePicture stats privacy')
      .select('friends');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Filter friends and add recent activity info
    const friendsWithActivity = await Promise.all(
      user.friends.map(async (friend) => {
        // Get friend's recent activity
        const recentActivity = await Activity.findOne({
          user: friend.user._id,
          isPublic: true
        })
          .sort({ startTime: -1 })
          .select('type title startTime duration');

        return {
          user: friend.user,
          addedAt: friend.addedAt,
          recentActivity: recentActivity || null
        };
      })
    );

    res.status(200).json({
      success: true,
      data: {
        friends: friendsWithActivity,
        count: friendsWithActivity.length
      }
    });

  } catch (error) {
    console.error('Get friends error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching friends list'
    });
  }
};

// @desc    Get friend requests
// @route   GET /api/friends/requests
// @access  Private
const getFriendRequests = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('friendRequests.from', 'firstName lastName profilePicture')
      .select('friendRequests');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        requests: user.friendRequests,
        count: user.friendRequests.length
      }
    });

  } catch (error) {
    console.error('Get friend requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching friend requests'
    });
  }
};

// @desc    Search for users
// @route   GET /api/friends/search
// @access  Private
const searchUsers = async (req, res) => {
  try {
    const { q, page = 1, limit = 20 } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be at least 2 characters'
      });
    }

    const searchRegex = new RegExp(q.trim(), 'i');

    // Get current user's friends and pending requests
    const currentUser = await User.findById(req.user._id)
      .select('friends friendRequests');

    const friendIds = currentUser.friends.map(f => f.user.toString());
    const pendingRequestIds = currentUser.friendRequests.map(r => r.from.toString());

    // Search for users
    const users = await User.find({
      $and: [
        {
          $or: [
            { firstName: searchRegex },
            { lastName: searchRegex },
            { email: searchRegex }
          ]
        },
        { _id: { $ne: req.user._id } }, // Exclude current user
        { isActive: true },
        { 'privacy.profileVisibility': { $in: ['public', 'friends'] } }
      ]
    })
      .select('firstName lastName profilePicture stats')
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Add relationship status to each user
    const usersWithStatus = users.map(user => ({
      ...user.toObject(),
      relationship: getRelationshipStatus(user._id.toString(), friendIds, pendingRequestIds)
    }));

    res.status(200).json({
      success: true,
      data: {
        users: usersWithStatus,
        query: q,
        pagination: {
          current: page,
          hasMore: users.length === limit
        }
      }
    });

  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching users'
    });
  }
};

// @desc    Send friend request
// @route   POST /api/friends/request
// @access  Private
const sendFriendRequest = async (req, res) => {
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

    const { friendId } = req.body;

    // Check if trying to add self
    if (friendId === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot send a friend request to yourself'
      });
    }

    // Check if target user exists
    const targetUser = await User.findById(friendId);
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!targetUser.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Cannot send request to inactive user'
      });
    }

    // Check if already friends
    const isAlreadyFriend = targetUser.friends.some(
      friend => friend.user.toString() === req.user._id.toString()
    );

    if (isAlreadyFriend) {
      return res.status(400).json({
        success: false,
        message: 'You are already friends with this user'
      });
    }

    // Check if request already exists
    const requestExists = targetUser.friendRequests.some(
      request => request.from.toString() === req.user._id.toString()
    );

    if (requestExists) {
      return res.status(400).json({
        success: false,
        message: 'Friend request already sent'
      });
    }

    // Add friend request
    targetUser.friendRequests.push({
      from: req.user._id,
      createdAt: new Date()
    });

    await targetUser.save();

    res.status(200).json({
      success: true,
      message: 'Friend request sent successfully'
    });

  } catch (error) {
    console.error('Send friend request error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending friend request'
    });
  }
};

// @desc    Accept friend request
// @route   PUT /api/friends/accept/:userId
// @access  Private
const acceptFriendRequest = async (req, res) => {
  try {
    const { userId } = req.params;

    // Find the friend request
    const user = await User.findById(req.user._id);
    const requestIndex = user.friendRequests.findIndex(
      request => request.from.toString() === userId
    );

    if (requestIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Friend request not found'
      });
    }

    // Remove the request
    user.friendRequests.splice(requestIndex, 1);

    // Add to friends list for both users
    user.friends.push({
      user: userId,
      addedAt: new Date()
    });

    const friend = await User.findById(userId);
    friend.friends.push({
      user: req.user._id,
      addedAt: new Date()
    });

    // Save both users
    await Promise.all([user.save(), friend.save()]);

    res.status(200).json({
      success: true,
      message: 'Friend request accepted'
    });

  } catch (error) {
    console.error('Accept friend request error:', error);
    res.status(500).json({
      success: false,
      message: 'Error accepting friend request'
    });
  }
};

// @desc    Reject friend request
// @route   PUT /api/friends/reject/:userId
// @access  Private
const rejectFriendRequest = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(req.user._id);
    const requestIndex = user.friendRequests.findIndex(
      request => request.from.toString() === userId
    );

    if (requestIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Friend request not found'
      });
    }

    // Remove the request
    user.friendRequests.splice(requestIndex, 1);
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Friend request rejected'
    });

  } catch (error) {
    console.error('Reject friend request error:', error);
    res.status(500).json({
      success: false,
      message: 'Error rejecting friend request'
    });
  }
};

// @desc    Remove friend
// @route   DELETE /api/friends/:userId
// @access  Private
const removeFriend = async (req, res) => {
  try {
    const { userId } = req.params;

    // Remove from current user's friends
    const user = await User.findById(req.user._id);
    const friendIndex = user.friends.findIndex(
      friend => friend.user.toString() === userId
    );

    if (friendIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Friend not found'
      });
    }

    user.friends.splice(friendIndex, 1);

    // Remove from friend's friends list
    const friend = await User.findById(userId);
    if (friend) {
      const userIndex = friend.friends.findIndex(
        f => f.user.toString() === req.user._id.toString()
      );
      if (userIndex !== -1) {
        friend.friends.splice(userIndex, 1);
        await friend.save();
      }
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Friend removed successfully'
    });

  } catch (error) {
    console.error('Remove friend error:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing friend'
    });
  }
};

// Helper function to determine relationship status
const getRelationshipStatus = (userId, friendIds, pendingRequestIds) => {
  if (friendIds.includes(userId)) {
    return 'friends';
  }
  if (pendingRequestIds.includes(userId)) {
    return 'request_received';
  }
  return 'none';
};

module.exports = {
  getFriends,
  getFriendRequests,
  searchUsers,
  sendFriendRequest,
  acceptFriendRequest,
  rejectFriendRequest,
  removeFriend
}; 