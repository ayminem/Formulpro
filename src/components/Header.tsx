import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  ChevronDown, 
  User, 
  Menu, 
  X, 
  ShieldCheck, 
  CreditCard, 
  LogOut, 
  Settings,
  Sparkles,
  CheckCircle2,
  Globe
} from 'lucide-react';
import { UserProfile, UserRole, Sector, Formulation, TechnicalGuide, NavigationTab } from '../types';
import { NotificationBellDropdown } from './notifications/NotificationBellDropdown';

interface HeaderProps {
  user: UserProfile;
  onUpdateUserRole: (role: UserRole) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectSector: (sector: Sector) => void;
  onSelectFormulation: (formulation: Formulation) => void;
  sectors: Sector[];
  formulations: Formulation[];
  guides: TechnicalGuide[];
  onNavigateTab: (tab: NavigationTab) => void;
  onToggleMobileSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onUpdateUserRole,
  searchQuery,
  onSearchChange,
  onSelectSector,
  onSelectFormulation,
  sectors,
  formulations,
  onNavigateTab,
  onToggleMobileSidebar
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSectors = searchQuery.trim()
    ? sectors.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 3)
    : [];

  const filteredFormulations = searchQuery.trim()
    ? formulations.filter(f => f.title.toLowerCase().includes(searchQuery.toLowerCase()) || f.code.toLowerCase().includes(searchQuery.toLowerCase()) || f.sectorName.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 3)
    : [];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs select-none">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          aria-label="Ouvrir le menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Bar matching reference image: "Rechercher une formulation, un produit, un guide, un ingrédient..." */}
        <div ref={searchContainerRef} className="relative flex-1 max-w-2xl">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              placeholder="Rechercher une formulation, un produit, un guide, un ingrédient..."
              className="w-full pl-10 pr-9 py-2 bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:border-[#0066cc] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/15 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  onSearchChange('');
                  setShowSearchDropdown(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown Results */}
          {showSearchDropdown && (filteredSectors.length > 0 || filteredFormulations.length > 0) && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 divide-y divide-slate-100">
              {filteredSectors.length > 0 && (
                <div className="p-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 block mb-1">
                    Secteurs correspondants
                  </span>
                  {filteredSectors.map((sector) => (
                    <button
                      key={sector.id}
                      onClick={() => {
                        onSelectSector(sector);
                        setShowSearchDropdown(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center justify-between group"
                    >
                      <span>{sector.name}</span>
                      <span className="text-[10px] text-slate-400">{sector.productCount} produits</span>
                    </button>
                  ))}
                </div>
              )}

              {filteredFormulations.length > 0 && (
                <div className="p-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 block mb-1">
                    Formulations correspondantes
                  </span>
                  {filteredFormulations.map((form) => (
                    <button
                      key={form.id}
                      onClick={() => {
                        onSelectFormulation(form);
                        setShowSearchDropdown(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center justify-between group"
                    >
                      <span className="truncate pr-2">{form.title}</span>
                      <span className="text-[10px] font-mono text-[#0066cc] bg-blue-50 px-1.5 py-0.5 rounded shrink-0">{form.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right action icons: Notifications, User Profile Menu, Language Selector */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Centralized Notification Bell Component with real-time counter & popover */}
          <NotificationBellDropdown
            onOpenNotificationCenter={(subTab) => onNavigateTab('notifications')}
            onNavigateAction={(tab) => onNavigateTab(tab as any)}
          />

          {/* User Profile matching reference: Avatar 'ME' + Mon Entreprise / Utilisateur PRO + Chevron */}
          <div ref={userMenuRef} className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-slate-100 transition-colors text-left"
            >
              {/* Circular avatar with initials ME */}
              <div className="w-8 h-8 rounded-full bg-[#05182d] text-white flex items-center justify-center text-xs font-black shadow-xs shrink-0">
                ME
              </div>
              <div className="hidden md:block leading-tight">
                <p className="text-xs font-bold text-slate-900 truncate max-w-[130px]">
                  {user.company || 'Mon Entreprise'}
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  Utilisateur {user.plan ? user.plan.toUpperCase() : 'PRO'}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {/* User Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 space-y-1">
                <div className="p-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-900">{user.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-[#0066cc] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200 uppercase">
                      Plan {user.plan}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">Renouvellement {user.renewalDate}</span>
                  </div>
                </div>

                {/* Role Switcher for Testing */}
                <div className="p-2 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Mode d'accès simulé :
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    {(['free', 'essential', 'pro'] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        onClick={() => onUpdateUserRole(r)}
                        className={`py-1 text-[10px] font-bold rounded-lg uppercase transition-all ${
                          user.role === r
                            ? 'bg-[#0066cc] text-white shadow-2xs'
                            : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    onClick={() => {
                      onNavigateTab('subscription');
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                    <span>Gérer mon abonnement</span>
                  </button>
                  <button
                    onClick={() => {
                      onNavigateTab('landing');
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-blue-700 hover:bg-blue-50"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#0095d9]" />
                    <span>Site Vitrine (Présentation)</span>
                  </button>
                  <button
                    onClick={() => {
                      onNavigateTab('admin-workflow');
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-400" />
                    <span>Mon espace & profil</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Landing Page Preview Button (Visible on both desktop and mobile) */}
          <button
            onClick={() => onNavigateTab('landing')}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 active:scale-95"
            title="Consulter la page vitrine publique FORMULAPRO®"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="hidden xs:inline sm:inline">Site Vitrine</span>
          </button>

          {/* Language Selector: FR + chevron */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <span>FR</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-28 bg-white rounded-xl shadow-lg border border-slate-200 p-1 z-50">
                <button
                  onClick={() => setShowLangMenu(false)}
                  className="w-full text-left px-2 py-1 rounded text-xs font-bold text-[#0066cc] bg-blue-50"
                >
                  Français (FR)
                </button>
                <button
                  onClick={() => setShowLangMenu(false)}
                  className="w-full text-left px-2 py-1 rounded text-xs text-slate-600 hover:bg-slate-50"
                >
                  English (EN)
                </button>
                <button
                  onClick={() => setShowLangMenu(false)}
                  className="w-full text-left px-2 py-1 rounded text-xs text-slate-600 hover:bg-slate-50"
                >
                  العربية (AR)
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
