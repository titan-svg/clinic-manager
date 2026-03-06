'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Patient } from '@/lib/types';
import {
  ArrowLeftIcon,
  CheckIcon,
  CameraIcon,
  XMarkIcon,
  PhotoIcon,
} from '@/components/Icons';

export default function NewAttendancePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const preselectedPatientId = searchParams.get('patientId');

  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loadingPatients, setLoadingPatients] = useState(true);
  const [formData, setFormData] = useState({
    patientId: preselectedPatientId || '',
    date: new Date().toISOString().slice(0, 16),
    procedure: '',
    clinicalNotes: '',
  });
  const [images, setImages] = useState<{ type: string; preview: string }[]>([]);

  useEffect(() => {
    async function fetchPatients() {
      try {
        const response = await fetch('/api/patients');
        const data = await response.json();
        setPatients(data.patients);
      } catch (error) {
        console.error('Error fetching patients:', error);
      } finally {
        setLoadingPatients(false);
      }
    }

    fetchPatients();
  }, []);

  const handleImageAdd = (type: string) => {
    // Simulate image upload with placeholder
    const placeholders = [
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop',
    ];
    const randomPlaceholder = placeholders[Math.floor(Math.random() * placeholders.length)];

    setImages([...images, { type, preview: randomPlaceholder }]);
  };

  const handleImageRemove = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const imageData = images.map((img, index) => ({
        id: `img-${Date.now()}-${index}`,
        url: img.preview,
        type: img.type,
        uploadedAt: new Date().toISOString(),
      }));

      const response = await fetch('/api/attendances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          professionalId: user?.id,
          images: imageData,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        router.push(`/attendances/${data.attendance.id}`);
      }
    } catch (error) {
      console.error('Error creating attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/attendances"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-gray-900">Novo Atendimento</h1>
          <p className="text-sm text-gray-500">Registre o procedimento realizado</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-4 sm:p-6"
      >
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Patient Selection */}
          <div>
            <label htmlFor="patientId" className="form-label">
              Paciente *
            </label>
            {loadingPatients ? (
              <div className="animate-shimmer h-11 rounded-xl" />
            ) : (
              <select
                id="patientId"
                value={formData.patientId}
                onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                className="form-input"
                required
              >
                <option value="">Selecione um paciente</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Date and Time */}
          <div>
            <label htmlFor="date" className="form-label">
              Data e Hora *
            </label>
            <input
              id="date"
              type="datetime-local"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="form-input"
              required
            />
          </div>

          {/* Procedure */}
          <div>
            <label htmlFor="procedure" className="form-label">
              Procedimento *
            </label>
            <input
              id="procedure"
              type="text"
              value={formData.procedure}
              onChange={(e) => setFormData({ ...formData, procedure: e.target.value })}
              placeholder="Ex: Limpeza de Pele, Aplicação de Botox..."
              className="form-input"
              required
            />
          </div>

          {/* Clinical Notes */}
          <div>
            <label htmlFor="clinicalNotes" className="form-label">
              Observações Clínicas
            </label>
            <textarea
              id="clinicalNotes"
              value={formData.clinicalNotes}
              onChange={(e) => setFormData({ ...formData, clinicalNotes: e.target.value })}
              rows={4}
              placeholder="Detalhes do procedimento, observações, recomendações..."
              className="form-input resize-none"
            />
          </div>

          {/* Images Section */}
          <div>
            <label className="form-label">Imagens do Procedimento</label>
            <div className="space-y-3">
              {/* Image Type Buttons */}
              <div className="flex flex-wrap gap-2">
                {[
                  { type: 'before', label: 'Antes' },
                  { type: 'during', label: 'Durante' },
                  { type: 'after', label: 'Depois' },
                ].map(({ type, label }) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleImageAdd(type)}
                    className="btn-outline py-2 text-sm"
                  >
                    <CameraIcon className="w-4 h-4" />
                    Foto {label}
                  </button>
                ))}
              </div>

              {/* Image Previews */}
              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((img, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={img.preview}
                        alt={`Imagem ${index + 1}`}
                        className="w-full h-24 sm:h-32 object-cover rounded-xl border border-gray-200"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="badge badge-teal text-xs capitalize">
                          {img.type === 'before' ? 'Antes' : img.type === 'during' ? 'Durante' : 'Depois'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleImageRemove(index)}
                        className="absolute top-2 right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <XMarkIcon className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {images.length === 0 && (
                <div className="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center">
                  <PhotoIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">
                    Adicione fotos do procedimento
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link href="/attendances" className="btn-secondary flex-1 sm:flex-none">
              Cancelar
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <CheckIcon className="w-5 h-5" />
                  Registrar Atendimento
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
