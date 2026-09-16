<<<<<<< HEAD

import React, { useEffect, useRef, useState } from 'react';
import logo from '../../Public/logo.png';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronDown,
  Command,
  CreditCard,
  FlaskConical,
  Layers,
  LogIn,
  Menu,
  Search,
  ShieldCheck,
  BadgeQuestionMark,
  X,
=======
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
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingHeaderProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onOpenSearch: () => void;
  onScrollToSection: (sectionId: string) => void;
}

<<<<<<< HEAD
type DropdownName = 'formulations' | 'resources' | null;

const COLORS = {
  navy: '#10152B',
  violet: '#6246D9',
  violetDark: '#5035C2',
  violetSoft: '#F2EFFF',
  background: '#FBFAFF',
  text: '#10152B',
  muted: '#777A91',
  border: '#EAE8F2',
};

const MOBILE_LINKS = [
  { label: 'Accueil', id: 'hero-section', icon: FlaskConical },
  { label: 'Secteurs', id: 'sectors-section', icon: Layers },
  { label: 'Formulations', id: 'formulations-section', icon: FlaskConical },
  { label: 'Guides & Procédés', id: 'guides-section', icon: BookOpen },
  { label: 'Outils & Calculateurs', id: 'tools-section', icon: Calculator },
  { label: 'Abonnements & Tarifs', id: 'pricing-section', icon: CreditCard },
  { label: 'Foire aux questions', id: 'faq-section', icon: ShieldCheck },
];

export const LandingHeader: React.FC<LandingHeaderProps> = ({
  onEnterApp,
  onOpenSearch,
  onScrollToSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] =
    useState<DropdownName>(null);
  const [progress, setProgress] = useState(0);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      setIsScrolled(window.scrollY > 24);

      setProgress(
        scrollable > 0
          ? Math.min(100, (window.scrollY / scrollable) * 100)
          : 0
      );
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const go = (sectionId: string) => {
    closeMenus();
    onScrollToSection(sectionId);
  };

  const enterApp = (tab?: NavigationTab) => {
    closeMenus();
    onEnterApp(tab);
  };

  const toggleDropdown = (name: DropdownName) => {
    setActiveDropdown((current) =>
      current === name ? null : name
    );
  };

  const NavLink = ({
    label,
    sectionId,
  }: {
    label: string;
    sectionId: string;
  }) => (
    <button
      type="button"
      onClick={() => go(sectionId)}
      className="relative rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-600 transition-colors hover:bg-violet-50/60 hover:text-[#6246D9]"
    >
      {label}
    </button>
  );

  const Dropdown = ({
    name,
    label,
    children,
  }: {
    name: Exclude<DropdownName, null>;
    label: string;
    children: React.ReactNode;
  }) => {
    const isOpen = activeDropdown === name;

    return (
      <div className="relative">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => toggleDropdown(name)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-[13px] font-semibold transition-colors ${
            isOpen
              ? 'bg-violet-50 text-[#6246D9]'
              : 'text-slate-600 hover:bg-violet-50/60 hover:text-[#6246D9]'
          }`}
        >
          {label}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full z-50 w-[340px] pt-3">
            <div className="overflow-hidden rounded-2xl border border-[#EAE8F2] bg-white p-2 shadow-[0_20px_60px_-20px_rgba(16,21,43,0.22)]">
              <div className="h-1 rounded-full bg-gradient-to-r from-[#6246D9] via-[#8B5CF6] to-[#C4B5FD]" />
              {children}
            </div>
          </div>
        )}
      </div>
    );
  };

  const DropdownItem = ({
    icon,
    title,
    description,
    onClick,
  }: {
    icon: React.ReactNode;
    title: string;
    description?: string;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-[#F8F7FD]"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2EFFF] text-[#6246D9]">
        {icon}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-[#10152B]">
          {title}
        </span>

        {description && (
          <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">
            {description}
          </span>
        )}
      </span>

      <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-[#6246D9]" />
    </button>
  );

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FBFAFF]/95 py-2 backdrop-blur-xl shadow-[0_8px_30px_-20px_rgba(16,21,43,0.3)]'
          : 'bg-transparent py-4'
      }`}
    >
      <div
        className={`absolute inset-x-0 bottom-0 h-px transition-opacity ${
          isScrolled
            ? 'bg-[#EAE8F2] opacity-100'
            : 'opacity-0'
        }`}
      />

      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#6246D9] to-[#A78BFA]"
        style={{
          width: `${progress}%`,
          opacity: isScrolled ? 1 : 0,
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-5">

          {/* Brand */}

          <button
            type="button"
            onClick={() => go('hero-section')}
            aria-label="Retour à l'accueil"
            className="shrink-0 transition-opacity hover:opacity-80"
          >
            <img
              src={logo}
              alt="FORMULAPRO® — Des idées aux produits de demain"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </button>

          {/* Desktop navigation */}

          <nav className="hidden items-center gap-0.5 lg:flex">

            <NavLink label="Accueil" sectionId="hero-section" />

            <NavLink label="Secteurs" sectionId="sectors-section" />

            <Dropdown name="formulations" label="Formulations">
              <DropdownItem
                icon={<Layers className="h-5 w-5" />}
                title="Toutes les formules"
                description="Explorez les formulations disponibles"
                onClick={() => enterApp('formulations')}
              />

              <DropdownItem
                icon={<BadgeQuestionMark className="h-5 w-5" />}
                title="Formulations & R&D"
                description="Développez vos projets produits"
                onClick={() => enterApp('formulations')}
              />
            </Dropdown>

            <NavLink
              label="Guides & Procédés"
              sectionId="guides-section"
            />

            <NavLink label="Outils" sectionId="tools-section" />

            <Dropdown name="resources" label="Ressources">
              <DropdownItem
                icon={<BadgeQuestionMark className="h-5 w-5" />}
                title="Pourquoi FORMULAPRO® ?"
                onClick={() => go('why-us-section')}
              />

              <DropdownItem
                icon={<BookOpen className="h-5 w-5" />}
                title="Comment ça marche ?"
                onClick={() => go('how-it-works-section')}
              />

              <DropdownItem
                icon={<CreditCard className="h-5 w-5" />}
                title="Plans & Tarifs"
                onClick={() => go('pricing-section')}
              />

              <DropdownItem
                icon={<ShieldCheck className="h-5 w-5" />}
                title="Foire aux questions"
                onClick={() => go('faq-section')}
              />
            </Dropdown>

          </nav>

          {/* Right-side actions */}

          <div className="flex items-center gap-1.5 sm:gap-2">

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Rechercher"
              className="hidden h-10 items-center gap-2 rounded-lg border border-[#EAE8F2] bg-white px-3 text-[12.5px] font-semibold text-slate-500 transition hover:border-violet-300 hover:text-[#6246D9] sm:flex"
            >
              <Search className="h-4 w-4" />

              <span>Rechercher</span>

              <span className="ml-1 flex items-center gap-0.5 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5">
                <Command className="h-2.5 w-2.5" />
                <span className="font-mono text-[10px]">K</span>
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Rechercher"
              className="rounded-lg p-2 text-slate-600 transition hover:bg-violet-50 sm:hidden"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => enterApp('dashboard')}
              className="hidden h-10 items-center gap-2 rounded-lg px-3 text-[13px] font-semibold text-slate-600 transition hover:bg-violet-50 hover:text-[#6246D9] md:flex"
            >
              <LogIn className="h-4 w-4 text-slate-400" />
              Se connecter
            </button>

            <button
              type="button"
              onClick={() => enterApp('dashboard')}
              className="group flex h-10 items-center gap-2 rounded-lg bg-[#6246D9] px-4 text-[13px] font-bold text-white shadow-[0_8px_22px_-8px_rgba(98,70,217,0.55)] transition hover:bg-[#5035C2] active:scale-[0.98]"
            >
              <span>Créer un compte</span>

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen((current) => !current);
                setActiveDropdown(null);
              }}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              className="rounded-lg p-2 text-slate-700 transition hover:bg-violet-50 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
=======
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
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
            </button>

          </div>
        </div>
      </div>

<<<<<<< HEAD
      {/* Mobile navigation */}

      {mobileOpen && (
        <div className="mx-4 mt-3 lg:hidden">
          <div className="overflow-hidden rounded-2xl border border-[#EAE8F2] bg-white shadow-[0_20px_60px_-20px_rgba(16,21,43,0.2)]">
            <div className="h-1 bg-gradient-to-r from-[#6246D9] via-[#8B5CF6] to-[#C4B5FD]" />

            <div className="space-y-1 p-3">
              {MOBILE_LINKS.map(({ label, id, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  className="flex w-full items-center gap-3 rounded-xl p-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-[#F8F7FD]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F2EFFF] text-[#6246D9]">
                    <Icon className="h-4 w-4" />
                  </span>

                  <span className="flex-1">{label}</span>

                  <ArrowRight className="h-4 w-4 text-slate-300" />
                </button>
              ))}

              <div className="mt-3 border-t border-[#EAE8F2] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    closeMenus();
                    onOpenSearch();
                  }}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#EAE8F2] bg-[#FBFAFF] text-sm font-semibold text-slate-700"
                >
                  <Search className="h-4 w-4" />
                  Rechercher une formulation
                </button>

                <button
                  type="button"
                  onClick={() => enterApp('dashboard')}
                  className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#6246D9] text-sm font-bold text-white transition hover:bg-[#5035C2]"
                >
                  Accéder à la plateforme
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
=======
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
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
          </div>
        </div>
      )}
    </header>
  );
<<<<<<< HEAD
};
=======
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
