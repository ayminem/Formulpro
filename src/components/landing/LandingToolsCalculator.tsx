<<<<<<< HEAD
import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import {
  Calculator,
  Scale,
  Coins,
  ArrowRightLeft,
  TrendingDown,
  ClipboardCheck,
=======
import React, { useState } from 'react';
import { 
  Calculator, 
  Scale, 
  Coins, 
  ArrowRightLeft, 
  TrendingDown, 
  ClipboardCheck, 
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Zap,
<<<<<<< HEAD
  TrendingUp,
  Beaker,
  MousePointer2,
  RotateCcw,
  Award,
  Gauge,
  ShieldCheck,
  Command,
=======
  Sliders
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingToolsCalculatorProps {
  onEnterApp: (tab?: NavigationTab) => void;
}

<<<<<<< HEAD
interface Tool {
  id: string;
  title: string;
  description: string;
  icon: typeof Calculator;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  badge: string;
  live?: boolean;
}

const TOOLS: Tool[] = [
  { id: 'batch', title: 'Calculateur de lot', description: 'Adaptez vos recettes à n\'importe quel volume.', icon: Calculator, accent: '#4338CA', accentSoft: '#EEF2FF', accentGlow: 'rgba(67,56,202,0.4)', badge: 'Essentiel', live: true },
  { id: 'mass-balance', title: 'Bilan massique', description: 'Contrôlez vos équilibres au gramme près.', icon: Scale, accent: '#0D9488', accentSoft: '#CCFBF1', accentGlow: 'rgba(13,148,136,0.4)', badge: 'Précision' },
  { id: 'costing', title: 'Coût de revient', description: 'Optimisez vos marges par kg de produit fini.', icon: Coins, accent: '#D97706', accentSoft: '#FEF3C7', accentGlow: 'rgba(217,119,6,0.4)', badge: 'Rentabilité' },
  { id: 'converter', title: 'Convertisseur d\'unités', description: 'Plus de 50 unités : densité, Brix, viscosité.', icon: ArrowRightLeft, accent: '#7C3AED', accentSoft: '#EDE9FE', accentGlow: 'rgba(124,58,237,0.4)', badge: 'Instantané', live: true },
  { id: 'losses', title: 'Pertes procédé', description: 'Anticipez vos rendements réels.', icon: TrendingDown, accent: '#DB2777', accentSoft: '#FCE7F3', accentGlow: 'rgba(219,39,119,0.4)', badge: 'Rendement' },
  { id: 'checklist', title: 'Checklist production', description: 'Sécurisez votre fabrication étape par étape.', icon: ClipboardCheck, accent: '#2563EB', accentSoft: '#DBEAFE', accentGlow: 'rgba(37,99,235,0.4)', badge: 'Qualité' },
];

interface Preset {
  id: 'mayo' | 'jus' | 'sauce';
  label: string;
  short: string;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  code: string;
  industryCost: number;
  industryYield: number;
  ingredients: { name: string; pct: number; costPerKg: number }[];
}

const PRESETS: Preset[] = [
  {
    id: 'mayo', label: 'Mayonnaise Gastronomique 70 %', short: 'Mayonnaise',
    accent: '#DB2777', accentSoft: '#FCE7F3', accentGlow: 'rgba(219,39,119,0.45)', code: 'FOR-SAU-002',
    industryCost: 1.62, industryYield: 97.5,
    ingredients: [
      { name: 'Huile végétale raffinée', pct: 70.0, costPerKg: 1.85 },
      { name: 'Eau adoucie', pct: 17.5, costPerKg: 0.02 },
      { name: 'Jaune d\'œuf pasteurisé', pct: 5.5, costPerKg: 4.6 },
      { name: 'Moutarde & condiments', pct: 4.8, costPerKg: 2.3 },
      { name: 'Vinaigre & stabilisants', pct: 2.2, costPerKg: 1.95 },
    ],
  },
  {
    id: 'jus', label: 'Jus d\'Orange Flash Pasteurisé', short: 'Jus',
    accent: '#F59E0B', accentSoft: '#FEF3C7', accentGlow: 'rgba(245,158,11,0.45)', code: 'FOR-BOI-014',
    industryCost: 1.34, industryYield: 98.2,
    ingredients: [
      { name: 'Eau osmosée', pct: 55.0, costPerKg: 0.02 },
      { name: 'Concentré d\'orange 65°Bx', pct: 35.0, costPerKg: 3.2 },
      { name: 'Sirop de sucre 65°Bx', pct: 9.0, costPerKg: 1.15 },
      { name: 'Acide citrique & arômes', pct: 1.0, costPerKg: 3.8 },
    ],
  },
  {
    id: 'sauce', label: 'Sauce Tomate Cuisinée', short: 'Sauce',
    accent: '#DC2626', accentSoft: '#FEE2E2', accentGlow: 'rgba(220,38,38,0.45)', code: 'FOR-SAU-011',
    industryCost: 1.28, industryYield: 97.8,
    ingredients: [
      { name: 'Purée de tomate DCT', pct: 40.0, costPerKg: 1.45 },
      { name: 'Eau de dilution', pct: 45.0, costPerKg: 0.02 },
      { name: 'Huile d\'olive extra vierge', pct: 6.0, costPerKg: 7.2 },
      { name: 'Oignons & ail sués', pct: 5.0, costPerKg: 2.1 },
      { name: 'Sel, sucre & basilic', pct: 4.0, costPerKg: 3.5 },
    ],
  },
];

export const LandingToolsCalculator: React.FC<LandingToolsCalculatorProps> = ({
  onEnterApp,
}) => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [batchKg, setBatchKg] = useState(500);
  const [lossPct, setLossPct] = useState(1.2);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [tick, setTick] = useState(0);
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [showToast, setShowToast] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const preset = PRESETS[presetIdx];

  // ── Mouse tracking for aurora + tilt ─────────────
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  const onPanelMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -3, y: x * 3 });
  }, []);

  const onPanelMouseLeave = useCallback(() => setTilt({ x: 0, y: 0 }), []);

  // Live tick
  useEffect(() => {
    const t = setInterval(() => setTick((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === '+' || e.key === '=') setBatchKg((v) => Math.min(5000, v + 100));
      if (e.key === '-' || e.key === '_') setBatchKg((v) => Math.max(20, v - 100));
      if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
        setBatchKg(500);
        setLossPct(1.2);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ── Real-time calculations ──────────────────────
  const rows = useMemo(() =>
    preset.ingredients.map((ing) => {
      const qty = (batchKg * ing.pct) / 100;
      return { ...ing, qty, cost: qty * ing.costPerKg };
    }),
    [preset, batchKg]
  );

  const totalCost = useMemo(() => rows.reduce((s, r) => s + r.cost, 0), [rows]);
  const totalMass = useMemo(() => rows.reduce((s, r) => s + r.qty, 0), [rows]);
  const lossKg = (totalMass * lossPct) / 100;
  const netOutput = totalMass - lossKg;
  const costPerKg = netOutput > 0 ? totalCost / netOutput : 0;

  const costDelta = ((costPerKg - preset.industryCost) / preset.industryCost) * 100;
  const yieldPct = (netOutput / totalMass) * 100;

  const maxPct = Math.max(...preset.ingredients.map((i) => i.pct));
  const batchRangeFill = ((batchKg - 20) / (5000 - 20)) * 100;
  const lossRangeFill = (lossPct / 5) * 100;
  const vesselFill = batchRangeFill / 100;

  const isDirty = batchKg !== 500 || lossPct !== 1.2 || presetIdx !== 0;

  const handleReset = () => {
    setBatchKg(500);
    setLossPct(1.2);
    setPresetIdx(0);
  };

  const handleCTA = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      onEnterApp('tools');
    }, 1400);
  };

  // Donut segments — cost contribution
  const donutSegments = rows.map((r, i) => ({
    value: r.cost,
    color: i === 0 ? preset.accent : `${preset.accent}${['CC', '99', '77', '55', '33', '20'][i - 1] ?? '20'}`,
    label: r.name,
    pct: (r.cost / totalCost) * 100,
  }));

  return (
    <section
      ref={sectionRef}
      id="tools-section"
      onMouseMove={onMouseMove}
      className="relative py-20 sm:py-28 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══════════ AMBIENT ═══════════ */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70 transition-[background] duration-700"
        style={{
          background: `
            radial-gradient(ellipse 55% 45% at ${15 + mousePos.x * 15}% 15%, ${preset.accent}22 0%, transparent 60%),
            radial-gradient(ellipse 50% 45% at ${85 - mousePos.x * 15}% 75%, rgba(67,56,202,0.20) 0%, transparent 65%),
            radial-gradient(ellipse 45% 40% at ${50 + mousePos.y * 15}% 50%, rgba(217,119,6,0.15) 0%, transparent 60%)
          `,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] animate-[gridScroll_32s_linear_infinite]"
        style={{
          backgroundImage:
            'linear-gradient(#D97706 1px, transparent 1px), linear-gradient(90deg, #D97706 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 65% 55% at 50% 45%, black 25%, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 65% 55% at 50% 45%, black 25%, transparent 85%)',
        }}
      />
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className="pointer-events-none absolute rounded-full animate-[floatParticle_22s_linear_infinite]"
          style={{
            width: i % 2 === 0 ? 4 : 6,
            height: i % 2 === 0 ? 4 : 6,
            left: `${10 + i * 18}%`,
            top: `${15 + (i % 3) * 25}%`,
            background: PRESETS[i % PRESETS.length].accent,
            opacity: 0.3,
            animationDelay: `${i * 3.5}s`,
            filter: 'blur(0.5px)',
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══════════ HEADER ═══════════ */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-6 relative">
              <span
                className="absolute inset-0 rounded-full opacity-40 blur-md"
                style={{ background: `linear-gradient(90deg, #D97706, #DB2777, #7C3AED)` }}
              />
              <Calculator className="relative w-3.5 h-3.5 text-[#D97706]" strokeWidth={2.5} />
              <span className="relative text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
                Outils & calculateurs · 12 disponibles
              </span>
            </div>

            <h2 className="text-[34px] sm:text-[46px] lg:text-[52px] font-black text-[#0F172A] leading-[1.05] tracking-[-0.03em]">
              Gagnez en précision,{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#D97706] via-[#DB2777] to-[#7C3AED] bg-clip-text text-transparent">
                  seconde après seconde
                </span>
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 z-0"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M2 8C60 3 140 2 298 6"
                    stroke="#FB7185"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </svg>
              </span>
              <span className="text-slate-300">.</span>
            </h2>

            <p className="mt-6 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-xl">
              Dimensionnez vos lots, calculez vos coûts, anticipez vos pertes et sécurisez
              votre production — le tout dans des calculateurs professionnels haute précision.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {[
                { label: 'Temps réel', color: '#10B981' },
                { label: 'Normes NM & ONSSA', color: '#2563EB' },
                { label: 'Export PDF / Excel', color: '#D97706' },
              ].map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600"
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: b.color }} />
                  {b.label}
                </span>
              ))}
            </div>
=======
export const LandingToolsCalculator: React.FC<LandingToolsCalculatorProps> = ({
  onEnterApp
}) => {
  // 6 Tools from the mockup
  const tools = [
    {
      id: 'batch',
      title: 'Calculateur de lot',
      description: 'Adapter vos recettes',
      icon: Calculator,
      badge: 'Essentiel'
    },
    {
      id: 'mass-balance',
      title: 'Bilan massique',
      description: 'Contrôler vos équilibres',
      icon: Scale,
      badge: 'Précision'
    },
    {
      id: 'costing',
      title: 'Coût de revient',
      description: 'Optimiser vos marges',
      icon: Coins,
      badge: 'Rentabilité'
    },
    {
      id: 'converter',
      title: 'Convertisseur d\'unités',
      description: 'Plus de 50 unités',
      icon: ArrowRightLeft,
      badge: 'Instantané'
    },
    {
      id: 'losses',
      title: 'Pertes procédé',
      description: 'Anticiper vos rendements',
      icon: TrendingDown,
      badge: 'Rendement'
    },
    {
      id: 'checklist',
      title: 'Checklist production',
      description: 'Sécuriser votre fabrication',
      icon: ClipboardCheck,
      badge: 'Qualité'
    }
  ];

  // Interactive Live Batch Scaler Simulation
  const [targetBatchKg, setTargetBatchKg] = useState<number>(500);
  const [activePreset, setActivePreset] = useState<'mayo' | 'jus' | 'sauce'>('mayo');

  const presets = {
    mayo: {
      name: 'Mayonnaise Gastronomique 70% MG',
      base: 100,
      ingredients: [
        { name: 'Huile végétale raffinée', pct: 70.0, costPerKg: 1.85 },
        { name: 'Eau adoucie', pct: 17.5, costPerKg: 0.02 },
        { name: 'Jaune d\'œuf pasteurisé', pct: 5.5, costPerKg: 4.60 },
        { name: 'Moutarde & condiments', pct: 4.8, costPerKg: 2.30 },
        { name: 'Vinaigre & stabilisants', pct: 2.2, costPerKg: 1.95 }
      ]
    },
    jus: {
      name: 'Jus d\'Orange & Pulpe Flash',
      base: 100,
      ingredients: [
        { name: 'Eau osmosée', pct: 55.0, costPerKg: 0.02 },
        { name: 'Concentré de jus d\'orange 65°Bx', pct: 35.0, costPerKg: 3.20 },
        { name: 'Sirop de sucre 65°Bx', pct: 9.0, costPerKg: 1.15 },
        { name: 'Acide citrique & arômes', pct: 1.0, costPerKg: 3.80 }
      ]
    },
    sauce: {
      name: 'Sauce Tomate Cuisinée Herbes',
      base: 100,
      ingredients: [
        { name: 'Purée de tomate double concentré', pct: 40.0, costPerKg: 1.45 },
        { name: 'Eau de dilution', pct: 45.0, costPerKg: 0.02 },
        { name: 'Huile d\'olive vierge extra', pct: 6.0, costPerKg: 7.20 },
        { name: 'Oignons & ail sués', pct: 5.0, costPerKg: 2.10 },
        { name: 'Sel, sucre & basilic', pct: 4.0, costPerKg: 3.50 }
      ]
    }
  };

  const currentPreset = presets[activePreset];
  const totalCost = currentPreset.ingredients.reduce((acc, ing) => {
    const qty = (targetBatchKg * ing.pct) / 100;
    return acc + qty * ing.costPerKg;
  }, 0);

  const costPerKg = totalCost / targetBatchKg;

  return (
    <section id="tools-section" className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching mockup */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Outils & calculateurs
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-500 font-medium">
              Des outils puissants pour gagner en précision et en productivité.
            </p>
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
          </div>

          <button
            onClick={() => onEnterApp('tools')}
<<<<<<< HEAD
            className="group relative inline-flex items-center gap-2 h-12 pl-5 pr-1.5 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white text-[13.5px] font-bold shadow-[0_12px_32px_-10px_rgba(67,56,202,0.65)] hover:shadow-[0_16px_40px_-10px_rgba(67,56,202,0.8)] transition-all active:scale-[0.98] shrink-0 overflow-hidden"
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <span className="relative whitespace-nowrap">Ouvrir tous les outils</span>
            <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 group-hover:translate-x-0.5 transition-all">
              <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
            </span>
          </button>
        </div>

        {/* ═══════════ TOOL RIBBON ═══════════ */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-12">
          {TOOLS.map((t, idx) => {
            const Icon = t.icon;
            const isHovered = hoveredTool === t.id;
            return (
              <button
                key={t.id}
                onMouseEnter={() => setHoveredTool(t.id)}
                onMouseLeave={() => setHoveredTool(null)}
                onClick={() => onEnterApp('tools')}
                className="group relative rounded-2xl bg-white border border-slate-200/70 p-4 text-center transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  boxShadow: isHovered
                    ? `0 24px 50px -18px ${t.accentGlow}, 0 0 0 1px ${t.accent}30`
                    : '0 2px 12px -6px rgba(15,23,42,0.08)',
                  animationDelay: `${idx * 40}ms`,
                }}
              >
                <div
                  className="pointer-events-none absolute -top-12 -right-12 w-24 h-24 rounded-full blur-[40px] transition-opacity duration-500"
                  style={{ background: t.accent, opacity: isHovered ? 0.3 : 0 }}
                />
                <div
                  className="absolute top-0 left-4 right-4 h-[2px] rounded-full transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${t.accent}, transparent)`,
                    opacity: isHovered ? 1 : 0,
                  }}
                />
                <span
                  className="relative mx-auto w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-all duration-500"
                  style={{
                    background: isHovered ? t.accent : t.accentSoft,
                    color: isHovered ? '#fff' : t.accent,
                    boxShadow: isHovered
                      ? `0 12px 24px -8px ${t.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.3)`
                      : `0 4px 14px -6px ${t.accentGlow}`,
                    transform: isHovered ? 'scale(1.08) rotate(-6deg)' : 'scale(1)',
                  }}
                >
                  <Icon className="w-5 h-5" strokeWidth={2.5} />
                </span>
                <div
                  className="relative text-[12.5px] font-bold leading-tight transition-colors"
                  style={{ color: isHovered ? t.accent : '#0F172A' }}
                >
                  {t.title}
                </div>
                <div
                  className="mt-1.5 text-[10.5px] text-slate-500 leading-tight transition-all duration-300 hidden sm:block overflow-hidden"
                  style={{ maxHeight: isHovered ? 40 : 0, opacity: isHovered ? 1 : 0 }}
                >
                  {t.description}
                </div>
                <div
                  className="relative mt-2 inline-flex items-center gap-1 text-[9.5px] font-black uppercase tracking-[0.1em] px-2 py-0.5 rounded-full transition-all"
                  style={{
                    background: isHovered ? t.accent : t.accentSoft,
                    color: isHovered ? '#fff' : t.accent,
                  }}
                >
                  {t.live && (
                    <span className="relative flex w-1.5 h-1.5">
                      <span
                        className="absolute inset-0 rounded-full animate-ping opacity-75"
                        style={{ background: isHovered ? '#fff' : t.accent }}
                      />
                      <span
                        className="relative w-1.5 h-1.5 rounded-full"
                        style={{ background: isHovered ? '#fff' : t.accent }}
                      />
                    </span>
                  )}
                  {t.badge}
                </div>
              </button>
=======
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group shrink-0"
          >
            <span>Voir tous les outils</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Tools Row matching mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-10">
          {tools.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.id}
                onClick={() => onEnterApp('tools')}
                className="group cursor-pointer bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-blue-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0066cc] text-[#0066cc] group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors line-clamp-1">
                  {t.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                  {t.description}
                </p>
              </div>
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
            );
          })}
        </div>

<<<<<<< HEAD
        {/* ═══════════ CALCULATOR PANEL ═══════════ */}
        <div
          className="relative"
          style={{ perspective: '1400px' }}
        >
          {/* Decorative layers */}
          <div
            className="absolute inset-0 rounded-[2.5rem] rotate-[1.2deg] transition-colors duration-700"
            style={{ background: `${preset.accent}08`, border: `1px solid ${preset.accent}15` }}
          />
          <div
            className="absolute inset-0 rounded-[2.5rem] -rotate-[0.8deg] transition-colors duration-700"
            style={{ background: `${preset.accent}05`, border: `1px solid ${preset.accent}10` }}
          />

          {/* Main panel — tilts on cursor */}
          <div
            onMouseMove={onPanelMouseMove}
            onMouseLeave={onPanelMouseLeave}
            className="relative rounded-[2.5rem] bg-white border border-slate-200/70 shadow-[0_30px_80px_-24px_rgba(15,23,42,0.25)] overflow-hidden transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Animated top rim */}
            <div
              className="h-2 transition-colors duration-700"
              style={{
                background: `linear-gradient(90deg, ${preset.accent}00, ${preset.accent}, ${preset.accent}CC, ${preset.accent}, ${preset.accent}00)`,
                backgroundSize: '200% 100%',
                animation: 'shimmer 3.5s linear infinite',
              }}
            />

            {/* Watermark */}
            <div
              className="pointer-events-none absolute top-4 right-8 text-[80px] sm:text-[120px] font-black leading-none select-none transition-colors duration-700 hidden sm:block"
              style={{ color: `${preset.accent}06` }}
            >
              {preset.code}
            </div>

            {/* ═══ STATUS BAR ═══ */}
            <div className="relative border-b border-slate-100 px-6 sm:px-8 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 bg-slate-50/40">
              <span className="inline-flex items-center gap-2">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                  <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-[10.5px] font-black uppercase tracking-[0.14em] text-emerald-700">
                  Prêt à produire
                </span>
              </span>

              <span className="hidden sm:block w-px h-3 bg-slate-200" />

              {/* 3 mini gauges */}
              <div className="flex items-center gap-5 flex-wrap">
                <MiniGauge label="Coût" value={Math.min(100, 100 - Math.abs(costDelta) * 4)} accent={costDelta <= 0 ? '#10B981' : '#DC2626'} suffix={costDelta <= 0 ? 'compétitif' : 'élevé'} />
                <MiniGauge label="Rendement" value={yieldPct} accent="#0D9488" suffix={`${yieldPct.toFixed(1)}%`} />
                <MiniGauge label="Conformité" value={100} accent="#2563EB" suffix="100%" />
              </div>

              <span className="ml-auto hidden sm:inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {tick}s · synchro
              </span>
            </div>

            {/* ═══ HEADER ═══ */}
            <div className="relative px-6 sm:px-8 pt-6 pb-5 border-b border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    key={`calc-${preset.id}`}
                    className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 animate-[bounceIn_0.5s_ease-out]"
                    style={{
                      background: `linear-gradient(145deg, ${preset.accent}, ${preset.accent}CC)`,
                      color: '#fff',
                      boxShadow: `0 12px 30px -10px ${preset.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.3)`,
                    }}
                  >
                    <Calculator className="w-5 h-5" strokeWidth={2.5} />
                  </div>
                  <div>
                    <span className="text-[10.5px] font-black uppercase tracking-[0.14em] text-slate-400">
                      Simulateur en direct
                    </span>
                    <h3 className="text-[18px] sm:text-[20px] font-black text-[#0F172A] leading-tight tracking-tight mt-0.5">
                      Dimensionnement d'un lot de production
                    </h3>
                  </div>
                </div>

                {/* Preset switcher — sliding gradient + reset */}
                <div className="flex items-center gap-2 self-start">
                  <div className="relative flex items-center p-1 rounded-full bg-slate-100 border border-slate-200/80">
                    <span
                      className="absolute top-1 bottom-1 rounded-full transition-all duration-500 ease-out"
                      style={{
                        left: `${(presetIdx / PRESETS.length) * 100}%`,
                        width: `${100 / PRESETS.length}%`,
                        background: `linear-gradient(135deg, ${preset.accent}, ${preset.accent}CC)`,
                        boxShadow: `0 6px 18px -6px ${preset.accentGlow}`,
                      }}
                    />
                    {PRESETS.map((p, i) => (
                      <button
                        key={p.id}
                        onClick={() => setPresetIdx(i)}
                        className="relative px-3.5 py-1.5 rounded-full text-[11.5px] font-bold transition-colors duration-300 z-10"
                        style={{ color: i === presetIdx ? '#fff' : '#64748B' }}
                      >
                        {p.short}
                      </button>
                    ))}
                  </div>

                  {/* Reset pill — fades in when dirty */}
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300 text-[11px] font-bold transition-all"
                    style={{
                      opacity: isDirty ? 1 : 0,
                      transform: isDirty ? 'translateX(0)' : 'translateX(8px)',
                      pointerEvents: isDirty ? 'auto' : 'none',
                    }}
                  >
                    <RotateCcw className="w-3 h-3" strokeWidth={2.75} />
                    Réinitialiser
                  </button>
                </div>
              </div>
            </div>

            {/* ═══ BODY ═══ */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12">

              {/* ═══ LEFT ═══ */}
              <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-100">
                <div className="space-y-7">

                  {/* Batch + vessel */}
                  <div>
                    <div className="flex items-start gap-5">
                      {/* Vessel SVG */}
                      <div className="hidden sm:block shrink-0 pt-1">
                        <Vessel
                          fill={vesselFill}
                          accent={preset.accent}
                          accentGlow={preset.accentGlow}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between mb-3">
                          <label className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                            Taille du lot cible
                          </label>
                          <div className="flex items-baseline gap-1">
                            <RollingNumber
                              value={batchKg}
                              className="text-[32px] font-black font-bold leading-none"
                              style={{ color: preset.accent }}
                            />
                            <span className="text-[14px] font-bold text-slate-400">kg</span>
                          </div>
                        </div>

                        <PrecisionSlider
                          value={batchKg}
                          min={20}
                          max={5000}
                          step={20}
                          fillPct={batchRangeFill}
                          accent={preset.accent}
                          accentGlow={preset.accentGlow}
                          onChange={setBatchKg}
                        />

                        <div className="flex justify-between text-[10px] font-bold font-bold text-slate-400 mt-2">
                          <span>20 kg · labo</span>
                          <span>5 000 kg · industriel</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      {[50, 100, 250, 500, 1000, 2500].map((kg) => {
                        const active = batchKg === kg;
                        return (
                          <button
                            key={kg}
                            onClick={() => setBatchKg(kg)}
                            className="flex-1 h-9 rounded-lg text-[11.5px] font-bold border transition-all hover:scale-105 active:scale-95"
                            style={{
                              background: active ? preset.accentSoft : '#F8FAFC',
                              borderColor: active ? preset.accent : '#E2E8F0',
                              color: active ? preset.accent : '#64748B',
                              boxShadow: active ? `inset 0 0 0 1px ${preset.accent}30` : 'none',
                            }}
                          >
                            {kg}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Loss */}
                  <div>
                    <div className="flex items-baseline justify-between mb-3">
                      <label className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                        Facteur de perte massique
                      </label>
                      <span className="text-[16px] font-bold font-black text-[#0F172A] tabular-nums">
                        {lossPct.toFixed(1)} %
                      </span>
                    </div>
                    <PrecisionSlider
                      value={lossPct}
                      min={0}
                      max={5}
                      step={0.1}
                      fillPct={lossRangeFill}
                      accent="#0D9488"
                      accentGlow="rgba(13,148,136,0.45)"
                      onChange={setLossPct}
                      compact
                    />
                    <div className="mt-3 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                      <span className="text-[10.5px] text-slate-500">
                        Standard industrie : <strong className="text-slate-700">0,8 – 2,0 %</strong>
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <div
                    className="relative rounded-2xl p-4 border overflow-hidden transition-colors duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${preset.accentSoft}CC, ${preset.accentSoft}55)`,
                      borderColor: `${preset.accent}35`,
                    }}
                  >
                    <div
                      className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full blur-[50px] opacity-40"
                      style={{ background: preset.accent }}
                    />
                    <div className="relative flex items-center gap-2 mb-3.5">
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" style={{ color: preset.accent }} strokeWidth={2.5} />
                      <span className="text-[10.5px] font-black uppercase tracking-[0.14em]" style={{ color: preset.accent }}>
                        Résumé du lot
                      </span>
                    </div>
                    <div className="relative grid grid-cols-2 gap-3">
                      {[
                        { k: 'Masse brute', v: `${totalMass.toFixed(2)} kg` },
                        { k: 'Rendement net', v: `${netOutput.toFixed(2)} kg` },
                        { k: 'Coût matière', v: `${totalCost.toFixed(2)} €` },
                        { k: 'Coût au kg', v: `${costPerKg.toFixed(2)} €`, highlight: true },
                      ].map((s) => (
                        <div key={s.k} className="rounded-xl bg-white/70 backdrop-blur-sm p-2.5 border border-white/60">
                          <div className="text-[9.5px] font-black uppercase tracking-wider text-slate-500">
                            {s.k}
                          </div>
                          <div
                            className="text-[14px] font-bold font-black mt-1 tabular-nums leading-none"
                            style={{ color: s.highlight ? preset.accent : '#0F172A' }}
                          >
                            {s.v}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Comparison line */}
                    <div className="relative mt-3 pt-3 border-t border-white/60 flex items-center gap-2 text-[10.5px]">
                      <span className="font-bold text-slate-500">vs industrie</span>
                      <span
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md font-black tabular-nums"
                        style={{
                          background: costDelta <= 0 ? '#DCFCE7' : '#FEE2E2',
                          color: costDelta <= 0 ? '#166534' : '#991B1B',
                        }}
                      >
                        {costDelta <= 0 ? '↓' : '↑'} {Math.abs(costDelta).toFixed(1)} %
                      </span>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={handleCTA}
                    className="group/cta relative w-full inline-flex items-center justify-between h-12 pl-5 pr-1.5 rounded-full text-white text-[13.5px] font-bold transition-all active:scale-[0.98] overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${preset.accent}, ${preset.accent}CC)`,
                      boxShadow: `0 12px 32px -10px ${preset.accentGlow}`,
                    }}
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                    <span className="relative whitespace-nowrap">Ouvrir dans l'atelier de calcul</span>
                    <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/25 group-hover/cta:bg-white/35 group-hover/cta:translate-x-0.5 transition-all">
                      <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
                    </span>
                  </button>

                  {/* Keyboard hint */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-bold text-[9.5px] font-bold text-slate-600">+</kbd>
                      <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-bold text-[9.5px] font-bold text-slate-600">−</kbd>
                      <span>ajuster le lot</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-bold text-[9.5px] font-bold text-slate-600">R</kbd>
                      <span>réinitialiser</span>
                    </span>
                  </div>

                </div>
              </div>

              {/* ═══ RIGHT ═══ */}
              <div className="lg:col-span-7 bg-gradient-to-br from-slate-50/60 to-white p-6 sm:p-8">

                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: preset.accentSoft, color: preset.accent }}
                    >
                      <Beaker className="w-4 h-4" strokeWidth={2.5} />
                    </div>
                    <div>
                      <span className="text-[10.5px] font-black uppercase tracking-[0.14em] text-slate-400">
                        Détail des pesées
                      </span>
                      <h4 className="text-[14px] font-black text-[#0F172A] mt-0.5">
                        {preset.label}
                      </h4>
                    </div>
                  </div>
                  <span
                    className="text-[10.5px] font-bold font-black px-2.5 py-1 rounded-full"
                    style={{ background: `${preset.accent}15`, color: preset.accent }}
                  >
                    Base 100 %
                  </span>
                </div>

                {/* Ingredient rows */}
                <div className="space-y-2.5">
                  {rows.map((r, i) => {
                    const pct = Math.round((r.pct / maxPct) * 100);
                    const isRowHovered = hoveredRow === i;
                    const contribution = (r.cost / totalCost) * 100;
                    return (
                      <div
                        key={r.name}
                        onMouseEnter={() => setHoveredRow(i)}
                        onMouseLeave={() => setHoveredRow(null)}
                        className="group/row relative rounded-2xl bg-white border border-slate-200/70 p-3.5 transition-all duration-300 hover:border-slate-300 hover:shadow-[0_12px_30px_-14px_rgba(15,23,42,0.18)] opacity-0 animate-[fadeInLeft_0.4s_cubic-bezier(0.16,1,0.3,1)_forwards]"
                        style={{
                          animationDelay: `${i * 60}ms`,
                          transform: isRowHovered ? 'translateX(2px)' : 'translateX(0)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-4 mb-2.5">
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <span
                              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-[10.5px] font-black transition-transform"
                              style={{
                                background: preset.accentSoft,
                                color: preset.accent,
                                transform: isRowHovered ? 'scale(1.05)' : 'scale(1)',
                              }}
                            >
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[13px] font-bold text-[#0F172A] truncate">
                              {r.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 shrink-0">
                            <span className="text-[11.5px] font-bold text-slate-500 tabular-nums">
                              {r.pct.toFixed(1)} %
                            </span>
                            <span
                              key={`qty-${r.name}-${batchKg}`}
                              className="text-[13px] font-bold font-black text-[#0F172A] tabular-nums min-w-[80px] text-right animate-[bounceIn_0.25s_ease-out]"
                            >
                              {r.qty.toFixed(2)} kg
                            </span>
                          </div>
                        </div>

                        {/* Bar with contribution overlay */}
                        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden relative">
                          <div
                            className="h-full rounded-full transition-all duration-700 relative overflow-hidden"
                            style={{
                              width: `${pct}%`,
                              background: `linear-gradient(90deg, ${preset.accent}80, ${preset.accent})`,
                            }}
                          >
                            {i === 0 && (
                              <div
                                className="absolute inset-0"
                                style={{
                                  background:
                                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
                                  backgroundSize: '200% 100%',
                                  animation: 'shimmer 1.8s linear infinite',
                                }}
                              />
                            )}
                          </div>
                        </div>

                        {/* Contribution chip — reveals on hover */}
                        <div
                          className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[10px] font-black uppercase tracking-wider transition-all duration-300 pointer-events-none px-2 py-1 rounded-md"
                          style={{
                            background: `${preset.accent}15`,
                            color: preset.accent,
                            opacity: isRowHovered ? 1 : 0,
                            transform: isRowHovered
                              ? 'translate(0, -50%)'
                              : 'translate(8px, -50%)',
                          }}
                        >
                          {contribution.toFixed(1)}% du coût
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Donut + cost card */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-5 gap-4">

                  {/* Donut chart */}
                  <div className="sm:col-span-3 rounded-2xl bg-white border border-slate-200/70 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-3.5 h-3.5" style={{ color: preset.accent }} strokeWidth={2.5} />
                        <span className="text-[10.5px] font-black uppercase tracking-[0.14em] text-slate-500">
                          Répartition du coût
                        </span>
                      </div>
                      <span className="text-[9.5px] font-bold text-slate-400">
                        {rows.length} ingrédients
                      </span>
                    </div>

                    <div className="flex items-center gap-5">
                      <div className="relative shrink-0">
                        <DonutChart segments={donutSegments} size={120} />
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                            Total
                          </span>
                          <RollingNumber
                            value={totalCost}
                            decimals={2}
                            className="text-[15px] font-black font-bold"
                            style={{ color: preset.accent }}
                          />
                          <span className="text-[9.5px] text-slate-400 font-bold">€</span>
                        </div>
                      </div>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        {rows.slice(0, 4).map((r, i) => {
                          const pct = (r.cost / totalCost) * 100;
                          return (
                            <div key={r.name} className="flex items-center gap-2">
                              <span
                                className="w-2 h-2 rounded-sm shrink-0"
                                style={{
                                  background:
                                    i === 0
                                      ? preset.accent
                                      : `${preset.accent}${['CC', '99', '77'][i - 1] ?? '55'}`,
                                }}
                              />
                              <span className="text-[10.5px] text-slate-600 truncate flex-1">
                                {r.name.split(' ')[0]}
                              </span>
                              <span className="text-[10.5px] font-bold font-black text-slate-900 tabular-nums">
                                {pct.toFixed(0)}%
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Cost card */}
                  <div
                    className="sm:col-span-2 relative rounded-2xl p-4 flex flex-col justify-between overflow-hidden transition-colors duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${preset.accent}15, ${preset.accent}05)`,
                      border: `1px solid ${preset.accent}35`,
                    }}
                  >
                    <div
                      className="pointer-events-none absolute -bottom-12 -right-12 w-32 h-32 rounded-full blur-[50px] opacity-30"
                      style={{ background: preset.accent }}
                    />
                    <div className="relative">
                      <div className="flex items-center gap-2 mb-2.5">
                        <Coins className="w-3.5 h-3.5" style={{ color: preset.accent }} strokeWidth={2.5} />
                        <span className="text-[10.5px] font-black uppercase tracking-[0.14em]" style={{ color: preset.accent }}>
                          Coût total
                        </span>
                      </div>
                      <RollingNumber
                        value={totalCost}
                        decimals={2}
                        className="text-[30px] font-black font-bold leading-none"
                        style={{ color: '#0F172A' }}
                      />
                      <div className="mt-1.5 text-[11.5px] text-slate-500">
                        pour <strong className="text-slate-700">{netOutput.toFixed(0)} kg</strong> net
                      </div>
                    </div>
                    <div className="relative mt-3 pt-3 border-t border-slate-200/70 flex items-center justify-between">
                      <span className="text-[10.5px] font-black uppercase tracking-wider text-slate-500">
                        € / kg
                      </span>
                      <RollingNumber
                        value={costPerKg}
                        decimals={2}
                        className="text-[15px] font-bold font-black"
                        style={{ color: preset.accent }}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer note */}
                <div className="mt-5 flex items-center gap-2.5 text-[11px] text-slate-500">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50 shrink-0">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" strokeWidth={2.75} />
                  </span>
                  <span className="leading-relaxed">
                    Calculs temps réel · facteur de perte appliqué · export PDF/Excel dans l'atelier
                  </span>
                </div>

              </div>

=======
        {/* Interactive Live Tool Preview Box */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-md text-left">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simulateur interactif en direct</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Dimensionnez un lot de production en 1 clic
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Ajustez le volume souhaité et visualisez automatiquement les pesées réelles et le coût matière.
              </p>
            </div>

            {/* Recipe Presets */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 hidden sm:inline">Recette démo :</span>
              {(['mayo', 'jus', 'sauce'] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => setActivePreset(key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activePreset === key 
                      ? 'bg-[#0066cc] text-white shadow-sm' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {key === 'mayo' ? 'Mayonnaise' : key === 'jus' ? 'Jus d\'orange' : 'Sauce tomate'}
                </button>
              ))}
            </div>
          </div>

          {/* Scaler Controls & Live Output */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Interactive Slider */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-700 uppercase">Taille du lot cible</span>
                  <span className="text-xl font-black text-[#0066cc] font-mono">{targetBatchKg.toLocaleString('fr-FR')} kg</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="5000"
                  step="20"
                  value={targetBatchKg}
                  onChange={(e) => setTargetBatchKg(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0066cc]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1 font-mono">
                  <span>20 kg (Labo/Pilote)</span>
                  <span>1 000 kg</span>
                  <span>5 000 kg (Industriel)</span>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex items-center gap-2">
                {[100, 250, 500, 1000, 2500].map((kg) => (
                  <button
                    key={kg}
                    onClick={() => setTargetBatchKg(kg)}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                      targetBatchKg === kg 
                        ? 'bg-blue-50 border-[#0066cc] text-[#0066cc]' 
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {kg} kg
                  </button>
                ))}
              </div>

              {/* Cost Summary Box */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Coût matière total</span>
                  <span className="text-lg font-black text-slate-900 font-mono">
                    {totalCost.toFixed(2)} €
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Coût au kg</span>
                  <span className="text-lg font-black text-emerald-600 font-mono">
                    {costPerKg.toFixed(2)} € / kg
                  </span>
                </div>
              </div>

              <button
                onClick={() => onEnterApp('tools')}
                className="w-full py-3 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors"
              >
                <span>Ouvrir dans l'atelier de calcul FORMULAPRO®</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Real-time Ingredient Table */}
            <div className="lg:col-span-7 bg-slate-50 rounded-xl p-4 border border-slate-200/80">
              <div className="flex items-center justify-between mb-3 px-2">
                <span className="text-xs font-bold text-slate-800">{currentPreset.name}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Pesée exacte (100.0%)</span>
              </div>

              <div className="space-y-2">
                {currentPreset.ingredients.map((ing) => {
                  const calculatedKg = (targetBatchKg * ing.pct) / 100;
                  return (
                    <div 
                      key={ing.name}
                      className="bg-white p-2.5 rounded-lg border border-slate-200/80 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0066cc]" />
                        <span className="font-semibold text-slate-800">{ing.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-slate-500 text-[11px]">{ing.pct.toFixed(1)} %</span>
                        <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-xs min-w-[75px] text-right">
                          {calculatedKg.toFixed(2)} kg
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
            </div>

          </div>

<<<<<<< HEAD
          {/* Floating hint */}
          <div className="absolute -bottom-3 right-8 hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.25)] border border-slate-200">
            <MousePointer2 className="w-3 h-3 text-slate-400" strokeWidth={2.5} />
            <span className="text-[10.5px] font-semibold text-slate-600">
              Tous les calculs se mettent à jour en direct
            </span>
          </div>

        </div>

      </div>

      {/* ═══ SUCCESS TOAST ═══ */}
      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-400 ease-out"
        style={{
          opacity: showToast ? 1 : 0,
          transform: showToast
            ? 'translate(-50%, 0) scale(1)'
            : 'translate(-50%, 20px) scale(0.95)',
          pointerEvents: showToast ? 'auto' : 'none',
        }}
      >
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border shadow-[0_20px_60px_-15px_rgba(15,23,42,0.3)]"
          style={{ borderColor: `${preset.accent}40` }}
        >
          <span
            className="flex items-center justify-center w-9 h-9 rounded-xl"
            style={{
              background: `linear-gradient(145deg, ${preset.accent}, ${preset.accent}CC)`,
              color: '#fff',
            }}
          >
            <CheckCircle2 className="w-4.5 h-4.5" strokeWidth={2.75} />
          </span>
          <div>
            <div className="text-[12.5px] font-black text-[#0F172A] leading-tight">
              Ouverture de l'atelier…
            </div>
            <div className="text-[10.5px] text-slate-500 mt-0.5">
              Lot de {batchKg.toLocaleString('fr-FR')} kg · {preset.short}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ KEYFRAMES ═══ */}
      <style>{`
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes bounceIn {
          0%   { opacity: 0; transform: scale(0.7) rotate(-15deg); }
          60%  { opacity: 1; transform: scale(1.08) rotate(4deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        @keyframes gridScroll {
          from { background-position: 0 0; }
          to   { background-position: 56px 56px; }
        }
        @keyframes floatParticle {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          20%  { opacity: 0.3; }
          80%  { opacity: 0.3; }
          100% { transform: translateY(-120px) translateX(40px); opacity: 0; }
        }
        @keyframes shimmer {
          from { background-position: 200% 0; }
          to   { background-position: -200% 0; }
        }
        @keyframes bubbleRise {
          0%   { transform: translateY(0); opacity: 0; }
          20%  { opacity: 0.7; }
          100% { transform: translateY(-70px); opacity: 0; }
        }
        .precision-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #fff;
          border: 3px solid currentColor;
          cursor: grab;
          box-shadow: 0 4px 14px -4px var(--slider-glow);
          transition: transform 0.15s ease-out;
        }
        .precision-slider::-webkit-slider-thumb:hover { transform: scale(1.15); }
        .precision-slider::-webkit-slider-thumb:active {
          cursor: grabbing;
          transform: scale(1.05);
        }
        .precision-slider::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #fff;
          border: 3px solid currentColor;
          cursor: grab;
          box-shadow: 0 4px 14px -4px var(--slider-glow);
        }
      `}</style>
    </section>
  );
};

/* ══════════════════════════════════════════════════
   ROLLING NUMBER — digits roll on change
   ══════════════════════════════════════════════════ */
const RollingNumber: React.FC<{
  value: number;
  decimals?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ value, decimals = 0, className, style }) => {
  const [display, setDisplay] = useState(value);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (value !== display) {
      setAnimating(true);
      const t = setTimeout(() => {
        setDisplay(value);
        setAnimating(false);
      }, 140);
      return () => clearTimeout(t);
    }
  }, [value, display]);

  return (
    <span
      className={`inline-block tabular-nums transition-all duration-150 ease-out ${className || ''}`}
      style={{
        ...style,
        opacity: animating ? 0.35 : 1,
        transform: animating ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      {display.toLocaleString('fr-FR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </span>
  );
};

/* ══════════════════════════════════════════════════
   MINI GAUGE — animated arc
   ══════════════════════════════════════════════════ */
const MiniGauge: React.FC<{
  label: string;
  value: number;
  accent: string;
  suffix?: string;
}> = ({ label, value, accent, suffix }) => {
  const radius = 8;
  const circumference = Math.PI * radius; // half circle
  const offset = circumference * (1 - Math.min(100, Math.max(0, value)) / 100);

  return (
    <span className="inline-flex items-center gap-2">
      <svg width="20" height="12" viewBox="0 0 20 12" className="shrink-0">
        <path
          d="M 2 10 A 8 8 0 0 1 18 10"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 2 10 A 8 8 0 0 1 18 10"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.16,1,0.3,1)' }}
        />
      </svg>
      <span className="inline-flex items-baseline gap-1">
        <span className="text-[9.5px] font-black uppercase tracking-[0.1em] text-slate-400">
          {label}
        </span>
        <span className="text-[10px] font-bold font-black" style={{ color: accent }}>
          {suffix}
        </span>
      </span>
    </span>
  );
};

/* ══════════════════════════════════════════════════
   VESSEL — liquid SVG that fills
   ══════════════════════════════════════════════════ */
const Vessel: React.FC<{ fill: number; accent: string; accentGlow: string }> = ({
  fill,
  accent,
  accentGlow,
}) => {
  const W = 68;
  const H = 130;
  const tankTop = 14;
  const tankHeight = 100;
  const liquidHeight = tankHeight * Math.min(1, Math.max(0.02, fill));
  const liquidY = tankTop + (tankHeight - liquidHeight);

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ filter: `drop-shadow(0 4px 14px ${accentGlow})` }}
    >
      <defs>
        <linearGradient id="liquidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.7" />
          <stop offset="100%" stopColor={accent} stopOpacity="1" />
        </linearGradient>
        <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="40%" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.3" />
        </linearGradient>
        <clipPath id="tankClip">
          <rect x="8" y={tankTop} width="52" height={tankHeight} rx="26" ry="26" />
        </clipPath>
      </defs>

      {/* Tank glass base */}
      <rect
        x="8"
        y={tankTop}
        width="52"
        height={tankHeight}
        rx="26"
        ry="26"
        fill="#F8FAFC"
        stroke="#E2E8F0"
        strokeWidth="1.5"
      />

      {/* Liquid */}
      <g clipPath="url(#tankClip)">
        <rect
          x="8"
          y={liquidY}
          width="52"
          height={liquidHeight}
          fill="url(#liquidGrad)"
          style={{ transition: 'y 0.6s cubic-bezier(0.16,1,0.3,1), height 0.6s cubic-bezier(0.16,1,0.3,1)' }}
        />
        {/* Wave surface */}
        <ellipse
          cx="34"
          cy={liquidY}
          rx="26"
          ry="2.5"
          fill={accent}
          opacity="0.6"
          style={{ transition: 'cy 0.6s cubic-bezier(0.16,1,0.3,1)' }}
        />
        {/* Bubbles */}
        <circle
          cx="26"
          cy={liquidY + 30}
          r="1.5"
          fill="#fff"
          opacity="0.7"
          style={{ animation: 'bubbleRise 3s ease-in-out infinite' }}
        />
        <circle
          cx="42"
          cy={liquidY + 50}
          r="1"
          fill="#fff"
          opacity="0.6"
          style={{ animation: 'bubbleRise 4s ease-in-out 1s infinite' }}
        />
      </g>

      {/* Glass shine overlay */}
      <rect
        x="8"
        y={tankTop}
        width="52"
        height={tankHeight}
        rx="26"
        ry="26"
        fill="url(#glassShine)"
        pointerEvents="none"
      />

      {/* Tank outline on top */}
      <rect
        x="8"
        y={tankTop}
        width="52"
        height={tankHeight}
        rx="26"
        ry="26"
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="1.2"
        pointerEvents="none"
      />

      {/* Top cap */}
      <rect x="22" y="6" width="24" height="10" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />

      {/* Ruler ticks */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <line
            x1="60"
            y1={tankTop + (i * tankHeight) / 4}
            x2="65"
            y2={tankTop + (i * tankHeight) / 4}
            stroke="#CBD5E1"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Label */}
      <text
        x="34"
        y={H - 3}
        textAnchor="middle"
        fontSize="7"
        fontFamily="boldspace"
        fontWeight="700"
        fill="#94A3B8"
      >
        {Math.round(fill * 5000)} kg
      </text>
    </svg>
  );
};

/* ══════════════════════════════════════════════════
   PRECISION SLIDER
   ══════════════════════════════════════════════════ */
const PrecisionSlider: React.FC<{
  value: number;
  min: number;
  max: number;
  step: number;
  fillPct: number;
  accent: string;
  accentGlow: string;
  onChange: (v: number) => void;
  compact?: boolean;
}> = ({ value, min, max, step, fillPct, accent, accentGlow, onChange, compact }) => (
  <div className="relative">
    <div
      className={`relative rounded-full overflow-hidden ${compact ? 'h-1.5' : 'h-2.5'}`}
      style={{
        background: `linear-gradient(to right, ${accent}00, ${accent}20 20%, #E2E8F0 50%, #E2E8F0 100%)`,
      }}
    >
      <div
        className="absolute top-0 bottom-0 left-0 rounded-full transition-all duration-200"
        style={{
          width: `${fillPct}%`,
          background: `linear-gradient(90deg, ${accent}80, ${accent})`,
          boxShadow: `0 0 12px 0 ${accentGlow}`,
        }}
      />
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="precision-slider absolute inset-0 w-full h-full appearance-none cursor-pointer bg-transparent"
      style={{
        color: accent,
        // @ts-expect-error CSS custom prop
        '--slider-glow': accentGlow,
      }}
    />
  </div>
);

/* ══════════════════════════════════════════════════
   DONUT CHART — animated segments
   ══════════════════════════════════════════════════ */
const DonutChart: React.FC<{
  segments: { value: number; color: string; label: string; pct: number }[];
  size?: number;
}> = ({ segments, size = 140 }) => {
  const stroke = 11;
  const radius = size / 2 - stroke / 2 - 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((s, x) => s + x.value, 0);

  let offset = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
      {/* Track */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="#F1F5F9"
        strokeWidth={stroke}
      />
      {segments.map((seg, i) => {
        const len = (seg.value / total) * circumference;
        const dash = `${Math.max(0, len - 2)} ${circumference - len + 2}`;
        const el = (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={stroke}
            strokeDasharray={dash}
            strokeDashoffset={-offset}
            strokeLinecap="round"
            style={{
              transition:
                'stroke-dasharray 0.7s cubic-bezier(0.16,1,0.3,1), stroke-dashoffset 0.7s cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
};
=======
        </div>

      </div>
    </section>
  );
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
