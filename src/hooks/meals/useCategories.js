import { useEffect, useState } from "react";
import { MealAPI } from "../../api/MealsApi";

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🕋 List of haram or unwanted foods
  const haramKeywords = ["pork", "bacon", "ham", "wine", "beer", "whiskey", "rum"];

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await MealAPI.getCategories();

        // 🧾 Filter out categories containing haram keywords
        const filteredCategories = data.filter(
          (cat) =>
            !haramKeywords.some((word) =>
              cat.strCategory.toLowerCase().includes(word)
            )
        );

        setCategories(filteredCategories);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setError("Failed to load categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
};
