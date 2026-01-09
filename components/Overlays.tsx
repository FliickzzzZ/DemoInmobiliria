
import React, { useState, useEffect, useRef } from 'react';
import { X, User, MapPin, Mail, Shield, Bell, Moon, LogOut, Check, Plus, UploadCloud, Sun, Send, MessageSquare, Sparkles, Bot } from 'lucide-react';
import { NotificationItem, UserProfile, Lead, Property } from '../types';
import { GoogleGenAI } from "@google/genai";
import { REVENUE_DATA } from '../constants';

interface ModalBaseProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const ModalBase: React.FC<ModalBaseProps> = ({ onClose, title, children }) => (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
    <div className="bg-white dark:bg-galaxy-card rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto border dark:border-galaxy-border flex flex-col">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-galaxy-border flex justify-between items-center bg-slate-50/50 dark:bg-galaxy-card sticky top-0 z-10 shrink-0">
        <h3 className="font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
            {title}
        </h3>
        <button onClick={onClose} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
          <X size={20} className="text-slate-500 dark:text-slate-400" />
        </button>
      </div>
      <div className="p-6 flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  </div>
);

// --- AI Assistant Modal ---
interface AiAssistantModalProps {
    onClose: () => void;
    leads: Lead[];
    properties: Property[];
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ onClose, leads, properties }) => {
    // Reset Initial Message
    const [messages, setMessages] = useState([
        { id: 1, text: "Conectado a la base de datos de Databrain. ¿Qué necesitas saber?", sender: 'ai', time: 'Ahora' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'me', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            // 1. Preparar datos reales para el contexto
            const potentialLeads = leads.filter(l => l.category === 'Viable').map(l => `- ${l.name} (${l.budget.toLocaleString()}€, ${l.notes})`).join('\n');
            const complexLeads = leads.filter(l => l.category === 'Complejo').map(l => `- ${l.name} (${l.notes})`).join('\n');
            const propertiesList = properties.map(p => `- ${p.title}: ${p.price.toLocaleString()}€ (${p.location})`).join('\n');
            const totalRevenue = REVENUE_DATA.reduce((acc, curr) => acc + curr.value, 0);

            // 2. Construir Prompt Dinámico
            const systemInstruction = `
                Eres la IA central de Databrain. Tienes acceso a los datos EN TIEMPO REAL de la agencia.
                
                [BASE DE DATOS ACTUALIZADA]
                
                >> RESUMEN FINANCIERO:
                - Ingresos acumulados (YTD): ${totalRevenue.toLocaleString()}€
                
                >> CLIENTES POTENCIALES (VIABLES):
                ${potentialLeads || "No hay clientes potenciales en este momento."}

                >> CLIENTES COMPLEJOS/SEGUIMIENTO:
                ${complexLeads || "No hay clientes en seguimiento."}

                >> INVENTARIO DE PROPIEDADES:
                ${propertiesList}
                
                [INSTRUCCIONES DE COMPORTAMIENTO]
                1. Eres un asistente ejecutivo eficiente. Sé BREVE y PRECISO.
                2. Si te preguntan por "clientes potenciales", LISTA TODOS los nombres que aparecen en la sección "CLIENTES POTENCIALES" de arriba. No omitas ninguno.
                3. Usa formato de lista con guiones para enumerar datos.
                4. Si te preguntan algo que no está en la lista de arriba, di "No tengo ese dato registrado".
                5. NO saludes exageradamente. Ve al grano.
                
                Ejemplo:
                User: "¿Qué clientes potenciales tenemos?"
                AI: 
                Aquí tienes los clientes potenciales activos:
                - [Nombre 1] ([Presupuesto])
                - [Nombre 2] ([Presupuesto])
                ... (Lista completa)
            `;

            const response = await ai.models.generateContent({
                model: 'gemini-2.0-flash-exp',
                contents: input,
                config: {
                    systemInstruction: systemInstruction,
                    temperature: 0.1, // Baja temperatura para máxima fidelidad a los datos
                }
            });

            const aiText = response.text;

            if (!aiText) {
                throw new Error("Sin respuesta generada");
            }

            setMessages(prev => [...prev, { 
                id: Date.now() + 1, 
                text: aiText, 
                sender: 'ai', 
                time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
            }]);

        } catch (error: any) {
            console.error("AI Error:", error);
            const errorText = error.message?.includes('404') 
                ? "Modelo IA ocupado, reintentando..." 
                : "Error de conexión con la base de datos.";

            setMessages(prev => [...prev, { 
                id: Date.now() + 1, 
                text: errorText, 
                sender: 'ai', 
                time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ModalBase title="Asistente Virtual (Live Data)" onClose={onClose}>
            <div className="flex flex-col h-[450px]">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`flex gap-2 max-w-[90%] ${msg.sender === 'me' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.sender === 'me' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white'}`}>
                                    {msg.sender === 'me' ? <User size={14} /> : <Bot size={14} />}
                                </div>
                                <div className={`p-3.5 rounded-2xl text-sm shadow-sm whitespace-pre-wrap font-medium ${
                                    msg.sender === 'me' 
                                        ? 'bg-indigo-600 text-white rounded-tr-none' 
                                        : 'bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-tl-none'
                                }`}>
                                    <p className="leading-relaxed">{msg.text}</p>
                                    <span className={`text-[10px] block mt-2 opacity-70 ${msg.sender === 'me' ? 'text-indigo-200' : 'text-slate-400'}`}>{msg.time}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                             <div className="flex gap-2 max-w-[85%]">
                                <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0">
                                    <Bot size={14} className="animate-pulse" />
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 shadow-sm">
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100"></span>
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200"></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef}></div>
                </div>
                <form onSubmit={handleSend} className="relative mt-auto pt-2">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ej: Lista de potenciales..."
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 pl-4 pr-14 text-sm dark:text-white outline-none focus:ring-1 focus:ring-slate-400 focus:border-slate-400 transition-all"
                        disabled={isLoading}
                    />
                    <button 
                        type="submit" 
                        disabled={isLoading || !input.trim()}
                        className="absolute right-2 top-3 p-2 bg-slate-800 text-white rounded-xl hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <Send size={16} />
                    </button>
                </form>
            </div>
        </ModalBase>
    );
};

// --- Chat Modal ---
export const ChatModal: React.FC<{ lead: Lead, onClose: () => void }> = ({ lead, onClose }) => {
    const [messages, setMessages] = useState([
        { id: 1, text: `Hola ${lead.name}, ¿en qué puedo ayudarte hoy?`, sender: 'me', time: '10:00' },
        { id: 2, text: lead.notes || "Estoy interesado en la propiedad.", sender: 'them', time: '10:05' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if(!input.trim()) return;
        setMessages([...messages, { id: Date.now(), text: input, sender: 'me', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
        setInput('');
    };

    return (
        <ModalBase title={`Chat con ${lead.name}`} onClose={onClose}>
            <div className="flex flex-col h-[400px]">
                <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2 custom-scrollbar">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'me' ? 'bg-emerald-500 text-white rounded-tr-none' : 'bg-slate-100 dark:bg-slate-800 dark:text-slate-200 rounded-tl-none'}`}>
                                <p>{msg.text}</p>
                                <span className={`text-[10px] block mt-1 opacity-70 ${msg.sender === 'me' ? 'text-emerald-100' : 'text-slate-400'}`}>{msg.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
                <form onSubmit={handleSend} className="relative">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Escribe un mensaje..."
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full py-3 pl-4 pr-12 text-sm dark:text-white outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                    <button type="submit" className="absolute right-1 top-1 p-2 bg-emerald-500 text-white rounded-full hover:bg-emerald-600 transition-colors">
                        <Send size={16} />
                    </button>
                </form>
            </div>
        </ModalBase>
    );
};

// --- Profile Modal ---
export const ProfileModal: React.FC<{ user: UserProfile, onClose: () => void }> = ({ user, onClose }) => (
  <ModalBase title="Mi Perfil" onClose={onClose}>
    <div className="flex flex-col items-center mb-6">
      <div className="w-24 h-24 rounded-full border-4 border-emerald-100 overflow-hidden mb-3">
        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
      </div>
      <h2 className="text-xl font-bold text-slate-800 dark:text-white">{user.name}</h2>
      <p className="text-emerald-600 font-medium">{user.role}</p>
    </div>
    
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
        <Mail className="text-slate-400" size={18} />
        <div className="flex-1">
          <p className="text-xs text-slate-400 font-bold uppercase">Email</p>
          <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{user.email}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
        <MapPin className="text-slate-400" size={18} />
        <div className="flex-1">
          <p className="text-xs text-slate-400 font-bold uppercase">Ubicación</p>
          <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{user.location}</p>
        </div>
      </div>
    </div>
  </ModalBase>
);

// --- Settings Modal ---
export const SettingsModal: React.FC<{ 
  onClose: () => void, 
  isDarkMode: boolean, 
  toggleDarkMode: () => void 
}> = ({ onClose, isDarkMode, toggleDarkMode }) => (
  <ModalBase title="Configuración" onClose={onClose}>
    <div className="space-y-4">
      <div className="flex items-center justify-between p-3 border border-slate-100 dark:border-galaxy-border rounded-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Bell size={18}/></div>
          <span className="font-medium text-slate-700 dark:text-slate-300">Notificaciones</span>
        </div>
        <div className="w-10 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
        </div>
      </div>
      <div className="flex items-center justify-between p-3 border border-slate-100 dark:border-galaxy-border rounded-xl">
        <div className="flex items-center gap-3">
           <div className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg">
             {isDarkMode ? <Sun size={18}/> : <Moon size={18}/>}
           </div>
           <span className="font-medium text-slate-700 dark:text-slate-300">Modo Galaxia</span>
        </div>
        <div 
          onClick={toggleDarkMode}
          className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${isDarkMode ? 'bg-indigo-500' : 'bg-slate-200'}`}
        >
           <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${isDarkMode ? 'left-5' : 'left-1'}`}></div>
        </div>
      </div>
    </div>

    <button className="w-full mt-6 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/50 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
      <LogOut size={18} /> Cerrar Sesión
    </button>
  </ModalBase>
);

// --- Notifications Modal ---
export const NotificationsModal: React.FC<{ 
  notifications: NotificationItem[], 
  onClose: () => void,
  onMarkRead: (id: number) => void 
}> = ({ notifications, onClose, onMarkRead }) => (
  <ModalBase title="Notificaciones" onClose={onClose}>
    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
      {notifications.length === 0 ? (
         <div className="text-center py-8 text-slate-400">
           <Bell size={32} className="mx-auto mb-2 opacity-50"/>
           <p>No tienes notificaciones</p>
         </div>
      ) : (
        notifications.map(notif => (
          <div key={notif.id} className={`p-3 rounded-xl border ${notif.read ? 'bg-white dark:bg-galaxy-card border-slate-100 dark:border-galaxy-border' : 'bg-emerald-50/50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-900/50'} transition-all`}>
            <div className="flex justify-between items-start mb-1">
              <h4 className={`text-sm font-semibold ${notif.read ? 'text-slate-600 dark:text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>{notif.title}</h4>
              {!notif.read && (
                <button onClick={() => onMarkRead(notif.id)} className="text-emerald-600 hover:bg-emerald-100 p-1 rounded-full" title="Marcar como leída">
                  <Check size={14} />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${notif.type === 'success' ? 'bg-emerald-500' : notif.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`}></span>
              <p className="text-xs text-slate-400">{notif.time}</p>
            </div>
          </div>
        ))
      )}
    </div>
  </ModalBase>
);

// --- Add Property Modal ---
export const AddPropertyModal: React.FC<{ onClose: () => void, onAdd: (p: any) => void }> = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({ title: '', price: '', location: '', beds: '', baths: '', sqft: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      title: formData.title,
      price: Number(formData.price),
      location: formData.location,
      beds: Number(formData.beds),
      baths: Number(formData.baths),
      sqft: Number(formData.sqft),
      type: 'Residencial',
      status: 'Venta',
      image: 'https://images.unsplash.com/photo-1600596542815-2495db9a9cf6?auto=format&fit=crop&q=80&w=600',
      agent: { name: 'Agente', phone: '000', image: '' }
    });
    onClose();
  };

  return (
    <ModalBase title="Añadir Propiedad" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Título</label>
          <input required type="text" className="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white rounded-xl border border-slate-200 outline-none focus:border-emerald-500" 
            value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="Ej: Villa Sunset" />
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Precio ($)</label>
            <input required type="number" className="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white rounded-xl border border-slate-200 outline-none focus:border-emerald-500" 
              value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
          </div>
           <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Ubicación</label>
            <input required type="text" className="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white rounded-xl border border-slate-200 outline-none focus:border-emerald-500" 
              value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
           <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Camas</label>
            <input required type="number" className="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white rounded-xl border border-slate-200 outline-none focus:border-emerald-500" 
              value={formData.beds} onChange={e => setFormData({...formData, beds: e.target.value})} />
          </div>
           <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Baños</label>
            <input required type="number" className="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white rounded-xl border border-slate-200 outline-none focus:border-emerald-500" 
              value={formData.baths} onChange={e => setFormData({...formData, baths: e.target.value})} />
          </div>
           <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Sqft</label>
            <input required type="number" className="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white rounded-xl border border-slate-200 outline-none focus:border-emerald-500" 
              value={formData.sqft} onChange={e => setFormData({...formData, sqft: e.target.value})} />
          </div>
        </div>
        
        <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <UploadCloud size={32} className="mb-2"/>
            <span className="text-xs font-bold">Subir Imagen Principal</span>
        </div>

        <button type="submit" className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-colors flex justify-center items-center gap-2 mt-4">
          <Plus size={18}/> Guardar Propiedad
        </button>
      </form>
    </ModalBase>
  );
};
