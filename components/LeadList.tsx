
import React, { useState } from 'react';
import { Lead, LeadCategory, ViewState } from '../types';
import { Trash2, Phone, Mail, MoreHorizontal, MessageSquare, AlertCircle, CheckCircle2, Users, UserCheck, UserMinus, ShieldAlert, X, MapPin, Calendar, DollarSign, ArrowRight, Sparkles, Activity, MessageCircle } from 'lucide-react';

interface LeadListProps {
  searchTerm: string;
  leads: Lead[];
  allLeads: Lead[];
  title: string;
  categoryType: LeadCategory | 'All';
  onUpdateCategory: (id: number, category: LeadCategory) => void;
  onDeleteSpam: () => void;
  onDeleteSpecific: (ids: number[]) => void;
  onChat: (lead: Lead) => void;
  onNavigate: (view: ViewState) => void;
  selectedLead: Lead | null;
  onSelectLead: (lead: Lead | null) => void;
}

export const LeadList: React.FC<LeadListProps> = ({ 
    searchTerm, 
    leads, 
    title, 
    categoryType, 
    onDeleteSpam,
    onChat,
    onNavigate,
    selectedLead,
    onSelectLead
}) => {
  
  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const TabButton = ({ label, view, active, icon: Icon, count }: any) => (
      <button 
        onClick={() => {
            onNavigate(view);
            onSelectLead(null); // Deselect when changing tab
        }}
        className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors font-medium text-sm whitespace-nowrap
            ${active 
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-900/10' 
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }
        `}
      >
          <Icon size={16} />
          {label}
          {count > 0 && <span className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 rounded-md text-slate-500 ml-1">{count}</span>}
      </button>
  );

  // Helper to calculate AI Score
  const calculateAiScore = (lead: Lead) => {
      let score = 40; // Base Score
      
      // Budget impact
      if (lead.budget > 1000000) score += 25;
      else if (lead.budget > 500000) score += 15;
      else if (lead.budget > 200000) score += 10;
      
      // Data completeness
      if (lead.phone && lead.phone.length > 5) score += 15;
      if (lead.email) score += 5;
      
      // Category & Recency
      if (lead.category === 'Viable') score += 10;
      if (lead.lastContactDays < 7) score += 5;
      if (lead.lastContactDays > 30) score -= 10;
      
      return Math.min(99, Math.max(1, score));
  };

  const getAiSummary = (lead: Lead) => {
    if (lead.category === 'Viable') return "Cliente calificado con alta intención de compra. Presupuesto ajustado al mercado. Se recomienda contacto inmediato.";
    if (lead.category === 'Complejo') return "Cliente potencial que requiere maduración. Datos incompletos o presupuesto por definir. Sugerencia: Enviar dossier informativo.";
    if (lead.category === 'Spam') return "Detectado como correo no deseado o solicitud automatizada. No se requieren acciones.";
    return "Perfil bajo análisis automático.";
  };

  const getZone = (id: number) => {
      const zones = ['Madrid Centro', 'Barrio Salamanca', 'Pozuelo', 'Chamberí', 'Retiro', 'La Moraleja'];
      return zones[id % zones.length];
  }

  // Handle WhatsApp Click
  const openWhatsApp = (phone: string) => {
      // Remove all non-numeric characters to get clean number
      const cleanNumber = phone.replace(/\D/g, '');
      if (cleanNumber) {
          window.open(`https://wa.me/${cleanNumber}`, '_blank');
      } else {
          alert("Número de teléfono no disponible o inválido para WhatsApp.");
      }
  };

  return (
    <div className="flex gap-6 h-full animate-in fade-in duration-500 items-start">
        
        {/* MAIN CONTENT: TABLE */}
        <div className={`flex-1 bg-white dark:bg-galaxy-card rounded-3xl shadow-sm border border-slate-100 dark:border-galaxy-border overflow-hidden flex flex-col h-full transition-all duration-300 ${selectedLead ? 'hidden lg:flex' : 'flex'}`}>
        
            {/* HEADER WITH MENU TABS */}
            <div className="border-b border-slate-100 dark:border-galaxy-border shrink-0">
                <div className="p-6 pb-4">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Gestión de Leads</h2>
                    <p className="text-slate-500 text-sm">Administra y clasifica tus contactos</p>
                </div>
                
                <div className="flex items-center px-6 overflow-x-auto no-scrollbar">
                    <TabButton label="Todos" view="AllLeads" active={categoryType === 'All'} icon={Users} />
                    <TabButton label="Viables" view="LeadsViables" active={categoryType === 'Viable'} icon={CheckCircle2} />
                    <TabButton label="Complejos" view="LeadsComplejos" active={categoryType === 'Complejo'} icon={UserMinus} />
                    <TabButton label="Spam" view="Spam" active={categoryType === 'Spam'} icon={ShieldAlert} />
                </div>
            </div>

            {/* ACTION BAR */}
            <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/20 flex justify-between items-center shrink-0">
                <div className="text-sm font-bold text-slate-500">
                    Mostrando {filteredLeads.length} resultados
                </div>
                
                {categoryType === 'Spam' && leads.length > 0 && (
                    <button 
                        onClick={onDeleteSpam}
                        className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors"
                    >
                        <Trash2 size={16} /> Vaciar Spam
                    </button>
                )}
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto flex-1 custom-scrollbar">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10">
                        <tr className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                            <th className="px-6 py-4">Lead</th>
                            <th className="px-6 py-4">Contacto</th>
                            <th className="px-6 py-4">Estado</th>
                            <th className="px-6 py-4 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                        {filteredLeads.map((lead) => (
                            <tr 
                                key={lead.id} 
                                onClick={() => onSelectLead(lead)}
                                className={`cursor-pointer transition-colors group border-l-4
                                    ${selectedLead?.id === lead.id 
                                        ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-500' 
                                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/30 border-transparent'
                                    }
                                `}
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={lead.avatar} alt="" className="w-10 h-10 rounded-full bg-slate-200 object-cover" />
                                        <div>
                                            <p className={`font-bold text-sm ${selectedLead?.id === lead.id ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-800 dark:text-white'}`}>{lead.name}</p>
                                            <p className="text-xs text-slate-500">ID: #{lead.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-1">
                                        {lead.email && (
                                            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                                                <Mail size={12} className="text-slate-400"/> {lead.email}
                                            </div>
                                        )}
                                        {lead.phone && (
                                            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                                                <Phone size={12} className="text-slate-400"/> {lead.phone}
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase
                                        ${lead.category === 'Viable' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300' : lead.category === 'Spam' ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300'}
                                    `}>
                                        {lead.category === 'Viable' && <CheckCircle2 size={10}/>}
                                        {lead.category === 'Complejo' && <AlertCircle size={10}/>}
                                        {lead.category === 'Spam' && <ShieldAlert size={10}/>}
                                        {lead.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <ArrowRight size={18} className={`ml-auto transition-transform ${selectedLead?.id === lead.id ? 'text-emerald-500 translate-x-1' : 'text-slate-300'}`}/>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* DETAILS SIDE PANEL (SLIDE IN) */}
        {selectedLead && (
            <div className="w-full lg:w-[420px] shrink-0 bg-white dark:bg-galaxy-card rounded-3xl shadow-xl border border-slate-100 dark:border-galaxy-border flex flex-col h-full sticky top-0 animate-in slide-in-from-right duration-300 overflow-hidden">
                
                {/* Panel Header */}
                <div className="p-6 border-b border-slate-100 dark:border-galaxy-border flex justify-between items-start bg-slate-50/50 dark:bg-slate-800/20">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Users size={14}/> Ficha del Cliente
                    </h3>
                    <button onClick={() => onSelectLead(null)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-400">
                        <X size={18} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                    
                    {/* 1. Main Profile Info */}
                    <div className="flex flex-col items-center text-center mb-6">
                        <div className="w-24 h-24 rounded-full overflow-hidden mb-3 border-4 border-white dark:border-slate-700 shadow-lg ring-1 ring-slate-100 dark:ring-slate-800">
                            <img src={selectedLead.avatar} className="w-full h-full object-cover" alt=""/>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">{selectedLead.name}</h2>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                            <span>{selectedLead.email}</span>
                            <span>•</span>
                            <span>{selectedLead.phone || 'Sin teléfono'}</span>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                            ${selectedLead.category === 'Viable' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300' : selectedLead.category === 'Spam' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}
                        `}>
                            {selectedLead.category === 'Viable' ? 'Aprobado - Comprar' : selectedLead.category}
                        </span>
                    </div>

                    {/* 2. WhatsApp Action Button */}
                    <button 
                        onClick={() => openWhatsApp(selectedLead.phone)}
                        className="w-full mb-6 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        <MessageCircle size={20} />
                        Contactar WhatsApp
                    </button>

                    {/* 3. AI SCORE WIDGET (Hidden for Spam) */}
                    {selectedLead.category !== 'Spam' && (() => {
                        const score = calculateAiScore(selectedLead);
                        const isHigh = score > 70;
                        const isMedium = score > 40 && score <= 70;
                        
                        return (
                            <div className="mb-4 p-5 rounded-2xl bg-slate-900 dark:bg-slate-950 border border-slate-800 shadow-sm relative overflow-hidden group">
                                <div className="flex justify-between items-center relative z-10">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                            Calidad del Lead
                                        </p>
                                        <p className="text-xs text-slate-500 max-w-[200px] leading-tight">
                                            Puntuación basada en presupuesto y datos de contacto.
                                        </p>
                                    </div>
                                    <div className={`flex items-center justify-center w-12 h-12 rounded-full border-4 ${isHigh ? 'border-emerald-500 text-emerald-400' : isMedium ? 'border-amber-500 text-amber-400' : 'border-slate-600 text-slate-400'}`}>
                                        <span className="text-lg font-bold">{Math.floor(score / 10)}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })()}

                    {/* 4. AI Summary (New) */}
                    <div className="bg-indigo-50 dark:bg-indigo-900/10 p-5 rounded-2xl border border-indigo-100 dark:border-indigo-900/30 mb-4">
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles size={14} className="text-indigo-500" />
                            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-300 uppercase">Resumen IA</span>
                        </div>
                        <p className="text-sm text-indigo-900 dark:text-indigo-100 leading-snug font-medium">
                            {getAiSummary(selectedLead)}
                        </p>
                    </div>

                    {/* 5. Original Message (Renamed Notes) */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 mb-6">
                        <div className="flex items-center gap-2 mb-3">
                             <MessageSquare size={14} className="text-slate-400" />
                             <span className="text-xs font-bold text-slate-500 uppercase">Mensaje Original</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 italic pl-2 border-l-2 border-slate-200 dark:border-slate-600">
                            "{selectedLead.notes || 'Sin mensaje inicial.'}"
                        </p>
                    </div>

                    {/* 6. Stats Grid (Zone & Budget) */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                         {/* Zona */}
                         <div className="p-4 bg-slate-900 dark:bg-slate-950 rounded-2xl border border-slate-800">
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1"><MapPin size={10}/> Zona</p>
                            <p className="font-bold text-white text-sm">
                                {getZone(selectedLead.id)}
                            </p>
                         </div>
                         {/* Presupuesto */}
                         <div className="p-4 bg-slate-900 dark:bg-slate-950 rounded-2xl border border-slate-800">
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1"><DollarSign size={10}/> Presupuesto</p>
                            <p className="font-bold text-white text-sm">
                                {selectedLead.budget > 0 ? `${selectedLead.budget.toLocaleString()} €` : 'No def.'}
                            </p>
                         </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-slate-100 dark:border-galaxy-border bg-white dark:bg-galaxy-card">
                    <button className="w-full py-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-medium text-sm transition-colors border border-slate-200 dark:border-slate-700 hover:border-slate-300 rounded-xl">
                        Editar Información Completa
                    </button>
                </div>

            </div>
        )}

    </div>
  );
};
