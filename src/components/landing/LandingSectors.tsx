import React, { useState } from 'react';
import { Sector, NavigationTab } from '../../types';
<<<<<<< HEAD
import {
  ArrowRight,
  Search,
  Layers,
  Sparkles,
  Beef,
  Milk,
  Wine,
  Croissant,
  Cake,
  Candy,
  Coffee,
  Salad,
  Fish,
  Wheat,
  Cookie,
  Utensils,
  TrendingUp,
} from 'lucide-react';
=======
import { ArrowRight, Search, Layers, Sparkles } from 'lucide-react';
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03

interface LandingSectorsProps {
  sectors: Sector[];
  onSelectSector: (sector: Sector) => void;
  onEnterApp: (tab?: NavigationTab) => void;
}

<<<<<<< HEAD
interface CuratedSector {
  id: string;
  name: string;
  count: number;
  image: string;
  tag: string;
  accent: string;
}

const FEATURED: CuratedSector[] = [
  {
    id: 'dairy',
    name: 'Produits laitiers',
    count: 142,
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
    tag: 'Laitier',
    accent: '#3B82F6',
  },
  {
    id: 'sauces',
    name: 'Sauces & condiments',
    count: 187,
    image:
      'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=900&q=80',
    tag: 'Émulsions',
    accent: '#FB7185',
  },
  {
    id: 'beverages',
    name: 'Boissons & jus',
    count: 96,
    image:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80',
    tag: 'Liquides',
    accent: '#F59E0B',
  },
  {
    id: 'bakery',
    name: 'Boulangerie & viennoiserie',
    count: 118,
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
    tag: 'Panification',
    accent: '#D97706',
  },
  {
    id: 'pastry',
    name: 'Pâtisserie & biscuiterie',
    count: 134,
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    tag: 'Sucré',
    accent: '#DB2777',
  },
  {
    id: 'confectionery',
    name: 'Confiserie & chocolat',
    count: 87,
    image:
      'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=900&q=80',
    tag: 'Bonbons',
    accent: '#7C3AED',
  },
];

const COMPACT: { id: string; name: string; count: number; icon: typeof Beef; color: string; soft: string }[] = [
  { id: 'meat', name: 'Viandes & charcuterie', count: 62, icon: Beef, color: '#DC2626', soft: '#FEE2E2' },
  { id: 'fish', name: 'Produits de la mer', count: 34, icon: Fish, color: '#0891B2', soft: '#CFFAFE' },
  { id: 'cereals', name: 'Céréales & dérivés', count: 78, icon: Wheat, color: '#CA8A04', soft: '#FEF9C3' },
  { id: 'coffee', name: 'Café, thé & infusions', count: 41, icon: Coffee, color: '#78350F', soft: '#FED7AA' },
  { id: 'salads', name: 'Salades & traiteur', count: 55, icon: Salad, color: '#16A34A', soft: '#DCFCE7' },
  { id: 'snacks', name: 'Snacking & apéritif', count: 71, icon: Cookie, color: '#EA580C', soft: '#FFEDD5' },
];

export const LandingSectors: React.FC<LandingSectorsProps> = ({
  sectors,
  onSelectSector,
  onEnterApp,
}) => {
  const [hovered, setHovered] = useState<string | null>(null);

  const findReal = (curated: { id: string; name: string }) =>
    sectors.find(
      (s) =>
        s.id === curated.id ||
        s.name.toLowerCase().includes(curated.name.toLowerCase().slice(0, 6))
    ) || sectors[0];

  return (
    <section
      id="sectors-section"
      className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══ Ambient background ══════════════════ */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 w-[600px] h-[500px] opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(251,113,133,0.4) 0%, transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-40 w-[550px] h-[500px] opacity-20 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══ Section header ══════════════════════ */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-6">
              <Layers className="w-3.5 h-3.5 text-[#4338CA]" strokeWidth={2.5} />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
                40 filières agroalimentaires
              </span>
            </div>

            <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-black text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
              Explorez les secteurs qui vous{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent">
                  concernent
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
              Chaque filière dispose de sa propre fiche : paramètres techniques, formulations
              éprouvées, procédés industriels et points critiques de contrôle.
            </p>
          </div>

          {/* Quick search prompt */}
          <div className="shrink-0">
            <button
              onClick={() => onEnterApp('sectors')}
              className="group inline-flex items-center gap-2 h-12 pl-4 pr-1.5 rounded-full bg-white border border-slate-200 hover:border-[#4338CA]/40 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.12)] hover:shadow-[0_10px_28px_-10px_rgba(67,56,202,0.4)] transition-all"
            >
              <Search className="w-4 h-4 text-slate-400 group-hover:text-[#4338CA] transition-colors" strokeWidth={2.5} />
              <span className="text-[13px] font-semibold text-slate-600 group-hover:text-[#0F172A] transition-colors">
                Chercher un secteur…
              </span>
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#4338CA] group-hover:bg-[#3730A3] text-white group-hover:translate-x-0.5 transition-all">
                <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
              </span>
            </button>
          </div>
        </div>

        {/* ═══ Featured sectors — large photo grid ════ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-5">
          {FEATURED.map((sec, idx) => {
            const isHovered = hovered === sec.id;
            return (
              <button
                key={sec.id}
                onMouseEnter={() => setHovered(sec.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => {
                  const real = findReal(sec);
                  if (real) onSelectSector(real);
                  else onEnterApp('sectors');
                }}
                className="group relative overflow-hidden rounded-3xl text-left aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3] transition-all duration-500 hover:-translate-y-1.5"
                style={{
                  boxShadow: isHovered
                    ? `0 28px 60px -22px ${sec.accent}90, 0 0 0 1px ${sec.accent}40`
                    : '0 4px 20px -12px rgba(15,23,42,0.12)',
                }}
              >
                {/* Image */}
                <img
                  src={sec.image}
                  alt={sec.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Cinematic dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/5" />

                {/* Colored tint on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"
                  style={{
                    background: `radial-gradient(circle at 30% 100%, ${sec.accent}80 0%, transparent 60%)`,
                  }}
                />

                {/* Top row — tag pill + live dot */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10.5px] font-bold uppercase tracking-[0.1em]">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: sec.accent }}
                    />
                    {sec.tag}
                  </span>

                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/20 group-hover:bg-white group-hover:border-white transition-all">
                    <ArrowRight
                      className="w-3.5 h-3.5 text-white group-hover:text-[#0F172A] group-hover:-rotate-45 transition-all duration-300"
                      strokeWidth={2.5}
                    />
                  </span>
                </div>

                {/* Bottom content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-[19px] sm:text-[20px] font-black text-white leading-tight tracking-tight">
                    {sec.name}
                  </h3>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-white/85">
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black"
                        style={{ background: sec.accent }}
                      >
                        {sec.count}
                      </span>
                      formulations disponibles
                    </span>

                    {/* animated indicator on hover */}
                    <span
                      className="text-[11px] font-bold transition-all duration-300"
                      style={{
                        color: sec.accent,
                        opacity: isHovered ? 1 : 0,
                        transform: isHovered ? 'translateX(0)' : 'translateX(6px)',
                      }}
                    >
                      Explorer →
                    </span>
                  </div>
                </div>

                {/* Bottom accent bar */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 origin-left transition-transform duration-500"
                  style={{
                    background: sec.accent,
                    transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </button>
=======
export const LandingSectors: React.FC<LandingSectorsProps> = ({
  sectors,
  onSelectSector,
  onEnterApp
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [sectorSearch, setSectorSearch] = useState<string>('');

  // Curated prominent mockup sectors with high-res photography matching the mockups
  const curatedSectorCards = [
    {
      id: 'dairy',
      name: 'Produits laitiers',
      count: 14,
      image: 'https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=600&q=80',
      description: 'Fromages, yaourts, beurres, laits fermentés et crèmes glacées.'
    },
    {
      id: 'sauces',
      name: 'Sauces & condiments',
      count: 18,
      image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=600&q=80',
      description: 'Mayonnaises, ketchups, vinaigrettes, marinades et émulsions.'
    },
    {
      id: 'beverages',
      name: 'Boissons',
      count: 7,
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
      description: 'Jus, nectars, sodas, sirops, boissons énergétiques et infusions.'
    },
    {
      id: 'bakery',
      name: 'Boulangerie & viennoiserie',
      count: 10,
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
      description: 'Pains spéciaux, brioches, viennoiseries et pâtes levées.'
    },
    {
      id: 'pastry',
      name: 'Pâtisserie',
      count: 11,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
      description: 'Gâteaux, entremets, crèmes, ganaches et biscuits industriels.'
    },
    {
      id: 'confectionery',
      name: 'Confiserie',
      count: 8,
      image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=600&q=80',
      description: 'Bonbons gélifiés, caramels, sucettes, dragées et chocolats.'
    }
  ];

  return (
    <section id="sectors-section" className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching mockup */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Explorez nos secteurs
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-500 font-medium">
              Des ressources adaptées à tous les secteurs de l'industrie agroalimentaire.
            </p>
          </div>

          <button
            onClick={() => onEnterApp('sectors')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group shrink-0"
          >
            <span>Voir tous les secteurs (40)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Sector Photographic Cards Grid matching mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {curatedSectorCards.map((sec) => {
            const matchedSector = sectors.find(s => 
              s.name.toLowerCase().includes(sec.name.toLowerCase().slice(0, 5)) ||
              s.id === sec.id
            ) || sectors[0];

            return (
              <div
                key={sec.id}
                onClick={() => {
                  if (matchedSector) onSelectSector(matchedSector);
                  else onEnterApp('sectors');
                }}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-blue-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1"
              >
                {/* Photo Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={sec.image}
                    alt={sec.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Card Content matching mockup */}
                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors leading-snug line-clamp-1">
                      {sec.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 font-medium">
                      {sec.count} formulations
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-end">
                    <div className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-[#0066cc] text-slate-500 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
            );
          })}
        </div>

<<<<<<< HEAD
        {/* ═══ Compact sectors strip ═══════════════ */}
        <div className="rounded-3xl bg-white border border-slate-200/70 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.1)] overflow-hidden">

          {/* Header row */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#4338CA]" strokeWidth={2.5} />
              <span className="text-[12.5px] font-bold text-[#0F172A]">
                Autres filières industrielles
              </span>
            </div>
            <button
              onClick={() => onEnterApp('sectors')}
              className="group inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#4338CA] hover:text-[#3730A3] transition-colors"
            >
              <span>Voir les 40 filières</span>
              <ArrowRight
                className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                strokeWidth={2.5}
              />
            </button>
          </div>

          {/* Grid of compact items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 lg:divide-y divide-slate-100">
            {COMPACT.map((c, i) => {
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  onClick={() => onEnterApp('sectors')}
                  className={`group flex items-center gap-3.5 px-6 py-4 hover:bg-slate-50/70 transition-colors text-left ${
                    i % 2 === 0 ? 'sm:border-r sm:border-slate-100' : ''
                  } ${i % 3 !== 2 ? 'lg:border-r lg:border-slate-100' : ''}`}
                >
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                    style={{ background: c.soft, color: c.color }}
                  >
                    <Icon className="w-4.5 h-4.5" strokeWidth={2.5} />
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="block text-[13.5px] font-bold text-[#0F172A] truncate">
                      {c.name}
                    </span>
                    <span className="block text-[11.5px] text-slate-500 mt-0.5">
                      <span
                        className="font-bold font-mono"
                        style={{ color: c.color }}
                      >
                        {c.count}
                      </span>{' '}
                      formulations
                    </span>
                  </span>

                  <ArrowRight
                    className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-700 group-hover:translate-x-0.5 transition-all shrink-0"
                    strokeWidth={2.5}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* ═══ Bottom CTA band ═════════════════════ */}
        <div className="mt-12 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] px-6 sm:px-10 py-8 sm:py-10">

          {/* Decorative blurred orbs */}
          <div className="pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full bg-[#8B5CF6] opacity-30 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-[#FB7185] opacity-25 blur-[80px]" />

          {/* Faint dot grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'radial-gradient(circle, #FFFFFF 1px, transparent 1.2px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4 max-w-xl">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-amber-300" strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/60">
                  Vous ne trouvez pas votre filière ?
                </span>
                <h3 className="mt-1 text-[20px] sm:text-[22px] font-black text-white leading-tight tracking-tight">
                  40 secteurs couverts — du snacking au nutrition spécialisée.
                </h3>
                <p className="mt-2 text-[13px] text-white/70 leading-relaxed">
                  Parcourez le catalogue complet, filtrez par famille de produits, et accédez
                  directement aux formulations.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                onClick={() => onEnterApp('sectors')}
                className="group inline-flex items-center gap-2 h-12 pl-5 pr-1.5 rounded-full bg-white text-[#0F172A] text-[13.5px] font-bold hover:bg-slate-100 transition-all active:scale-[0.98] shadow-[0_10px_30px_-10px_rgba(255,255,255,0.3)]"
              >
                <span className="whitespace-nowrap">Explorer les 40 secteurs</span>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#4338CA] text-white group-hover:translate-x-0.5 transition-all">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
                </span>
              </button>

              <button
                onClick={() => onEnterApp('formulations')}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[13.5px] font-semibold hover:bg-white/15 transition-colors"
              >
                <Utensils className="w-4 h-4" strokeWidth={2.5} />
                <span>Voir les formulations</span>
              </button>
            </div>
          </div>
=======
        {/* Bottom Fast Search / Direct Access Banner */}
        <div className="mt-8 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Vous recherchez un secteur spécifique ?</p>
              <p className="text-[11px] text-slate-500">Plats cuisinés, charcuterie, corps gras, arômes, snacking, nutrition sportive...</p>
            </div>
          </div>

          <button
            onClick={() => onEnterApp('sectors')}
            className="w-full sm:w-auto px-4 py-2 bg-slate-100 hover:bg-blue-50 hover:text-[#0066cc] text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-colors shrink-0"
          >
            Explorer le catalogue complet des 40 filières
          </button>
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
        </div>

      </div>
    </section>
  );
<<<<<<< HEAD
};
=======
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
