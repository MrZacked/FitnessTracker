# ZackedFitnessTracker Backend API

A professional Node.js/Express backend API for the ZackedFitnessTracker fitness tracking application.

## 🚀 Features

### Authentication & User Management
- JWT-based authentication
- User registration and login
- Profile management with privacy settings
- Password change and account deactivation
- User statistics and progress tracking

### Activity Tracking
- Create, read, update, delete fitness activities
- Comprehensive activity metrics (steps, distance, calories, heart rate)
- Activity comments and likes (social features)
- Activity statistics and analytics
- Activity feed for friends

### Social Features
- Friend system with requests
- User search functionality
- Privacy controls
- Activity sharing and interactions

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security middleware
- **cors** - Cross-origin resource sharing

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## ⚡ Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/zacked-fitness-tracker
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   BCRYPT_ROUNDS=12
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on your system

4. **Start the server**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

5. **API Health Check**
   Visit: http://localhost:5000/api/health

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/auth/register` | Register new user | Public |
| POST | `/auth/login` | Login user | Public |
| GET | `/auth/me` | Get current user profile | Private |
| PUT | `/auth/profile` | Update user profile | Private |
| PUT | `/auth/change-password` | Change password | Private |
| GET | `/auth/stats` | Get user statistics | Private |
| PUT | `/auth/deactivate` | Deactivate account | Private |

### Activity Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/activities` | Create new activity | Private |
| GET | `/activities` | Get user's activities | Private |
| GET | `/activities/:id` | Get single activity | Private |
| PUT | `/activities/:id` | Update activity | Private |
| DELETE | `/activities/:id` | Delete activity | Private |
| POST | `/activities/:id/like` | Like/unlike activity | Private |
| POST | `/activities/:id/comments` | Add comment | Private |
| GET | `/activities/stats` | Get activity statistics | Private |
| GET | `/activities/feed` | Get friends' activities | Private |

### Friend Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/friends` | Get friends list | Private |
| GET | `/friends/requests` | Get friend requests | Private |
| GET | `/friends/search` | Search users | Private |
| POST | `/friends/request` | Send friend request | Private |
| PUT | `/friends/accept/:userId` | Accept friend request | Private |
| PUT | `/friends/reject/:userId` | Reject friend request | Private |
| DELETE | `/friends/:userId` | Remove friend | Private |

### User Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/users/:userId` | Get user profile | Public/Private |

## 🔐 Authentication

All private endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 📝 Request/Response Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123",
  "firstName": "John",
  "lastName": "Doe"
}
```

### Create Activity
```bash
POST /api/activities
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "running",
  "title": "Morning Run",
  "startTime": "2024-01-15T07:00:00Z",
  "duration": 30,
  "metrics": {
    "distance": 5.2,
    "calories": 300,
    "steps": 6500
  },
  "description": "Great morning run in the park"
}
```

## 🗄️ Database Models

### User Model
- Authentication (email, password)
- Profile information (name, DOB, height, weight)
- Fitness goals and preferences
- Stats tracking
- Friends and privacy settings

### Activity Model
- Activity details (type, title, description)
- Time and duration tracking
- Performance metrics
- Location and weather data
- Social features (likes, comments)

## 🛡️ Security Features

- JWT authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting
- CORS protection
- Helmet security headers
- MongoDB injection protection

## 🧪 Testing

Health check endpoint:
```bash
GET /api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "ZackedFitnessTracker API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🚀 Deployment

1. Set environment variables for production
2. Use a production MongoDB instance
3. Set `NODE_ENV=production`
4. Use a process manager like PM2
5. Set up reverse proxy with Nginx

## 📄 License

MIT License - see LICENSE file for details.

## 👨‍💻 Author

Deniz Utku Ateş 