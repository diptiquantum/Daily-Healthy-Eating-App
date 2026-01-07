import React, { useState } from 'react';

const HealthInput = ({ onSearch, onDietChange }) => {
    const [input, setInput] = useState('');
    const [diet, setDiet] = useState('all'); // 'all', 'veg', 'non-veg'

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onSearch(input.toLowerCase());
        }
    };

    const handleDietChange = (newDiet) => {
        setDiet(newDiet);
        onDietChange(newDiet);
    };

    const commonIssues = ["Pregnancy_General", "PCOS", "Weight_Gain", "Piles_Care"];

    return (
        <div className="health-input-container">
            <h2 className="health-title">Nourish Your Journey</h2>
            <p className="health-subtitle">Select your stage or symptom to find the perfect meal for you & baby.</p>

            <div className="diet-toggle-container">
                <span className="diet-label">My Preference:</span>
                <div className="diet-buttons">
                    <button
                        className={`diet-btn ${diet === 'all' ? 'active' : ''}`}
                        onClick={() => handleDietChange('all')}
                    >
                        All
                    </button>
                    <button
                        className={`diet-btn ${diet === 'veg' ? 'active' : ''}`}
                        onClick={() => handleDietChange('veg')}
                    >
                        Veg
                    </button>
                    <button
                        className={`diet-btn ${diet === 'non-veg' ? 'active' : ''}`}
                        onClick={() => handleDietChange('non-veg')}
                    >
                        Non-Veg
                    </button>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="search-form">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="e.g. Morning Sickness, Trimester 2, Anemia..."
                    className="health-search-input"
                />
                <button type="submit" className="search-btn">
                    Find Meals
                </button>
            </form>

            <div className="quick-tags">
                <span>Quick Select:</span>
                {commonIssues.map(issue => (
                    <button
                        key={issue}
                        className="tag-btn"
                        onClick={() => {
                            const searchTerm = issue.toLowerCase();
                            setInput(issue.replace('_', ' '));
                            onSearch(searchTerm);
                        }}
                    >
                        {issue.replace('_', ' ')}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default HealthInput;
