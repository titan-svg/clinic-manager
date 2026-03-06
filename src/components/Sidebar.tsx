'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import {
  HomeIcon,
  UsersIcon,
  CalendarIcon,
  ClipboardIcon,
  SettingsIcon,
  XMarkIcon,
  LogoutIcon,
  HeartIcon,
  ShieldIcon,
} from './Icons';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { name: 'Pacientes', href: '/patients', icon: UsersIcon },
    { name: 'Atendimentos', href: '/attendances', icon: ClipboardIcon },
    ...(user?.role === 'admin' ? [
      { name: 'Profissionais', href: '/professionals', icon: ShieldIcon },
    ] : []),
  ];

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
        className="fixed top-0 left-0 z-50 h-full w-64 sm:w-72 bg-teal-900 shadow-2xl lg:translate-x-0 lg:static lg:z-auto"
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-teal-800">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-teal-500 flex items-center justify-center">
                <HeartIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold text-white">ClinicPro</h1>
                <p className="text-xs text-teal-300">Gestão Clínica</p>
              </div>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg text-teal-300 hover:text-white hover:bg-teal-800 transition-colors"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>

          {/* User Info */}
          <div className="p-3 sm:p-4 border-b border-teal-800">
            <div className="flex items-center gap-3 p-2 sm:p-3 rounded-xl bg-teal-800/50">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center">
                  <span className="text-white font-semibold">{user?.name?.charAt(0)}</span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                <p className="text-xs text-teal-300 truncate">
                  {user?.role === 'admin' ? 'Administrador' : user?.specialty}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 sm:px-4 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className={`relative flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-teal-900 bg-teal-100'
                      : 'text-teal-200 hover:text-white hover:bg-teal-800/50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSidebarClinic"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 sm:h-8 bg-teal-500 rounded-r-full"
                    />
                  )}
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-3 sm:p-4 border-t border-teal-800">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium text-teal-200 hover:text-white hover:bg-teal-800/50 transition-colors"
            >
              <LogoutIcon className="w-5 h-5" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
