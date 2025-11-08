import { useState } from "react";
import { MealAPI } from "../../api/MealsApi";

export const useSearchMeals = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchMeals = async (query) => {
    if (!query.trim()) return;
    try {
      setLoading(true);
      const data = await MealAPI.searchMealsByName(query);
      setMeals(data.map(MealAPI.transformMealData));
    } catch (err) {
      setError("Search failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { meals, loading, error, searchMeals };
};
