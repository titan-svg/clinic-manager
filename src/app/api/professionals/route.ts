import { NextRequest, NextResponse } from 'next/server';
import { getUsers, addUser, updateUser } from '@/lib/mockData';
import { User } from '@/lib/types';

export async function GET() {
  const users = getUsers();
  const professionals = users.filter(u => u.role === 'professional' || u.role === 'admin');
  return NextResponse.json({ professionals });
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role || 'professional',
      specialty: data.specialty,
      phone: data.phone,
      avatar: data.avatar,
      active: true,
      createdAt: new Date().toISOString(),
    };

    addUser(newUser);

    return NextResponse.json({ professional: newUser }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const data = await request.json();
    const { id, ...updateData } = data;

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    updateUser(id, updateData);

    const users = getUsers();
    const updatedUser = users.find(u => u.id === id);

    return NextResponse.json({ professional: updatedUser });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
