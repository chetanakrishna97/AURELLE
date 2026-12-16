
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Loader2 } from 'lucide-react';
import api from '../services/api';

interface OrderItem {
  id: string;
  product_name: string;
  size: string;
  color: string;
  quantity: number;
  price_at_time: string;
}

interface Order {
  id: string;
  total_amount: string;
  status: string;
  tracking_number: string | null;
  created_at: string;
  items: OrderItem[];
}

export default function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const fetchOrder = async () => {
      if (!id) {
        setError('Order ID is missing.');
        setLoading(false);
        return;
      }

      try {
        const response = await api.get(`orders/${id}/`);

        if (!cancelled) {
          setOrder(response.data);
        }
      } catch (err: any) {
        console.error('Order retrieval failed:', err.response?.data || err);

        if (!cancelled) {
          setError(
            err.response?.status === 404
              ? 'Order not found.'
              : 'Unable to retrieve your order. Please try again.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchOrder();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#A34A42]" />
        <p className="mt-4 text-ink-black/60">
          Retrieving your order...
        </p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-ivory flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-serif text-ink-black mb-4">
          Order Details Unavailable
        </h1>
        <p className="text-ink-black/60 mb-6 text-center">
          {error || 'We could not find this order.'}
        </p>
        <Link
          to="/profile/orders"
          className="bg-ink-black text-white px-8 py-3 rounded-xl"
        >
          View My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 flex items-center justify-center">
      <div className="max-w-xl w-full mx-auto text-center">

        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-serif text-ink-black mb-4">
          Order Confirmed!
        </h1>

        <p className="text-ink-black/70 mb-6 text-lg">
          Thank you for shopping with AURELLE. Your order has been received.
        </p>

        <div className="bg-white rounded-2xl border border-ink-black/10 shadow-sm p-6 text-left mb-8">

          <div className="flex justify-between items-center border-b border-ink-black/10 pb-4 mb-4">
            <span className="text-sm text-ink-black/60">
              Order Number
            </span>
            <span className="font-bold text-ink-black text-sm">
              #{order.id.slice(0, 8).toUpperCase()}
            </span>
          </div>

          <div className="flex justify-between items-center border-b border-ink-black/10 pb-4 mb-4">
            <span className="text-sm text-ink-black/60">
              Order Status
            </span>
            <span className="text-sm font-bold uppercase text-[#A34A42]">
              {order.status}
            </span>
          </div>

          <div className="flex justify-between items-center border-b border-ink-black/10 pb-4 mb-4">
            <span className="text-sm text-ink-black/60">
              Order Date
            </span>
            <span className="text-sm font-medium">
              {new Date(order.created_at).toLocaleDateString('en-IN')}
            </span>
          </div>

          <h2 className="font-serif text-xl mb-4">
            Order Items
          </h2>

          <div className="space-y-4">
            {order.items.map(item => (
              <div
                key={item.id}
                className="flex justify-between gap-4 text-sm"
              >
                <div>
                  <p className="font-semibold text-ink-black">
                    {item.product_name}
                  </p>
                  <p className="text-xs text-ink-black/50 mt-1">
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <p className="text-xs text-ink-black/50">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <span className="font-bold whitespace-nowrap">
                  ₹{(
                    Number(item.price_at_time) * item.quantity
                  ).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-ink-black/10 mt-6 pt-5 flex justify-between items-center">
            <span className="font-bold text-ink-black">
              Total Amount
            </span>
            <span className="text-2xl font-bold text-ink-black">
              ₹{Number(order.total_amount).toLocaleString('en-IN')}
            </span>
          </div>

          <p className="text-xs text-ink-black/50 mt-4">
            Payment method: Cash on Delivery
          </p>

        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/profile/orders"
            className="flex-1 flex justify-center items-center gap-2 bg-ink-black text-ivory px-8 py-4 rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-ink-black/90 transition-colors"
          >
            <ShoppingBag size={16} />
            View Orders
          </Link>

          <Link
            to="/shop"
            className="flex-1 flex justify-center items-center bg-white border border-ink-black/20 text-ink-black px-8 py-4 rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-champagne/10 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
}
