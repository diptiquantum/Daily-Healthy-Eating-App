import React, { useState, useCallback } from 'react';
import { meals, healthConditions } from './data/meals';
import MealCard from './components/MealCard';
import HealthInput from './components/HealthInput';
import WeeklyPlan from './components/WeeklyPlan';

function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [recommendation, setRecommendation] = useState(null);
  const [viewMode, setViewMode] = useState('daily'); // 'daily' or 'weekly'
  const [weeklyPlan, setWeeklyPlan] = useState(null);

  const [dietaryPreference, setDietaryPreference] = useState('all');

  // Function to generate a weekly plan based on a list of meals
  const generateWeeklyPlan = useCallback((mealSource) => {
    // 1. Separate available meals by category
    const available = {
      breakfast: mealSource.filter(m => meals.breakfast.some(x => x.id === m.id) || m.id <= 2 || m.id === 9).length > 0
        ? mealSource.filter(m => meals.breakfast.some(x => x.id === m.id))
        : meals.breakfast.filter(m => dietaryPreference === 'all' || m.type === dietaryPreference),

      lunch: mealSource.filter(m => meals.lunch.some(x => x.id === m.id)).length > 0
        ? mealSource.filter(m => meals.lunch.some(x => x.id === m.id))
        : meals.lunch.filter(m => dietaryPreference === 'all' || m.type === dietaryPreference),

      snacks: mealSource.filter(m => meals.snacks.some(x => x.id === m.id)).length > 0
        ? mealSource.filter(m => meals.snacks.some(x => x.id === m.id))
        : meals.snacks.filter(m => dietaryPreference === 'all' || m.type === dietaryPreference),

      dinner: mealSource.filter(m => meals.dinner.some(x => x.id === m.id)).length > 0
        ? mealSource.filter(m => meals.dinner.some(x => x.id === m.id))
        : meals.dinner.filter(m => dietaryPreference === 'all' || m.type === dietaryPreference),
    };

    // Helper to pick random meal
    const pick = (arr) => {
      if (!arr || arr.length === 0) return null;
      return arr[Math.floor(Math.random() * arr.length)];
    }

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const newPlan = {};

    days.forEach(day => {
      newPlan[day] = {
        breakfast: pick(available.breakfast),
        lunch: pick(available.lunch),
        snacks: pick(available.snacks),
        dinner: pick(available.dinner)
      };
    });

    setWeeklyPlan(newPlan);
  }, [dietaryPreference]);

  // No useEffect for generation to avoid lint errors.

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    if (mode === 'weekly') {
      if (recommendation) {
        generateWeeklyPlan(recommendation.results);
      } else {
        const allMeals = [
          ...meals.breakfast,
          ...meals.lunch,
          ...meals.snacks,
          ...meals.dinner
        ];
        const dietFiltered = allMeals.filter(m => dietaryPreference === 'all' || m.type === dietaryPreference);
        generateWeeklyPlan(dietFiltered);
      }
    }
  };

  const handleDietChange = (preference) => {
    setDietaryPreference(preference);

    let currentMeals = [];

    if (recommendation) {
      // Re-filter existing recommendation
      const condition = recommendation.query;
      const targetTags = healthConditions[condition];
      const allMeals = [
        ...meals.breakfast,
        ...meals.lunch,
        ...meals.snacks,
        ...meals.dinner
      ];

      const filtered = allMeals.filter(meal => {
        const matchesHealth = meal.healthTags && meal.healthTags.some(tag => targetTags.includes(tag));
        const matchesDiet = preference === 'all' || meal.type === preference;
        return matchesHealth && matchesDiet;
      });

      setRecommendation({
        query: condition,
        results: filtered
      });
      currentMeals = filtered;
    } else {
      const allMeals = [
        ...meals.breakfast,
        ...meals.lunch,
        ...meals.snacks,
        ...meals.dinner
      ];
      currentMeals = allMeals.filter(m => preference === 'all' || m.type === preference);
    }

    if (viewMode === 'weekly') {
      generateWeeklyPlan(currentMeals);
    }
  };

  const handleHealthSearch = (condition) => {
    const conditionKey = Object.keys(healthConditions).find(k => condition.includes(k));

    if (conditionKey) {
      const targetTags = healthConditions[conditionKey];
      const allMeals = [
        ...meals.breakfast,
        ...meals.lunch,
        ...meals.snacks,
        ...meals.dinner
      ];

      const filtered = allMeals.filter(meal => {
        const matchesHealth = meal.healthTags && meal.healthTags.some(tag => targetTags.includes(tag));
        const matchesDiet = dietaryPreference === 'all' || meal.type === dietaryPreference;
        return matchesHealth && matchesDiet;
      });

      setRecommendation({
        query: conditionKey,
        results: filtered
      });

      setActiveTab('recommended');
      // If we are already in weekly mode, the useEffect will pick this up via recommendation change
    } else {
      alert("We don't have a specific plan for that yet, but try our general healthy meals!");
    }
  };

  const clearRecommendation = () => {
    setRecommendation(null);
    setActiveTab('all');
    // We stay in the current viewMode, just clear the specific recommendation filter
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nourish<span className="highlight">Her</span></h1>
        <p className="tagline">Healthy Eating for Mums-to-be & Women</p>
      </header>



      <HealthInput onSearch={handleHealthSearch} onDietChange={handleDietChange} />

      <div className="view-controls">
        <div className="view-toggles">
          <button
            className={`view-btn ${viewMode === 'daily' ? 'active' : ''}`}
            onClick={() => handleViewModeChange('daily')}
          >
            Daily Meals
          </button>
          <button
            className={`view-btn ${viewMode === 'weekly' ? 'active' : ''}`}
            onClick={() => handleViewModeChange('weekly')}
          >
            Weekly Schedule
          </button>
        </div>

        {recommendation && (
          <div className="recommendation-info">
            <h3>Showing results for: <strong>{recommendation.query.replace(/_/g, ' ')}</strong></h3>
            <button className="clear-btn" onClick={clearRecommendation}>Clear Search</button>
          </div>
        )}
      </div>

      {/* Only show nav if NOT in recommendation mode AND in Daily view */}
      {!recommendation && viewMode === 'daily' && (
        <nav className="meal-nav">
          <button
            className={`nav-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Day
          </button>
          {Object.keys(meals).map((key) => (
            <button
              key={key}
              className={`nav-btn ${activeTab === key ? 'active' : ''}`}
              onClick={() => setActiveTab(key)}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </nav>
      )}

      <main className="meal-sections">
        {viewMode === 'weekly' ? (
          <WeeklyPlan plan={weeklyPlan} />
        ) : recommendation ? (
          <section className="meal-category">
            <div className="meal-grid">
              {recommendation.results.length > 0 ? (
                recommendation.results.map(meal => <MealCard key={meal.id} meal={meal} />)
              ) : (
                <p>No specific matches found for this diet/health combo.</p>
              )}
            </div>
          </section>
        ) : (
          Object.entries(meals).map(([category, categoryMeals]) => {
            if (activeTab !== 'all' && activeTab !== category) return null;

            // Implement Diet Filter for Daily View
            const displayMeals = categoryMeals.filter(m => dietaryPreference === 'all' || m.type === dietaryPreference);

            if (displayMeals.length === 0) return null;

            return (
              <section key={category} className="meal-category">
                <h2 className="category-title">{category.charAt(0).toUpperCase() + category.slice(1)}</h2>
                <div className="meal-grid">
                  {displayMeals.map((meal) => (
                    <MealCard key={meal.id} meal={meal} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </main>


    </div>
  );
}

export default App;
