import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import {
  Home as HomeIcon, Car, Mountain, Coffee, Users, ShoppingBag, ArrowUpRight,
  Search, Mic, Filter, MapPin, Users as UsersIcon, Leaf, Star, Heart,
  UtensilsCrossed,
} from 'lucide-react';
import TaxiFareGuide from '@/components/TaxiFareGuide';

export const dynamic = 'force-dynamic';

const PLACES = [
  { image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', location: 'TIGER HILL, DARJEELING', title: 'Tiger Hill Sunrise', badge: 'Free ENTRY' },
  { image: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=600&q=80', location: 'JAWAHAR PARBAT, DARJEELING', title: 'Padmaja Naidu Himalayan Zoological Park', badge: '₹150 ENTRY' },
  { image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80', location: 'GHUM, DARJEELING', title: 'Ghum Monastery (Yiga Choeling)', badge: 'Free ENTRY' },
  { image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80', location: 'GHUM, DARJEELING', title: 'Batasia Loop & War Memorial', badge: 'Free ENTRY' },
];

export default async function Home() {
  const homestays = await prisma.homestay.findMany({ where: { isActive: true }, include: { host: true }, orderBy: { createdAt: 'desc' } });
  const guides = await prisma.tourGuide.findMany({ where: { isActive: true }, orderBy: { createdAt: 'desc' } });
  const drivers = await prisma.driver.findMany({ where: { isActive: true }, orderBy: { createdAt: 'desc' } });
  const cafes = await prisma.cafe.findMany({ where: { isActive: true }, include: { user: true }, orderBy: { createdAt: 'desc' } });

  return (
    <main className="min-h-screen bg-secondary pb-24 md:pb-0">
      <section className="px-6 pt-6">
        <div className="relative rounded-3xl overflow-hidden h-[400px]">
          <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80" alt="Mountain" className="w-full h-full object-cover opacity-80" />
          <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
            <h1 className="text-4xl font-bold text-white mb-2">Offbeat places</h1>
            <p className="text-white/90 text-lg">Sunrise points, monasteries, quiet trails</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-6">
        <div className="flex gap-3">
          <div className="flex-1 bg-primary rounded-full px-6 py-4 flex items-center gap-3">
            <Search className="w-5 h-5 text-white" />
            <input placeholder="Cafes" className="bg-transparent text-white placeholder-white/70 outline-none flex-1 text-lg" />
          </div>
          <button className="w-14 h-14 bg-primary rounded-full flex items-center justify-center"><Mic className="w-6 h-6 text-white" /></button>
          <button className="w-14 h-14 bg-primary rounded-full flex items-center justify-center"><Filter className="w-6 h-6 text-white" /></button>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="grid grid-cols-3 gap-4">
          <CategoryCard icon={<HomeIcon />} title="Home Stays" href="/listings" />
          <CategoryCard icon={<Car />} title="Car & Driver" href="/drivers" />
          <CategoryCard icon={<Mountain />} title="Offbeat Places" href="/places" />
          <CategoryCard icon={<Coffee />} title="Cafes & Restaurants" href="/cafes" />
          <CategoryCard icon={<Users />} title="Tour Guides" href="/guides" />
          <CategoryCard icon={<ShoppingBag />} title="Local Shops" href="/shops" />
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="bg-card rounded-3xl overflow-hidden border border-accent/20">
          <div className="h-56"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80" alt="Local" className="w-full h-full object-cover" /></div>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-dark mb-2">List your Business</h2>
            <p className="text-gray-600 mb-4">Homestays, drivers, cafes, shops and guides. Free to list, bookings come to you.</p>
            <div className="flex justify-between items-center">
              <Link href="/list-business" className="bg-primary text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2">List now <ArrowUpRight className="w-4 h-4" /></Link>
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end mb-1">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-primary border-2 border-white" />
                    <div className="w-6 h-6 rounded-full bg-accent border-2 border-white" />
                    <div className="w-6 h-6 rounded-full bg-dark border-2 border-white" />
                  </div>
                  <span className="font-bold text-dark">75 are in</span>
                </div>
                <p className="text-sm text-gray-500">Free until 2 completed bookings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Wavy />

      <section className="px-6 py-8">
        <SectionHeader eyebrow="MUST VISIT" title="Offbeat Places" href="/places" />
        <div className="grid grid-cols-2 gap-4">
          {PLACES.map((p, i) => <PlaceCard key={i} {...p} />)}
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="bg-card rounded-3xl p-6 border border-accent/20 flex items-center gap-4">
          <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center"><UsersIcon className="w-10 h-10 text-primary" /></div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-dark mb-1">Suggest a place</h3>
            <p className="text-gray-600 text-sm">Know a spot we are missing? Tell us. The aangan team checks it and publishes it for everyone.</p>
          </div>
          <button className="bg-white border border-accent/30 px-5 py-3 rounded-full font-semibold text-dark flex items-center gap-2 shrink-0">Suggest <ArrowUpRight className="w-4 h-4" /></button>
        </div>
      </section>

      <Wavy />

      <section className="px-6 py-8">
        <SectionHeader eyebrow="STAY LOCAL" title="Homestay" href="/listings" />
        <div className="space-y-4">
          {homestays.length === 0 ? (
            <p className="text-gray-500">No homestays yet. <Link href="/list-business" className="text-primary underline">List the first one.</Link></p>
          ) : homestays.map(h => (
            <HomestayCard key={h.id} title={h.title} location={h.location} capacity={h.capacity} amenities={h.amenities} price={h.pricePerNight} host={(h.host?.email?.[0] || 'H').toUpperCase()} image={h.images?.[0]} />
          ))}
        </div>
      </section>

      <Wavy />

      <section className="px-6 py-8">
        <SectionHeader eyebrow="GO WITH A LOCAL" title="Tour Guides" href="/guides" />
        {guides.length === 0 ? (
          <p className="text-gray-500">No guides yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {guides.map(g => <GuideCard key={g.id} name={g.name} type={g.type} location={g.location} price={g.pricePerDay} image={g.image} />)}
          </div>
        )}
      </section>

      <Wavy />

      <section className="px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-sm text-primary font-semibold mb-1">RIDE LOCAL</p>
            <h2 className="text-3xl font-bold text-dark">Car & Driver</h2>
          </div>
          <Link href="/drivers" className="text-primary font-semibold flex items-center gap-1 border border-accent/30 rounded-full px-4 py-2"><Search className="w-4 h-4" /> Find a ride</Link>
        </div>
        {drivers.length === 0 ? (
          <p className="text-gray-500">No drivers yet.</p>
        ) : (
          <div className="space-y-4">
            {drivers.map(d => <DriverCard key={d.id} name={d.name} location={d.location} seats={d.seats} price={d.pricePerDay} image={d.image} />)}
          </div>
        )}
      </section>

      <section className="px-6 pb-8"><TaxiFareGuide /></section>

      <Wavy />

      <section className="px-6 py-8">
        <SectionHeader eyebrow="EAT LOCAL" title="Cafes & Restaurants" href="/cafes" />
        {cafes.length === 0 ? (
          <p className="text-gray-500">No cafes yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {cafes.map(c => <CafeCard key={c.id} name={c.name} category={c.category} location={c.location} image={c.image} host={(c.user?.email?.[0] || 'C').toUpperCase()} />)}
          </div>
        )}
      </section>
    </main>
  );
}

function CategoryCard({ icon, title, href }) {
  return (
    <Link href={href} className="bg-card rounded-2xl p-4 border border-accent/20 hover:shadow-lg group">
      <div className="flex justify-between items-start mb-3">
        <div className="text-primary">{icon}</div>
        <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-primary" />
      </div>
      <h3 className="font-semibold text-dark text-sm">{title}</h3>
    </Link>
  );
}

function SectionHeader({ eyebrow, title, href }) {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <p className="text-sm text-primary font-semibold mb-1">{eyebrow}</p>
        <h2 className="text-3xl font-bold text-dark">{title}</h2>
      </div>
      <Link href={href} className="text-primary font-semibold flex items-center gap-1">See all <ArrowUpRight className="w-4 h-4" /></Link>
    </div>
  );
}

function PlaceCard({ image, location, title, badge }) {
  return (
    <div className="relative rounded-2xl overflow-hidden h-80 group cursor-pointer">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute top-4 right-4 bg-badge text-dark text-xs font-bold px-3 py-1 rounded-full border-2 border-dashed border-dark/30">{badge}</div>
      <div className="absolute bottom-0 inset-x-0 p-4">
        <p className="text-white/80 text-xs mb-1 flex items-center gap-1"><MapPin className="w-3 h-3" /> {location}</p>
        <h3 className="text-white font-bold text-lg">{title}</h3>
      </div>
    </div>
  );
}

function HomestayCard({ title, location, capacity, amenities, price, host, image }) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-accent/20 flex hover:shadow-lg">
      <div className="w-2/5 relative">
        <img src={image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80'} alt={title} className="w-full h-full object-cover min-h-[180px]" />
        <div className="absolute bottom-2 left-2 bg-white/95 rounded-full pl-1 pr-3 py-1 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">{host}</span>
          <span className="text-xs font-semibold text-dark">Hosted by</span>
        </div>
      </div>
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-dark mb-1">{title}</h3>
          <p className="text-gray-600 text-sm flex items-center gap-1 mb-1"><MapPin className="w-3 h-3" /> {location}</p>
          <div className="flex items-center gap-3 text-sm text-gray-600 mb-1">
            <span className="flex items-center gap-1"><UsersIcon className="w-4 h-4" /> Up to {capacity}</span>
            <span className="flex items-center gap-1"><Star className="w-4 h-4" /> New</span>
          </div>
          <p className="text-sm text-gray-600 flex items-center gap-1"><Leaf className="w-4 h-4" /> Home cooked food</p>
        </div>
        <div className="flex justify-between items-center mt-3">
          <span><span className="text-2xl font-bold text-dark">₹{price.toLocaleString('en-IN')}</span><span className="text-gray-600 text-sm"> / room / night</span></span>
          <div className="flex gap-2">
            <button className="bg-primary text-white px-5 py-2 rounded-full font-semibold flex items-center gap-1">Reserve <ArrowUpRight className="w-4 h-4" /></button>
            <button className="w-10 h-10 rounded-full border border-accent/30 flex items-center justify-center"><Heart className="w-4 h-4 text-dark" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

function GuideCard({ name, type, location, price, image }) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-accent/20">
      <div className="relative h-48">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <div className="absolute bottom-2 left-2 bg-white/95 rounded-full pl-1 pr-3 py-1 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">{name[0]}</span>
          <span className="text-xs font-semibold text-dark">Hosted by {name.split(' ')[0]}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-dark">{name}</h3>
        <p className="text-sm text-gray-600">{type} · {location}</p>
        <p className="font-bold text-dark mt-1">₹{price.toLocaleString('en-IN')} <span className="text-gray-600 text-sm font-normal">per day</span></p>
      </div>
    </div>
  );
}

function DriverCard({ name, location, seats, price, image }) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-accent/20 flex hover:shadow-lg">
      <div className="w-2/5 relative">
        <img src={image} alt={name} className="w-full h-full object-cover min-h-[160px]" />
        <span className="absolute bottom-2 left-2 w-9 h-9 rounded-full bg-white text-dark font-bold flex items-center justify-center">{name[0]}</span>
      </div>
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-dark mb-1">{name}</h3>
          <p className="text-gray-600 text-sm flex items-center gap-1 mb-1"><MapPin className="w-3 h-3" /> {location}</p>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="flex items-center gap-1"><UsersIcon className="w-4 h-4" /> {seats} seats</span>
            <span className="flex items-center gap-1"><Star className="w-4 h-4" /> New</span>
          </div>
        </div>
        <div className="flex justify-between items-center mt-3">
          <span><span className="text-2xl font-bold text-dark">₹{price.toLocaleString('en-IN')}</span><span className="text-gray-600 text-sm"> / day</span></span>
          <div className="flex gap-2">
            <button className="bg-primary text-white px-5 py-2 rounded-full font-semibold flex items-center gap-1">Reserve <ArrowUpRight className="w-4 h-4" /></button>
            <button className="w-10 h-10 rounded-full border border-accent/30 flex items-center justify-center"><Heart className="w-4 h-4 text-dark" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CafeCard({ name, category, location, image, host }) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-accent/20 hover:shadow-lg">
      <div className="relative h-44">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <div className="absolute bottom-2 left-2 bg-white/95 rounded-full pl-1 pr-3 py-1 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">{host}</span>
          <span className="text-xs font-semibold text-dark">Hosted by</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-dark mb-3">{name}</h3>
        <span className="inline-flex items-center gap-1 bg-white border border-accent/20 rounded-full px-3 py-1 text-xs text-gray-600 mb-2">
          <UtensilsCrossed className="w-3 h-3" /> {category}
        </span>
        <p className="text-sm text-gray-600 flex items-center gap-1"><MapPin className="w-3 h-3" /> {location}</p>
      </div>
    </div>
  );
}

function Wavy() { return <div className="wavy-divider my-2" />; }
