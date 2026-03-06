import { NextRequest, NextResponse } from 'next/server';
import { getAttendances, updateAttendance } from '@/lib/mockData';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const attendances = getAttendances();
  const attendance = attendances.find(a => a.id === id);

  if (!attendance) {
    return NextResponse.json({ error: 'Attendance not found' }, { status: 404 });
  }

  return NextResponse.json({ attendance });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const attendances = getAttendances();
  const attendance = attendances.find(a => a.id === id);

  if (!attendance) {
    return NextResponse.json({ error: 'Attendance not found' }, { status: 404 });
  }

  try {
    const data = await request.json();
    updateAttendance(id, data);

    const updatedAttendances = getAttendances();
    const updatedAttendance = updatedAttendances.find(a => a.id === id);

    return NextResponse.json({ attendance: updatedAttendance });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
