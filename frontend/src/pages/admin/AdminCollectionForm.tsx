import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function AdminCollectionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    imageUrl: '',
    displayOrder: 0,
    visibility: 'PUBLISHED',
    isActive: true
  });

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      axios.get(`/api/admin/collections/${id}`)
        .then(res => {
          const d = res.data;
          setFormData({
            name: d.name || '',
            slug: d.slug || '',
            description: d.description || '',
            imageUrl: d.imageUrl || '',
            displayOrder: d.displayOrder || 0,
            visibility: d.visibility || 'PUBLISHED',
            isActive: d.isActive !== undefined ? d.isActive : true
          });
        })
        .catch(() => setError('Failed to load collection'))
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = {
        ...formData,
        displayOrder: parseInt(formData.displayOrder.toString(), 10) || 0
      };

      if (isEdit) {
        await axios.put(`/api/admin/collections/${id}`, payload);
      } else {
        await axios.post('/api/admin/collections', payload);
      }
      navigate('/admin/collections');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save collection');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif text-ink-black">{isEdit ? 'Edit Collection' : 'Add New Collection'}</h1>
        <button onClick={() => navigate('/admin/collections')} className="text-xs text-ink-black/50 hover:text-ink-black tracking-widest uppercase">Cancel</button>
      </div>

      {error && <div className="text-red-500 bg-red-50 p-3 rounded">{error}</div>}

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-ink-black/5 space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Collection Name *</label>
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

        <div>
          <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Image URL</label>
          <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://..." className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Display Order</label>
            <input type="number" name="displayOrder" value={formData.displayOrder} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d]" />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-ink-black uppercase mb-2">Visibility</label>
            <select name="visibility" value={formData.visibility} onChange={handleChange} className="w-full border border-ink-black/20 p-3 text-sm focus:outline-none focus:border-[#cfa45d] bg-white">
              <option value="PUBLISHED">Published</option>
              <option value="HIDDEN">Hidden</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[#cfa45d] text-ink-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-ink-black hover:text-ivory transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Collection'}
        </button>

      </form>
    </div>
  );
}
