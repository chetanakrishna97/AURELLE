import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import ProductCard from '../products/ProductCard';

const collections = [
  {
    id: 1,
    title: 'The Everyday Edit',
    slug: 'everyday-edit',
    image: 'https://images.unsplash.com/photo-1550614000-4b95d466f914?q=80&w=800&auto=format&fit=crop',
    products: [
      { id: 'cc100000-0000-4000-8000-000000000011', name: 'Cotton Poplin Shirt', slug: 'cotton-poplin-shirt', price: 3200, rating: 4.8, reviews: 24, image: 'https://images.unsplash.com/photo-1596783049103-6234cc04db73?q=80&w=800&auto=format&fit=crop' },
      { id: 'cc100000-0000-4000-8000-000000000012', name: 'Relaxed Wide-Leg Denim', slug: 'relaxed-denim', price: 4500, rating: 4.9, reviews: 18, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop' },
    ]
  },
  {
    id: 2,
    title: 'Office Icons',
    slug: 'office-icons',
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop',
    products: [
      { id: 'cc200000-0000-4000-8000-000000000021', name: 'Tailored Linen Blazer', slug: 'linen-blazer', price: 6200, rating: 4.9, reviews: 56, image: 'https://images.unsplash.com/photo-1594938298596-70f56fb3cecb?q=80&w=800&auto=format&fit=crop' },
      { id: 'cc200000-0000-4000-8000-000000000022', name: 'Pleated Trousers', slug: 'pleated-trousers', price: 3800, rating: 4.7, reviews: 42, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop' },
    ]
  },
  {
    id: 3,
    title: 'Evening Muse',
    slug: 'evening-muse',
    image: 'https://images.unsplash.com/photo-1566207455823-74e144cb1a3a?q=80&w=800&auto=format&fit=crop',
    products: [
      { id: 'cc300000-0000-4000-8000-000000000031', name: 'Silk Midi Dress', slug: 'silk-midi-dress', price: 8500, rating: 5.0, reviews: 12, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop' },
      { id: 'cc300000-0000-4000-8000-000000000032', name: 'Sculptural Earrings', slug: 'sculptural-earrings', price: 1500, rating: 4.6, reviews: 31, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop' },
    ]
  },
  {
    id: 4,
    title: 'Weekend Escape',
    slug: 'weekend-escape',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    products: [
      { id: 'cc400000-0000-4000-8000-000000000041', name: 'Cashmere Knit', slug: 'cashmere-knit', price: 5400, rating: 4.9, reviews: 45, image: 'https://images.unsplash.com/photo-1623609163859-ca93c959b98a?q=80&w=800&auto=format&fit=crop' },
      { id: 'cc400000-0000-4000-8000-000000000042', name: 'Leather Crossbody', slug: 'leather-crossbody', price: 4200, rating: 4.8, reviews: 29, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop' },
    ]
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function ExploreCollectionsSection() {
  return (
    <section className="py-12 md:py-16 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8 md:mb-12">
          <div>
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-muted-taupe mb-4 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-muted-taupe"></span> The Collections
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-ink-black">Explore The Edit</h2>
          </div>
          <Link to="/collections" className="hidden md:flex items-center text-xs font-bold tracking-[0.2em] uppercase text-ink-black hover:text-muted-taupe transition-colors pb-2">
            View All Collections <ArrowRight size={14} className="ml-2" />
          </Link>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {collections.map((collection) => (
            <motion.div key={collection.id} variants={itemVariants} className="flex flex-col gap-6">

              {/* Collection Banner - Elegant without text overlay */}
              <Link to={`/collections/${collection.slug}`} className="group flex flex-col items-center cursor-pointer">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-champagne/10 rounded-2xl mb-5 border border-ink-black/5">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                </div>

                <h3 className="font-serif text-xl md:text-2xl text-ink-black group-hover:text-muted-taupe transition-colors text-center">
                  {collection.title}
                </h3>

                <span className="mt-2 text-[10px] font-bold tracking-[0.2em] uppercase text-ink-black/50 group-hover:text-ink-black transition-colors flex items-center gap-1">
                  Explore <ArrowRight size={10} />
                </span>
              </Link>

              {/* Products under collection */}
              <div className="flex flex-col gap-6 border-t border-ink-black/10 pt-6">
                {collection.products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

            </motion.div>
          ))}
        </motion.div>

        <div className="mt-20 flex justify-center md:hidden">
          <Link to="/collections" className="inline-flex items-center text-xs font-bold tracking-[0.2em] uppercase text-ink-black hover:text-muted-taupe transition-colors">
            All Collections <ArrowRight size={14} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
