import { User, Patient, Attendance, DashboardStats } from './types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Dr. Ana Paula Silva',
    email: 'ana.silva@clinica.com',
    role: 'admin',
    specialty: 'Dermatologia',
    phone: '(11) 99999-0001',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
    active: true,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'user-2',
    name: 'Dra. Mariana Costa',
    email: 'mariana.costa@clinica.com',
    role: 'professional',
    specialty: 'Estética Facial',
    phone: '(11) 99999-0002',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop&crop=face',
    active: true,
    createdAt: '2024-02-10T10:00:00Z',
  },
  {
    id: 'user-3',
    name: 'Dr. Carlos Eduardo',
    email: 'carlos.eduardo@clinica.com',
    role: 'professional',
    specialty: 'Harmonização',
    phone: '(11) 99999-0003',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
    active: true,
    createdAt: '2024-03-05T10:00:00Z',
  },
  {
    id: 'user-4',
    name: 'Dra. Fernanda Lima',
    email: 'fernanda.lima@clinica.com',
    role: 'professional',
    specialty: 'Dermatologia',
    phone: '(11) 99999-0004',
    avatar: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=150&h=150&fit=crop&crop=face',
    active: false,
    createdAt: '2024-01-20T10:00:00Z',
  },
];

export const mockPatients: Patient[] = [
  {
    id: 'patient-1',
    name: 'Maria Fernanda Oliveira',
    birthDate: '1985-03-15',
    phone: '(11) 98765-4321',
    email: 'maria.oliveira@email.com',
    notes: 'Paciente com histórico de sensibilidade a procedimentos invasivos. Preferência por horários matutinos.',
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-06-15T14:30:00Z',
  },
  {
    id: 'patient-2',
    name: 'João Pedro Santos',
    birthDate: '1990-07-22',
    phone: '(11) 98765-4322',
    email: 'joao.santos@email.com',
    notes: 'Primeira consulta em janeiro/2024. Tratamento de manchas solares.',
    createdAt: '2024-01-25T10:00:00Z',
    updatedAt: '2024-05-20T11:00:00Z',
  },
  {
    id: 'patient-3',
    name: 'Carolina Mendes',
    birthDate: '1978-11-08',
    phone: '(11) 98765-4323',
    email: 'carolina.mendes@email.com',
    notes: 'Paciente em acompanhamento para rejuvenescimento facial. Sessões mensais.',
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-06-10T16:45:00Z',
  },
  {
    id: 'patient-4',
    name: 'Roberto Almeida',
    birthDate: '1982-05-30',
    phone: '(11) 98765-4324',
    notes: 'Tratamento de cicatrizes de acne. Boa evolução nas últimas sessões.',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-06-01T09:15:00Z',
  },
  {
    id: 'patient-5',
    name: 'Luciana Rodrigues',
    birthDate: '1995-09-12',
    phone: '(11) 98765-4325',
    email: 'luciana.rodrigues@email.com',
    createdAt: '2024-04-15T10:00:00Z',
    updatedAt: '2024-06-18T10:30:00Z',
  },
  {
    id: 'patient-6',
    name: 'Pedro Henrique Costa',
    birthDate: '1988-02-28',
    phone: '(11) 98765-4326',
    notes: 'Paciente com alergia a látex. Usar luvas de nitrilo.',
    createdAt: '2024-05-01T10:00:00Z',
    updatedAt: '2024-06-12T14:00:00Z',
  },
];

export const mockAttendances: Attendance[] = [
  {
    id: 'att-1',
    patientId: 'patient-1',
    patientName: 'Maria Fernanda Oliveira',
    professionalId: 'user-2',
    professionalName: 'Dra. Mariana Costa',
    date: '2024-06-18T09:00:00Z',
    procedure: 'Limpeza de Pele Profunda',
    clinicalNotes: 'Paciente apresentou boa resposta ao tratamento. Pele com textura melhorada. Recomendado retorno em 30 dias para manutenção.',
    images: [
      {
        id: 'img-1',
        url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=300&fit=crop',
        type: 'before',
        description: 'Antes do procedimento',
        uploadedAt: '2024-06-18T09:00:00Z',
      },
      {
        id: 'img-2',
        url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop',
        type: 'after',
        description: 'Após finalização',
        uploadedAt: '2024-06-18T10:30:00Z',
      },
    ],
    createdAt: '2024-06-18T10:45:00Z',
    updatedAt: '2024-06-18T10:45:00Z',
  },
  {
    id: 'att-2',
    patientId: 'patient-3',
    patientName: 'Carolina Mendes',
    professionalId: 'user-1',
    professionalName: 'Dr. Ana Paula Silva',
    date: '2024-06-17T14:00:00Z',
    procedure: 'Aplicação de Toxina Botulínica',
    clinicalNotes: 'Aplicação de 30 unidades na região frontal e periorbital. Paciente tolerou bem o procedimento. Orientações de cuidados pós entregues.',
    images: [
      {
        id: 'img-3',
        url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&h=300&fit=crop',
        type: 'before',
        description: 'Marcação dos pontos',
        uploadedAt: '2024-06-17T14:00:00Z',
      },
      {
        id: 'img-4',
        url: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=400&h=300&fit=crop',
        type: 'during',
        description: 'Durante aplicação',
        uploadedAt: '2024-06-17T14:30:00Z',
      },
      {
        id: 'img-5',
        url: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=300&fit=crop',
        type: 'after',
        description: 'Resultado imediato',
        uploadedAt: '2024-06-17T15:00:00Z',
      },
    ],
    createdAt: '2024-06-17T15:15:00Z',
    updatedAt: '2024-06-17T15:15:00Z',
  },
  {
    id: 'att-3',
    patientId: 'patient-2',
    patientName: 'João Pedro Santos',
    professionalId: 'user-3',
    professionalName: 'Dr. Carlos Eduardo',
    date: '2024-06-16T10:00:00Z',
    procedure: 'Peeling Químico',
    clinicalNotes: 'Peeling de ácido glicólico 35%. Leve eritema esperado. Retorno agendado para avaliação em 7 dias.',
    images: [
      {
        id: 'img-6',
        url: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=300&fit=crop',
        type: 'before',
        description: 'Pele antes do peeling',
        uploadedAt: '2024-06-16T10:00:00Z',
      },
      {
        id: 'img-7',
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
        type: 'after',
        description: 'Imediatamente após',
        uploadedAt: '2024-06-16T10:45:00Z',
      },
    ],
    createdAt: '2024-06-16T11:00:00Z',
    updatedAt: '2024-06-16T11:00:00Z',
  },
  {
    id: 'att-4',
    patientId: 'patient-4',
    patientName: 'Roberto Almeida',
    professionalId: 'user-2',
    professionalName: 'Dra. Mariana Costa',
    date: '2024-06-15T11:00:00Z',
    procedure: 'Microagulhamento',
    clinicalNotes: 'Terceira sessão de microagulhamento para cicatrizes de acne. Profundidade 1.5mm. Evolução satisfatória comparada às sessões anteriores.',
    images: [
      {
        id: 'img-8',
        url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=300&fit=crop',
        type: 'before',
        description: 'Avaliação inicial',
        uploadedAt: '2024-06-15T11:00:00Z',
      },
    ],
    createdAt: '2024-06-15T12:00:00Z',
    updatedAt: '2024-06-15T12:00:00Z',
  },
  {
    id: 'att-5',
    patientId: 'patient-5',
    patientName: 'Luciana Rodrigues',
    professionalId: 'user-1',
    professionalName: 'Dr. Ana Paula Silva',
    date: '2024-06-18T15:00:00Z',
    procedure: 'Preenchimento Labial',
    clinicalNotes: 'Aplicação de 1ml de ácido hialurônico em lábios. Paciente satisfeita com resultado. Recomendado gelo nas próximas 24h.',
    images: [
      {
        id: 'img-9',
        url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop',
        type: 'before',
        description: 'Antes do preenchimento',
        uploadedAt: '2024-06-18T15:00:00Z',
      },
      {
        id: 'img-10',
        url: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=300&fit=crop',
        type: 'after',
        description: 'Resultado final',
        uploadedAt: '2024-06-18T16:00:00Z',
      },
    ],
    createdAt: '2024-06-18T16:15:00Z',
    updatedAt: '2024-06-18T16:15:00Z',
  },
  {
    id: 'att-6',
    patientId: 'patient-6',
    patientName: 'Pedro Henrique Costa',
    professionalId: 'user-3',
    professionalName: 'Dr. Carlos Eduardo',
    date: '2024-06-12T09:30:00Z',
    procedure: 'Avaliação Inicial',
    clinicalNotes: 'Primeira consulta para avaliação de tratamento de rosácea. Indicado protocolo de 4 sessões de luz pulsada. Agendamento realizado.',
    images: [],
    createdAt: '2024-06-12T10:30:00Z',
    updatedAt: '2024-06-12T10:30:00Z',
  },
];

// In-memory store
let users = [...mockUsers];
let patients = [...mockPatients];
let attendances = [...mockAttendances];
let currentUser: User | null = null;

export const getUsers = () => users;
export const getPatients = () => patients;
export const getAttendances = () => attendances;
export const getCurrentUser = () => currentUser;

export const setCurrentUser = (user: User | null) => {
  currentUser = user;
};

export const addPatient = (patient: Patient) => {
  patients = [...patients, patient];
};

export const updatePatient = (id: string, data: Partial<Patient>) => {
  patients = patients.map(p => p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p);
};

export const addAttendance = (attendance: Attendance) => {
  attendances = [attendance, ...attendances];
};

export const updateAttendance = (id: string, data: Partial<Attendance>) => {
  attendances = attendances.map(a => a.id === id ? { ...a, ...data, updatedAt: new Date().toISOString() } : a);
};

export const addUser = (user: User) => {
  users = [...users, user];
};

export const updateUser = (id: string, data: Partial<User>) => {
  users = users.map(u => u.id === id ? { ...u, ...data } : u);
};

export const getDashboardStats = (): DashboardStats => {
  const today = new Date().toISOString().split('T')[0];
  const todayAttendances = attendances.filter(a => a.date.startsWith(today));

  return {
    totalPatients: patients.length,
    totalAttendances: attendances.length,
    attendancesToday: todayAttendances.length,
    totalProfessionals: users.filter(u => u.role === 'professional' && u.active).length,
    recentAttendances: attendances.slice(0, 5),
  };
};

export const getPatientAttendances = (patientId: string) => {
  return attendances.filter(a => a.patientId === patientId);
};

export const getProfessionalAttendances = (professionalId: string) => {
  return attendances.filter(a => a.professionalId === professionalId);
};
