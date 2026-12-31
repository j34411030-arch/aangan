import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

export async function POST(request) {
  try {
    const { userId } = auth();
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (user?.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden: Admins only' }, { status: 403 });
    const { type, id, action } = await request.json();
    let model;
    if (type === 'homestay') model = prisma.homestay;
    else if (type === 'driver') model = prisma.driver;
    else if (type === 'guide') model = prisma.tourGuide;
    else if (type === 'cafe') model = prisma.cafe;
    else return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
    if (action === 'approve') await model.update({ where: { id }, data: { isActive: true } });
    else if (action === 'reject') await model.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
