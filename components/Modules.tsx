
import React from 'react';
import { 
    ResponsiveContainer, 
    AreaChart, 
    Area, 
    BarChart,
    Bar,
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';
import { TrendingUp, Users, Target, Clock } from 'lucide-react';

const REVENUE_TREND = [
  { name: 'Ene', income: 4000, leads: 24 },
  { name: 'Feb', income: 3000, leads: 13 },
  { name: 'Mar', income: 5000, leads: 45 },
  { name: 'Abr', income: 2780, leads: 39 },
  { name: 'May', income: 6890, leads: 48 },
  { name: 'Jun', income: 8390, leads: 60 },
];

const LEAD_SOURCES = [
  { name: 'Idealista', value: 45, color: '#DB2777' }, // Pink
  { name: 'Fotocasa', value: 25, color: '#6366F1' }, // Indigo
  { name: 'Referidos', value: 20, color: '#10B981' }, // Emerald
  { name: 'Web', value: 10, color: '#F59E0B' }, // Amber
];

const FUNNEL_DATA = [
  { name: 'Contactos', value: 100 },
  { name: 'Visitas', value: 45 },
  { name: 'Ofertas', value: 15 },
  { name: 'Ventas', value: 8 },
];

const KPICard = ({ title, value, sub, icon: Icon, color }: any) => (
    <div className="bg-white dark:bg-galaxy-card p-5 rounded-2xl border border-slate-100 dark:border-galaxy-border shadow-sm flex items-start justify-between">
        <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{value}</h3>
            <p className={`text-xs font-medium mt-1 ${sub.includes('+') ? 'text-emerald-500' : 'text-slate-500'}`}>{sub}</p>
        </div>
        <div className={`p-3 rounded-xl ${color} bg-opacity-20`}>
            <Icon size={20} className={color.replace('bg-', 'text-')} />
        </div>
    </div>
);

export const AnalyticsView: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="mb-8">
         <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Analíticas de Rendimiento</h1>
         <p className="text-sm text-slate-500 dark:text-slate-400">Datos actualizados al cierre de mes</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
         <KPICard 
            title="Ingresos Totales" 
            value="€128,450" 
            sub="+12.5% vs mes anterior" 
            icon={TrendingUp} 
            color="bg-emerald-100 text-emerald-600"
         />
         <KPICard 
            title="Conversión Leads" 
            value="3.2%" 
            sub="+0.4% optimización IA" 
            icon={Target} 
            color="bg-blue-100 text-blue-600"
         />
         <KPICard 
            title="Nuevos Clientes" 
            value="142" 
            sub="32 vía web directa" 
            icon={Users} 
            color="bg-violet-100 text-violet-600"
         />
         <KPICard 
            title="Tiempo Medio Venta" 
            value="45 Días" 
            sub="-5 días vs media" 
            icon={Clock} 
            color="bg-amber-100 text-amber-600"
         />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
         
         {/* Revenue Evolution */}
         <div className="lg:col-span-2 bg-white dark:bg-galaxy-card p-6 rounded-3xl border border-slate-100 dark:border-galaxy-border shadow-sm">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-800 dark:text-white">Evolución de Ingresos y Leads</h3>
             </div>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_TREND}>
                        <defs>
                            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                        <Tooltip 
                            contentStyle={{borderRadius: '12px', border: 'none', backgroundColor: '#1E293B', color: '#fff'}}
                        />
                        <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                    </AreaChart>
                </ResponsiveContainer>
             </div>
         </div>

         {/* Sales Funnel */}
         <div className="bg-white dark:bg-galaxy-card p-6 rounded-3xl border border-slate-100 dark:border-galaxy-border shadow-sm">
             <h3 className="font-bold text-slate-800 dark:text-white mb-6">Embudo de Ventas</h3>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={FUNNEL_DATA} barSize={32}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} tick={{fill: '#64748B', fontSize: 12, fontWeight: 600}} />
                        <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none', backgroundColor: '#1E293B', color: '#fff'}} />
                        <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                             {FUNNEL_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#E2E8F0' : index === 1 ? '#93C5FD' : index === 2 ? '#6366F1' : '#10B981'} />
                             ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
             </div>
         </div>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid grid-cols-1 gap-6">
          
          {/* Lead Sources - Full Width now since Agent table is removed */}
          <div className="bg-white dark:bg-galaxy-card p-6 rounded-3xl border border-slate-100 dark:border-galaxy-border shadow-sm flex flex-col md:flex-row items-center gap-8">
             <div className="flex-1 w-full h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={LEAD_SOURCES}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {LEAD_SOURCES.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{borderRadius: '8px', border: 'none', backgroundColor: '#1E293B', color: '#fff'}} />
                    </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="flex-1 space-y-4">
                 <h3 className="font-bold text-slate-800 dark:text-white mb-4">Origen de Leads</h3>
                 {LEAD_SOURCES.map((source) => (
                     <div key={source.name} className="flex justify-between items-center">
                         <div className="flex items-center gap-2">
                             <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                             <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">{source.name}</span>
                         </div>
                         <span className="text-sm font-bold text-slate-800 dark:text-white">{source.value}%</span>
                     </div>
                 ))}
             </div>
          </div>

      </div>

    </div>
  );
};
