import { NextRequest, NextResponse } from 'next/server';
import { getPatients, addPatient } from '@/lib/mockData';
import { Patient } from '@/lib/types';

export async function GET() {
  const patients = getPatients();
  return NextResponse.json({ patients });
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const newPatient: Patient = {
      id: `patient-${Date.now()}`,
      name: data.name,
      birthDate: data.birthDate,
      phone: data.phone,
      email: data.email || undefined,
      notes: data.notes || undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addPatient(newPatient);

    return NextResponse.json({ patient: newPatient }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
