import { useCartStore } from '../store/cartStore';
import { useMemo } from 'react';

export const useCart = () => {
  const cartItems = useCartStore((state) => state.cartItems);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getCartTotal = useCartStore((state) => state.getCartTotal);
  const getCartCount = useCartStore((state) => state.getCartCount);
  const clearCart = useCartStore((state) => state.clearCart);

  return useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      getCartTotal,
      getCartCount,
      clearCart,
    }),
    [cartItems, addToCart, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart]
  );
};