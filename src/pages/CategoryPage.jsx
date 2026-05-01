import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useProductStore } from '../store/productStore';
import { useCategories } from '../hooks/useCategoryStore';
import ProductGrid from '../components/product/ProductGrid';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const { products } = useProductStore();
  const { getCategoryById } = useCategories();

  const category = getCategoryById(Number(categoryId));
  const categoryProducts = products.filter(
    (p) => p.categoryId === Number(categoryId)
  );

  if (!category) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Category not found
        </h1>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{category.name} - Shivam Electronics</title>
        <meta name="description" content={`Shop ${category.name} products at Shivam Electronics`} />
      </Helmet>

      <main className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-950 py-12">
          <div className="container-custom">
            <Link to="/" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-6 hover:text-blue-700">
              <ArrowLeft size={18} />
              Back
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
              {category.icon} {category.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {categoryProducts.length} products available
            </p>
          </div>
        </div>

        {/* Products */}
        <section className="section">
          <div className="container-custom">
            <ProductGrid products={categoryProducts} />
          </div>
        </section>
      </main>
    </>
  );
}