import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Edit, Trash2, Calendar, Target, Award, ShieldAlert, ListFilter } from 'lucide-react';
import { ClassGroup, Course, Teacher } from '../types';

interface TurmasTabProps {
  classGroups: ClassGroup[];
  courses: Course[];
  teachers: Teacher[];
  onAddClassGroup: (group: Omit<ClassGroup, 'id'>) => void;
  onUpdateClassGroup: (group: ClassGroup) => void;
  onDeleteClassGroup: (id: string) => void;
}

export default function TurmasTab({
  classGroups,
  courses,
  teachers,
  onAddClassGroup,
  onUpdateClassGroup,
  onDeleteClassGroup
}: TurmasTabProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<ClassGroup | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');

  // Form states
  const [name, setName] = useState('');
  const [courseId, setCourseId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [period, setPeriod] = useState<'Manhã' | 'Tarde' | 'Noite'>('Noite');
  const [capacity, setCapacity] = useState(25);
  const [startDate, setStartDate] = useState('2025-06-01');
  const [endDate, setEndDate] = useState('2025-12-01');
  const [daysOfWeek, setDaysOfWeek] = useState<string[]>(['seg', 'qua']);
  const [status, setStatus] = useState<'Ativo' | 'Concluído' | 'Cancelado'>('Ativo');

  const getCourseName = (id: string) => {
    return courses.find(c => c.id === id)?.name || 'Curso desconhecido';
  };

  const getTeacherName = (id: string) => {
    return teachers.find(t => t.id === id)?.name || 'Professor desconhecido';
  };

  const filteredGroups = classGroups.filter(g => {
    return selectedPeriod === 'all' || g.period === selectedPeriod;
  });

  const handleDayToggle = (day: string) => {
    if (daysOfWeek.includes(day)) {
      setDaysOfWeek(daysOfWeek.filter(d => d !== day));
    } else {
      setDaysOfWeek([...daysOfWeek, day]);
    }
  };

  const openAddModal = () => {
    setEditingGroup(null);
    setName('Turma ' + Math.random().toString(36).substring(2, 10).toUpperCase());
    setCourseId(courses[0]?.id || '');
    setTeacherId(teachers[0]?.id || '');
    setPeriod('Noite');
    setCapacity(30);
    setStartDate('2025-06-01');
    setEndDate('2025-12-01');
    setDaysOfWeek(['seg', 'qua', 'sex']);
    setStatus('Ativo');
    setIsModalOpen(true);
  };

  const openEditModal = (group: ClassGroup) => {
    setEditingGroup(group);
    setName(group.name);
    setCourseId(group.courseId);
    setTeacherId(group.teacherId);
    setPeriod(group.period);
    setCapacity(group.capacity);
    setStartDate(group.startDate);
    setEndDate(group.endDate);
    setDaysOfWeek(group.daysOfWeek);
    setStatus(group.status);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !courseId || !teacherId) return;

    const data = {
      name,
      courseId,
      teacherId,
      period,
      capacity,
      startDate,
      endDate,
      daysOfWeek,
      status
    };

    if (editingGroup) {
      onUpdateClassGroup({
        ...editingGroup,
        ...data
      });
    } else {
      onAddClassGroup(data);
    }
    setIsModalOpen(false);
  };

  const availableDays = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-display font-bold text-slate-800">Turmas Acadêmicas</h2>
          <p className="text-slate-400 text-xs">Organize as turmas, horários semanais, vigência letiva e professores vinculados.</p>
        </div>
        <button
          onClick={openAddModal}
          id="btn-add-turma"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-sm shadow-indigo-100 flex items-center gap-1.5 transition-all"
        >
          <Plus className="h-4 w-4" />
          Configurar Nova Turma
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex select-none justify-between items-center gap-3">
        <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
          <ListFilter className="h-4 w-4 text-indigo-500" />
          Filtrar por Período:
        </span>
        <div className="flex gap-2.5">
          {['all', 'Manhã', 'Tarde', 'Noite'].map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPeriod(p)}
              className={`text-xs px-3 py-1.5 rounded-md font-medium border transition ${
                selectedPeriod === p 
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200 font-bold' 
                  : 'bg-white text-slate-500 hover:bg-slate-50 border-slate-200'
              }`}
            >
              {p === 'all' ? 'Todos' : p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredGroups.map((group) => (
          <div key={group.id} className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col justify-between">
            <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex items-start justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-slate-500 bg-slate-200/60 px-1.5 py-0.5 rounded">
                  {group.name}
                </span>
                <h4 className="font-display font-bold text-slate-800 text-sm mt-1.5">{getCourseName(group.courseId)}</h4>
              </div>

              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold ${
                group.status === 'Ativo' 
                  ? 'bg-emerald-50 text-emerald-700' 
                  : group.status === 'Concluído' 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'bg-red-50 text-red-700'
              }`}>
                {group.status}
              </span>
            </div>

            <div className="p-4 space-y-3 flex-grow text-xs">
              <div className="flex items-center justify-between text-slate-500">
                <span className="font-medium">Professor:</span>
                <span className="font-semibold text-slate-700">{getTeacherName(group.teacherId)}</span>
              </div>

              <div className="flex items-center justify-between text-slate-500">
                <span className="font-medium">Horário / Turno:</span>
                <span className="font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">{group.period}</span>
              </div>

              <div className="flex items-center justify-between text-slate-500">
                <span className="font-medium">Vigência Letiva:</span>
                <span className="font-mono text-slate-700">
                  {new Date(group.startDate).toLocaleDateString('pt-BR', { month: '2-digit', year: '2-digit' })} até {new Date(group.endDate).toLocaleDateString('pt-BR', { month: '2-digit', year: '2-digit' })}
                </span>
              </div>

              <div className="flex items-center justify-between text-slate-500">
                <span className="font-medium">Dias Semanais:</span>
                <div className="flex gap-1">
                  {group.daysOfWeek.map(day => (
                    <span key={day} className="bg-slate-100 border text-[9px] text-slate-700 font-mono px-1.5 py-0.5 rounded uppercase font-semibold">
                      {day}
                    </span>
                  ))}
                </div>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-1.5 rounded-full" 
                  style={{ width: `${Math.min(100, (group.capacity / 30) * 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>Capacidade de Alunos:</span>
                <span className="font-semibold text-slate-600">{group.capacity} vagas</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2 text-xs">
              <button
                onClick={() => openEditModal(group)}
                className="p-1.5 px-3 border border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-100 rounded transition flex items-center gap-1 font-medium"
              >
                <Edit className="h-3.5 w-3.5" />
                Editar Turma
              </button>
              <button
                onClick={() => onDeleteClassGroup(group.id)}
                className="p-1.5 hover:bg-red-50 text-red-500 hover:text-red-700 rounded transition"
                title="Remover Turma"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal structure */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 overflow-hidden font-sans"
            >
              <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-4 text-white flex justify-between items-center">
                <span className="font-display font-bold text-sm">
                  {editingGroup ? 'Editar Cadastro de Turma' : 'Configurar Nova Turma'}
                </span>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="font-bold text-lg leading-none p-1 hover:text-indigo-200"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[85vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Cód. Identificador</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Turma 4BM43K"
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Capacidade (Max)</label>
                    <input
                      type="number"
                      required
                      value={capacity}
                      onChange={(e) => setCapacity(parseInt(e.target.value) || 0)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Vincular ao Curso</label>
                  <select
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white"
                  >
                    <option value="">Selecione um curso...</option>
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Professor Responsável</label>
                  <select
                    value={teacherId}
                    onChange={(e) => setTeacherId(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white"
                  >
                    <option value="">Selecione um professor...</option>
                    {teachers.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Turno Letivo</label>
                    <select
                      value={period}
                      onChange={(e) => setPeriod(e.target.value as any)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white"
                    >
                      <option value="Manhã">Manhã</option>
                      <option value="Tarde">Tarde</option>
                      <option value="Noite">Noite</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white"
                    >
                      <option value="Ativo">Ativo</option>
                      <option value="Concluído">Concluído</option>
                      <option value="Cancelado">Cancelado</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Início das Aulas</label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Fim das Aulas</label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Dias de Aula na Semana</label>
                  <div className="flex flex-wrap gap-2 pt-1 font-sans">
                    {availableDays.map(day => {
                      const selected = daysOfWeek.includes(day);
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleDayToggle(day)}
                          className={`text-xs px-3 py-1.5 rounded-lg border font-mono font-bold capitalize transition ${
                            selected 
                              ? 'bg-indigo-600 text-white border-indigo-600' 
                              : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 text-center py-2 border border-slate-200 rounded-lg text-slate-600 font-semibold text-xs hover:bg-slate-50 transition"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 text-center py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold text-xs transition"
                  >
                    {editingGroup ? 'Salvar Alterações' : 'Criar Turma'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
