import { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useProductStore } from '../../store/productStore';
import { LogOut, Plus, Package, TrendingUp, AlertCircle } from 'lucide-react';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';
import ImportExport from './ImportExport';

export default function AdminDashboard() {
  const { logout, getAdminName } = useAuthStore();
  const {
    products,
    loadProducts,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useProductStore();

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    setIsLoading(true);
    
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }

    setIsLoading(false);
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = (productId) => {
    if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      deleteProduct(productId);
    }
  };

  const handleToggleStock = (productId, inStock) => {
    updateProduct(productId, { inStock });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  // Calculate statistics
  const totalProducts = products.length;
  const inStockCount = products.filter((p) => p.inStock).length;
  const lowStockCount = products.filter((p) => p.inStock && p.stockQuantity < 5).length;
  const outOfStockCount = products.filter((p) => !p.inStock).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Welcome back, {getAdminName()}! 👋
            </p>
          </div>
          <button
            onClick={logout}
            className="btn-danger flex items-center gap-2"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  Total Products
                </p>
                <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                  {totalProducts}
                </p>
              </div>
              <Package size={32} className="text-blue-200 dark:text-blue-900" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  In Stock
                </p>
                <p className="text-4xl font-bold text-green-600 dark:text-green-400">
                  {inStockCount}
                </p>
              </div>
              <TrendingUp size={32} className="text-green-200 dark:text-green-900" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  Low Stock (&lt;5)
                </p>
                <p className="text-4xl font-bold text-orange-600 dark:text-orange-400">
                  {lowStockCount}
                </p>
              </div>
              <AlertCircle size={32} className="text-orange-200 dark:text-orange-900" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  Out of Stock
                </p>
                <p className="text-4xl font-bold text-red-600 dark:text-red-400">
                  {outOfStockCount}
                </p>
              </div>
              <AlertCircle size={32} className="text-red-200 dark:text-red-900" />
            </div>
          </div>
        </div>

        {/* Import/Export */}
        <div className="mb-8">
          <ImportExport />
        </div>

        {/* Add Product Button */}
        {!showForm && (
          <div className="mb-8">
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={20} />
              Add New Product
            </button>
          </div>
        )}

        {/* Product Form */}
        {showForm && (
          <div className="mb-8">
            <ProductForm
              product={editingProduct}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isLoading={isLoading}
            />
          </div>
        )}

        {/* Product Table */}
        <ProductTable
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleStock={handleToggleStock}
        />
      </div>
    </div>
  );
}