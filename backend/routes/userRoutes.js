const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authMiddleware, optionalAuth } = require('../middleware/auth');
const { paramValidation } = require('../utils/validation');

// @route   GET /api/users/:userId
// @desc    Get user profile (public or friend)
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await User.findById(userId)
      .select('-password -friendRequests')
      .populate('friends.user', 'firstName lastName profilePicture');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check privacy settings
    const isOwnProfile = req.user && req.user._id.toString() === userId;
    const isFriend = req.user && user.friends.some(
      friend => friend.user._id.toString() === req.user._id.toString()
    );

    if (!isOwnProfile && user.privacy.profileVisibility === 'private') {
      return res.status(403).json({
        success: false,
        message: 'This profile is private'
      });
    }

    if (!isOwnProfile && user.privacy.profileVisibility === 'friends' && !isFriend) {
      return res.status(403).json({
        success: false,
        message: 'This profile is only visible to friends'
      });
    }

    // Return appropriate profile data based on privacy settings
    let profileData = user.getPublicProfile();
    
    if (!isOwnProfile) {
      // Remove sensitive information for non-owners
      delete profileData.email;
      delete profileData.friends;
      
      if (!user.privacy.showStats) {
        delete profileData.stats;
      }
    }

    res.status(200).json({
      success: true,
      data: { user: profileData }
    });

  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user profile'
    });
  }
};

router.get('/:userId', optionalAuth, ...paramValidation.userId, getUserProfile);

module.exports = router; 