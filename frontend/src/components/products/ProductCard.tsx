
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

interface ProductVariant {
  id: string;
  size: string;
  color: string;
  stock_quantity: number;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  originalPrice?: number;
  variants?: ProductVariant[];
}

export default function ProductCard({ product }: { product: Product }) {
  const {
    addToCart,
    removeFromCart,
    cart,
    restoreItem: restoreCartItem
  } = useCart();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    restoreItem: restoreWishlistItem
  } = useWishlist();

  const { showToast } = useToast();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [cartLoading, setCartLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const variants = product.variants ?? [];

  const availableSizes = [
    ...new Set(
      variants
        .filter(v => v.stock_quantity > 0)
        .map(v => v.size)
    )
  ];

  const availableColors = [
    ...new Set(
      variants
        .filter(v => v.stock_quantity > 0)
        .map(v => v.color)
    )
  ];

  const currentVariant = selectedSize && selectedColor
    ? variants.find(
        v =>
          v.size === selectedSize &&
          v.color === selectedColor &&
          v.stock_quantity > 0
      )
    : undefined;

  const variantLabel = currentVariant
    ? `Size: ${currentVariant.size}, Color: ${currentVariant.color}`
    : undefined;

  const inCartItem = cart.find(
    item =>
      item.productId === product.id &&
      item.variant === variantLabel
  );

  const inCart = !!inCartItem && !!variantLabel;
  const inWishlist = isInWishlist(product.id);

  // Wishlist
  const handleWishlistToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (wishlistLoading) return;

    setWishlistLoading(true);

    try {
      if (inWishlist) {
        const itemToRestore = {
          id: '',
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image
        };

        const success = await removeFromWishlist(product.id);

        if (!success) {
          showToast({
            message: 'Could not remove from wishlist.',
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
              void restoreWishlistItem(itemToRestore);
            }
          }
        });
      } else {
        const success = await addToWishlist({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image
        });

        if (!success) {
          showToast({
            message: 'Could not add to wishlist.',
            type: 'error'
          });
          return;
        }

        showToast({
          message: 'Added to wishlist',
          type: 'success'
        });
      }
    } finally {
      setWishlistLoading(false);
    }
  };

  // Cart
  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (cartLoading) return;

    if (!selectedSize || !selectedColor) {
      setError('Select Size & Color');
      return;
    }

    if (!currentVariant || !variantLabel) {
      setError('Variant unavailable');
      return;
    }

    setError('');
    setCartLoading(true);

    try {
      if (inCartItem) {
        const itemToRestore = inCartItem;

        const success = await removeFromCart(inCartItem.id);

        if (!success) {
          showToast({
            message: 'Could not remove item from bag.',
            type: 'error'
          });
          return;
        }

        showToast({
          message: 'Removed from bag',
          type: 'info',
          action: {
            label: 'Undo',
            onClick: () => {
              void restoreCartItem(itemToRestore);
            }
          }
        });

        return;
      }

      const success = await addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: variantLabel
      });

      if (!success) {
        showToast({
          message: 'Could not add item to bag. Please try again.',
          type: 'error'
        });
        return;
      }

      showToast({
        message: 'Added to bag successfully!',
        type: 'success'
      });
    } catch (err) {
      console.error('Cart operation failed:', err);

      showToast({
        message: 'Something went wrong. Please try again.',
        type: 'error'
      });
    } finally {
      setCartLoading(false);
    }
  };

  return (
    <div className="group flex flex-col cursor-pointer w-full bg-[#F9F8F6] rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-premium transition-all duration-500 border border-champagne/50">

      <div className="relative aspect-[3/4] overflow-hidden w-full bg-champagne/10">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-[1.2s] group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        <button
          onClick={handleWishlistToggle}
          disabled={wishlistLoading}
          className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm hover:scale-110 disabled:opacity-60 ${
            inWishlist
              ? 'bg-dusty-rose text-white'
              : 'bg-white/90 text-ink-black/70 hover:text-dusty-rose'
          }`}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={16} className={inWishlist ? 'fill-current' : ''} />
        </button>

        {product.originalPrice && product.originalPrice > product.price && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-[#A34A42] text-white text-[10px] font-bold px-3 py-1 rounded-full">
              {Math.round(
                ((product.originalPrice - product.price) / product.originalPrice) * 100
              )}% OFF
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col px-4 py-4 min-h-[250px] text-left">
        <div className="min-h-10">
          <Link
            to={`/product/${product.id}`}
            className="text-sm font-semibold tracking-wide text-ink-black hover:text-dusty-rose line-clamp-2"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-center gap-1 mt-1">
          <span className="text-[#cfa45d] text-xs">★</span>
          <span className="text-xs text-muted-taupe">
            {product.rating || 'New'}
          </span>

          {product.reviews > 0 && (
            <span className="text-[10px] text-ink-black/40">
              ({product.reviews})
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-sm font-bold text-ink-black">
            ₹{product.price.toLocaleString('en-IN')}
          </span>

          {product.originalPrice && (
            <span className="text-xs text-ink-black/40 line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-col gap-2 min-h-[48px]">
          <div className="flex justify-between items-center">
            <div className="flex gap-1.5 flex-wrap">
              {availableColors.map(color => (
                <button
                  key={color}
                  onClick={() => {
                    setSelectedColor(color);
                    setError('');
                  }}
                  className={`px-2 py-1 text-[9px] rounded border ${
                    selectedColor === color
                      ? 'border-ink-black bg-ink-black text-white'
                      : 'border-ink-black/20 bg-white text-ink-black'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>

            {error && (
              <span className="text-[9px] font-bold text-[#A34A42]">
                {error}
              </span>
            )}
          </div>

          <div className="flex gap-1 flex-wrap">
            {availableSizes.map(size => (
              <button
                key={size}
                onClick={() => {
                  setSelectedSize(size);
                  setError('');
                }}
                className={`h-6 min-w-7 px-1 text-[9px] font-bold rounded ${
                  selectedSize === size
                    ? 'bg-ink-black text-ivory'
                    : 'bg-white border border-ink-black/20 text-ink-black'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={variants.length === 0 || cartLoading}
          className={`w-full py-2 mt-auto rounded-lg text-[10px] font-semibold tracking-widest uppercase flex justify-center items-center gap-1.5 transition-all ${
            variants.length === 0
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : inCart
                ? 'bg-ink-black/10 text-ink-black'
                : 'bg-ink-black text-ivory hover:bg-muted-taupe'
          }`}
        >
          {variants.length === 0 ? (
            'Out of Stock'
          ) : cartLoading ? (
            'Please Wait...'
          ) : inCart ? (
            <><Check size={14} /> Remove Variant</>
          ) : (
            <><ShoppingBag size={14} /> Add to Bag</>
          )}
        </button>
      </div>
    </div>
  );
}
