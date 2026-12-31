'use client';
import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Check, X, Home, Car, Mountain, Coffee, MapPin } from 'lucide-react';

export default function AdminDashboard() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [listings, setListings] = useState([]);
  const [filter, setFilter] = useState('pending');

  useEffect(() => {
    if (isLoaded && user) {
      if (user.publicMetadata?.role !== 'ADMIN') { router.push('/'); }
      else { fetchListings(); }
    }
  }, [isLoaded, user]);

  const fetchListings = async () => {
    try {
      const res = await axios.get('/api/admin/all');
      setListings(res.data);
    } catch (err) { console.error(err); }
  };

  const handleAction = async (type, id, action) => {
    if (!confirm(`Are you sure you want to ${action} this listing?`)) return;
    try {
      await axios.post('/api/admin/approve', { type, id, action });
      fetchListings();
    } catch (error) { alert('Action failed'); }
  };

  const filteredListings = filter === 'pending' ? listings.filter(l => !l.isActive) : listings;

  const getIcon = (type) => {
    if (type === 'homestay') return <Home className="w-4 h-4" />;
    if (type === 'driver') return <Car className="w-4 h-4" />;
    if (type === 'guide') return <Mountain className="w-4 h-4" />;
    if (type === 'cafe') return <Coffee className="w-4 h-4" />;
  };

  if (!isLoaded) return <div className="p-10">Loading...</div>;
  if (user?.publicMetadata?.role !== 'ADMIN') return <div className="p-10 text-red-500">Access Denied: Admins only.</div>;

  return (
    <div className="min-h-screen bg-secondary p-6 md:p-10 pb-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-dark">Admin Dashboard</h1>
          <div className="flex gap-2 bg-white p-1 rounded-lg border border-accent/20">
            <button onClick={() => setFilter('pending')} className={`px-4 py-2 rounded-md text-sm font-semibold transition ${filter === 'pending' ? 'bg-primary text-white' : 'text-gray-600'}`}>
              Pending ({listings.filter(l => !l.isActive).length})
            </button>
            <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-md text-sm font-semibold transition ${filter === 'all' ? 'bg-primary text-white' : 'text-gray-600'}`}>
              All Listings
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {filteredListings.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-accent/40">
              <p className="text-gray-500">No listings to show.</p>
            </div>
          ) : filteredListings.map(item => (
            <div key={item.id} className="bg-card rounded-2xl p-4 border border-accent/20 flex gap-4 items-center hover:shadow-md transition">
              <img src={item.image || item.images?.[0] || 'https://via.placeholder.com/100'} alt={item.name || item.title} className="w-20 h-20 rounded-xl object-cover bg-gray-200" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded flex items-center gap-1">{getIcon(item.type)} {item.type.toUpperCase()}</span>
                  {item.isActive ? <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Active</span> : <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Pending</span>}
                </div>
                <h3 className="font-bold text-dark text-lg">{item.name || item.title}</h3>
                <p className="text-sm text-gray-600 flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</p>
              </div>
              <div className="flex gap-2">
                {!item.isActive && (
                  <button onClick={() => handleAction(item.type, item.id, 'approve')} className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center hover:bg-green-200" title="Approve">
                    <Check className="w-5 h-5" />
                  </button>
                )}
                <button onClick={() => handleAction(item.type, item.id, 'reject')} className="w-10 h-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center hover:bg-red-200" title="Delete/Reject">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
