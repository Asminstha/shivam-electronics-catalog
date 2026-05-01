import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
import { useProductStore } from '../store/productStore';
import ProductDetail from '../components/product/ProductDetail';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = useProductStore((state) => state.getProductById(Number(id)));

  return (
    <>
      <Helmet>
        <title>
          {product ? `${product.title} | Shivam Electronics` : 'Product Not Found | Shivam Electronics'}
        </title>
        <meta
          name="description"
          content={
            product
              ? product.description.substring(0, 160)
              : 'Product details - Shivam Electronics'
          }
        />
        {product && (
          <>
            <meta property="og:title" content={product.title} />
            <meta property="og:description" content={product.description} />
            <meta property="og:image" content={product.image} />
            <script type="application/ld+json">
              {JSON.stringify({
                '@context': 'https://schema.org/',
                '@type': 'Product',
                name: product.title,
                description: product.description,
                image: product.image,
                offers: {
                  '@type': 'Offer',
                  price: product.price,
                  priceCurrency: 'NPR',
                  availability: product.inStock
                    ? 'https://schema.org/InStock'
                    : 'https://schema.org/OutOfStock',
                },
              })}
            </script>
          </>
        )}
      </Helmet>

      <main>
        <ProductDetail />
      </main>
    </>
  );
}