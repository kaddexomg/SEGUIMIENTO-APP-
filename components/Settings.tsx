
import React, { useState } from 'react';
import { Database, MessageSquare, Shield, Bell, HelpCircle, Save, Check, RefreshCw, ExternalLink, Key, Smartphone, Layers, Plus, Trash2 } from 'lucide-react';
import { WhatsAppConfig, WhatsAppTemplate } from '../types';

const Settings: React.FC = () => {
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'sheets' | 'whatsapp' | 'security'>('sheets');
  const [waMode, setWaMode] = useState<'redirect' | 'api'>('redirect');
  
  const SPREADSHEET_ID = '1G-gdOtzreHCknpYdB-jnZluAnfYO1IYGJUZ6KsLzWg0';

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Centro de Configuración</h2>
          <p className="text-slate-500">Gestión de integraciones críticas y APIs oficiales</p>
        </div>
        <button 
          onClick={handleSave}
          className="px-6 py-2 bg-movistar-blue text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 flex items-center gap-2 hover:bg-blue-600 transition-all"
        >
          {saveSuccess ? <Check size={18} /> : <Save size={18} />}
          {saveSuccess ? 'Guardado' : 'Guardar Cambios'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Navigation */}
        <aside className="space-y-2">
          <SettingsNavItem 
            icon={<Database size={18} />} 
            label="Google Sheets" 
            active={activeTab === 'sheets'} 
            onClick={() => setActiveTab('sheets')} 
          />
          <SettingsNavItem 
            icon={<MessageSquare size={18} />} 
            label="WhatsApp Business" 
            active={activeTab === 'whatsapp'} 
            onClick={() => setActiveTab('whatsapp')} 
          />
          <SettingsNavItem 
            icon={<Shield size={18} />} 
            label="Seguridad & IA" 
            active={activeTab === 'security'} 
            onClick={() => setActiveTab('security')} 
          />
        </aside>

        {/* Content Area */}
        <main className="md:col-span-3 space-y-6">
          {activeTab === 'sheets' && (
            <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in duration-300">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Database size={20} className="text-movistar-blue" /> Google Sheets API
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Spreadsheet ID</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      readOnly
                      value={SPREADSHEET_ID} 
                      className="flex-1 bg-slate-50 border-slate-200 border rounded-xl px-4 py-3 text-xs font-mono text-slate-600 outline-none"
                    />
                    <a 
                      href={`https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex items-center gap-3">
                   <div className="p-2 bg-blue-100 text-movistar-blue rounded-lg"><RefreshCw size={20} /></div>
                   <div>
                     <p className="text-sm font-bold text-slate-800">Sincronización Automática Activa</p>
                     <p className="text-xs text-slate-500">Los datos se refrescan cada vez que el usuario inicia sesión.</p>
                   </div>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'whatsapp' && (
            <div className="space-y-6 animate-in slide-in-from-right duration-300">
              {/* WhatsApp Config Mode */}
              <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <MessageSquare size={20} className="text-movistar-green" /> WhatsApp Business Cloud API
                  </h3>
                  <div className="flex bg-slate-100 p-1 rounded-xl">
                    <button 
                      onClick={() => setWaMode('redirect')}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${waMode === 'redirect' ? 'bg-white text-movistar-blue shadow-sm' : 'text-slate-500'}`}
                    >
                      Redirección
                    </button>
                    <button 
                      onClick={() => setWaMode('api')}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${waMode === 'api' ? 'bg-white text-movistar-blue shadow-sm' : 'text-slate-500'}`}
                    >
                      API Oficial
                    </button>
                  </div>
                </div>

                {waMode === 'api' ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Phone Number ID</label>
                        <div className="relative">
                          <Smartphone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                          <input type="text" placeholder="Ej: 1029384756..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-movistar-blue outline-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2">WABA Account ID</label>
                        <div className="relative">
                          <Layers size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                          <input type="text" placeholder="Ej: 5647382910..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-movistar-blue outline-none" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Access Token (Permanent)</label>
                      <div className="relative">
                        <Key size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                        <input type="password" placeholder="EAAW..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-movistar-blue outline-none" />
                      </div>
                    </div>
                    <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl flex items-start gap-3">
                      <HelpCircle size={20} className="text-orange-500 mt-0.5 shrink-0" />
                      <p className="text-[11px] text-orange-800 leading-relaxed">
                        Para obtener estas credenciales, crea una aplicación de tipo <strong>Business</strong> en <a href="https://developers.facebook.com" className="font-bold underline">developers.facebook.com</a> y añade el producto WhatsApp.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                    <MessageSquare size={48} className="text-slate-300 mx-auto mb-4" />
                    <h4 className="font-bold text-slate-700">Modo Enlace Directo (Gratis)</h4>
                    <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">
                      La aplicación generará un enlace que abrirá tu WhatsApp personal o Business para enviar el mensaje manualmente sin necesidad de API de pago.
                    </p>
                  </div>
                )}
              </section>

              {/* Templates Section */}
              <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-800">Plantillas de Mensajes</h3>
                  <button className="p-2 bg-movistar-blue text-white rounded-lg hover:bg-blue-600 transition-all">
                    <Plus size={18} />
                  </button>
                </div>

                <div className="space-y-3">
                  <TemplateRow name="bienvenida_movistar" category="UTILITY" status="Approved" />
                  <TemplateRow name="recordatorio_portabilidad" category="MARKETING" status="Approved" />
                  <TemplateRow name="soporte_post_retiro" category="UTILITY" status="Pending" />
                </div>
              </section>
            </div>
          )}

          {activeTab === 'security' && (
            <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-in slide-in-from-right duration-300">
               <h3 className="text-lg font-bold text-slate-800 mb-6">Seguridad & IA Gemini</h3>
               <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div>
                      <p className="text-sm font-bold text-slate-800">Cifrado de Tokens</p>
                      <p className="text-xs text-slate-500">Tus tokens se almacenan de forma segura en el navegador.</p>
                    </div>
                    <div className="w-12 h-6 bg-movistar-green rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
               </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

const SettingsNavItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active 
        ? 'bg-movistar-blue text-white shadow-lg shadow-blue-500/20 font-bold' 
        : 'text-slate-500 hover:bg-slate-100 font-medium'
    }`}
  >
    {icon}
    <span className="text-sm">{label}</span>
  </button>
);

const TemplateRow: React.FC<{ name: string, category: string, status: string }> = ({ name, category, status }) => (
  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-movistar-blue/30 transition-all cursor-pointer group">
    <div className="flex items-center gap-3">
      <div className={`w-2 h-2 rounded-full ${status === 'Approved' ? 'bg-green-500' : 'bg-orange-400'}`}></div>
      <div>
        <p className="text-sm font-bold text-slate-700">{name}</p>
        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{category}</p>
      </div>
    </div>
    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-1.5 text-slate-400 hover:text-red-500"><Trash2 size={16} /></button>
    </div>
  </div>
);

export default Settings;
