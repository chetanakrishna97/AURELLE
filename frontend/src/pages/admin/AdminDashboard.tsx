import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/api/admin/dashboard/stats');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (!stats) return <div>Failed to load stats.</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-serif text-ink-black">Dashboard Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `$${stats.totalRevenue?.toFixed(2) || '0.00'}` },
          { label: 'Total Orders', value: stats.totalOrders },
          { label: 'Total Products', value: stats.totalProducts },
          { label: 'Total Customers', value: stats.totalCustomers },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-ink-black/5">
            <div className="text-sm text-ink-black/50 tracking-widest uppercase mb-2">{stat.label}</div>
            <div className="text-3xl font-medium text-ink-black">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-ink-black/5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-ink-black">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs text-[#cfa45d] hover:underline uppercase tracking-widest">View All</Link>
          </div>
          <div className="space-y-4">
            {stats.recentOrders?.length === 0 ? (
              <p className="text-sm text-ink-black/50">No recent orders.</p>
            ) : (
              stats.recentOrders?.map((order: any) => (
                <div key={order.id} className="flex justify-between items-center border-b border-ink-black/5 pb-3">
                  <div>
                    <div className="text-sm font-medium">Order #{order.id.substring(0, 8)}</div>
                    <div className="text-xs text-ink-black/50">{new Date(order.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">${order.totalAmount.toFixed(2)}</div>
                    <div className={`text-[10px] font-bold uppercase px-2 py-1 rounded inline-block ${
                      order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                      order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {order.status}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-ink-black/5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-ink-black">Low Stock Products</h2>
            <Link to="/admin/products" className="text-xs text-[#cfa45d] hover:underline uppercase tracking-widest">Manage Inventory</Link>
          </div>
          <div className="space-y-4">
            {stats.lowStockProducts?.length === 0 ? (
              <p className="text-sm text-ink-black/50">Inventory looks good.</p>
            ) : (
              stats.lowStockProducts?.map((product: any) => (
                <div key={product.id} className="flex justify-between items-center border-b border-ink-black/5 pb-3">
                  <div>
                    <div className="text-sm font-medium">{product.name}</div>
                    <div className="text-xs text-ink-black/50">SKU: {product.sku || 'N/A'}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-bold ${product.stock === 0 ? 'text-red-500' : 'text-orange-500'}`}>
                      {product.stock} in stock
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
