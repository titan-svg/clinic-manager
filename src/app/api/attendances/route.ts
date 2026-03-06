import { NextRequest, NextResponse } from 'next/server';
import { getAttendances, addAttendance, getPatients, getUsers } from '@/lib/mockData';
import { Attendance } from '@/lib/types';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const patientId = searchParams.get('patientId');
  const professionalId = searchParams.get('professionalId');
  const date = searchParams.get('date');

  let attendances = getAttendances();

  if (patientId) {
    attendances = attendances.filter(a => a.patientId === patientId);
  }

  if (professionalId) {
    attendances = attendances.filter(a => a.professionalId === professionalId);
  }

  if (date) {
    attendances = attendances.filter(a => a.date.startsWith(date));
  }

  return NextResponse.json({ attendances });
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const patients = getPatients();
    const users = getUsers();

    const patient = patients.find(p => p.id === data.patientId);
    const professional = users.find(u => u.id === data.professionalId);

    if (!patient || !professional) {
      return NextResponse.json({ error: 'Patient or professional not found' }, { status: 400 });
    }

    const newAttendance: Attendance = {
      id: `att-${Date.now()}`,
      patientId: data.patientId,
      patientName: patient.name,
      professionalId: data.professionalId,
      professionalName: professional.name,
      date: data.date,
      procedure: data.procedure,
      clinicalNotes: data.clinicalNotes || undefined,
      images: data.images || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addAttendance(newAttendance);

    return NextResponse.json({ attendance: newAttendance }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
