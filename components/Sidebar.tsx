
import React from 'react';
import { LayoutDashboard, Users, UserCheck, UserMinus, AlertTriangle, BarChart, ChevronLeft, ChevronRight, LogOut, Layers } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, isCollapsed, onToggleCollapse }) => {
  
  const mainItems = [
    { icon: LayoutDashboard, label: 'Dashboard' as ViewState, text: 'Dashboard' },
  ];

  const leadItems = [
    { icon: Users, label: 'AllLeads' as ViewState, text: 'Todos los Leads', count: '' },
    { icon: UserCheck, label: 'LeadsViables' as ViewState, text: 'Viables', color: 'text-emerald-500' },
    { icon: UserMinus, label: 'LeadsComplejos' as ViewState, text: 'Complejos', color: 'text-amber-500' },
    { icon: AlertTriangle, label: 'Spam' as ViewState, text: 'Spam', color: 'text-red-500' },
  ];

  const reportItems = [
    { icon: BarChart, label: 'Analytics' as ViewState, text: 'Analíticas' },
  ];

  const renderItem = (item: any) => (
    <button
      key={item.label}
      onClick={() => onNavigate(item.label)}
      className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 group relative
        ${currentView === item.label 
          ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-bold shadow-sm' 
          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
        }
        ${isCollapsed ? 'justify-center' : ''}
      `}
      title={isCollapsed ? item.text : ''}
    >
      <item.icon size={20} className={`${currentView === item.label ? '' : item.color || ''}`} />
      {!isCollapsed && <span className="ml-3 text-sm">{item.text}</span>}
      
      {/* Active Indicator Strip */}
      {currentView === item.label && !isCollapsed && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
      )}
    </button>
  );

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-white dark:bg-galaxy-card border-r border-slate-200 dark:border-galaxy-border transition-all duration-300 z-50 flex flex-col ${isCollapsed ? 'w-20' : 'w-64'}`}>
      
      {/* Logo Area */}
      <div className={`h-20 flex items-center ${isCollapsed ? 'justify-center' : 'px-8'} border-b border-slate-100 dark:border-galaxy-border`}>
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shrink-0">
          <div className="w-4 h-4 border-2 border-white rounded transform rotate-45"></div>
        </div>
        {!isCollapsed && (
          <span className="ml-3 font-bold text-xl text-slate-800 dark:text-white tracking-tight">Databrain</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-6 overflow-y-auto">
        
        {/* Main Section */}
        <div className="space-y-1">
            {mainItems.map(renderItem)}
        </div>

        {/* Leads Menu Group */}
        <div className="space-y-1">
            {!isCollapsed && (
                <div className="px-3 mb-2 flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <Layers size={12} />
                    <span>Gestión de Leads</span>
                </div>
            )}
            {leadItems.map(renderItem)}
        </div>

        {/* Reports Group */}
        <div className="space-y-1">
            {!isCollapsed && (
                <div className="px-3 mb-2 flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <BarChart size={12} />
                    <span>Reportes</span>
                </div>
            )}
            {reportItems.map(renderItem)}
        </div>

      </nav>

      {/* Collapse Toggle & Logout */}
      <div className="p-4 border-t border-slate-100 dark:border-galaxy-border space-y-2">
        <button 
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <div className="flex items-center gap-2"><ChevronLeft size={16} /><span className="text-xs font-medium">Colapsar</span></div>}
        </button>

        <button className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'px-4'} py-3 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all`}>
           <LogOut size={20} />
           {!isCollapsed && <span className="ml-3 text-sm font-medium">Salir</span>}
        </button>
      </div>
    </aside>
  );
};
