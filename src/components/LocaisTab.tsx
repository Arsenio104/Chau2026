import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Edit, Trash2, Home, Landmark, CheckSquare, Sparkles } from 'lucide-react';
import { LocalRoom } from '../types';

interface LocaisTabProps {
  locais: LocalRoom[];
  onAddLocal: (room: Omit<LocalRoom, 'id'>) => void;
  onUpdateLocal: (room: LocalRoom) => void;
  onDeleteLocal: (id: string) => void;
}

export default function LocaisTab({
  locais,
  onAddLocal,
  onUpdateLocal,
  onDeleteLocal
}: LocaisTabProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLocal, setEditingLocal] = useState<LocalRoom | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [capacity, setCapacity] = useState(25);
  const [resources, setResources] = useState<string[]>(['Ar Condicionado']);
  const [newResourceName, setNewResourceName] = useState('');

  const handleAddResource = () => {
    if (!newResourceName.trim() || resources.includes(newResourceName.trim())) return;
    setResources([...resources, newResourceName.trim()]);
    setNewResourceName('');
  };

  const handleRemoveResource = (nameToRemove: string) => {
    setResources(resources.filter(r => r !== nameToRemove));
  };

  const openAddModal = () => {
    setEditingLocal(null);
    setName('');
    setCapacity(25);
    setResources(['Ar Condicionado']);
    setNewResourceName('');
    setIsModalOpen(true);
  };

  const openEditModal = (room: LocalRoom) => {
    setEditingLocal(room);
    setName(room.name);
    setCapacity(room.capacity);
    setResources(room.resources);
    setNewResourceName('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const data = {
      name,
      capacity,
      resources
    };

    if (editingLocal) {
      onUpdateLocal({
        ...editingLocal,
        ...data
      });
    } else {
      onAddLocal(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-display font-bold text-slate-800">Locais & Laboratórios</h2>
          <p className="text-slate-400 text-xs">Monitore os recintos da instituição, laboratórios de informática equipados e limites de capacidade física.</p>
        </div>
        <button
          onClick={openAddModal}
          id="btn-add-local"
          className="bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-sm shadow-teal-100 flex items-center gap-1.5 transition-all"
        >
          <Plus className="h-4 w-4" />
          Novo Local / Sala
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {locais.map((room) => (
          <div key={room.id} className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between hover:border-teal-300 transition-colors">
            <div>
              <div className="flex justify-between items-center bg-slate-50 border border-slate-200/60 p-2 rounded-lg">
                <span className="text-xs font-semibold font-display text-slate-800 flex items-center gap-1">
                  <Landmark className="h-4 w-4 text-teal-600 shrink-0" />
                  {room.name}
                </span>
                <span className="text-[10px] bg-teal-50 text-teal-700 font-bold px-2 py-0.5 rounded font-mono">
                  Cap: {room.capacity} un
                </span>
              </div>

              <div className="mt-4 space-y-1.5">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Recursos Instalados:</span>
                <div className="flex flex-wrap gap-1.5">
                  {room.resources.length > 0 ? (
                    room.resources.map(res => (
                      <span key={res} className="bg-slate-100 text-slate-600 text-[10px] font-sans px-2 py-0.5 rounded border border-slate-200/60 font-medium">
                        {res}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 italic text-[11px]">Nenhum recurso cadastrado nesta dependência.</span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end gap-1.5 text-xs">
              <button
                onClick={() => openEditModal(room)}
                className="p-1 px-3 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded transition font-medium flex items-center gap-1.5"
              >
                <Edit className="h-3.5 w-3.5" />
                Editar Recursos
              </button>
              <button
                onClick={() => onDeleteLocal(room.id)}
                className="p-1 text-red-500 hover:bg-red-50 rounded transition"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Save Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 overflow-hidden font-sans"
            >
              <div className="bg-gradient-to-r from-teal-600 to-emerald-600 p-4 text-white flex justify-between items-center">
                <span className="font-display font-bold text-sm">
                  {editingLocal ? 'Editar Cadastro de Dependência' : 'Cadastrar Local / Sala Especializada'}
                </span>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="font-bold text-lg leading-none p-1 hover:text-teal-200"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome da Sala / Laboratório</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Laboratório de Hardware 03"
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 pr-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Capacidade de Alunos / Computadores</label>
                  <input
                    type="number"
                    required
                    value={capacity}
                    onChange={(e) => setCapacity(parseInt(e.target.value) || 0)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Recursos Oferecidos</label>
                  <div className="flex gap-2 mb-2 font-sans">
                    <input
                      type="text"
                      value={newResourceName}
                      onChange={(e) => setNewResourceName(e.target.value)}
                      placeholder="Ex: Ar Condicionado, Lousa, PCs de última geração"
                      className="flex-grow text-xs p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <button
                      type="button"
                      onClick={handleAddResource}
                      className="text-xs font-semibold bg-teal-600 text-white px-3 py-2 rounded-lg hover:bg-teal-700"
                    >
                      Adicionar
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 p-2.5 bg-slate-50 border rounded-lg max-h-[100px] overflow-y-auto">
                    {resources.length > 0 ? (
                      resources.map(r => (
                        <span key={r} className="inline-flex items-center gap-1 bg-white text-slate-600 text-[10px] font-sans px-2 py-0.5 rounded border">
                          {r}
                          <button
                            type="button"
                            onClick={() => handleRemoveResource(r)}
                            className="hover:text-red-500 font-bold"
                          >
                            ×
                          </button>
                        </span>
                      ))
                    ) : (
                      <span className="text-slate-400 text-[11px] italic">Sem recursos declarados para este recinto.</span>
                    )}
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
                    className="flex-1 text-center py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white font-semibold text-xs transition"
                  >
                    {editingLocal ? 'Salvar Configurações' : 'Incluir Dependência'}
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
