import React from 'react';

const MealCard = ({ meal }) => {
    return (
        <div className="meal-card">
            <div className="meal-image-container">
                <img src={meal.image} alt={meal.name} className="meal-image" loading="lazy" />
                <span className="meal-tag cost">{meal.cost} Cost</span>
                <span className="meal-tag energy">{meal.energy} Energy</span>
            </div>
            <div className="meal-content">
                <h3>{meal.name}</h3>
                <p className="meal-description">{meal.description}</p>
                <div className="meal-ingredients">
                    <strong>Ingredients:</strong>
                    <ul>
                        {meal.ingredients.map((ing, index) => (
                            <li key={index}>{ing}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default MealCard;
