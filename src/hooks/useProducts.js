import { useProductStore } from '../store/productStore';
import { useFilterStore } from '../store/filterStore';
import { useMemo } from 'react';

export const useProducts = () => {
  const products = useProductStore((state) => state.products);
  const searchQuery = useFilterStore((state) => state.searchQuery);
  const selectedCategories = useFilterStore((state) => state.selectedCategories);
  const sortBy = useFilterStore((state) => state.sortBy);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply search filter
    if (searchQuery.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      if (sortBy === 'price-low') {
        return a.price - b.price;
      } else if (sortBy === 'price-high') {
        return b.price - a.price;
      } else {
        return a.title.localeCompare(b.title);
      }
    });

    return result;
  }, [products, searchQuery, selectedCategories, sortBy]);

  return {
    products: filteredProducts,
    allProducts: products,
    filteredCount: filteredProducts.length,
  };
};