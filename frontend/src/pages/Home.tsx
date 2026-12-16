import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCarousel from '../components/products/ProductCarousel';
import { FashionHero } from '../components/home/FashionHero';
import { MASTER_PRODUCTS, deduplicateProducts } from '../data/mockData';

export default function Home() {
  const navigate = useNavigate();

  const featured = deduplicateProducts([...MASTER_PRODUCTS.dresses.slice(0, 5), ...MASTER_PRODUCTS.jackets.slice(0, 5), ...MASTER_PRODUCTS.suits.slice(0, 10)]);
  const trending = deduplicateProducts([...MASTER_PRODUCTS.tshirts.slice(0, 10), ...MASTER_PRODUCTS.jeans.slice(0, 10)]);
  const bestSellers = deduplicateProducts([...MASTER_PRODUCTS.formalShirts.slice(0, 10), ...MASTER_PRODUCTS.blazers.slice(0, 10)]);
  const newArrivals = deduplicateProducts([...MASTER_PRODUCTS.newInExclusive.slice(0, 20)]);
  const recommended = deduplicateProducts([...MASTER_PRODUCTS.shoes.slice(0, 10), ...MASTER_PRODUCTS.briefcases.slice(0, 10)]);
  const topRated = deduplicateProducts([...MASTER_PRODUCTS.ethnic.slice(0, 10), ...MASTER_PRODUCTS.sweaters.slice(0, 10)]);
  const shopAll = deduplicateProducts([...MASTER_PRODUCTS.activewear.slice(0, 10), ...MASTER_PRODUCTS.loungewear.slice(0, 10)]);

  const trendingItems = [
    { id: 1, name: 'Silk Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=2000&q=95', link: '/shop?category=dresses' },
    { id: 2, name: 'Blazers', image: 'https://images.unsplash.com/photo-1594938298596-70f56fb3cecb?auto=format&fit=crop&w=2000&q=95', link: '/shop?category=outerwear' },
    { id: 3, name: 'Trousers', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=2000&q=95', link: '/shop?category=trousers' },
    { id: 4, name: 'Knitwear', image: 'https://images.unsplash.com/photo-1623609163859-ca93c959b98a?auto=format&fit=crop&w=2000&q=95', link: '/shop?category=knitwear' },
    { id: 5, name: 'Accessories', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=2000&q=95', link: '/shop?category=accessories' },
  ];



  return (
    <div className="flex flex-col min-h-screen bg-ivory">
      <FashionHero
        onShopNewIn={() => navigate('/new-in')}
        onExplore={() => navigate('/collections')}
      />

      {/* Premium Bento Box Trending Section */}
      <section className="py-8 md:py-12 bg-ivory border-b border-champagne/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col items-center text-center mb-8 md:mb-12">
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-muted-taupe mb-4">
              Curated For You
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-ink-black leading-tight mb-4">
              The Trending <span className="text-muted-taupe italic">Edit</span>
            </h2>
            <p className="text-ink-black/60 max-w-lg mb-6">
              Discover the most coveted pieces of the season, carefully selected for the modern wardrobe.
            </p>
            <Link to="/collections" className="inline-flex items-center text-xs font-bold tracking-[0.2em] uppercase text-ink-black hover:text-champagne transition-colors">
              View All Trending <ArrowRight size={14} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[240px] md:auto-rows-[260px] gap-4 md:gap-6 w-full max-w-6xl mx-auto">
            {trendingItems.map((item, index) => {
              const layoutClasses = [
                "md:col-span-2 md:row-span-2",
                "md:col-span-2 md:row-span-1",
                "md:col-span-2 md:row-span-1",
                "md:col-span-2 md:row-span-1",
                "md:col-span-2 md:row-span-1",
              ];

              return (
                <motion.div
                  key={item.id}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer group min-h-[240px] ${layoutClasses[index] || "md:col-span-1 md:row-span-1"}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  />
                  {/* Premium gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-ink-black/0 via-ink-black/10 to-ink-black/80 transition-opacity duration-700 group-hover:opacity-90" />

                  {/* Number Badge */}
                  <div className="absolute top-6 left-6 z-10">
                    <span className="text-ivory/90 font-serif text-lg tracking-widest backdrop-blur-md bg-ink-black/20 px-4 py-2 rounded-full border border-ivory/20 transition-all duration-500 group-hover:bg-ivory group-hover:text-ink-black">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end bg-gradient-to-t from-ink-black/90 via-ink-black/40 to-transparent pt-32 transition-all duration-500 group-hover:pb-10">
                    <div className="flex items-end justify-between w-full">
                      <div className="overflow-hidden">
                        <h3 className="text-ivory font-serif text-2xl md:text-3xl lg:text-4xl mb-1 transform transition-transform duration-500 group-hover:-translate-y-2">
                          {item.name}
                        </h3>
                        <div className="h-0 opacity-0 overflow-hidden transition-all duration-500 group-hover:h-8 group-hover:opacity-100 group-hover:mt-2">
                          <Link
                            to={item.link}
                            className="inline-flex items-center text-xs font-semibold tracking-[0.25em] uppercase text-champagne"
                          >
                            Explore Collection <ArrowRight size={14} className="ml-2" />
                          </Link>
                        </div>
                      </div>
                      <Link
                        to={item.link}
                        className="w-12 h-12 shrink-0 rounded-full bg-ivory/10 backdrop-blur-sm border border-ivory/30 flex items-center justify-center text-ivory opacity-0 transform translate-y-8 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 hover:!bg-ivory hover:!text-ink-black"
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Sections via Carousels */}
      <div className="pb-12 bg-ivory flex flex-col gap-4 md:gap-6 mt-4 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <ProductCarousel title="Featured" linkUrl="/collections?category=premium-collection" products={featured} />
        <ProductCarousel title="Trending" linkUrl="/shop?category=jackets" products={trending} />
        <ProductCarousel title="Best Sellers" linkUrl="/shop?category=dresses" products={bestSellers} />
        <ProductCarousel title="New Arrivals" linkUrl="/new-in" products={newArrivals} />
        <ProductCarousel title="Recommended" linkUrl="/collections?category=casual-collection" products={recommended} />
        <ProductCarousel title="Top Rated" linkUrl="/shop?category=formal-shirts" products={topRated} />
        <ProductCarousel title="Shop All" linkUrl="/shop" products={shopAll} />
      </div>

      {/* Split Image Campaign */}
      <section className="bg-ink-black text-ivory flex flex-col lg:flex-row">
        <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center items-start">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-champagne mb-6 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-champagne"></span> Signature Collection
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
            The Art of <br/><span className="italic text-champagne">Tailoring</span>
          </h2>
          <p className="text-ivory/70 mb-10 max-w-md text-lg leading-relaxed">
            Experience our new collection of impeccably crafted suiting and elevated essentials, designed for the modern sophisticate.
          </p>
          <Link to="/campaigns/tailoring" className="inline-flex items-center text-sm font-bold tracking-[0.2em] uppercase border-b border-champagne text-champagne hover:text-ivory hover:border-ivory pb-2 transition-all">
            Explore Campaign <ArrowRight size={16} className="ml-3" />
          </Link>
        </div>
        <div className="lg:w-1/2 h-[60vh] lg:h-auto relative overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1594938298596-70f56fb3cecb?auto=format&fit=crop&w=2000&q=95"
            alt="Tailoring Campaign"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-ink-black/10 group-hover:bg-transparent transition-colors duration-700"></div>
        </div>
      </section>
    </div>
  );
}
