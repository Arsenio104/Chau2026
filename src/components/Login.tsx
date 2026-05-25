import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LogIn, GraduationCap, Lock, User, Eye, EyeOff, ShieldCheck, HelpCircle } from 'lucide-react';
import { User as UserType } from '../types';

interface LoginProps {
  onLoginSuccess: (user: UserType) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Available user profile roles for the app
  const testAccounts = [
    { name: 'Administrador Principal', user: 'admin', pass: 'admin123', role: 'Administrador' },
    { name: 'Professor Carlos Alberto', user: 'carlos', pass: 'carlos123', role: 'Professor' },
    { name: 'Equipe de Apoio / Secretaria', user: 'apoio', pass: 'apoio123', role: 'Apoio' }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setErrorCode(null);

    setTimeout(() => {
      // Simple credential verification
      if (username === 'admin' && password === 'admin123') {
        onLoginSuccess({
          username: 'admin',
          name: 'Administrador Principal (Admin)',
          role: 'Administrador',
          lastLogin: new Date().toLocaleTimeString('pt-BR') + ' ' + new Date().toLocaleDateString('pt-BR')
        });
      } else if (username === 'carlos' && password === 'carlos123') {
        onLoginSuccess({
          username: 'carlos',
          name: 'Prof. Carlos Alberto',
          role: 'Professor',
          lastLogin: new Date().toLocaleTimeString('pt-BR') + ' ' + new Date().toLocaleDateString('pt-BR')
        });
      } else if (username === 'apoio' && password === 'apoio123') {
        onLoginSuccess({
          username: 'apoio',
          name: 'Mariana Azevedo (Apoio)',
          role: 'Apoio',
          lastLogin: new Date().toLocaleTimeString('pt-BR') + ' ' + new Date().toLocaleDateString('pt-BR')
        });
      } else {
        setErrorCode('Credenciais inválidas. Por favor, tente novamente.');
        setIsLoggingIn(false);
      }
    }, 600);
  };

  const autofill = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    setErrorCode(null);
  };

  return (
    <div id="login-container" className="min-h-screen flex items-center justify-center bg-slate-100 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      
      {/* Visual background decorations to enrich portal feel */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-100 opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-teal-100 opacity-40 blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative z-10"
      >
        <div>
          <div className="flex justify-center">
            <div className="h-16 w-16 bg-gradient-to-tr from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-200">
              <GraduationCap className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="mt-4 text-center text-3xl font-display font-bold text-slate-800 tracking-tight">
            Eduque
          </h2>
          <p className="mt-1 text-center text-sm text-slate-500">
            Sistema de Gestão Educacional Integrado
          </p>
        </div>

        {/* Credentials reminder alert block explicitly making credentials available layout-wise */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
          <div className="flex items-center gap-2 text-cyan-700 font-medium text-xs mb-2">
            <ShieldCheck className="h-4 w-4" />
            <span>CREDENCIAIS DISPONÍVEIS PARA ACESSO:</span>
          </div>
          <div className="space-y-1.5 font-sans">
            {testAccounts.map((acc) => (
              <button
                key={acc.user}
                type="button"
                onClick={() => autofill(acc.user, acc.pass)}
                className="w-full text-left p-1.5 hover:bg-white border hover:border-slate-300 border-transparent rounded text-xs transition flex justify-between items-center group"
              >
                <div>
                  <span className="font-semibold text-slate-700 group-hover:text-cyan-600">{acc.name}</span>
                  <span className="text-slate-400 text-[10px] ml-1.5">({acc.role})</span>
                </div>
                <div className="font-mono text-[10px] text-slate-500 bg-slate-200/60 px-1 rounded">
                  {acc.user} / {acc.pass}
                </div>
              </button>
            ))}
          </div>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleLogin}>
          {errorCode && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-3 bg-red-50 border-l-4 border-red-500 rounded text-xs text-red-700 font-medium"
            >
              {errorCode}
            </motion.div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome de Usuário</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <User className="h-4 w-4" />
              </span>
              <input
                id="login-username-input"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                placeholder="Insira o usuário"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Senha de Acesso</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                id="login-password-input"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                placeholder="Sua senha secreta"
              />
              <button
                type="button"
                id="toggle-password-visibility"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              id="login-submit-button"
              type="submit"
              disabled={isLoggingIn}
              className="group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 shadow-md shadow-cyan-100 transition disabled:opacity-80"
            >
              {isLoggingIn ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin border-2 border-white border-t-transparent rounded-full h-4 w-4"></span>
                  Autenticando...
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <LogIn className="h-4 w-4" />
                  Entrar no Sistema
                </span>
              )}
            </button>
          </div>
        </form>

        <div className="text-center font-mono text-[10px] text-slate-400">
          <span>Ambiente de Produção Conectado • Eduque © 2026</span>
        </div>
      </motion.div>
    </div>
  );
}
