import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/admin/products');
      setProducts(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`/api/admin/products/${id}`);
      fetchProducts();
    } catch (err: any) {
      alert('Failed to delete product');
    }
  };

  if (loading) return <div>Loading products...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif text-ink-black">Products</h1>
        <Link
          to="/admin/products/new"
          className="bg-[#cfa45d] text-ink-black px-4 py-2 text-xs font-bold tracking-widest uppercase hover:bg-ink-black hover:text-ivory transition-colors"
        >
          Add Product
        </Link>
      </div>

      {error && <div className="text-red-500">{error}</div>}

      <div className="bg-white rounded-lg shadow-sm border border-ink-black/5 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-ink-black text-ivory text-xs tracking-widest uppercase">
              <th className="p-4 font-medium">Product</th>
              <th className="p-4 font-medium">SKU</th>
              <th className="p-4 font-medium">Price</th>
              <th className="p-4 font-medium">Stock</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-ink-black/50">No products found.</td>
              </tr>
            ) : (
              products.map((product: any) => (
                <tr key={product.id} className="border-b border-ink-black/5 hover:bg-black/5">
                  <td className="p-4">
                    <div className="font-medium text-ink-black">{product.name}</div>
                  </td>
                  <td className="p-4 text-ink-black/70">{product.sku || '-'}</td>
                  <td className="p-4 text-ink-black/70">${product.basePrice.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={`font-medium ${product.stock === 0 ? 'text-red-500' : 'text-green-600'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded ${
                      product.visibility === 'PUBLISHED' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {product.visibility}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-3">
                    <Link to={`/admin/products/edit/${product.id}`} className="text-[#cfa45d] hover:underline text-xs tracking-widest uppercase">Edit</Link>
                    <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:underline text-xs tracking-widest uppercase">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
