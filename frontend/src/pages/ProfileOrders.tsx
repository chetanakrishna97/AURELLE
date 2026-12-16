
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, RefreshCw } from 'lucide-react';
import api from '../services/api';

interface OrderItem {
  id: string;
  product_id: string;
  product_name: string;
  image: string;
  size: string;
  color: string;
  quantity: number;
  price_at_time: string | number;
}

interface Order {
  id: string;
  total_amount: string | number;
  status: string;
  tracking_number: string | null;
  created_at: string;
  items: OrderItem[];
}

export default function ProfileOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.get('orders/');

      const data = response.data.results ?? response.data;

      if (!Array.isArray(data)) {
        throw new Error('Invalid order response.');
      }

      setOrders(data);
    } catch (err: any) {
      console.error(
        'Failed to load orders:',
        err.response?.data || err
      );

      setError(
        err.response?.data?.detail ||
        'Unable to load your orders. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6 py-6">
        <div className="h-5 bg-slate-200 rounded w-1/3" />
        <div className="h-32 bg-slate-200 rounded-xl" />
        <div className="h-32 bg-slate-200 rounded-xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-ink-black/20 mb-4" />

        <h3 className="text-lg font-bold text-ink-black mb-2">
          Couldn't load orders
        </h3>

        <p className="text-ink-black/60 text-sm mb-5">
          {error}
        </p>

        <button
          onClick={fetchOrders}
          className="inline-flex items-center gap-2 bg-ink-black text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest"
        >
          <RefreshCw size={14} />
          Try Again
        </button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-ink-black/20 mb-4" />

        <h3 className="text-lg font-bold text-ink-black mb-2">
          No orders yet
        </h3>

        <p className="text-ink-black/60 text-sm mb-6">
          When you place orders, they will appear here.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-ink-black text-ivory px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-serif text-ink-black">
            My Orders
          </h2>

          <p className="text-sm text-ink-black/50 mt-1">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'}
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ink-black/60 hover:text-ink-black"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      <div className="space-y-6">
        {orders.map(order => (
          <div
            key={order.id}
            className="border border-champagne/40 rounded-xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 pb-4 border-b border-champagne/40 gap-4">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">
                  Order #{order.id.slice(0, 8).toUpperCase()}
                </p>

                <div className="flex items-center gap-2 text-sm text-ink-black">
                  <Clock size={14} className="text-ink-black/50" />

                  {new Date(order.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-lg font-bold text-ink-black mb-1">
                  ₹{Number(order.total_amount).toLocaleString('en-IN')}
                </p>

                <span className="inline-block px-3 py-1 bg-[#234e3b]/10 text-[#234e3b] text-[10px] font-bold tracking-widest uppercase rounded-full">
                  {order.status}
                </span>
              </div>
            </div>

            <p className="text-sm text-ink-black/70 mb-4">
              Your order is {order.status.toLowerCase()}.
            </p>

            {order.tracking_number && (
              <p className="text-xs text-ink-black/60 mb-4">
                Tracking Number: {order.tracking_number}
              </p>
            )}

            {order.items && order.items.length > 0 && (
              <div className="border-t border-champagne/40 pt-4 mt-4 space-y-4">
                <h4 className="text-sm font-bold text-ink-black">
                  Order Items
                </h4>

                {order.items.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4"
                  >
                    <Link
                      to={`/product/${item.product_id}`}
                      className="w-16 h-20 rounded-md overflow-hidden bg-[#faf9f6] flex-shrink-0"
                    >
                      <img
                        src={item.image || ''}
                        alt={item.product_name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item.product_id}`}
                        className="text-sm font-bold text-ink-black hover:text-dusty-rose"
                      >
                        {item.product_name}
                      </Link>

                      <p className="text-xs text-ink-black/60 mt-1">
                        Size: {item.size} · Color: {item.color}
                      </p>

                      <p className="text-xs text-ink-black/60">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-ink-black">
                        ₹{(
                          Number(item.price_at_time) * item.quantity
                        ).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-champagne/40">
              <Link
                to={`/order-confirmation/${order.id}`}
                className="text-xs font-bold uppercase tracking-widest text-[#A34A42] hover:text-[#8c3d36]"
              >
                View Order Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
