
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Plus, X, ShoppingBag, Loader2 } from 'lucide-react';

import { useCart } from '../context/CartContext';
import { useAddress, type Address } from '../context/AddressContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

export default function Checkout() {
  const {
    cart,
    selectedCartCount,
    selectedCartTotal,
    removeFromCart
  } = useCart();

  const { addresses, addAddress, loading: addressesLoading } = useAddress();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const hasPlacedOrder = useRef(false);

  const selectedItems = cart.filter(item => item.selected !== false);

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const [newAddress, setNewAddress] = useState<Omit<Address, 'id'>>({
    name: '',
    phone: '',
    email: '',
    house: '',
    street: '',
    city: '',
    state: '',
    pin: '',
    type: 'Home',
    isDefault: false
  });

  useEffect(() => {
    if (selectedCartCount === 0 && !hasPlacedOrder.current) {
      navigate('/cart');
    }
  }, [selectedCartCount, navigate]);

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddressId) {
      const defaultAddress = addresses.find(a => a.isDefault) || addresses[0];
      setSelectedAddressId(defaultAddress.id);
    }
  }, [addresses, selectedAddressId]);

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const savedAddress = await addAddress(newAddress);

      if (savedAddress) {
        setSelectedAddressId(savedAddress.id);
        setShowAddressForm(false);

        setNewAddress({
          name: '',
          phone: '',
          email: '',
          house: '',
          street: '',
          city: '',
          state: '',
          pin: '',
          type: 'Home',
          isDefault: false
        });

        showToast({
          message: 'Address saved successfully',
          type: 'success'
        });
      }
    } catch (error: any) {
      showToast({
        message: error.message || 'Could not save address.',
        type: 'error'
      });
    }
  };

  // Resolve the actual Django ProductVariant UUID for every cart item.
  const getOrderItems = async () => {
    const orderItems = await Promise.all(
      selectedItems.map(async item => {
        const match = item.variant?.match(
          /Size:\s*(.*?),\s*Color:\s*(.*)/
        );

        if (!match) {
          throw new Error(
            `Please select a size and color for ${item.name}.`
          );
        }

        const response = await api.get(`products/${item.productId}/`);
        const variants = response.data.variants ?? [];

        const variant = variants.find(
          (v: any) =>
            v.size === match[1].trim() &&
            v.color === match[2].trim()
        );

        if (!variant) {
          throw new Error(`Selected variant not found for ${item.name}.`);
        }

        return {
          variant: variant.id,
          quantity: item.quantity
        };
      })
    );

    return orderItems;
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      showToast({
        message: 'Please select a delivery address.',
        type: 'error'
      });
      return;
    }

    if (selectedItems.length === 0) {
      showToast({
        message: 'Your bag has no selected items.',
        type: 'error'
      });
      return;
    }

    setPlacingOrder(true);

    try {
      const orderItems = await getOrderItems();

      const response = await api.post('orders/', {
        address: selectedAddressId,
        items: orderItems
      });

      const order = response.data;

      // Do not clear the cart until Django confirms order creation.
      hasPlacedOrder.current = true;

      for (const item of selectedItems) {
        await removeFromCart(item.id);
      }

      showToast({
        message: 'Your order has been placed successfully!',
        type: 'success'
      });

      navigate(`/order-confirmation/${order.id}`, {
        state: { order }
      });
    } catch (error: any) {
      console.error('Order placement failed:', error.response?.data || error);

      const data = error.response?.data;

      const message =
        data?.detail ||
        data?.items ||
        data?.address ||
        error.message ||
        'Unable to place your order. Please try again.';

      showToast({
        message: Array.isArray(message) ? message[0] : String(message),
        type: 'error'
      });
    } finally {
      setPlacingOrder(false);
    }
  };

  if (selectedCartCount === 0 && !hasPlacedOrder.current) {
    return null;
  }

  return (
    <div className="min-h-screen bg-ivory pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">

        {/* Delivery address */}
        <div className="lg:w-2/3 flex flex-col gap-8">
          <h1 className="text-3xl md:text-4xl font-serif text-ink-black">
            Checkout
          </h1>

          <section className="bg-white rounded-2xl shadow-sm border border-ink-black/5 p-6 md:p-8">
            <h2 className="text-xl font-bold text-ink-black mb-6 flex items-center gap-2">
              <MapPin className="text-[#A34A42]" />
              1. Delivery Address
            </h2>

            {addressesLoading ? (
              <p className="text-sm text-ink-black/60">Loading addresses...</p>
            ) : addresses.length > 0 ? (
              <div className="space-y-4 mb-6">
                {addresses.map(address => (
                  <label
                    key={address.id}
                    className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer transition-all ${
                      selectedAddressId === address.id
                        ? 'border-ink-black bg-champagne/5'
                        : 'border-ink-black/10 hover:border-ink-black/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      checked={selectedAddressId === address.id}
                      onChange={() => setSelectedAddressId(address.id)}
                      className="mt-1 accent-ink-black"
                    />

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-ink-black">
                          {address.type} Address
                        </span>

                        {address.isDefault && (
                          <span className="text-[#A34A42] text-[10px] font-bold uppercase">
                            Default
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-ink-black/70">
                        {address.house} {address.street}
                      </p>

                      <p className="text-sm text-ink-black/70">
                        {address.city}, {address.state} - {address.pin}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-black/60 mb-5">
                You haven't saved a delivery address yet.
              </p>
            )}

            {!showAddressForm ? (
              <button
                onClick={() => setShowAddressForm(true)}
                className="flex items-center gap-2 text-sm font-bold text-ink-black border border-ink-black/20 px-6 py-3 rounded-full hover:bg-ink-black hover:text-ivory transition-colors"
              >
                <Plus size={16} />
                Add New Address
              </button>
            ) : (
              <form
                onSubmit={handleAddAddress}
                className="bg-champagne/10 p-6 rounded-xl border border-champagne/30"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-ink-black">
                    Add New Address
                  </h3>

                  <button
                    type="button"
                    onClick={() => setShowAddressForm(false)}
                    className="text-ink-black/50 hover:text-ink-black"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  <input
                    required
                    placeholder="House / Flat No."
                    value={newAddress.house}
                    onChange={e =>
                      setNewAddress({ ...newAddress, house: e.target.value })
                    }
                    className="p-3 rounded-lg border border-ink-black/10 text-sm"
                  />

                  <input
                    required
                    placeholder="Street / Locality"
                    value={newAddress.street}
                    onChange={e =>
                      setNewAddress({ ...newAddress, street: e.target.value })
                    }
                    className="p-3 rounded-lg border border-ink-black/10 text-sm"
                  />

                  <input
                    required
                    placeholder="City"
                    value={newAddress.city}
                    onChange={e =>
                      setNewAddress({ ...newAddress, city: e.target.value })
                    }
                    className="p-3 rounded-lg border border-ink-black/10 text-sm"
                  />

                  <input
                    required
                    placeholder="State"
                    value={newAddress.state}
                    onChange={e =>
                      setNewAddress({ ...newAddress, state: e.target.value })
                    }
                    className="p-3 rounded-lg border border-ink-black/10 text-sm"
                  />

                  <input
                    required
                    pattern="^[0-9]{5,6}$"
                    placeholder="PIN Code"
                    value={newAddress.pin}
                    onChange={e =>
                      setNewAddress({ ...newAddress, pin: e.target.value })
                    }
                    className="p-3 rounded-lg border border-ink-black/10 text-sm"
                  />

                  <select
                    value={newAddress.type}
                    onChange={e =>
                      setNewAddress({
                        ...newAddress,
                        type: e.target.value as Address['type']
                      })
                    }
                    className="p-3 rounded-lg border border-ink-black/10 text-sm"
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <label className="flex items-center gap-2 mb-5 text-sm">
                  <input
                    type="checkbox"
                    checked={newAddress.isDefault}
                    onChange={e =>
                      setNewAddress({
                        ...newAddress,
                        isDefault: e.target.checked
                      })
                    }
                  />
                  Make this my default address
                </label>

                <button
                  type="submit"
                  className="bg-ink-black text-ivory px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase"
                >
                  Save Address
                </button>
              </form>
            )}
          </section>

          {/* Payment */}
          <section className="bg-white rounded-2xl shadow-sm border border-ink-black/5 p-6 md:p-8">
            <h2 className="text-xl font-bold text-ink-black mb-4">
              2. Payment Method
            </h2>

            <div className="border border-ink-black rounded-xl p-5">
              <div className="font-bold text-ink-black">
                Cash on Delivery
              </div>
              <p className="text-sm text-ink-black/60 mt-2">
                Pay when your order is delivered.
              </p>
            </div>
          </section>
        </div>

        {/* Order summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-lg border border-ink-black/5 p-6 md:p-8 sticky top-24">
            <h2 className="text-xl font-bold text-ink-black mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              {selectedItems.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-ink-black">
                      {item.name}
                    </h4>

                    <p className="text-xs text-ink-black/60">
                      {item.variant}
                    </p>

                    <p className="text-xs text-ink-black/60">
                      Quantity: {item.quantity}
                    </p>

                    <p className="text-sm font-bold mt-1">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between border-t border-ink-black/10 pt-5 mb-5 text-sm">
              <span>Subtotal ({selectedCartCount} items)</span>
              <span className="font-bold">
                ₹{selectedCartTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex justify-between mb-6">
              <span className="font-bold text-ink-black">Total Payable</span>
              <span className="text-xl font-bold text-ink-black">
                ₹{selectedCartTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <p className="text-xs text-ink-black/50 mb-5">
              Shipping is not charged in this checkout version.
            </p>

            <button
              onClick={handlePlaceOrder}
              disabled={!selectedAddressId || placingOrder || selectedItems.length === 0}
              className="w-full py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase flex justify-center items-center gap-2 bg-[#A34A42] text-white hover:bg-[#8c3d36] disabled:bg-ink-black/10 disabled:text-ink-black/40 disabled:cursor-not-allowed"
            >
              {placingOrder ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Placing Order...
                </>
              ) : (
                <>
                  <ShoppingBag size={16} />
                  Place Order — ₹{selectedCartTotal.toLocaleString('en-IN')}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
