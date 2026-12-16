import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
}

interface ProductCarouselProps {
  title: string;
  linkUrl?: string;
  products: Product[];
  onViewAll?: () => void;
}

export default function ProductCarousel({ title, linkUrl, products, onViewAll }: ProductCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-ivory w-full">
      <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-2 border-b border-champagne/40 pb-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-serif text-ink-black tracking-wide">{title}</h2>
        </div>

        {onViewAll ? (
          <button
            onClick={onViewAll}
            className="flex items-center text-xs font-bold uppercase tracking-wider text-ink-black hover:text-muted-taupe transition-colors"
          >
            View All <ArrowRight size={14} className="ml-2" />
          </button>
        ) : (
          linkUrl && (
            <Link to={linkUrl} className="flex items-center text-xs font-bold uppercase tracking-wider text-ink-black hover:text-muted-taupe transition-colors">
              View All <ArrowRight size={14} className="ml-2" />
            </Link>
          )
        )}
      </div>

      <div className="relative group">
        {/* Scroll Buttons - Hidden on mobile, visible on hover on desktop */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-[40%] -translate-y-1/2 -ml-4 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-ink-black opacity-0 md:group-hover:opacity-100 transition-opacity disabled:opacity-0"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-[40%] -translate-y-1/2 -mr-4 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-ink-black opacity-0 md:group-hover:opacity-100 transition-opacity disabled:opacity-0"
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>

        <div
          ref={scrollContainerRef}
          className="grid grid-flow-col auto-cols-[calc(50%-6px)] sm:auto-cols-[calc(33.333%-8px)] md:auto-cols-[calc(25%-12px)] lg:auto-cols-[calc(20%-12.8px)] xl:auto-cols-[calc(16.666%-13.33px)] gap-3 md:gap-4 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch', willChange: 'transform' }}
        >
          {products.map(product => (
            <div key={product.id} className="snap-start w-full" style={{ transform: 'translateZ(0)' }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
