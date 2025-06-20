import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import MockApiService from '../services/mockApi';
import './styles/Overview.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const Overview = () => {
    const [data, setData] = useState({
        labels: [],
        datasets: [
            {
                label: 'Steps',
                data: [],
                backgroundColor: 'rgba(106, 76, 147, 0.2)',
                borderColor: '#6a4c93',
                borderWidth: 2,
                pointBackgroundColor: '#ff6f61',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#ff6f61',
                pointHoverBorderColor: '#fff',
                fill: true,
            },
        ],
    });
    
    const [stats, setStats] = useState({
        totalTime: 892,
        totalSteps: 12847,
        target: 15000,
        month: 'Dec'
    });

    useEffect(() => {
        const loadData = async () => {
            try {
                const fitnessData = await MockApiService.getFitnessData();
                
                setData({
                    labels: fitnessData.months,
                    datasets: [
                        {
                            label: 'Steps',
                            data: fitnessData.steps,
                            backgroundColor: 'rgba(106, 76, 147, 0.2)',
                            borderColor: '#6a4c93',
                            borderWidth: 2,
                            pointBackgroundColor: '#ff6f61',
                            pointBorderColor: '#fff',
                            pointHoverBackgroundColor: '#ff6f61',
                            pointHoverBorderColor: '#fff',
                            fill: true,
                        },
                    ],
                });

                // Update stats with API data
                setStats({
                    totalTime: Math.floor(fitnessData.totalDistance * 8.5), // hours
                    totalSteps: fitnessData.totalSteps,
                    target: Math.floor(fitnessData.totalSteps * 1.1), // 10% above current
                    month: 'May'
                });

            } catch (error) {
                console.error('Failed to load fitness data:', error);
                // Keep default fallback data
            }
        };

        loadData();
    }, []);

    const options = {
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                },
                ticks: {
                    color: '#fff',
                },
            },
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                },
                ticks: {
                    color: '#fff',
                },
            },
        },
        plugins: {
            legend: {
                display: false,
            },
        },
        elements: {
            line: {
                tension: 0.4,
            },
        },
    };

    return (
        <div className="overview">
            <h2>Overview</h2>
            <div className="overview-content">
                <div className="stats">
                    <div className="stat">
                        <h3>Active Hours</h3>
                        <div className="progress-bar">
                            <div className="progress" style={{ width: '89%' }}></div>
                        </div>
                        <div className="details">
                            <span>{stats.totalTime.toLocaleString()} Hrs</span>
                            <span>{stats.month}</span>
                        </div>
                    </div>
                    <div className="stat">
                        <h3>Daily Steps</h3>
                        <div className="progress-bar">
                            <div className="progress" style={{ width: `${Math.min((stats.totalSteps / stats.target) * 100, 100)}%` }}></div>
                        </div>
                        <div className="details">
                            <span>{stats.totalSteps.toLocaleString()}</span>
                            <span>{stats.month}</span>
                        </div>
                    </div>
                    <div className="stat">
                        <h3>Monthly Goal</h3>
                        <div className="progress-bar">
                            <div className="progress" style={{ width: `${(stats.totalSteps / stats.target) * 100}%` }}></div>
                        </div>
                        <div className="details">
                            <span>{stats.target.toLocaleString()}</span>
                            <span>{stats.month}</span>
                        </div>
                    </div>
                </div>
                <div className="chart">
                    <Line data={data} options={options} />
                </div>
            </div>
        </div>
    );
};

export default Overview;
