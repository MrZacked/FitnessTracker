import React from 'react';
import './styles/FriendsList.css';
import { FaUserFriends, FaAngleRight } from "react-icons/fa";
import profile2 from './Assets/profile2.jpeg';
import profile3 from './Assets/profile3.jpeg';
import profile4 from './Assets/profile4.jpeg';
import profile5 from './Assets/profile5.jpeg';

const FriendsList = () => {
    const friends = [
        { name: "Sarah Johnson", activity: "Morning Yoga", time: "15 min ago", image: profile2 },
        { name: "Mike Chen", activity: "Weight Training", time: "28 min ago", image: profile3 },
        { name: "Alex Rodriguez", activity: "Evening Run", time: "41 min ago", image: profile4},
        { name: "Jordan Smith", activity: "HIIT Workout", time: "52 min ago", image: profile5 },
    ];

    return (
        <div className="friends-list">
            <div className="header-section">
                <h2><FaUserFriends /> Friends</h2>
                <button className="view-all-button">View All <FaAngleRight /></button>
            </div>
            <div className="activity-tabs">
                <button className="active">Activities</button>
                <button>Online</button>
            </div>
            <ul>
                {friends.map((friend, index) => (
                    <li key={index}>
                        <img className="friend-image" src={friend.image} alt={friend.name} />
                        <div className="friend-info">
                            <span className="friend-name">{friend.name}</span>
                            <span className="friend-activity">{friend.activity}</span>
                            <span className="friend-time">{friend.time}</span>
                        </div>
                    </li>
                ))}
            </ul>
            <div className="fitness-progress">
                <h2>Progress</h2>
                <div className="progress-chart">
                    <div className="chart-circle">
                        <div className="chart-segment stretching"></div>
                        <div className="chart-segment cardio"></div>
                        <div className="chart-segment treadmill"></div>
                        <div className="chart-segment strength"></div>
                        <div className="chart-center">
                        </div>
                    </div>
                    <ul className="progress-details">
                        <li><span className="dot cardio-dot"></span>Cardio | 42 hrs</li>
                        <li><span className="dot stretching-dot"></span>Flexibility | 28 hrs</li>
                        <li><span className="dot treadmill-dot"></span>Endurance | 35 hrs</li>
                        <li><span className="dot strength-dot"></span>Power | 26 hrs</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default FriendsList;
