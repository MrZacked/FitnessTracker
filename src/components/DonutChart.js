import React, { useState, useEffect } from 'react';
import { Doughnut } from 'react-chartjs-2';
import MockApiService from '../services/mockApi';

const DonutChart = () => {
    const [data, setData] = useState({
        labels: ['Cardio Training', 'Bike Workouts', 'Aqua Fitness', 'Mixed Activities'],
        datasets: [
            {
                data: [38, 25, 20, 17],
                backgroundColor: ['#00b894', '#fdcb6e', '#e17055', '#6c5ce7'],
                hoverBackgroundColor: ['#00b894', '#fdcb6e', '#e17055', '#6c5ce7'],
            },
        ],
    });

    useEffect(() => {
        const loadActivityData = async () => {
            try {
                const fitnessData = await MockApiService.getFitnessData();
                
                setData({
                    labels: ['Cardio Training', 'Bike Workouts', 'Aqua Fitness', 'Mixed Activities'],
                    datasets: [
                        {
                            data: [
                                fitnessData.activities.running,
                                fitnessData.activities.cycling,
                                fitnessData.activities.swimming,
                                fitnessData.activities.other
                            ],
                            backgroundColor: ['#00b894', '#fdcb6e', '#e17055', '#6c5ce7'],
                            hoverBackgroundColor: ['#00b894', '#fdcb6e', '#e17055', '#6c5ce7'],
                        },
                    ],
                });
            } catch (error) {
                console.error('Failed to load activity distribution:', error);
                // Keep default data as fallback
            }
        };

        loadActivityData();
    }, []);

    const options = {
        cutoutPercentage: 60,
        plugins: {
            legend: {
                display: true,
                position: 'right',
            },
        },
    };

    return (
        <div style={{ width: '100%', height: '300px' }}>
            <Doughnut data={data} options={options} />
        </div>
    );
};

export default DonutChart;
