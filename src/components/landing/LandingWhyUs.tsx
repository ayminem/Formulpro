<<<<<<< HEAD
import React, { useState } from 'react';
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  Sliders,
  ArrowRight,
  Sparkles,
  Layers,
  Award,
  Star,
  Quote,
  Play,
  GraduationCap,
  CalendarClock,
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingWhyUsProps {
  onEnterApp?: (tab?: NavigationTab) => void;
  onScrollToSection?: (sectionId: string) => void;
}

interface Pillar {
  id: string;
  num: string;
  title: string;
  short: string;
  description: string;
  detail: string;
  icon: typeof ShieldCheck;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  stat: { value: string; label: string };
}

const PILLARS: Pillar[] = [
  {
    id: 'expertise',
    num: '01',
    title: 'Expertise métier',
    short: 'Expertise',
    description: 'Contenus validés par des ingénieurs et technologues agroalimentaires.',
    detail:
      'Chaque formulation et procédé est revu par un comité technique composé de docteurs en science des aliments, d\'ingénieurs R&D et de responsables qualité d\'usines agroalimentaires.',
    icon: GraduationCap,
    accent: '#4338CA',
    accentSoft: '#EEF2FF',
    accentGlow: 'rgba(67,56,202,0.3)',
    stat: { value: '12', label: 'experts au comité' },
  },
  {
    id: 'time',
    num: '02',
    title: 'Gain de temps',
    short: 'Temps',
    description: 'Divisez par 3 votre temps de développement produit.',
    detail:
      'Plus besoin de repartir de zéro. Chaque fiche est un point de départ documenté avec bilan massique, procédé et CCP — vous ne faites plus que l\'adaptation à votre cahier des charges.',
    icon: Clock,
    accent: '#0D9488',
    accentSoft: '#CCFBF1',
    accentGlow: 'rgba(13,148,136,0.3)',
    stat: { value: '3×', label: 'plus rapide en R&D' },
  },
  {
    id: 'reliability',
    num: '03',
    title: 'Fiabilité industrielle',
    short: 'Fiabilité',
    description: 'Des données éprouvées en production réelle.',
    detail:
      'Viscosités, pH, Brix, DLUO, barèmes thermiques — tous les paramètres sont mesurés sur des lots pilotes puis reproductibles en production industrielle.',
    icon: CheckCircle2,
    accent: '#D97706',
    accentSoft: '#FEF3C7',
    accentGlow: 'rgba(217,119,6,0.3)',
    stat: { value: '99,2 %', label: 'taux de reproductibilité' },
  },
  {
    id: 'scalability',
    num: '04',
    title: 'Évolutivité',
    short: 'Évolutivité',
    description: 'Bibliothèque en croissance continue.',
    detail:
      'Chaque mois, de nouvelles formulations et procédés enrichissent la base. Les révisions techniques sont poussées automatiquement à vos recettes liées.',
    icon: CalendarClock,
    accent: '#DB2777',
    accentSoft: '#FCE7F3',
    accentGlow: 'rgba(219,39,119,0.3)',
    stat: { value: '+40', label: 'formules / mois' },
  },
  {
    id: 'flexibility',
    num: '05',
    title: 'Flexibilité',
    short: 'Flexibilité',
    description: 'Des abonnements adaptés à chaque activité.',
    detail:
      'Du plan Découverte gratuit pour un artisan à la licence Entreprise multi-sites — vous payez uniquement ce que vous utilisez.',
    icon: Sliders,
    accent: '#7C3AED',
    accentSoft: '#EDE9FE',
    accentGlow: 'rgba(124,58,237,0.3)',
    stat: { value: '4', label: 'plans disponibles' },
  },
];

export const LandingWhyUs: React.FC<LandingWhyUsProps> = ({
  onEnterApp,
  onScrollToSection,
}) => {
  const [activeId, setActiveId] = useState<string>('expertise');
  const active = PILLARS.find((p) => p.id === activeId) || PILLARS[0];

  return (
    <section
      id="why-us-section"
      className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══ Ambient backgrounds ══════════════════ */}
      <div
        className="pointer-events-none absolute -top-24 right-1/3 w-[600px] h-[500px] opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-[550px] h-[500px] opacity-20 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(13,148,136,0.4) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══ Section header ══════════════════════ */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" strokeWidth={2.5} />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
              Pourquoi FORMULAPRO®
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-black text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
            Une plateforme pensée par et{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent">
                pour les professionnels
              </span>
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

          <p className="mt-5 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-2xl">
            Cinq piliers qui font la différence au quotidien pour les équipes R&D, qualité et
            production agroalimentaires.
          </p>
        </div>

        {/* ═══ Main split layout ══════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">

          {/* ─── LEFT: photo + floating stats ───── */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="relative">

                {/* Main photo card */}
                <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-[0_30px_70px_-25px_rgba(15,23,42,0.25)]">
                  <img
                    src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80"
                    alt="Équipe R&D agroalimentaire en laboratoire"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />

                  {/* Cinematic gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Colored radial glow */}
                  <div
                    className="absolute inset-0 opacity-30 mix-blend-overlay transition-colors duration-500"
                    style={{
                      background: `radial-gradient(circle at 70% 30%, ${active.accent}80 0%, transparent 50%)`,
                    }}
                  />

                  {/* Top label */}
                  <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                      <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </span>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                      Équipe technique
                    </span>
                  </div>

                  {/* Bottom content on photo */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <Quote className="w-6 h-6 text-white/40 mb-2" strokeWidth={2.5} />
                    <p className="text-[14px] leading-relaxed text-white font-medium">
                      "Nos formulistes et technologues valident chaque recette avant sa mise en
                      ligne. Vous ne testez pas des théories — vous recevez des données de
                      terrain."
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4338CA] to-[#7C3AED] flex items-center justify-center text-white text-[11px] font-black">
                        DT
                      </div>
                      <div>
                        <div className="text-[12px] font-bold text-white">
                          Dr. D. Tanouti
                        </div>
                        <div className="text-[10.5px] text-white/70">
                          Directeur technique · FORMULAPRO®
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Play button center — decorative */}
                  <button
                    aria-label="Voir la vidéo de présentation"
                    className="group absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/25 hover:scale-105 transition-all"
                  >
                    <span className="flex items-center justify-center w-11 h-11 rounded-full bg-white shadow-lg">
                      <Play
                        className="w-4 h-4 text-[#0F172A] fill-[#0F172A] ml-0.5"
                        strokeWidth={2.5}
                      />
                    </span>
                  </button>
                </div>

                {/* Floating stat card — bottom-left */}
                <div className="absolute -bottom-6 -left-6 hidden sm:block rounded-2xl bg-white p-4 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.3)] border border-slate-100 z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#FEF3C7] flex items-center justify-center">
                      <Award className="w-5 h-5 text-[#D97706]" strokeWidth={2.5} />
                    </div>
                    <div>
                      <div className="text-[18px] font-black text-[#0F172A] leading-none tracking-tight">
                        2 400+
                      </div>
                      <div className="text-[10.5px] text-slate-500 font-medium mt-0.5">
                        pros R&D actifs
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating rating card — top-right */}
                <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.25)] border border-slate-100 z-10">
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 text-amber-500 fill-amber-500"
                        strokeWidth={2}
                      />
                    ))}
                  </div>
                  <span className="text-[11.5px] font-black text-[#0F172A]">4,9</span>
                  <span className="text-[10.5px] text-slate-500">/ 5</span>
                </div>

              </div>
            </div>
          </div>

          {/* ─── RIGHT: 5 pillars list ──────────── */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white border border-slate-200/70 shadow-[0_8px_40px_-16px_rgba(15,23,42,0.12)] overflow-hidden">

              {/* Header strip */}
              <div className="px-6 sm:px-7 py-5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-[#4338CA]" strokeWidth={2.5} />
                  <span className="text-[12.5px] font-bold text-[#0F172A]">
                    5 raisons concrètes
                  </span>
                </div>
                <span className="text-[10.5px] font-mono font-bold text-slate-400">
                  01 — 05
                </span>
              </div>

              {/* Pillar rows */}
              <div className="divide-y divide-slate-100">
                {PILLARS.map((p) => {
                  const Icon = p.icon;
                  const isActive = activeId === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActiveId(p.id)}
                      onMouseEnter={() => setActiveId(p.id)}
                      className="relative w-full text-left transition-all duration-300"
                      style={{
                        background: isActive ? `${p.accentSoft}70` : 'transparent',
                      }}
                    >
                      {/* Active left bar */}
                      <span
                        className="absolute left-0 top-0 bottom-0 w-[3px] transition-all duration-300"
                        style={{
                          background: p.accent,
                          transform: isActive ? 'scaleY(1)' : 'scaleY(0)',
                          transformOrigin: 'center',
                        }}
                      />

                      {/* Row content */}
                      <div className="px-6 sm:px-7 py-5">
                        <div className="flex items-start gap-4">

                          {/* Number + icon */}
                          <div className="flex flex-col items-center gap-2 shrink-0">
                            <span
                              className="text-[10.5px] font-mono font-black tracking-wider"
                              style={{ color: isActive ? p.accent : '#94A3B8' }}
                            >
                              {p.num}
                            </span>
                            <span
                              className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300"
                              style={{
                                background: isActive ? p.accent : p.accentSoft,
                                color: isActive ? '#fff' : p.accent,
                                boxShadow: isActive
                                  ? `0 8px 20px -8px ${p.accentGlow}`
                                  : 'none',
                                transform: isActive
                                  ? 'scale(1.05) rotate(-3deg)'
                                  : 'scale(1)',
                              }}
                            >
                              <Icon className="w-5 h-5" strokeWidth={2.5} />
                            </span>
                          </div>

                          {/* Text */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <h3
                                className="text-[16px] font-black tracking-tight transition-colors"
                                style={{ color: isActive ? '#0F172A' : '#475569' }}
                              >
                                {p.title}
                              </h3>
                              <span
                                className="hidden sm:inline-flex shrink-0 items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black transition-all"
                                style={{
                                  background: isActive ? p.accentSoft : '#F1F5F9',
                                  color: isActive ? p.accent : '#94A3B8',
                                }}
                              >
                                {p.stat.value}
                                <span className="font-medium">{p.stat.label}</span>
                              </span>
                            </div>

                            <p
                              className="mt-1 text-[13px] leading-relaxed transition-colors"
                              style={{ color: isActive ? '#475569' : '#64748B' }}
                            >
                              {p.description}
                            </p>

                            {/* Expandable detail */}
                            <div
                              className="grid transition-all duration-400 overflow-hidden"
                              style={{
                                gridTemplateRows: isActive ? '1fr' : '0fr',
                                marginTop: isActive ? 12 : 0,
                              }}
                            >
                              <div className="min-h-0">
                                <div
                                  className="rounded-xl px-4 py-3 border text-[12.5px] leading-relaxed"
                                  style={{
                                    background: '#FBF9F4',
                                    borderColor: `${p.accent}30`,
                                    color: '#475569',
                                  }}
                                >
                                  {p.detail}
                                </div>
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Footer CTA inside the list card */}
              <div className="px-6 sm:px-7 py-5 border-t border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[12px] text-slate-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={2.5} />
                  Conçu avec des professionnels du secteur
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      onScrollToSection
                        ? onScrollToSection('how-it-works-section')
                        : onEnterApp?.('dashboard')
                    }
                    className="group inline-flex items-center gap-1.5 h-10 pl-4 pr-1.5 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white text-[12.5px] font-bold shadow-[0_8px_22px_-8px_rgba(67,56,202,0.6)] transition-all active:scale-[0.98]"
                  >
                    <span className="whitespace-nowrap">Comment ça marche</span>
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 group-hover:translate-x-0.5 transition-all">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.75} />
                    </span>
                  </button>
                </div>
              </div>

=======
import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Sliders, 
  ArrowRight,
  Sparkles,
  Layers
} from 'lucide-react';

interface LandingWhyUsProps {
  onEnterApp?: () => void;
  onScrollToSection?: (sectionId: string) => void;
}

export const LandingWhyUs: React.FC<LandingWhyUsProps> = ({
  onEnterApp,
  onScrollToSection
}) => {
  const pillars = [
    {
      id: 'expertise',
      title: 'Expertise métier',
      description: 'Contenus validés par des spécialistes du secteur.',
      icon: ShieldCheck
    },
    {
      id: 'time',
      title: 'Gain de temps',
      description: 'Accédez rapidement aux bonnes ressources.',
      icon: Clock
    },
    {
      id: 'reliability',
      title: 'Fiabilité',
      description: 'Des informations fiables et à jour.',
      icon: CheckCircle2
    },
    {
      id: 'scalability',
      title: 'Évolutivité',
      description: 'Une bibliothèque en constante expansion.',
      icon: TrendingUp
    },
    {
      id: 'flexibility',
      title: 'Flexibilité',
      description: 'Des abonnements adaptés à chaque profil.',
      icon: Sliders
    }
  ];

  return (
    <section id="why-us-section" className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column matching mockup */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              Pourquoi choisir <span className="text-[#0066cc]">FORMULAPRO®</span> ?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Une plateforme pensée par et pour les professionnels de l'agroalimentaire.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  if (onScrollToSection) onScrollToSection('how-it-works-section');
                  else if (onEnterApp) onEnterApp();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-colors"
              >
                <span>En savoir plus</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: 5 Pillars matching mockup */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.id}
                    className="p-4 bg-[#f8fbff] hover:bg-white rounded-2xl border border-blue-100 hover:border-blue-300 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center text-left hover:-translate-y-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center mb-3 border border-blue-100">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-1.5">
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                );
              })}
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
            </div>
          </div>

        </div>

      </div>
    </section>
  );
<<<<<<< HEAD
};
=======
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
