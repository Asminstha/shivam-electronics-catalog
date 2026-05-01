import { X, ShoppingCart, Trash2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatPrice, generateCheckoutMessage, openWhatsApp } from '../../utils/helpers';
import { WHATSAPP_NUMBER } from '../../utils/constants';
import CartItem from './CartItem';

export default function CartSidebar({ isOpen, onClose }) {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const total = getCartTotal();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    const message = generateCheckoutMessage(cartItems, total);
    openWhatsApp(message, WHATSAPP_NUMBER);
    clearCart();
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl dark:shadow-2xl transform transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-900">
          <div className="flex items-center gap-2">
            <ShoppingCart size={24} className="text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Shopping Cart
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Items Container */}
        <div className="flex-1 overflow-y-auto p-6 max-h-[calc(100vh-300px)]">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-12">
              <ShoppingCart size={48} className="text-gray-400 dark:text-gray-600 mb-4" />
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Your cart is empty
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500 text-center mt-2">
                Add products to get started
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <CartItem key={item.cartItemId} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-800 p-6 bg-gray-50 dark:bg-gray-800 space-y-4">
            {/* Total */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                Total:
              </span>
              <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {formatPrice(total)}
              </span>
            </div>

            {/* Item Count */}
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items in cart
            </div>

            {/* Buttons */}
            <button
              onClick={handleCheckout}
              className="w-full py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Order via WhatsApp
            </button>
            <button
              onClick={clearCart}
              className="w-full py-3 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg font-semibold hover:bg-red-200 dark:hover:bg-red-900/30 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Trash2 size={18} />
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}