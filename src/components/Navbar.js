'use client';
import Link from 'next/link';
import { SignInButton, UserButton } from '@clerk/nextjs';
import { useUser } from '@clerk/nextjs';
import { Moon, Bell } from 'lucide-react';

export default function Navbar() {
  const { isSignedIn, user } = useUser();
  return (
    <nav className="bg-secondary sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-accent/20">
      <div className="flex items-center gap-2">
        <Link href="/" className="text-3xl font-bold text-dark italic" style={{ fontFamily: 'cursive' }}>Aangan</Link>
        <span className="text-xs bg-white px-2 py-1 rounded-full text-primary border border-primary/30">Beta</span>
      </div>
      <div className="flex gap-3 items-center">
        <button className="w-10 h-10 rounded-full bg-white border border-accent/30 flex items-center justify-center"><Moon className="w-5 h-5 text-dark" /></button>
        <button className="w-10 h-10 rounded-full bg-white border border-accent/30 flex items-center justify-center"><Bell className="w-5 h-5 text-dark" /></button>
        {isSignedIn ? (
          <div className="flex items-center gap-2">
            {user.publicMetadata?.role === 'ADMIN' && (
              <Link href="/admin" className="px-4 py-2 text-primary font-semibold hover:bg-white rounded-lg">Admin</Link>
            )}
            <UserButton afterSignOutUrl="/" />
          </div>
        ) : (
          <SignInButton mode="modal">
            <button className="px-5 py-2 bg-primary text-white rounded-full font-semibold flex items-center gap-2">Log in <span>↗</span></button>
          </SignInButton>
        )}
      </div>
    </nav>
  );
}
