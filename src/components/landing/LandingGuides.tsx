import React, { useState } from 'react';
<<<<<<< HEAD
import {
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Flame,
  CheckCircle2,
  Thermometer,
  Clock,
  Settings,
  AlertOctagon,
  Sparkles,
  Beaker,
  Droplets,
  Gauge,
  Snowflake,
  PackageCheck,
=======
import { 
  BookOpen, 
  ArrowRight, 
  ShieldCheck, 
  Flame, 
  CheckCircle2, 
  Layers,
  Thermometer,
  Clock,
  Settings,
  AlertOctagon
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
} from 'lucide-react';
import { TechnicalGuide, NavigationTab } from '../../types';

interface LandingGuidesProps {
  guides: TechnicalGuide[];
  onEnterApp: (tab?: NavigationTab) => void;
}

<<<<<<< HEAD
interface ProcessStep {
  num: number;
  title: string;
  short: string;
  temp: string;
  tempValue: number; // 0 = very cold, 100 = very hot — drives color
  time: string;
  equipment: string;
  equipmentIcon: typeof Beaker;
  details: string;
  ccp?: string;
}

const SAMPLE_STEPS: ProcessStep[] = [
  {
    num: 1,
    title: 'Phase aqueuse & hydratation',
    short: 'Phase aqueuse',
    temp: '20–25 °C',
    tempValue: 25,
    time: '10–15 min',
    equipment: 'Cuve de prémélange — agitateur haut cisaillement 3 000 tr/min',
    equipmentIcon: Droplets,
    details:
      'Prémélanger la gomme xanthane et l\'amidon avec 5× leur poids en sucre ou sel pour éviter les grumeaux. Disperser progressivement dans l\'eau adoucie sous agitation continue.',
  },
  {
    num: 2,
    title: 'Incorporation des émulsifiants & acidification',
    short: 'Acidification',
    temp: '18–22 °C',
    tempValue: 20,
    time: '8 min',
    equipment: 'Injecteur sous vide — sonde pH en ligne',
    equipmentIcon: Beaker,
    details:
      'Ajouter les jaunes d\'œufs pasteurisés et la moutarde fine. Introduire 50 % du vinaigre et du jus de citron. Homogénéiser la phase continue avant l\'émulsification.',
    ccp: 'CCP 1 — pH critique de phase continue < 3,80 pour bloquer la flore pathogène.',
  },
  {
    num: 3,
    title: 'Émulsification progressive sous vide',
    short: 'Émulsification',
    temp: '22 °C max',
    tempValue: 22,
    time: '12 min',
    equipment: 'Homogénéisateur rotor-stator sous vide −0,85 bar',
    equipmentIcon: Gauge,
    details:
      'Injecter l\'huile végétale de manière continue et contrôlée sous cisaillement intensif pour réduire la taille des gouttelettes à 2–5 microns. Maintien de la dépression pour éliminer l\'oxygène dissous.',
    ccp: 'CCP 2 — Dépression à −0,85 bar pour prévenir le rancissement prématuré.',
  },
  {
    num: 4,
    title: 'Ajustement, contrôle qualité & conditionnement',
    short: 'Conditionnement',
    temp: '18–20 °C',
    tempValue: 19,
    time: 'Continu',
    equipment: 'Remplisseuse volumétrique aseptique — détecteur de métaux',
    equipmentIcon: PackageCheck,
    details:
      'Incorporer le reliquat d\'acide acétique et les aromates. Mesurer la viscosité au rhéomètre (45 000 cPs). Conditionnement hermétique sous atmosphère protectrice.',
    ccp: 'CCP 3 — Test d\'étanchéité des opercules + passage sous détecteur de métaux.',
  },
];

/** Map a temperature value to a warm/cold accent color. */
const tempColor = (v: number) => {
  if (v <= 5) return '#0891B2'; // icy
  if (v <= 20) return '#0D9488'; // cool
  if (v <= 30) return '#D97706'; // warm
  if (v <= 60) return '#EA580C'; // hot
  return '#DC2626'; // very hot
};

const tempSoft = (v: number) => {
  if (v <= 5) return '#CFFAFE';
  if (v <= 20) return '#CCFBF1';
  if (v <= 30) return '#FEF3C7';
  if (v <= 60) return '#FFEDD5';
  return '#FEE2E2';
};

const tempIcon = (v: number) => (v <= 5 ? Snowflake : v >= 60 ? Flame : Thermometer);

export const LandingGuides: React.FC<LandingGuidesProps> = ({ guides, onEnterApp }) => {
  const [activeStep, setActiveStep] = useState(1);

  const step = SAMPLE_STEPS[activeStep];
  const StepTempIcon = tempIcon(step.tempValue);
  const stepAccent = tempColor(step.tempValue);
  const stepAccentSoft = tempSoft(step.tempValue);
  const StepEquipIcon = step.equipmentIcon;

  return (
    <section
      id="guides-section"
      className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══ Ambient backgrounds ══════════════════ */}
      <div
        className="pointer-events-none absolute -top-32 left-1/3 w-[600px] h-[500px] opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(13,148,136,0.4) 0%, transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-32 w-[550px] h-[500px] opacity-20 blur-[110px]"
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
              <BookOpen className="w-3.5 h-3.5 text-[#0D9488]" strokeWidth={2.5} />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
                Procédés & maîtrise industrielle
              </span>
            </div>

            <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-black text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
              Passez de l'idée au{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#0D9488] via-[#0891B2] to-[#4338CA] bg-clip-text text-transparent">
                  procédé industriel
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
              Diagrammes de fabrication, barèmes thermiques, points critiques CCP — chaque
              guide est un protocole complet, testé et prêt pour la production.
=======
export const LandingGuides: React.FC<LandingGuidesProps> = ({
  guides,
  onEnterApp
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const sampleProcessSteps = [
    {
      stepNum: 1,
      title: 'Phase Aqueuse & Hydratation des Hydrocolloïdes',
      temp: '20°C - 25°C',
      time: '10 à 15 min',
      equipment: 'Cuve de prémélange avec agitateur haut cisaillement (3 000 tr/min)',
      details: 'Prémélanger la gomme xanthane et l\'amidon avec 5x leur poids en sucre ou sel pour éviter les grumeaux (yeux de poisson). Disperser progressivement dans l\'eau.',
      ccp: 'Vérifier la dissolution complète sans particules résiduelles avant acidification.'
    },
    {
      stepNum: 2,
      title: 'Incorporation des Agents Émulsifiants & Acidification',
      temp: '18°C - 22°C',
      time: '8 min',
      equipment: 'Injecteur sous vide avec sonde pH en ligne',
      details: 'Ajouter les jaunes d\'œufs pasteurisés et la moutarde fine. Introduire 50% du vinaigre et du jus de citron. Homogénéiser la phase continue.',
      ccp: 'CCP 1 : Contrôle du pH critique de phase continue < 3.80 pour bloquer toute flore pathogène.'
    },
    {
      stepNum: 3,
      title: 'Émulsification Progressive sous Vide Poussé',
      temp: '22°C max',
      time: '12 min',
      equipment: 'Homogénéisateur rotor-stator sous vide (-0.85 bar)',
      details: 'Injecter l\'huile végétale de manière continue et contrôlée sous cisaillement intensif afin de réduire la taille des gouttelettes à 2-5 microns.',
      ccp: 'Maintien de la dépression à -0.85 bar pour éliminer l\'oxygène dissous et prévenir le rancissement prématuré.'
    },
    {
      stepNum: 4,
      title: 'Ajustement Viscosité, Contrôle Qualité & Conditionnement',
      temp: '18°C - 20°C',
      time: 'Continu',
      equipment: 'Remplisseuse volumétrique aseptique & Détecteur de métaux',
      details: 'Incorporer le reliquat d\'acide acétique et aromates. Mesurer la viscosité au rhéomètre (45 000 cPs). Conditionnement hermétique sous atmosphère protectrice.',
      ccp: 'CCP 2 : Test d\'étanchéité des opercules et passage obligatoire sous détecteur de métaux.'
    }
  ];

  return (
    <section id="guides-section" className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Procédés & Maîtrise Industrielle</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Passez de l'idée au procédé industriel
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-500 font-medium">
              Guides opératoires complets, barèmes thermiques et protocoles de sécurité sanitaire HACCP.
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
            </p>
          </div>

          <button
            onClick={() => onEnterApp('processes')}
<<<<<<< HEAD
            className="group inline-flex items-center gap-2 h-12 pl-5 pr-1.5 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-[13.5px] font-bold shadow-[0_10px_28px_-10px_rgba(13,148,136,0.6)] hover:shadow-[0_14px_36px_-10px_rgba(13,148,136,0.75)] transition-all active:scale-[0.98] shrink-0"
          >
            <span className="whitespace-nowrap">Voir les 120+ guides</span>
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 group-hover:translate-x-0.5 transition-all">
              <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
            </span>
          </button>
        </div>

        {/* ═══ Main interactive panel ═══════════════ */}
        <div className="rounded-[2rem] bg-white border border-slate-200/70 shadow-[0_8px_40px_-16px_rgba(15,23,42,0.15)] overflow-hidden">

          {/* Panel header */}
          <div className="relative px-6 sm:px-8 py-6 border-b border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Protocole opératoire standardisé
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    POS-SAU-002
                  </span>
                </div>
                <h3 className="text-[19px] sm:text-[22px] font-black text-[#0F172A] leading-tight tracking-tight">
                  Fabrication industrielle — Mayonnaise 70 % MG
                </h3>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-50 border border-emerald-200/70 self-start">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                  <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-[11.5px] font-bold text-emerald-700">
                  Maîtrise HACCP & CCP
                </span>
              </div>
            </div>
          </div>

          {/* Body: rail + detail */}
          <div className="grid grid-cols-1 lg:grid-cols-12">

            {/* ─── Left: vertical timeline rail ─── */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-100 bg-slate-50/40 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 px-1">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Étapes · {SAMPLE_STEPS.length}
                </span>
                <span className="text-[10.5px] font-mono text-slate-400">
                  ~45 min
                </span>
              </div>

              {/* Vertical rail with nodes */}
              <div className="relative">
                {/* connecting line */}
                <div className="absolute left-[19px] top-4 bottom-4 w-[2px] bg-slate-200" />
                {/* progress fill */}
                <div
                  className="absolute left-[19px] top-4 w-[2px] transition-all duration-500"
                  style={{
                    height: `calc((100% - 2rem) * ${activeStep / (SAMPLE_STEPS.length - 1)})`,
                    background: `linear-gradient(to bottom, ${tempColor(
                      SAMPLE_STEPS[0].tempValue
                    )}, ${stepAccent})`,
                  }}
                />

                <div className="space-y-1 relative">
                  {SAMPLE_STEPS.map((s, i) => {
                    const isActive = i === activeStep;
                    const isDone = i < activeStep;
                    const sAccent = tempColor(s.tempValue);
                    const SIcon = tempIcon(s.tempValue);

                    return (
                      <button
                        key={s.num}
                        onClick={() => setActiveStep(i)}
                        className="group relative w-full flex items-start gap-3.5 p-2.5 rounded-2xl text-left transition-all duration-300"
                        style={{
                          background: isActive ? '#fff' : 'transparent',
                          boxShadow: isActive
                            ? `0 4px 20px -10px ${sAccent}70, 0 0 0 1px ${sAccent}30`
                            : 'none',
                        }}
                      >
                        {/* Node */}
                        <span className="relative shrink-0 mt-0.5">
                          <span
                            className="relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300"
                            style={{
                              background: isActive ? sAccent : isDone ? `${sAccent}20` : '#fff',
                              color: isActive ? '#fff' : sAccent,
                              boxShadow: isActive
                                ? `0 6px 16px -4px ${sAccent}70`
                                : 'inset 0 0 0 1px rgba(226,232,240,1)',
                            }}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
                            ) : (
                              <span className="text-[13px] font-black font-mono">
                                {s.num}
                              </span>
                            )}
                          </span>
                          {isActive && (
                            <span
                              className="absolute -top-0.5 -right-0.5 flex w-3 h-3"
                            >
                              <span
                                className="absolute inset-0 rounded-full animate-ping opacity-60"
                                style={{ background: sAccent }}
                              />
                              <span
                                className="relative w-3 h-3 rounded-full ring-2 ring-white"
                                style={{ background: sAccent }}
                              />
                            </span>
                          )}
                        </span>

                        {/* Text block */}
                        <span className="flex-1 min-w-0">
                          <span
                            className="block text-[13px] font-bold leading-tight transition-colors"
                            style={{ color: isActive ? '#0F172A' : '#475569' }}
                          >
                            {s.title}
                          </span>
                          <span className="flex items-center gap-2 mt-1.5">
                            <span
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9.5px] font-bold"
                              style={{
                                background: isActive ? tempSoft(s.tempValue) : '#F1F5F9',
                                color: isActive ? sAccent : '#64748B',
                              }}
                            >
                              <SIcon className="w-2.5 h-2.5" strokeWidth={2.75} />
                              {s.temp}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">
                              {s.time}
                            </span>
                          </span>
                        </span>

                        {s.ccp && (
                          <span
                            className="shrink-0 mt-1 w-5 h-5 rounded-full flex items-center justify-center"
                            style={{
                              background: isActive ? '#FEF3C7' : '#F1F5F9',
                              color: isActive ? '#B45309' : '#94A3B8',
                            }}
                            title="Point critique CCP"
                          >
                            <AlertOctagon className="w-3 h-3" strokeWidth={2.75} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ─── Right: active step detail ─── */}
            <div className="lg:col-span-8 p-6 sm:p-8">

              <div key={activeStep} className="space-y-5 animate-in fade-in slide-in-from-right-2 duration-400">

                {/* Step header */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all"
                    style={{
                      background: stepAccentSoft,
                      color: stepAccent,
                      boxShadow: `0 8px 20px -10px ${stepAccent}70`,
                    }}
                  >
                    <StepTempIcon className="w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-[10.5px] font-bold uppercase tracking-[0.14em]"
                        style={{ color: stepAccent }}
                      >
                        Étape {step.num} / {SAMPLE_STEPS.length}
                      </span>
                      {step.ccp && (
                        <span className="text-[9.5px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          CCP identifié
                        </span>
                      )}
                    </div>
                    <h4 className="text-[18px] sm:text-[20px] font-black text-[#0F172A] leading-tight tracking-tight">
                      {step.title}
                    </h4>
                  </div>
                </div>

                {/* Spec chips — equipment / temp / duration */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3.5">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Settings className="w-3.5 h-3.5 text-slate-400" strokeWidth={2.5} />
                      <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
                        Équipement
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: stepAccentSoft, color: stepAccent }}
                      >
                        <StepEquipIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </span>
                      <span className="text-[12px] font-semibold text-slate-800 leading-snug">
                        {step.equipment}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3.5">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Thermometer className="w-3.5 h-3.5 text-slate-400" strokeWidth={2.5} />
                      <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
                        Température
                      </span>
                    </div>
                    <div
                      className="text-[18px] font-mono font-black leading-none"
                      style={{ color: stepAccent }}
                    >
                      {step.temp}
                    </div>
                    {/* tiny temp gauge */}
                    <div className="mt-2 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, step.tempValue * 1.2)}%`,
                          background: stepAccent,
                        }}
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3.5">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" strokeWidth={2.5} />
                      <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
                        Durée
                      </span>
                    </div>
                    <div
                      className="text-[18px] font-mono font-black leading-none"
                      style={{ color: stepAccent }}
                    >
                      {step.time}
                    </div>
                  </div>
                </div>

                {/* Detailed instructions */}
                <div className="rounded-2xl border border-slate-200/80 p-5 bg-gradient-to-br from-slate-50/60 to-white">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles
                      className="w-3.5 h-3.5"
                      style={{ color: stepAccent }}
                      strokeWidth={2.5}
                    />
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      Instructions opératoires détaillées
                    </span>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-slate-700">
                    {step.details}
                  </p>
                </div>

                {/* CCP callout if present */}
                {step.ccp && (
                  <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-amber-50/30 p-4 flex items-start gap-3">
                    <span className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                      <AlertOctagon className="w-4 h-4 text-amber-700" strokeWidth={2.5} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10.5px] font-black uppercase tracking-[0.14em] text-amber-800">
                          Point critique pour la sécurité sanitaire
                        </span>
                      </div>
                      <p className="text-[13px] font-semibold text-amber-900 leading-relaxed">
                        {step.ccp}
                      </p>
                    </div>
                  </div>
                )}

                {/* Footer controls */}
                <div className="pt-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {SAMPLE_STEPS.map((s, i) => (
                      <button
                        key={s.num}
                        onClick={() => setActiveStep(i)}
                        aria-label={`Étape ${s.num}`}
                        className="rounded-full transition-all duration-300"
                        style={{
                          width: i === activeStep ? 24 : 8,
                          height: 8,
                          background:
                            i === activeStep ? stepAccent : '#CBD5E1',
                        }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setActiveStep(Math.max(0, activeStep - 1))
                      }
                      disabled={activeStep === 0}
                      className="h-9 px-4 rounded-full bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 text-[12px] font-semibold transition-colors"
                    >
                      ← Précédent
                    </button>
                    <button
                      onClick={() =>
                        setActiveStep(
                          Math.min(SAMPLE_STEPS.length - 1, activeStep + 1)
                        )
                      }
                      disabled={activeStep === SAMPLE_STEPS.length - 1}
                      className="group inline-flex items-center gap-1.5 h-9 pl-4 pr-1.5 rounded-full text-white text-[12px] font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
                      style={{ background: stepAccent }}
                    >
                      <span className="whitespace-nowrap">Étape suivante</span>
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                        <ArrowRight className="w-3 h-3" strokeWidth={2.75} />
                      </span>
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* ═══ Bottom: guide library preview ════════ */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Barème de pasteurisation — Produits laitiers',
              sector: 'Laitier',
              accent: '#3B82F6',
              soft: '#DBEAFE',
              icon: Thermometer,
              pages: 18,
              ccp: 4,
            },
            {
              title: 'Stérilisation UHT — Boissons & jus',
              sector: 'Boissons',
              accent: '#F59E0B',
              soft: '#FEF3C7',
              icon: Flame,
              pages: 24,
              ccp: 6,
            },
            {
              title: 'Fermentation contrôlée — Yaourts & laits fermentés',
              sector: 'Laitier',
              accent: '#0D9488',
              soft: '#CCFBF1',
              icon: Beaker,
              pages: 32,
              ccp: 5,
            },
          ].map((g) => {
            const Icon = g.icon;
            return (
              <button
                key={g.title}
                onClick={() => onEnterApp('processes')}
                className="group rounded-3xl bg-white border border-slate-200/70 p-5 text-left transition-all duration-300 hover:-translate-y-1 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)] hover:shadow-[0_20px_44px_-18px_var(--glow)]"
                style={{
                  // @ts-expect-error CSS custom prop
                  '--glow': `${g.accent}70`,
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                    style={{ background: g.soft, color: g.accent }}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2.5} />
                  </span>
                  <span
                    className="text-[9.5px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-full"
                    style={{ background: g.soft, color: g.accent }}
                  >
                    {g.sector}
                  </span>
                </div>

                <h4 className="text-[14px] font-bold text-[#0F172A] leading-snug group-hover:text-[color:var(--accent)] transition-colors"
                  style={{ ['--accent' as any]: g.accent }}
                >
                  {g.title}
                </h4>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                  <span className="text-slate-500">
                    <span className="font-mono font-bold text-slate-700">
                      {g.pages}
                    </span>{' '}
                    pages
                  </span>
                  <span
                    className="inline-flex items-center gap-1 font-bold"
                    style={{ color: g.accent }}
                  >
                    <ShieldCheck className="w-3 h-3" strokeWidth={2.75} />
                    {g.ccp} CCP
                  </span>
                </div>
              </button>
            );
          })}
=======
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group shrink-0"
          >
            <span>Explorer tous les guides & procédés</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Interactive Step-by-Step Process Sandbox */}
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-[#0066cc] uppercase tracking-wider block">
                Exemple de Protocole Opératoire Standardisé
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Fabrication Industrielle d'une Sauces Émulsionnée (Mayonnaise 70% MG)
              </h3>
            </div>

            <span className="self-start sm:self-center px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Maîtrise HACCP & CCP</span>
            </span>
          </div>

          {/* Step Selector Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-5">
            {sampleProcessSteps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  activeStep === idx
                    ? 'bg-[#0066cc] border-[#0066cc] text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                    activeStep === idx ? 'bg-white text-[#0066cc]' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {step.stepNum}
                  </span>
                  <span className={`text-[10px] font-mono ${activeStep === idx ? 'text-blue-100' : 'text-slate-400'}`}>
                    {step.temp}
                  </span>
                </div>
                <h4 className="text-xs font-bold line-clamp-1">{step.title}</h4>
              </button>
            ))}
          </div>

          {/* Active Step Details */}
          {(() => {
            const cur = sampleProcessSteps[activeStep];
            return (
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 text-left">
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Équipement Requis</span>
                    <span className="text-xs font-semibold text-slate-800">{cur.equipment}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Température & Durée</span>
                    <span className="text-xs font-bold text-slate-800 font-mono">{cur.temp} &bull; {cur.time}</span>
                  </div>
                  <div className="bg-rose-50 p-3 rounded-lg border border-rose-100">
                    <span className="text-[10px] uppercase font-bold text-rose-600 block flex items-center gap-1">
                      <AlertOctagon className="w-3 h-3" />
                      <span>Point Critique CCP</span>
                    </span>
                    <span className="text-xs font-bold text-rose-900">{cur.ccp}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-blue-50/50 rounded-lg border border-blue-100/80">
                  <span className="text-[10px] uppercase font-bold text-[#0066cc] block mb-1">
                    Instructions opératoires détaillées
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {cur.details}
                  </p>
                </div>

              </div>
            );
          })()}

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
