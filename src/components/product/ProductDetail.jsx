import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Heart, Share2, Check } from 'lucide-react';
import { useProductStore } from '../../store/productStore';
import { useCart } from '../../hooks/useCart';
import { formatPrice, generateWhatsAppMessage, openWhatsApp } from '../../utils/helpers';
import { WHATSAPP_NUMBER } from '../../utils/constants';
import ImageGallery from './ImageGallery';

export default function ProductDetail() {
  const { id } = useParams();
  const product = useProductStore((state) => state.getProductById(Number(id)));
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Product not found
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Link
          to="/"
          className="btn-primary inline-flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWhatsApp = () => {
    const message = generateWhatsAppMessage(product);
    openWhatsApp(message, WHATSAPP_NUMBER);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="container-custom py-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-medium"
          >
            <ArrowLeft size={18} />
            Back to Products
          </Link>
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery Section */}
          <div className="flex items-center justify-center">
            <ImageGallery 
              images={product.images && product.images.length > 0 ? product.images : [product.thumbnail || 'https://via.placeholder.com/500x500?text=No+Image']} 
              title={product.title}
            />
          </div>

          {/* Info Section */}
          <div className="flex flex-col justify-between">
            {/* Category Badge */}
            <div>
              <span className="badge-primary text-sm">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white my-6 leading-tight">
              {product.title}
            </h1>

            {/* Stock Status */}
            <div className="mb-6">
              {product.inStock ? (
                <div className="p-4 bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                  <p className="text-green-800 dark:text-green-300 font-semibold">
                    ✓ In Stock ({product.stockQuantity} available)
                  </p>
                </div>
              ) : (
                <div className="p-4 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-red-800 dark:text-red-300 font-semibold">
                    ✗ Out of Stock
                  </p>
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Price */}
            <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Price</p>
              <p className="text-5xl font-bold text-blue-600 dark:text-blue-400">
                {formatPrice(product.price)}
              </p>
            </div>

            {/* Quantity Selector */}
            {product.inStock && (
              <div className="mb-8">
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Quantity</p>
                <div className="flex items-center gap-4 border border-gray-300 dark:border-gray-600 rounded-lg w-fit p-2 bg-gray-50 dark:bg-gray-800">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors font-bold text-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center bg-transparent border-none focus:outline-none font-bold text-lg"
                    min="1"
                    max={product.stockQuantity}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors font-bold text-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {product.inStock && (
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-4 rounded-lg font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg ${
                    isAdded
                      ? 'bg-green-500 hover:bg-green-600'
                      : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700'
                  }`}
                >
                  <ShoppingCart size={20} />
                  {isAdded ? 'Added to Cart!' : 'Add to Cart'}
                </button>
              )}
              <button
                onClick={handleWhatsApp}
                className="flex-1 py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
              >
                💬 WhatsApp Inquiry
              </button>
              <button
                onClick={handleShare}
                className="py-4 px-6 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
                aria-label="Share product"
                title="Share product"
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}