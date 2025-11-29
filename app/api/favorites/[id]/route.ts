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

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = await getUserId(req);
    const db = readDB();
    
    const index = db.favorites.findIndex((f: any) => f.id === params.id && f.userId === userId);
    if (index === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
    db.favorites.splice(index, 1);
    writeDB(db);
    
    return NextResponse.json({ message: 'Deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}
