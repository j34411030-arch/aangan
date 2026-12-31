import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

export async function GET() {
  try {
    const homestays = await prisma.homestay.findMany({
      where: { isActive: true },
      include: { host: true },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(homestays);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    // Clerk v5 syntax
    const { userId } = auth();
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { title, description, location, pricePerNight, capacity, amenities } = body;
    
    let user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          clerkId: userId,
          email: `user_${userId.substring(0, 8)}@aangan.local`,
          role: 'HOST'
        }
      });
    }

    const homestay = await prisma.homestay.create({
      data: {
        title, description, location, 
        pricePerNight: parseInt(pricePerNight), 
        capacity: parseInt(capacity), 
        amenities: JSON.parse(amenities || '[]'),
        hostId: user.id
      }
    });
    return NextResponse.json(homestay, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}