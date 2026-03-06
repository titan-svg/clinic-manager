'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAuth } from '@/context/AuthContext';
import { DashboardStats, Attendance } from '@/lib/types';
import {
  UsersIcon,
  CalendarIcon,
  ClipboardIcon,
  PlusIcon,
  ChevronRightIcon,
  ClockIcon,
  PhotoIcon,
} from '@/components/Icons';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/dashboard');
        const data = await response.json();
        setStats(data.stats);
      } catch (error) {
        console.error('Error fetching dashboard:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card p-4 sm:p-5">
              <div className="animate-shimmer h-4 w-20 rounded mb-3" />
              <div className="animate-shimmer h-8 w-16 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-4 sm:p-6 bg-gradient-to-r from-teal-600 to-teal-700 border-0"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-white">
            <p className="text-teal-100 text-sm">Bem-vindo(a) de volta,</p>
            <h2 className="text-xl sm:text-2xl font-bold mt-1">{user?.name}</h2>
            <p className="text-teal-100 text-sm mt-1">
              {format(new Date(), "EEEE, d 'de' MMMM", { locale: ptBR })}
            </p>
          </div>
          <Link
            href="/attendances/new"
            className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-white hover:bg-teal-50 text-teal-700 rounded-xl font-semibold text-sm sm:text-base transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            Novo Atendimento
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              label: 'Total de Pacientes',
              value: stats.totalPatients,
              icon: UsersIcon,
              color: 'text-teal-600',
              bg: 'bg-teal-50',
            },
            {
              label: 'Atendimentos',
              value: stats.totalAttendances,
              icon: ClipboardIcon,
              color: 'text-blue-600',
              bg: 'bg-blue-50',
            },
            {
              label: 'Hoje',
              value: stats.attendancesToday,
              icon: CalendarIcon,
              color: 'text-amber-600',
              bg: 'bg-amber-50',
            },
            {
              label: 'Profissionais',
              value: stats.totalProfessionals,
              icon: UsersIcon,
              color: 'text-purple-600',
              bg: 'bg-purple-50',
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card p-4 sm:p-5"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm text-gray-500">{stat.label}</span>
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color}`} />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
      >
        <Link href="/patients/new" className="card p-4 sm:p-5 hover:border-teal-300 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-teal-50 flex items-center justify-center group-hover:bg-teal-100 transition-colors">
              <UsersIcon className="w-5 h-5 sm:w-6 sm:h-6 text-teal-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Novo Paciente</p>
              <p className="text-xs sm:text-sm text-gray-500">Cadastrar paciente</p>
            </div>
          </div>
        </Link>

        <Link href="/attendances/new" className="card p-4 sm:p-5 hover:border-teal-300 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
              <ClipboardIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Novo Atendimento</p>
              <p className="text-xs sm:text-sm text-gray-500">Registrar procedimento</p>
            </div>
          </div>
        </Link>

        <Link href="/patients" className="card p-4 sm:p-5 hover:border-teal-300 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
              <CalendarIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Histórico</p>
              <p className="text-xs sm:text-sm text-gray-500">Ver atendimentos</p>
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Recent Attendances */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card"
      >
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Atendimentos Recentes</h3>
          <Link
            href="/attendances"
            className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1"
          >
            Ver todos
            <ChevronRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-gray-100">
          {stats?.recentAttendances.slice(0, 5).map((attendance, index) => (
            <Link
              key={attendance.id}
              href={`/attendances/${attendance.id}`}
              className="block p-4 sm:p-5 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-semibold text-gray-600">
                    {attendance.patientName.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900 truncate">{attendance.patientName}</p>
                      <p className="text-sm text-gray-600 truncate">{attendance.procedure}</p>
                    </div>
                    {attendance.images.length > 0 && (
                      <span className="badge badge-teal flex-shrink-0">
                        <PhotoIcon className="w-3 h-3 mr-1" />
                        {attendance.images.length}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <ClockIcon className="w-3.5 h-3.5" />
                      {format(new Date(attendance.date), "dd/MM/yyyy 'às' HH:mm")}
                    </span>
                    <span className="hidden sm:inline">•</span>
                    <span className="hidden sm:inline">{attendance.professionalName}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
