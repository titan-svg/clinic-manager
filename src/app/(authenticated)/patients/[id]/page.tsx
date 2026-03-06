'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { format, differenceInYears } from 'date-fns';
import { Patient, Attendance } from '@/lib/types';
import {
  ArrowLeftIcon,
  PhoneIcon,
  EnvelopeIcon,
  CakeIcon,
  ClockIcon,
  PlusIcon,
  PhotoIcon,
  PencilIcon,
  ClipboardIcon,
} from '@/components/Icons';

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api/patients/${id}`);
        if (!response.ok) {
          router.push('/patients');
          return;
        }
        const data = await response.json();
        setPatient(data.patient);
        setAttendances(data.attendances);
      } catch (error) {
        console.error('Error:', error);
        router.push('/patients');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id, router]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="card p-6">
          <div className="animate-shimmer h-8 w-48 rounded mb-4" />
          <div className="animate-shimmer h-4 w-32 rounded" />
        </div>
      </div>
    );
  }

  if (!patient) {
    return null;
  }

  const age = differenceInYears(new Date(), new Date(patient.birthDate));

  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/patients"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5 text-gray-600" />
        </Link>
        <div className="flex-1">
          <h1 className="text-lg sm:text-xl font-bold text-gray-900">Perfil do Paciente</h1>
        </div>
      </div>

      {/* Patient Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-4 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-teal-100 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl sm:text-3xl font-bold text-teal-700">
              {patient.name.charAt(0)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{patient.name}</h2>
                <p className="text-sm text-gray-500 mt-1">ID: {patient.id}</p>
              </div>
              <Link
                href={`/attendances/new?patientId=${patient.id}`}
                className="btn-primary"
              >
                <PlusIcon className="w-5 h-5" />
                Novo Atendimento
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <div className="flex items-center gap-2 text-gray-600">
                <CakeIcon className="w-5 h-5 text-gray-400" />
                <span className="text-sm">
                  {format(new Date(patient.birthDate), 'dd/MM/yyyy')} ({age} anos)
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <PhoneIcon className="w-5 h-5 text-gray-400" />
                <a href={`tel:${patient.phone}`} className="text-sm hover:text-teal-600">
                  {patient.phone}
                </a>
              </div>
              {patient.email && (
                <div className="flex items-center gap-2 text-gray-600 sm:col-span-2">
                  <EnvelopeIcon className="w-5 h-5 text-gray-400" />
                  <a href={`mailto:${patient.email}`} className="text-sm hover:text-teal-600">
                    {patient.email}
                  </a>
                </div>
              )}
            </div>

            {patient.notes && (
              <div className="mt-4 p-3 sm:p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600">{patient.notes}</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Attendances History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Histórico de Atendimentos</h3>
          <span className="badge badge-teal">{attendances.length} registros</span>
        </div>

        {attendances.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {attendances.map((attendance) => (
              <Link
                key={attendance.id}
                href={`/attendances/${attendance.id}`}
                className="block p-4 sm:p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <ClipboardIcon className="w-5 h-5 sm:w-6 sm:h-6 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-gray-900">{attendance.procedure}</p>
                        <p className="text-sm text-gray-500 mt-0.5">
                          {attendance.professionalName}
                        </p>
                      </div>
                      {attendance.images.length > 0 && (
                        <span className="badge badge-teal flex-shrink-0">
                          <PhotoIcon className="w-3 h-3 mr-1" />
                          {attendance.images.length}
                        </span>
                      )}
                    </div>
                    {attendance.clinicalNotes && (
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                        {attendance.clinicalNotes}
                      </p>
                    )}
                    <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                      <ClockIcon className="w-3.5 h-3.5" />
                      {format(new Date(attendance.date), "dd/MM/yyyy 'às' HH:mm")}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center">
            <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <ClipboardIcon className="w-7 h-7 text-gray-400" />
            </div>
            <p className="text-gray-500">Nenhum atendimento registrado</p>
            <Link
              href={`/attendances/new?patientId=${patient.id}`}
              className="btn-primary mt-4"
            >
              <PlusIcon className="w-5 h-5" />
              Registrar Primeiro Atendimento
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}
