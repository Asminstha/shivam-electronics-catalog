import { Trash2, Edit2, Check, X , Package } from 'lucide-react';
import { formatPrice } from '../../utils/helpers';

export default function ProductTable({
  products,
  onEdit,
  onDelete,
  onToggleStock,
}) {
  if (products.length === 0) {
    return (
      <div className="card text-center py-12">
        <Package size={48} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          No products yet. Add your first product to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
            <th className="text-left py-4 px-4 font-semibold text-gray-900 dark:text-gray-50">
              Product
            </th>
            <th className="text-left py-4 px-4 font-semibold text-gray-900 dark:text-gray-50">
              Category
            </th>
            <th className="text-right py-4 px-4 font-semibold text-gray-900 dark:text-gray-50">
              Price
            </th>
            <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-gray-50">
              Stock
            </th>
            <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-gray-50">
              Status
            </th>
            <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-gray-50">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              {/* Product Name */}
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-10 h-10 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/40?text=No+Image';
                    }}
                  />
                  <span className="text-gray-900 dark:text-gray-50 font-semibold line-clamp-1">
                    {product.title}
                  </span>
                </div>
              </td>

              {/* Category */}
              <td className="py-4 px-4">
                <span className="text-gray-600 dark:text-gray-400 text-sm">
                  {product.category}
                </span>
              </td>

              {/* Price */}
              <td className="py-4 px-4 text-right">
                <span className="text-gray-900 dark:text-gray-50 font-bold">
                  {formatPrice(product.price)}
                </span>
              </td>

              {/* Stock */}
              <td className="py-4 px-4 text-center">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
                  {product.stockQuantity}
                </span>
              </td>

              {/* Status */}
              <td className="py-4 px-4 text-center">
                <button
                  onClick={() => onToggleStock(product.id, !product.inStock)}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold transition-all duration-200 ${
                    product.inStock
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50'
                  }`}
                  title={product.inStock ? 'Click to mark out of stock' : 'Click to mark in stock'}
                >
                  {product.inStock ? (
                    <>
                      <Check size={16} />
                      In Stock
                    </>
                  ) : (
                    <>
                      <X size={16} />
                      Out of Stock
                    </>
                  )}
                </button>
              </td>

              {/* Actions */}
              <td className="py-4 px-4 text-center">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => onEdit(product)}
                    className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                    aria-label="Edit product"
                    title="Edit product"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    aria-label="Delete product"
                    title="Delete product"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
