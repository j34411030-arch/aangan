'use client';
import Link from 'next/link';
import { SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';
import { useUser } from '@clerk/nextjs';

export default function Navbar() {
  const { isSignedIn, user } = useUser();

  return (
    <nav className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-primary">Aangan</Link>
      
      <div className="flex gap-4 items-center">
        <Link href="/listings" className="text-gray-600 hover:text-primary">Explore</Link>
        <Link href="/list-property" className="text-gray-600 hover:text-primary">List Property</Link>
        
        {isSignedIn ? (
          <>
            {user.publicMetadata?.role === 'ADMIN' && (
              <Link href="/admin" className="text-red-500 font-semibold">Admin</Link>
            )}
            <UserButton afterSignOutUrl="/" />
          </>
        ) : (
          <div className="flex gap-2">
            <SignInButton mode="modal">
              <button className="px-4 py-2 text-primary border border-primary rounded-lg hover:bg-green-50">Login</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-green-700">Sign Up</button>
            </SignUpButton>
          </div>
        )}
      </div>
    </nav>
  );
}
