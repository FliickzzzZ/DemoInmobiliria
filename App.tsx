
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { LeadList } from './components/LeadList';
import { ViewState, ModalState, Lead, LeadCategory, Property } from './types';
import { AnalyticsView } from './components/Modules';
import { LEADS_DATA, USER_PROFILE_DATA, NOTIFICATIONS_DATA, PROPERTIES_DATA } from './constants';
import { SettingsModal, ProfileModal, NotificationsModal, AddPropertyModal, ChatModal, AiAssistantModal } from './components/Overlays';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('Dashboard');
  const [activeModal, setActiveModal] = useState<ModalState>('none');
  const [activeChatLead, setActiveChatLead] = useState<Lead | null>(null); // For Chat
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Sidebar State
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  // Dark Mode State
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Main Data State
  const [leads, setLeads] = useState<Lead[]>([]);
  const [properties, setProperties] = useState<Property[]>(PROPERTIES_DATA);
  const [notifications, setNotifications] = useState(NOTIFICATIONS_DATA);

  // NEW: Lifted state for Lead Selection to coordinate Dashboard -> List
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // --- AUTOMATIC CLASSIFICATION ENGINE ---
  const classifyLead = (lead: Lead): Lead => {
      // RULE 1: SPAM DETECTION
      // Short name, weird email, or specific keywords
      const spamKeywords = ['seo', 'ranking', 'investment', 'funds', 'crypt'];
      const isSpamContent = spamKeywords.some(k => lead.notes.toLowerCase().includes(k) || lead.name.toLowerCase().includes(k));
      const isInvalidData = lead.name.length < 3 || (!lead.email.includes('@') && !lead.phone);
      
      if (isSpamContent || isInvalidData) {
          return { ...lead, category: 'Spam', classificationReason: 'Auto-Spam Filter' };
      }

      // RULE 2: VIABLE
      // Has Budget, Has Phone, Recent (< 7 days)
      const hasBudget = lead.budget > 100000;
      const hasPhone = lead.phone.length > 5;
      const isRecent = lead.lastContactDays < 7;

      if (hasBudget && hasPhone && isRecent) {
          return { ...lead, category: 'Viable', classificationReason: 'High Quality Match' };
      }

      // RULE 3: COMPLEX / NURTURING
      // Missing info or old
      return { ...lead, category: 'Complejo', classificationReason: 'Needs Nurturing' };
  };

  // Initial Load - Simulate API Fetch & Classification
  useEffect(() => {
      const processed = LEADS_DATA.map(l => l.classificationReason === 'Manual' ? l : classifyLead(l));
      setLeads(processed);

      // Check system theme
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setIsDarkMode(true);
      }
  }, []);

  // Effect to toggle dark class on html/body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Handlers
  const handleUpdateCategory = (id: number, category: LeadCategory) => {
      setLeads(prev => prev.map(l => l.id === id ? { ...l, category } : l));
  };

  const handleDeleteSpam = () => {
      setLeads(prev => prev.filter(l => l.category !== 'Spam'));
  };

  const handleDeleteSpecific = (ids: number[]) => {
      setLeads(prev => prev.filter(l => !ids.includes(l.id)));
  };

  const handleAddProperty = (newProp: Property) => {
      setProperties(prev => [{...newProp, id: Date.now()}, ...prev]);
  };

  const handleMarkNotificationRead = (id: number) => {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Determine header configuration based on view
  const isSearchVisible = !['Dashboard', 'Analytics'].includes(currentView);
  const searchPlaceholder = currentView === 'AllLeads' ? 'Buscar leads...' : 'Buscar...';

  return (
    <div className={`flex min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-galaxy text-galaxy-text' : 'bg-[#F8FAFC]'}`}>
      
      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'} p-8`}>
        <Header 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onAiToggle={() => setIsAiOpen(true)}
          onSettingsClick={() => setActiveModal('settings')}
          onNotificationsClick={() => setActiveModal('notifications')}
          onProfileClick={() => setActiveModal('profile')}
          userProfile={USER_PROFILE_DATA}
          unreadCount={notifications.filter(n => !n.read).length}
          showSearch={isSearchVisible}
          placeholder={searchPlaceholder}
        />

        {currentView === 'Dashboard' && (
          <Dashboard 
             searchTerm={searchTerm} 
             properties={properties} 
             leads={leads}
             onLeadClick={(lead) => {
                 setSelectedLead(lead);
                 setCurrentView('AllLeads');
                 window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top when navigating from Dashboard
             }}
          />
        )}

        {(currentView === 'AllLeads' || currentView === 'LeadsViables' || currentView === 'LeadsComplejos' || currentView === 'Spam') && (
            <LeadList 
                searchTerm={searchTerm}
                // UPDATED LOGIC: Filter out Spam when view is 'AllLeads'
                leads={
                    currentView === 'AllLeads' 
                        ? leads.filter(l => l.category !== 'Spam') 
                        : leads.filter(l => l.category === (currentView === 'LeadsViables' ? 'Viable' : currentView === 'LeadsComplejos' ? 'Complejo' : 'Spam'))
                }
                allLeads={leads}
                title={currentView === 'AllLeads' ? 'Base de Datos Completa' : currentView === 'LeadsViables' ? 'Oportunidades Viables' : currentView === 'LeadsComplejos' ? 'Leads Complejos / Seguimiento' : 'Bandeja de Spam'}
                categoryType={currentView === 'AllLeads' ? 'All' : currentView === 'LeadsViables' ? 'Viable' : currentView === 'LeadsComplejos' ? 'Complejo' : 'Spam'}
                onUpdateCategory={handleUpdateCategory}
                onDeleteSpam={handleDeleteSpam}
                onDeleteSpecific={handleDeleteSpecific}
                onChat={(lead) => { setActiveChatLead(lead); setActiveModal('none'); }}
                onNavigate={(view) => setCurrentView(view)}
                selectedLead={selectedLead}
                onSelectLead={setSelectedLead}
            />
        )}

        {currentView === 'Analytics' && <AnalyticsView />}

      </main>

      {/* OVERLAYS / MODALS */}
      {activeModal === 'settings' && (
        <SettingsModal 
           onClose={() => setActiveModal('none')} 
           isDarkMode={isDarkMode} 
           toggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
        />
      )}

      {activeModal === 'profile' && (
        <ProfileModal 
           user={USER_PROFILE_DATA} 
           onClose={() => setActiveModal('none')} 
        />
      )}

      {activeModal === 'notifications' && (
        <NotificationsModal 
           notifications={notifications} 
           onClose={() => setActiveModal('none')} 
           onMarkRead={handleMarkNotificationRead}
        />
      )}

      {activeModal === 'addLead' && (
         <AddPropertyModal 
            onClose={() => setActiveModal('none')} 
            onAdd={handleAddProperty} 
         />
      )}

      {activeChatLead && (
          <ChatModal 
            lead={activeChatLead} 
            onClose={() => setActiveChatLead(null)} 
          />
      )}

      {isAiOpen && (
          <AiAssistantModal 
             leads={leads}
             properties={properties}
             onClose={() => setIsAiOpen(false)} 
          />
      )}
    </div>
  );
};

export default App;
