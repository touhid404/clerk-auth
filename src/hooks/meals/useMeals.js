import { useEffect, useState } from "react";
import { MealAPI } from "../../api/MealsApi";

export const useMeals = (count = 20) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        setLoading(true);
        const data = await MealAPI.getRandomMeals(count);
        setMeals(data.map(MealAPI.transformMealData));
      } catch (err) {
        setError("Failed to load meals");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [count]);

  return { meals, loading, error };
};
