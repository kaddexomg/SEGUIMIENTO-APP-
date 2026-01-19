
import React, { useState, useEffect, useRef } from 'react';
// Added missing ArrowRight import from lucide-react
import { Send, Bot, Phone, MoreVertical, Smartphone, Sparkles, MessageSquare, CheckCheck, Calendar, Package, User as UserIcon, ArrowRight } from 'lucide-react';
import { Client, Message, WhatsAppConfig } from '../types';
import { generatePersonalizedMessage } from '../services/geminiService';
import { sendOfficialWhatsAppMessage } from '../services/whatsappApiService';

interface ChatViewProps {
  clientId: string | null;
  clients: Client[];
}

const ChatView: React.FC<ChatViewProps> = ({ clientId, clients }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [waConfig] = useState<WhatsAppConfig>({
    mode: 'redirect',
    templates: []
  });

  const activeClient = clients.find(c => c.id === clientId) || clients[0];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    setIsSending(true);

    if (waConfig.mode === 'api' && waConfig.accessToken) {
      const success = await sendOfficialWhatsAppMessage(
        waConfig,
        activeClient.phone,
        'bienvenida_movistar',
        [activeClient.name, activeClient.equipment]
      );
      if (!success) alert('Error en API oficial.');
    } else {
      const phone = activeClient.phone.replace(/\D/g, '');
      const waUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(inputValue)}`;
      window.open(waUrl, '_blank');
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      clientId: activeClient.id,
      text: inputValue,
      timestamp: new Date().toISOString(),
      sender: 'user',
      type: 'whatsapp'
    };
    
    setMessages([...messages, newMessage]);
    setInputValue('');
    setIsSending(false);
  };

  const generateAIPrompt = async (stage: 1 | 2 | 3) => {
    setIsGenerating(true);
    const msg = await generatePersonalizedMessage(activeClient, stage);
    setInputValue(msg);
    setIsGenerating(false);
  };

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col md:flex-row gap-6 animate-in fade-in duration-500">
      {/* Principal Chat */}
      <div className="flex-1 bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col overflow-hidden relative">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-movistar-blue font-black shadow-inner">
              {activeClient.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-black text-slate-800 tracking-tight">{activeClient.name}</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{activeClient.phone}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-movistar-blue rounded-2xl transition-all"><Phone size={20} /></button>
            <button className="p-3 text-slate-400 hover:bg-slate-50 rounded-2xl transition-all"><MoreVertical size={20} /></button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
              <div className="w-20 h-20 bg-white rounded-[2rem] shadow-xl flex items-center justify-center text-movistar-blue">
                <Bot size={40} />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-black text-slate-800 tracking-tight">Asistente IA Movistar</h4>
                <p className="text-sm text-slate-400 max-w-xs mx-auto font-medium">Utiliza los botones de la derecha para que la IA genere un mensaje optimizado con los datos de tu Sheet.</p>
              </div>
            </div>
          )}
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-[1.5rem] px-5 py-4 shadow-sm relative group ${
                msg.sender === 'user' 
                  ? 'bg-movistar-blue text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <div className="flex items-center justify-end mt-2 gap-2 opacity-60">
                   <p className="text-[9px] font-bold uppercase tracking-widest">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <CheckCheck size={12} />
                </div>
              </div>
            </div>
          ))}
          {isGenerating && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-100 rounded-[1.5rem] px-5 py-3 flex items-center gap-3 shadow-sm">
                <div className="flex gap-1.5">
                    <span className="w-2 h-2 bg-movistar-blue rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-movistar-blue rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-movistar-blue rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
                <span className="text-[10px] font-black text-movistar-blue uppercase tracking-widest">Generando Estrategia...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-white">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <textarea 
                placeholder="IA generará el mensaje aquí..." 
                className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-movistar-blue outline-none transition-all resize-none h-14 font-medium"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>
            <button 
              onClick={handleSend}
              disabled={isSending || !inputValue}
              className={`w-14 h-14 bg-movistar-blue text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all disabled:opacity-30 disabled:hover:scale-100`}
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Info Panel & AI Controls */}
      <div className="w-full md:w-96 space-y-6">
        {/* Context Information */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-lg">
          <h3 className="text-xs font-black text-slate-800 mb-5 flex items-center gap-2 uppercase tracking-[0.2em]">
            <Smartphone size={16} className="text-movistar-blue" /> Info del Lead
          </h3>
          <div className="space-y-4">
            <InfoRow icon={<UserIcon size={14}/>} label="Cliente" value={activeClient.name} />
            <InfoRow icon={<Package size={14}/>} label="Promoción" value={activeClient.equipment} color="text-movistar-blue" />
            <InfoRow icon={<Calendar size={14}/>} label="Fecha de Cita" value={activeClient.deadline} color="text-orange-500" />
          </div>
        </div>

        {/* AI Triggers */}
        <div className="bg-slate-900 text-white p-7 rounded-[2rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-movistar-blue/20 rounded-full blur-3xl group-hover:bg-movistar-blue/30 transition-colors"></div>
          <h3 className="text-[10px] font-black mb-6 flex items-center gap-2 uppercase tracking-[0.3em] opacity-70">
            <Sparkles size={14} className="text-movistar-blue" /> Asistente Gemini
          </h3>
          <div className="grid grid-cols-1 gap-3">
            <AIActionBtn 
              onClick={() => generateAIPrompt(1)} 
              title="Bienvenida IA" 
              desc="Primer contacto y equipo" 
              color="border-blue-500/30"
            />
            <AIActionBtn 
              onClick={() => generateAIPrompt(2)} 
              title="Recordatorio IA" 
              desc="Confirmación de cita" 
              color="border-orange-500/30"
            />
            <AIActionBtn 
              onClick={() => generateAIPrompt(3)} 
              title="Post-Venta IA" 
              desc="Encuesta de satisfacción" 
              color="border-green-500/30"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoRow: React.FC<{ icon: React.ReactNode, label: string, value: string, color?: string }> = ({ icon, label, value, color }) => (
  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
    <div className="flex items-center gap-2">
      <div className="text-slate-400">{icon}</div>
      <span className="text-[10px] font-bold text-slate-400 uppercase">{label}</span>
    </div>
    <span className={`text-xs font-black ${color || 'text-slate-700'} truncate max-w-[140px]`}>{value}</span>
  </div>
);

const AIActionBtn: React.FC<{ onClick: () => void, title: string, desc: string, color: string }> = ({ onClick, title, desc, color }) => (
  <button 
    onClick={onClick}
    className={`w-full text-left p-4 rounded-2xl border ${color} bg-white/5 hover:bg-white/10 transition-all group`}
  >
    <div className="flex justify-between items-center mb-1">
      <span className="text-xs font-black tracking-tight">{title}</span>
      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
    </div>
    <p className="text-[9px] text-slate-400 font-medium">{desc}</p>
  </button>
);

export default ChatView;
