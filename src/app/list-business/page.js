'use client';
import { useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Home, Car, Mountain, Coffee, Upload, CheckCircle } from 'lucide-react';

export default function ListBusinessPage() {
  const { isSignedIn } = useUser();
  const router = useRouter();
  const [type, setType] = useState('homestay');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '', title: '', location: '',
    pricePerNight: '', capacity: '', description: '', amenities: '[]',
    vehicleType: 'Sedan', seats: '4', pricePerDayDriver: '',
    guideType: 'Day tour', pricePerDayGuide: '',
    category: 'Food'
  });

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setMessage('Uploading image...');
    try {
      const data = new FormData();
      data.append('file', file);
      const res = await axios.post('/api/upload', data);
      setImageUrl(res.data.url);
      setMessage('');
    } catch (err) { setMessage('❌ Image upload failed.'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isSignedIn) return setMessage('Please sign in to list your business.');
    if (!imageUrl) return setMessage('Please upload an image first.');
    setLoading(true);
    setMessage('Submitting...');
    try {
      let endpoint = '', payload = {};
      if (type === 'homestay') {
        endpoint = '/api/homestays';
        payload = { title: formData.title, location: formData.location, pricePerNight: formData.pricePerNight, capacity: formData.capacity, description: formData.description, amenities: formData.amenities, image: imageUrl };
      } else if (type === 'driver') {
        endpoint = '/api/drivers';
        payload = { name: formData.name, location: formData.location, vehicleType: formData.vehicleType, seats: formData.seats, pricePerDay: formData.pricePerDayDriver, image: imageUrl };
      } else if (type === 'guide') {
        endpoint = '/api/guides';
        payload = { name: formData.name, location: formData.location, type: formData.guideType, pricePerDay: formData.pricePerDayGuide, image: imageUrl };
      } else if (type === 'cafe') {
        endpoint = '/api/cafes';
        payload = { name: formData.name, location: formData.location, category: formData.category, image: imageUrl };
      }
      await axios.post(endpoint, payload);
      setMessage('✅ Listed successfully! Pending admin approval.');
      setTimeout(() => router.push('/'), 1500);
    } catch (error) { setMessage('❌ Error submitting form.'); }
    finally { setLoading(false); }
  };

  const types = [
    { id: 'homestay', label: 'Homestay', icon: Home },
    { id: 'driver', label: 'Car & Driver', icon: Car },
    { id: 'guide', label: 'Tour Guide', icon: Mountain },
    { id: 'cafe', label: 'Cafe', icon: Coffee },
  ];

  return (
    <div className="min-h-screen bg-secondary py-10 px-4 md:px-6">
      <div className="max-w-2xl mx-auto bg-card rounded-3xl p-8 border border-accent/20 shadow-sm">
        <h1 className="text-3xl font-bold text-dark mb-2">List your Business</h1>
        <p className="text-gray-600 mb-6">Free to list. Bookings come directly to you.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {types.map(t => (
            <button key={t.id} onClick={() => setType(t.id)} className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition ${type === t.id ? 'border-primary bg-primary/10 text-primary' : 'border-accent/30 bg-white text-gray-600'}`}>
              <t.icon className="w-6 h-6" />
              <span className="text-sm font-semibold">{t.label}</span>
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border-2 border-dashed border-accent/40 rounded-2xl p-6 text-center bg-white">
            {imageUrl ? (
              <div className="relative">
                <img src={imageUrl} alt="Preview" className="w-full h-48 object-cover rounded-xl" />
                <button type="button" onClick={() => { setImageUrl(''); }} className="absolute top-2 right-2 bg-white rounded-full p-1 shadow">✕</button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center gap-2 text-gray-500">
                <Upload className="w-8 h-8 text-primary" />
                <span className="font-semibold">Click to upload image</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" required />
              </label>
            )}
          </div>
          {(type === 'homestay' || type === 'cafe') && (
            <input type="text" placeholder={type === 'homestay' ? "Property Title" : "Cafe Name"} className="w-full p-3 border border-accent/30 rounded-xl bg-white outline-none focus:border-primary" value={type === 'homestay' ? formData.title : formData.name} onChange={e => setFormData({ ...formData, [type === 'homestay' ? 'title' : 'name']: e.target.value })} required />
          )}
          {(type === 'driver' || type === 'guide') && (
            <input type="text" placeholder="Your Name / Business Name" className="w-full p-3 border border-accent/30 rounded-xl bg-white outline-none focus:border-primary" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
          )}
          <input type="text" placeholder="Location (e.g. Darjeeling, Mirik)" className="w-full p-3 border border-accent/30 rounded-xl bg-white outline-none focus:border-primary" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required />
          {type === 'homestay' && (
            <div className="grid grid-cols-2 gap-4">
              <input type="number" placeholder="Price per night (₹)" className="w-full p-3 border border-accent/30 rounded-xl bg-white" value={formData.pricePerNight} onChange={e => setFormData({ ...formData, pricePerNight: e.target.value })} required />
              <input type="number" placeholder="Capacity (guests)" className="w-full p-3 border border-accent/30 rounded-xl bg-white" value={formData.capacity} onChange={e => setFormData({ ...formData, capacity: e.target.value })} required />
              <textarea placeholder="Description" rows="3" className="w-full p-3 border border-accent/30 rounded-xl bg-white col-span-2" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
            </div>
          )}
          {type === 'driver' && (
            <div className="grid grid-cols-2 gap-4">
              <select className="w-full p-3 border border-accent/30 rounded-xl bg-white" value={formData.vehicleType} onChange={e => setFormData({ ...formData, vehicleType: e.target.value })}>
                <option>Sedan</option><option>SUV</option><option>Hatchback</option>
              </select>
              <input type="number" placeholder="Seats" className="w-full p-3 border border-accent/30 rounded-xl bg-white" value={formData.seats} onChange={e => setFormData({ ...formData, seats: e.target.value })} required />
              <input type="number" placeholder="Price per day (₹)" className="w-full p-3 border border-accent/30 rounded-xl bg-white col-span-2" value={formData.pricePerDayDriver} onChange={e => setFormData({ ...formData, pricePerDayDriver: e.target.value })} required />
            </div>
          )}
          {type === 'guide' && (
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Tour Type (e.g. Day tour)" className="w-full p-3 border border-accent/30 rounded-xl bg-white" value={formData.guideType} onChange={e => setFormData({ ...formData, guideType: e.target.value })} required />
              <input type="number" placeholder="Price per day (₹)" className="w-full p-3 border border-accent/30 rounded-xl bg-white" value={formData.pricePerDayGuide} onChange={e => setFormData({ ...formData, pricePerDayGuide: e.target.value })} required />
            </div>
          )}
          {type === 'cafe' && (
            <select className="w-full p-3 border border-accent/30 rounded-xl bg-white" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
              <option>Food</option><option>Cafe</option><option>Bar</option><option>Bakery</option>
            </select>
          )}
          {message && (
            <div className={`p-3 rounded-xl text-sm font-semibold flex items-center gap-2 ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
              {message.includes('✅') && <CheckCircle className="w-4 h-4" />} {message}
            </div>
          )}
          <button type="submit" disabled={loading || !imageUrl} className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-accent transition disabled:opacity-50">
            {loading ? 'Publishing...' : 'Publish Listing'}
          </button>
        </form>
      </div>
    </div>
  );
}
