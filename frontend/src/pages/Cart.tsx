import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, X, ArrowRight, ShoppingBag, CheckSquare, Square } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function Cart() {
  const {
    cart, removeFromCart, updateQuantity,
    cartCount, restoreItem,
    toggleSelection, toggleAllSelection,
    selectedCartCount, selectedCartTotal
  } = useCart();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleRemove = (item: any) => {
    removeFromCart(item.id);
    showToast({
      message: 'Removed from bag',
      type: 'info',
      action: {
        label: 'Undo',
        onClick: () => restoreItem(item)
      }
    });
  };

  if (cartCount === 0) {
    return (
      <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-champagne/20 rounded-full flex items-center justify-center mb-6 text-muted-taupe">
          <ShoppingBag size={48} strokeWidth={1} />
        </div>
        <h1 className="text-3xl font-serif text-ink-black mb-4">Your bag is empty</h1>
        <p className="text-ink-black/60 mb-8 text-center max-w-md">Looks like you haven't added anything to your bag yet. Discover our latest arrivals and timeless classics.</p>
        <Link to="/shop" className="bg-ink-black text-ivory px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-ink-black/80 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-ink-black mb-12 text-center">Your Bag</h1>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Cart Items */}
          <div className="lg:w-2/3 flex flex-col gap-8">
            <div className="hidden md:grid grid-cols-12 gap-4 text-xs font-bold tracking-[0.2em] uppercase text-ink-black/50 border-b border-ink-black/10 pb-4">
              <div className="col-span-6 flex items-center gap-4">
                <button
                  onClick={() => toggleAllSelection(cart.some(item => item.selected === false))}
                  className="hover:text-ink-black transition-colors flex items-center gap-2"
                >
                  {cart.every(item => item.selected !== false) ? <CheckSquare size={16} /> : <Square size={16} />}
                  <span>Product</span>
                </button>
              </div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-3 text-right">Total</div>
            </div>

            {cart.map((item) => (
              <div key={item.id} className={`flex flex-col md:grid md:grid-cols-12 gap-6 items-center py-6 border-b border-ink-black/10 relative group transition-opacity ${item.selected === false ? 'opacity-50 grayscale-[0.5]' : ''}`}>
                {/* Product Info */}
                <div className="col-span-6 flex items-center gap-4 w-full">
                  <button
                    onClick={() => toggleSelection(item.id)}
                    className="text-ink-black/40 hover:text-ink-black transition-colors shrink-0"
                  >
                    {item.selected !== false ? <CheckSquare size={20} className="text-ink-black" /> : <Square size={20} />}
                  </button>
                  <div className="w-24 h-32 shrink-0 bg-champagne/10 rounded overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop';
                      }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <Link to={`/product/${item.productId}`} className="font-serif text-lg text-ink-black hover:text-muted-taupe transition-colors mb-0.5 line-clamp-1">{item.name}</Link>
                    {item.variant && <span className="text-xs text-ink-black/60 mb-2 font-medium">{item.variant.replace('Size: ', '').replace('Color: ', '')}</span>}
                    <span className="text-sm font-semibold text-ink-black/70 mb-3">₹{item.price.toLocaleString('en-IN')}</span>
                    <button
                      onClick={() => handleRemove(item)}
                      className="text-xs font-bold uppercase tracking-wider text-dusty-rose hover:text-ink-black transition-colors self-start flex items-center gap-1"
                    >
                      <X size={12} /> Remove
                    </button>
                  </div>
                </div>

                {/* Quantity Control */}
                <div className="col-span-3 flex justify-center w-full md:w-auto">
                  <div className="flex items-center border border-ink-black/20 rounded-full h-10 w-28">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className={`flex-1 flex justify-center items-center transition-colors h-full ${item.quantity <= 1 ? 'text-ink-black/20 cursor-not-allowed' : 'text-ink-black/60 hover:text-ink-black'}`}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="flex-1 text-center text-sm font-semibold text-ink-black">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex-1 flex justify-center items-center text-ink-black/60 hover:text-ink-black transition-colors h-full"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Item Total */}
                <div className="col-span-3 text-right w-full md:w-auto">
                  <span className="text-base font-bold text-ink-black">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Box */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-sm border border-ink-black/5 p-8 sticky top-32">
              <h2 className="text-2xl font-serif text-ink-black mb-6">Order Summary</h2>

              <div className="flex flex-col gap-4 text-sm mb-6 border-b border-ink-black/10 pb-6">
                <div className="flex justify-between text-ink-black/70">
                  <span>Subtotal ({selectedCartCount} selected)</span>
                  <span>₹{selectedCartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-ink-black/70">
                  <span>Shipping</span>
                  <span className="text-muted-taupe italic">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-ink-black/70">
                  <span>Taxes</span>
                  <span className="text-muted-taupe italic">Calculated at checkout</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8">
                <span className="text-lg font-bold text-ink-black">Estimated Total</span>
                <span className="text-2xl font-bold text-ink-black">₹{selectedCartTotal.toLocaleString('en-IN')}</span>
              </div>

              {selectedCartCount === 0 && (
                <div className="text-dusty-rose text-xs font-bold uppercase tracking-wider mb-4 text-center">
                  Please select at least one item
                </div>
              )}

              <button
                onClick={() => navigate('/checkout')}
                disabled={selectedCartCount === 0}
                className={`w-full py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase flex justify-center items-center gap-2 transition-all shadow-md ${selectedCartCount > 0 ? 'bg-ink-black text-ivory hover:bg-ink-black/80 hover:shadow-lg' : 'bg-ink-black/10 text-ink-black/40 cursor-not-allowed'}`}
              >
                Proceed to Checkout <ArrowRight size={14} />
              </button>

              <div className="mt-6 flex items-center justify-center gap-4 opacity-50">
                <img src="https://cdn-icons-png.flaticon.com/512/196/196578.png" alt="Visa" className="h-4 grayscale" />
                <img src="https://cdn-icons-png.flaticon.com/512/196/196561.png" alt="Mastercard" className="h-4 grayscale" />
                <img src="https://cdn-icons-png.flaticon.com/512/196/196565.png" alt="Paypal" className="h-4 grayscale" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
