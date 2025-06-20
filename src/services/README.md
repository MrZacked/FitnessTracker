# Mock API Service

This service provides mock fitness data for the ZackedFitnessTracker application using JSONPlaceholder as a working external API endpoint.

## Features

- **Real API Connection**: Uses JSONPlaceholder (https://jsonplaceholder.typicode.com) to simulate real API connectivity
- **Dynamic Data Generation**: Creates varied fitness data based on API responses
- **Fallback Support**: Graceful degradation to static data when API is unavailable
- **Multiple Endpoints**: Simulates different types of fitness data

## Available Methods

### `getFitnessData()`
Returns comprehensive fitness statistics including:
- Monthly step counts (12 months)
- Activity distribution (running, cycling, swimming, other)
- Total metrics (steps, calories, distance)

### `getUserStats()`
Returns user profile information:
- User name and email
- Total workouts and current streak
- Total hours and last active time

### `getActivities()`
Returns recent activity list:
- Activity type, duration, and calories
- Timestamps and titles
- Limited to 5 most recent activities

## Usage

```javascript
import MockApiService from '../services/mockApi';

// Get fitness data
const fitnessData = await MockApiService.getFitnessData();

// Get user stats
const userStats = await MockApiService.getUserStats();

// Get activities
const activities = await MockApiService.getActivities();
```

## Integration Status

✅ **Overview Component**: Chart data and statistics
✅ **ActivityCards Component**: Dynamic activity cards
✅ **DonutChart Component**: Activity distribution chart

## Error Handling

All methods include comprehensive error handling:
- Automatic fallback to static data
- Console logging for debugging
- Graceful degradation when external API is unavailable

## Network Status

The service logs connection status to the console:
- ✅ Success: "Mock API connected successfully"
- ❌ Error: Detailed error messages with fallback confirmation 