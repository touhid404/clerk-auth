import { useState, useEffect } from "react";
import { useMeals } from "../../hooks/meals/useMeals";
import { useSearchMeals } from "../../hooks/meals/useSearchMeals";
import { useCategories } from "../../hooks/meals/useCategories";
import MealCard from "../../components/meals/MealCard";
import { MealAPI } from "../../api/MealsApi";

export const MealsFeed = () => {
  const { meals: randomMeals, loading: randomLoading } = useMeals(10);
  const {
    meals: searchResults,
    searchMeals,
    loading: searchLoading,
  } = useSearchMeals();
  const { categories } = useCategories();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categoryMeals, setCategoryMeals] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.trim()) {
        searchMeals(query);
      }
    }, 500); // waits 500ms after typing stops
    return () => clearTimeout(delay);
  }, [query]);

  // 🍱 Fetch category meals when category changes
  useEffect(() => {
    const fetchCategoryMeals = async () => {
      if (!selectedCategory) {
        setCategoryMeals([]);
        return;
      }
      try {
        setCategoryLoading(true);
        const data = await MealAPI.filterByCategory(selectedCategory);
        const transformed = data.map(MealAPI.transformMealData);
        setCategoryMeals(transformed);
      } catch (error) {
        console.error("Error loading category meals:", error);
      } finally {
        setCategoryLoading(false);
      }
    };

    fetchCategoryMeals();
  }, [selectedCategory]);

  // ⚡ Logic to determine which meals to show
  let displayedMeals = [];
  if (query.trim()) displayedMeals = searchResults;
  else if (selectedCategory) displayedMeals = categoryMeals;
  else displayedMeals = randomMeals;

  const isLoading = randomLoading || searchLoading || categoryLoading;

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* 🔍 Search + Category Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        {/* Search bar */}
        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search meals..."
            className="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-500 rounded-xl px-4 py-2.5 shadow-sm focus:outline-none transition-all duration-200"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Category filter */}
        <div className="flex gap-3 overflow-x-auto w-full md:w-auto py-2 scrollbar-thin scrollbar-thumb-gray-300">
          <button
            onClick={() => setSelectedCategory("")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedCategory === ""
                ? "bg-emerald-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All
          </button>

          {categories.map((cat) => (
            <button
              key={cat.idCategory}
              onClick={() => setSelectedCategory(cat.strCategory)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                selectedCategory === cat.strCategory
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.strCategory}
            </button>
          ))}
        </div>
      </div>

      {/* 🧾 Meals Feed */}
      {isLoading ? (
        <p className="text-gray-500 text-center mt-10">Loading meals...</p>
      ) : displayedMeals.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">No meals found 😔</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedMeals.map((meal, i) => (
            <MealCard key={meal.id || i} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
};
