
import React from 'react';
import { StatCard } from './StatCard';
import { StatusChart, RevenueChart } from './DashboardCharts';
import { ArrowUpRight, Phone, Mail, Calendar, Clock, CheckCircle2, MoreHorizontal, TrendingUp } from 'lucide-react';
import { Property, Lead, KPI } from '../types';

interface DashboardProps {
  searchTerm: string;
  properties: Property[];
  leads: Lead[];
  onLeadClick: (lead: Lead) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ searchTerm, properties, leads, onLeadClick }) => {
  
  // Create specific KPIs for Leads based on current data
  const leadKPIs: KPI[] = [
    { title: 'Total Leads', value: leads.length, trend: 0, iconType: 'total' },
    { title: 'Potenciales', value: leads.filter(l => l.category === 'Viable').length, trend: 12, iconType: 'viable' },
    { title: 'Complejos', value: leads.filter(l => l.category === 'Complejo').length, trend: -5, iconType: 'complex' },
    { title: 'Spam', value: leads.filter(l => l.category === 'Spam').length, trend: 0, iconType: 'spam' },
  ];

  // Logic for Ranking Table: Viable leads sorted by Budget (High to Low)
  const topLeads = leads
    .filter(l => l.category === 'Viable')
    .sort((a, b) => b.budget - a.budget)
    .slice(0, 5); // Top 5

  // Logic for AI Agenda (Mocked for Demo based on leads)
  const aiTasks = [
    { id: 1, type: 'call', text: 'Llamar a Sofía Vergara', sub: 'Confirmar visita Chalet', time: '10:30', urgency: 'high' },
    { id: 2, type: 'mail', text: 'Enviar Dossier a Carlos Ruiz', sub: 'Ático Centro Madrid', time: '11:45', urgency: 'medium' },
    { id: 3, type: 'meeting', text: 'Reunión Notaría', sub: 'Firma contrato arras', time: '16:00', urgency: 'high' },
  ];

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Resumen General</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Visión global de propiedades y leads</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="bg-white dark:bg-galaxy-card px-4 py-2.5 rounded-full text-sm font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-galaxy-border shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Sistema Online</span>
          </div>
        </div>
      </div>

      {/* SECTION 1: LEAD STATS */}
      <div className="mb-8">
         <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            Clasificación de Leads (Tiempo Real)
            <span className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 px-2 py-0.5 rounded-full font-bold">AI Active</span>
         </h2>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {leadKPIs.map((kpi, idx) => (
            <StatCard key={idx} kpi={kpi} />
            ))}
         </div>
      </div>

      {/* SECTION 2: CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 h-auto lg:h-96">
        <div className="lg:col-span-1 h-96 lg:h-full">
          <StatusChart />
        </div>
        <div className="lg:col-span-2 h-96 lg:h-full">
          <RevenueChart />
        </div>
      </div>

      {/* SECTION 3: NEW LAYOUT (Table + AI Agenda) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* COL 1 & 2: TOP LEADS RANKING TABLE */}
        <div className="xl:col-span-2 bg-white dark:bg-galaxy-card rounded-3xl border border-slate-100 dark:border-galaxy-border shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-lg text-slate-800 dark:text-white">Top Leads Prioritarios</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Ordenados por viabilidad y presupuesto</p>
                </div>
                <button className="text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:underline flex items-center gap-1">
                    Ver Todos <ArrowUpRight size={14}/>
                </button>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800/50">
                        <tr className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                            <th className="px-6 py-4">#</th>
                            <th className="px-6 py-4">Cliente</th>
                            <th className="px-6 py-4">Presupuesto</th>
                            <th className="px-6 py-4">Probabilidad Cierre (IA)</th>
                            <th className="px-6 py-4 text-right">Acción</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                        {topLeads.map((lead, index) => {
                            // Mock AI Probability calculation for visual demo
                            const probability = Math.min(95, 60 + (lead.budget > 500000 ? 20 : 0) + (lead.phone ? 10 : 0));
                            
                            return (
                                <tr 
                                    key={lead.id} 
                                    onClick={() => onLeadClick(lead)}
                                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer"
                                >
                                    <td className="px-6 py-4 text-sm font-bold text-slate-400">{index + 1}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img 
                                                src={lead.avatar || `https://ui-avatars.com/api/?name=${lead.name}&background=random`} 
                                                className="w-8 h-8 rounded-full bg-slate-200" 
                                                alt=""
                                            />
                                            <div>
                                                <p className="text-sm font-bold text-slate-800 dark:text-white">{lead.name}</p>
                                                <p className="text-[10px] text-slate-500">{lead.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-700 dark:text-slate-200 text-sm">
                                            €{lead.budget.toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="w-full max-w-[140px]">
                                            <div className="flex justify-between text-[10px] mb-1 font-bold text-slate-500">
                                                <span>{probability}%</span>
                                                <span className="text-emerald-500">Alta</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-emerald-500 rounded-full" 
                                                    style={{ width: `${probability}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        {topLeads.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-slate-400 text-sm">
                                    No hay leads cualificados disponibles.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>

        {/* COL 3: AI SMART AGENDA (The "Something Else") */}
        <div className="xl:col-span-1 bg-gradient-to-b from-indigo-900 to-slate-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden border border-indigo-800">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -mr-16 -mt-16"></div>
            
            <div className="relative z-10 flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        Agenda Inteligente
                        <TrendingUp size={16} className="text-emerald-400"/>
                    </h3>
                    <p className="text-xs text-indigo-200">Próximas acciones recomendadas por IA</p>
                </div>
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                    <Calendar size={18} className="text-white"/>
                </div>
            </div>

            <div className="relative z-10 space-y-4">
                {aiTasks.map((task, i) => (
                    <div key={task.id} className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/5 hover:bg-white/15 transition-colors cursor-pointer group">
                        <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg shrink-0 ${task.type === 'call' ? 'bg-emerald-500/20 text-emerald-400' : task.type === 'mail' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                                {task.type === 'call' && <Phone size={16}/>}
                                {task.type === 'mail' && <Mail size={16}/>}
                                {task.type === 'meeting' && <CheckCircle2 size={16}/>}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-bold text-white truncate group-hover:text-emerald-300 transition-colors">{task.text}</h4>
                                <p className="text-xs text-indigo-200 truncate">{task.sub}</p>
                            </div>
                            <div className="text-right shrink-0">
                                <div className="flex items-center gap-1 text-xs font-bold text-white/80 bg-black/20 px-2 py-0.5 rounded-md">
                                    <Clock size={10}/> {task.time}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-6 py-3 bg-white text-indigo-900 rounded-xl text-sm font-bold hover:bg-indigo-50 transition-colors shadow-lg shadow-black/20">
                Sincronizar Calendario
            </button>
        </div>

      </div>

    </div>
  );
};
