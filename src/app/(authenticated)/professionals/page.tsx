'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { User } from '@/lib/types';
import {
  SearchIcon,
  PlusIcon,
  PhoneIcon,
  EnvelopeIcon,
  CheckIcon,
  XMarkIcon,
  UsersIcon,
} from '@/components/Icons';

export default function ProfessionalsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [professionals, setProfessionals] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    // Only admins can access this page
    if (user && user.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    async function fetchProfessionals() {
      try {
        const response = await fetch('/api/professionals');
        const data = await response.json();
        setProfessionals(data.professionals);
      } catch (error) {
        console.error('Error fetching professionals:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProfessionals();
  }, [user, router]);

  const handleToggleStatus = async (professionalId: string, active: boolean) => {
    try {
      await fetch('/api/professionals', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: professionalId, active: !active }),
      });

      setProfessionals(professionals.map(p =>
        p.id === professionalId ? { ...p, active: !active } : p
      ));
    } catch (error) {
      console.error('Error updating professional:', error);
    }
  };

  const filteredProfessionals = professionals.filter(professional =>
    professional.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    professional.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    professional.specialty?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="animate-shimmer h-11 flex-1 rounded-xl" />
          <div className="animate-shimmer h-11 w-44 rounded-xl" />
        </div>
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card p-4 sm:p-5">
            <div className="flex gap-4">
              <div className="animate-shimmer w-14 h-14 rounded-xl" />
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
            placeholder="Buscar por nome, e-mail ou especialidade..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input pl-10 sm:pl-12"
          />
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary"
        >
          <PlusIcon className="w-5 h-5" />
          <span>Novo Profissional</span>
        </button>
      </div>

      {/* Professionals List */}
      {filteredProfessionals.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {filteredProfessionals.map((professional, index) => (
            <motion.div
              key={professional.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="card p-4 sm:p-5"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                {professional.avatar ? (
                  <img
                    src={professional.avatar}
                    alt={professional.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-lg sm:text-xl font-bold text-teal-700">
                      {professional.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 truncate">{professional.name}</h3>
                      {professional.specialty && (
                        <p className="text-sm text-teal-600">{professional.specialty}</p>
                      )}
                    </div>
                    <span className={`badge ${professional.active ? 'badge-teal' : 'badge-gray'}`}>
                      {professional.active ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <EnvelopeIcon className="w-4 h-4" />
                      {professional.email}
                    </span>
                    {professional.phone && (
                      <span className="flex items-center gap-1">
                        <PhoneIcon className="w-4 h-4" />
                        {professional.phone}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <span className={`badge text-xs ${professional.role === 'admin' ? 'badge-amber' : 'badge-gray'}`}>
                      {professional.role === 'admin' ? 'Administrador' : 'Profissional'}
                    </span>
                    {professional.id !== user?.id && (
                      <button
                        onClick={() => handleToggleStatus(professional.id, professional.active)}
                        className={`text-xs font-medium ${
                          professional.active
                            ? 'text-red-600 hover:text-red-700'
                            : 'text-teal-600 hover:text-teal-700'
                        }`}
                      >
                        {professional.active ? 'Desativar' : 'Ativar'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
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
            Nenhum profissional encontrado
          </h3>
          <p className="text-sm text-gray-500">
            {searchQuery
              ? `Não há profissionais correspondentes a "${searchQuery}"`
              : 'Cadastre o primeiro profissional da equipe'}
          </p>
        </motion.div>
      )}

      {/* Add Professional Modal */}
      {showAddModal && (
        <AddProfessionalModal
          onClose={() => setShowAddModal(false)}
          onAdd={(newProfessional) => {
            setProfessionals([...professionals, newProfessional]);
            setShowAddModal(false);
          }}
        />
      )}
    </div>
  );
}

function AddProfessionalModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (professional: User) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialty: '',
    phone: '',
    role: 'professional' as const,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/professionals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        onAdd(data.professional);
      }
    } catch (error) {
      console.error('Error adding professional:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-black/50 modal-backdrop flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="card p-4 sm:p-6 w-full max-w-md"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Novo Profissional</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <XMarkIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="form-label">Nome Completo *</label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="form-input"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="form-label">E-mail *</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="form-input"
              required
            />
          </div>

          <div>
            <label htmlFor="specialty" className="form-label">Especialidade</label>
            <input
              id="specialty"
              type="text"
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              placeholder="Ex: Dermatologia, Estética..."
              className="form-input"
            />
          </div>

          <div>
            <label htmlFor="phone" className="form-label">Telefone</label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="(11) 99999-9999"
              className="form-input"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancelar
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <CheckIcon className="w-5 h-5" />
                  Cadastrar
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
