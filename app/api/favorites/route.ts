import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { readDB, writeDB } from '@/lib/db';

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'your-secret-key');

async function getUserId(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  if (!token) throw new Error('No token');
  const verified = await jwtVerify(token, secret);
  return verified.payload.id;
}

export async function GET(req: NextRequest) {
  try {
    const userId = await getUserId(req);
    const db = readDB();
    const userFavorites = db.favorites.filter((f: any) => f.userId === userId);
    return NextResponse.json(userFavorites);
  } catch (error) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = await getUserId(req);
    const body = await req.json();
    
    const db = readDB();
    const favorite = {
      id: Date.now().toString(),
      userId,
      ...body,
    };
    
    db.favorites.push(favorite);
    writeDB(db);
    
    return NextResponse.json(favorite, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}
