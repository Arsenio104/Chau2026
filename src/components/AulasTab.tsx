import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Edit, Trash2, BookOpen, Clock, Calendar, Compass, Layers } from 'lucide-react';
import { Lesson, ClassGroup, LocalRoom } from '../types';

interface AulasTabProps {
  lessons: Lesson[];
  classGroups: ClassGroup[];
  locais: LocalRoom[];
  onAddLesson: (lesson: Omit<Lesson, 'id'>) => void;
  onUpdateLesson: (lesson: Lesson) => void;
  onDeleteLesson: (id: string) => void;
}

export default function AulasTab({
  lessons,
  classGroups,
  locais,
  onAddLesson,
  onUpdateLesson,
  onDeleteLesson
}: AulasTabProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);

  // Form states
  const [classGroupId, setClassGroupId] = useState('');
  const [topic, setTopic] = useState('');
  const [datetime, setDatetime] = useState('2026-05-25T19:00');
  const [localId, setLocalId] = useState('');

  const getClassGroupName = (id: string) => {
    return classGroups.find(g => g.id === id)?.name || 'Sem Turma';
  };

  const getLocalName = (id: string) => {
    return locais.find(l => l.id === id)?.name || 'Sem Local Alocado';
  };

  const openAddModal = () => {
    setEditingLesson(null);
    setClassGroupId(classGroups[0]?.id || '');
    setTopic('');
    setDatetime('2026-05-25T19:00');
    setLocalId(locais[0]?.id || '');
    setIsModalOpen(true);
  };

  const openEditModal = (lesson: Lesson) => {
    setEditingLesson(lesson);
    setClassGroupId(lesson.classGroupId);
    setTopic(lesson.topic);
    setDatetime(lesson.datetime);
    setLocalId(lesson.localId);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || !classGroupId || !localId) return;

    const data = {
      classGroupId,
      topic,
      datetime,
      localId
    };

    if (editingLesson) {
      onUpdateLesson({
        ...editingLesson,
        ...data
      });
    } else {
      onAddLesson(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-display font-bold text-slate-800">Resumo de Aulas Ministradas</h2>
          <p className="text-slate-400 text-xs">Monitore os cronogramas diários de aula por docente, laboratório ou tema ministrado.</p>
        </div>
        <button
          onClick={openAddModal}
          id="btn-add-lesson"
          className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-sm shadow-sky-100 flex items-center gap-1.5 transition-all"
        >
          <Plus className="h-4 w-4" />
          Registrar Nova Aula
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <span className="text-xs font-bold font-mono uppercase text-slate-400">Próximos Diários de Aula</span>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {lessons.length > 0 ? (
            lessons.map((lesson) => (
              <div key={lesson.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/30 transition-colors">
                <div className="space-y-1.5 flex-grow">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-50 text-sky-700">
                      {getClassGroupName(lesson.classGroupId)}
                    </span>
                    <span className="text-slate-400 text-[11px] font-mono flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(lesson.datetime).toLocaleDateString('pt-BR')} às {new Date(lesson.datetime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-slate-800 text-sm">{lesson.topic}</h3>
                  <div className="flex items-center gap-1 text-slate-400 text-[11px]">
                    <Compass className="h-3.5 w-3.5 text-slate-400" />
                    <span>Lugar Alocado: <strong className="text-slate-600 font-medium">{getLocalName(lesson.localId)}</strong></span>
                  </div>
                </div>

                <div className="flex justify-end gap-1.5 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => openEditModal(lesson)}
                    className="p-1.5 px-3 border border-slate-200 hover:bg-slate-50 rounded text-slate-600 text-xs font-medium flex items-center gap-1 transition"
                  >
                    <Edit className="h-3.5 w-3.5" />
                    Editar Diário
                  </button>
                  <button
                    onClick={() => onDeleteLesson(lesson.id)}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded transition"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="p-8 text-center text-slate-400">Nenhum registro de aula agendada no diário letivo.</p>
          )}
        </div>
      </div>

      { AnimatePresence && (
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 overflow-hidden font-sans"
              >
                <div className="bg-gradient-to-r from-sky-600 to-cyan-600 p-4 text-white flex justify-between items-center">
                  <span className="font-display font-bold text-sm">
                    {editingLesson ? 'Editar Diário de Aula' : 'Lançar Aula no Diário'}
                  </span>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="font-bold text-lg leading-none p-1 hover:text-sky-200"
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Selecione a Turma</label>
                    <select
                      value={classGroupId}
                      onChange={(e) => setClassGroupId(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white font-medium text-slate-750"
                    >
                      <option value="">Selecione uma turma...</option>
                      {classGroups.map(g => (
                        <option key={g.id} value={g.id}>{g.name} - ({getClassGroupName(g.id)})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Conteúdo Programático / Tema do Dia</label>
                    <input
                      type="text"
                      required
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="Ex: Introdução ao Framework MVC e Camadas de dados"
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Doutrina do Local (Sala de Aula)</label>
                    <select
                      value={localId}
                      onChange={(e) => setLocalId(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white font-medium text-slate-750"
                    >
                      <option value="">Selecione uma sala de aula...</option>
                      {locais.map(l => (
                        <option key={l.id} value={l.id}>{l.name} (Capacidade: {l.capacity})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Data & Horário Previsto</label>
                    <input
                      type="datetime-local"
                      required
                      value={datetime}
                      onChange={(e) => setDatetime(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none font-mono"
                    />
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
                      className="flex-1 text-center py-2 bg-sky-600 hover:bg-sky-700 rounded-lg text-white font-semibold text-xs transition animate-pulse-once"
                    >
                      {editingLesson ? 'Salvar Alterações' : 'Publicar no Diário'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
