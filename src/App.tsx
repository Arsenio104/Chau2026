import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, Users, Calendar, Award, BookOpen, 
  Landmark, Briefcase, BarChart2, ShieldAlert, LogOut,
  Menu, X, Shield, Bell, HelpCircle, Mail, Globe, Sparkles
} from 'lucide-react';

import { Student, Teacher, Course, LocalRoom, ClassGroup, Lesson, Contract, User } from './types';
import { 
  initialStudents, initialTeachers, initialCourses, 
  initialLocais, initialClassGroups, initialLessons, initialContracts,
  getLocalStorageData, saveLocalStorageData 
} from './initialData';

// Component imports
import Login from './components/Login';
import DashboardTab from './components/DashboardTab';
import AlunosTab from './components/AlunosTab';
import ProfessoresTab from './components/ProfessoresTab';
import TurmasTab from './components/TurmasTab';
import CursosTab from './components/CursosTab';
import AulasTab from './components/AulasTab';
import LocaisTab from './components/LocaisTab';
import ContratosTab from './components/ContratosTab';
import RelatoriosTab from './components/RelatoriosTab';
import AdministracaoTab from './components/AdministracaoTab';

export default function App() {
  // Session states
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    return getLocalStorageData<User | null>('session_user', null);
  });

  // Persistent Database States
  const [students, setStudents] = useState<Student[]>(() => {
    return getLocalStorageData<Student[]>('students', initialStudents);
  });
  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    return getLocalStorageData<Teacher[]>('teachers', initialTeachers);
  });
  const [courses, setCourses] = useState<Course[]>(() => {
    return getLocalStorageData<Course[]>('courses', initialCourses);
  });
  const [classGroups, setClassGroups] = useState<ClassGroup[]>(() => {
    return getLocalStorageData<ClassGroup[]>('class_groups', initialClassGroups);
  });
  const [locais, setLocais] = useState<LocalRoom[]>(() => {
    return getLocalStorageData<LocalRoom[]>('locais', initialLocais);
  });
  const [lessons, setLessons] = useState<Lesson[]>(() => {
    return getLocalStorageData<Lesson[]>('lessons', initialLessons);
  });
  const [contracts, setContracts] = useState<Contract[]>(() => {
    return getLocalStorageData<Contract[]>('contracts', initialContracts);
  });

  const [systemNotification, setSystemNotification] = useState<string>(() => {
    return getLocalStorageData<string>(
      'system_notification', 
      'Qualquer dúvida sobre as turmas, relatórios acadêmicos ou ordens de pagamento do PagSeguro, por favor consulte o manual do usuário.'
    );
  });

  // UI Control States
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Synchronize state changes to localStorage
  useEffect(() => {
    saveLocalStorageData('students', students);
  }, [students]);

  useEffect(() => {
    saveLocalStorageData('teachers', teachers);
  }, [teachers]);

  useEffect(() => {
    saveLocalStorageData('courses', courses);
  }, [courses]);

  useEffect(() => {
    saveLocalStorageData('class_groups', classGroups);
  }, [classGroups]);

  useEffect(() => {
    saveLocalStorageData('locais', locais);
  }, [locais]);

  useEffect(() => {
    saveLocalStorageData('lessons', lessons);
  }, [lessons]);

  useEffect(() => {
    saveLocalStorageData('contracts', contracts);
  }, [contracts]);

  const handleUpdateNotification = (message: string) => {
    setSystemNotification(message);
    saveLocalStorageData('system_notification', message);
  };

  const handleResetDatabase = () => {
    localStorage.clear();
    setStudents(initialStudents);
    setTeachers(initialTeachers);
    setCourses(initialCourses);
    setClassGroups(initialClassGroups);
    setLocais(initialLocais);
    setLessons(initialLessons);
    setContracts(initialContracts);
    handleUpdateNotification('Qualquer dúvida sobre as turmas, relatórios acadêmicos ou ordens de pagamento do PagSeguro, por favor consulte o manual do usuário.');
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    saveLocalStorageData('session_user', user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('eduque_session_user');
  };

  // Student CRUD helpers
  const handleAddStudent = (newData: Omit<Student, 'id' | 'registrationNumber' | 'registrationDate'>) => {
    const newId = 'st-' + (students.length + 1);
    const regNum = 'ALU' + (2025000 + students.length + 1);
    const dateStr = new Date().toISOString().split('T')[0];
    const newStudent: Student = {
      ...newData,
      id: newId,
      registrationNumber: regNum,
      registrationDate: dateStr
    };
    setStudents([...students, newStudent]);
  };

  const handleUpdateStudent = (updated: Student) => {
    setStudents(students.map(s => s.id === updated.id ? updated : s));
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Deseja realmente arquivar este aluno do sistema?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  // Teachers CRUD helpers
  const handleAddTeacher = (newData: Omit<Teacher, 'id'>) => {
    const newId = 'tc-' + (teachers.length + 1);
    const newTeacher: Teacher = {
      ...newData,
      id: newId
    };
    setTeachers([...teachers, newTeacher]);
  };

  const handleUpdateTeacher = (updated: Teacher) => {
    setTeachers(teachers.map(t => t.id === updated.id ? updated : t));
  };

  const handleDeleteTeacher = (id: string) => {
    if (confirm('Deseja remover este professor do quadro docente?')) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  // Class Groups CRUD helpers
  const handleAddClassGroup = (newData: Omit<ClassGroup, 'id'>) => {
    const newId = 'turma-' + (classGroups.length + 1);
    const newGroup: ClassGroup = {
      ...newData,
      id: newId
    };
    setClassGroups([...classGroups, newGroup]);
  };

  const handleUpdateClassGroup = (updated: ClassGroup) => {
    setClassGroups(classGroups.map(g => g.id === updated.id ? updated : g));
  };

  const handleDeleteClassGroup = (id: string) => {
    if (confirm('Deseja cancelar esta turma e remover suas alocações?')) {
      setClassGroups(classGroups.map(g => g.id === id ? { ...g, status: 'Cancelado' } : g));
    }
  };

  // Courses CRUD helpers
  const handleAddCourse = (newData: Omit<Course, 'id'>) => {
    const newId = 'crs-' + (courses.length + 1);
    const newCourse: Course = {
      ...newData,
      id: newId
    };
    setCourses([...courses, newCourse]);
  };

  const handleUpdateCourse = (updated: Course) => {
    setCourses(courses.map(c => c.id === updated.id ? updated : c));
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm('Deseja apagar este curso do catálogo letivo?')) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  // Lessons CRUD helpers
  const handleAddLesson = (newData: Omit<Lesson, 'id'>) => {
    const newId = 'les-' + (lessons.length + 1);
    const newLesson: Lesson = {
      ...newData,
      id: newId
    };
    setLessons([...lessons, newLesson]);
  };

  const handleUpdateLesson = (updated: Lesson) => {
    setLessons(lessons.map(l => l.id === updated.id ? updated : l));
  };

  const handleDeleteLesson = (id: string) => {
    if (confirm('Deseja excluir esta aula do diário?')) {
      setLessons(lessons.filter(l => l.id !== id));
    }
  };

  // Rooms CRUD
  const handleAddLocal = (newData: Omit<LocalRoom, 'id'>) => {
    const newId = 'loc-' + (locais.length + 1);
    const newRoom: LocalRoom = {
      ...newData,
      id: newId
    };
    setLocais([...locais, newRoom]);
  };

  const handleUpdateLocal = (updated: LocalRoom) => {
    setLocais(locais.map(l => l.id === updated.id ? updated : l));
  };

  const handleDeleteLocal = (id: string) => {
    if (confirm('Deseja apagar este ambiente físico?')) {
      setLocais(locais.filter(l => l.id !== id));
    }
  };

  // Contracts CRUD
  const handleAddContract = (newData: Omit<Contract, 'id' | 'dateSigned'>) => {
    const newId = 'con-' + (contracts.length + 1);
    const dateStr = new Date().toISOString().split('T')[0];
    const newContract: Contract = {
      ...newData,
      id: newId,
      dateSigned: dateStr
    };
    setContracts([...contracts, newContract]);
  };

  const handleUpdateContract = (updated: Contract) => {
    setContracts(contracts.map(c => c.id === updated.id ? updated : c));
  };

  const handleDeleteContract = (id: string) => {
    if (confirm('Deseja arquivar este faturamento?')) {
      setContracts(contracts.filter(c => c.id !== id));
    }
  };

  // Render Login state first if no active session is found
  if (!currentUser) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  // Active user controls depending on user role permissions
  // e.g. Administrators can view Administration, professors only Painel and Aulas
  const tabs = [
    { id: 'dashboard', label: 'Painel', icon: Calendar, component: (
      <DashboardTab 
        students={students} 
        teachers={teachers} 
        classGroups={classGroups} 
        contracts={contracts} 
        currentUser={currentUser}
        onLogout={handleLogout}
        systemNotification={systemNotification}
        onNavigateToTab={(id) => setActiveTab(id)}
      />
    ), roleRequired: ['Administrador', 'Apoio', 'Professor'] },
    { id: 'students', label: 'Alunos', icon: Users, component: (
      <AlunosTab 
        students={students}
        onAddStudent={handleAddStudent}
        onUpdateStudent={handleUpdateStudent}
        onDeleteStudent={handleDeleteStudent}
      />
    ), roleRequired: ['Administrador', 'Apoio'] },
    { id: 'teachers', label: 'Professores', icon: GraduationCap, component: (
      <ProfessoresTab 
        teachers={teachers}
        onAddTeacher={handleAddTeacher}
        onUpdateTeacher={handleUpdateTeacher}
        onDeleteTeacher={handleDeleteTeacher}
      />
    ), roleRequired: ['Administrador', 'Apoio'] },
    { id: 'turmas', label: 'Turmas', icon: Award, component: (
      <TurmasTab 
        classGroups={classGroups}
        courses={courses}
        teachers={teachers}
        onAddClassGroup={handleAddClassGroup}
        onUpdateClassGroup={handleUpdateClassGroup}
        onDeleteClassGroup={handleDeleteClassGroup}
      />
    ), roleRequired: ['Administrador', 'Apoio', 'Professor'] },
    { id: 'courses', label: 'Cursos', icon: BookOpen, component: (
      <CursosTab 
        courses={courses}
        onAddCourse={handleAddCourse}
        onUpdateCourse={handleUpdateCourse}
        onDeleteCourse={handleDeleteCourse}
      />
    ), roleRequired: ['Administrador', 'Apoio'] },
    { id: 'lessons', label: 'Aulas', icon: Calendar, component: (
      <AulasTab 
        lessons={lessons}
        classGroups={classGroups}
        locais={locais}
        onAddLesson={handleAddLesson}
        onUpdateLesson={handleUpdateLesson}
        onDeleteLesson={handleDeleteLesson}
      />
    ), roleRequired: ['Administrador', 'Apoio', 'Professor'] },
    { id: 'locais', label: 'Locais', icon: Landmark, component: (
      <LocaisTab 
        locais={locais}
        onAddLocal={handleAddLocal}
        onUpdateLocal={handleUpdateLocal}
        onDeleteLocal={handleDeleteLocal}
      />
    ), roleRequired: ['Administrador', 'Apoio'] },
    { id: 'contracts', label: 'Contratos', icon: Briefcase, component: (
      <ContratosTab 
        contracts={contracts}
        students={students}
        onAddContract={handleAddContract}
        onUpdateContract={handleUpdateContract}
        onDeleteContract={handleDeleteContract}
      />
    ), roleRequired: ['Administrador'] },
    { id: 'reports', label: 'Relatórios', icon: BarChart2, component: (
      <RelatoriosTab 
        students={students}
        courses={courses}
        contracts={contracts}
        classGroups={classGroups}
      />
    ), roleRequired: ['Administrador'] },
    { id: 'settings', label: 'Administração', icon: Shield, component: (
      <AdministracaoTab 
        systemNotification={systemNotification}
        onUpdateSystemNotification={handleUpdateNotification}
        onResetDatabase={handleResetDatabase}
      />
    ), roleRequired: ['Administrador'] }
  ];

  // Filter tabs that the current active logged-in role has clearance to view
  const authorizedTabs = tabs.filter(tab => tab.roleRequired.includes(currentUser.role));

  const activeTabComponent = tabs.find(t => t.id === activeTab)?.component || <div>Acesso restrito ou página não encontrada.</div>;

  return (
    <div id="full-portal-layout" className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-800">
      
      {/* Top Main Navigation Header Bar (Teal style from TCC Nostalgia screenshot) */}
      <header className="bg-cyan-600 text-white shadow-md relative z-30 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Left Brand and Title */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/20 select-none">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-display font-bold leading-tight">Eduque</h1>
                <p className="text-[10px] text-cyan-150 leading-none">Sistema de Gestão Educacional</p>
              </div>
            </div>

            {/* Middle Desktop Tabs Navigation */}
            <nav className="hidden lg:flex space-x-1">
              {authorizedTabs.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                      isSelected 
                        ? 'bg-white text-cyan-800 shadow-sm' 
                        : 'text-white/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3 w-3.5 shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Quick Status Badges */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex flex-col text-right">
                <span className="text-xs font-bold leading-none">{currentUser.name}</span>
                <span className="text-[9px] text-cyan-200 mt-1 uppercase font-mono tracking-wider">{currentUser.role}</span>
              </div>
              <div className="h-8 w-8 bg-cyan-700 hover:bg-cyan-800 select-none cursor-pointer rounded-full flex items-center justify-center text-xs font-bold font-mono border border-cyan-500">
                {currentUser.name.replace('Prof.', '').replace('Principal', '').trim().charAt(0)}
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg text-white hover:bg-white/15 transition pr-2"
                title="Sair do Sistema"
              >
                <LogOut className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Responsive Mobile Burger Button */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={handleLogout}
                className="p-1 px-2 text-cyan-100 hover:text-white"
                title="Sair do Portal"
              >
                <LogOut className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 rounded-lg text-white hover:bg-cyan-800 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Responsive Mobile Collapse Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-cyan-700 border-t border-cyan-800 overflow-hidden font-sans"
            >
              <div className="p-3 space-y-1">
                {authorizedTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                        isSelected 
                          ? 'bg-white text-cyan-800 font-bold' 
                          : 'text-white/80 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </header>

      {/* Main viewport Container workspace */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 relative z-10 select-none">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 4 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -4 }}
          transition={{ duration: 0.15 }}
          className="min-h-[70vh]"
        >
          {activeTabComponent}
        </motion.div>
      </main>

      {/* Footer Branding matching "Todos os direitos reservados a Eduque - Sistema de Gestão Educacional © 2015" */}
      <footer className="bg-slate-900 text-slate-400 py-6 px-4 mt-12 border-t border-slate-800 select-none font-sans text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          
          <div className="space-y-1">
            <p className="font-semibold text-slate-200 flex items-center gap-2 justify-center sm:justify-start">
              <GraduationCap className="h-4.5 w-4.5 text-cyan-500" />
              <span>Eduque - Sistema de Gestão Educacional</span>
            </p>
            <p className="text-[11px] text-slate-500">Desenvolvido como Trabalho de Conclusão de Curso (TCC) • Universidade Estácio de Sá</p>
          </div>

          <div className="space-y-1 text-center sm:text-right">
            <p className="font-mono text-[10px]">Servidor Ativo em Cloud Sandbox do Usuário</p>
            <p className="text-[11px] text-slate-500">Todos os direitos reservados à Eduque © 2015 - 2026</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
