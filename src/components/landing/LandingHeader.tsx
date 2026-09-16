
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
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingHeaderProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onOpenSearch: () => void;
  onScrollToSection: (sectionId: string) => void;
}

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
            </button>

          </div>
        </div>
      </div>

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
          </div>
        </div>
      )}
    </header>
  );
};
