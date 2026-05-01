import { useCategoryStore } from '../store/categoryStore';

export const useCategories = () => {
  return useCategoryStore((state) => ({
    categories: state.categories,
    selectedCategory: state.selectedCategory,
    addCategory: state.addCategory,
    updateCategory: state.updateCategory,
    deleteCategory: state.deleteCategory,
    getCategoryById: state.getCategoryById,
    getCategories: state.getCategories,
    setSelectedCategory: state.setSelectedCategory,
    resetCategories: state.resetCategories,
    loadCategories: state.loadCategories,
  }));
};