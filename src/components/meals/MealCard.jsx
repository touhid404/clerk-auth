const MealCard = ({ meal }) => {
  return (
    <div className="bg-gray-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={meal.image}
        alt={meal.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{meal.title}</h3>
        <p className="text-gray-500 text-sm mt-1">{meal.category}</p>
        <p className="text-gray-600 text-sm mt-2 line-clamp-3">
          {meal.description}
        </p>
      </div>
    </div>
  );
};

export default MealCard;
