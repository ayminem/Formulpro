import React, { useState } from 'react';
import {
  ArrowRight,
  Play,
  FlaskConical,
  CheckCircle2,
  Layers,
  Calculator,
  BookOpen,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  Activity,
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingHeroProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
  onExploreSectors: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onEnterApp,
  onScrollToSection,
  onExploreSectors,
}) => {
  const [activeRecipeIndex, setActiveRecipeIndex] = useState(1);

  const heroRecipes = [
    {
      code: 'FOR-BOI-014',
      name: 'Nectar de Fruits',
      sector: 'Boissons',
      ph: '4,20',
      brix: '12,5',
      viscosity: '180 mPa·s',
      dluo: '12 mois',
      cost: '1,24',
      accent: '#F97316',
      bars: [40, 62, 48, 75, 58, 88],
    },
    {
      code: 'FOR-SAU-002',
      name: 'Mayonnaise 70 %',
      sector: 'Sauces',
      ph: '3,75',
      brix: '4,2',
      viscosity: '42 000 cP',
      dluo: '9 mois',
      cost: '1,48',
      accent: '#6366F1',
      bars: [35, 55, 82, 62, 90, 72],
    },
    {
      code: 'FOR-LAI-002',
      name: 'Yaourt Brassé',
      sector: 'Laitier',
      ph: '4,45',
      brix: '14,0',
      viscosity: '3 500 cP',
      dluo: '28 jours',
      cost: '0,92',
      accent: '#14B8A6',
      bars: [50, 70, 60, 85, 55, 78],
    },
  ];

  const current = heroRecipes[activeRecipeIndex];

  return (
    <section
      id="hero-section"
      className="relative overflow-hidden bg-[#FBF9F4] pt-28 lg:pt-32 pb-20 lg:pb-24"
    >
      {/* ═══ Decorative background ════════════════ */}
      {/* Big soft coral blob top-right */}
      <div
        className="pointer-events-none absolute -top-20 right-[8%] w-[520px] h-[520px] rounded-full opacity-30 blur-[90px]"
        style={{ background: 'radial-gradient(circle, #FB7185 0%, transparent 70%)' }}
      />
      {/* Indigo blob bottom-left */}
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-[520px] h-[520px] rounded-full opacity-25 blur-[100px]"
        style={{ background: 'radial-gradient(circle, #818CF8 0%, transparent 70%)' }}
      />
      {/* Amber blob center */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/4 w-[360px] h-[360px] rounded-full opacity-20 blur-[80px]"
        style={{ background: 'radial-gradient(circle, #FBBF24 0%, transparent 70%)' }}
      />

      {/* Faint global grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 70% 60% at 50% 45%, black 30%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 45%, black 30%, transparent 90%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ═══════ LEFT — Copy ═══════════════════ */}
          <div className="lg:col-span-6 relative z-10">

            {/* Eyebrow — avatar cluster + rating */}
            <div className="inline-flex items-center gap-3 px-2.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-7">
              <div className="flex -space-x-2">
                {['#6366F1', '#F97316', '#14B8A6'].map((c, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full ring-2 ring-white flex items-center justify-center text-[9px] font-bold text-white"
                    style={{ background: c }}
                  >
                    {['R&D', 'QA', 'PM'][i]}
                  </div>
                ))}
              </div>
              <span className="text-[12px] font-medium text-slate-600">
                Adopté par <strong className="text-slate-900">2 400+</strong> pros R&D
              </span>
              <span className="flex items-center gap-0.5 text-[11px] font-bold text-amber-500">
                ★★★★★
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[40px] sm:text-[52px] lg:text-[58px] xl:text-[64px] font-black text-[#0F172A] leading-[1.05] tracking-[-0.03em]">
              Formuler vos produits alimentaires{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  sans limites
                </span>
                {/* brush underline */}
                <svg
                  className="absolute -bottom-1 left-0 w-full h-3 z-0"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M2 8C60 3 140 2 298 6"
                    stroke="#FB7185"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
              </span>
              <span className="text-slate-400">.</span>
            </h1>

            {/* Subhead */}
            <p className="mt-7 text-[16px] sm:text-[17px] leading-[1.65] text-slate-600 max-w-lg">
              <strong className="text-slate-900 font-semibold">FORMULAPRO®</strong> regroupe
              plus de 800 formulations industrielles éprouvées, des procédés HACCP détaillés
              et des calculateurs de lots puissants — pour lancer vos produits en
              <span className="text-indigo-600 font-semibold"> 3× plus vite</span>.
            </p>

            {/* CTAs — the two-button pattern from the reference */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onEnterApp('dashboard')}
                className="group inline-flex items-center gap-2.5 h-13 pl-6 pr-5 py-3.5 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white text-[14.5px] font-semibold shadow-[0_10px_30px_-8px_rgba(67,56,202,0.55)] hover:shadow-[0_15px_40px_-8px_rgba(67,56,202,0.7)] transition-all active:scale-[0.98]"
              >
                <span>Commencer gratuitement</span>
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                  <ArrowRight className="w-3 h-3" strokeWidth={2.75} />
                </span>
              </button>

              <button
                onClick={onExploreSectors}
                className="group inline-flex items-center gap-3 h-13 py-3.5 text-[14.5px] font-semibold text-slate-800"
              >
                <span className="flex items-center justify-center w-11 h-11 rounded-full bg-white border border-slate-200 shadow-[0_4px_14px_-4px_rgba(15,23,42,0.12)] group-hover:border-indigo-300 group-hover:shadow-[0_6px_20px_-4px_rgba(99,102,241,0.35)] transition-all">
                  <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600 ml-0.5" />
                </span>
                <span className="group-hover:text-indigo-700 transition-colors">
                  Voir la démo (2 min)
                </span>
              </button>
            </div>

            {/* Trust logos strip */}
            <div className="mt-14 pt-8 border-t border-slate-200/80">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
                Utilisé par les équipes R&D de
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 opacity-70">
                {[
                  { name: 'AGROVITA', weight: 'font-black' },
                  { name: 'LABORA', weight: 'font-bold' },
                  { name: 'NutriFood', weight: 'font-semibold italic' },
                  { name: 'IAA Maroc', weight: 'font-bold' },
                  { name: 'DELICE', weight: 'font-black tracking-widest' },
                ].map((brand) => (
                  <span
                    key={brand.name}
                    className={`text-[15px] text-slate-500 hover:text-slate-800 transition-colors cursor-default ${brand.weight}`}
                  >
                    {brand.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ═══════ RIGHT — Photo + floating cards ═════ */}
          <div className="lg:col-span-6 relative">
            <div className="relative max-w-[560px] mx-auto lg:ml-auto">

              {/* ── Decorative shapes ─────────────── */}

              {/* Dot grid top-right */}
              <div
                className="absolute -top-6 right-4 w-32 h-24 z-20"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, #6366F1 1.5px, transparent 1.6px)',
                  backgroundSize: '13px 13px',
                }}
              />

              {/* Coral solid circle — top-left */}
              <div className="absolute -top-4 -left-6 w-16 h-16 rounded-full bg-[#FB7185] shadow-[0_10px_30px_-8px_rgba(251,113,133,0.5)] z-20" />

              {/* Small indigo circle — bottom-right */}
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-[#6366F1] z-20" />

              {/* Amber ring — mid-right */}
              <div className="absolute top-1/3 -right-4 w-12 h-12 rounded-full border-[5px] border-[#FBBF24] z-20" />

              {/* Teal blob — mid-left, small */}
              <div className="absolute top-2/3 -left-8 w-20 h-20 bg-[#14B8A6] z-20"
                style={{ borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%' }}
              />

              {/* Purple rounded square — top-left small */}
              <div className="absolute top-24 -left-12 w-8 h-8 rounded-lg bg-[#8B5CF6] rotate-12 z-20 hidden sm:block" />

              {/* Squiggle — bottom-left */}
              <svg
                className="absolute -bottom-4 left-8 w-24 h-10 z-20"
                viewBox="0 0 100 40"
                fill="none"
              >
                <path
                  d="M2 30 C 12 5, 25 5, 35 20 S 55 35, 68 15 S 88 5, 98 20"
                  stroke="#FB7185"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* ── Main photo card ───────────────── */}
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] bg-gradient-to-br from-indigo-100 via-rose-50 to-amber-50 border border-white shadow-[0_30px_80px_-20px_rgba(15,23,42,0.25)]">
                {/* Colored backdrop circles */}
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#FB7185] opacity-30 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#6366F1] opacity-25 blur-3xl" />

                <img
                  src="https://www.themediterraneandish.com/wp-content/uploads/2026/05/TMD-Dairy-Free-Ice-Cream-Leads-04-Alt.jpg"
                  alt="Ingénieur R&D agroalimentaire consultant sa plateforme"
                  className="relative w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />

                {/* Soft warm gradient at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />

                {/* Bottom chip inside photo */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-sm">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                      <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-900">
                      Live · atelier R&D
                    </span>
                  </div>
                </div>
              </div>

              {/* ── Floating card 1 — Recipe switcher (top-left) ── */}
              <div className="absolute -left-6 sm:-left-12 top-16 w-[240px] rounded-2xl bg-white p-3 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.25)] border border-slate-100 z-30">
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100">
                  {heroRecipes.map((r, i) => (
                    <button
                      key={r.code}
                      onClick={() => setActiveRecipeIndex(i)}
                      className={`flex-1 px-1.5 py-1.5 rounded-md text-[10.5px] font-bold transition-all ${
                        activeRecipeIndex === i
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {r.sector}
                    </button>
                  ))}
                </div>
              </div>

              {/* ── Floating card 2 — pH/value card (right-mid) ── */}
              <div className="absolute -right-4 sm:-right-10 top-1/3 w-[200px] rounded-2xl bg-white p-4 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] border border-slate-100 z-30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: `${current.accent}20` }}
                    >
                      <FlaskConical
                        className="w-3.5 h-3.5"
                        strokeWidth={2.5}
                        style={{ color: current.accent }}
                      />
                    </div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      {current.code}
                    </span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" strokeWidth={2.5} />
                </div>

                <div className="text-[11px] font-semibold text-slate-900 mb-3">
                  {current.name}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-slate-50 p-2">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      pH
                    </div>
                    <div className="text-[13px] font-black font-mono text-slate-900">
                      {current.ph}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      °Brix
                    </div>
                    <div className="text-[13px] font-black font-mono text-slate-900">
                      {current.brix}
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Floating card 3 — Cost + mini chart (bottom) ── */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:-left-10 w-[240px] rounded-2xl bg-white p-4 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.25)] border border-slate-100 z-30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
                    </div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      Coût matière
                    </span>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="text-[20px] font-black font-mono text-slate-900 leading-none">
                      {current.cost} €<span className="text-[12px] text-slate-400 font-bold">/kg</span>
                    </div>
                    <div className="mt-1 text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" strokeWidth={2.75} />
                      -12 % vs. standard
                    </div>
                  </div>

                  {/* Mini bar chart */}
                  <div className="flex items-end gap-1 h-10">
                    {current.bars.map((h, i) => (
                      <div
                        key={i}
                        className="w-2 rounded-sm transition-all duration-500"
                        style={{
                          height: `${h}%`,
                          background:
                            i === current.bars.length - 2
                              ? current.accent
                              : `${current.accent}40`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Small floating badge — 800+ ── */}
              <div className="absolute -top-3 left-1/3 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0F172A] shadow-[0_15px_40px_-10px_rgba(15,23,42,0.5)] z-40">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" strokeWidth={2.5} />
                <span className="text-[11.5px] font-bold text-white">
                  800+ formules
                </span>
              </div>

              {/* ── Small floating badge — ISO ── */}
              <div className="absolute bottom-1/4 -right-6 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 shadow-[0_15px_40px_-10px_rgba(15,23,42,0.18)] z-40">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" strokeWidth={2.5} />
                <span className="text-[11.5px] font-bold text-slate-900">
                  ISO 22000
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom fade into next section */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#FBF9F4]" />
    </section>
  );
};
