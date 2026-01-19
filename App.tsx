
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import ClientList from './components/ClientList';
import ChatView from './components/ChatView';
import Settings from './components/Settings';
import Login from './components/Login';
// Fix: Import Database icon from lucide-react
import { LayoutDashboard, Users, MessageSquare, Settings as SettingsIcon, Bell, RefreshCw, Database } from 'lucide-react';
import { Client } from './types';
import { fetchSheetData } from './services/googleSheetsService';

const App: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'clients' | 'chat' | 'settings'>('dashboard');
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'clients', label: 'Ventas Sheets', icon: Users },
    { id: 'chat', label: 'Seguimiento', icon: MessageSquare },
    { id: 'settings', label: 'Configuración', icon: SettingsIcon },
  ];

  const syncData = async (token: string) => {
    setIsLoading(true);
    try {
      const data = await fetchSheetData(token);
      setClients(data);
    } catch (error) {
      console.error("Sync failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConnectionSuccess = (token: string) => {
    setAccessToken(token);
    setIsConnected(true);
    syncData(token);
  };

  const handleClientSelect = (id: string) => {
    setSelectedClientId(id);
    setCurrentTab('chat');
  };

  if (!isConnected) {
    return <Login onLoginSuccess={handleConnectionSuccess} />;
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 movistar-blue rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-black text-2xl">M</span>
          </div>
          <div>
            <h1 className="text-lg font-black text-slate-800 tracking-tight">PORTABILITY <span className="text-movistar-blue">PRO</span></h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Tracking System v2.0</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => accessToken && syncData(accessToken)}
            className={`flex items-center gap-2 px-3 py-1.5 bg-slate-50 text-slate-600 rounded-xl border border-slate-200 text-xs font-bold transition-all hover:bg-slate-100 active:scale-95 ${isLoading ? 'opacity-50' : ''}`}
            title="Sincronizar ahora"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Sincronizar</span>
          </button>
          <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
          <button className="p-2 text-slate-400 hover:text-movistar-blue relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {isLoading && clients.length === 0 ? (
            <div className="h-[60vh] flex flex-col items-center justify-center space-y-6">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-movistar-blue border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center">
                     <Database size={16} className="text-movistar-blue" />
                   </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-800">Sincronizando con Google Sheets...</p>
                <p className="text-sm text-slate-500">Estamos obteniendo tu base de datos de ventas.</p>
              </div>
            </div>
          ) : (
            <>
              {currentTab === 'dashboard' && <Dashboard clients={clients} />}
              {currentTab === 'clients' && <ClientList clients={clients} onSelectClient={handleClientSelect} />}
              {currentTab === 'chat' && <ChatView clientId={selectedClientId} clients={clients} />}
              {currentTab === 'settings' && <Settings />}
            </>
          )}
        </div>
      </main>

      {/* Mobile-First Floating Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md px-4 py-3 rounded-[2rem] flex items-center gap-2 shadow-2xl z-30 md:left-auto md:right-8 md:bottom-8 md:translate-x-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300 ${
                isActive 
                  ? 'bg-movistar-blue text-white shadow-lg shadow-blue-500/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon size={isActive ? 20 : 18} />
              {isActive && <span className="text-xs font-bold whitespace-nowrap">{tab.label}</span>}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default App;
