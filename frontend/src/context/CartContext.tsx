
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode
} from 'react';

import api from '../services/api';
import { useAuth } from './AuthContext';

export interface CartItem {
  id: string;
  productId: string;
  variant?: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  selected?: boolean;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: {
    id: string;
    name: string;
    price: number;
    image: string;
    variant?: string;
    quantity?: number;
  }) => Promise<boolean>;
  removeFromCart: (id: string) => Promise<boolean>;
  updateQuantity: (id: string, quantity: number) => Promise<boolean>;
  toggleSelection: (id: string) => void;
  toggleAllSelection: (selected: boolean) => void;
  removeSelectedItems: () => Promise<boolean>;
  restoreItem: (item: CartItem) => Promise<boolean>;
  cartCount: number;
  cartTotal: number;
  selectedCartCount: number;
  selectedCartTotal: number;
  clearCartLocally: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'aurelle_guest_cart';

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const { isAuthenticated } = useAuth();

  // Fetch authenticated cart from Django
  const fetchCart = async (): Promise<void> => {
    try {
      const response = await api.get('cart/');
      const data = response.data.items ?? [];

      const formattedCart: CartItem[] = await Promise.all(
        data.map(async (item: any): Promise<CartItem> => {
          const details = item.variant_details ?? {};

          const variantId =
            typeof item.variant === 'object'
              ? String(item.variant?.id ?? '')
              : String(item.variant ?? '');

          let productId = String(details.product_id ?? '');
          let productName = details.product_name ?? 'Product';
          let price = Number(
            details.price_override ??
            details.product_price ??
            0
          );
          let image = details.image ?? '';
          let size = details.size ?? '';
          let color = details.color ?? '';

          // Recover missing product and variant information
          // by matching the actual Django variant UUID.
          if (
            productId &&
            (!productName ||
              productName === 'Product' ||
              !size ||
              !color ||
              !image ||
              price <= 0)
          ) {
            try {
              const productResponse = await api.get(
                `products/${productId}/`
              );

              const product = productResponse.data;

              const actualVariant = (
                product.variants ?? []
              ).find(
                (v: any) => String(v.id) === variantId
              );

              productId = String(product.id ?? productId);

              productName = product.name ?? productName;

              size = actualVariant?.size ?? size;
              color = actualVariant?.color ?? color;

              price = Number(
                actualVariant?.price_override ??
                details.price_override ??
                product.base_price ??
                price
              );

              if (!image) {
                const images = product.images ?? [];

                image =
                  images.find((img: any) => img.is_primary)?.image_url ??
                  images[0]?.image_url ??
                  '';
              }
            } catch (error) {
              console.error(
                'Failed to recover cart product details:',
                error
              );
            }
          }

          return {
            id: String(item.id),
            productId,
            name: productName,
            price,
            image,
            variant:
              size && color
                ? `Size: ${size}, Color: ${color}`
                : '',
            quantity: Number(item.quantity),
            selected: true
          };
        })
      );

      setCart(formattedCart);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    }
  };

  // Load cart according to login status
  useEffect(() => {
    const loadCart = async () => {
      setIsLoaded(false);

      if (isAuthenticated) {
        await fetchCart();
      } else {
        try {
          const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
          setCart(stored ? JSON.parse(stored) : []);
        } catch {
          setCart([]);
        }
      }

      setIsLoaded(true);
    };

    loadCart();
  }, [isAuthenticated]);

  // Save guest cart in local storage
  useEffect(() => {
    if (isLoaded && !isAuthenticated) {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify(cart)
      );
    }
  }, [cart, isLoaded, isAuthenticated]);

  // Add product to cart
  const addToCart = async (product: {
    id: string;
    name: string;
    price: number;
    image: string;
    variant?: string;
    quantity?: number;
  }): Promise<boolean> => {
    const quantity = product.quantity ?? 1;

    // Guest cart
    if (!isAuthenticated) {
      setCart(prev => {
        const existing = prev.find(
          item =>
            item.productId === product.id &&
            item.variant === product.variant
        );

        if (existing) {
          return prev.map(item =>
            item.id === existing.id
              ? {
                  ...item,
                  quantity: item.quantity + quantity
                }
              : item
          );
        }

        return [
          {
            id: `guest_${Date.now()}`,
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            variant: product.variant,
            quantity,
            selected: true
          },
          ...prev
        ];
      });

      return true;
    }

    // Authenticated cart
    try {
      const match = product.variant?.match(
        /Size:\s*(.*?),\s*Color:\s*(.*)/
      );

      if (!match) {
        throw new Error(
          'Please select a valid product size and color.'
        );
      }

      const productResponse = await api.get(
        `products/${product.id}/`
      );

      const variants = productResponse.data.variants ?? [];

      const selectedVariant = variants.find(
        (v: any) =>
          v.size === match[1].trim() &&
          v.color === match[2].trim()
      );

      if (!selectedVariant) {
        throw new Error('Selected variant was not found.');
      }

      if (selectedVariant.stock_quantity < quantity) {
        throw new Error('Not enough stock available.');
      }

      await api.post('cart/add/', {
        variant: selectedVariant.id,
        quantity
      });

      await fetchCart();

      return true;
    } catch (error: any) {
      console.error(
        'Failed to add cart item:',
        error.response?.data || error
      );

      return false;
    }
  };

  // Remove cart item
  const removeFromCart = async (
    id: string
  ): Promise<boolean> => {
    if (!isAuthenticated) {
      setCart(prev =>
        prev.filter(item => item.id !== id)
      );

      return true;
    }

    try {
      await api.delete(`cart/remove/${id}/`);
      await fetchCart();

      return true;
    } catch (error) {
      console.error('Failed to remove cart item:', error);
      return false;
    }
  };

  // Update cart quantity
  const updateQuantity = async (
    id: string,
    quantity: number
  ): Promise<boolean> => {
    if (quantity <= 0) {
      return removeFromCart(id);
    }

    if (!isAuthenticated) {
      setCart(prev =>
        prev.map(item =>
          item.id === id
            ? { ...item, quantity }
            : item
        )
      );

      return true;
    }

    try {
      await api.patch(`cart/update/${id}/`, {
        quantity
      });

      await fetchCart();

      return true;
    } catch (error) {
      console.error('Failed to update cart quantity:', error);
      return false;
    }
  };

  // Restore deleted cart item
  const restoreItem = async (
    item: CartItem
  ): Promise<boolean> => {
    return addToCart(item);
  };

  // Select or deselect one item
  const toggleSelection = (id: string) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              selected: item.selected === false
            }
          : item
      )
    );
  };

  // Select or deselect all items
  const toggleAllSelection = (selected: boolean) => {
    setCart(prev =>
      prev.map(item => ({
        ...item,
        selected
      }))
    );
  };

  // Remove selected products
  const removeSelectedItems = async (): Promise<boolean> => {
    const selected = cart.filter(
      item => item.selected !== false
    );

    for (const item of selected) {
      const success = await removeFromCart(item.id);

      if (!success) return false;
    }

    return true;
  };

  // Clear local cart state
  const clearCartLocally = () => {
    setCart([]);

    if (!isAuthenticated) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  // Cart calculations
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const selectedItems = cart.filter(
    item => item.selected !== false
  );

  const selectedCartCount = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const selectedCartTotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleSelection,
        toggleAllSelection,
        removeSelectedItems,
        restoreItem,
        cartCount,
        cartTotal,
        selectedCartCount,
        selectedCartTotal,
        clearCartLocally
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      'useCart must be used within a CartProvider'
    );
  }

  return context;
};
