// MongoDB initialization script for ZackedFitnessTracker
// This script runs when the MongoDB container starts for the first time

db = db.getSiblingDB('zacked_fitness_tracker');

// Create collections with initial indexes
db.createCollection('users');
db.createCollection('activities');

// Create indexes for users collection
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "username": 1 }, { unique: true });
db.users.createIndex({ "createdAt": -1 });

// Create indexes for activities collection
db.activities.createIndex({ "userId": 1 });
db.activities.createIndex({ "date": -1 });
db.activities.createIndex({ "type": 1 });
db.activities.createIndex({ "userId": 1, "date": -1 });

print("✅ ZackedFitnessTracker database initialized successfully!");
print("📊 Created collections: users, activities");
print("🔍 Created indexes for optimal performance");
print("👤 Database ready for user: Deniz Utku Ateş"); 