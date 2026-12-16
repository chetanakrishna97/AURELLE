
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, X, ShoppingBag } from 'lucide-react';

import { useWishlist, type WishlistItem } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

interface ProductVariant {
  id: string;
  size: string;
  color: string;
  stock_quantity: number;
}

export default function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
    wishlistCount,
    restoreItem
  } = useWishlist();

  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [activeItem, setActiveItem] = useState<WishlistItem | null>(null);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [loadingVariants, setLoadingVariants] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  const availableSizes = [
    ...new Set(variants.map(v => v.size))
  ];

  const availableColors = [
    ...new Set(
      variants
        .filter(v => v.size === selectedSize)
        .map(v => v.color)
    )
  ];

  const handleRemove = async (item: WishlistItem) => {
    const success = await removeFromWishlist(item.productId);

    if (!success) {
      showToast({
        message: 'Could not remove item.',
        type: 'error'
      });
      return;
    }

    showToast({
      message: 'Removed from wishlist',
      type: 'info',
      action: {
        label: 'Undo',
        onClick: () => {
          void restoreItem(item);
        }
      }
    });
  };

  // Load available sizes and colors before adding to cart
  const openVariantSelector = async (item: WishlistItem) => {
    setLoadingVariants(true);

    try {
      const response = await api.get(`products/${item.productId}/`);

      const availableVariants: ProductVariant[] = (
        response.data.variants ?? []
      ).filter((v: ProductVariant) => v.stock_quantity > 0);

      if (availableVariants.length === 0) {
        showToast({
          message: 'This product is currently out of stock.',
          type: 'error'
        });
        return;
      }

      const firstVariant = availableVariants[0];

      setVariants(availableVariants);
      setSelectedSize(firstVariant.size);
      setSelectedColor(firstVariant.color);
      setActiveItem(item);
    } catch (error) {
      console.error('Failed to load product variants:', error);

      showToast({
        message: 'Could not load product sizes. Please try again.',
        type: 'error'
      });
    } finally {
      setLoadingVariants(false);
    }
  };

  // Add selected variant to bag
  const handleConfirmMove = async () => {
    if (!activeItem) return;

    const variantExists = variants.some(
      v =>
        v.size === selectedSize &&
        v.color === selectedColor &&
        v.stock_quantity > 0
    );

    if (!variantExists) {
      showToast({
        message: 'Please select an available size and color.',
        type: 'error'
      });
      return;
    }

    setAddingToCart(true);

    try {
      const success = await addToCart({
        id: activeItem.productId,
        name: activeItem.name,
        price: activeItem.price,
        image: activeItem.image,
        variant: `Size: ${selectedSize}, Color: ${selectedColor}`
      });

      if (!success) {
        showToast({
          message: 'Could not add item to bag. Please try again.',
          type: 'error'
        });
        return;
      }

      const removed = await removeFromWishlist(activeItem.productId);

      if (!removed) {
        showToast({
          message: 'Added to bag, but could not remove from wishlist.',
          type: 'info'
        });
        return;
      }

      setActiveItem(null);

      showToast({
        message: 'Product successfully moved to bag!',
        type: 'success'
      });
    } finally {
      setAddingToCart(false);
    }
  };

  // Empty wishlist
  if (wishlistCount === 0) {
    return (
      <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-champagne/20 rounded-full flex items-center justify-center mb-6 text-dusty-rose">
          <Heart size={48} strokeWidth={1} />
        </div>

        <h1 className="text-3xl font-serif text-ink-black mb-4">
          Your wishlist is empty
        </h1>

        <p className="text-ink-black/60 mb-8 text-center max-w-md">
          Save your favorite items here to review them later or add them to your bag.
        </p>

        <Link
          to="/shop"
          className="bg-ink-black text-ivory px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-ink-black/80 transition-colors"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col items-center text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-ink-black mb-4">
            Your Wishlist
          </h1>

          <p className="text-ink-black/60">
            {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'} saved
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
          {wishlist.map(item => (
            <div
              key={item.id}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-ink-black/5 h-full"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Link
                  to={`/product/${item.productId}`}
                  className="block w-full h-full"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                </Link>

                <button
                  onClick={() => handleRemove(item)}
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-ink-black hover:bg-white hover:text-dusty-rose shadow-sm transition-all"
                  aria-label="Remove from wishlist"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-col flex-1 p-5 text-center items-center justify-between">
                <div>
                  <Link
                    to={`/product/${item.productId}`}
                    className="font-serif text-lg text-ink-black hover:text-muted-taupe transition-colors mb-2 line-clamp-2"
                  >
                    {item.name}
                  </Link>

                  <span className="text-sm font-bold text-ink-black mb-6 block">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  onClick={() => openVariantSelector(item)}
                  disabled={loadingVariants}
                  className="w-full border border-ink-black text-ink-black py-3 rounded-full text-xs font-bold tracking-[0.2em] uppercase flex justify-center items-center gap-2 hover:bg-ink-black hover:text-ivory transition-colors duration-300 disabled:opacity-50"
                >
                  <ShoppingBag size={14} />
                  Move to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Size and color selection popup */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl">

            <div className="flex justify-between items-center mb-6">
              <h2 className="font-serif text-2xl text-ink-black">
                Select Variant
              </h2>

              <button
                onClick={() => setActiveItem(null)}
                className="text-ink-black/60 hover:text-ink-black"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex gap-4 items-center mb-6">
              <img
                src={activeItem.image}
                alt={activeItem.name}
                className="w-20 h-24 object-cover rounded-lg"
              />

              <div>
                <h3 className="font-serif text-lg text-ink-black">
                  {activeItem.name}
                </h3>
                <p className="text-sm font-bold mt-2">
                  ₹{activeItem.price.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest mb-3">
                Select Size
              </p>

              <div className="flex flex-wrap gap-2">
                {availableSizes.map(size => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);

                      const firstColor = variants.find(
                        v => v.size === size
                      )?.color ?? '';

                      setSelectedColor(firstColor);
                    }}
                    className={`border rounded-lg px-4 py-2 text-sm ${
                      selectedSize === size
                        ? 'bg-ink-black text-white border-ink-black'
                        : 'border-ink-black/20 text-ink-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest mb-3">
                Select Color
              </p>

              <div className="flex flex-wrap gap-2">
                {availableColors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`border rounded-lg px-4 py-2 text-sm ${
                      selectedColor === color
                        ? 'bg-ink-black text-white border-ink-black'
                        : 'border-ink-black/20 text-ink-black'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleConfirmMove}
              disabled={addingToCart}
              className="w-full bg-ink-black text-white rounded-full py-4 text-xs font-bold uppercase tracking-widest hover:bg-muted-taupe disabled:opacity-50"
            >
              {addingToCart ? 'Adding...' : 'Add Selected Variant to Bag'}
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
