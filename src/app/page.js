import Link from 'next/link';
// FIX: Renamed the lucide-react icon from `Home` to `HomeIcon` to avoid collision
import { MapPin, HomeIcon, Car, Coffee } from 'lucide-react';

// Tells Next.js to skip static generation and render on the server
export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="bg-primary text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Aangan. Explore locally.</h1>
        <p className="text-xl mb-8">Offbeat places, homestays, and local rides.</p>
        <Link href="/listings" className="bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
          Start Exploring
        </Link>
      </section>

      <section className="py-12 px-6 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        <CategoryCard icon={<HomeIcon />} title="Homestays" desc="Stay with local families" />
        <CategoryCard icon={<Car />} title="Car & Driver" desc="Find a ride for your trip" />
        <CategoryCard icon={<MapPin />} title="Offbeat Places" desc="Sunrise points & trails" />
        <CategoryCard icon={<Coffee />} title="Cafes" desc="Eat and drink local" />
      </section>
    </main>
  );
}

function CategoryCard({ icon, title, desc }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100">
      <div className="text-primary mb-4 w-10 h-10">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-gray-500 text-sm">{desc}</p>
    </div>
  );
}