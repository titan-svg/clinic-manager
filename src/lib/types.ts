export type UserRole = 'admin' | 'professional';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  specialty?: string;
  phone?: string;
  active: boolean;
  createdAt: string;
}

export interface Patient {
  id: string;
  name: string;
  birthDate: string;
  phone: string;
  email?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceImage {
  id: string;
  url: string;
  type: 'before' | 'during' | 'after';
  description?: string;
  uploadedAt: string;
}

export interface Attendance {
  id: string;
  patientId: string;
  patientName: string;
  professionalId: string;
  professionalName: string;
  date: string;
  procedure: string;
  clinicalNotes?: string;
  images: AttendanceImage[];
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface DashboardStats {
  totalPatients: number;
  totalAttendances: number;
  attendancesToday: number;
  totalProfessionals: number;
  recentAttendances: Attendance[];
}
