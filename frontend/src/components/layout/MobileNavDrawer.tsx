import { Link } from 'react-router-dom';
import { X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNavDrawer({ isOpen, onClose }: MobileNavDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-ink-black/40 z-[60] backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-y-0 left-0 w-[85%] max-w-md bg-ivory z-[70] shadow-2xl flex flex-col h-full overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-champagne">
              <span className="font-serif text-xl tracking-wider uppercase text-ink-black">AURELLE</span>
              <button onClick={onClose} className="p-2 text-ink-black hover:text-dusty-rose transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 py-6 px-4 space-y-6">
              <div className="space-y-4">
                <Link to="/" onClick={onClose} className="block text-lg font-medium text-ink-black">Home</Link>
                <Link to="/new-in" onClick={onClose} className="block text-lg font-medium text-ink-black">New In</Link>
                <Link to="/sale" onClick={onClose} className="block text-lg font-medium text-dusty-rose">Sale</Link>
              </div>

              <div className="h-px bg-champagne/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-taupe">Clothing</h3>
                <ul className="space-y-3 pl-2">
                  <li><Link to="/shop" onClick={onClose} className="text-ink-black/80 font-semibold flex justify-between items-center">Shop All Clothing <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=t-shirts" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">T-Shirts <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=shirts" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Shirts <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=jeans" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Jeans <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=hoodies" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Hoodies <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=jackets" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Jackets <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=dresses" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Dresses <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=ethnic-wear" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Ethnic Wear <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=sweaters" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Sweaters <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=activewear" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Activewear <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=loungewear" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Loungewear <ChevronRight size={16} className="text-champagne"/></Link></li>
                </ul>
              </div>

              <div className="h-px bg-champagne/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-taupe">Workwear</h3>
                <ul className="space-y-3 pl-2">
                  <li><Link to="/shop" onClick={onClose} className="text-ink-black/80 font-semibold flex justify-between items-center">Shop All Workwear <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=formal-shirts" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Formal Shirts <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=formal-trousers" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Formal Trousers <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=blazers" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Blazers <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=office-dresses" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Office Dresses <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=skirts" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Skirts <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=business-suits" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Business Suits <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=shoes" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Shoes <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=briefcases" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Briefcases <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=belts" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Belts <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=ties" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Ties <ChevronRight size={16} className="text-champagne"/></Link></li>
                </ul>
              </div>

              <div className="h-px bg-champagne/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-taupe">Collections</h3>
                <ul className="space-y-3 pl-2">
                  <li><Link to="/collections" onClick={onClose} className="text-ink-black/80 font-semibold flex justify-between items-center">Shop All Collections <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/collections?category=summer-collection" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Summer Collection <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/collections?category=winter-collection" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Winter Collection <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/collections?category=party-wear" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Party Wear <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/collections?category=casual-collection" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Casual Collection <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/collections?category=wedding-collection" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Wedding Collection <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/collections?category=premium-collection" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Premium Collection <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/collections?category=essentials" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Essentials <ChevronRight size={16} className="text-champagne"/></Link></li>
                </ul>
              </div>

              <div className="h-px bg-champagne/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-taupe">Sale</h3>
                <ul className="space-y-3 pl-2">
                  <li><Link to="/sale" onClick={onClose} className="text-ink-black/80 font-semibold flex justify-between items-center">Shop All Sale <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/sale?category=up-to-30-off" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Up to 30% Off <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/sale?category=up-to-50-off" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Up to 50% Off <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/sale?category=up-to-70-off" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Up to 70% Off <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/sale?category=buy-1-get-1" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Buy 1 Get 1 <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/sale?category=clearance" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Clearance <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/sale?category=last-chance" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Last Chance <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/sale?category=under-999" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Under ₹999 <ChevronRight size={16} className="text-champagne"/></Link></li>
                </ul>
              </div>

            </div>

            {/* Footer */}
            <div className="p-6 bg-champagne/10 mt-auto border-t border-champagne">
              <div className="space-y-4">
                <Link to="/login" onClick={onClose} className="block text-center bg-ink-black text-ivory py-3 text-sm font-medium tracking-wider uppercase">Log In / Register</Link>
                <div className="flex justify-between text-sm text-ink-black/60 pt-4 border-t border-champagne/50">
                  <Link to="/wishlist" onClick={onClose}>Wishlist</Link>
                  <Link to="/shop" onClick={onClose}>Help & FAQ</Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
