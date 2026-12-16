import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { searchProducts } from '../../data/mockData';
import type { Product } from '../../data/mockData';

interface SearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchDropdown({ isOpen, onClose }: SearchDropdownProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setResults([]);
      setSelectedIndex(-1);
    }
  }, [isOpen]);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        isOpen
      ) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Handle live search
  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      setSelectedIndex(-1);
      return;
    }
    const timer = setTimeout(() => {
      const searchResults = searchProducts(query);
      setResults(searchResults);
      setSelectedIndex(-1);
    }, 300); // Debounce
    return () => clearTimeout(timer);
  }, [query]);

  const handleResultClick = (id: string) => {
    onClose();
    navigate(`/product/${id}`);
  };

  const maxPreviewCount = Math.min(4, results.length);
  // Total focusable items: 1 (top search button) + maxPreviewCount (products) + 1 (bottom view all button)
  const totalFocusableItems = 1 + maxPreviewCount + 1;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < totalFocusableItems - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();

      if (selectedIndex === -1 || selectedIndex === 0 || selectedIndex === totalFocusableItems - 1) {
        // -1 (typing), 0 (top search block), last index (view all block) -> all go to search page
        onClose();
        navigate(`/shop?q=${encodeURIComponent(query)}`);
      } else if (selectedIndex > 0 && selectedIndex <= maxPreviewCount) {
        // Product clicked
        handleResultClick(results[selectedIndex - 1].id);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div ref={dropdownRef} className="relative w-full sm:w-64 md:w-80 lg:w-96">
      {/* Inline Input Field */}
      <div className="flex items-center bg-white border border-ink-black/20 rounded-md shadow-sm overflow-hidden focus-within:border-[#cfa45d] transition-colors">
        <div className="pl-3 py-2 text-ink-black/40">
          <Search size={16} strokeWidth={2} />
        </div>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full py-2 px-2 text-sm text-ink-black focus:outline-none bg-transparent placeholder:text-ink-black/40"
        />
        <button
          onClick={onClose}
          className="pr-3 py-2 text-ink-black/40 hover:text-dusty-rose transition-colors"
          aria-label="Close search"
        >
          <X size={16} strokeWidth={2} />
        </button>
      </div>

      {/* Dropdown Results */}
      {query.trim() !== '' && (
        <div className="absolute top-full right-0 left-0 mt-2 bg-ivory border border-ink-black/10 rounded-md shadow-xl overflow-hidden z-[100] max-h-96 overflow-y-auto">
          {results.length === 0 ? (
            <div className="p-4 text-center text-sm text-ink-black/60 italic">
              No products found for "{query}"
            </div>
          ) : (
            <div className="py-2">
              {/* Top Category / Search Suggestion */}
              <div
                onClick={() => {
                  onClose();
                  navigate(`/shop?q=${encodeURIComponent(query)}`);
                }}
                onMouseEnter={() => setSelectedIndex(0)}
                className={`flex items-center gap-4 p-4 cursor-pointer transition-colors border-b border-ink-black/10 ${
                  selectedIndex === 0 ? 'bg-black/5' : 'hover:bg-black/5'
                }`}
              >
                <div className="bg-[#cfa45d]/20 p-2 rounded text-[#cfa45d]">
                  <Search size={20} strokeWidth={2} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-ink-black uppercase tracking-wider">Search for "{query}"</span>
                  <span className="text-xs text-ink-black/60">{results.length} related items</span>
                </div>
              </div>

              {/* Limited Products Preview */}
              <div className="pt-2">
                <p className="px-4 pb-2 text-[10px] font-bold tracking-widest text-ink-black/40 uppercase">Top Matches</p>
                {results.slice(0, maxPreviewCount).map((product, index) => (
                  <div
                    key={product.id}
                    onClick={() => handleResultClick(product.id)}
                    onMouseEnter={() => setSelectedIndex(index + 1)}
                    className={`flex items-center gap-3 p-3 cursor-pointer transition-colors ${
                      selectedIndex === index + 1 ? 'bg-black/5' : 'hover:bg-black/5'
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop';
                        (e.target as HTMLImageElement).onerror = null;
                      }}
                      className="w-12 h-16 object-cover rounded-sm bg-champagne/10 shrink-0"
                    />
                    <div className="flex flex-col flex-1 min-w-0 text-left">
                      <span className="text-sm font-semibold text-ink-black truncate">{product.name}</span>
                      {product.category && (
                        <span className="text-[10px] uppercase tracking-widest text-ink-black/50 truncate">
                          {product.category}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col items-end shrink-0">
                      <span className={`text-xs font-bold ${product.originalPrice ? 'text-[#A34A42]' : 'text-ink-black'}`}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-ink-black/40 line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom View All */}
              <button
                onClick={() => {
                  onClose();
                  navigate(`/shop?q=${encodeURIComponent(query)}`);
                }}
                className={`w-full text-center py-3 text-xs font-bold tracking-widest uppercase border-t border-ink-black/10 transition-colors mt-2 ${
                  selectedIndex === totalFocusableItems - 1 ? 'bg-[#cfa45d] text-ink-black' : 'text-[#cfa45d] hover:bg-[#cfa45d] hover:text-ink-black'
                }`}
                onMouseEnter={() => setSelectedIndex(totalFocusableItems - 1)}
              >
                View all {results.length} results
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
