import { useState } from 'react';
import { useAddress } from '../context/AddressContext';
import { Plus, MapPin, Trash2, CheckCircle2 } from 'lucide-react';

export default function ProfileAddresses() {
  const { addresses, addAddress, deleteAddress, loading } = useAddress();
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    house: '',
    street: '',
    city: '',
    state: '',
    pin: '',
    type: 'Home' as 'Home' | 'Work' | 'Other',
    isDefault: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addAddress(formData);
      setIsAdding(false);
      setFormData({
        name: '', phone: '', email: '', house: '', street: '',
        city: '', state: '', pin: '', type: 'Home', isDefault: false
      });
    } catch (err) {
      alert('Failed to save address. Please check your inputs.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="animate-pulse h-32 bg-champagne/20 rounded-xl"></div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-ink-black">Saved Addresses</h2>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-4 py-2 bg-ink-black text-ivory text-xs font-bold tracking-widest uppercase rounded-lg hover:bg-ink-black/80 transition-colors"
          >
            <Plus size={16} /> Add New
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-ivory border border-champagne/40 rounded-xl p-6 mb-8 animate-in slide-in-from-top-4">
          <h3 className="text-lg font-bold text-ink-black mb-4">Add New Address</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">Full Name *</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">Phone *</label>
                <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">Email</label>
              <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">Address Line 1 (House/Flat) *</label>
              <input required type="text" value={formData.house} onChange={e => setFormData({...formData, house: e.target.value})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">Address Line 2 (Street/Area)</label>
              <input type="text" value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">City *</label>
                <input required type="text" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">State *</label>
                <input required type="text" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">PIN / Postal Code *</label>
                <input required type="text" value={formData.pin} onChange={e => setFormData({...formData, pin: e.target.value})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-ink-black/50 uppercase tracking-widest mb-1">Type (Home/Work/Other)</label>
                <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})} className="w-full bg-white border border-champagne/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-ink-black transition-colors">
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <input type="checkbox" id="isDefault" checked={formData.isDefault} onChange={e => setFormData({...formData, isDefault: e.target.checked})} className="rounded text-ink-black focus:ring-ink-black" />
              <label htmlFor="isDefault" className="text-sm text-ink-black">Set as default address</label>
            </div>

            <div className="flex gap-4 pt-4">
              <button disabled={isSubmitting} type="submit" className="flex-1 bg-ink-black text-ivory px-6 py-3 rounded-lg text-xs font-bold tracking-widest uppercase hover:bg-ink-black/90 transition-colors disabled:opacity-50">
                {isSubmitting ? 'Saving...' : 'Save Address'}
              </button>
              <button disabled={isSubmitting} type="button" onClick={() => setIsAdding(false)} className="px-6 py-3 bg-white text-ink-black border border-ink-black/20 rounded-lg text-xs font-bold tracking-widest uppercase hover:bg-champagne/10 transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {addresses.length === 0 && !isAdding ? (
        <div className="text-center py-12 border border-dashed border-champagne/60 rounded-xl">
          <MapPin className="mx-auto h-12 w-12 text-ink-black/20 mb-4" />
          <h3 className="text-lg font-bold text-ink-black mb-2">No saved addresses</h3>
          <p className="text-ink-black/60 text-sm">Add an address for faster checkout.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {addresses.map(addr => (
            <div key={addr.id} className="border border-champagne/40 rounded-xl p-5 relative group hover:shadow-sm transition-all">
              {addr.isDefault && (
                <div className="absolute top-5 right-5 flex items-center gap-1 text-[#234e3b] text-[10px] font-bold tracking-widest uppercase bg-[#234e3b]/10 px-2 py-1 rounded-full">
                  <CheckCircle2 size={12} /> Default
                </div>
              )}
              <h4 className="font-bold text-ink-black mb-2 text-lg">{addr.name}</h4>
              <p className="text-sm text-ink-black/70 mb-1">{addr.house} {addr.street && `, ${addr.street}`}</p>
              <p className="text-sm text-ink-black/70 mb-1">{addr.city}, {addr.state} {addr.pin}</p>
              <p className="text-sm text-ink-black/70 mb-4">{addr.type} • India</p>
              <p className="text-sm font-medium text-ink-black mb-4 flex items-center gap-2"><MapPin size={14} className="text-ink-black/40"/> {addr.phone}</p>

              <div className="flex gap-4">
                <button
                  onClick={() => deleteAddress(addr.id)}
                  className="flex items-center gap-1 text-xs font-bold tracking-widest uppercase text-[#A34A42] hover:text-[#A34A42]/70 transition-colors"
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
