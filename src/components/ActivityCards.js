import React, { useState, useEffect } from 'react';
import { FaBiking, FaRunning, FaWalking, FaDumbbell, FaYinYang } from 'react-icons/fa';
import MockApiService from '../services/mockApi';
import './styles/ActivityCards.css';

const ActivityCards = () => {
    const [activities, setActivities] = useState([
        { name: "Weekly Cycling", progress: 67, goal: "45 km / week", current: "30/45 km", daysLeft: 4, icon: <FaBiking /> },
        { name: "Distance Runner", progress: 42, goal: "25 km / month", current: "10.5/25 km", daysLeft: 12, icon: <FaRunning /> },
        { name: "Step Counter", progress: 78, goal: "8000 steps / day", current: "6240/8000 steps", daysLeft: 1, icon: <FaWalking /> },
    ]);

    const getActivityIcon = (type) => {
        const lowerType = type.toLowerCase();
        if (lowerType.includes('run')) return <FaRunning />;
        if (lowerType.includes('bike') || lowerType.includes('cycl')) return <FaBiking />;
        if (lowerType.includes('walk') || lowerType.includes('step')) return <FaWalking />;
        if (lowerType.includes('weight') || lowerType.includes('strength')) return <FaDumbbell />;
        if (lowerType.includes('yoga') || lowerType.includes('flex')) return <FaYinYang />;
        return <FaRunning />;
    };

    useEffect(() => {
        const loadActivities = async () => {
            try {
                const apiActivities = await MockApiService.getActivities();
                
                // List of believable English activity names
                const englishNames = [
                    'Morning Run',
                    'City Bike Ride',
                    'Lap Swimming',
                    'Strength Circuit',
                    'Yoga Flow',
                    'Trail Hike',
                    'Rowing Session',
                    'Pilates Class',
                    'Interval Sprints',
                    'Boxing Workout'
                ];
                
                const formattedActivities = apiActivities.slice(0, 3).map((activity, index) => {
                    const progress = Math.min(Math.floor(Math.random() * 80) + 20, 100);
                    const goalValue = activity.duration * 2;
                    const currentValue = Math.floor(goalValue * (progress / 100));
                    // Use a believable English name based on type or fallback to the list
                    let name = '';
                    if (activity.type.toLowerCase().includes('run')) name = 'Morning Run';
                    else if (activity.type.toLowerCase().includes('bike')) name = 'City Bike Ride';
                    else if (activity.type.toLowerCase().includes('pool')) name = 'Lap Swimming';
                    else if (activity.type.toLowerCase().includes('strength')) name = 'Strength Circuit';
                    else if (activity.type.toLowerCase().includes('flex')) name = 'Yoga Flow';
                    else name = englishNames[index % englishNames.length];
                    return {
                        name,
                        progress: progress,
                        goal: `${goalValue} ${activity.type.toLowerCase().includes('run') || activity.type.toLowerCase().includes('bike') ? 'km' : activity.type.toLowerCase().includes('pool') ? 'laps' : 'reps'} / week`,
                        current: `${currentValue}/${goalValue} ${activity.type.toLowerCase().includes('run') || activity.type.toLowerCase().includes('bike') ? 'km' : activity.type.toLowerCase().includes('pool') ? 'laps' : 'reps'}`,
                        daysLeft: Math.floor(Math.random() * 20) + 1,
                        icon: getActivityIcon(activity.type)
                    };
                });
                
                setActivities(formattedActivities);
            } catch (error) {
                console.error('Failed to load activities:', error);
                // Keep default activities as fallback
            }
        };

        loadActivities();
    }, []);

    return (
        <div className="activity-cards">
            {activities.map((activity, index) => (
                <div className="activity-card" key={index}>
                    <div className="activity-header">
                        <div className="activity-icon">{activity.icon}</div>
                        <div className="activity-name">{activity.name}</div>
                    </div>
                    <div className="activity-info">
                        <div className="activity-details">Goal: {activity.goal}</div>
                        <div className="progress-header">
                            <span className="progress-label">Progress</span>
                            <span className="progress-percent">{activity.progress}%</span>
                        </div>
                        <div className="progress-bar">
                            <div className="progress" style={{ width: `${activity.progress}%` }}></div>
                        </div>
                        <div className="current-progress">
                            <span>{activity.current}</span>
                            <span className="days-left">{activity.daysLeft} days left</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ActivityCards;
