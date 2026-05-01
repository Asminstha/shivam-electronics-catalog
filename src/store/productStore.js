import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useProductStore = create(
  persist(
    (set, get) => ({
      products: [],

    addProduct: (product) => {
  set((state) => {
    const newProduct = {
      id: Date.now(),
      images: product.images || [product.image], // Store array of images
      thumbnail: product.thumbnail || product.image, // Store thumbnail
      image: product.image || (product.images?.[0]), // Store single image for backward compatibility
      ...product,
    };
    
    console.log('Adding product:', newProduct); // Debug log
    
    return {
      products: [...state.products, newProduct],
    };
  });
},

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id 
              ? { 
                  ...p, 
                  images: updates.images || p.images,
                  thumbnail: updates.thumbnail || p.thumbnail,
                  ...updates 
                }
              : p
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      getProductById: (id) => {
        return get().products.find((p) => p.id === id);
      },

      loadProducts: (products) => {
        set({ products });
      },

      exportProducts: () => {
        return JSON.stringify(get().products, null, 2);
      },

      importProducts: (jsonString) => {
        try {
          const products = JSON.parse(jsonString);
          if (!Array.isArray(products)) {
            return { success: false, message: 'Invalid format' };
          }
          set({ products });
          return { success: true };
        } catch (error) {
          return { success: false, message: error.message };
        }
      },
    }),
    {
      name: 'product-storage',
    }
  )
);