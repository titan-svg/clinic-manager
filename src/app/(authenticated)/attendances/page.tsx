'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { format } from 'date-fns';
import { useAuth } from '@/context/AuthContext';
import { Attendance } from '@/lib/types';
import {
  SearchIcon,
  PlusIcon,
  FilterIcon,
  ClockIcon,
  PhotoIcon,
  ClipboardIcon,
  ChevronRightIcon,
} from '@/components/Icons';

export default function AttendancesPage() {
  const { user } = useAuth();
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    async function fetchAttendances() {
      try {
        let url = '/api/attendances';
        const params = new URLSearchParams();

        // Professional users only see their own attendances by default
        if (user?.role === 'professional') {
          params.append('professionalId', user.id);
        }

        if (filterDate) {
          params.append('date', filterDate);
        }

        if (params.toString()) {
          url += `?${params.toString()}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        setAttendances(data.attendances);
      } catch (error) {
        console.error('Error fetching attendances:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchAttendances();
  }, [user, filterDate]);

  const filteredAttendances = attendances.filter(attendance =>
    attendance.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    attendance.procedure.toLowerCase().includes(searchQuery.toLowerCase()) ||
    attendance.professionalName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="animate-shimmer h-11 flex-1 rounded-xl" />
          <div className="animate-shimmer h-11 w-40 rounded-xl" />
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card p-4 sm:p-5">
            <div className="flex gap-4">
              <div className="animate-shimmer w-12 h-12 rounded-xl" />
              <div className="flex-1">
                <div className="animate-shimmer h-5 w-40 rounded mb-2" />
                <div className="animate-shimmer h-4 w-56 rounded" />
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
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por paciente, procedimento..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input pl-10 sm:pl-12"
            />
          </div>
          <Link href="/attendances/new" className="btn-primary">
            <PlusIcon className="w-5 h-5" />
            <span>Novo Atendimento</span>
          </Link>
        </div>

        {/* Date Filter */}
        <div className="flex items-center gap-3">
          <FilterIcon className="w-5 h-5 text-gray-400" />
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="form-input max-w-[200px] py-2"
          />
          {filterDate && (
            <button
              onClick={() => setFilterDate('')}
              className="text-sm text-teal-600 hover:text-teal-700 font-medium"
            >
              Limpar filtro
            </button>
          )}
        </div>
      </div>

      {/* Attendances List */}
      {filteredAttendances.length > 0 ? (
        <div className="space-y-3">
          {filteredAttendances.map((attendance, index) => (
            <motion.div
              key={attendance.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={`/attendances/${attendance.id}`}
                className="card p-4 sm:p-5 block hover:border-teal-300 transition-colors"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <ClipboardIcon className="w-5 h-5 sm:w-6 sm:h-6 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{attendance.patientName}</h3>
                        <p className="text-sm text-gray-600 mt-0.5">{attendance.procedure}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {attendance.images.length > 0 && (
                          <span className="badge badge-teal">
                            <PhotoIcon className="w-3 h-3 mr-1" />
                            {attendance.images.length}
                          </span>
                        )}
                        <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs sm:text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <ClockIcon className="w-3.5 h-3.5" />
                        {format(new Date(attendance.date), "dd/MM/yyyy 'às' HH:mm")}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline">{attendance.professionalName}</span>
                    </div>
                    {attendance.clinicalNotes && (
                      <p className="mt-2 text-sm text-gray-500 line-clamp-1">
                        {attendance.clinicalNotes}
                      </p>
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
            <ClipboardIcon className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
            Nenhum atendimento encontrado
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            {searchQuery || filterDate
              ? 'Tente ajustar os filtros de busca'
              : 'Registre seu primeiro atendimento'}
          </p>
          {!searchQuery && !filterDate && (
            <Link href="/attendances/new" className="btn-primary">
              <PlusIcon className="w-5 h-5" />
              Novo Atendimento
            </Link>
          )}
        </motion.div>
      )}
    </div>
  );
}
