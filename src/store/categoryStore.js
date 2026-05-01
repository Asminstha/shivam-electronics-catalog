import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Furniture', icon: '🪑', description: 'Home furniture' },
  { id: 2, name: 'Kitchen Utensils', icon: '🍳', description: 'Kitchen items' },
  { id: 3, name: 'Home Décor', icon: '🏠', description: 'Decorative items' },
  { id: 4, name: 'Cycles & Mobility', icon: '🚲', description: 'Cycles and more' },
  { id: 5, name: 'Electronics & Accessories', icon: '💻', description: 'Tech items' },
];

export const useCategoryStore = create(
  persist(
    (set, get) => ({
      categories: DEFAULT_CATEGORIES,
      selectedCategory: null,

      addCategory: (category) => {
        set((state) => ({
          categories: [
            ...state.categories,
            {
              id: Date.now(),
              ...category,
            },
          ],
        }));
      },

      updateCategory: (id, updates) => {
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === id ? { ...cat, ...updates } : cat
          ),
        }));
      },

      deleteCategory: (id) => {
        set((state) => ({
          categories: state.categories.filter((cat) => cat.id !== id),
        }));
      },

      getCategoryById: (id) => {
        return get().categories.find((cat) => cat.id === id);
      },

      getCategories: () => {
        return get().categories;
      },

      setSelectedCategory: (categoryId) => {
        set({ selectedCategory: categoryId });
      },

      resetCategories: () => {
        set({ categories: DEFAULT_CATEGORIES });
      },

      loadCategories: (categories) => {
        set({ categories });
      },
    }),
    {
      name: 'category-storage',
      version: 1,
    }
  )
);