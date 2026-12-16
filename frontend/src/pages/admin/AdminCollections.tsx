import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function AdminCollections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCollections();
  }, []);

  const fetchCollections = async () => {
    try {
      const response = await axios.get('/api/admin/collections');
      // Sort by display order
      const sorted = response.data.sort((a: any, b: any) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setCollections(sorted);
    } catch (err: any) {
      setError('Failed to fetch collections');
    } finally {
      setLoading(false);
    }
  };

  const toggleVisibility = async (collection: any) => {
    try {
      const newVisibility = collection.visibility === 'PUBLISHED' ? 'HIDDEN' : 'PUBLISHED';
      await axios.put(`/api/admin/collections/${collection.id}`, {
        ...collection,
        visibility: newVisibility
      });
      fetchCollections();
    } catch (err) {
      alert('Failed to update visibility');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this collection? This may break storefront links!')) return;
    try {
      await axios.delete(`/api/admin/collections/${id}`);
      fetchCollections();
    } catch (err: any) {
      alert('Failed to delete collection');
    }
  };

  if (loading) return <div>Loading collections...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif text-ink-black">Collections & Navigation</h1>
        <Link to="/admin/collections/new" className="bg-[#cfa45d] text-ink-black px-4 py-2 text-xs font-bold tracking-widest uppercase hover:bg-ink-black hover:text-ivory transition-colors inline-block">
          Add Collection
        </Link>
      </div>

      {error && <div className="text-red-500">{error}</div>}

      <div className="bg-white rounded-lg shadow-sm border border-ink-black/5 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-ink-black text-ivory text-xs tracking-widest uppercase">
              <th className="p-4 font-medium">Order</th>
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">URL (Slug)</th>
              <th className="p-4 font-medium">Visibility</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {collections.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-ink-black/50">No collections found.</td>
              </tr>
            ) : (
              collections.map((c: any) => (
                <tr key={c.id} className="border-b border-ink-black/5 hover:bg-black/5">
                  <td className="p-4 font-mono">{c.displayOrder || 0}</td>
                  <td className="p-4 font-medium text-ink-black">{c.name}</td>
                  <td className="p-4 text-ink-black/70">/collections/{c.slug}</td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleVisibility(c)}
                      className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded font-bold ${
                        c.visibility === 'PUBLISHED' ? 'bg-green-100 text-green-800 hover:bg-green-200' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                      }`}
                    >
                      {c.visibility}
                    </button>
                  </td>
                  <td className="p-4 text-right space-x-3">
                    <Link to={`/admin/collections/edit/${c.id}`} className="text-[#cfa45d] hover:underline text-xs tracking-widest uppercase">Edit</Link>
                    <button onClick={() => handleDelete(c.id)} className="text-red-500 hover:underline text-xs tracking-widest uppercase">Delete</button>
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
