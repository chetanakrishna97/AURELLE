import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu } from 'lucide-react';
import DesktopMegaMenu from './DesktopMegaMenu';
import MobileNavDrawer from './MobileNavDrawer';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import SearchDropdown from './SearchDropdown';

export default function GlobalNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();

  // Determine if the current page is image-heavy at the top (like Home)
  const isImageHeavy = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use transparent background when at the top of an image-heavy page, otherwise solid
  const navBackground = (isImageHeavy && !isScrolled)
    ? 'bg-transparent text-ivory'
    : 'bg-ivory text-ink-black border-b border-champagne/40 backdrop-blur-md';

  const logoColor = (isImageHeavy && !isScrolled) ? 'text-ivory' : 'text-ink-black';
  const iconColor = (isImageHeavy && !isScrolled) ? 'text-ivory hover:text-champagne' : 'text-ink-black hover:text-dusty-rose';

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ease-out ${navBackground}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20 md:gap-16">
            {/* Mobile Menu Button */}
            <div className="flex md:hidden flex-1">
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open mobile menu"
                className={`p-2 -ml-2 ${iconColor} transition-colors`}
              >
                <Menu size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Logo */}
            <div className="flex-1 md:flex-none flex justify-center md:justify-start">
              <Link to="/" className={`font-serif text-2xl md:text-3xl font-bold tracking-wider uppercase ${logoColor} transition-colors duration-300`}>
                AURELLE
              </Link>
            </div>

            {/* Desktop Navigation */}
            <DesktopMegaMenu isImageHeavy={isImageHeavy} isScrolled={isScrolled} />

            {/* Icons */}
            <div className="flex flex-1 justify-end items-center space-x-4 md:space-x-6">
              {isSearchOpen ? (
                <SearchDropdown isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
              ) : (
                <button onClick={() => setIsSearchOpen(true)} aria-label="Search" className={`${iconColor} transition-colors`}>
                  <Search size={22} strokeWidth={1.5} />
                </button>
              )}

              <Link to="/wishlist" aria-label="Wishlist" className={`hidden sm:block ${iconColor} transition-colors relative`}>
                <Heart size={22} strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-dusty-rose text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-transparent">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="relative group hidden sm:block">
                  <Link to="/profile" aria-label="Account" className={`${iconColor} transition-colors`}>
                    <User size={22} strokeWidth={1.5} />
                  </Link>
                  <div className="absolute right-0 mt-4 w-48 bg-white border border-champagne/40 shadow-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {user?.role === 'ADMIN' && (
                      <Link to="/admin" className="block w-full text-left px-4 py-3 text-xs font-semibold tracking-wider text-ink-black hover:bg-champagne/10 uppercase border-b border-champagne/20">
                        Admin Dashboard
                      </Link>
                    )}
                    <button onClick={logout} className="w-full text-left px-4 py-3 text-xs font-semibold tracking-wider text-ink-black hover:bg-champagne/10 uppercase">
                      Log Out
                    </button>
                  </div>
                </div>
              ) : (
                <Link to="/login" aria-label="Login" className={`hidden sm:block text-[11px] font-bold tracking-widest uppercase ${iconColor} transition-colors`}>
                  Log In
                </Link>
              )}

              <Link to="/cart" aria-label="Cart" className={`${iconColor} transition-colors relative`}>
                <ShoppingBag size={22} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-dusty-rose text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-transparent">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />


    </>
  );
}
