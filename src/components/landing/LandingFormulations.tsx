<<<<<<< HEAD
import React, { useState } from 'react';
import { Formulation, NavigationTab } from '../../types';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Flame,
  Droplet,
  Clock,
  TrendingUp,
  Eye,
  Bookmark,
  Star,
  Crown,
  Lock,
} from 'lucide-react';
=======
import React from 'react';
import { Formulation, NavigationTab } from '../../types';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Flame } from 'lucide-react';
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03

interface LandingFormulationsProps {
  formulations: Formulation[];
  onSelectFormulation: (formulation: Formulation) => void;
  onEnterApp: (tab?: NavigationTab) => void;
}

<<<<<<< HEAD
type Tier = 'free' | 'essential' | 'premium' | 'signature';

interface FeatureCard {
  id: string;
  code: string;
  name: string;
  tier: Tier;
  sector: string;
  level: string;
  description: string;
  image: string;
  ph: string;
  brix: string;
  dluo: string;
  cost: string;
  accent: string;
  isFeatured?: boolean;
}

const TIERS: Record<Tier, { label: string; bg: string; color: string; ring: string }> = {
  free: {
    label: 'Découverte',
    bg: '#D1FAE5',
    color: '#065F46',
    ring: '#10B981',
  },
  essential: {
    label: 'Essentiel',
    bg: '#DBEAFE',
    color: '#1E40AF',
    ring: '#3B82F6',
  },
  premium: {
    label: 'Premium',
    bg: '#FEF3C7',
    color: '#92400E',
    ring: '#F59E0B',
  },
  signature: {
    label: 'Signature',
    bg: '#FCE7F3',
    color: '#9D174D',
    ring: '#DB2777',
  },
};

const FEATURED_RECIPES: FeatureCard[] = [
  {
    id: 'mayo-70',
    code: 'FOR-SAU-002',
    name: 'Mayonnaise Gastronomique 70 % MG',
    tier: 'signature',
    sector: 'Sauces & condiments',
    level: 'Industriel',
    description:
      'Formulation signature au profil onctueux et stable. Acidification contrôlée, émulsification sous vide, DLUO optimisée à 9 mois.',
    image:
      'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=1400&q=80',
    ph: '3,75',
    brix: '4,2',
    dluo: '9 mois',
    cost: '1,48',
    accent: '#DB2777',
    isFeatured: true,
  },
  {
    id: 'yaourt-nature',
    code: 'FOR-LAI-002',
    name: 'Yaourt nature brassé',
    tier: 'free',
    sector: 'Produits laitiers',
    level: 'Intermédiaire',
    description:
      'Texture onctueuse, goût naturel équilibré. Fermentation pilotée et stabilisation en cuve.',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    ph: '4,45',
    brix: '13,5',
    dluo: '28 j',
    cost: '0,92',
    accent: '#3B82F6',
  },
  {
    id: 'jus-orange',
    code: 'FOR-BOI-014',
    name: 'Jus d\'orange flash pasteurisé',
    tier: 'essential',
    sector: 'Boissons & jus',
    level: 'Professionnel',
    description:
      'Profil aromatique préservé. Barème thermique flash et conservation optimisée à 12 mois.',
    image:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
    ph: '3,65',
    brix: '11,8',
    dluo: '12 mois',
    cost: '1,24',
    accent: '#F59E0B',
  },
  {
    id: 'gateau-chocolat',
    code: 'FOR-PAT-009',
    name: 'Gâteau chocolat intense',
    tier: 'premium',
    sector: 'Pâtisserie',
    level: 'Expert',
    description:
      'Base moelleuse, cacao intense. Étapes de mélange et cuisson détaillées pour four ventilé.',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    ph: '6,20',
    brix: '—',
    dluo: '21 j',
    cost: '2,85',
    accent: '#7C3AED',
  },
  {
    id: 'margarine',
    code: 'FOR-GRA-005',
    name: 'Margarine végétale tartinable',
    tier: 'essential',
    sector: 'Corps gras',
    level: 'Intermédiaire',
    description:
      'Alternative 100 % végétale. Équilibre nutritionnel optimisé et texture tartinable à 4 °C.',
    image:
      'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80',
    ph: '5,10',
    brix: '4,0',
    dluo: '6 mois',
    cost: '1,67',
    accent: '#F97316',
  },
];

export const LandingFormulations: React.FC<LandingFormulationsProps> = ({
  formulations,
  onSelectFormulation,
  onEnterApp,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleCardClick = (item: FeatureCard) => {
    const matched =
      formulations.find(
        (f) =>
          f.id === item.id ||
          f.code?.toLowerCase() === item.code.toLowerCase() ||
          f.name?.toLowerCase().includes(item.name.toLowerCase().slice(0, 8))
      ) || formulations[0];

    if (matched) onSelectFormulation(matched);
    else onEnterApp('formulations');
  };

  const featured = FEATURED_RECIPES.find((r) => r.isFeatured)!;
  const rest = FEATURED_RECIPES.filter((r) => !r.isFeatured);

  return (
    <section
      id="formulations-section"
      className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══ Ambient backgrounds ══════════════════ */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[600px] h-[500px] opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(219,39,119,0.35) 0%, transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -right-32 w-[600px] h-[500px] opacity-20 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245,158,11,0.4) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══ Section header ══════════════════════ */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-6">
              <Flame className="w-3.5 h-3.5 text-[#DB2777]" strokeWidth={2.5} />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
                Formulations à la une
              </span>
            </div>

            <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-black text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
              Des recettes industrielles{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent">
                  prêtes à produire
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

            <p className="mt-5 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-xl">
              Bilan massique 100 %, paramètres physico-chimiques, coût matière estimé et
              procédé de fabrication — chaque fiche est un plan complet.
=======
export const LandingFormulations: React.FC<LandingFormulationsProps> = ({
  formulations,
  onSelectFormulation,
  onEnterApp
}) => {
  // 4 Featured Formulations matching the exact mockup
  const featuredCards = [
    {
      id: 'yaourt-nature',
      code: 'FOR-LAI-002',
      name: 'Yaourt nature',
      tierBadge: 'Gratuit',
      tierType: 'free',
      sector: 'Produits laitiers',
      level: 'Intermédiaire',
      description: 'Formulation optimisée pour une texture onctueuse et un goût naturel.',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
      specs: {
        ph: '4.45 ± 0.10',
        brix: '13.5°Bx',
        dluo: '28 jours'
      }
    },
    {
      id: 'jus-orange',
      code: 'FOR-BOI-014',
      name: 'Jus d\'orange',
      tierBadge: 'Premium',
      tierType: 'premium',
      sector: 'Boissons',
      level: 'Professionnel',
      description: 'Formule naturelle avec paramètres de pasteurisation et conservation.',
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
      specs: {
        ph: '3.65 ± 0.10',
        brix: '11.8°Bx',
        dluo: '12 mois'
      }
    },
    {
      id: 'gateau-chocolat',
      code: 'FOR-PAT-009',
      name: 'Gâteau au chocolat',
      tierBadge: 'Premium',
      tierType: 'premium',
      sector: 'Pâtisserie',
      level: 'Expert',
      description: 'Recette de base avec étapes simples et conseils pratiques.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
      specs: {
        ph: '6.20 ± 0.20',
        brix: 'N/A',
        dluo: '21 jours'
      }
    },
    {
      id: 'margarine-vegetale',
      code: 'FOR-GRA-005',
      name: 'Margarine végétale',
      tierBadge: 'Essentiel',
      tierType: 'essential',
      sector: 'Matières grasses',
      level: 'Intermédiaire',
      description: 'Alternative végétale avec équilibre nutritionnel optimisé.',
      image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80',
      specs: {
        ph: '5.10 ± 0.15',
        brix: '4.0°Bx',
        dluo: '6 mois'
      }
    }
  ];

  const handleCardClick = (item: typeof featuredCards[0]) => {
    const matched = formulations.find(f => 
      f.name.toLowerCase().includes(item.name.toLowerCase().slice(0, 5)) ||
      f.code.toLowerCase() === item.code.toLowerCase() ||
      f.id === item.id
    ) || formulations[0];

    if (matched) {
      onSelectFormulation(matched);
    } else {
      onEnterApp('formulations');
    }
  };

  return (
    <section id="formulations-section" className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching mockup */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Formulations à la une
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-500 font-medium">
              Des exemples concrets pour vous inspirer et booster vos projets.
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
            </p>
          </div>

          <button
            onClick={() => onEnterApp('formulations')}
<<<<<<< HEAD
            className="group inline-flex items-center gap-2 h-12 pl-5 pr-1.5 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white text-[13.5px] font-bold shadow-[0_10px_28px_-10px_rgba(67,56,202,0.6)] hover:shadow-[0_14px_36px_-10px_rgba(67,56,202,0.75)] transition-all active:scale-[0.98] shrink-0"
          >
            <span className="whitespace-nowrap">Voir les 800+ formules</span>
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 group-hover:translate-x-0.5 transition-all">
              <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
            </span>
          </button>
        </div>

        {/* ═══ Featured recipe — wide hero card ════ */}
        <div className="mb-5">
          <button
            onMouseEnter={() => setHoveredId(featured.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => handleCardClick(featured)}
            className="group relative w-full overflow-hidden rounded-[2rem] text-left aspect-[16/10] sm:aspect-[16/8] lg:aspect-[16/6.5] transition-all duration-500 hover:-translate-y-1"
            style={{
              boxShadow:
                hoveredId === featured.id
                  ? `0 30px 70px -25px ${featured.accent}80`
                  : '0 8px 30px -15px rgba(15,23,42,0.15)',
            }}
          >
            {/* Image */}
            <img
              src={featured.image}
              alt={featured.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"
              style={{
                background: `radial-gradient(circle at 80% 50%, ${featured.accent}80 0%, transparent 50%)`,
              }}
            />

            {/* Featured ribbon */}
            <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] text-[#0F172A] text-[10.5px] font-black uppercase tracking-[0.12em] shadow-[0_8px_20px_-6px_rgba(245,158,11,0.6)]">
              <Star className="w-3 h-3 fill-[#0F172A]" strokeWidth={2.5} />
              Recette de la semaine
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-10 lg:p-12 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <TierBadge tier={featured.tier} large />
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10.5px] font-bold uppercase tracking-[0.1em]">
                  {featured.sector}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10.5px] font-bold uppercase tracking-[0.1em]">
                  {featured.level}
                </span>
              </div>

              

              <h3 className="text-[26px] sm:text-[34px] lg:text-[40px] font-black text-white leading-[1.05] tracking-[-0.02em] mb-3">
                {featured.name}
              </h3>

              <p className="text-[13.5px] sm:text-[15px] text-white/75 leading-relaxed max-w-2xl mb-6">
                {featured.description}
              </p>

              {/* Spec strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 max-w-2xl">
                {[
                  { k: 'pH cible', v: featured.ph, icon: Droplet },
                  { k: '°Brix', v: featured.brix, icon: Sparkles },
                  { k: 'DLUO', v: featured.dluo, icon: Clock },
                  { k: 'Coût / kg', v: `${featured.cost} €`, icon: TrendingUp },
                ].map(({ k, v, icon: I }) => (
                  <div
                    key={k}
                    className="rounded-xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <I className="w-3 h-3 text-white/60" strokeWidth={2.5} />
                      <span className="text-[9.5px] font-bold uppercase tracking-wider text-white/60">
                        {k}
                      </span>
                    </div>
                    <div className="text-[14px] font-mono font-black text-white">
                      {v}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA row */}
              <div className="mt-6 flex items-center gap-3">
                <span
                  className="group/cta inline-flex items-center gap-2 h-11 pl-5 pr-1.5 rounded-full text-white text-[13px] font-bold transition-all"
                  style={{ background: featured.accent }}
                >
                  <span className="whitespace-nowrap">Ouvrir la fiche complète</span>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/25 group-hover/cta:bg-white/35 group-hover/cta:translate-x-0.5 transition-all">
                    <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
                  </span>
                </span>

                <span className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/70">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" strokeWidth={2.5} />
                  Bilan massique 100 % vérifié
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* ═══ Grid of 4 recipe cards ═══════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {rest.map((item) => {
            const isHovered = hoveredId === item.id;
            return (
              <button
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleCardClick(item)}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-slate-200/70 text-left transition-all duration-500 hover:-translate-y-1.5"
                style={{
                  boxShadow: isHovered
                    ? `0 24px 50px -20px ${item.accent}70, 0 0 0 1px ${item.accent}30`
                    : '0 2px 12px -6px rgba(15,23,42,0.08)',
                }}
              >
                {/* Colored top rim */}
                <div
                  className="h-1 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${item.accent}00, ${item.accent}, ${item.accent}00)`,
                    opacity: isHovered ? 1 : 0.6,
                  }}
                />

                {/* Image + overlay */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Tier badge */}
                  <div className="absolute top-3 left-3">
                    <TierBadge tier={item.tier} />
                  </div>

                  {/* Bookmark on hover */}
                  <span
                    className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-white/90 backdrop-blur-md transition-all duration-300"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      transform: isHovered ? 'translateY(0)' : 'translateY(-6px)',
                    }}
                  >
                    <Bookmark
                      className="w-3.5 h-3.5"
                      strokeWidth={2.5}
                      style={{ color: item.accent }}
                    />
                  </span>

                  

                  {/* Quick-view row that slides up */}
                  <div
                    className="absolute bottom-0 left-0 right-0 px-3 py-2.5 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent transition-all duration-300"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      transform: isHovered ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white">
                      <Eye className="w-3 h-3" strokeWidth={2.5} />
                      Aperçu rapide
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-white" strokeWidth={2.75} />
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-4">

                  {/* Sector + level tags */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-2">
                    <span
                      className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                      style={{
                        background: `${item.accent}15`,
                        color: item.accent,
                      }}
                    >
                      {item.sector}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600">
                      {item.level}
                    </span>
                  </div>

                  <h3 className="text-[15px] font-bold text-[#0F172A] leading-snug group-hover:text-[color:var(--accent)] transition-colors"
                    style={{ ['--accent' as any]: item.accent }}
                  >
                    {item.name}
                  </h3>

                  <p className="mt-2 text-[12px] text-slate-500 leading-relaxed line-clamp-2 flex-1">
                    {item.description}
                  </p>

                  {/* Spec strip */}
                  <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-3 gap-1.5">
                    {[
                      { k: 'pH', v: item.ph },
                      { k: 'Brix', v: item.brix },
                      { k: 'DLUO', v: item.dluo },
                    ].map(({ k, v }) => (
                      <div
                        key={k}
                        className="rounded-lg bg-slate-50 px-2 py-1.5 text-center"
                      >
                        <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          {k}
                        </div>
                        <div className="text-[11px] font-mono font-bold text-[#0F172A] mt-0.5">
                          {v}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA row */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10.5px] font-mono font-bold text-slate-400">
                      {item.cost} € / kg
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-[11.5px] font-bold transition-colors"
                      style={{ color: item.accent }}
                    >
                      Voir la fiche
                      <ArrowRight
                        className="w-3 h-3 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={2.75}
                      />
                    </span>
                  </div>
                </div>
              </button>
=======
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group shrink-0"
          >
            <span>Voir toutes les formulations (+800)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 Cards Grid matching mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCards.map((item) => {
            return (
              <div
                key={item.id}
                onClick={() => handleCardClick(item)}
                className="group cursor-pointer bg-[#fbfdff] hover:bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-blue-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 text-left"
              >
                <div>
                  {/* Photo Thumbnail with Tier Pill */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Tier Badge Top Left */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg shadow-sm ${
                        item.tierType === 'premium'
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                          : item.tierType === 'essential'
                          ? 'bg-[#0066cc] text-white'
                          : 'bg-emerald-600 text-white'
                      }`}>
                        {item.tierBadge}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    
                    {/* Tags matching mockup */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-50 text-[#0066cc] border border-blue-100">
                        {item.sector}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600">
                        {item.level}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors">
                      {item.name}
                    </h3>

                    {/* Description */}
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    {/* Fast specs preview */}
                    <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                      <div className="bg-slate-50 p-1.5 rounded-lg">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">pH</span>
                        <span className="text-[11px] font-bold text-slate-800 font-mono">{item.specs.ph}</span>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-lg">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">Brix / ES</span>
                        <span className="text-[11px] font-bold text-slate-800 font-mono">{item.specs.brix}</span>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-lg">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">DLUO</span>
                        <span className="text-[11px] font-bold text-slate-800">{item.specs.dluo}</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Card Footer Link matching mockup */}
                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0066cc] group-hover:text-[#0052a3]">
                    <span>Voir la fiche</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
            );
          })}
        </div>

<<<<<<< HEAD
        {/* ═══ Bottom info strip ═══════════════════ */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 px-6 py-5 rounded-3xl bg-white border border-slate-200/70 shadow-[0_4px_20px_-12px_rgba(15,23,42,0.1)]">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4338CA] to-[#7C3AED] flex items-center justify-center shadow-[0_4px_14px_-6px_rgba(67,56,202,0.5)]">
              <Crown className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-[#0F172A]">
                Débloquez les 800+ formulations industrielles
              </div>
              <div className="text-[12px] text-slate-500 mt-0.5">
                Dont 340+ recettes Premium, Signature et R&D.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 text-[12px] font-semibold text-slate-500">
              <Lock className="w-3.5 h-3.5 text-slate-400" strokeWidth={2.5} />
              Accès sécurisé
            </div>

            <button
              onClick={() => onEnterApp('subscription')}
              className="group inline-flex items-center gap-2 h-11 pl-5 pr-1.5 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white text-[13px] font-bold shadow-[0_8px_22px_-8px_rgba(67,56,202,0.6)] transition-all active:scale-[0.98]"
            >
              <span className="whitespace-nowrap">Voir les abonnements</span>
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 group-hover:translate-x-0.5 transition-all">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.75} />
              </span>
            </button>
          </div>
        </div>

=======
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
      </div>
    </section>
  );
};
<<<<<<< HEAD

/* ══════════════════════════════════════════════════
   Tier badge — reusable
   ══════════════════════════════════════════════════ */
const TierBadge: React.FC<{ tier: Tier; large?: boolean }> = ({ tier, large }) => {
  const t = TIERS[tier];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-black uppercase tracking-[0.1em] ${
        large
          ? 'px-3 py-1.5 text-[10.5px]'
          : 'px-2.5 py-1 text-[10px]'
      }`}
      style={{
        background: t.bg,
        color: t.color,
        boxShadow: `0 4px 12px -4px ${t.ring}50`,
      }}
    >
      {tier === 'signature' && <Star className="w-3 h-3 fill-current" strokeWidth={2.5} />}
      {tier === 'premium' && <Crown className="w-3 h-3" strokeWidth={2.5} />}
      {t.label}
    </span>
  );
};
=======
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
