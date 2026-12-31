'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Menu, Ticket, Heart, User } from 'lucide-react';

export default function BottomNav() {
  const pathname = usePathname();
  const items = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/listings', icon: Menu, label: 'Browse' },
    { href: '/trips', icon: Ticket, label: 'Trips' },
    { href: '/saved', icon: Heart, label: 'Saved' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-secondary border-t border-accent/20 px-4 py-3 flex justify-around items-center">
      {items.map(({ href, icon: Icon, label }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} className={`flex flex-col items-center gap-1 px-4 py-2 rounded-full ${active ? 'bg-primary text-white' : 'text-dark'}`}>
            <Icon className="w-5 h-5" />
            {active && <span className="text-[10px] font-semibold">{label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
