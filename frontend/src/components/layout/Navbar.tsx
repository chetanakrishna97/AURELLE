import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-ivory/90 backdrop-blur-md border-b border-champagne">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-serif text-2xl font-bold tracking-wider text-ink-black uppercase">
              AURELLE
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/shop?category=new-in" className="text-sm font-medium text-ink-black hover:text-dusty-rose transition-colors duration-300">
              New In
            </Link>
            <Link to="/shop" className="text-sm font-medium text-ink-black hover:text-dusty-rose transition-colors duration-300">
              Shop
            </Link>
            <Link to="/shop?category=collections" className="text-sm font-medium text-ink-black hover:text-dusty-rose transition-colors duration-300">
              Collections
            </Link>
            <Link to="/shop?sale=true" className="text-sm font-medium text-dusty-rose hover:text-ink-black transition-colors duration-300">
              Sale
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button aria-label="Search" className="text-ink-black hover:text-dusty-rose transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link to="/login" aria-label="Wishlist" className="hidden sm:block text-ink-black hover:text-dusty-rose transition-colors">
              <Heart size={20} strokeWidth={1.5} />
            </Link>
            <Link to="/login" aria-label="Account" className="hidden sm:block text-ink-black hover:text-dusty-rose transition-colors">
              <User size={20} strokeWidth={1.5} />
            </Link>
            <Link to="/cart" aria-label="Cart" className="text-ink-black hover:text-dusty-rose transition-colors relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-2 bg-dusty-rose text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
