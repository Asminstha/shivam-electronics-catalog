import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="flex gap-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
      {/* Image */}
      <img
        src={item.image}
        alt={item.title}
        className="w-20 h-20 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/80?text=No+Image';
        }}
      />

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {item.title}
        </h4>
        <p className="text-blue-600 dark:text-blue-400 font-bold mb-3">
          {formatPrice(item.price)}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded-lg p-1 w-fit">
          <button
            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
            aria-label="Decrease quantity"
            title="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
            aria-label="Increase quantity"
            title="Increase quantity"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Total & Delete */}
      <div className="flex flex-col items-end justify-between">
        <p className="text-gray-900 dark:text-white font-bold">
          {formatPrice(item.price * item.quantity)}
        </p>
        <button
          onClick={() => removeFromCart(item.cartItemId)}
          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          aria-label="Remove from cart"
          title="Remove from cart"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}