import { create } from 'zustand';

export const useFilterStore = create((set, get) => ({
  selectedCategories: [],
  searchQuery: '',
  sortBy: 'name',

  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleCategory: (category) => {
    set((state) => {
      const isSelected = state.selectedCategories.includes(category);
      return {
        selectedCategories: isSelected
          ? state.selectedCategories.filter((c) => c !== category)
          : [...state.selectedCategories, category],
      };
    });
  },

  setCategories: (categories) => set({ selectedCategories: categories }),

  setSortBy: (sortBy) => set({ sortBy }),

  clearFilters: () => {
    set({
      selectedCategories: [],
      searchQuery: '',
      sortBy: 'name',
    });
  },

  getFilters: () => ({
    selectedCategories: get().selectedCategories,
    searchQuery: get().searchQuery,
    sortBy: get().sortBy,
  }),
}));