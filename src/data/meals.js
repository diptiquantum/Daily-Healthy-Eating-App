export const meals = {
    breakfast: [
        {
            id: 1,
            name: "Morning Power Oats (Folic Boost)",
            description: "Fortified oats with berries. Rich in Folic Acid for baby's development.",
            cost: "Low",
            energy: "High",
            ingredients: ["Oats", "Strawberries", "Walnuts", "Milk/Soy Milk"],
            image: "/images/morning_power_oats.png",
            healthTags: ["folic_acid", "fiber_rich", "morning_sickness_relief", "weight_loss", "piles_relief"],
            type: "veg"
        },
        {
            id: 2,
            name: "Sprouted Moong & Pomegranate",
            description: "Protein and Iron combo to fight anemia. Low GI for PCOS.",
            cost: "Very Low",
            energy: "High",
            ingredients: ["Soaked Moong", "Pomegranate Seeds", "Lemon", "Mild Spices"],
            image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?q=80&w=800&auto=format&fit=crop",
            healthTags: ["high_protein", "iron_rich", "anemia_friendly", "pregnancy_safe", "pcos_friendly", "weight_loss"],
            type: "veg"
        },
        {
            id: 9,
            name: "Ginger & Spinach Smoothie",
            description: "Perfect for easing nausea (morning sickness) while boosting iron.",
            cost: "Low",
            energy: "Medium",
            ingredients: ["Spinach", "Banana", "Fresh Ginger", "Yogurt"],
            image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?q=80&w=800&auto=format&fit=crop",
            healthTags: ["morning_sickness_relief", "iron_rich", "calcium_rich", "piles_relief"],
            type: "veg"
        },
        {
            id: 12,
            name: "Peanut Butter Banana Smoothie",
            description: "Calorie-dense, healthy fats for healthy weight gain.",
            cost: "Medium",
            energy: "High",
            ingredients: ["Banana", "Peanut Butter", "Full Fat Milk", "Oats"],
            image: "/images/banana_smoothie.png",
            healthTags: ["weight_gain", "high_energy", "calcium_rich"],
            type: "veg"
        },
        {
            id: 13,
            name: "Seed Cycling Bowl",
            description: "PCOS superfood mix with Pumpkin/Flax seeds and yogurt.",
            cost: "Medium",
            energy: "Medium",
            ingredients: ["Greek Yogurt", "Pumpkin Seeds", "Flax Seeds", "Berries"],
            image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=800&auto=format&fit=crop",
            healthTags: ["pcos_friendly", "hormone_balance", "high_protein"],
            type: "veg"
        },

    ],
    lunch: [
        {
            id: 3,
            name: "Spinach Dal (Palak Dal) & Brown Rice",
            description: "Lentils and greens. Brown rice adds fiber for piles relief.",
            cost: "Very Low",
            energy: "High",
            ingredients: ["Toor Dal", "Spinach", "Tempering (Ghee/Cumin)", "Brown Rice"],
            image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop",
            healthTags: ["folic_acid", "iron_rich", "comfort_food", "pregnancy_safe", "piles_relief", "high_fiber"],
            type: "veg"
        },
        {
            id: 4,
            name: "Grilled Chicken & Quinoa Salad",
            description: "Lean protein with low GI Quinoa. Excellent for weight management & PCOS.",
            cost: "Medium",
            energy: "High",
            ingredients: ["Chicken Breast", "Quinoa", "Bell Peppers", "Olive Oil"],
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
            healthTags: ["high_protein", "gestational_diabetes", "weight_loss", "pcos_friendly"],
            type: "non-veg"
        },
        {
            id: 10,
            name: "Boiled Egg Curry",
            description: "Eggs contain Choline, crucial for brain development.",
            cost: "Low",
            energy: "Medium",
            ingredients: ["Boiled Eggs", "Tomato Gravy", "Mild Spices", "Roti/Rice"],
            image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
            healthTags: ["brain_development", "high_protein", "vitamin_d", "weight_loss"],
            type: "non-veg"
        },
        {
            id: 14,
            name: "Paneer & Veggie Wrap (Whole Wheat)",
            description: "High protein paneer wrap. Good for gaining healthy muscle/weight.",
            cost: "Medium",
            energy: "High",
            ingredients: ["Paneer", "Whole Wheat Roti", "Mixed Veggies", "Mint Chutney"],
            image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop",
            healthTags: ["weight_gain", "high_protein", "calcium_rich"],
            type: "veg"
        }
    ],
    snacks: [
        {
            id: 5,
            name: "Roasted Makhana (Fox Nuts)",
            description: "Great low-calorie, calcium-rich snack for cravings.",
            cost: "Medium",
            energy: "Medium",
            ingredients: ["Makhana", "Ghee", "Salt"],
            image: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?q=80&w=800&auto=format&fit=crop",
            healthTags: ["calcium_rich", "snack_smart", "pregnancy_craving", "pcos_friendly"],
            type: "veg"
        },
        {
            id: 6,
            name: "Fruit & Nut Bowl",
            description: "Natural sugars and healthy fats for sustained energy.",
            cost: "Medium",
            energy: "Medium",
            ingredients: ["Seasonal Fruit", "Almonds", "Walnuts"],
            image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop",
            healthTags: ["omega_3", "fiber_rich", "quick_energy", "piles_relief"],
            type: "veg"
        },
        {
            id: 11,
            name: "Papaya Bowl",
            description: "Natural laxative enzymes using ripe papaya. DO NOT eat raw papaya if pregnant.",
            cost: "Low",
            energy: "Medium",
            ingredients: ["Ripe Papaya", "Lime Juice"],
            image: "/images/papaya_bowl.png",
            healthTags: ["piles_relief", "digestion", "high_fiber"],
            type: "veg"
        },
        {
            id: 16,
            name: "Peanut Butter Toast",
            description: "Nutritious peanut butter on whole wheat toast. Rich in healthy fats and protein.",
            cost: "Low",
            energy: "High",
            ingredients: ["Whole Wheat Bread", "Peanut Butter", "Banana Slices (Optional)"],
            image: "/images/peanut_butter.png",
            healthTags: ["high_protein", "healthy_fats", "quick_energy", "weight_gain"],
            type: "veg"
        }
    ],
    dinner: [
        {
            id: 7,
            name: "Vegetable Khichdi",
            description: "Easy to digest, nourishing and soothing for gut issues.",
            cost: "Very Low",
            energy: "Medium",
            ingredients: ["Rice", "Moong Dal", "Mixed Veggies", "Ghee"],
            image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?q=80&w=800&auto=format&fit=crop",
            healthTags: ["easy_digest", "comfort_food", "heartburn_relief", "piles_relief", "weight_loss"],
            type: "veg"
        },
        {
            id: 8,
            name: "Fish Curry (Low Mercury)",
            description: "Omega-3 rich fish for anti-inflammatory benefits (PCOS).",
            cost: "Medium",
            energy: "High",
            ingredients: ["Fish", "Coconut Milk", "Mild Spices"],
            image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=800&auto=format&fit=crop",
            healthTags: ["omega_3", "brain_development", "high_protein", "pcos_friendly"],
            type: "non-veg"
        },
        {
            id: 15,
            name: "Curd Rice with Pomegranate",
            description: "Ultimate cooling meal for piles. Probiotic rich.",
            cost: "Low",
            energy: "Medium",
            ingredients: ["Rice", "Curd/Yogurt", "Mustard Seeds", "Pomegranate"],
            image: "/images/curd_rice_pomegranate.png",
            healthTags: ["piles_relief", "probiotic", "cooling", "easy_digest"],
            type: "veg"
        }
    ]
};

export const healthConditions = {
    "pregnancy_general": ["pregnancy_safe", "folic_acid", "calcium_rich"],
    "morning sickness": ["morning_sickness_relief", "easy_digest"],
    "trimester_1": ["folic_acid", "morning_sickness_relief"],
    "trimester_2": ["calcium_rich", "iron_rich", "high_protein"],
    "trimester_3": ["omega_3", "high_energy", "heartburn_relief"],
    "anemia": ["iron_rich", "anemia_friendly", "high_protein"],
    "gestational diabetes": ["gestational_diabetes", "low_carb", "fiber_rich"],
    "postpartum": ["high_energy", "healing", "lactation_support"],

    // New Conditions
    "pcos": ["pcos_friendly", "low_glycemic", "fiber_rich", "anti_inflammatory"],
    "pcod": ["pcos_friendly", "low_glycemic", "fiber_rich"],
    "weight gain": ["weight_gain", "high_energy", "high_protein"],
    "weight loss": ["weight_loss", "high_fiber", "high_protein", "low_carb"],
    "piles": ["piles_relief", "high_fiber", "easy_digest", "non_spicy", "cooling"]
};
