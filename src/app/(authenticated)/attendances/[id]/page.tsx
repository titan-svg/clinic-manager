'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { format } from 'date-fns';
import { Attendance } from '@/lib/types';
import {
  ArrowLeftIcon,
  ClockIcon,
  UserIcon,
  ClipboardIcon,
  PhotoIcon,
  XMarkIcon,
} from '@/components/Icons';

export default function AttendanceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [attendance, setAttendance] = useState<Attendance | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api/attendances/${id}`);
        if (!response.ok) {
          router.push('/attendances');
          return;
        }
        const data = await response.json();
        setAttendance(data.attendance);
      } catch (error) {
        console.error('Error:', error);
        router.push('/attendances');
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

  if (!attendance) {
    return null;
  }

  const imageTypeLabels: Record<string, string> = {
    before: 'Antes',
    during: 'Durante',
    after: 'Depois',
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/attendances"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5 text-gray-600" />
        </Link>
        <div className="flex-1">
          <h1 className="text-lg sm:text-xl font-bold text-gray-900">Detalhes do Atendimento</h1>
        </div>
      </div>

      {/* Patient and Date Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-4 sm:p-6 bg-gradient-to-r from-teal-600 to-teal-700 border-0"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-white">
          <div>
            <p className="text-teal-100 text-sm">Paciente</p>
            <h2 className="text-xl sm:text-2xl font-bold">{attendance.patientName}</h2>
            <p className="text-teal-100 mt-1">{attendance.procedure}</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-teal-100 text-sm">Data</p>
            <p className="font-semibold">
              {format(new Date(attendance.date), "dd/MM/yyyy 'às' HH:mm")}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Professional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-4 sm:p-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-teal-100 flex items-center justify-center">
            <UserIcon className="w-5 h-5 sm:w-6 sm:h-6 text-teal-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Profissional Responsável</p>
            <p className="font-semibold text-gray-900">{attendance.professionalName}</p>
          </div>
        </div>
      </motion.div>

      {/* Clinical Notes */}
      {attendance.clinicalNotes && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-4 sm:p-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <ClipboardIcon className="w-5 h-5 text-teal-600" />
            <h3 className="font-semibold text-gray-900">Observações Clínicas</h3>
          </div>
          <p className="text-gray-600 text-sm sm:text-base whitespace-pre-wrap">
            {attendance.clinicalNotes}
          </p>
        </motion.div>
      )}

      {/* Images */}
      {attendance.images.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card p-4 sm:p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <PhotoIcon className="w-5 h-5 text-teal-600" />
            <h3 className="font-semibold text-gray-900">Imagens do Procedimento</h3>
            <span className="badge badge-teal ml-auto">{attendance.images.length} fotos</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {attendance.images.map((image) => (
              <div
                key={image.id}
                className="relative cursor-pointer group"
                onClick={() => setSelectedImage(image.url)}
              >
                <img
                  src={image.url}
                  alt={image.description || 'Imagem do procedimento'}
                  className="w-full h-28 sm:h-36 object-cover rounded-xl border border-gray-200 group-hover:border-teal-300 transition-colors"
                />
                <div className="absolute bottom-2 left-2">
                  <span className="badge badge-teal text-xs">
                    {imageTypeLabels[image.type] || image.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* View Patient Link */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Link
          href={`/patients/${attendance.patientId}`}
          className="btn-outline w-full"
        >
          Ver Perfil do Paciente
        </Link>
      </motion.div>

      {/* Image Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
          <img
            src={selectedImage}
            alt="Imagem ampliada"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </motion.div>
      )}
    </div>
  );
}
