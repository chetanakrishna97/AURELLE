
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import api from '../services/api';
import ProductCard from '../components/products/ProductCard';

interface ProductVariant {
  id: string;
  size: string;
  color: string;
  stock_quantity: number;
}

interface DjangoProduct {
  id: string;
  name: string;
  slug: string;
  base_price: string | number;
  images?: {
    image_url: string;
    is_primary: boolean;
    display_order: number;
  }[];
  variants?: ProductVariant[];
}

interface Collection {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  products: DjangoProduct[];
}

export default function CollectionPage() {
  const { slug } = useParams<{ slug: string }>();

  const [collection, setCollection] = useState<Collection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const fetchCollection = async () => {
      setLoading(true);
      setError('');
      setCollection(null);

      try {
        const response = await api.get('products/collections/');

        const collections = Array.isArray(response.data)
          ? response.data
          : response.data.results ?? [];

        const matchedCollection = collections.find(
          (item: Collection) => item.slug === slug
        );

        if (!matchedCollection) {
          throw new Error('Collection not found.');
        }

        if (active) {
          setCollection(matchedCollection);
        }
      } catch (err: any) {
        console.error('Collection fetch failed:', err);

        if (active) {
          setError(
            err.message === 'Collection not found.'
              ? err.message
              : 'Unable to load this collection. Please try again.'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    if (slug) {
      fetchCollection();
    } else {
      setError('Invalid collection.');
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-ivory">
        Loading collection...
      </div>
    );
  }

  if (error || !collection) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-ivory px-4">
        <h2 className="text-2xl font-serif text-ink-black mb-4">
          Collection Unavailable
        </h2>
        <p className="text-ink-black/60">
          {error || 'This collection could not be found.'}
        </p>
      </div>
    );
  }

  const products = (collection.products || []).map((product) => {
    const images = [...(product.images || [])].sort(
      (a, b) => {
        if (a.is_primary !== b.is_primary) {
          return a.is_primary ? -1 : 1;
        }

        return a.display_order - b.display_order;
      }
    );

    return {
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: Number(product.base_price),
      image: images[0]?.image_url || '',
      rating: 0,
      reviews: 0,
      variants: product.variants || []
    };
  });

  return (
    <div className="bg-ivory min-h-screen">

      {/* Collection Banner */}
      <div className="relative h-[40vh] md:h-[50vh] w-full flex items-center justify-center">

        <div className="absolute inset-0">
          <img
            src={
              collection.image_url ||
              'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop'
            }
            alt={collection.name}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-ink-black/40" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl">
          <h1 className="font-serif text-4xl md:text-6xl text-ivory mb-4">
            {collection.name}
          </h1>

          <p className="text-ivory/80 text-lg md:text-xl font-light">
            {collection.description || ''}
          </p>
        </div>
      </div>

      {/* Collection Products */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">

        {/* Products Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-champagne/40 pb-6">

          <p className="text-ink-black/70 mb-4 md:mb-0">
            {products.length} Products
          </p>

          <div className="flex gap-4">
            <button
              type="button"
              className="text-sm font-medium uppercase tracking-wider text-ink-black hover:text-dusty-rose transition-colors"
            >
              Filters
            </button>

            <button
              type="button"
              className="text-sm font-medium uppercase tracking-wider text-ink-black hover:text-dusty-rose transition-colors"
            >
              Sort By
            </button>
          </div>
        </div>

        {/* Actual Django Products */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-ink-black/60">
              No products available in this collection yet.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
