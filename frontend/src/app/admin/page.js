'use client';
import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const { user, isLoaded } = useUser();
  const [listings, setListings] = useState([]);

  useEffect(() => {
    if (isLoaded && user) {
      // Fetch listings from your Express backend
      // Make sure to set NEXT_PUBLIC_BACKEND_URL in your .env.local
      axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/admin/listings`)
        .then(res => setListings(res.data))
        .catch(err => console.error(err));
    }
  }, [isLoaded, user]);

  if (!isLoaded) return <div className="p-10">Loading...</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Location</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {listings.map(listing => (
              <tr key={listing.id} className="border-t">
                <td className="p-4">{listing.title}</td>
                <td className="p-4">{listing.location}</td>
                <td className="p-4">₹{listing.pricePerNight}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${listing.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {listing.isActive ? 'Active' : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
