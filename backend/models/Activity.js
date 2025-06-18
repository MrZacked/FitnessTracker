const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  
  // Activity details
  type: {
    type: String,
    required: [true, 'Activity type is required'],
    enum: [
      'running', 'walking', 'cycling', 'swimming', 'gym', 'yoga', 
      'hiking', 'dancing', 'sports', 'stretching', 'strength-training',
      'cardio', 'treadmill', 'skipping', 'jogging', 'sprint'
    ]
  },
  title: {
    type: String,
    required: [true, 'Activity title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters'],
    trim: true
  },
  
  // Time and duration
  startTime: {
    type: Date,
    required: [true, 'Start time is required']
  },
  endTime: {
    type: Date,
    validate: {
      validator: function(value) {
        return !value || value > this.startTime;
      },
      message: 'End time must be after start time'
    }
  },
  duration: {
    type: Number, // in minutes
    required: [true, 'Duration is required'],
    min: [1, 'Duration must be at least 1 minute'],
    max: [1440, 'Duration cannot exceed 24 hours'] // 1440 minutes = 24 hours
  },
  
  // Performance metrics
  metrics: {
    steps: {
      type: Number,
      min: [0, 'Steps cannot be negative'],
      default: 0
    },
    distance: {
      type: Number, // in kilometers
      min: [0, 'Distance cannot be negative'],
      default: 0
    },
    calories: {
      type: Number,
      min: [0, 'Calories cannot be negative'],
      default: 0
    },
    heartRate: {
      average: {
        type: Number,
        min: [30, 'Heart rate too low'],
        max: [220, 'Heart rate too high']
      },
      max: {
        type: Number,
        min: [30, 'Heart rate too low'],
        max: [220, 'Heart rate too high']
      }
    },
    pace: {
      type: Number, // minutes per kilometer
      min: [0, 'Pace cannot be negative']
    },
    elevation: {
      type: Number, // meters gained
      default: 0
    }
  },
  
  // Location data (optional)
  location: {
    name: {
      type: String,
      trim: true,
      maxlength: [100, 'Location name cannot exceed 100 characters']
    },
    coordinates: {
      latitude: {
        type: Number,
        min: [-90, 'Invalid latitude'],
        max: [90, 'Invalid latitude']
      },
      longitude: {
        type: Number,
        min: [-180, 'Invalid longitude'],
        max: [180, 'Invalid longitude']
      }
    }
  },
  
  // Weather conditions
  weather: {
    temperature: Number, // in Celsius
    condition: {
      type: String,
      enum: ['sunny', 'cloudy', 'rainy', 'snowy', 'windy', 'foggy']
    },
    humidity: {
      type: Number,
      min: [0, 'Humidity cannot be negative'],
      max: [100, 'Humidity cannot exceed 100%']
    }
  },
  
  // Social features
  isPublic: {
    type: Boolean,
    default: true
  },
  likes: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    likedAt: {
      type: Date,
      default: Date.now
    }
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    text: {
      type: String,
      required: [true, 'Comment text is required'],
      trim: true,
      maxlength: [300, 'Comment cannot exceed 300 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Activity status
  status: {
    type: String,
    enum: ['planned', 'in-progress', 'completed', 'cancelled'],
    default: 'completed'
  },
  
  // Tags and goals
  tags: [{
    type: String,
    trim: true,
    maxlength: [20, 'Tag cannot exceed 20 characters']
  }],
  goalAchieved: {
    type: Boolean,
    default: false
  },
  personalRecord: {
    type: Boolean,
    default: false
  },
  
  // Equipment used
  equipment: [{
    type: String,
    enum: [
      'treadmill', 'bicycle', 'weights', 'yoga-mat', 'running-shoes', 
      'fitness-tracker', 'heart-rate-monitor', 'resistance-bands', 'none'
    ]
  }],
  
  // Difficulty level
  difficulty: {
    type: String,
    enum: ['easy', 'moderate', 'hard', 'extreme'],
    default: 'moderate'
  },
  
  // Mood and notes
  mood: {
    before: {
      type: String,
      enum: ['excellent', 'good', 'neutral', 'tired', 'stressed'],
      default: 'neutral'
    },
    after: {
      type: String,
      enum: ['excellent', 'good', 'neutral', 'tired', 'stressed'],
      default: 'good'
    }
  },
  notes: {
    type: String,
    maxlength: [1000, 'Notes cannot exceed 1000 characters'],
    trim: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for average speed (km/h)
activitySchema.virtual('averageSpeed').get(function() {
  if (!this.metrics.distance || !this.duration) return 0;
  return Math.round((this.metrics.distance / (this.duration / 60)) * 10) / 10;
});

// Virtual for calories per minute
activitySchema.virtual('caloriesPerMinute').get(function() {
  if (!this.metrics.calories || !this.duration) return 0;
  return Math.round((this.metrics.calories / this.duration) * 10) / 10;
});

// Virtual for like count
activitySchema.virtual('likeCount').get(function() {
  return this.likes.length;
});

// Virtual for comment count
activitySchema.virtual('commentCount').get(function() {
  return this.comments.length;
});

// Method to check if user liked this activity
activitySchema.methods.isLikedBy = function(userId) {
  return this.likes.some(like => like.user.toString() === userId.toString());
};

// Method to add like
activitySchema.methods.addLike = function(userId) {
  if (!this.isLikedBy(userId)) {
    this.likes.push({ user: userId });
  }
  return this.save();
};

// Method to remove like
activitySchema.methods.removeLike = function(userId) {
  this.likes = this.likes.filter(like => like.user.toString() !== userId.toString());
  return this.save();
};

// Method to add comment
activitySchema.methods.addComment = function(userId, text) {
  this.comments.push({ user: userId, text });
  return this.save();
};

// Static method to get user's recent activities
activitySchema.statics.getRecentActivities = function(userId, limit = 10) {
  return this.find({ user: userId })
    .sort({ startTime: -1 })
    .limit(limit)
    .populate('user', 'firstName lastName profilePicture');
};

// Static method to get activities by type
activitySchema.statics.getActivitiesByType = function(userId, type, limit = 10) {
  return this.find({ user: userId, type })
    .sort({ startTime: -1 })
    .limit(limit);
};

// Indexes for better performance
activitySchema.index({ user: 1, startTime: -1 });
activitySchema.index({ type: 1 });
activitySchema.index({ 'likes.user': 1 });
activitySchema.index({ createdAt: -1 });

module.exports = mongoose.model('Activity', activitySchema); 