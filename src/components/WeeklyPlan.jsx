import React from 'react';
import MealCard from './MealCard';

const WeeklyPlan = ({ plan }) => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    const timings = {
        breakfast: "8:00 AM",
        lunch: "1:00 PM",
        snacks: "4:30 PM",
        dinner: "8:00 PM"
    };

    if (!plan) return <p>Loading plan...</p>;

    return (
        <div className="weekly-plan-container">
            <h2 className="section-title">Your 7-Day Health Schedule</h2>
            <div className="week-grid">
                {days.map(day => (
                    <div key={day} className="day-card">
                        <h3 className="day-header">{day}</h3>
                        <div className="day-meals">
                            {Object.entries(plan[day] || {}).map(([type, meal]) => (
                                <div key={type} className="day-meal-slot">
                                    <div className="slot-time">
                                        <span className="type-label">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                                        <span className="time-label">{timings[type]}</span>
                                    </div>
                                    {meal ? (
                                        <div className="mini-meal-card">
                                            <img src={meal.image} alt={meal.name} className="mini-meal-img" />
                                            <div className="mini-meal-info">
                                                <h4>{meal.name}</h4>
                                                <span className="mini-tag">{meal.cost} Cost</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="no-meal">Rest / Water</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeeklyPlan;
