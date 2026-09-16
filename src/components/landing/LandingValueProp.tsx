import React from 'react';
<<<<<<< HEAD
import {
  FlaskConical,
  BookOpen,
  Calculator,
  FileText,
  Crown,
  ArrowRight,
=======
import { 
  FlaskConical, 
  BookOpen, 
  Calculator, 
  FileText, 
  Crown, 
  ArrowRight 
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingValuePropProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
}

<<<<<<< HEAD
const FEATURES = [
  {
    id: 'formulations',
    number: '01',
    title: 'Formulations',
    description: '800+ recettes industrielles validées, bilan massique 100 % et paramètres physico-chimiques prêts à produire.',
    icon: FlaskConical,
    cta: 'Découvrir',
    target: 'formulations-section',
    tab: 'formulations' as NavigationTab,
    accent: '#4338CA', // indigo
    accentSoft: '#EEF2FF',
    accentGlow: 'rgba(67,56,202,0.28)',
    meta: '800+ formules',
  },
  {
    id: 'guides',
    number: '02',
    title: 'Guides & Procédés',
    description: 'Protocoles opératoires complets, barèmes thermiques et points critiques CCP conformes HACCP.',
    icon: BookOpen,
    cta: 'Découvrir',
    target: 'guides-section',
    tab: 'processes' as NavigationTab,
    accent: '#0D9488', // teal
    accentSoft: '#CCFBF1',
    accentGlow: 'rgba(13,148,136,0.28)',
    meta: '120+ guides',
  },
  {
    id: 'tools',
    number: '03',
    title: 'Outils professionnels',
    description: 'Calculateurs de lots, bilans massiques, simulateurs de coût de revient et convertisseurs haute précision.',
    icon: Calculator,
    cta: 'Découvrir',
    target: 'tools-section',
    tab: 'tools' as NavigationTab,
    accent: '#D97706', // amber
    accentSoft: '#FEF3C7',
    accentGlow: 'rgba(217,119,6,0.28)',
    meta: '12 calculateurs',
  },
  {
    id: 'resources',
    number: '04',
    title: 'Ressources techniques',
    description: 'Fiches ingrédients, référentiels qualité NM & ONSSA, additifs et normes Codex Alimentarius.',
    icon: FileText,
    cta: 'Découvrir',
    target: 'tools-section',
    tab: 'technical-sheets' as NavigationTab,
    accent: '#DB2777', // pink
    accentSoft: '#FCE7F3',
    accentGlow: 'rgba(219,39,119,0.28)',
    meta: '3 400+ fiches',
  },
  {
    id: 'plans',
    number: '05',
    title: 'Abonnements',
    description: 'Du plan Découverte gratuit au forfait Entreprise multi-sites — l\'accès adapté à votre activité.',
    icon: Crown,
    cta: 'Voir les plans',
    target: 'pricing-section',
    tab: 'subscription' as NavigationTab,
    accent: '#7C3AED', // violet
    accentSoft: '#EDE9FE',
    accentGlow: 'rgba(124,58,237,0.28)',
    meta: '4 formules',
  },
];

export const LandingValueProp: React.FC<LandingValuePropProps> = ({
  onEnterApp,
  onScrollToSection,
}) => {
  return (
    <section className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden">

      {/* ═══ Ambient background shapes ═══════════ */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] opacity-[0.35] blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(99,102,241,0.35) 0%, transparent 60%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[400px] opacity-25 blur-[100px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(251,113,133,0.35) 0%, transparent 60%)',
        }}
      />
      {/* Faint dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #4338CA 1px, transparent 1.2px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 70% 50% at 50% 30%, black 20%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 50% at 50% 30%, black 20%, transparent 80%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══ Section header ═══════════════════════ */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">

          {/* Eyebrow pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6]" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
              Une solution complète
            </span>
          </div>

          {/* Headline with one colored word */}
          <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-black text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
            Tout ce dont vous avez besoin,{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent">
                dans un seul espace
              </span>
              {/* hand-drawn coral underline */}
              <svg
                className="absolute -bottom-1.5 left-0 w-full h-3 z-0"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M2 8C60 3 140 2 298 6"
                  stroke="#FB7185"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </span>
            <span className="text-slate-300">.</span>
          </h2>

          <p className="mt-5 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-2xl mx-auto">
            Formulations éprouvées, procédés industriels, outils de calcul et référentiels
            réglementaires — cinq piliers pensés pour les équipes R&D, qualité et production.
          </p>
        </div>

        {/* ═══ 5-card grid ══════════════════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative flex flex-col rounded-3xl bg-white border border-slate-200/70 p-5 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_50px_-20px_var(--glow)] transition-all duration-400 hover:-translate-y-1.5 overflow-hidden"
                style={{
                  // @ts-expect-error CSS custom prop
                  '--glow': item.accentGlow,
                  borderColor: undefined,
                }}
              >
                {/* Colored top gradient rim */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, ${item.accent}00, ${item.accent}, ${item.accent}00)`,
                  }}
                />

                {/* Corner glow blob — appears on hover */}
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 blur-[50px] transition-opacity duration-500"
                  style={{ background: item.accent }}
                />

                {/* Big background number, faint */}
                <div
                  className="pointer-events-none absolute top-3 right-4 text-[60px] font-black leading-none opacity-[0.045] group-hover:opacity-[0.09] transition-opacity duration-500 select-none"
                  style={{ color: item.accent }}
                >
                  {item.number}
                </div>

                {/* Icon chip — colored */}
                <div className="relative mb-5">
                  <div
                    className="relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 shadow-[0_4px_14px_-6px_var(--glow)]"
                    style={{ background: item.accentSoft, color: item.accent }}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2.5} />
                    {/* tiny accent dot on the chip */}
                    <span
                      className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-white"
                      style={{ background: item.accent }}
                    />
                  </div>
                </div>

                {/* Title + meta */}
                <div className="relative mb-3">
                  <h3 className="text-[16px] font-bold text-[#0F172A] leading-snug group-hover:text-[color:var(--accent)] transition-colors"
                    style={{ ['--accent' as any]: item.accent }}
                  >
                    {item.title}
                  </h3>
                  <span
                    className="mt-1.5 inline-block text-[10.5px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-full"
                    style={{
                      background: item.accentSoft,
                      color: item.accent,
                    }}
                  >
                    {item.meta}
                  </span>
                </div>

                {/* Description */}
                <p className="relative text-[12.5px] leading-relaxed text-slate-600 flex-1">
                  {item.description}
                </p>

                {/* CTA row — pushed to bottom */}
                <div className="relative mt-5 pt-4 border-t border-slate-100">
=======
export const LandingValueProp: React.FC<LandingValuePropProps> = ({
  onEnterApp,
  onScrollToSection
}) => {
  const features = [
    {
      id: 'formulations',
      title: 'Formulations',
      description: 'Accédez à des formulations professionnelles et validées par secteur.',
      icon: FlaskConical,
      cta: 'Découvrir',
      target: 'formulations-section',
      tab: 'formulations' as NavigationTab
    },
    {
      id: 'guides',
      title: 'Guides & Procédés',
      description: 'Apprenez avec des guides pratiques et des procédures industrielles.',
      icon: BookOpen,
      cta: 'Découvrir',
      target: 'guides-section',
      tab: 'processes' as NavigationTab
    },
    {
      id: 'tools',
      title: 'Outils professionnels',
      description: 'Calculez, dimensionnez, optimisez avec nos outils spécialisés.',
      icon: Calculator,
      cta: 'Découvrir',
      target: 'tools-section',
      tab: 'tools' as NavigationTab
    },
    {
      id: 'resources',
      title: 'Ressources techniques',
      description: 'Consultez fiches techniques, référentiels qualité et documents réglementaires.',
      icon: FileText,
      cta: 'Découvrir',
      target: 'tools-section',
      tab: 'technical-sheets' as NavigationTab
    },
    {
      id: 'plans',
      title: 'Abonnements',
      description: 'Choisissez le plan adapté à vos besoins et accédez au contenu premium.',
      icon: Crown,
      cta: 'Voir les plans',
      target: 'pricing-section',
      tab: 'subscription' as NavigationTab
    }
  ];

  return (
    <section className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching mockup */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Une solution complète pour les professionnels de l'agroalimentaire
          </h2>
          <p className="mt-2 text-base text-slate-500 font-medium">
            Tout ce dont vous avez besoin, dans un seul espace.
          </p>
        </div>

        {/* 5 Feature Cards Grid matching mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                className="group relative bg-[#f8fbff] hover:bg-white rounded-2xl p-5 border border-blue-100/80 hover:border-blue-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left hover:-translate-y-1"
              >
                <div>
                  {/* Icon Box */}
                  <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-[#0066cc] text-[#0066cc] group-hover:text-white flex items-center justify-center mb-4 transition-all duration-300 border border-blue-100/80">
                    <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors mb-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom CTA Link */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center">
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
                  <button
                    onClick={() => {
                      if (item.target) onScrollToSection(item.target);
                      else onEnterApp(item.tab);
                    }}
<<<<<<< HEAD
                    className="group/cta inline-flex items-center gap-1.5 text-[12.5px] font-bold transition-colors"
                    style={{ color: item.accent }}
                  >
                    <span>{item.cta}</span>
                    <span
                      className="flex items-center justify-center w-5 h-5 rounded-full transition-all duration-300 group-hover/cta:translate-x-1"
                      style={{ background: item.accentSoft }}
                    >
                      <ArrowRight className="w-3 h-3" strokeWidth={2.75} />
                    </span>
=======
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0066cc] group-hover:text-[#0052a3] group-hover:underline"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
                  </button>
                </div>
              </div>
            );
          })}
        </div>

<<<<<<< HEAD
        {/* ═══ Bottom trust strip ════════════════════ */}
        <div className="mt-14 sm:mt-16 flex flex-col sm:flex-row items-center justify-between gap-5 px-6 py-5 rounded-3xl bg-white border border-slate-200/70 shadow-[0_4px_20px_-12px_rgba(15,23,42,0.1)]">

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[12.5px] font-semibold text-slate-600">
            {[
              { label: 'Conforme NM & ONSSA', dot: '#10B981' },
              { label: 'Codex Alimentarius', dot: '#0EA5E9' },
              { label: 'ISO 22000 / HACCP', dot: '#F59E0B' },
              { label: 'Mise à jour continue', dot: '#8B5CF6' },
            ].map((b) => (
              <span key={b.label} className="inline-flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: b.dot }}
                />
                {b.label}
              </span>
            ))}
          </div>

          <button
            onClick={() => onEnterApp('dashboard')}
            className="group inline-flex items-center gap-2 h-10 pl-4 pr-1.5 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white text-[13px] font-bold shadow-[0_8px_22px_-6px_rgba(67,56,202,0.55)] hover:shadow-[0_12px_28px_-6px_rgba(67,56,202,0.75)] transition-all active:scale-[0.98] shrink-0"
          >
            <span className="whitespace-nowrap">Explorer la plateforme</span>
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 group-hover:translate-x-0.5 transition-all">
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.75} />
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};
=======
      </div>
    </section>
  );
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
