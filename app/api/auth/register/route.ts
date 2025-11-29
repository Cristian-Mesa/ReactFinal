import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { readDB, writeDB } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { email, password, name } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email y contraseña requeridos' }, { status: 400 });
    }

    const db = readDB();
    if (db.users.find((u: any) => u.email === email)) {
      return NextResponse.json({ error: 'Email ya registrado' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
      name: name || '',
    };

    db.users.push(newUser);
    writeDB(db);

    return NextResponse.json({ message: 'Usuario registrado' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Error en registro' }, { status: 500 });
  }
}
