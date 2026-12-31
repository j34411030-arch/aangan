'use client';
import { useState } from 'react';
import { Car, ArrowUpDown, Check, Clock, Mountain, Info, ArrowUpRight } from 'lucide-react';

export default function TaxiFareGuide() {
  const [vehicle, setVehicle] = useState('sedan');
  const [from, setFrom] = useState('Bagdogra Airport');
  const [to, setTo] = useState('Darjeeling Town');
  const swap = () => { setFrom(to); setTo(from); };
  const fares = { sedan: 2800, suv: 3500 };

  return (
    <div className="bg-card rounded-3xl p-6 border border-accent/20 space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-dark"><Car className="w-5 h-5 text-primary" /> Taxi fare guide</div>
        <span className="text-sm text-gray-600">28 drivers here</span>
      </div>
      <div className="relative space-y-3">
        <div className="flex items-center gap-3 border border-accent/30 rounded-full px-5 py-3 bg-white">
          <span className="w-3 h-3 rounded-full border-2 border-primary" />
          <input value={from} onChange={e => setFrom(e.target.value)} className="flex-1 outline-none text-dark" />
        </div>
        <div className="flex items-center gap-3 border border-accent/30 rounded-full px-5 py-3 bg-white">
          <span className="w-3 h-3 rounded-full bg-primary" />
          <input value={to} onChange={e => setTo(e.target.value)} className="flex-1 outline-none text-dark" />
        </div>
        <button onClick={swap} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-accent/30 flex items-center justify-center">
          <ArrowUpDown className="w-4 h-4 text-dark" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[{ key: 'sedan', name: 'Sedan', sub: 'Dzire · up to 4' }, { key: 'suv', name: 'SUV', sub: 'Innova, Bolero · up to 7' }].map(v => (
          <button key={v.key} onClick={() => setVehicle(v.key)} className={`text-left p-4 rounded-2xl border flex justify-between items-center ${vehicle === v.key ? 'border-primary bg-white' : 'border-accent/30 bg-white'}`}>
            <div><p className="font-bold text-dark">{v.name}</p><p className="text-xs text-gray-500">{v.sub}</p></div>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center ${vehicle === v.key ? 'bg-primary text-white' : 'border-2 border-accent/40'}`}>
              {vehicle === v.key && <Check className="w-3 h-3" />}
            </span>
          </button>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-4 border border-accent/20">
        <div className="flex justify-between items-start mb-2">
          <span className="text-gray-600">Usual one-way fare</span>
          <span className="text-2xl font-bold text-dark">₹{fares[vehicle].toLocaleString('en-IN')}</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600 mb-1">
          <span>68 km</span>
          <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 3 h</span>
          <span className="flex items-center gap-1"><Mountain className="w-4 h-4" /> Winding Mountain</span>
        </div>
        <p className="text-sm text-gray-600">Scenic climb via Rohini Road & Ghum Hill Pass</p>
      </div>
      <p className="flex items-start gap-2 text-xs text-gray-500">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        Estimate only. Peak season, night trips and waiting cost more — your driver confirms the fare before you go.
      </p>
      <button className="w-full flex justify-between items-center border border-accent/30 rounded-full px-6 py-4 font-semibold text-dark hover:bg-white">
        Find drivers for this route <ArrowUpRight className="w-5 h-5 text-primary" />
      </button>
    </div>
  );
}
