import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CartProvider } from './context/CartContext';
import ProductCard from './components/products/ProductCard';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { BrowserRouter } from 'react-router-dom';
import axios from 'axios';

// Mock axios
vi.mock('axios');

const mockProduct = {
  id: 'prod-12',
  name: 'Test Product',
  price: 99.99,
  image: 'test.jpg',
  slug: 'test-product',
  rating: 4.5,
  reviews: 10,
  colors: [{ name: 'Onyx Black', hex: '#1a1a1a' }],
  sizes: ['XS', 'S', 'M', 'L', 'XL']
};

import { WishlistProvider } from './context/WishlistContext';

describe('ProductCard and Cart Integration', () => {
  it('shows error toast when adding to cart fails (e.g. not logged in)', async () => {
    (axios.post as any).mockRejectedValue(new Error('Unauthorized'));

    render(
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <WishlistProvider>
              <CartProvider>
                <ProductCard product={mockProduct} />
              </CartProvider>
            </WishlistProvider>
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    );

    // Select size and color
    fireEvent.click(screen.getByText('M'));
    fireEvent.click(screen.getByRole('button', { name: /onyx black/i }));

    // Click Add to Bag
    fireEvent.click(screen.getByText(/add to bag/i));

    // Wait for the error toast
    await waitFor(() => {
      expect(screen.getByText(/failed to add/i)).toBeInTheDocument();
    });
  });
});
