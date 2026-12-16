
import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import ProductCarousel from '../components/products/ProductCarousel';
import ProductCard from '../components/products/ProductCard';
import { shopCategories } from '../data/mockData';
import { getProducts } from '../services/productService';
import type { Product } from '../services/productService';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const searchQuery = searchParams.get('q');
  const categoryParam = searchParams.get('category');
  const departmentParam = searchParams.get('department');

  const activeFilter = categoryParam
    ? (
        shopCategories.find(c => c.id === categoryParam)
          ? categoryParam
          : 'all'
      )
    : 'all';

  // Fetch products from Django
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(err => {
        console.error('Failed to load products:', err);
        setError('Unable to load products. Please try again.');
      })
      .finally(() => setLoading(false));
  }, []);

  // Handle category filtering
  const handleFilterSelect = (id: string) => {
    setIsDropdownOpen(false);

    const params = new URLSearchParams(searchParams);

    params.delete('department');
    params.delete('q');

    if (id === 'all') {
      params.delete('category');
    } else {
      params.set('category', id);
    }

    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryParam]);

  // Search products
  const searchResults = useMemo(() => {
    if (!searchQuery) return [];

    return products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.slug.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return products;

    return products.filter(product => {
      const category = product.category as any;

      return (
        category?.slug === activeFilter ||
        category?.name?.toLowerCase() ===
          shopCategories.find(c => c.id === activeFilter)?.title.toLowerCase() ||
        category === activeFilter
      );
    });
  }, [products, activeFilter]);

  const visibleCategories = shopCategories.filter(
    cat => !departmentParam || cat.department === departmentParam
  );

  return (
    <div className="bg-ivory min-h-screen pt-16 md:pt-20">

      {/* Shop banner */}
      <div className="relative w-full h-[15vh] md:h-[20vh] bg-ink-black flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop"
          alt="Shop Header"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-ink-black/40" />

        <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-serif text-ivory tracking-wider uppercase">
          {searchQuery
            ? `Search: ${searchQuery}`
            : activeFilter === 'all'
              ? 'Shop All'
              : shopCategories.find(c => c.id === activeFilter)?.title}
        </h1>
      </div>

      {/* Category navigation */}
      <div className="sticky top-[64px] md:top-[80px] z-40 bg-ivory border-b border-ink-black/10 shadow-sm w-full">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-12 md:h-14 flex items-center justify-between">

          <div className="flex-1 overflow-x-auto flex items-center space-x-6 md:space-x-8 text-[11px] md:text-xs font-bold tracking-[0.15em] whitespace-nowrap">

            <button
              onClick={() => handleFilterSelect('all')}
              className={`transition-colors py-2 uppercase ${
                activeFilter === 'all'
                  ? 'text-dusty-rose'
                  : 'text-ink-black/60 hover:text-ink-black'
              }`}
            >
              ALL
            </button>

            {visibleCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleFilterSelect(cat.id)}
                className={`transition-colors py-2 uppercase ${
                  activeFilter === cat.id
                    ? 'text-dusty-rose'
                    : 'text-ink-black/60 hover:text-ink-black'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Category dropdown */}
          <div className="relative ml-8 shrink-0">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-ink-black/5 hover:bg-ink-black/10 border border-ink-black/10 text-ink-black text-[10px] md:text-xs font-bold tracking-widest uppercase rounded-sm"
            >
              Navigate
              <ChevronDown
                size={14}
                className={isDropdownOpen ? 'rotate-180' : ''}
              />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute right-0 mt-2 w-56 max-h-[60vh] overflow-y-auto bg-ivory border border-ink-black/10 shadow-2xl z-50 rounded-sm"
                >
                  <div className="py-2">

                    <button
                      onClick={() => handleFilterSelect('all')}
                      className="block w-full text-left px-4 py-3 text-xs tracking-wider uppercase hover:bg-ink-black/5"
                    >
                      All
                    </button>

                    {visibleCategories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => handleFilterSelect(cat.id)}
                        className="block w-full text-left px-4 py-3 text-xs tracking-wider uppercase hover:bg-ink-black/5"
                      >
                        {cat.title}
                      </button>
                    ))}

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6 space-y-6">

        {loading ? (
          <div className="py-20 text-center text-lg font-serif">
            Loading AURELLE products...
          </div>
        ) : error ? (
          <div className="py-20 text-center text-[#A34A42]">
            {error}
          </div>
        ) : searchQuery ? (

          /* Search results */
          <section>
            <div className="mb-6 border-b border-champagne/40 pb-4">
              <h2 className="text-2xl md:text-3xl font-serif text-ink-black">
                Search Results
              </h2>

              <p className="text-ink-black/60 text-xs font-bold uppercase mt-2">
                {searchResults.length} Products Found
              </p>
            </div>

            {searchResults.length === 0 ? (
              <div className="py-20 text-center">
                No products found matching "{searchQuery}"
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                {searchResults.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            )}
          </section>

        ) : activeFilter === 'all' ? (

          /* All products */
          <ProductCarousel
            title="All Products"
            products={products}
          />

        ) : (

          /* Selected category */
          <section>
            <div className="mb-6 border-b border-champagne/40 pb-4">
              <h2 className="text-2xl md:text-3xl font-serif text-ink-black">
                {shopCategories.find(c => c.id === activeFilter)?.title}
              </h2>

              <p className="text-ink-black/60 text-xs font-bold uppercase mt-2">
                {filteredProducts.length} Products
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center">
                No products available in this category.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            )}
          </section>

        )}

      </div>
    </div>
  );
}
