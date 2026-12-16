import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCarousel from '../components/products/ProductCarousel';
import ProductCard from '../components/products/ProductCard';
import { collectionsData } from '../data/mockData';

export default function Collections() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';

  const handleFilterSelect = (id: string) => {
    if (id === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', id);
    }
    setSearchParams(searchParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryParam]);

  const displayedCategories = collectionsData.filter(c => categoryParam === 'all' || c.id === categoryParam);

  return (
    <div className="bg-ivory min-h-screen pt-16 md:pt-20">

      {/* Header Banner */}
      <div className="relative w-full h-[15vh] md:h-[20vh] bg-ink-black flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
          alt="Collections Header"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-ink-black/40" />
        <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-serif text-ivory tracking-wider uppercase">
          Curated Collections
        </h1>
      </div>

      {/* Sticky Inner Navigation Bar */}
      <div className="sticky top-[64px] md:top-[80px] z-40 bg-ivory border-b border-ink-black/10 shadow-sm w-full transition-all">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-12 md:h-14 flex items-center">
          <div className="flex-1 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex items-center space-x-6 md:space-x-8 text-[11px] md:text-xs font-bold tracking-[0.15em] whitespace-nowrap">
            <button
              onClick={() => handleFilterSelect('all')}
              className={`transition-colors py-2 uppercase ${categoryParam === 'all' ? 'text-dusty-rose' : 'text-ink-black/60 hover:text-ink-black'}`}
            >
              ALL COLLECTIONS
            </button>
            {collectionsData.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleFilterSelect(cat.id)}
                className={`transition-colors py-2 uppercase ${categoryParam === cat.id ? 'text-dusty-rose' : 'text-ink-black/60 hover:text-ink-black'}`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Sections - Compact Layout */}
      <div className={`max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6 space-y-6`}>
        {categoryParam === 'all' ? (
          displayedCategories.map(collection => (
            <div key={collection.id} id={collection.id} className="scroll-mt-[120px] animate-in fade-in duration-700 slide-in-from-bottom-4">
              <ProductCarousel
                title={collection.title}
                products={collection.items}
                onViewAll={() => handleFilterSelect(collection.id)}
              />
            </div>
          ))
        ) : (
          displayedCategories.map(collection => (
            <section key={collection.id} id={collection.id} className="scroll-mt-[120px] animate-in fade-in duration-700 slide-in-from-bottom-4">
              <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-2 border-b border-champagne/40 pb-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-serif text-ink-black tracking-wide">{collection.title}</h2>
                </div>
                <p className="text-ink-black/60 text-xs font-bold uppercase tracking-wider">
                  {collection.items.length} Products
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                {collection.items.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>

    </div>
  );
}
