import { X } from 'lucide-react';
import CategoryFilter from './CategoryFilter';
import { useFilterStore } from '../../store/filterStore';
import { SORT_OPTIONS } from '../../utils/constants';

export default function FilterSidebar({ isOpen, onClose }) {
  const { sortBy, setSortBy, clearFilters } = useFilterStore();

  return (
    <>
      {/* Backdrop - Mobile Only */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:static inset-y-0 left-0 w-64 md:w-80 bg-white dark:bg-gray-900 shadow-lg dark:shadow-xl transform transition-transform duration-300 ease-in-out md:transform-none z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } overflow-y-auto max-h-screen md:max-h-fit`}
      >
        <div className="p-6 space-y-6 sticky top-0 bg-white dark:bg-gray-900 md:bg-transparent md:sticky-auto">
          {/* Close Button - Mobile Only */}
          <button
            onClick={onClose}
            className="md:hidden absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Close filters"
          >
            <X size={24} />
          </button>

          {/* Filters Title */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-4 md:mt-0">
            🔍 Filters
          </h3>

          {/* Sort */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Sort By</h4>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field w-full"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Categories */}
          <CategoryFilter />

          {/* Clear Filters Button */}
          <button
            onClick={() => {
              clearFilters();
              onClose();
            }}
            className="w-full py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </>
  );
}