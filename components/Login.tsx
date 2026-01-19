
import React, { useState, useEffect } from 'react';
import { Database, ShieldCheck, Lock, User, ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (token: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<'auth' | 'sync'>('auth');
  const [userId, setUserId] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  const handleLocalAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (userId === 'EVT123' && pin === '280105') {
      setStep('sync');
      setError('');
    } else {
      setError('Credenciales de seguridad incorrectas');
    }
  };

  useEffect(() => {
    if (step === 'sync') {
      try {
        // @ts-ignore
        const client = google.accounts.oauth2.initTokenClient({
          client_id: 'TU_CLIENT_ID_DE_GOOGLE.apps.googleusercontent.com',
          scope: 'https://www.googleapis.com/auth/spreadsheets.readonly',
          callback: (response: any) => {
            if (response.access_token) {
              setIsSyncing(true);
              setTimeout(() => {
                sessionStorage.setItem('google_token', response.access_token);
                onLoginSuccess(response.access_token);
              }, 1500);
            }
          },
        });

        const connectBtn = document.getElementById('google-connect-btn');
        if (connectBtn) {
          connectBtn.onclick = () => client.requestAccessToken();
        }
      } catch (e) {
        console.error("GSI Error:", e);
      }
    }
  }, [step, onLoginSuccess]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden transition-all duration-500 transform">
        {/* Header con Branding Movistar */}
        <div className="bg-movistar-blue p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse"></div>
          <div className="w-20 h-20 bg-white rounded-3xl mx-auto flex items-center justify-center shadow-2xl mb-6 transform hover:scale-110 transition-transform duration-500">
            <span className="text-movistar-blue text-4xl font-black">M</span>
          </div>
          <h1 className="text-2xl font-black tracking-tighter uppercase">Movistar Pro v2.0</h1>
          <p className="text-blue-100 text-xs mt-2 font-bold opacity-80 tracking-widest uppercase">Sistema de Seguimiento Elite</p>
        </div>
        
        <div className="p-10 space-y-8">
          {step === 'auth' ? (
            <form onSubmit={handleLocalAuth} className="space-y-5 animate-in slide-in-from-bottom duration-500">
              <div className="text-center mb-2">
                <h2 className="text-xl font-bold text-slate-800">Acceso de Seguridad</h2>
                <p className="text-slate-400 text-xs mt-1">Ingresa tus credenciales corporativas</p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Usuario Único" 
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-movistar-blue outline-none transition-all font-bold text-slate-700"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password" 
                    placeholder="PIN de Seguridad" 
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-movistar-blue outline-none transition-all font-bold text-slate-700 tracking-widest"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-500 text-[10px] font-bold text-center flex items-center justify-center gap-2">
                  <ShieldCheck size={14} /> {error}
                </div>
              )}

              <button 
                type="submit"
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-3 group"
              >
                Verificar Identidad
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          ) : (
            <div className="space-y-6 animate-in zoom-in duration-500 text-center">
              <div className="w-16 h-16 bg-green-100 text-movistar-green rounded-full mx-auto flex items-center justify-center mb-2">
                <CheckCircle2 size={32} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">Identidad Confirmada</h2>
                <p className="text-slate-400 text-xs mt-1">Sincroniza con Google Sheets para continuar</p>
              </div>

              <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 text-left flex items-start gap-4">
                <Database className="text-movistar-blue shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-[11px] font-bold text-slate-800 uppercase tracking-tighter">Spreadsheet Vinculado</p>
                  <p className="text-[10px] text-slate-500 leading-relaxed">Conectando con ID: 1G-gdOtzreHCknpYdB...</p>
                </div>
              </div>

              <button 
                id="google-connect-btn"
                disabled={isSyncing}
                className="w-full flex items-center justify-center gap-3 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-lg active:scale-95 disabled:opacity-50"
              >
                {isSyncing ? (
                   <RefreshCw size={20} className="animate-spin text-movistar-blue" />
                ) : (
                  <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5" />
                )}
                {isSyncing ? 'Sincronizando...' : 'Conectar Google Sheets'}
              </button>
            </div>
          )}
        </div>
        
        <div className="p-6 bg-slate-50 border-t border-slate-100">
           <p className="text-[9px] text-slate-400 leading-relaxed text-center font-medium uppercase tracking-widest">
             Movistar Enterprise Data Protection • 2024
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
