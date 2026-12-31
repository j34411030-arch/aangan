import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

export async function GET() {
  try {
    const drivers = await prisma.driver.findMany({ where: { isActive: true }, include: { user: true }, orderBy: { createdAt: 'desc' } });
    return NextResponse.json(drivers);
  } catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}

export async function POST(request) {
  try {
    const { userId } = auth();
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const body = await request.json();
    const { name, vehicleType, seats, pricePerDay, location, image } = body;
    let user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) user = await prisma.user.create({ data: { clerkId: userId, email: `user_${userId.substring(0, 8)}@aangan.local`, role: 'HOST' } });
    const driver = await prisma.driver.create({
      data: { name, vehicleType, seats: parseInt(seats), pricePerDay: parseInt(pricePerDay), location, image, userId: user.id, isActive: false }
    });
    return NextResponse.json(driver, { status: 201 });
  } catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
