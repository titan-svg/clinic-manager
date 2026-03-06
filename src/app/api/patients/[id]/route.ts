import { NextRequest, NextResponse } from 'next/server';
import { getPatients, updatePatient, getPatientAttendances } from '@/lib/mockData';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const patients = getPatients();
  const patient = patients.find(p => p.id === id);

  if (!patient) {
    return NextResponse.json({ error: 'Patient not found' }, { status: 404 });
  }

  const attendances = getPatientAttendances(id);

  return NextResponse.json({ patient, attendances });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const patients = getPatients();
  const patient = patients.find(p => p.id === id);

  if (!patient) {
    return NextResponse.json({ error: 'Patient not found' }, { status: 404 });
  }

  try {
    const data = await request.json();
    updatePatient(id, data);

    const updatedPatients = getPatients();
    const updatedPatient = updatedPatients.find(p => p.id === id);

    return NextResponse.json({ patient: updatedPatient });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
