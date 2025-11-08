const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const MealAPI = {
  /** 🔍 Search meals by name */
  searchMealsByName: async (query) => {
    if (!query) return [];
    try {
      const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error("❌ Error searching meals by name:", error);
      return [];
    }
  },

  /** 🍽️ Lookup full meal details by ID */
  getMealById: async (id) => {
    if (!id) return null;
    try {
      const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
      const data = await response.json();
      return data.meals ? data.meals[0] : null;
    } catch (error) {
      console.error("❌ Error getting meal by ID:", error);
      return null;
    }
  },

  /** 🎲 Get a single random meal */
  getRandomMeal: async () => {
    try {
      const response = await fetch(`${BASE_URL}/random.php`);
      const data = await response.json();
      return data.meals ? data.meals[0] : null;
    } catch (error) {
      console.error("❌ Error getting random meal:", error);
      return null;
    }
  },

  /** 🎲 Get multiple random meals */
  getRandomMeals: async (count = 6) => {
    try {
      const promises = Array.from({ length: count }, () => MealAPI.getRandomMeal());
      const meals = await Promise.all(promises);
      return meals.filter(Boolean);
    } catch (error) {
      console.error("❌ Error getting random meals:", error);
      return [];
    }
  },

  /** 🧾 Get all meal categories */
  getCategories: async () => {
    try {
      const response = await fetch(`${BASE_URL}/categories.php`);
      const data = await response.json();
      return data.categories || [];
    } catch (error) {
      console.error("❌ Error getting categories:", error);
      return [];
    }
  },

  /** 🥩 Filter meals by main ingredient */
  filterByIngredient: async (ingredient) => {
    if (!ingredient) return [];
    try {
      const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error("❌ Error filtering by ingredient:", error);
      return [];
    }
  },

  /** 🍱 Filter meals by category */
  filterByCategory: async (category) => {
    if (!category) return [];
    try {
      const response = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error("❌ Error filtering by category:", error);
      return [];
    }
  },

  /** 🌍 Filter meals by region/area */
  filterByArea: async (area) => {
    if (!area) return [];
    try {
      const response = await fetch(`${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error("❌ Error filtering by area:", error);
      return [];
    }
  },

  /** 🔧 Transform TheMealDB meal data into your app’s format */
  transformMealData: (meal) => {
    if (!meal) return null;

    // Extract ingredients and measurements
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure?.trim() || ""} ${ingredient.trim()}`.trim());
      }
    }

    // Split instructions into steps
    const instructions = meal.strInstructions
      ? meal.strInstructions.split(/\r?\n/).filter((step) => step.trim())
      : [];

    return {
      id: meal.idMeal,
      title: meal.strMeal,
      description: meal.strInstructions
        ? meal.strInstructions.substring(0, 120) + "..."
        : "Delicious meal from TheMealDB",
      image: meal.strMealThumb,
      cookTime: "30 minutes", // dummy fallback
      servings: 4, // dummy fallback
      category: meal.strCategory || "Unknown",
      area: meal.strArea || "Unknown",
      ingredients,
      instructions,
      youtube: meal.strYoutube,
      tags: meal.strTags ? meal.strTags.split(",") : [],
      source: meal.strSource,
      originalData: meal, // keep raw API response if needed
    };
  },
};
