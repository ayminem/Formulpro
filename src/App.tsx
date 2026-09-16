/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { SectorsView } from './components/SectorsView';
import { FormulationsView } from './components/FormulationsView';
import { ProductsView } from './components/ProductsView';
import { SectorDetailModal } from './components/SectorDetailModal';
import { FormulationPageView } from './components/FormulationPageView';
import { IndustrialCalculatorsView } from './components/IndustrialCalculatorsView';
import { SubscriptionView } from './components/SubscriptionView';
import { DashboardView } from './components/DashboardView';
import { AdminWorkflowView } from './components/AdminWorkflowView';
import { TechnicalSheetsView } from './components/TechnicalSheetsView';
import { QualityControlView } from './components/QualityControlView';
import { GuidesView } from './components/GuidesView';
import { SupportView } from './components/SupportView';
import { InventoryManagementView } from './components/InventoryManagementView';
import { DocumentsView } from './components/DocumentsView';
import { PublishingCenter } from './components/publishing/PublishingCenter';
import { LandingPageView } from './components/landing/LandingPageView';
import { NotificationCenter } from './components/notifications/NotificationCenter';
import { NotificationToastContainer } from './components/notifications/NotificationToastContainer';
import { NotificationProvider } from './context/NotificationContext';

import { INITIAL_SECTORS } from './data/sectorsData';
import { INITIAL_FORMULATIONS } from './data/formulationsData';
import { INITIAL_GUIDES } from './data/guidesData';
import { 
  Sector, 
  Formulation, 
  TechnicalGuide, 
  UserProfile, 
  UserRole, 
  NavigationTab 
} from './types';
import { Lock, Sparkles, ShieldCheck, X } from 'lucide-react';
import { safeLocalStorage, STORAGE_KEYS } from './utils/storage';

const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'user-01',
  name: 'Dr. Karim Benjelloun',
  email: 'k.benjelloun@agro-maroc.ma',
  company: 'Atlas Agro-Industrie S.A.',
  role: 'pro',
  plan: 'pro',
  planPeriod: 'yearly',
  renewalDate: '15 Mars 2027',
  savedFavorites: ['form-sau-01', 'form-sau-02'],
  personalNotes: {
    'form-sau-01': 'Essai pilote concluant : bonne émulsion avec huile de tournesol raffinée à 22°C sous -0.85 bar.',
    'form-sau-02': 'Attention au temps de dispersion de la pectine pour éviter la formation de grumeaux.'
  }
};

export default function App() {
  // App Core Data State
  const [sectors, setSectors] = useState<Sector[]>(INITIAL_SECTORS);
  const [formulations, setFormulations] = useState<Formulation[]>(() => {
    return safeLocalStorage.get<Formulation[]>(STORAGE_KEYS.CUSTOM_FORMULATIONS, INITIAL_FORMULATIONS);
  });
  const [guides] = useState<TechnicalGuide[]>(INITIAL_GUIDES);

  // User Profile & Subscription State
  const [user, setUser] = useState<UserProfile>(() => {
    return safeLocalStorage.get<UserProfile>(STORAGE_KEYS.USER_PROFILE, DEFAULT_USER_PROFILE);
  });

  // Persist formulations and user profile
  React.useEffect(() => {
    safeLocalStorage.set(STORAGE_KEYS.CUSTOM_FORMULATIONS, formulations);
  }, [formulations]);

  React.useEffect(() => {
    safeLocalStorage.set(STORAGE_KEYS.USER_PROFILE, user);
  }, [user]);

  // Active Navigation & View State with Hash synchronization
  const [activeTab, setActiveTab] = useState<NavigationTab>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase().replace('#', '');
      if (hash === 'landing' || hash === 'vitrine' || hash === 'site' || hash === 'public') {
        return 'landing';
      }
      if (hash === 'sectors') return 'sectors';
      if (hash === 'formulations') return 'formulations';
      if (hash === 'processes' || hash === 'guides') return 'processes';
      if (hash === 'products') return 'products';
      if (hash === 'tools' || hash === 'calculator') return 'tools';
      if (hash === 'subscription' || hash === 'pricing') return 'subscription';
      if (hash === 'notifications') return 'notifications';
      if (hash === 'publishing') return 'publishing';
      if (hash === 'support') return 'support';
    }
    return 'dashboard';
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Modals and Selection State
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [selectedFormulation, setSelectedFormulation] = useState<Formulation | null>(null);
  const [calculatorFormulation, setCalculatorFormulation] = useState<Formulation | null>(null);
  const [supportInitialFormulation, setSupportInitialFormulation] = useState<Formulation | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Deep link URL hash synchronization for tabs and formulation pages
  React.useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash;
      const cleanHash = rawHash.toLowerCase().replace('#', '');

      if (cleanHash === 'landing' || cleanHash === 'vitrine' || cleanHash === 'site' || cleanHash === 'public') {
        setActiveTab('landing');
        setSelectedFormulation(null);
        setSelectedSector(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (rawHash.startsWith('#formulation-')) {
        const targetId = rawHash.replace('#formulation-', '').toLowerCase();
        const found = formulations.find(
          f => f.id.toLowerCase() === targetId || f.code.toLowerCase() === targetId
        );
        if (found) {
          setSelectedFormulation(found);
          setSelectedSector(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (['dashboard', 'sectors', 'formulations', 'processes', 'products', 'tools', 'technical-sheets', 'quality-control', 'inventory-management', 'documents', 'publishing', 'notifications', 'admin-workflow', 'subscription', 'support', 'settings'].includes(cleanHash)) {
        setActiveTab(cleanHash as NavigationTab);
        setSelectedFormulation(null);
        setSelectedSector(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [formulations]);

  // Centralized Tab Navigation Handler
  const handleNavigateTab = (tab: NavigationTab) => {
    setActiveTab(tab);
    setSelectedSector(null);
    setSelectedFormulation(null);
    if (tab === 'landing') {
      window.location.hash = 'landing';
    } else {
      if (window.location.hash.startsWith('#formulation-') || window.location.hash === '#landing' || window.location.hash === '#vitrine') {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Action Handlers
  const handleSelectSector = (sector: Sector) => {
    setSelectedFormulation(null);
    setSelectedSector(sector);
    if (window.location.hash.startsWith('#formulation-')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    // Scroll to top of content
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectFormulation = (formulation: Formulation) => {
    // Check access
    if (formulation.requiredPlan === 'pro' && user.plan !== 'pro' && user.plan !== 'enterprise' && user.role !== 'admin') {
      setShowUpgradeModal(true);
      return;
    }
    setSelectedFormulation(formulation);
    window.location.hash = `formulation-${formulation.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCalculator = (formulation: Formulation) => {
    setCalculatorFormulation(formulation);
    setActiveTab('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (formulationId: string) => {
    setUser(prev => {
      const isFav = prev.savedFavorites.includes(formulationId);
      return {
        ...prev,
        savedFavorites: isFav
          ? prev.savedFavorites.filter(id => id !== formulationId)
          : [...prev.savedFavorites, formulationId]
      };
    });
  };

  const handleSavePersonalNote = (formulationId: string, note: string) => {
    setUser(prev => ({
      ...prev,
      personalNotes: {
        ...prev.personalNotes,
        [formulationId]: note
      }
    }));
  };

  const handleUpdatePlan = (plan: 'free' | 'essential' | 'pro' | 'enterprise', interval: 'monthly' | 'yearly') => {
    setUser(prev => ({
      ...prev,
      plan,
      planPeriod: interval
    }));
  };

  const handleUpdateUserRole = (role: UserRole) => {
    setUser(prev => ({
      ...prev,
      role
    }));
  };

  const handleUpdateFormulationStatus = (id: string, status: Formulation['validationStatus']) => {
    setFormulations(prev => prev.map(f => f.id === id ? { ...f, validationStatus: status } : f));
  };

  const handleAddNewFormulation = (newForm: Formulation) => {
    setFormulations(prev => [newForm, ...prev]);
  };

  const handleAskQuestion = (formulation: Formulation) => {
    setSelectedFormulation(null);
    setSupportInitialFormulation(formulation);
    setActiveTab('support');
  };

  return (
    <NotificationProvider>
      <NotificationToastContainer 
        onNavigateAction={(tab) => handleNavigateTab(tab as NavigationTab)} 
      />

      {activeTab === 'landing' ? (
        <LandingPageView
          sectors={sectors}
          formulations={formulations}
          guides={guides}
          user={user}
          onNavigateTab={handleNavigateTab}
          onSelectSector={handleSelectSector}
          onSelectFormulation={handleSelectFormulation}
        />
      ) : (
        <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-row font-sans antialiased">
          
          {/* Left Navigation Sidebar (Full-height fixed/sticky) */}
          <Sidebar
            activeTab={activeTab}
            onSelectTab={(tab) => {
              handleNavigateTab(tab);
              setMobileSidebarOpen(false);
            }}
            isOpenMobile={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          {/* Main Column: Header + Workspace Content + Footer */}
          <div className="flex-1 flex flex-col min-w-0 min-h-screen">
            
            {/* Top Header */}
            <Header
              user={user}
              onUpdateUserRole={handleUpdateUserRole}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectSector={handleSelectSector}
              onSelectFormulation={handleSelectFormulation}
              sectors={sectors}
              formulations={formulations}
              guides={guides}
              onNavigateTab={handleNavigateTab}
              onToggleMobileSidebar={() => setMobileSidebarOpen(prev => !prev)}
            />

            {/* Dynamic Main Workspace View */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 max-w-[1550px] w-full mx-auto">
              
              {/* 1. Dedicated Full Formulation Page */}
              {selectedFormulation ? (
                <FormulationPageView
                  formulation={selectedFormulation}
                  allFormulations={formulations}
                  sectors={sectors}
                  user={user}
                  onBack={() => {
                    setSelectedFormulation(null);
                    if (window.location.hash.startsWith('#formulation-')) {
                      window.history.replaceState(null, '', window.location.pathname);
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onSelectFormulation={handleSelectFormulation}
                  onOpenCalculator={handleOpenCalculator}
                  onToggleFavorite={handleToggleFavorite}
                  onSavePersonalNote={handleSavePersonalNote}
                  onAskQuestion={handleAskQuestion}
                  onNavigateTab={(tab) => {
                    setSelectedFormulation(null);
                    setSelectedSector(null);
                    setActiveTab(tab);
                    if (window.location.hash.startsWith('#formulation-')) {
                      window.history.replaceState(null, '', window.location.pathname);
                    }
                  }}
                />
              ) : selectedSector ? (
                <SectorDetailModal
                  sector={selectedSector}
                  onBack={() => setSelectedSector(null)}
                  formulations={formulations}
                  guides={guides}
                  onSelectFormulation={handleSelectFormulation}
                  onOpenCalculator={handleOpenCalculator}
                  user={user}
                  onUpgradePrompt={() => setShowUpgradeModal(true)}
                />
              ) : (
                <>
                  {activeTab === 'dashboard' && (
                    <DashboardView
                      user={user}
                      sectors={sectors}
                      formulations={formulations}
                      guides={guides}
                      onNavigateTab={(t) => setActiveTab(t)}
                      onSelectSector={handleSelectSector}
                      onSelectFormulation={handleSelectFormulation}
                      onOpenCalculator={handleOpenCalculator}
                    />
                  )}

                  {activeTab === 'sectors' && (
                    <SectorsView
                      sectors={sectors}
                      formulations={formulations}
                      guides={guides}
                      user={user}
                      selectedSector={selectedSector}
                      onSelectSector={handleSelectSector}
                      onSelectFormulation={handleSelectFormulation}
                      onOpenCalculator={handleOpenCalculator}
                      onToggleFavorite={handleToggleFavorite}
                      onNavigateTab={(t) => setActiveTab(t)}
                      onUpgradePrompt={() => setShowUpgradeModal(true)}
                      onUpdateSectors={setSectors}
                    />
                  )}

                  {activeTab === 'products' && (
                    <ProductsView
                      sectors={sectors}
                      formulations={formulations}
                      onSelectSector={handleSelectSector}
                      onSelectFormulation={handleSelectFormulation}
                    />
                  )}

                  {activeTab === 'formulations' && (
                    <FormulationsView
                      formulations={formulations}
                      sectors={sectors}
                      user={user}
                      onSelectFormulation={handleSelectFormulation}
                      onOpenCalculator={handleOpenCalculator}
                      onToggleFavorite={handleToggleFavorite}
                      onUpgradePrompt={() => setShowUpgradeModal(true)}
                    />
                  )}

                  {activeTab === 'processes' && (
                    <GuidesView guides={guides} />
                  )}

                  {activeTab === 'technical-sheets' && (
                    <TechnicalSheetsView />
                  )}

                  {activeTab === 'quality-control' && (
                    <QualityControlView />
                  )}

                  {activeTab === 'inventory-management' && (
                    <InventoryManagementView />
                  )}

                  {activeTab === 'tools' && (
                    <IndustrialCalculatorsView
                      formulations={formulations}
                      initialFormulation={calculatorFormulation}
                    />
                  )}

                  {activeTab === 'documents' && (
                    <DocumentsView />
                  )}

                  {activeTab === 'publishing' && (
                    <PublishingCenter
                      sectors={sectors}
                      onSelectFormulation={handleSelectFormulation}
                      onSelectSector={handleSelectSector}
                    />
                  )}

                  {activeTab === 'notifications' && (
                    <NotificationCenter
                      sectors={sectors}
                      onNavigateAction={(tab) => {
                        setActiveTab(tab as NavigationTab);
                        setSelectedSector(null);
                        setSelectedFormulation(null);
                      }}
                    />
                  )}

                  {activeTab === 'admin-workflow' && (
                    <AdminWorkflowView
                      formulations={formulations}
                      sectors={sectors}
                      onUpdateFormulationStatus={handleUpdateFormulationStatus}
                      onAddNewFormulation={handleAddNewFormulation}
                      onSelectFormulation={handleSelectFormulation}
                      onNavigateToPublishing={() => setActiveTab('publishing')}
                    />
                  )}

                  {activeTab === 'subscription' && (
                    <SubscriptionView
                      user={user}
                      onUpdatePlan={handleUpdatePlan}
                      onNavigateTab={handleNavigateTab}
                    />
                  )}

                  {activeTab === 'support' && (
                    <SupportView
                      sectors={sectors}
                      formulations={formulations}
                      user={user}
                      initialFormulation={supportInitialFormulation}
                    />
                  )}

                  {activeTab === 'settings' && (
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs max-w-2xl">
                      <h2 className="text-base font-bold text-slate-900">
                        Paramètres du compte & Préférences de calcul
                      </h2>
                      
                      <div className="space-y-4 text-xs">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Nom d'utilisateur :</label>
                          <input
                            type="text"
                            value={user.name}
                            onChange={(e) => setUser({ ...user, name: e.target.value })}
                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Société / Unité industrielle :</label>
                          <input
                            type="text"
                            value={user.company}
                            onChange={(e) => setUser({ ...user, company: e.target.value })}
                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Adresse e-mail professionnelle :</label>
                          <input
                            type="email"
                            value={user.email}
                            onChange={(e) => setUser({ ...user, email: e.target.value })}
                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                          />
                        </div>

                        <div className="p-3 bg-blue-50 text-blue-900 rounded-xl">
                          <p className="font-bold">Rôle actuel dans l'équipe : {user.role.toUpperCase()}</p>
                          <p className="text-[11px] text-blue-700 mt-0.5">Utilisez le sélecteur rapide en haut à droite du bandeau pour basculer de rôle (Admin, Formulateur, Directeur).</p>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

            </main>

            {/* Global Footer */}
            <Footer />

          </div>

          {/* Global Modals */}

          {/* Upgrade Prompt Modal */}
          {showUpgradeModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
              <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4 text-center">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto">
                  <Lock className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Accès réservé au forfait Professionnel
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Cette formule technique avancée inclut le procédé étape par étape, les points critiques HACCP et le barème thermique complet.
                  </p>
                </div>

                <div className="p-3 bg-blue-50/70 border border-blue-200/60 rounded-xl text-left text-xs space-y-1 text-blue-900">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-[#0095d9]" />
                    <span>Le forfait Professionnel débloque :</span>
                  </div>
                  <p>&bull; 40 secteurs industriels complets (+800 formules)</p>
                  <p>&bull; Calculateurs de lot et coûts de revient en DH</p>
                  <p>&bull; Téléchargement illimité des fiches techniques en PDF</p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setShowUpgradeModal(false)}
                    className="flex-1 py-2 px-4 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    Plus tard
                  </button>
                  <button
                    onClick={() => {
                      setShowUpgradeModal(false);
                      setActiveTab('subscription');
                    }}
                    className="flex-1 py-2 px-4 rounded-xl text-xs font-bold text-white bg-[#005596] hover:bg-[#004275] shadow-md shadow-blue-500/20 transition-colors"
                  >
                    Découvrir les forfaits
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}
    </NotificationProvider>
  );
}
