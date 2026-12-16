import { useState, useEffect } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';


export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/admin/orders');
      setOrders(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await axios.put(`/api/admin/orders/${id}/status`, { status: newStatus });
      fetchOrders();
    } catch (err: any) {
      alert('Failed to update status');
    }
  };

  if (loading) return <div>Loading orders...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-serif text-ink-black">Orders</h1>

      {error && <div className="text-red-500">{error}</div>}

      <div className="bg-white rounded-lg shadow-sm border border-ink-black/5 overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-ink-black text-ivory text-xs tracking-widest uppercase">
              <th className="p-4 font-medium">Order ID</th>
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Customer ID</th>
              <th className="p-4 font-medium">Total</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-ink-black/50">No orders found.</td>
              </tr>
            ) : (
              orders.map((order: any) => (
                <tr key={order.id} className="border-b border-ink-black/5 hover:bg-black/5">
                  <td className="p-4 font-mono text-xs">{order.id.substring(0, 8)}...</td>
                  <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="p-4 font-mono text-xs">{order.userId.substring(0, 8)}...</td>
                  <td className="p-4 font-medium">${order.totalAmount.toFixed(2)}</td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded border-none font-bold focus:outline-none ${
                        order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                        order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}
                    >
                      <option value="PENDING">Pending</option>
                      <option value="PAID">Paid</option>
                      <option value="PROCESSING">Processing</option>
                      <option value="SHIPPED">Shipped</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                      <option value="REFUNDED">Refunded</option>
                    </select>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => setSelectedOrder(order)} className="text-[#cfa45d] hover:underline text-xs tracking-widest uppercase">View Details</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-ivory rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col relative my-8">
            <div className="p-6 md:p-8 border-b border-ink-black/10 flex justify-between items-start sticky top-0 bg-ivory z-10 rounded-t-lg">
              <div>
                <h2 className="text-xl md:text-2xl font-serif text-ink-black mb-1">Order Details</h2>
                <p className="text-xs font-mono text-ink-black/60">{selectedOrder.id}</p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-ink-black/40 hover:text-ink-black transition-colors"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xs font-bold tracking-widest uppercase text-ink-black mb-3">Customer Info</h3>
                  <div className="bg-white p-4 rounded border border-ink-black/5 text-sm space-y-2">
                    <p><span className="text-ink-black/60 font-semibold w-24 inline-block">User ID:</span> <span className="font-mono text-xs">{selectedOrder.userId}</span></p>
                    <p><span className="text-ink-black/60 font-semibold w-24 inline-block">Date:</span> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                    <p><span className="text-ink-black/60 font-semibold w-24 inline-block">Status:</span>
                      <span className="ml-1 px-2 py-0.5 text-[10px] uppercase font-bold bg-ink-black/5 rounded">
                        {selectedOrder.status}
                      </span>
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-widest uppercase text-ink-black mb-3">Shipping Address</h3>
                  {selectedOrder.shippingAddress ? (
                    <div className="bg-white p-4 rounded border border-ink-black/5 text-sm space-y-1">
                      <p className="font-semibold">{selectedOrder.shippingAddress.fullName}</p>
                      <p>{selectedOrder.shippingAddress.addressLine1}</p>
                      {selectedOrder.shippingAddress.addressLine2 && <p>{selectedOrder.shippingAddress.addressLine2}</p>}
                      <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}</p>
                      <p>{selectedOrder.shippingAddress.country}</p>
                      <p className="pt-2 text-ink-black/60">Phone: {selectedOrder.shippingAddress.phoneNumber}</p>
                    </div>
                  ) : (
                    <div className="bg-white p-4 rounded border border-ink-black/5 text-sm italic text-ink-black/50">
                      No shipping address provided.
                    </div>
                  )}
                </div>
              </div>

              <h3 className="text-xs font-bold tracking-widest uppercase text-ink-black mb-3 border-b border-ink-black/10 pb-2">Order Items</h3>
              <div className="space-y-4">
                {selectedOrder.items && selectedOrder.items.length > 0 ? (
                  selectedOrder.items.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded border border-ink-black/5">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-20 bg-champagne/10 rounded overflow-hidden flex-shrink-0">
                          {item.productImage ? (
                            <img src={item.productImage} alt={item.productName} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-ink-black/30">No Img</div>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{item.productName}</p>
                          <p className="text-xs text-ink-black/60 font-mono mt-1">ID: {item.productId.substring(0, 8)}...</p>
                          {item.variant && <p className="text-xs text-ink-black/60 mt-0.5">{item.variant}</p>}
                        </div>
                      </div>
                      <div className="text-right text-sm">
                        <p className="font-semibold text-ink-black">₹{item.priceAtTime?.toLocaleString('en-IN') || item.price?.toLocaleString('en-IN')}</p>
                        <p className="text-ink-black/60 text-xs mt-1">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm italic text-ink-black/50 text-center py-4">No items in this order.</p>
                )}
              </div>

              <div className="mt-8 pt-4 border-t border-ink-black/10 flex justify-end">
                <div className="text-right w-full sm:w-1/2 md:w-1/3">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-ink-black/60">Subtotal</span>
                    <span>₹{selectedOrder.totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-ink-black/60">Shipping</span>
                    <span>₹0</span>
                  </div>
                  <div className="flex justify-between font-serif text-xl pt-2 border-t border-ink-black/10">
                    <span>Total</span>
                    <span>₹{selectedOrder.totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
