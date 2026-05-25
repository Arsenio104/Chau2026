import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Briefcase, GraduationCap, Clock, AlertCircle, ChevronLeft, ChevronRight, LayoutGrid, CheckSquare } from 'lucide-react';
import { Student, Teacher, ClassGroup, Contract, User } from '../types';

interface DashboardTabProps {
  students: Student[];
  teachers: Teacher[];
  classGroups: ClassGroup[];
  contracts: Contract[];
  currentUser: User;
  onLogout: () => void;
  systemNotification: string;
  onNavigateToTab: (tabId: string) => void;
}

export default function DashboardTab({
  students,
  teachers,
  classGroups,
  contracts,
  currentUser,
  onLogout,
  systemNotification,
  onNavigateToTab
}: DashboardTabProps) {
  const [currentMonth, setCurrentMonth] = useState('Outubro 2015'); // Preserve nostalgic or local time as default filter
  const [showNotification, setShowNotification] = useState(true);

  // Statistics
  const activeStudents = students.filter(s => s.status === 'Ativo').length;
  const totalTeachers = teachers.filter(t => t.status === 'Ativo').length;
  const currentRevenue = contracts
    .filter(c => c.status === 'Pago')
    .reduce((sum, c) => sum + c.value, 0);
  const pendingRevenue = contracts
    .filter(c => c.status === 'Pendente')
    .reduce((sum, c) => sum + c.value, 0);

  // Quick Calendar schedule mapping corresponding to the nostalgia
  const calendarEventDays = {
    '1': [
      { id: 'ev-1', code: '4BM43K6DC8', name: 'Sistemas de Informação Integral', bg: 'bg-cyan-500' },
      { id: 'ev-2', code: '6033473LA4', name: 'Desenvolvimento Web Moderno', bg: 'bg-emerald-500' },
      { id: 'ev-3', code: '5KB01A6B5M', name: 'Administração de Banco de Dados', bg: 'bg-indigo-500' }
    ],
    '4': [
      { id: 'ev-4', code: '4BM43K6DC8', name: 'Sistemas de Informação Integral', bg: 'bg-cyan-500' },
      { id: 'ev-5', code: '6033473LA4', name: 'Desenvolvimento Web Moderno', bg: 'bg-emerald-500' }
    ],
    '11': [
      { id: 'ev-6', code: '4BM43K6DC8', name: 'Sistemas de Informação Integral', bg: 'bg-cyan-500' },
      { id: 'ev-7', code: '6033473LA4', name: 'Desenvolvimento Web Moderno', bg: 'bg-emerald-500' }
    ],
    '25': [
      { id: 'ev-8', code: '6033473LA4', name: 'Desenvolvimento Web Moderno', bg: 'bg-emerald-500' }
    ]
  };

  const weekdays = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

  // Generating simplified calendar weeks for illustration (as in screenshot matching October 2015)
  const calendarDates = [
    { label: '27', isPrev: true, dayNum: '27' },
    { label: '28', isPrev: true, dayNum: '28' },
    { label: '29', isPrev: true, dayNum: '29' },
    { label: '30', isPrev: true, dayNum: '30' },
    { label: '1', isPrev: false, dayNum: '1' },
    { label: '2', isPrev: false, dayNum: '2' },
    { label: '3', isPrev: false, dayNum: '3' },
    
    { label: '4', isPrev: false, dayNum: '4' },
    { label: '5', isPrev: false, dayNum: '5' },
    { label: '6', isPrev: false, dayNum: '6' },
    { label: '7', isPrev: false, dayNum: '7' },
    { label: '8', isPrev: false, dayNum: '8' },
    { label: '9', isPrev: false, dayNum: '9' },
    { label: '10', isPrev: false, dayNum: '10' },

    { label: '11', isPrev: false, dayNum: '11' },
    { label: '12', isPrev: false, dayNum: '12' },
    { label: '13', isPrev: false, dayNum: '13' },
    { label: '14', isPrev: false, dayNum: '14' },
    { label: '15', isPrev: false, dayNum: '15' },
    { label: '16', isPrev: false, dayNum: '16' },
    { label: '17', isPrev: false, dayNum: '17' },

    { label: '18', isPrev: false, dayNum: '18' },
    { label: '19', isPrev: false, dayNum: '19' },
    { label: '20', isPrev: false, dayNum: '20' },
    { label: '21', isPrev: false, dayNum: '21' },
    { label: '22', isPrev: false, dayNum: '22' },
    { label: '23', isPrev: false, dayNum: '23' },
    { label: '24', isPrev: false, dayNum: '24' },

    { label: '25', isPrev: false, dayNum: '25' },
    { label: '26', isPrev: false, dayNum: '26' },
    { label: '27', isPrev: false, dayNum: '27' },
    { label: '28', isPrev: false, dayNum: '28' },
    { label: '29', isPrev: false, dayNum: '29' },
    { label: '30', isPrev: false, dayNum: '30' },
    { label: '31', isPrev: false, dayNum: '31' }
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Alert Banner / Custom Notification (Nostalgic Teal greeting layout) */}
      {showNotification && systemNotification && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded-r-xl shadow-sm flex items-start justify-between"
        >
          <div className="flex gap-3">
            <GraduationCap className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-cyan-800 text-sm font-medium">
                Olá, {currentUser.name}! Bem-vindo à sua Área Administrativa.
              </p>
              <p className="text-cyan-600 text-xs mt-0.5">
                {systemNotification}
              </p>
            </div>
          </div>
          <button 
            type="button" 
            onClick={() => setShowNotification(false)}
            className="text-cyan-400 hover:text-cyan-600 text-xs font-bold leading-none p-1"
          >
            ×
          </button>
        </motion.div>
      )}

      {/* Grid containing Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div id="stat-students" onClick={() => onNavigateToTab('students')} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:border-cyan-300 transition cursor-pointer group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Alunos Ativos</p>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight mt-1 group-hover:text-cyan-600 transition-colors">{activeStudents}</h3>
            </div>
            <div className="h-10 w-10 bg-cyan-50 rounded-lg flex items-center justify-center text-cyan-600 group-hover:bg-cyan-100 transition">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="text-emerald-500 text-xs mt-2 font-medium flex items-center gap-1">
            <span>●</span>
            <span>Estudantes matriculados ativos</span>
          </p>
        </div>

        <div id="stat-teachers" onClick={() => onNavigateToTab('teachers')} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:border-emerald-300 transition cursor-pointer group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Professores</p>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight mt-1 group-hover:text-emerald-600 transition-colors">{totalTeachers}</h3>
            </div>
            <div className="h-10 w-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 group-hover:bg-emerald-100 transition">
              <GraduationCap className="h-5 w-5" />
            </div>
          </div>
          <p className="text-emerald-500 text-xs mt-2 font-medium flex items-center gap-1">
            <span>●</span>
            <span>Corpo docente ativo</span>
          </p>
        </div>

        <div id="stat-contracts" onClick={() => onNavigateToTab('contracts')} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:border-indigo-300 transition cursor-pointer group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Caixa Pago</p>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight mt-1 group-hover:text-indigo-600 transition-colors">
                {currentRevenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </h3>
            </div>
            <div className="h-10 w-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 group-hover:bg-indigo-100 transition">
              <Briefcase className="h-5 w-5" />
            </div>
          </div>
          <p className="text-indigo-500 text-xs mt-2 font-medium">
            Soma de contratos quitados
          </p>
        </div>

        <div id="stat-pending" onClick={() => onNavigateToTab('contracts')} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:border-amber-300 transition cursor-pointer group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Valores Pendentes</p>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight mt-1 group-hover:text-amber-600 transition-colors">
                {pendingRevenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </h3>
            </div>
            <div className="h-10 w-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600 group-hover:bg-amber-100 transition">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <p className="text-amber-500 text-xs mt-2 font-medium">
            Contratos aguardando liquidação
          </p>
        </div>
      </div>

      {/* Main dashboard splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Nostalgic Calendar (Calendário de Turmas) */}
        <div id="calendar-block" className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-cyan-600" />
              <h3 className="font-display font-bold text-slate-800">Calendário de Turmas</h3>
            </div>
            
            <div className="flex items-center gap-1 text-xs">
              <button className="p-1 px-2 hover:bg-slate-200 border rounded-l-md text-slate-500" onClick={() => setCurrentMonth('Setembro 2015')}>&lt;</button>
              <button className="p-1 px-2 hover:bg-slate-200 border-y text-slate-500" onClick={() => setCurrentMonth('Outubro 2015')}>Hoje</button>
              <button className="p-1 px-2 hover:bg-slate-200 border rounded-r-md text-slate-500" onClick={() => setCurrentMonth('Novembro 2015')}>&gt;</button>
              <span className="font-semibold text-slate-700 ml-2">{currentMonth}</span>
            </div>
          </div>

          <div className="p-4">
            {/* Grid structure */}
            <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs text-slate-500 border-b border-slate-100 pb-2">
              {weekdays.map(day => (
                <div key={day} className="font-semibold capitalize">{day}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 mt-1">
              {calendarDates.map((date, idx) => {
                const dayEvents = calendarEventDays[date.dayNum as keyof typeof calendarEventDays];
                const hasEvents = dayEvents && !date.isPrev;

                return (
                  <div 
                    key={idx} 
                    className={`min-h-[75px] p-1.5 border border-slate-100 text-left flex flex-col justify-between rounded hover:bg-slate-50/50 transition-colors ${
                      date.isPrev ? 'bg-slate-50 text-slate-300' : 'bg-white text-slate-700'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-semibold">{date.label}</span>
                    
                    {/* Render mini labels mirroring the original nostalgia */}
                    {hasEvents && (
                      <div className="space-y-1 mt-1">
                        {dayEvents.map(event => (
                          <div 
                            key={event.id} 
                            className={`text-[8px] font-sans px-1 py-0.5 rounded text-white overflow-hidden text-ellipsis whitespace-nowrap font-medium ${event.bg}`}
                            title={`${event.code} - ${event.name}`}
                          >
                            {event.code}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            
            {/* Calendar legend */}
            <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-slate-100 text-[10px] font-medium text-slate-500">
              <span className="text-xs font-semibold">Legenda:</span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded bg-cyan-500"></span> Turma 4BM43K6DC8
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded bg-emerald-500"></span> Turma 6033473LA4
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded bg-indigo-500"></span> Turma 5KB01A6B5M
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Logged User info and Quick Tools */}
        <div className="space-y-6">
          
          {/* Informações de Acesso Card (Matches reference picture) */}
          <div id="access-info-block" className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
              <GraduationCap className="h-5 w-5 text-cyan-600" />
              <h3 className="font-display font-bold text-slate-800">Informações de Acesso</h3>
            </div>
            
            <div className="p-5 space-y-4 text-sm font-sans">
              <div className="space-y-2">
                <div className="flex justify-between py-1 border-b border-dashed border-slate-100">
                  <span className="text-slate-400 font-medium">Nome do Usuário:</span>
                  <span className="text-slate-700 font-semibold">{currentUser.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-dashed border-slate-100">
                  <span className="text-slate-400 font-medium">Nível de Acesso:</span>
                  <span className="text-cyan-700 font-bold bg-cyan-50 px-1.5 py-0.5 rounded text-xs">{currentUser.role}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-dashed border-slate-100">
                  <span className="text-slate-400 font-medium">Último Acesso:</span>
                  <span className="text-slate-500 text-xs font-mono">{currentUser.lastLogin}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  id="dashboard-logout-button"
                  onClick={onLogout}
                  className="w-full text-center py-2 px-4 border border-red-200 text-red-600 bg-red-50/50 hover:bg-red-50 rounded-lg text-xs font-bold transition-colors"
                >
                  Sair do Painel Admin
                </button>
              </div>
            </div>
          </div>

          {/* Quick Tasks List / Admin Utilities */}
          <div id="quick-tasks-block" className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
              <CheckSquare className="h-5 w-5 text-emerald-600" />
              <h3 className="font-display font-bold text-slate-800">Pendências Administrativas</h3>
            </div>
            <div className="p-4 space-y-2">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2.5">
                <input type="checkbox" defaultChecked className="accent-cyan-600 rounded" />
                <div>
                  <p className="text-xs font-semibold text-slate-700 line-through">Lançar calendários de Outubro</p>
                  <p className="text-[10px] text-slate-400">Finalizado por Secretaria</p>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2.5">
                <input type="checkbox" className="accent-cyan-600 rounded" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Conciliar pagamentos PagSeguro</p>
                  <p className="text-[10px] text-amber-500">2 faturas em aberto</p>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2.5">
                <input type="checkbox" className="accent-cyan-600 rounded" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Cadastrar salas do Lab de Redes</p>
                  <p className="text-[10px] text-slate-400">Pendente no Módulo Locais</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
