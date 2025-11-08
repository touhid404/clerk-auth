import { useEffect, useState } from "react";
import { MealAPI } from "../../api/MealsApi";

export const useMealById = (id) => {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetchMeal = async () => {
      try {
        setLoading(true);
        const data = await MealAPI.getMealById(id);
        setMeal(MealAPI.transformMealData(data));
      } catch (err) {
        setError("Failed to load meal");
      } finally {
        setLoading(false);
      }
    };
    fetchMeal();
  }, [id]);

  return { meal, loading, error };
};
