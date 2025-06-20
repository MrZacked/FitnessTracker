# Zacked Fitness Tracker

A simple fitness tracking app I built to monitor workouts, goals, and progress.

## What it does
- Shows your stats in a clean dashboard
- Track different activities and workouts
- Works on mobile and desktop

## Built with
React, Node.js, MongoDB. 

## Getting started

### Easy way (with Docker)
If you have Docker installed:

```bash
git clone <your-repo>
cd ZackedFitnessTracker
docker-compose up
```

Then check it out at http://localhost:3000

### Manual setup
If you want to run it yourself:

**Frontend:**
```bash
npm install
npm start
```

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# edit the .env file with your stuff
npm start
```

You'll need MongoDB running too.

## Configuration

Copy `backend/.env.example` to `backend/.env` and fill in:
- Your MongoDB connection
- A secret key for authentication  
- Basic server settings

Check the .env.example file for what you need.


The frontend uses mock data when the backend isn't running, so you can mess around with the UI right away.

## API stuff

The backend has endpoints for:
- User signup/login
- Creating and managing activities
- Friend requests and social features

Basic REST API, nothing crazy.

## Notes

- The app works fine on its own with sample data
- Docker setup includes everything (database, backend, frontend)
- All the code is here, feel free to modify whatever
- Made this as a learning project

Built by Deniz Utku Ateş

MIT License
