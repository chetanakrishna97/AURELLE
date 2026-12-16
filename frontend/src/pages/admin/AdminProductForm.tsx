import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    fabricCare: '',
    basePrice: '',
    salePrice: '',
    stock: 0,
    sku: '',
    sizes: [] as string[],
    colors: [] as string[],
    tags: [] as string[],
    categoryId: '',
    visibility: 'PUBLISHED',
    isActive: true
  });

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    // Fetch collections for dropdown
    axios.get('/api/admin/collections')
      .then(res => setCollections(res.data))
      .catch(console.error);

    if (isEdit) {
      axios.get(`/api/admin/products/${id}`)
        .then(res => {
          const d = res.data;
          setFormData({
            ...d,
            basePrice: d.basePrice || '',
            salePrice: d.salePrice || '',
            sizes: d.sizes || [],
            colors: d.colors || [],
            tags: d.tags || []
          });
        })
        .catch(() => setError('Failed to load product'))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleArrayChange = (e: any, field: 'sizes' | 'colors' | 'tags') => {
    const value = e.target.value;
    const arrayValue = value.split(',').map((s: string) => s.trim()).filter((s: string) => s);
    setFormData(prev => ({ ...prev, [field]: arrayValue }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = {
        ...formData,
        basePrice: parseFloat(formData.basePrice) || 0,
        salePrice: formData.salePrice ? parseFloat(formData.salePrice) : null,
      };

      if (isEdit) {
        await axios.put(`/api/admin/products/${id}`, payload);
      } else {
        await axios.post('/api/admin/products', payload);
      }
      navigate('/admin/products');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif text-ink-black">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
        <button onClick={() => navigate('/admin/products')} className="text-xs text-ink-black/50 hover:text-ink-black tracking-widest uppercase">Cancel</button>
      </div>

      {error && <div className="text-red-500 bg-red-50 p-3 rounded">{error}</div>}

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-ink-black/5 space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Product Name *</label>
            <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Slug (URL)</label>
            <input type="text" name="slug" value={formData.slug} onChange={handleChange} placeholder="Leave blank to auto-generate" className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Description</label>
          <textarea name="description" rows={4} value={formData.description} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Base Price ($) *</label>
            <input required type="number" step="0.01" name="basePrice" value={formData.basePrice} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Sale Price ($)</label>
            <input type="number" step="0.01" name="salePrice" value={formData.salePrice} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Stock *</label>
            <input required type="number" name="stock" value={formData.stock} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">SKU</label>
            <input type="text" name="sku" value={formData.sku} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Collection / Category</label>
            <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d] bg-white">
              <option value="">None</option>
              {collections.map((c: any) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Sizes (Comma separated)</label>
            <input type="text" value={formData.sizes.join(', ')} onChange={(e) => handleArrayChange(e, 'sizes')} placeholder="S, M, L, XL" className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Colors (Comma separated)</label>
            <input type="text" value={formData.colors.join(', ')} onChange={(e) => handleArrayChange(e, 'colors')} placeholder="Black, White, Gold" className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Visibility</label>
          <select name="visibility" value={formData.visibility} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d] bg-white">
            <option value="PUBLISHED">Published</option>
            <option value="HIDDEN">Hidden</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[#cfa45d] text-ink-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-ink-black hover:text-ivory transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Product'}
        </button>

      </form>
    </div>
  );
}
