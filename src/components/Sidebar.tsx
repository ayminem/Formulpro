import React from 'react';
import { 
  Home, 
  Boxes, 
  FlaskConical, 
  BookOpen, 
  Package, 
  Calculator, 
  ClipboardList, 
  ShieldCheck, 
  Archive, 
  FolderArchive, 
  User, 
  HelpCircle,
  Crown,
  ArrowRight,
  Sparkles,
  SendHorizontal,
  Bell,
  Globe
} from 'lucide-react';
import { NavigationTab } from '../types';
import { useNotifications } from '../context/NotificationContext';

interface SidebarProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isOpenMobile = false,
  onCloseMobile
}) => {
  const { unreadCount } = useNotifications();

  const menuItems: { id: NavigationTab; label: string; icon: React.FC<{ className?: string }>; badgeCount?: number }[] = [
    { id: 'dashboard', label: 'Accueil', icon: Home },
    { id: 'landing', label: 'Site Vitrine (Landing)', icon: Globe },
    { id: 'sectors', label: 'Secteurs', icon: Boxes },
    { id: 'formulations', label: 'Formulations', icon: FlaskConical },
    { id: 'processes', label: 'Guides', icon: BookOpen },
    { id: 'products', label: 'Produits', icon: Package },
    { id: 'tools', label: 'Outils & Calculateurs', icon: Calculator },
    { id: 'technical-sheets', label: 'Fiches techniques', icon: ClipboardList },
    { id: 'quality-control', label: 'Qualité & Réglementation', icon: ShieldCheck },
    { id: 'inventory-management', label: 'Inventaire & Stocks', icon: Archive },
    { id: 'documents', label: 'Documents', icon: FolderArchive },
    { id: 'publishing', label: 'Centre de publication', icon: SendHorizontal },
    { id: 'notifications', label: 'Notifications', icon: Bell, badgeCount: unreadCount },
    { id: 'admin-workflow', label: 'Mon espace', icon: User },
  ];

  const handleNavClick = (id: NavigationTab) => {
    onSelectTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-950/60 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside
        id="app-main-sidebar"
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#05182d] text-white flex flex-col justify-between transition-transform duration-200 ease-in-out shrink-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } shadow-2xl lg:shadow-none select-none border-r border-slate-800/80 overflow-hidden`}
      >
        {/* Top: Logo Branding */}
        <div className="p-4 pb-3 border-b border-slate-800/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00b4d8] to-[#0077b6] flex items-center justify-center shadow-md shadow-cyan-500/20 shrink-0">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2v7.31M14 2v7.31M8.5 2h7M14 9.3a6.5 6.5 0 1 1-4 0" />
              <circle cx="10" cy="15" r="1" fill="currentColor" />
              <circle cx="14" cy="14" r="1" fill="currentColor" />
              <circle cx="12" cy="18" r="1" fill="currentColor" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="flex items-center">
              <span className="text-base font-black tracking-tight text-white">FORMULA</span>
              <span className="text-base font-black tracking-tight text-[#00b4d8]">PRO</span>
              <span className="text-[10px] text-[#00b4d8] font-bold ml-0.5">®</span>
            </div>
            <p className="text-[9.5px] text-slate-400 font-medium tracking-tight">
              Solutions & Formulations Alimentaires
            </p>
          </div>
        </div>

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto py-2.5 px-3 space-y-0.5 custom-scrollbar">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all text-left group ${
                  isActive
                    ? 'bg-[#0066cc] text-white font-bold shadow-md shadow-[#0066cc]/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/6'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                }`} />
                <span className="truncate flex-1">{item.label}</span>
                {item.badgeCount !== undefined && item.badgeCount > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black shrink-0 ${
                    isActive ? 'bg-white text-[#0066cc]' : 'bg-cyan-500 text-slate-950 shadow-xs'
                  }`}>
                    {item.badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Section: Upgrade Card + Support Link + Mountain Landscape */}
        <div className="relative p-3 pt-1 border-t border-slate-800/60 bg-[#041427]/80">
          
          {/* Upgrade Card */}
          <div className="relative z-10 rounded-xl bg-gradient-to-b from-[#0b2b4e] to-[#071d36] p-3.5 border border-sky-500/20 text-white shadow-lg space-y-2 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <Crown className="w-3.5 h-3.5" />
              </div>
              <p className="text-xs font-bold text-white leading-snug">
                Passer à la version Professionnelle
              </p>
            </div>

            <p className="text-[11px] text-slate-300 leading-normal">
              Accédez à toutes les ressources et outils avancés.
            </p>

            <button
              onClick={() => handleNavClick('subscription')}
              className="w-full py-1.5 px-3 rounded-lg bg-[#0066cc] hover:bg-[#0077ed] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs"
            >
              <span>Découvrir les offres</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Help & Support Button */}
          <button
            onClick={() => handleNavClick('support')}
            className={`relative z-10 w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              activeTab === 'support'
                ? 'bg-[#0066cc] text-white'
                : 'text-slate-300 hover:text-white hover:bg-white/6'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-slate-400" />
            <span>Aide & Support</span>
          </button>

          {/* Mountain Landscape Watermark Silhouette */}
          <div className="absolute inset-x-0 bottom-0 h-28 pointer-events-none opacity-20 overflow-hidden">
            <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="w-full h-full text-cyan-500 fill-current">
              <path d="M0 120 L0 85 L40 50 L80 75 L130 35 L170 70 L210 40 L260 80 L300 60 L300 120 Z" opacity="0.4" />
              <path d="M0 120 L0 95 L50 65 L90 85 L145 55 L190 80 L230 50 L275 90 L300 75 L300 120 Z" opacity="0.7" />
              <path d="M0 120 L0 105 L60 85 L110 100 L160 75 L200 95 L250 70 L300 95 L300 120 Z" opacity="1" />
            </svg>
          </div>

        </div>

      </aside>
    </>
  );
};
