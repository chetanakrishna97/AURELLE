
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode
} from 'react';

import api from '../services/api';
import { useAuth } from './AuthContext';

export interface WishlistItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
}

interface WishlistContextType {
  wishlist: WishlistItem[];
  addToWishlist: (product: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => Promise<boolean>;
  removeFromWishlist: (productId: string) => Promise<boolean>;
  isInWishlist: (productId: string) => boolean;
  wishlistCount: number;
  restoreItem: (item: WishlistItem) => Promise<boolean>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);

const LOCAL_STORAGE_KEY = 'aurelle_guest_wishlist';

export const WishlistProvider = ({
  children
}: {
  children: ReactNode
}) => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const { isAuthenticated } = useAuth();

  // Fetch wishlist from Django
  const fetchWishlist = async () => {
    try {
      const response = await api.get('wishlist/');
      const items = response.data.items ?? [];

      const formattedItems: WishlistItem[] = items.map((item: any) => {
        const product = item.product_details;

        return {
          id: String(item.id),
          productId: String(product?.id ?? item.product),
          name: product?.name ?? 'Product',
          price: Number(product?.base_price ?? 0),
          image: product?.image ?? ''
        };
      });

      setWishlist(formattedItems);
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
    }
  };

  // Load guest or authenticated wishlist
  useEffect(() => {
    const loadWishlist = async () => {
      setIsLoaded(false);

      if (isAuthenticated) {
        await fetchWishlist();
      } else {
        try {
          const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
          setWishlist(stored ? JSON.parse(stored) : []);
        } catch {
          setWishlist([]);
        }
      }

      setIsLoaded(true);
    };

    loadWishlist();
  }, [isAuthenticated]);

  // Save guest wishlist
  useEffect(() => {
    if (isLoaded && !isAuthenticated) {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify(wishlist)
      );
    }
  }, [wishlist, isLoaded, isAuthenticated]);

  // Add product
  const addToWishlist = async (product: {
    id: string;
    name: string;
    price: number;
    image: string;
  }): Promise<boolean> => {
    if (isInWishlist(product.id)) return true;

    if (!isAuthenticated) {
      setWishlist(prev => [
        ...prev,
        {
          id: `guest_${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image
        }
      ]);

      return true;
    }

    try {
      await api.post('wishlist/add/', {
        product: product.id
      });

      await fetchWishlist();
      return true;
    } catch (error) {
      console.error('Failed to add wishlist item:', error);
      return false;
    }
  };

  // Remove product
  const removeFromWishlist = async (
    productId: string
  ): Promise<boolean> => {
    if (!isAuthenticated) {
      setWishlist(prev =>
        prev.filter(item => item.productId !== productId)
      );

      return true;
    }

    const item = wishlist.find(
      item => item.productId === productId
    );

    if (!item) return true;

    try {
      await api.delete(`wishlist/remove/${item.id}/`);
      await fetchWishlist();
      return true;
    } catch (error) {
      console.error('Failed to remove wishlist item:', error);
      return false;
    }
  };

  // Check product
  const isInWishlist = (productId: string) => {
    return wishlist.some(
      item => item.productId === productId
    );
  };

  // Restore removed product
  const restoreItem = async (
    item: WishlistItem
  ): Promise<boolean> => {
    return addToWishlist({
      id: item.productId,
      name: item.name,
      price: item.price,
      image: item.image
    });
  };

  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        wishlistCount,
        restoreItem
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      'useWishlist must be used within a WishlistProvider'
    );
  }

  return context;
};
