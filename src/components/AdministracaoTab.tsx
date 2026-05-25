import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, KeySquare, HelpCircle, Save, Database, Trash2, ShieldCheck, CheckCircle } from 'lucide-react';

interface AdministracaoTabProps {
  systemNotification: string;
  onUpdateSystemNotification: (message: string) => void;
  onResetDatabase: () => void;
}

export default function AdministracaoTab({
  systemNotification,
  onUpdateSystemNotification,
  onResetDatabase
}: AdministracaoTabProps) {
  const [notiInput, setNotiInput] = useState(systemNotification);
  const [successSaved, setSuccessSaved] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleSaveNoti = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSystemNotification(notiInput);
    setSuccessSaved(true);
    setTimeout(() => {
      setSuccessSaved(false);
    }, 2000);
  };

  const handleReset = () => {
    if (confirm('Tem certeza de que deseja restaurar o banco de dados do Eduque para os valores de fábrica? Todas as alterações manuais feitas serão redefinidas.')) {
      onResetDatabase();
      setResetSuccess(true);
      setTimeout(() => {
        setResetSuccess(false);
        window.location.reload(); // Reload to fetch fresh localstorage default
      }, 1500);
    }
  };

  // Credentials info table as requested: "disponibiliza me credenciais de acesso"
  const systemCredentials = [
    { name: 'Administrador Principal', user: 'admin', pass: 'admin123', permissions: 'Acesso Irrestrito / Financeiro' },
    { name: 'Professor Carlos Alberto', user: 'carlos', pass: 'carlos123', permissions: 'Lançar diários e gerenciar turmas alocadas' },
    { name: 'Secretaria Apoio', user: 'apoio', pass: 'apoio123', permissions: 'Cadastrar alunos, cursos e locais físicos' }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h2 className="text-xl font-display font-bold text-slate-800">Administração de Sistemas</h2>
        <p className="text-slate-400 text-xs text-left max-w-2xl leading-relaxed">
          Configure as propriedades gerais do Eduque, edite anúncios da tela principal, audite chaves ou restaure o armazenamento persistente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Banner Alert setting */}
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 border-b pb-3 border-slate-100 mb-4">
            <Shield className="h-4.5 w-4.5 text-cyan-600" />
            <h3 className="font-display font-semibold text-slate-800 text-sm">Painel de Alertas Global</h3>
          </div>

          <form onSubmit={handleSaveNoti} className="space-y-4 text-xs select-none">
            <div>
              <label className="block text-slate-450 font-bold uppercase tracking-wider mb-2">Mensagem do Comunicado (Topo do Portal)</label>
              <textarea
                rows={3}
                value={notiInput}
                onChange={(e) => setNotiInput(e.target.value)}
                placeholder="Insira a mensagem do banner..."
                className="w-full p-2.5 border border-slate-300 rounded-lg text-xs font-sans text-slate-700 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            {successSaved && (
              <p className="text-emerald-600 font-bold text-[11px] animate-pulse-once">
                ✓ Comunicado salvo e ativo na página principal!
              </p>
            )}

            <button
              type="submit"
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-[11px] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Save className="h-3.5 w-3.5" />
              Atualizar Comunicado
            </button>
          </form>
        </div>

        {/* Database parameters (Resets) */}
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 border-b pb-3 border-slate-100 mb-4">
            <Database className="h-4.5 w-4.5 text-danger" />
            <h3 className="font-display font-semibold text-slate-800 text-sm">Backup & Banco de Dados</h3>
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-slate-500">
            <p>
              O sistema Eduque de Gestão utiliza uma réplica de banco de dados baseado em <strong className="text-slate-600">localStorage do Navegador</strong>. Isso garante que qualquer aluno, contrato, professor ou turma criado permaneça seguro mesmo que recarregue a página.
            </p>

            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-[11px] space-y-1">
              <strong>Procedimento Destrutivo:</strong>
              <p>Ao realizar a reinicialização, o localStorage do Eduque será limpo e preenchido novamente com a semente de fábrica (Dados nostálgicos do TCC 2015).</p>
            </div>

            {resetSuccess && (
              <div className="flex items-center gap-1.5 text-red-600 font-bold">
                <CheckCircle className="h-4 w-4 animate-bounce shrink-0" />
                <span>Formatando local storage... Reiniciando sistema!</span>
              </div>
            )}

            <button
              onClick={handleReset}
              type="button"
              className="px-4 py-2 border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700 font-bold text-[11px] rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="h-4 w-4" />
              Refazer Carga do Banco de Dados
            </button>
          </div>
        </div>

      </div>

      {/* Access credentials display panel explicitly clarifying logins requested as credentials */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
        <div className="flex items-center gap-2 border-b pb-3 border-slate-100 mb-4">
          <KeySquare className="h-4.5 w-4.5 text-amber-500" />
          <h3 className="font-display font-semibold text-slate-800 text-sm">Credenciais Operacionais de Fábrica</h3>
        </div>

        <p className="text-xs text-slate-400 mb-4">
          Abaixo estão listadas todas as credenciais oficiais de acesso do Eduque configuradas para demonstração e faturamento letivo:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 font-mono text-[10px] text-slate-450 uppercase font-bold">
                <th className="py-2.5 px-3">Representação</th>
                <th className="py-2.5 px-3">Usuário</th>
                <th className="py-2.5 px-3">Senha Segura</th>
                <th className="py-2.5 px-3">Alocação de Permissões</th>
                <th className="py-2.5 px-3 text-right">Diagnóstico</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {systemCredentials.map(creds => (
                <tr key={creds.user} className="hover:bg-slate-50/20 font-sans text-slate-600">
                  <td className="py-2.5 px-3 font-semibold text-slate-700">{creds.name}</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-700 font-bold">{creds.user}</td>
                  <td className="py-2.5 px-3 font-mono text-slate-600 bg-slate-100/40 px-1 py-0.5 rounded">{creds.pass}</td>
                  <td className="py-2.5 px-3 text-slate-450 text-[11px]">{creds.permissions}</td>
                  <td className="py-2.5 px-3 text-right text-emerald-600 font-bold text-[10px]">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 block"></span>
                      Ativo
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
