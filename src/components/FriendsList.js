import React from 'react';
import './styles/FriendsList.css';
import { FaUserFriends, FaAngleRight } from "react-icons/fa";
import Selin from './Assets/Selin Balcı.jpeg';
import Cem from './Assets/Cem KaraBıyık.jpeg';
import Mehmet from './Assets/Mehmet Yılmaz.jpeg';
import Ahmet from './Assets/Ahmet Sonuç.jpeg';

const FriendsList = () => {
    const friends = [
        { name: "Selin Balcı", activity: "Morning Yoga", time: "15 min ago", image: Selin },
        { name: "Cem Karabıyık", activity: "Weight Training", time: "28 min ago", image: Cem },
        { name: "Mehmet Yılmaz", activity: "Evening Run", time: "41 min ago", image: Mehmet},
        { name: "Ahmet Sonuç", activity: "HIIT Workout", time: "52 min ago", image: Ahmet },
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
