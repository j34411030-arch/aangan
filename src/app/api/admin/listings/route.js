import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const listings = await prisma.homestay.findMany({
      include: { host: true }
    });
    return NextResponse.json(listings);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
