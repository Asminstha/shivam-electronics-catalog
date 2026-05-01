import { useFilterStore } from '../../store/filterStore';
import { CATEGORIES } from '../../utils/constants';

export default function CategoryFilter() {
  const { selectedCategories, toggleCategory } = useFilterStore();

  return (
    <div>
      <h4 className="font-bold text-gray-900 dark:text-white mb-4">
        Categories
      </h4>
      <div className="space-y-3">
        {CATEGORIES.map((category) => (
          <label
            key={category}
            className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
          >
            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => toggleCategory(category)}
              className="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
            />
            <span className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-medium">
              {category}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}