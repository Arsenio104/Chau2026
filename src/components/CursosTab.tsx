import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Edit, Trash2, Clock, DollarSign, BookOpen, Layers } from 'lucide-react';
import { Course } from '../types';

interface CursosTabProps {
  courses: Course[];
  onAddCourse: (course: Omit<Course, 'id'>) => void;
  onUpdateCourse: (course: Course) => void;
  onDeleteCourse: (id: string) => void;
}

export default function CursosTab({
  courses,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse
}: CursosTabProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [durationHours, setDurationHours] = useState(120);
  const [price, setPrice] = useState(350);
  const [category, setCategory] = useState('Graduação');

  const filteredCourses = courses.filter(course => {
    return course.name.toLowerCase().includes(search.toLowerCase()) || 
           course.category.toLowerCase().includes(search.toLowerCase());
  });

  const openAddModal = () => {
    setEditingCourse(null);
    setName('');
    setDescription('');
    setDurationHours(120);
    setPrice(350.00);
    setCategory('Graduação');
    setIsModalOpen(true);
  };

  const openEditModal = (course: Course) => {
    setEditingCourse(course);
    setName(course.name);
    setDescription(course.description);
    setDurationHours(course.durationHours);
    setPrice(course.price);
    setCategory(course.category);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !category.trim()) return;

    if (editingCourse) {
      onUpdateCourse({
        ...editingCourse,
        name,
        description,
        durationHours,
        price,
        category
      });
    } else {
      onAddCourse({
        name,
        description,
        durationHours,
        price,
        category
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-display font-bold text-slate-800">Catálogo de Cursos</h2>
          <p className="text-slate-400 text-xs">Acompanhe as propostas de grade curricular oferecidas, carga horária e valores financeiros de mensalidade.</p>
        </div>
        <button
          onClick={openAddModal}
          id="btn-add-course"
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-sm shadow-purple-100 flex items-center gap-1.5 transition-all"
        >
          <Plus className="h-4 w-4" />
          Novo Curso
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex gap-3">
        <div className="relative flex-grow">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Pesquisar por nome do curso ou categoria..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-slate-50/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => (
          <div key={course.id} className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between hover:border-purple-300 transition-colors">
            <div>
              <div className="flex justify-between items-start">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold font-display uppercase bg-purple-50 text-purple-700">
                  {course.category}
                </span>
                <span className="font-mono text-xs font-semibold text-slate-400">
                  ID: {course.id.toUpperCase()}
                </span>
              </div>

              <h3 className="font-display font-bold text-slate-800 text-base mt-2">{course.name}</h3>
              <p className="text-slate-400 text-xs mt-1.5 line-clamp-3 leading-relaxed">{course.description}</p>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
              <div className="flex justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-purple-500 shrink-0" />
                  Carga Horária:
                </span>
                <span className="font-bold text-slate-700">{course.durationHours} horas-aula</span>
              </div>

              <div className="flex justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <DollarSign className="h-4 w-4 text-emerald-500 shrink-0" />
                  Investimento:
                </span>
                <span className="font-bold text-slate-800 text-sm">
                  {course.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>

              <div className="pt-2 flex justify-end gap-2 text-xs">
                <button
                  onClick={() => openEditModal(course)}
                  className="p-1 px-2.5 text-purple-600 hover:bg-purple-50 rounded transition font-medium flex items-center gap-1"
                >
                  <Edit className="h-3.5 w-3.5" />
                  Editar
                </button>
                <button
                  onClick={() => onDeleteCourse(course.id)}
                  className="p-1 px-2 text-red-500 hover:bg-red-50 rounded transition"
                  title="Excluir Curso"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Save / Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 overflow-hidden font-sans"
            >
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white flex justify-between items-center">
                <span className="font-display font-bold text-sm">
                  {editingCourse ? 'Editar Parâmetros de Curso' : 'Configurar Novo Curso'}
                </span>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="font-bold text-lg leading-none p-1 hover:text-purple-200"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome do Curso</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Sistemas de Informação"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Categoria</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white"
                  >
                    <option value="Graduação">Graduação</option>
                    <option value="Pós-Graduação">Pós-Graduação</option>
                    <option value="Extensão">Extensão</option>
                    <option value="Capacitação">Capacitação</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Horas Totais</label>
                    <input
                      type="number"
                      required
                      value={durationHours}
                      onChange={(e) => setDurationHours(parseInt(e.target.value) || 0)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Preço / Mensalidade (R$)</label>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Ementa / Descrição Curricular</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Resumo do conteúdo programático disciplina..."
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                    className="flex-1 text-center py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-semibold text-xs transition"
                  >
                    {editingCourse ? 'Salvar Configurações' : 'Incluir Novo Curso'}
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
