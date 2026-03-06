'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { format, differenceInYears } from 'date-fns';
import { Patient } from '@/lib/types';
import {
  SearchIcon,
  PlusIcon,
  PhoneIcon,
  CakeIcon,
  ChevronRightIcon,
  UsersIcon,
} from '@/components/Icons';

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchPatients() {
      try {
        const response = await fetch('/api/patients');
        const data = await response.json();
        setPatients(data.patients);
      } catch (error) {
        console.error('Error fetching patients:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPatients();
  }, []);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone.includes(searchQuery) ||
    patient.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const calculateAge = (birthDate: string) => {
    return differenceInYears(new Date(), new Date(birthDate));
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="animate-shimmer h-11 flex-1 rounded-xl" />
          <div className="animate-shimmer h-11 w-40 rounded-xl" />
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card p-4 sm:p-5">
            <div className="flex gap-4">
              <div className="animate-shimmer w-12 h-12 rounded-xl" />
              <div className="flex-1">
                <div className="animate-shimmer h-5 w-32 rounded mb-2" />
                <div className="animate-shimmer h-4 w-48 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome, telefone ou e-mail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input pl-10 sm:pl-12"
          />
        </div>
        <Link href="/patients/new" className="btn-primary">
          <PlusIcon className="w-5 h-5" />
          <span>Novo Paciente</span>
        </Link>
      </div>

      {/* Patients List */}
      {filteredPatients.length > 0 ? (
        <div className="space-y-3">
          {filteredPatients.map((patient, index) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={`/patients/${patient.id}`}
                className="card p-4 sm:p-5 block hover:border-teal-300 transition-colors"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-lg sm:text-xl font-bold text-teal-700">
                      {patient.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-gray-900 truncate">{patient.name}</h3>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <CakeIcon className="w-4 h-4" />
                            {calculateAge(patient.birthDate)} anos
                          </span>
                          <span className="flex items-center gap-1">
                            <PhoneIcon className="w-4 h-4" />
                            {patient.phone}
                          </span>
                        </div>
                      </div>
                      <ChevronRightIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    </div>
                    {patient.notes && (
                      <p className="mt-2 text-sm text-gray-500 line-clamp-1">{patient.notes}</p>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-8 sm:p-12 text-center"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <UsersIcon className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
            Nenhum paciente encontrado
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            {searchQuery
              ? `Não há pacientes correspondentes a "${searchQuery}"`
              : 'Comece cadastrando seu primeiro paciente'}
          </p>
          {!searchQuery && (
            <Link href="/patients/new" className="btn-primary">
              <PlusIcon className="w-5 h-5" />
              Cadastrar Paciente
            </Link>
          )}
        </motion.div>
      )}
    </div>
  );
}
