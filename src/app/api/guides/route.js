import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

export async function GET() {
  try {
    const guides = await prisma.tourGuide.findMany({ where: { isActive: true }, include: { user: true }, orderBy: { createdAt: 'desc' } });
    return NextResponse.json(guides);
  } catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}

export async function POST(request) {
  try {
    const { userId } = auth();
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const body = await request.json();
    const { name, type, location, pricePerDay, image } = body;
    let user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) user = await prisma.user.create({ data: { clerkId: userId, email: `user_${userId.substring(0, 8)}@aangan.local`, role: 'HOST' } });
    const guide = await prisma.tourGuide.create({
      data: { name, type, location, pricePerDay: parseInt(pricePerDay), image, userId: user.id, isActive: false }
    });
    return NextResponse.json(guide, { status: 201 });
  } catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
