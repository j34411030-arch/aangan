import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

export async function GET() {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const homestays = await prisma.homestay.findMany({ include: { host: true } });
  const drivers = await prisma.driver.findMany({ include: { user: true } });
  const guides = await prisma.tourGuide.findMany({ include: { user: true } });
  const cafes = await prisma.cafe.findMany({ include: { user: true } });
  const all = [
    ...homestays.map(h => ({ ...h, type: 'homestay' })),
    ...drivers.map(d => ({ ...d, type: 'driver' })),
    ...guides.map(g => ({ ...g, type: 'guide' })),
    ...cafes.map(c => ({ ...c, type: 'cafe' })),
  ];
  all.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return NextResponse.json(all);
}
