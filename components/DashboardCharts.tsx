
import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip,
  Cell,
  CartesianGrid,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { Lead } from '../types';
import { REVENUE_DATA } from '../constants';

// --- Lead Classification Chart ---
export const CategoryDistributionChart: React.FC<{ leads: Lead[] }> = ({ leads }) => {
  const viable = leads.filter(l => l.category === 'Viable').length;
  const complex = leads.filter(l => l.category === 'Complejo').length;
  const spam = leads.filter(l => l.category === 'Spam').length;

  const data = [
    { name: 'Potenciales', value: viable, color: '#10B981' }, 
    { name: 'Complejos', value: complex, color: '#F97316' }, 
    { name: 'Spam', value: spam, color: '#EF4444' }, 
  ];

  return (
    <div className="bg-white dark:bg-galaxy-card p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-galaxy-border h-full flex flex-col transition-colors">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-bold text-lg text-slate-800 dark:text-white">Calidad de Leads</h3>
          <p className="text-xs text-slate-400">Distribución automática actual</p>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[200px]">
         <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 11, fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}} 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', backgroundColor: '#1E293B', color: '#fff'}} 
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Bar>
            </BarChart>
         </ResponsiveContainer>
      </div>
    </div>
  );
};

// --- Original Status Chart ---
const STATUS_DATA = [
  { name: 'Venta', value: 24, color: '#10B981' }, // Emerald-500
  { name: 'Alquiler', value: 12, color: '#3B82F6' }, // Blue-500
  { name: 'Vendido', value: 9, color: '#6366F1' }, // Indigo-500
];

export const StatusChart: React.FC = () => {
  return (
    <div className="bg-white dark:bg-galaxy-card p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-galaxy-border h-full flex flex-col transition-colors">
      <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-4">Estado de Propiedades</h3>
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={STATUS_DATA}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {STATUS_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip 
               contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#1E293B', color: '#fff'}}
               itemStyle={{color: '#fff', fontWeight: 'bold'}}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              formatter={(value) => <span className="text-slate-500 dark:text-slate-400 text-xs font-medium ml-1">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// --- Revenue Chart ---
export const RevenueChart: React.FC = () => {
  return (
    <div className="bg-white dark:bg-galaxy-card p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-galaxy-border h-full flex flex-col transition-colors">
       <div className="flex justify-between items-center mb-6">
         <h3 className="font-bold text-lg text-slate-800 dark:text-white">Resumen de Ingresos</h3>
         <select className="bg-slate-50 dark:bg-slate-800 border-none text-xs text-slate-500 dark:text-slate-300 font-medium rounded-lg px-2 py-1 outline-none">
           <option>Últimos 6 meses</option>
           <option>Este año</option>
         </select>
       </div>
       <div className="flex-1 min-h-[250px]">
         <ResponsiveContainer width="100%" height="100%">
           <BarChart data={REVENUE_DATA} barSize={32}>
             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
             <XAxis 
               dataKey="name" 
               axisLine={false} 
               tickLine={false} 
               tick={{fill: '#94A3B8', fontSize: 12}} 
               dy={10}
             />
             <YAxis 
               axisLine={false} 
               tickLine={false} 
               tick={{fill: '#94A3B8', fontSize: 12}} 
               tickFormatter={(value) => `$${value}`}
             />
             <Tooltip 
               cursor={{fill: 'rgba(255,255,255,0.05)'}}
               contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#1E293B', color: '#fff'}}
             />
             <Bar 
               dataKey="value" 
               fill="#10B981" 
               radius={[6, 6, 0, 0]} 
             />
           </BarChart>
         </ResponsiveContainer>
       </div>
    </div>
  );
};
