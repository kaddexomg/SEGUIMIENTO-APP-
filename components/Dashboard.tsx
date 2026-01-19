
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
// Fix: Import Bot icon from lucide-react
import { TrendingUp, Users, AlertCircle, MessageSquare, CheckCircle, ArrowRight, Smartphone, DollarSign, Bot } from 'lucide-react';
import { Client, PortabilityStatus } from '../types';

const Dashboard: React.FC<{ clients: Client[] }> = ({ clients }) => {
  const atRiskCount = clients.filter(c => c.status === PortabilityStatus.AT_RISK).length;
  const completedCount = clients.filter(c => c.status === PortabilityStatus.COMPLETED).length;
  const totalAmount = clients.reduce((acc, curr) => acc + curr.amount, 0);
  
  // Datos simulados para el gráfico basados en el volumen real de clientes
  const chartData = [
    { name: 'Lun', sales: Math.floor(clients.length * 0.2), completed: Math.floor(completedCount * 0.1) },
    { name: 'Mar', sales: Math.floor(clients.length * 0.3), completed: Math.floor(completedCount * 0.2) },
    { name: 'Mie', sales: Math.floor(clients.length * 0.5), completed: Math.floor(completedCount * 0.4) },
    { name: 'Jue', sales: Math.floor(clients.length * 0.7), completed: Math.floor(completedCount * 0.6) },
    { name: 'Vie', sales: clients.length, completed: completedCount },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Métricas en Vivo</h2>
          <p className="text-slate-500 font-medium">Visualización de datos de tu Google Sheet</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-2 h-2 bg-movistar-green rounded-full animate-pulse"></div>
            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Sincronización OK</span>
          </div>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<DollarSign size={20} />} 
          label="Volumen de Ventas" 
          value={`$${totalAmount.toLocaleString()}`} 
          trend="+12%" 
          color="bg-blue-500" 
        />
        <StatCard 
          icon={<AlertCircle size={20} />} 
          label="Casos en Riesgo" 
          value={atRiskCount.toString()} 
          trend="Alerta" 
          color="bg-red-500" 
          urgent={atRiskCount > 0} 
        />
        <StatCard 
          icon={<Users size={20} />} 
          label="Total Portabilidades" 
          value={clients.length.toString()} 
          trend="Sync" 
          color="bg-slate-900" 
        />
        <StatCard 
          icon={<CheckCircle size={20} />} 
          label="Completadas" 
          value={completedCount.toString()} 
          trend="Success" 
          color="bg-movistar-green" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-8">Tendencia de Portabilidad</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#019DF4" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#019DF4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#019DF4" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="completed" stroke="#5BC500" strokeWidth={4} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Center */}
        <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden flex flex-col justify-between">
           <div className="absolute top-0 right-0 w-48 h-48 bg-movistar-blue/20 blur-[80px] -mr-24 -mt-24 rounded-full"></div>
           <div>
             <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
               <Bot className="text-movistar-blue" /> IA Task Manager
             </h3>
             <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                   <p className="text-xs font-bold text-movistar-blue uppercase mb-1">Próxima Acción</p>
                   <p className="text-sm font-medium">Enviar recordatorio a {atRiskCount} clientes en riesgo de pérdida.</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                   <p className="text-xs font-bold text-movistar-green uppercase mb-1">Optimización</p>
                   <p className="text-sm font-medium">La tasa de retiro aumentó 4% tras sincronizar Sheets hoy.</p>
                </div>
             </div>
           </div>
           <button className="w-full mt-8 py-4 bg-movistar-blue text-white rounded-2xl font-bold shadow-lg shadow-blue-500/40 hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
             Empezar Seguimiento <ArrowRight size={18} />
           </button>
        </div>
      </div>

      {/* Critical Items Table (Simplified) */}
      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8">
         <h3 className="text-xl font-bold text-slate-800 mb-6">Alertas Críticas de la Hoja</h3>
         <div className="space-y-4">
            {clients.filter(c => c.status === PortabilityStatus.AT_RISK).slice(0, 3).map(client => (
              <div key={client.id} className="flex items-center justify-between p-4 bg-red-50/50 rounded-2xl border border-red-100/50">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-black text-lg">
                      {client.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{client.name}</p>
                      <p className="text-xs text-slate-500">Límite: {client.deadline} • {client.equipment}</p>
                    </div>
                 </div>
                 <button className="p-3 bg-white text-movistar-blue rounded-xl shadow-sm border border-slate-100 hover:scale-110 transition-transform">
                    <MessageSquare size={20} />
                 </button>
              </div>
            ))}
            {atRiskCount === 0 && (
              <div className="text-center py-10">
                <CheckCircle size={48} className="mx-auto text-movistar-green mb-4 opacity-20" />
                <p className="text-slate-500 font-medium">No hay alertas críticas en tu Spreadsheet.</p>
              </div>
            )}
         </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, trend: string, color: string, urgent?: boolean }> = ({ icon, label, value, trend, color, urgent }) => (
  <div className={`bg-white p-6 rounded-[2rem] border-2 transition-all hover:border-movistar-blue/30 ${urgent ? 'border-red-100 bg-red-50/20' : 'border-slate-100'} shadow-sm relative group overflow-hidden`}>
    <div className={`w-12 h-12 ${color} text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-black/5`}>
      {icon}
    </div>
    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <div className="flex items-baseline justify-between">
      <h4 className="text-2xl font-black text-slate-800">{value}</h4>
      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${urgent ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{trend}</span>
    </div>
  </div>
);

const RecommendationItem: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="flex gap-3 items-start group cursor-pointer p-2 -m-2 rounded-xl hover:bg-slate-50 transition-colors">
    <div className="mt-1">{icon}</div>
    <div>
      <h5 className="text-sm font-bold text-slate-800 group-hover:text-movistar-blue transition-colors">{title}</h5>
      <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default Dashboard;
