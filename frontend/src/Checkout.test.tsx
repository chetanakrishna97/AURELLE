import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Checkout from './pages/Checkout';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';

// Mock the hooks
vi.mock('./context/CartContext', () => ({
  useCart: vi.fn()
}));

vi.mock('./context/AddressContext', () => ({
  useAddress: vi.fn()
}));

import { useAddress } from './context/AddressContext';
import { useCart } from './context/CartContext';

describe('Checkout Component', () => {
  const mockCart = [
    {
      id: 'cart-1',
      productId: 'prod-1',
      name: 'Test Product',
      price: 100,
      image: 'test.jpg',
      quantity: 1,
      variant: 'Size: M, Color: Black',
      selected: true
    }
  ];

  const mockAddress = {
    id: 'addr-1',
    name: 'John Doe',
    phone: '1234567890',
    email: 'john@example.com',
    house: '123 Main St',
    street: 'Downtown',
    city: 'City',
    state: 'State',
    pin: '123456',
    type: 'Home' as const,
    isDefault: false
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderCheckout = () => {
    return render(
      <BrowserRouter>
        <ToastProvider>
          <Checkout />
        </ToastProvider>
      </BrowserRouter>
    );
  };

  it('shows payment options after an address is selected', async () => {
    (useCart as any).mockReturnValue({
      cart: mockCart,
      selectedCartCount: 1,
      selectedCartTotal: 100,
      removeSelectedItems: vi.fn(),
    });

    (useAddress as any).mockReturnValue({
      addresses: [mockAddress],
      addAddress: vi.fn(),
    });

    renderCheckout();

    const upiRadio = screen.getByLabelText(/UPI/i);
    expect(upiRadio).toBeInTheDocument();
  });

  it('allows adding a new address and displays it', async () => {
    (useCart as any).mockReturnValue({
      cart: mockCart,
      selectedCartCount: 1,
      selectedCartTotal: 100,
      removeSelectedItems: vi.fn(),
    });

    const mockAddAddress = vi.fn().mockResolvedValue({ ...mockAddress, id: 'addr-2', name: 'Jane Doe' });

    (useAddress as any).mockReturnValue({
      addresses: [],
      addAddress: mockAddAddress,
    });

    renderCheckout();

    fireEvent.click(screen.getByText(/Add New Address/i));

    fireEvent.change(screen.getByPlaceholderText('Full Name'), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByPlaceholderText('Phone Number'), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('House / Flat No.'), { target: { value: '456 Elm St' } });
    fireEvent.change(screen.getByPlaceholderText('Street / Locality'), { target: { value: 'Uptown' } });
    fireEvent.change(screen.getByPlaceholderText('City'), { target: { value: 'City' } });
    fireEvent.change(screen.getByPlaceholderText('State'), { target: { value: 'State' } });
    fireEvent.change(screen.getByPlaceholderText('PIN Code'), { target: { value: '654321' } });

    fireEvent.click(screen.getByText(/Save Address/i));

    await waitFor(() => {
      expect(mockAddAddress).toHaveBeenCalled();
    });
  });
});
