import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Check, Minus, Plus, ChevronRight, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { getProductById, getProductImages, getRelatedProducts } from '../data/mockData';
import ProductCard from '../components/products/ProductCard';

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const COLORS = [
  { name: 'Onyx Black', hex: '#1a1a1a' },
  { name: 'Ivory White', hex: '#fdfbf7' },
  { name: 'Midnight Navy', hex: '#1e293b' },
];

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { cart, addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const product = id ? getProductById(id) : undefined;

  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const [images, setImages] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0].name);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    if (product) {
      const imgs = getProductImages(product.image);
      setImages(imgs);
      setSelectedImage(imgs[0]);
      // Reset state on product change
      setSelectedSize(null);
      setQuantity(1);
      setError('');
    }
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-ivory pt-32 pb-24 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-serif text-ink-black mb-4">Product Not Found</h1>
        <Link to="/shop" className="text-muted-taupe hover:text-ink-black underline underline-offset-4">Return to Shop</Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const inCart = cart.some(item => item.productId === product.id);
  const discountPercent = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  // Fetch more related products to split across two rows
  const relatedProducts = getRelatedProducts(product.id, 16);
  const row1Items = relatedProducts.slice(0, 8);
  const row2Items = relatedProducts.slice(8, 16);

  // Deterministic out-of-stock sizes based on product ID length
  const outOfStockSizes = SIZES.filter((_, idx) => (product.id.length + idx) % 5 === 0);
  const isLowStock = product.id.length % 3 === 0;

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      showToast({ message: 'Removed from wishlist', type: 'info' });
    } else {
      addToWishlist({ id: product.id, name: product.name, price: product.price, image: product.image });
      showToast({ message: 'Added to wishlist', type: 'success' });
    }
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size');
      return;
    }
    setError('');

    const variant = `Size: ${selectedSize}, Color: ${selectedColor}`;

    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, variant, quantity });
    showToast({ message: `Added ${quantity} ${product.name} to bag`, type: 'success' });
  };

  return (
    <div className="min-h-screen bg-ivory pt-24 pb-24">

      {/* Breadcrumbs */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-ink-black/50">
          <Link to="/" className="hover:text-ink-black transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-ink-black transition-colors">Shop</Link>
          <ChevronRight size={10} />
          <span className="text-ink-black truncate">{product.name}</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Left Column - Image Gallery */}
          <div className="lg:w-[45%] flex flex-col gap-3">
            <div className="w-full aspect-[3/4] bg-champagne/10 rounded-xl overflow-hidden relative shadow-sm border border-champagne/30">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300 animate-in fade-in"
                key={selectedImage}
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop'; }}
              />
              {discountPercent > 0 && (
                <div className="absolute top-6 left-6 z-10">
                  <span className="bg-[#A34A42] text-white text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full shadow-md">
                    {discountPercent}% OFF
                  </span>
                </div>
              )}
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-ink-black shadow-md' : 'border-transparent opacity-60 hover:opacity-100 hover:border-ink-black/20'}`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx+1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop'; }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Product Details */}
          <div className="lg:w-[55%] flex flex-col pt-0">
            <h1 className="text-2xl md:text-4xl font-serif text-ink-black mb-3 leading-tight">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center text-[#cfa45d] gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-current" : ""} />
                ))}
                <span className="text-sm font-medium ml-2 text-muted-taupe">{product.rating}</span>
              </div>
              <span className="w-1 h-1 rounded-full bg-ink-black/20"></span>
              <span className="text-sm text-ink-black/60 font-semibold">{product.reviews} Reviews</span>
              <span className="w-1 h-1 rounded-full bg-ink-black/20"></span>
              <span className={`text-xs font-bold tracking-widest uppercase ${isLowStock ? 'text-[#A34A42]' : 'text-green-600'}`}>
                {isLowStock ? 'Low Stock' : 'In Stock'}
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-1">
              <span className={`text-2xl font-bold ${product.originalPrice ? 'text-[#A34A42]' : 'text-ink-black'}`}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-ink-black/40 line-through font-semibold">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            {product.originalPrice && (
              <div className="text-xs font-bold text-[#cfa45d] tracking-wider mb-5">
                YOU SAVE ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
              </div>
            )}

            <p className="text-ink-black/70 mb-6 text-sm leading-relaxed">
              Experience the pinnacle of luxury and comfort with our {product.name}. Crafted with meticulous attention to detail from the finest materials, this piece is designed to seamlessly blend timeless elegance with modern versatility. Elevate your everyday wardrobe instantly.
            </p>

            {/* Colors */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold tracking-widest uppercase text-ink-black">Color</span>
                <span className="text-sm text-ink-black/60">{selectedColor}</span>
              </div>
              <div className="flex gap-4">
                {COLORS.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-8 h-8 rounded-full transition-all ${selectedColor === color.name ? 'ring-2 ring-offset-2 ring-ink-black' : 'ring-1 ring-black/10 hover:ring-black/30'}`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.name}`}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8 relative">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold tracking-widest uppercase text-ink-black">Size</span>
                <button className="text-xs font-bold text-ink-black/50 hover:text-ink-black underline underline-offset-4 tracking-widest uppercase">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {SIZES.map(size => {
                  const isOutOfStock = outOfStockSizes.includes(size);
                  return (
                    <button
                      key={size}
                      disabled={isOutOfStock}
                      onClick={() => { setSelectedSize(size); setError(''); }}
                      className={`min-w-[3.5rem] h-10 flex items-center justify-center rounded-lg text-xs font-bold transition-all border ${
                        isOutOfStock
                          ? 'bg-ink-black/5 text-ink-black/30 border-transparent cursor-not-allowed line-through'
                          : selectedSize === size
                            ? 'bg-ink-black text-white border-ink-black'
                            : 'bg-white text-ink-black hover:border-ink-black/50 border-ink-black/10 shadow-sm'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              {error && <p className="absolute -bottom-5 text-[10px] font-bold text-[#A34A42] tracking-wider uppercase">{error}</p>}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8 mt-2">
              <div className="flex items-center border border-ink-black/20 rounded-xl h-12 w-28 bg-white">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="flex-1 flex justify-center items-center text-ink-black/60 hover:text-ink-black transition-colors h-full">
                  <Minus size={14} />
                </button>
                <span className="flex-1 text-center text-xs font-bold text-ink-black">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="flex-1 flex justify-center items-center text-ink-black/60 hover:text-ink-black transition-colors h-full">
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                  inCart
                    ? 'bg-ink-black/10 text-ink-black border border-ink-black/20'
                    : 'bg-ink-black text-ivory hover:bg-ink-black/80'
                }`}
              >
                <ShoppingBag size={18} />
                {inCart ? 'Added to Bag' : 'Add to Bag'}
              </button>

              <button
                onClick={handleWishlistToggle}
                className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${inWishlist ? 'border-dusty-rose bg-dusty-rose/10 text-dusty-rose' : 'border-ink-black/20 text-ink-black hover:border-dusty-rose hover:text-dusty-rose bg-white'}`}
              >
                <Heart size={18} className={inWishlist ? 'fill-current' : ''} />
              </button>
            </div>

            {/* Highlights */}
            <div className="border-t border-ink-black/10 pt-6 space-y-3 text-xs text-ink-black/70">
              <div className="flex gap-3 items-center"><Check size={14} className="text-muted-taupe shrink-0"/> <p>Complimentary shipping on orders over ₹5,000.</p></div>
              <div className="flex gap-3 items-center"><Check size={14} className="text-muted-taupe shrink-0"/> <p>30-day seamless return policy.</p></div>
              <div className="flex gap-3 items-center"><Check size={14} className="text-muted-taupe shrink-0"/> <p>100% Secure Checkout.</p></div>
            </div>

          </div>
        </div>
      </div>

      {/* Related Products Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-ink-black/10 mt-12">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-serif text-ink-black">You May Also Like</h2>
        </div>

        {/* Row 1 */}
        <div className="mb-8 relative group">
          <div className="absolute top-1/2 -left-4 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
            <button
              onClick={() => { if(row1Ref.current) row1Ref.current.scrollBy({ left: -400, behavior: 'smooth' })}}
              className="w-10 h-10 bg-white rounded-full border border-ink-black/10 shadow-md flex items-center justify-center text-ink-black hover:bg-ink-black hover:text-white transition-colors"
            >
              <ChevronRight className="rotate-180" size={16} />
            </button>
          </div>
          <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
            <button
              onClick={() => { if(row1Ref.current) row1Ref.current.scrollBy({ left: 400, behavior: 'smooth' })}}
              className="w-10 h-10 bg-white rounded-full border border-ink-black/10 shadow-md flex items-center justify-center text-ink-black hover:bg-ink-black hover:text-white transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div ref={row1Ref} className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide flex gap-6 snap-x snap-mandatory" style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch', willChange: 'transform' }}>
            {row1Items.map(rp => (
              <div key={rp.id} className="w-[280px] shrink-0 snap-start" style={{ transform: 'translateZ(0)' }}>
                <ProductCard product={rp} />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="relative group">
          <div className="absolute top-1/2 -left-4 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
            <button
              onClick={() => { if(row2Ref.current) row2Ref.current.scrollBy({ left: -400, behavior: 'smooth' })}}
              className="w-10 h-10 bg-white rounded-full border border-ink-black/10 shadow-md flex items-center justify-center text-ink-black hover:bg-ink-black hover:text-white transition-colors"
            >
              <ChevronRight className="rotate-180" size={16} />
            </button>
          </div>
          <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
            <button
              onClick={() => { if(row2Ref.current) row2Ref.current.scrollBy({ left: 400, behavior: 'smooth' })}}
              className="w-10 h-10 bg-white rounded-full border border-ink-black/10 shadow-md flex items-center justify-center text-ink-black hover:bg-ink-black hover:text-white transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div ref={row2Ref} className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide flex gap-6 snap-x snap-mandatory" style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch', willChange: 'transform' }}>
            {row2Items.map(rp => (
              <div key={rp.id} className="w-[280px] shrink-0 snap-start" style={{ transform: 'translateZ(0)' }}>
                <ProductCard product={rp} />
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
