
import React from 'react';
import { Search, Mic, Bell, Settings } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onAiToggle: () => void;
  onSettingsClick: () => void;
  onNotificationsClick: () => void;
  onProfileClick: () => void;
  userProfile: UserProfile;
  unreadCount: number;
  showSearch?: boolean;
  placeholder?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  searchTerm, 
  onSearchChange, 
  onAiToggle,
  onSettingsClick,
  onNotificationsClick,
  onProfileClick,
  userProfile,
  unreadCount,
  showSearch = true,
  placeholder = "Buscar..."
}) => {
  
  return (
    <header className="sticky top-0 z-10 bg-[#F8FAFC]/90 dark:bg-galaxy/90 backdrop-blur-md py-4 mb-2 flex justify-between items-center transition-colors duration-300">
      {/* Search Bar & AI Button Area */}
      <div className="flex items-center gap-4 flex-1">
        {showSearch && (
          <div className="relative w-full max-w-lg group animate-in fade-in zoom-in-95 duration-300">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder={placeholder}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-white dark:bg-galaxy-card border border-slate-200 dark:border-galaxy-border rounded-full py-3 pl-12 pr-4 text-sm dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
            />
          </div>
        )}
        
        <button 
          onClick={onAiToggle}
          className="flex items-center gap-2 text-slate-500 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium px-4 py-2 bg-white dark:bg-galaxy-card hover:bg-emerald-50 dark:hover:bg-emerald-900/30 border border-transparent hover:border-emerald-100 dark:hover:border-emerald-900/50 rounded-full transition-all shadow-sm active:scale-95"
        >
          <Mic size={18} />
          Asistente Virtual
        </button>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onNotificationsClick}
          className="p-2.5 bg-white dark:bg-galaxy-card text-slate-500 dark:text-slate-400 rounded-full hover:text-emerald-500 dark:hover:text-emerald-400 hover:shadow-md transition-all border border-transparent hover:border-slate-100 dark:hover:border-galaxy-border relative active:scale-95"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-galaxy-card animate-pulse"></span>
          )}
        </button>
        <button 
          onClick={onSettingsClick}
          className="p-2.5 bg-white dark:bg-galaxy-card text-slate-500 dark:text-slate-400 rounded-full hover:text-emerald-500 dark:hover:text-emerald-400 hover:shadow-md transition-all border border-transparent hover:border-slate-100 dark:hover:border-galaxy-border active:scale-95"
        >
          <Settings size={20} />
        </button>
        
        <div 
          onClick={onProfileClick}
          className="flex items-center gap-3 pl-2 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white dark:border-galaxy-border shadow-sm group-hover:border-emerald-400 transition-colors">
            <img src={userProfile.avatar} alt="Usuario" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};
