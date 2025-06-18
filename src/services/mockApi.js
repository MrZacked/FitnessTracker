// Mock API service for fitness data
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

class MockApiService {
    static async getFitnessData() {
        try {
            // Use JSONPlaceholder as a working endpoint to simulate API connection
            const response = await fetch(`${API_BASE_URL}/posts/1`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const apiData = await response.json();
            console.log('✅ Mock API connected successfully:', apiData.title);
            
            // Generate mock fitness data based on API response
            return {
                months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                steps: [
                    3000 + (apiData.id * 100), 
                    5000 + (apiData.userId * 150), 
                    7000 + (apiData.id * 200), 
                    9000 + (apiData.userId * 100), 
                    8000 + (apiData.id * 150), 
                    10000 + (apiData.userId * 200), 
                    12000 + (apiData.id * 100), 
                    14000 + (apiData.userId * 150), 
                    13000 + (apiData.id * 200), 
                    15000 + (apiData.userId * 100), 
                    16000 + (apiData.id * 150), 
                    17000 + (apiData.userId * 200)
                ],
                activities: {
                    running: 38,
                    cycling: 25,
                    swimming: 20,
                    other: 17
                },
                totalSteps: 156789,
                totalCalories: 3248,
                totalDistance: 127.6
            };
        } catch (error) {
            console.error('Mock API error:', error);
            // Return fallback data
            return {
                months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                steps: [3000, 5000, 7000, 9000, 8000, 10000, 12000, 14000, 13000, 15000, 16000, 17000],
                activities: {
                    running: 40,
                    cycling: 35,
                    swimming: 15,
                    other: 10
                },
                totalSteps: 120000,
                totalCalories: 2650,
                totalDistance: 85.2
            };
        }
    }

    static async getUserStats() {
        try {
            const response = await fetch(`${API_BASE_URL}/users/1`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const userData = await response.json();
            
            return {
                name: userData.name,
                email: userData.email,
                totalWorkouts: 48,
                currentStreak: 7,
                totalHours: 156,
                lastActive: new Date().toISOString()
            };
        } catch (error) {
            console.error('User stats API error:', error);
            return {
                name: 'Deniz Utku Ateş',
                email: 'deniz@fitnessapp.com',
                totalWorkouts: 67,
                currentStreak: 12,
                totalHours: 248,
                lastActive: new Date().toISOString()
            };
        }
    }

    static async getActivities() {
        try {
            const response = await fetch(`${API_BASE_URL}/posts`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const posts = await response.json();
            
            // Transform posts into mock activities
            return posts.slice(0, 5).map((post, index) => ({
                id: post.id,
                type: ['Morning Run', 'Bike Ride', 'Pool Session', 'Strength Training', 'Flexibility'][index % 5],
                duration: 25 + (post.id * 3),
                calories: 180 + (post.userId * 35),
                date: new Date(Date.now() - (index * 24 * 60 * 60 * 1000)).toISOString(),
                title: post.title.slice(0, 25) + (post.title.length > 25 ? '...' : '')
            }));
        } catch (error) {
            console.error('Activities API error:', error);
            return [
                {
                    id: 1,
                    type: 'Morning Run',
                    duration: 38,
                    calories: 285,
                    date: new Date().toISOString(),
                    title: 'Neighborhood Circuit'
                },
                {
                    id: 2,
                    type: 'Bike Ride',
                    duration: 52,
                    calories: 368,
                    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
                    title: 'City Trail Adventure'
                },
                {
                    id: 3,
                    type: 'Pool Session',
                    duration: 35,
                    calories: 312,
                    date: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
                    title: 'Lap Swimming'
                }
            ];
        }
    }
}

export default MockApiService; 