const { body, param, query } = require('express-validator');

// User validation rules
const userValidation = {
  register: [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
    body('firstName')
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('First name must be between 2 and 50 characters')
      .matches(/^[a-zA-Z\s]+$/)
      .withMessage('First name can only contain letters and spaces'),
    body('lastName')
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Last name must be between 2 and 50 characters')
      .matches(/^[a-zA-Z\s]+$/)
      .withMessage('Last name can only contain letters and spaces')
  ],

  login: [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email'),
    body('password')
      .notEmpty()
      .withMessage('Password is required')
  ],

  updateProfile: [
    body('firstName')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('First name must be between 2 and 50 characters')
      .matches(/^[a-zA-Z\s]+$/)
      .withMessage('First name can only contain letters and spaces'),
    body('lastName')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Last name must be between 2 and 50 characters')
      .matches(/^[a-zA-Z\s]+$/)
      .withMessage('Last name can only contain letters and spaces'),
    body('dateOfBirth')
      .optional()
      .isISO8601()
      .withMessage('Date of birth must be a valid date')
      .custom((value) => {
        const birthDate = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 13 || age > 120) {
          throw new Error('Age must be between 13 and 120 years');
        }
        return true;
      }),
    body('gender')
      .optional()
      .isIn(['male', 'female', 'other', 'prefer-not-to-say'])
      .withMessage('Gender must be one of: male, female, other, prefer-not-to-say'),
    body('height')
      .optional()
      .isNumeric()
      .isFloat({ min: 50, max: 300 })
      .withMessage('Height must be between 50 and 300 cm'),
    body('weight')
      .optional()
      .isNumeric()
      .isFloat({ min: 20, max: 500 })
      .withMessage('Weight must be between 20 and 500 kg'),
    body('fitnessGoals.dailySteps')
      .optional()
      .isInt({ min: 1000, max: 100000 })
      .withMessage('Daily steps goal must be between 1,000 and 100,000'),
    body('fitnessGoals.weeklyWorkouts')
      .optional()
      .isInt({ min: 1, max: 14 })
      .withMessage('Weekly workouts goal must be between 1 and 14'),
    body('fitnessGoals.targetWeight')
      .optional()
      .isNumeric()
      .isFloat({ min: 20, max: 500 })
      .withMessage('Target weight must be between 20 and 500 kg'),
    body('privacy.profileVisibility')
      .optional()
      .isIn(['public', 'friends', 'private'])
      .withMessage('Profile visibility must be one of: public, friends, private')
  ],

  changePassword: [
    body('currentPassword')
      .notEmpty()
      .withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('New password must be at least 6 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .withMessage('New password must contain at least one uppercase letter, one lowercase letter, and one number')
  ]
};

// Activity validation rules
const activityValidation = {
  create: [
    body('type')
      .isIn([
        'running', 'walking', 'cycling', 'swimming', 'gym', 'yoga', 
        'hiking', 'dancing', 'sports', 'stretching', 'strength-training',
        'cardio', 'treadmill', 'skipping', 'jogging', 'sprint'
      ])
      .withMessage('Invalid activity type'),
    body('title')
      .trim()
      .isLength({ min: 3, max: 100 })
      .withMessage('Title must be between 3 and 100 characters'),
    body('startTime')
      .isISO8601()
      .withMessage('Start time must be a valid date')
      .custom((value) => {
        const startTime = new Date(value);
        const now = new Date();
        if (startTime > now) {
          throw new Error('Start time cannot be in the future');
        }
        return true;
      }),
    body('duration')
      .isInt({ min: 1, max: 1440 })
      .withMessage('Duration must be between 1 and 1440 minutes (24 hours)'),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 500 })
      .withMessage('Description cannot exceed 500 characters'),
    body('metrics.steps')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Steps must be a non-negative number'),
    body('metrics.distance')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Distance must be a non-negative number'),
    body('metrics.calories')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Calories must be a non-negative number'),
    body('difficulty')
      .optional()
      .isIn(['easy', 'moderate', 'hard', 'extreme'])
      .withMessage('Difficulty must be one of: easy, moderate, hard, extreme'),
    body('isPublic')
      .optional()
      .isBoolean()
      .withMessage('isPublic must be a boolean value')
  ],

  update: [
    body('title')
      .optional()
      .trim()
      .isLength({ min: 3, max: 100 })
      .withMessage('Title must be between 3 and 100 characters'),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 500 })
      .withMessage('Description cannot exceed 500 characters'),
    body('metrics.steps')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Steps must be a non-negative number'),
    body('metrics.distance')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Distance must be a non-negative number'),
    body('metrics.calories')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Calories must be a non-negative number'),
    body('difficulty')
      .optional()
      .isIn(['easy', 'moderate', 'hard', 'extreme'])
      .withMessage('Difficulty must be one of: easy, moderate, hard, extreme'),
    body('isPublic')
      .optional()
      .isBoolean()
      .withMessage('isPublic must be a boolean value')
  ],

  addComment: [
    body('text')
      .trim()
      .isLength({ min: 1, max: 300 })
      .withMessage('Comment must be between 1 and 300 characters')
  ]
};

// Friend validation rules
const friendValidation = {
  sendRequest: [
    body('friendId')
      .isMongoId()
      .withMessage('Valid friend ID is required')
  ]
};

// Common parameter validations
const paramValidation = {
  mongoId: [
    param('id')
      .isMongoId()
      .withMessage('Invalid ID format')
  ],
  
  userId: [
    param('userId')
      .isMongoId()
      .withMessage('Invalid user ID format')
  ]
};

// Query validations
const queryValidation = {
  pagination: [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100')
  ],

  dateRange: [
    query('startDate')
      .optional()
      .isISO8601()
      .withMessage('Start date must be a valid date'),
    query('endDate')
      .optional()
      .isISO8601()
      .withMessage('End date must be a valid date')
      .custom((value, { req }) => {
        if (req.query.startDate && value) {
          const startDate = new Date(req.query.startDate);
          const endDate = new Date(value);
          if (endDate <= startDate) {
            throw new Error('End date must be after start date');
          }
        }
        return true;
      })
  ],

  activityStats: [
    query('period')
      .optional()
      .isIn(['week', 'month', 'year'])
      .withMessage('Period must be one of: week, month, year')
  ]
};

module.exports = {
  userValidation,
  activityValidation,
  friendValidation,
  paramValidation,
  queryValidation
}; 