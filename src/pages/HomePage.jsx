import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import HeroSection from '../components/sections/HeroSection';
import SearchBar from '../components/product/SearchBar';
import ProductGrid from '../components/product/ProductGrid';
import { useProducts } from '../hooks/useProducts';
import { useProductStore } from '../store/productStore';
import { DEFAULT_PRODUCTS } from '../data/defaultProducts';

export default function HomePage() {
  const { products: allProducts, loadProducts } = useProductStore();
  const { products: filteredProducts, filteredCount } = useProducts();

  // Load default products on first visit
  useEffect(() => {
    if (allProducts.length === 0) {
      loadProducts(DEFAULT_PRODUCTS);
    }
  }, []);

  return (
    <>
      <Helmet>
        <title>Shivam Electronics - Quality Products for Your Home</title>
        <meta
          name="description"
          content="Browse quality electronics, furniture, kitchen utensils, and home décor. Shop now from Shivam Electronics in Nepal."
        />
        <meta
          name="keywords"
          content="electronics, furniture, kitchen, home décor, Nepal, online shopping"
        />
      </Helmet>

      {/* Hero Section */}
      <HeroSection />

      {/* Products Section */}
      <main id="products" className="section bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          {/* Section Header */}
          <div className="section-title">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Products
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Showing {filteredCount} of {allProducts.length} products
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <SearchBar />
          </div>

          {/* Products Grid */}
          <ProductGrid products={filteredProducts} />

          {/* No Results Message */}
          {filteredCount === 0 && (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-2">
                No products found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}