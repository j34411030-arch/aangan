import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';

export const metadata = {
  title: 'Aangan - Explore Locally',
  description: 'Find offbeat places, homestays, and local guides.',
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-secondary text-gray-800">
          <Navbar />
          {children}
          <BottomNav />
        </body>
      </html>
    </ClerkProvider>
  );
}
