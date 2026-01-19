
import React, { useState } from 'react';
import { Search, Filter, MessageSquare, Phone, BadgeDollarSign, Calendar, Clock, CheckSquare, Square } from 'lucide-react';
import { Client, PortabilityStatus } from '../types';

interface ClientListProps {
  clients: Client[];
  onSelectClient: (id: string) => void;
}

const ClientList: React.FC<ClientListProps> = ({ clients, onSelectClient }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClients, setSelectedClients] = useState<string[]>([]);

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  const toggleSelect = (id: string) => {
    setSelectedClients(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getStatusStyle = (status: PortabilityStatus) => {
    switch (status) {
      case PortabilityStatus.AT_RISK: return 'bg-red-50 text-red-600 border-red-100';
      case PortabilityStatus.CONFIRMED: return 'bg-green-50 text-green-600 border-green-100';
      case PortabilityStatus.COMPLETED: return 'bg-blue-50 text-blue-600 border-blue-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Seguimiento de Ventas</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Sincronizado con Google Sheets</p>
        </div>
        
        {selectedClients.length > 0 && (
          <button 
            onClick={() => onSelectClient(selectedClients[0])}
            className="px-6 py-3 bg-movistar-green text-white rounded-2xl text-sm font-black shadow-lg shadow-green-500/30 flex items-center gap-3 hover:scale-105 active:scale-95 transition-all animate-in zoom-in"
          >
            <MessageSquare size={18} /> Seguimiento Masivo ({selectedClients.length})
          </button>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
            <input 
              type="text" 
              placeholder="Buscar cliente por nombre o número..." 
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-movistar-blue outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="p-3.5 bg-slate-100 text-slate-500 rounded-2xl hover:bg-slate-200 transition-colors">
              <Filter size={20} />
            </button>
            <button className="p-3.5 bg-slate-100 text-slate-500 rounded-2xl hover:bg-slate-200 transition-colors">
              <Calendar size={20} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-[0.2em]">
                <th className="px-6 py-5 w-12"></th>
                <th className="px-6 py-5">Cliente</th>
                <th className="px-6 py-5">Promoción</th>
                <th className="px-6 py-5">Ventana de Cambio</th>
                <th className="px-6 py-5">Estado</th>
                <th className="px-6 py-5 text-center">Seguir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredClients.map((client) => {
                const isSelected = selectedClients.includes(client.id);
                return (
                  <tr key={client.id} className={`hover:bg-blue-50/30 transition-colors ${isSelected ? 'bg-blue-50/50' : ''}`}>
                    <td className="px-6 py-4">
                      <button onClick={() => toggleSelect(client.id)} className="text-movistar-blue">
                        {isSelected ? <CheckSquare size={20} /> : <Square size={20} className="text-slate-300" />}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-black text-slate-800">{client.name}</p>
                        <p className="text-xs text-slate-400 font-bold">{client.phone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <BadgeDollarSign size={16} className="text-movistar-green" />
                        <span className="text-sm font-black text-slate-700">{client.promotion}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Clock size={16} />
                        <span className="text-xs font-bold">{client.window}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-xl text-[10px] font-black border uppercase tracking-wider ${getStatusStyle(client.status)}`}>
                        {client.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => onSelectClient(client.id)}
                        className="p-3 bg-white text-movistar-blue rounded-2xl shadow-sm border border-slate-100 hover:scale-110 active:scale-95 transition-all"
                      >
                        <MessageSquare size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredClients.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-slate-400 font-bold">No se encontraron clientes en tu hoja de cálculo.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientList;
