import { useFilterStore } from '../store/filterStore';

export const useFilters = () => {
  return useFilterStore((state) => ({
    selectedCategories: state.selectedCategories,
    searchQuery: state.searchQuery,
    sortBy: state.sortBy,
    setSearchQuery: state.setSearchQuery,
    toggleCategory: state.toggleCategory,
    setCategories: state.setCategories,
    setSortBy: state.setSortBy,
    clearFilters: state.clearFilters,
    getFilters: state.getFilters,
  }));
};