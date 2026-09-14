import React, { useState, useEffect } from 'react';
import { 
  FlaskConical, 
  ArrowRight, 
  Search, 
  Menu, 
  X, 
  ChevronDown,
  Layers, 
  BookOpen, 
  Calculator, 
  ShieldCheck, 
  Sparkles,
  FileText,
  CreditCard,
  User,
  LogIn
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingHeaderProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onOpenSearch: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const LandingHeader: React.FC<LandingHeaderProps> = ({
  onEnterApp,
  onOpenSearch,
  onScrollToSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    onScrollToSection(target);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3' 
        : 'bg-white/80 backdrop-blur-sm border-b border-slate-100 py-3.5 sm:py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand matching exact mockup */}
          <div 
            onClick={() => onScrollToSection('hero-section')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#005596] to-[#0095d9] p-0.5 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <FlaskConical className="w-5 h-5 text-[#005596]" />
              </div>
            </div>
            <div>
              <div className="flex items-baseline">
                <span className="text-lg font-black tracking-tight text-[#005596]">FORMULA</span>
                <span className="text-lg font-black tracking-tight text-[#0095d9]">PRO</span>
                <span className="text-[10px] text-[#0095d9] font-bold ml-0.5">®</span>
              </div>
              <span className="text-[9.5px] text-slate-500 font-medium block -mt-1 tracking-tight">
                Solutions & Formulations Alimentaires
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => handleLinkClick('hero-section')}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#005596] rounded-lg transition-colors hover:bg-slate-50"
            >
              Accueil
            </button>
            <button
              onClick={() => handleLinkClick('sectors-section')}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#005596] rounded-lg transition-colors hover:bg-slate-50"
            >
              Secteurs
            </button>

            {/* Formulations Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('formulations')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleLinkClick('formulations-section')}
                className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#005596] rounded-lg transition-colors hover:bg-slate-50"
              >
                <span>Formulations</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {activeDropdown === 'formulations' && (
                <div className="absolute top-full left-0 mt-1 w-60 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-50 text-left animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 text-[10px] font-bold uppercase text-slate-400 border-b border-slate-100">
                    Formulations validées (+800)
                  </div>
                  <button
                    onClick={() => handleLinkClick('formulations-section')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#005596] transition-colors flex items-center justify-between"
                  >
                    <span>Toutes les formules</span>
                    <span className="text-[10px] text-blue-600 font-bold bg-blue-100 px-1.5 py-0.5 rounded">40 Secteurs</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveDropdown(null);
                      onEnterApp('formulations');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#005596] transition-colors"
                  >
                    Recettes gratuites & démos
                  </button>
                  <button
                    onClick={() => {
                      setActiveDropdown(null);
                      onEnterApp('formulations');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#005596] transition-colors flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Recettes Premium & R&D</span>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => handleLinkClick('guides-section')}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#005596] rounded-lg transition-colors hover:bg-slate-50"
            >
              Guides & Procédés
            </button>

            <button
              onClick={() => handleLinkClick('tools-section')}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#005596] rounded-lg transition-colors hover:bg-slate-50"
            >
              Outils
            </button>

            {/* Ressources Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('ressources')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleLinkClick('faq-section')}
                className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#005596] rounded-lg transition-colors hover:bg-slate-50"
              >
                <span>Ressources</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {activeDropdown === 'ressources' && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-50 text-left animate-in fade-in slide-in-from-top-2 duration-150">
                  <button
                    onClick={() => handleLinkClick('why-us-section')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#005596] transition-colors"
                  >
                    Pourquoi FORMULAPRO® ?
                  </button>
                  <button
                    onClick={() => handleLinkClick('how-it-works-section')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#005596] transition-colors"
                  >
                    Comment ça marche ?
                  </button>
                  <button
                    onClick={() => handleLinkClick('pricing-section')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#005596] transition-colors flex items-center justify-between"
                  >
                    <span>Plans & Tarifs</span>
                    <CreditCard className="w-3.5 h-3.5 text-[#0095d9]" />
                  </button>
                  <button
                    onClick={() => handleLinkClick('faq-section')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#005596] transition-colors"
                  >
                    Foire Aux Questions (FAQ)
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Search Icon Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              title="Rechercher une formulation ou un secteur (⌘K)"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Login Link */}
            <button
              onClick={() => onEnterApp('dashboard')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-[#005596] hover:bg-slate-50 rounded-xl transition-colors"
            >
              <LogIn className="w-3.5 h-3.5 text-slate-400" />
              <span>Se connecter</span>
            </button>

            {/* Register / CTA Button matching mockup */}
            <button
              onClick={() => onEnterApp('dashboard')}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#0066cc] hover:bg-[#0052a3] active:scale-95 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-blue-500/20 hover:shadow-lg transition-all"
            >
              <span>Créer un compte</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 mt-2 shadow-xl animate-in fade-in duration-200">
          <div className="space-y-1">
            <button
              onClick={() => handleLinkClick('hero-section')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Accueil
            </button>
            <button
              onClick={() => handleLinkClick('sectors-section')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Secteurs agroalimentaires
            </button>
            <button
              onClick={() => handleLinkClick('formulations-section')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Formulations & Recettes
            </button>
            <button
              onClick={() => handleLinkClick('guides-section')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Guides & Procédés
            </button>
            <button
              onClick={() => handleLinkClick('tools-section')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Outils & Calculateurs
            </button>
            <button
              onClick={() => handleLinkClick('pricing-section')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Abonnements & Tarifs
            </button>
            <button
              onClick={() => handleLinkClick('faq-section')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Foire Aux Questions (FAQ)
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="w-full flex items-center justify-center gap-2 p-2.5 text-xs font-semibold text-slate-600 bg-slate-50 rounded-xl border border-slate-200"
            >
              <Search className="w-4 h-4 text-slate-400" />
              <span>Rechercher une formulation (+800)</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onEnterApp('dashboard');
              }}
              className="w-full py-2.5 bg-[#0066cc] text-white text-xs font-bold rounded-xl text-center shadow-md"
            >
              Accéder à l'application
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
