export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  registrationNumber: string;
  status: 'Ativo' | 'Inativo';
  registrationDate: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'Ativo' | 'Inativo';
  specialty: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  durationHours: number;
  price: number;
  category: string;
}

export interface LocalRoom {
  id: string;
  name: string;
  capacity: number;
  resources: string[];
}

export interface ClassGroup {
  id: string;
  name: string;
  courseId: string;
  teacherId: string;
  period: 'Manhã' | 'Tarde' | 'Noite';
  capacity: number;
  startDate: string;
  endDate: string;
  daysOfWeek: string[]; // ['seg', 'qua', 'sex']
  status: 'Ativo' | 'Concluído' | 'Cancelado';
}

export interface Lesson {
  id: string;
  classGroupId: string;
  datetime: string;
  topic: string;
  localId: string;
}

export interface Contract {
  id: string;
  studentId: string;
  planName: string;
  value: number;
  status: 'Pago' | 'Pendente' | 'Atrasado';
  dateSigned: string;
  pagSeguroCode?: string;
}

export interface User {
  username: string;
  name: string;
  role: 'Administrador' | 'Apoio' | 'Professor';
  lastLogin: string;
}
