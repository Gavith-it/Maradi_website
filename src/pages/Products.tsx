import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import ProductsHero from '@/components/sections/products/ProductsHero';
import CategoryNav from '@/components/sections/products/CategoryNav';
import ProductGrid from '@/components/sections/products/ProductGrid';
import ProductDetail from '@/components/sections/products/ProductDetail';
import { products, Product } from '@/data/products';

export default function Products() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <PageTransition>
      <Helmet>
        <title>Our Collections — MARADI</title>
        <meta name="description" content="Explore Maradi's curated collections of handwoven silk sarees, fabrics, dhotis, and accessories." />
        <meta property="og:title" content="Our Collections — MARADI" />
        <meta property="og:description" content="Explore Maradi's curated collections of handwoven silk sarees, fabrics, dhotis, and accessories." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <main id="main-content">
        <ProductsHero />
        <CategoryNav activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <section className="max-w-[1200px] mx-auto px-6 py-16">
          <ProductGrid products={filtered} onProductClick={setSelectedProduct} />
        </section>
        <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      </main>
    </PageTransition>
  );
}
