import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Check, CreditCard, DollarSign, ExternalLink, ShieldCheck, RefreshCw, Landmark, ShoppingBag, Eye } from 'lucide-react';
import { Contract, Student } from '../types';

interface ContratosTabProps {
  contracts: Contract[];
  students: Student[];
  onAddContract: (contract: Omit<Contract, 'id' | 'dateSigned'>) => void;
  onUpdateContract: (contract: Contract) => void;
  onDeleteContract: (id: string) => void;
}

export default function ContratosTab({
  contracts,
  students,
  onAddContract,
  onUpdateContract,
  onDeleteContract
}: ContratosTabProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCheckoutContract, setActiveCheckoutContract] = useState<Contract | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao'>('pix');

  // New contract form states
  const [studentId, setStudentId] = useState('');
  const [planName, setPlanName] = useState('Mensalidade de Engenharia');
  const [value, setValue] = useState(850.00);
  const [status, setStatus] = useState<'Pago' | 'Pendente' | 'Atrasado'>('Pendente');

  // Credit Card details
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardName, setCardName] = useState('CARLOS R ALBERTO');
  const [expiry, setExpiry] = useState('12/29');
  const [cvv, setCvv] = useState('123');

  const getStudentName = (id: string) => {
    return students.find(s => s.id === id)?.name || 'Estudante não identificado';
  };

  const handleOpenNewContract = () => {
    setStudentId(students[0]?.id || '');
    setPlanName('Mensalidade Superior SI - Semestre 1');
    setValue(850.00);
    setStatus('Pendente');
    setIsModalOpen(true);
  };

  const handleSubmitNewContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !planName.trim()) return;

    onAddContract({
      studentId,
      planName,
      value,
      status
    });
    setIsModalOpen(false);
  };

  const handleOpenCheckout = (contract: Contract) => {
    setActiveCheckoutContract(contract);
    setPaymentSuccess(false);
    setIsProcessingPayment(false);
  };

  const executeMockPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);

    setTimeout(() => {
      if (activeCheckoutContract) {
        onUpdateContract({
          ...activeCheckoutContract,
          status: 'Pago',
          pagSeguroCode: 'PS' + Math.floor(Math.random() * 9000 + 1000) + '-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase()
        });
      }
      setIsProcessingPayment(false);
      setPaymentSuccess(true);
    }, 1500);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-display font-bold text-slate-800">Mensalidades & Contratos</h2>
          <p className="text-slate-400 text-xs">Acompanhe as mensalidades geradas, faturamento do semestre e integração de checkout PagSeguro.</p>
        </div>
        <button
          onClick={handleOpenNewContract}
          id="btn-add-contract"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-sm shadow-emerald-100 flex items-center gap-1.5 transition-all"
        >
          <Plus className="h-4 w-4" />
          Gerar Novo Contrato
        </button>
      </div>

      {/* Contract list table */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-[10px] uppercase font-bold tracking-wider font-mono">
                <th className="py-3 px-4">Estudante Relacionado</th>
                <th className="py-3 px-4">Plano / Tipo de Mensalidade</th>
                <th className="py-3 px-4">Vencimento / Assinatura</th>
                <th className="py-3 px-4">Valor Mensal</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Integração Financeira</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {contracts.length > 0 ? (
                contracts.map((contract) => (
                  <tr key={contract.id} className="hover:bg-slate-50/55 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-800">{getStudentName(contract.studentId)}</span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-600">
                      {contract.planName}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-400 text-[11px]">
                      {new Date(contract.dateSigned).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-700 font-bold">
                      {contract.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        contract.status === 'Pago' 
                          ? 'bg-emerald-50 text-emerald-700' 
                          : contract.status === 'Pendente' 
                            ? 'bg-amber-50 text-amber-700' 
                            : 'bg-red-50 text-red-700'
                      }`}>
                        {contract.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {contract.status === 'Pago' ? (
                        <div className="flex flex-col items-end">
                          <span className="text-[9px] font-bold text-emerald-650 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
                            Pago via PagSeguro
                          </span>
                          <span className="font-mono text-[9px] text-slate-400 mt-1 select-all hover:text-slate-600 transition" title="Código da Transação PagSeguro">
                            {contract.pagSeguroCode}
                          </span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleOpenCheckout(contract)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-[11px] font-bold transition shadow-xs cursor-pointer group"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 group-hover:animate-bounce-once shrink-0" />
                          <span>Check-out PagSeguro</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    Nenhum contrato orçado disponível.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New contract creation modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 overflow-hidden font-sans"
            >
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-4 text-white flex justify-between items-center">
                <span className="font-display font-bold text-sm">Gerar Novo Faturamento Contratual</span>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="font-bold text-lg leading-none p-1 hover:text-emerald-250"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmitNewContract} className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Selecione o Aluno</label>
                  <select
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white font-medium"
                    required
                  >
                    <option value="">Selecione o aluno...</option>
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.registrationNumber})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Título do Plano Contratado</label>
                  <input
                    type="text"
                    required
                    value={planName}
                    onChange={(e) => setPlanName(e.target.value)}
                    placeholder="Ex: Mensalidade Bacharelado Sistemas de Informação"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Valor do rateio (R$)</label>
                    <input
                      type="number"
                      required
                      value={value}
                      onChange={(e) => setValue(parseFloat(e.target.value) || 0)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Estado de Liquidação</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none bg-white"
                    >
                      <option value="Pendente">Aguardando Pagamento</option>
                      <option value="Pago">Pago/Quitado</option>
                      <option value="Atrasado">Inadimplente (Atrasado)</option>
                    </select>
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
                    className="flex-1 text-center py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg text-white font-semibold text-xs transition animate-pulse-once"
                  >
                    Gerar Boleto / Fatura
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive PagSeguro Checkout portal simulation */}
      <AnimatePresence>
        {activeCheckoutContract && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden font-sans"
            >
              <div className="bg-gradient-to-r from-emerald-700 to-green-600 p-4 text-white flex justify-between items-center bg-gray-900">
                <div className="flex items-center gap-2">
                  {/* Mock PagSeguro logo style */}
                  <span className="font-display font-extrabold tracking-tight text-white flex items-center gap-1 bg-green-500 text-[10px] uppercase font-mono px-1.5 py-0.5 rounded text-left leading-none">
                    PS
                  </span>
                  <span className="font-display font-bold text-xs tracking-wide uppercase">PagSeguro UOL Sandbox</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCheckoutContract(null)}
                  className="font-bold text-lg leading-none p-1 text-emerald-200 hover:text-white"
                >
                  ×
                </button>
              </div>

              {paymentSuccess ? (
                <div className="p-6 text-center space-y-4">
                  <div className="mx-auto h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                    <ShieldCheck className="h-10 w-10" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">Transação Autorizada com Sucesso!</h3>
                    <p className="text-slate-400 text-xs mt-1">O pagamento foi processado e comunicado à secretaria do Eduque.</p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-dashed text-left space-y-1 mt-4">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Metadados PagSeguro:</p>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Sacado:</span>
                      <strong className="text-slate-700">{getStudentName(activeCheckoutContract.studentId)}</strong>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Cobranca:</span>
                      <strong className="text-slate-700">{activeCheckoutContract.planName}</strong>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Valor Liquido:</span>
                      <strong className="text-slate-800 font-bold">{activeCheckoutContract.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveCheckoutContract(null)}
                    type="button"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-lg transition"
                  >
                    Voltar ao Painel Eduque
                  </button>
                </div>
              ) : (
                <form onSubmit={executeMockPayment} className="p-5 space-y-4">
                  <div className="p-3 bg-amber-50 rounded-lg text-[11px] text-amber-800 border border-amber-200">
                     Você está liquidando a fatura de <strong>{getStudentName(activeCheckoutContract.studentId)}</strong> de valor <strong>{activeCheckoutContract.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>.
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Método de Checkout</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('pix')}
                        className={`py-2 px-3 border rounded-lg text-xs font-bold transition ${
                          paymentMethod === 'pix' 
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-500 font-bold' 
                            : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
                        }`}
                      >
                        PIX PagSeguro (Imediato)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cartao')}
                        className={`py-2 px-3 border rounded-lg text-xs font-bold transition ${
                          paymentMethod === 'cartao' 
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-500 font-bold' 
                            : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
                        }`}
                      >
                        Cartão de Crédito
                      </button>
                    </div>
                  </div>

                  {paymentMethod === 'pix' ? (
                    <div className="space-y-3 text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                      <div className="mx-auto h-24 w-24 bg-white border p-1 rounded-lg flex items-center justify-center">
                        {/* Simulated custom barcode / qrcode lines */}
                        <div className="grid grid-cols-5 gap-0.5 h-20 w-20 bg-slate-100 p-2.5 hover:scale-105 transition duration-500">
                          {Array.from({ length: 25 }).map((_, i) => (
                            <div key={i} className={`h-full w-full ${Math.random() > 0.45 ? 'bg-slate-800' : 'bg-transparent'}`} />
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold">PIX COPIA E COLA MOCK</p>
                        <p className="font-mono text-[9px] text-slate-500 bg-white border p-1 rounded select-all mt-1 w-11/12 mx-auto overflow-hidden text-ellipsis whitespace-nowrap">
                          00020101021226830014br.com.pagseguro0125tx92-34f-v182-453f-baee
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">Nome no Cartão</label>
                        <input
                          type="text"
                          required
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.toUpperCase())}
                          className="w-full text-xs p-2 border border-slate-300 rounded-lg uppercase"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">Número do Cartão de Crédito</label>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full text-xs p-2 border border-slate-300 rounded-lg font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">Validade</label>
                          <input
                            type="text"
                            required
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            placeholder="MM/AA"
                            className="w-full text-xs p-2 border border-slate-300 rounded-lg text-center font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">CVC / Código</label>
                          <input
                            type="text"
                            required
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            className="w-full text-xs p-2 border border-slate-300 rounded-lg text-center font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-3">
                    <button
                      id="pagseguro-pay-button"
                      type="submit"
                      disabled={isProcessingPayment}
                      className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-xs shadow-md transition disabled:opacity-80"
                    >
                      {isProcessingPayment ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin shrink-0" />
                          <span>Processando na Rede PagSeguro...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-4 w-4 shrink-0" />
                          <span>Pagar R$ {activeCheckoutContract.value.toFixed(2)} à Vista</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
