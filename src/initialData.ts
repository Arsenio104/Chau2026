import { Student, Teacher, Course, LocalRoom, ClassGroup, Lesson, Contract } from './types';

export const initialStudents: Student[] = [
  {
    id: 'st-1',
    name: 'Ana Carolina Silva',
    email: 'ana.carol@gmail.com',
    phone: '(21) 98765-4321',
    registrationNumber: 'ALU2025001',
    status: 'Ativo',
    registrationDate: '2025-01-15'
  },
  {
    id: 'st-2',
    name: 'Bruno Medeiros Souza',
    email: 'bruno.medeiros@gmail.com',
    phone: '(21) 99342-1256',
    registrationNumber: 'ALU2025002',
    status: 'Ativo',
    registrationDate: '2025-02-10'
  },
  {
    id: 'st-3',
    name: 'Carlos Henrique Lima',
    email: 'carlos.lima@hotmail.com',
    phone: '(21) 97412-8822',
    registrationNumber: 'ALU2025003',
    status: 'Ativo',
    registrationDate: '2025-03-01'
  },
  {
    id: 'st-4',
    name: 'Daniela Prata Santos',
    email: 'daniela.prata@yahoo.com.br',
    phone: '(21) 96155-7744',
    registrationNumber: 'ALU2025004',
    status: 'Inativo',
    registrationDate: '2025-01-20'
  },
  {
    id: 'st-5',
    name: 'Eduardo Martins Costa',
    email: 'edu.costa@outlook.com',
    phone: '(21) 98011-3322',
    registrationNumber: 'ALU2025005',
    status: 'Ativo',
    registrationDate: '2025-03-12'
  }
];

export const initialTeachers: Teacher[] = [
  {
    id: 'tc-1',
    name: 'Prof. Carlos Reis Alberto',
    email: 'carlos.reis@eduque.com.br',
    phone: '(21) 99888-1111',
    status: 'Ativo',
    specialty: 'Desenvolvimento Web'
  },
  {
    id: 'tc-2',
    name: 'Profª. Maria Julia Barbosa',
    email: 'maria.barbosa@eduque.com.br',
    phone: '(21) 99777-2222',
    status: 'Ativo',
    specialty: 'Algoritmos e Estrutura de Dados'
  },
  {
    id: 'tc-3',
    name: 'Prof. Roberto Fernandes',
    email: 'roberto.fernandes@eduque.com.br',
    phone: '(21) 99666-3333',
    status: 'Ativo',
    specialty: 'Banco de Dados SQL'
  }
];

export const initialCourses: Course[] = [
  {
    id: 'crs-1',
    name: 'Sistemas de Informação Integral',
    description: 'Curso superior focado em engenharia de sistemas, infraestrutura, desenvolvimento de software e governança.',
    durationHours: 3200,
    price: 850.00,
    category: 'Graduação'
  },
  {
    id: 'crs-2',
    name: 'Desenvolvimento Web Moderno',
    description: 'HTML5, CSS3, ES6 JavaScript, React, Node.js e banco de dados relacional e não relacional.',
    durationHours: 120,
    price: 350.00,
    category: 'Extensão'
  },
  {
    id: 'crs-3',
    name: 'Administração de Banco de Dados',
    description: 'Desenho de esquemas relacionais, modelagem, otimização de consultas e rotinas de backup com MySQL.',
    durationHours: 80,
    price: 280.00,
    category: 'Capacitação'
  }
];

export const initialLocais: LocalRoom[] = [
  {
    id: 'loc-1',
    name: 'Laboratório de Informática 01',
    capacity: 25,
    resources: ['Ar Condicionado', 'Computadores', 'Projetor HD', 'Lousa Digital']
  },
  {
    id: 'loc-2',
    name: 'Laboratório de Informática 02',
    capacity: 20,
    resources: ['Ar Condicionado', 'Computadores', 'Lousa Digital']
  },
  {
    id: 'loc-3',
    name: 'Sala de Teoria 302',
    capacity: 40,
    resources: ['Ar Condicionado', 'Projetor', 'Quadro de Vidro']
  }
];

export const initialClassGroups: ClassGroup[] = [
  {
    id: 'turma-1',
    name: 'Turma 4BM43K6DC8',
    courseId: 'crs-1',
    teacherId: 'tc-1',
    period: 'Noite',
    capacity: 30,
    startDate: '2025-02-15',
    endDate: '2025-07-15',
    daysOfWeek: ['seg', 'qua', 'sex'],
    status: 'Ativo'
  },
  {
    id: 'turma-2',
    name: 'Turma 6033473LA4',
    courseId: 'crs-2',
    teacherId: 'tc-2',
    period: 'Tarde',
    capacity: 25,
    startDate: '2025-03-01',
    endDate: '2025-06-30',
    daysOfWeek: ['ter', 'qui'],
    status: 'Ativo'
  },
  {
    id: 'turma-3',
    name: 'Turma 5KB01A6B5M',
    courseId: 'crs-3',
    teacherId: 'tc-3',
    period: 'Manhã',
    capacity: 20,
    startDate: '2025-03-10',
    endDate: '2025-05-20',
    daysOfWeek: ['seg', 'qua'],
    status: 'Ativo'
  }
];

export const initialLessons: Lesson[] = [
  // Class 1 schedule - Monday, Wednesday, Friday
  {
    id: 'les-1',
    classGroupId: 'turma-1',
    datetime: '2026-05-25T19:00', // Matches Monday
    topic: 'Implementação de Padrões MVC e Controllers',
    localId: 'loc-1'
  },
  {
    id: 'les-2',
    classGroupId: 'turma-1',
    datetime: '2026-05-27T19:00',
    topic: 'Atividade Prática: Camada Model e Integrações SQL',
    localId: 'loc-1'
  },
  {
    id: 'les-3',
    classGroupId: 'turma-2',
    datetime: '2026-05-26T14:30', // Tuesday
    topic: 'Primeiros passos com React Hooks e State Management',
    localId: 'loc-2'
  },
  {
    id: 'les-4',
    classGroupId: 'turma-3',
    datetime: '2026-05-25T09:00', // Monday morning
    topic: 'Normalização de Dados e Modelagem Conceitual',
    localId: 'loc-3'
  }
];

export const initialContracts: Contract[] = [
  {
    id: 'con-1',
    studentId: 'st-1',
    planName: 'Mensalidade SI - Semestre 1',
    value: 850.00,
    status: 'Pago',
    dateSigned: '2025-01-15',
    pagSeguroCode: 'PS9923-BA1E-47C2-AF02'
  },
  {
    id: 'con-2',
    studentId: 'st-2',
    planName: 'Curso de Especialização Web Moderno',
    value: 350.00,
    status: 'Pendente',
    dateSigned: '2025-02-12'
  },
  {
    id: 'con-3',
    studentId: 'st-3',
    planName: 'Mensalidade SI - Semestre 1',
    value: 850.00,
    status: 'Atrasado',
    dateSigned: '2025-03-02'
  },
  {
    id: 'con-4',
    studentId: 'st-5',
    planName: 'Curso Capacitação Banco de Dados SQL',
    value: 280.00,
    status: 'Pago',
    dateSigned: '2025-03-12',
    pagSeguroCode: 'PS8834-CA5D-91B2-C1D2'
  }
];

// Helper to load or initialize from localStorage
export function getLocalStorageData<T>(key: string, defaultValue: T): T {
  try {
    const saved = localStorage.getItem(`eduque_${key}`);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error reading localStorage', e);
  }
  return defaultValue;
}

export function saveLocalStorageData<T>(key: string, data: T): void {
  try {
    localStorage.setItem(`eduque_${key}`, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving to localStorage', e);
  }
}
