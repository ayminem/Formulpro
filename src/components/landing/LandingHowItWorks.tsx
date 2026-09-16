<<<<<<< HEAD
import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Search,
  Target,
  Rocket,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Layers,
  FlaskConical,
  ClipboardCheck,
  TrendingUp,
  Zap,
  Crown,
  Lock,
  Compass,
  KeyRound,
  Sparkles,
  Play,
  MousePointer2,
  BarChart3,
  Award,
=======
import React from 'react';
import { 
  Play, 
  Crown, 
  ArrowRight, 
  Search, 
  CheckCircle2, 
  CreditCard, 
  Rocket, 
  FlaskConical 
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingHowItWorksProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection?: (sectionId: string) => void;
}

<<<<<<< HEAD
interface Step {
  num: number;
  id: 'discover' | 'choose' | 'access' | 'build';
  title: string;
  short: string;
  eyebrow: string;
  description: string;
  detail: string;
  icon: typeof Search;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  duration: string;
  live?: boolean;
  micro: string;
  checklist: string[];
}

const STEPS: Step[] = [
  {
    num: 1,
    id: 'discover',
    title: 'Découvrir',
    short: 'Explorez',
    eyebrow: 'Reconnaissance',
    description: 'Parcourez les secteurs et les ressources sans inscription.',
    detail:
      'Naviguez librement parmi les 40 filières agroalimentaires, consultez les fiches sectorielles et explorez les formulations en accès libre.',
    icon: Compass,
    accent: '#3B82F6',
    accentSoft: '#DBEAFE',
    accentGlow: 'rgba(59,130,246,0.45)',
    duration: 'Immédiat',
    live: true,
    micro: 'Sans compte',
    checklist: [
      '40 secteurs accessibles',
      '50+ formulations de démo',
      'Fiches ingrédients consultables',
    ],
  },
  {
    num: 2,
    id: 'choose',
    title: 'Choisir',
    short: 'Sélectionnez',
    eyebrow: 'Filtrage',
    description: 'Identifiez la formulation ou l\'outil adapté à votre projet.',
    detail:
      'Utilisez la recherche globale ou filtrez par secteur, niveau de complexité et paramètres physico-chimiques pour trouver exactement ce dont vous avez besoin.',
    icon: Target,
    accent: '#7C3AED',
    accentSoft: '#EDE9FE',
    accentGlow: 'rgba(124,58,237,0.45)',
    duration: '~ 2 min',
    micro: 'Recherche IA',
    checklist: [
      'Recherche par ingrédient',
      'Filtres par secteur & niveau',
      'Aperçu avant ouverture',
    ],
  },
  {
    num: 3,
    id: 'access',
    title: 'Accéder',
    short: 'Activez',
    eyebrow: 'Onboarding',
    description: 'Créez un compte ou choisissez un abonnement adapté.',
    detail:
      'Le plan Découverte est gratuit et sans limite. Les plans Essentiel, Professionnel et Entreprise débloquent les 800+ formulations et tous les outils avancés.',
    icon: KeyRound,
    accent: '#D97706',
    accentSoft: '#FEF3C7',
    accentGlow: 'rgba(217,119,6,0.45)',
    duration: '< 1 min',
    live: true,
    micro: 'Sans CB',
    checklist: [
      'Inscription sans carte bancaire',
      'Activation instantanée',
      'Essai Premium disponible',
    ],
  },
  {
    num: 4,
    id: 'build',
    title: 'Développer',
    short: 'Produisez',
    eyebrow: 'Industrialisation',
    description: 'Utilisez les ressources pour lancer votre production.',
    detail:
      'Adaptez les lots, exportez les fiches de fabrication, générez vos barèmes HACCP et partagez avec votre équipe qualité — le tout depuis un seul espace.',
    icon: Rocket,
    accent: '#DB2777',
    accentSoft: '#FCE7F3',
    accentGlow: 'rgba(219,39,119,0.45)',
    duration: 'Continu',
    micro: 'Multi-utilisateurs',
    checklist: [
      'Calculateurs de lot en direct',
      'Exports PDF / Excel certifiés',
      'Partage équipe multi-utilisateurs',
    ],
  },
];

export const LandingHowItWorks: React.FC<LandingHowItWorksProps> = ({
  onEnterApp,
  onScrollToSection,
}) => {
  const [activeIdx, setActiveIdx] = useState(1);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const step = STEPS[activeIdx];
  const StepIcon = step.icon;
  const progress = activeIdx / (STEPS.length - 1);

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setActiveIdx((i) => Math.max(0, i - 1));
      if (e.key === 'ArrowRight')
        setActiveIdx((i) => Math.min(STEPS.length - 1, i + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Scroll active tab into view (mobile)
  useEffect(() => {
    const el = tabRefs.current[activeIdx];
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeIdx]);

  // Cursor tracking for subtle parallax
  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works-section"
      onMouseMove={onMouseMove}
      className="relative py-20 sm:py-28 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══════════════════════════════════════════
          LAYERED AMBIENT BACKGROUND
          ═══════════════════════════════════════════ */}

      {/* Aurora mesh — moves with cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at ${20 + mousePos.x * 10}% 20%, rgba(124,58,237,0.22) 0%, transparent 60%),
            radial-gradient(ellipse 50% 45% at ${80 - mousePos.x * 10}% 70%, rgba(219,39,119,0.20) 0%, transparent 65%),
            radial-gradient(ellipse 45% 40% at ${50 + mousePos.y * 15}% 45%, rgba(59,130,246,0.15) 0%, transparent 60%)
          `,
          transition: 'background 0.6s ease-out',
        }}
      />

      {/* Moving grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] animate-[gridScroll_28s_linear_infinite]"
        style={{
          backgroundImage:
            'linear-gradient(#4338CA 1px, transparent 1px), linear-gradient(90deg, #4338CA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 70% 60% at 50% 40%, black 25%, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 40%, black 25%, transparent 85%)',
        }}
      />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="pointer-events-none absolute rounded-full animate-[floatParticle_20s_linear_infinite]"
          style={{
            width: i % 2 === 0 ? 4 : 6,
            height: i % 2 === 0 ? 4 : 6,
            left: `${10 + i * 15}%`,
            top: `${15 + (i % 3) * 25}%`,
            background: STEPS[i % STEPS.length].accent,
            opacity: 0.35,
            animationDelay: `${i * 2.5}s`,
            filter: 'blur(0.5px)',
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══════════════════════════════════════════
            SECTION HEADER
            ═══════════════════════════════════════════ */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-6 relative">
            <span
              className="absolute inset-0 rounded-full opacity-30 blur-md"
              style={{ background: `linear-gradient(90deg, #4338CA, #7C3AED, #DB2777)` }}
            />
            <Zap className="relative w-3.5 h-3.5 text-[#D97706]" strokeWidth={2.5} />
            <span className="relative text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
              Comment ça marche
            </span>
          </div>

          <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] font-black text-[#0F172A] leading-[1.05] tracking-[-0.03em]">
            En 4 étapes, de l'idée à{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent">
                la production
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

          <p className="mt-6 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-2xl mx-auto">
            Un parcours fluide et documenté — chaque étape débloque la suivante, de la
            découverte à l'industrialisation.
          </p>
        </div>

        {/* ═══════════════════════════════════════════
            FLOWING JOURNEY (Steps)
            ═══════════════════════════════════════════ */}
        <div className="relative mb-12">

          {/* Curved flowing path — desktop */}
          <svg
            className="hidden lg:block absolute inset-x-0 top-0 h-[140px] pointer-events-none"
            viewBox="0 0 1200 140"
            preserveAspectRatio="none"
            fill="none"
          >
            {/* Base path */}
            <path
              d="M 150 60 Q 350 20, 550 60 T 950 60 T 1050 60"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
            {/* Progress path — animated */}
            <path
              d="M 150 60 Q 350 20, 550 60 T 950 60 T 1050 60"
              stroke={`url(#stepGrad)`}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="900"
              strokeDashoffset={900 - 900 * progress}
              style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
            <defs>
              <linearGradient id="stepGrad" x1="0" y1="0" x2="1" y2="0">
                {STEPS.map((s, i) => (
                  <stop
                    key={s.id}
                    offset={`${(i / (STEPS.length - 1)) * 100}%`}
                    stopColor={s.accent}
                  />
                ))}
              </linearGradient>
            </defs>

            {/* Traveling energy pulse */}
            <circle r="4" fill={step.accent}>
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur="2s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="8" fill={step.accent} opacity="0.3">
              <animate
                attributeName="opacity"
                values="0;0.5;0.5;0"
                dur="2s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>

          {/* Step nodes */}
          <div className="flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 snap-x snap-mandatory lg:snap-none scrollbar-hide">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === activeIdx;
              const isDone = i < activeIdx;

              return (
                <button
                  key={s.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  onClick={() => setActiveIdx(i)}
                  className="group relative flex flex-col items-center text-center transition-all snap-center shrink-0 lg:shrink w-[240px] sm:w-[260px] lg:w-auto"
                >
                  {/* ═══ ORBITAL NODE ═══ */}
                  <span className="relative mb-5">
                    {/* Outer aura on active */}
                    {isActive && (
                      <>
                        <span
                          className="absolute -inset-4 rounded-full blur-xl opacity-60 animate-pulse"
                          style={{ background: s.accentGlow }}
                        />
                        <span
                          className="absolute -inset-2 rounded-full border border-dashed opacity-40 animate-[spin_12s_linear_infinite]"
                          style={{ borderColor: s.accent }}
                        />
                      </>
                    )}

                    {/* Node */}
                    <span
                      className="relative flex items-center justify-center w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] rounded-[28px] transition-all duration-500 ease-out"
                      style={{
                        background: isActive
                          ? `linear-gradient(145deg, ${s.accent}, ${s.accent}DD)`
                          : isDone
                          ? `linear-gradient(145deg, ${s.accent}20, ${s.accent}10)`
                          : 'linear-gradient(145deg, #FFFFFF, #F8FAFC)',
                        color: isActive ? '#fff' : s.accent,
                        boxShadow: isActive
                          ? `0 24px 50px -14px ${s.accentGlow}, 0 0 0 1px ${s.accent}40, inset 0 1px 0 rgba(255,255,255,0.4)`
                          : isDone
                          ? `0 6px 18px -8px ${s.accentGlow}, inset 0 0 0 1px ${s.accent}30`
                          : '0 6px 20px -10px rgba(15,23,42,0.10), inset 0 0 0 1px rgba(226,232,240,1)',
                        transform: isActive
                          ? 'translateY(-10px) scale(1.04) rotate(-2deg)'
                          : 'translateY(0) scale(1)',
                      }}
                    >
                      {/* Inner gloss on active */}
                      {isActive && (
                        <span
                          className="absolute inset-0 rounded-[28px] opacity-40"
                          style={{
                            background: `linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 50%)`,
                          }}
                        />
                      )}

                      {isDone ? (
                        <CheckCircle2
                          className="relative w-9 h-9 sm:w-10 sm:h-10"
                          strokeWidth={2.5}
                        />
                      ) : (
                        <Icon
                          className="relative w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]"
                          strokeWidth={2.25}
                        />
                      )}

                      {/* Number badge — floating chip */}
                      <span
                        className="absolute -top-2 -right-2 flex items-center justify-center w-8 h-8 rounded-full text-[12px] font-black transition-all duration-300"
                        style={{
                          background: isActive ? '#fff' : s.accent,
                          color: isActive ? s.accent : '#fff',
                          boxShadow: isActive
                            ? `0 8px 20px -6px ${s.accentGlow}, 0 0 0 4px #FBF9F4`
                            : '0 6px 14px -4px rgba(15,23,42,0.2), 0 0 0 4px #FBF9F4',
                          transform: isActive ? 'scale(1.15)' : 'scale(1)',
                        }}
                      >
                        {s.num}
                      </span>

                      {/* Micro-tag */}
                      <span
                        className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full text-[9.5px] font-black uppercase tracking-[0.1em] transition-all duration-300"
                        style={{
                          background: isActive ? s.accent : '#fff',
                          color: isActive ? '#fff' : s.accent,
                          boxShadow: isActive
                            ? `0 6px 14px -4px ${s.accentGlow}`
                            : '0 4px 12px -4px rgba(15,23,42,0.12)',
                          border: isActive ? 'none' : `1px solid ${s.accent}30`,
                          transform: isActive ? 'translate(-50%, 4px)' : 'translate(-50%, 0)',
                        }}
                      >
                        {s.micro}
                      </span>
                    </span>
                  </span>

                  {/* ═══ LABEL ═══ */}
                  <div className="px-2 mt-3">
                    <div
                      className="text-[10px] font-black uppercase tracking-[0.16em] mb-1 transition-colors"
                      style={{ color: isActive ? s.accent : '#94A3B8' }}
                    >
                      {s.eyebrow}
                    </div>
                    <div
                      className="text-[17px] sm:text-[18px] font-black tracking-tight transition-colors"
                      style={{ color: isActive ? '#0F172A' : '#64748B' }}
                    >
                      {s.title}
                    </div>
                    <div
                      className="mt-1.5 text-[12px] leading-relaxed transition-colors hidden sm:block max-w-[220px] mx-auto"
                      style={{ color: isActive ? '#475569' : '#94A3B8' }}
                    >
                      {s.description}
                    </div>

                    {/* Duration chip — magnetic */}
                    <div
                      className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold transition-all duration-300 group-hover:scale-105"
                      style={{
                        background: isActive ? s.accentSoft : '#F1F5F9',
                        color: isActive ? s.accent : '#64748B',
                        boxShadow: isActive
                          ? `inset 0 0 0 1px ${s.accent}25`
                          : 'none',
                      }}
                    >
                      {s.live ? (
                        <span className="relative flex w-1.5 h-1.5">
                          <span
                            className="absolute inset-0 rounded-full animate-ping opacity-75"
                            style={{ background: isActive ? s.accent : '#94A3B8' }}
                          />
                          <span
                            className="relative w-1.5 h-1.5 rounded-full"
                            style={{ background: isActive ? s.accent : '#94A3B8' }}
                          />
                        </span>
                      ) : (
                        <Zap className="w-2.5 h-2.5" strokeWidth={2.75} />
                      )}
                      {s.duration}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            IMMERSIVE DETAIL PANEL
            ═══════════════════════════════════════════ */}
        <div className="relative rounded-[2.5rem] bg-white border border-slate-200/70 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.2)] overflow-hidden">

          {/* Colored rim — animated gradient */}
          <div
            className="h-2 transition-all duration-700"
            style={{
              background: `linear-gradient(90deg, ${step.accent}00, ${step.accent}, ${step.accent}99, ${step.accent}, ${step.accent}00)`,
              backgroundSize: '200% 100%',
              animation: 'shimmer 3s linear infinite',
            }}
          />

          {/* Faint watermark number in background */}
          <div
            className="pointer-events-none absolute -top-8 -left-4 text-[280px] font-black leading-none transition-colors duration-700 select-none"
            style={{
              color: `${step.accent}06`,
            }}
          >
            {String(step.num).padStart(2, '0')}
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12">

            {/* ─── LEFT: content ─── */}
            <div className="lg:col-span-5 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-slate-100">

              <div key={`info-${activeIdx}`} className="space-y-6">

                {/* Eyebrow line */}
                <div className="flex items-center gap-3">
                  <span
                    className="text-[10.5px] font-black uppercase tracking-[0.18em]"
                    style={{ color: step.accent }}
                  >
                    {step.eyebrow}
                  </span>
                  <span className="flex-1 h-px" style={{ background: `${step.accent}30` }} />
                  <span className="text-[10.5px] font-mono font-bold text-slate-400">
                    {String(step.num).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Icon + Title */}
                <div className="flex items-start gap-4">
                  <span
                    className="relative w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 animate-[bounceIn_0.5s_ease-out]"
                    style={{
                      background: `linear-gradient(145deg, ${step.accent}, ${step.accent}CC)`,
                      color: '#fff',
                      boxShadow: `0 12px 30px -10px ${step.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.3)`,
                    }}
                  >
                    <StepIcon className="w-6 h-6" strokeWidth={2.5} />
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-md">
                      <CheckCircle2
                        className="w-3.5 h-3.5"
                        style={{ color: step.accent }}
                        strokeWidth={2.75}
                      />
                    </span>
                  </span>
                  <div>
                    <h3 className="text-[24px] sm:text-[28px] font-black text-[#0F172A] tracking-tight leading-[1.05]">
                      {step.title}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-2 text-[12.5px] text-slate-500">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: step.accent }}
                      />
                      <span className="font-medium">{step.micro}</span>
                    </div>
                  </div>
                </div>

                <p className="text-[14.5px] leading-relaxed text-slate-600">
                  {step.detail}
                </p>

                {/* Checklist — staggered */}
                <div className="space-y-3 pt-1">
                  {step.checklist.map((item, i) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 opacity-0 animate-[fadeInLeft_0.4s_cubic-bezier(0.16,1,0.3,1)_forwards]"
                      style={{ animationDelay: `${i * 90}ms` }}
                    >
                      <span
                        className="mt-0.5 w-6 h-6 rounded-xl flex items-center justify-center shrink-0 transition-transform hover:scale-110"
                        style={{
                          background: `${step.accent}15`,
                          color: step.accent,
                          boxShadow: `inset 0 0 0 1px ${step.accent}25`,
                        }}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.75} />
                      </span>
                      <span className="text-[13.5px] text-slate-700 leading-relaxed font-medium">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Nav buttons — enhanced */}
                <div className="pt-4 flex items-center gap-2.5">
                  <button
                    onClick={() => setActiveIdx(Math.max(0, activeIdx - 1))}
                    disabled={activeIdx === 0}
                    className="group inline-flex items-center gap-1.5 h-11 pl-2 pr-4 rounded-full bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 text-[12.5px] font-semibold transition-all"
                  >
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white transition-transform group-hover:-translate-x-0.5">
                      <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.75} />
                    </span>
                    <span>Précédent</span>
                  </button>

                  <button
                    onClick={() => setActiveIdx(Math.min(STEPS.length - 1, activeIdx + 1))}
                    disabled={activeIdx === STEPS.length - 1}
                    className="group relative inline-flex items-center gap-2 h-11 pl-4 pr-1.5 rounded-full text-white text-[12.5px] font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${STEPS[Math.min(STEPS.length - 1, activeIdx + 1)].accent}, ${step.accent})`,
                      boxShadow: `0 10px 26px -10px ${step.accentGlow}`,
                    }}
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <span className="relative whitespace-nowrap">
                      Étape {Math.min(STEPS.length, activeIdx + 2)}
                    </span>
                    <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white/25 group-hover:bg-white/35 group-hover:translate-x-0.5 transition-all">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.75} />
                    </span>
                  </button>
                </div>

              </div>
            </div>

            {/* ─── RIGHT: immersive preview ─── */}
            <div className="lg:col-span-7 p-7 sm:p-10 relative">

              {/* Layered backdrop in preview area */}
              <div
                className="absolute inset-0 opacity-[0.35] pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse 70% 60% at 50% 30%, ${step.accent}15 0%, transparent 70%)`,
                }}
              />

              <div key={`prev-${activeIdx}`} className="relative animate-[fadeInRight_0.5s_cubic-bezier(0.16,1,0.3,1)]">
                <StepPreview idx={activeIdx} step={step} />
              </div>

              {/* Floating meta chips — decorative */}
              <div className="absolute top-6 right-6 hidden lg:flex flex-col gap-2 animate-[floatUp_0.7s_cubic-bezier(0.16,1,0.3,1)]">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border text-[10px] font-bold shadow-sm"
                  style={{ borderColor: `${step.accent}30`, color: step.accent }}
                >
                  <Sparkles className="w-2.5 h-2.5" strokeWidth={2.75} />
                  Live preview
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* ═══════════════════════════════════════════
            CINEMATIC CTA BAND
            ═══════════════════════════════════════════ */}
        <div className="mt-14 relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#0B1220] via-[#1E1B4B] to-[#0B1220] px-6 sm:px-10 lg:px-14 py-10 sm:py-14">

          {/* Layered orbs */}
          <div className="pointer-events-none absolute -top-32 -right-20 w-80 h-80 rounded-full bg-[#8B5CF6] opacity-40 blur-[100px] animate-pulse" />
          <div className="pointer-events-none absolute -bottom-28 -left-12 w-72 h-72 rounded-full bg-[#FB7185] opacity-30 blur-[100px]" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#22D3EE] opacity-[0.15] blur-[120px]" />

          {/* Dot pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage:
                'radial-gradient(circle, #FFFFFF 1px, transparent 1.2px)',
              backgroundSize: '26px 26px',
              maskImage:
                'radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 85%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 85%)',
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left: message */}
            <div className="lg:col-span-7 flex items-start gap-4">
              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center shrink-0 shadow-[0_12px_30px_-8px_rgba(245,158,11,0.6)]">
                <Crown className="w-6 h-6 text-white" strokeWidth={2.5} />
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-white flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                </span>
              </div>
              <div>
                <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.16em] text-amber-300 mb-1">
                  {activeIdx === STEPS.length - 1 ? 'Dernière étape' : 'Prêt à démarrer ?'}
                </span>
                <h3 className="text-[22px] sm:text-[26px] font-black text-white leading-tight tracking-tight">
                  {activeIdx === STEPS.length - 1
                    ? 'Votre atelier R&D vous attend.'
                    : 'Commencez gratuitement en moins de 60 secondes.'}
                </h3>
                <p className="mt-2 text-[13.5px] text-white/75 leading-relaxed max-w-lg">
                  {activeIdx === STEPS.length - 1
                    ? 'Ouvrez votre espace, importez vos premières formules et lancez votre production.'
                    : 'Aucune carte bancaire requise. Plan Découverte 100 % gratuit, sans limite de durée.'}
                </p>

                {/* Micro trust chips */}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {[
                    { icon: CheckCircle2, label: 'Sans CB', color: '#34D399' },
                    { icon: Zap, label: 'Activation instantanée', color: '#FBBF24' },
                    { icon: Award, label: 'Conforme NM', color: '#22D3EE' },
                  ].map(({ icon: I, label, color }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/70"
                    >
                      <I className="w-3 h-3" style={{ color }} strokeWidth={2.75} />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: floating mini dashboard */}
            <div className="lg:col-span-5">
              <div className="relative">
                {/* Mini dashboard card */}
                <div className="rounded-3xl bg-white/[0.06] backdrop-blur-xl border border-white/15 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#DB2777] flex items-center justify-center">
                        <BarChart3 className="w-4 h-4 text-white" strokeWidth={2.5} />
                      </span>
                      <div>
                        <div className="text-[11.5px] font-black text-white leading-none">
                          Atelier R&D
                        </div>
                        <div className="text-[9.5px] font-mono text-white/50 mt-0.5">
                          formulapro·ma
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[9.5px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Actif
                    </span>
                  </div>

                  {/* Mini chart */}
                  <div className="flex items-end gap-1 h-16 mb-3">
                    {[40, 65, 45, 80, 60, 90, 75, 95, 70, 85].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md transition-all"
                        style={{
                          height: `${h}%`,
                          background:
                            i === 7
                              ? 'linear-gradient(180deg, #FBBF24, #F59E0B)'
                              : 'linear-gradient(180deg, rgba(255,255,255,0.4), rgba(255,255,255,0.1))',
                        }}
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { k: 'Formules', v: '824' },
                      { k: 'Actifs', v: '2 400+' },
                      { k: 'Uptime', v: '99,9%' },
                    ].map((s) => (
                      <div key={s.k}>
                        <div className="text-[9px] font-bold uppercase tracking-wider text-white/40">
                          {s.k}
                        </div>
                        <div className="text-[14px] font-black font-mono text-white leading-none mt-1">
                          {s.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating ribbon — top right */}
                <div className="absolute -top-3 -right-3 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] shadow-[0_10px_30px_-8px_rgba(245,158,11,0.7)]">
                  <Sparkles className="w-3 h-3 text-[#0F172A]" strokeWidth={2.75} />
                  <span className="text-[10px] font-black text-[#0F172A] tracking-wider">
                    RECOMMANDÉ
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA row */}
          <div className="relative mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onEnterApp('dashboard')}
              className="group relative inline-flex items-center gap-2.5 h-13 pl-6 pr-2 py-3.5 rounded-full bg-white text-[#0F172A] text-[14.5px] font-black hover:bg-slate-100 transition-all active:scale-[0.98] shadow-[0_15px_40px_-10px_rgba(255,255,255,0.4)] overflow-hidden"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-black/[0.06] to-transparent" />
              <span className="relative z-10 whitespace-nowrap">
                {activeIdx === STEPS.length - 1
                  ? 'Ouvrir mon espace R&D'
                  : 'Créer un compte gratuit'}
              </span>
              <span className="relative z-10 flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[#4338CA] to-[#7C3AED] text-white group-hover:translate-x-0.5 transition-all">
                <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
              </span>
            </button>

            <button
              onClick={() =>
                onScrollToSection
                  ? onScrollToSection('pricing-section')
                  : onEnterApp('subscription')
              }
              className="group inline-flex items-center gap-3 h-13 py-3.5 text-[14.5px] font-semibold text-white"
            >
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/20 group-hover:bg-white/[0.15] group-hover:border-white/30 transition-all">
                <Play
                  className="w-4 h-4 text-white fill-white ml-0.5"
                  strokeWidth={2.5}
                />
              </span>
              <span className="group-hover:text-white/90 transition-colors">
                Voir les abonnements
              </span>
            </button>
          </div>
        </div>

      </div>

      {/* ═══ SCOPED KEYFRAMES ═══ */}
      <style>{`
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(12px) scale(0.98); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes bounceIn {
          0%   { opacity: 0; transform: scale(0.7) rotate(-15deg); }
          60%  { opacity: 1; transform: scale(1.1) rotate(3deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        @keyframes floatUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes gridScroll {
          from { background-position: 0 0; }
          to   { background-position: 48px 48px; }
        }
        @keyframes floatParticle {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          20%  { opacity: 0.35; }
          80%  { opacity: 0.35; }
          100% { transform: translateY(-100px) translateX(40px); opacity: 0; }
        }
        @keyframes shimmer {
          from { background-position: 200% 0; }
          to   { background-position: -200% 0; }
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

/* ══════════════════════════════════════════════
   LIVING PREVIEWS — each step gets a unique,
   animated dashboard with layered depth
   ══════════════════════════════════════════════ */
const StepPreview: React.FC<{ idx: number; step: Step }> = ({ idx, step }) => {
  const a = step.accent;
  const soft = step.accentSoft;

  if (idx === 0) {
    return (
      <div className="relative">
        {/* Back layer — decorative offset card */}
        <div
          className="absolute inset-0 rounded-3xl rotate-2 opacity-40"
          style={{ background: `${a}10`, border: `1px solid ${a}20` }}
        />

        {/* Main card */}
        <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.2)]">
          <MiniWindowBar />

          {/* Search bar with typing animation */}
          <div className="mt-3 flex items-center gap-2 h-11 px-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <Search className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={2.5} />
            <span className="text-[13px] text-slate-700 font-medium">yaourt</span>
            <span
              className="inline-block w-[1.5px] h-4 animate-[blink_1s_steps(2)_infinite]"
              style={{ background: a }}
            />
            <span className="ml-auto text-[10.5px] font-mono text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-200">
              12 résultats
            </span>
          </div>

          {/* Category chips */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {['Tous', 'Produits laitiers', 'Sauces', 'Boissons'].map((c, i) => (
              <span
                key={c}
                className="px-3 py-1.5 rounded-full text-[11px] font-bold transition-transform hover:scale-105 cursor-default"
                style={{
                  background: i === 1 ? a : '#F1F5F9',
                  color: i === 1 ? '#fff' : '#64748B',
                  boxShadow: i === 1 ? `0 4px 12px -4px ${a}60` : 'none',
                }}
              >
                {c}
              </span>
            ))}
          </div>

          {/* Result cards */}
          <div className="mt-4 space-y-2.5">
            {[
              { name: 'Yaourt nature brassé', code: 'FOR-LAI-002', match: 98, hot: true },
              { name: 'Yaourt grec onctueux', code: 'FOR-LAI-014', match: 94 },
            ].map((r) => (
              <div
                key={r.code}
                className="group flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-100 hover:border-slate-200 transition-all hover:shadow-[0_8px_20px_-10px_rgba(15,23,42,0.15)] cursor-default"
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: soft, color: a }}
                >
                  <FlaskConical className="w-4.5 h-4.5" strokeWidth={2.5} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] font-bold text-[#0F172A] truncate">
                      {r.name}
                    </span>
                    {r.hot && (
                      <span className="text-[9px] font-black px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-700">
                        TOP
                      </span>
                    )}
                  </div>
                  <div className="text-[10.5px] font-mono text-slate-400 mt-0.5">
                    {r.code}
                  </div>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${r.match}%`, background: a }}
                    />
                  </div>
                  <span
                    className="text-[11px] font-black tabular-nums"
                    style={{ color: a }}
                  >
                    {r.match}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating hint chip */}
        <div className="absolute -bottom-3 -right-3 hidden sm:flex items-center gap-2 px-3 py-2 rounded-2xl bg-white shadow-[0_15px_40px_-12px_rgba(15,23,42,0.25)] border border-slate-100">
          <MousePointer2 className="w-3.5 h-3.5 text-slate-400" strokeWidth={2.5} />
          <span className="text-[11px] font-bold text-slate-700">Clic pour explorer</span>
        </div>
      </div>
    );
  }

  if (idx === 1) {
    return (
      <div className="relative">
        <div
          className="absolute inset-0 rounded-3xl -rotate-1 opacity-40"
          style={{ background: `${a}10`, border: `1px solid ${a}20` }}
        />

        <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.2)]">
          <MiniWindowBar />

          <div className="mt-3 grid grid-cols-5 gap-4">
            {/* Filter column */}
            <div className="col-span-2 space-y-3">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Filtres actifs
              </div>
              {[
                { label: 'Secteur', value: 'Sauces', level: 90 },
                { label: 'Niveau', value: 'Expert', level: 70 },
                { label: 'pH', value: '3,5 – 4,2', level: 45 },
              ].map((f, i) => (
                <div key={f.label} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-700">
                      {f.label}
                    </span>
                    <span
                      className="text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded"
                      style={{ background: soft, color: a }}
                    >
                      {f.value}
                    </span>
                  </div>
                  <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${f.level}%`,
                        background: `linear-gradient(90deg, ${a}60, ${a})`,
                        transitionDelay: `${i * 100}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">
                  Secteurs
                </div>
                <div className="flex flex-wrap gap-1">
                  {['Sauces', 'Boissons', 'Laitier'].map((s, i) => (
                    <span
                      key={s}
                      className="px-2 py-1 rounded-md text-[10px] font-bold"
                      style={{
                        background: i === 0 ? soft : '#F1F5F9',
                        color: i === 0 ? a : '#94A3B8',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Result preview column */}
            <div className="col-span-3 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Meilleur résultat
                </span>
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                  <CheckCircle2 className="w-3 h-3" strokeWidth={2.75} />
                  Matché
                </span>
              </div>

              <div className="flex items-start gap-3 mb-3">
                <span
                  className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
                  style={{
                    background: `linear-gradient(145deg, ${a}, ${a}CC)`,
                    color: '#fff',
                  }}
                >
                  <Target className="w-5 h-5" strokeWidth={2.5} />
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-black text-[#0F172A] leading-tight">
                    Mayonnaise 70 %
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                    FOR-SAU-002
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  ['pH', '3,75'],
                  ['Brix', '4,2'],
                  ['DLUO', '9 m'],
                ].map(([k, v], i) => (
                  <div
                    key={k}
                    className="rounded-xl bg-white px-2 py-2 text-center border border-slate-100 opacity-0 animate-[fadeInLeft_0.4s_forwards]"
                    style={{ animationDelay: `${200 + i * 80}ms` }}
                  >
                    <div className="text-[9px] font-bold uppercase text-slate-400">
                      {k}
                    </div>
                    <div
                      className="text-[12px] font-mono font-black mt-0.5"
                      style={{ color: a }}
                    >
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (idx === 2) {
    return (
      <div className="relative">
        <div
          className="absolute inset-0 rounded-3xl rotate-1 opacity-40"
          style={{ background: `${a}10`, border: `1px solid ${a}20` }}
        />

        <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.2)]">
          <MiniWindowBar />

          <div className="mt-3 rounded-2xl border border-dashed border-slate-200 p-5 bg-gradient-to-br from-slate-50 to-white">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                style={{
                  background: `linear-gradient(145deg, ${a}, ${a}CC)`,
                  color: '#fff',
                }}
              >
                <Crown className="w-5 h-5" strokeWidth={2.5} />
                <span
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-white"
                  style={{ animation: 'pulse 2s infinite' }}
                />
              </div>
              <div className="flex-1">
                <div className="text-[15px] font-black text-[#0F172A]">
                  Plan Découverte
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Gratuit pour toujours · sans CB
                </div>
              </div>
              <Sparkles className="w-5 h-5" style={{ color: a }} strokeWidth={2.5} />
            </div>

            <div className="space-y-2.5">
              {[
                { label: 'Adresse email', done: true },
                { label: 'Mot de passe', done: true },
                { label: 'Secteur principal', done: false },
              ].map((f, i) => (
                <div
                  key={f.label}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border opacity-0 animate-[fadeInLeft_0.4s_forwards]"
                  style={{
                    animationDelay: `${i * 100}ms`,
                    borderColor: f.done ? `${a}40` : '#E2E8F0',
                    background: f.done ? `${soft}60` : '#fff',
                  }}
                >
                  {f.done ? (
                    <CheckCircle2
                      className="w-5 h-5 shrink-0"
                      style={{ color: a }}
                      strokeWidth={2.75}
                    />
                  ) : (
                    <span className="w-5 h-5 rounded-full border-2 shrink-0 border-slate-300" />
                  )}
                  <span
                    className="text-[12.5px] font-semibold flex-1"
                    style={{ color: f.done ? '#0F172A' : '#64748B' }}
                  >
                    {f.label}
                  </span>
                  {f.done && (
                    <span
                      className="text-[9.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md"
                      style={{ background: a, color: '#fff' }}
                    >
                      OK
                    </span>
                  )}
                </div>
              ))}
            </div>

            <button
              className="mt-4 w-full h-11 rounded-xl text-white text-[13px] font-bold transition-transform hover:scale-[1.02]"
              style={{
                background: `linear-gradient(135deg, ${a}, ${a}CC)`,
                boxShadow: `0 10px 24px -8px ${step.accentGlow}`,
              }}
            >
              Activer mon compte
            </button>

            {/* Trust row */}
            <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3" strokeWidth={2.5} />
                SSL sécurisé
              </span>
              <span className="w-px h-3 bg-slate-200" />
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" strokeWidth={2.5} />
                RGPD
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Build / production
  return (
    <div className="relative">
      <div
        className="absolute inset-0 rounded-3xl -rotate-1 opacity-40"
        style={{ background: `${a}10`, border: `1px solid ${a}20` }}
      />

      <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.2)]">
        <MiniWindowBar />

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {[
            { k: 'Lot cible', v: '500 kg', icon: Layers },
            { k: 'Rendement', v: '98,8 %', icon: TrendingUp },
            { k: 'Coût / kg', v: '1,48 €', icon: Zap },
          ].map(({ k, v, icon: I }) => (
            <div
              key={k}
              className="rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white px-3 py-2.5"
            >
              <div className="flex items-center gap-1 mb-1.5">
                <I className="w-3 h-3 text-slate-400" strokeWidth={2.5} />
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  {k}
                </span>
              </div>
              <div
                className="text-[14px] font-mono font-black"
                style={{ color: a }}
              >
                {v}
              </div>
            </div>
          ))}
        </div>

        {/* Animated progress bar */}
        <div className="mt-4 rounded-2xl border border-slate-100 bg-white px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              Préparation du lot
            </span>
            <span className="text-[11px] font-mono font-black" style={{ color: a }}>
              75 %
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 relative overflow-hidden"
              style={{
                width: '75%',
                background: `linear-gradient(90deg, ${a}, ${a}CC)`,
              }}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.5s linear infinite',
                }}
              />
            </div>
          </div>
        </div>

        {/* Checklist */}
        <div className="mt-4 space-y-2">
          {[
            { label: 'Ordre de pesée généré', done: true },
            { label: 'Barème HACCP appliqué', done: true },
            { label: 'Fiche PDF exportée', done: false, progress: true },
          ].map((r, i) => (
            <div
              key={r.label}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white border border-slate-100 opacity-0 animate-[fadeInLeft_0.4s_forwards]"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <span
                className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: r.done ? a : soft,
                  color: r.done ? '#fff' : a,
                }}
              >
                <ClipboardCheck className="w-3.5 h-3.5" strokeWidth={2.5} />
              </span>
              <span className="text-[12.5px] font-semibold text-slate-700 flex-1">
                {r.label}
              </span>
              {r.done ? (
                <CheckCircle2 className="w-4 h-4" style={{ color: a }} strokeWidth={2.75} />
              ) : (
                <span className="relative flex items-center gap-1.5 text-[10px] font-bold" style={{ color: a }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: a }} />
                  En cours
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Floating export chip */}
      <div className="absolute -bottom-3 -right-3 hidden sm:flex items-center gap-2 px-3 py-2 rounded-2xl bg-white shadow-[0_15px_40px_-12px_rgba(15,23,42,0.25)] border border-slate-100">
        <span className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.75} />
        </span>
        <div className="leading-tight">
          <div className="text-[10.5px] font-black text-[#0F172A]">Prêt à exporter</div>
          <div className="text-[9px] font-mono text-slate-500">PDF · Excel</div>
        </div>
      </div>
    </div>
  );
};

const MiniWindowBar: React.FC = () => (
  <div className="flex items-center gap-1.5">
    <span className="w-2 h-2 rounded-full bg-rose-300" />
    <span className="w-2 h-2 rounded-full bg-amber-300" />
    <span className="w-2 h-2 rounded-full bg-emerald-300" />
    <span className="ml-2 h-1 w-16 rounded-full bg-slate-200" />
  </div>
);
=======
export const LandingHowItWorks: React.FC<LandingHowItWorksProps> = ({
  onEnterApp,
  onScrollToSection
}) => {
  const steps = [
    {
      num: 1,
      title: 'Découvrir',
      description: 'Explorez les secteurs et les ressources.'
    },
    {
      num: 2,
      title: 'Choisir',
      description: 'Trouvez ce dont vous avez besoin.'
    },
    {
      num: 3,
      title: 'Accéder',
      description: 'Créez un compte ou choisissez votre abonnement.'
    },
    {
      num: 4,
      title: 'Développer',
      description: 'Utilisez les ressources pour vos projets.'
    }
  ];

  return (
    <section id="how-it-works-section" className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Comment ça marche ?
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-500 font-medium">
            En 4 étapes simples, accédez à tout l'univers FORMULAPRO®.
          </p>
        </div>

        {/* 3-Part Row matching mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* 1. Left Visual / Innovation Card matching mockup */}
          <div className="lg:col-span-3 relative rounded-2xl overflow-hidden shadow-md group min-h-[220px]">
            <img
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80"
              alt="Innovation laboratoire et qualité alimentaire"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
            
            <div className="absolute inset-0 p-4 flex flex-col justify-end text-left text-white">
              <div className="flex items-center gap-2 p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <div className="w-7 h-7 rounded-full bg-white text-[#0066cc] flex items-center justify-center shrink-0 shadow-sm">
                  <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
                </div>
                <span className="text-xs font-bold leading-tight">
                  Innovation alimentaire au service de la qualité.
                </span>
              </div>
            </div>
          </div>

          {/* 2. Middle 4 Steps matching mockup */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-center">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left">
              {steps.map((step) => (
                <div key={step.num} className="relative">
                  <div className="w-8 h-8 rounded-full bg-[#0066cc] text-white font-black text-xs flex items-center justify-center mb-3 shadow-md mx-auto sm:mx-0">
                    {step.num}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Right Subscription Callout Card matching mockup */}
          <div className="lg:col-span-3 bg-gradient-to-br from-[#0a2540] to-[#041427] text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl text-left border border-slate-800">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4 border border-white/10">
                <Crown className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-black text-white mb-1.5">
                Choisissez votre plan
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Accédez à tout le potentiel de FORMULAPRO®.
              </p>
            </div>

            <div className="mt-6">
              <button
                onClick={() => {
                  if (onScrollToSection) onScrollToSection('pricing-section');
                  else onEnterApp('subscription');
                }}
                className="w-full py-2.5 bg-white hover:bg-slate-100 text-[#0066cc] text-xs font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Voir les abonnements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
