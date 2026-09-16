<<<<<<< HEAD
import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Layers,
  FlaskConical,
  BookOpen,
  Calculator,
  ShieldCheck,
  Package,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TestTubes,
  Activity,
  Zap,
  TrendingUp,
  Beaker,
  Lock,
  MousePointer2,
=======
import React, { useState } from 'react';
import { 
  Layers, 
  FlaskConical, 
  BookOpen, 
  Calculator, 
  ClipboardList, 
  ShieldCheck, 
  Archive, 
  ArrowRight,
  CheckCircle,
  Eye,
  Sparkles
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingPlatformOverviewProps {
  onEnterApp: (tab?: NavigationTab) => void;
}

<<<<<<< HEAD
interface ModuleDef {
  id: string;
  title: string;
  short: string;
  tabKey: NavigationTab;
  icon: typeof Layers;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  headline: string;
  description: string;
  features: string[];
  metric: { label: string; value: string; numeric?: number; suffix?: string };
  preview:
    | 'sectors'
    | 'formulations'
    | 'processes'
    | 'tools'
    | 'sheets'
    | 'quality'
    | 'inventory';
  micro: string;
}

const MODULES: ModuleDef[] = [
  {
    id: 'sectors',
    title: 'Secteurs Industriels',
    short: 'Secteurs',
    tabKey: 'sectors',
    icon: Layers,
    accent: '#4338CA',
    accentSoft: '#EEF2FF',
    accentGlow: 'rgba(67,56,202,0.35)',
    headline: '40 secteurs de l\'agroalimentaire, cartographiés',
    description:
      'Produits laitiers, sauces émulsionnées, panification, boissons, confiserie, charcuterie — une filière = une fiche synthétique + ses formulations.',
    features: [
      'Classement par famille de produits',
      'Fiches filières synthétiques',
      'Formulations liées par secteur',
      'Veille marché mise à jour',
    ],
    metric: { label: 'Secteurs couverts', value: '40', numeric: 40 },
    preview: 'sectors',
    micro: 'Cartographie',
  },
  {
    id: 'formulations',
    title: 'Formulations & Recettes',
    short: 'Formulations',
    tabKey: 'formulations',
    icon: FlaskConical,
    accent: '#DB2777',
    accentSoft: '#FCE7F3',
    accentGlow: 'rgba(219,39,119,0.35)',
    headline: 'Formulations précises, prêtes à produire',
    description:
      'Composition exacte en %, ordre d\'incorporation, paramètres physico-chimiques (pH, Brix, viscosité) et alertes allergènes.',
    features: [
      'Dosages au gramme près (base 100 %)',
      'Critères organoleptiques cibles',
      'Coût matière première estimé',
      'Bordereaux de pesée PDF',
    ],
    metric: { label: 'Formules validées', value: '800+', numeric: 800, suffix: '+' },
    preview: 'formulations',
    micro: 'Base 100%',
  },
  {
    id: 'processes',
    title: 'Guides & Procédés',
    short: 'Procédés',
    tabKey: 'processes',
    icon: BookOpen,
    accent: '#0D9488',
    accentSoft: '#CCFBF1',
    accentGlow: 'rgba(13,148,136,0.35)',
    headline: 'Protocoles opératoires & points critiques HACCP',
    description:
      'Du pilote à l\'industriel. Matériel, barèmes thermiques, vitesses d\'agitation, CCP et bonnes pratiques d\'hygiène.',
    features: [
      'Diagrammes de fabrication',
      'CCP et limites critiques',
      'Diagnostic des anomalies',
      'Checklists d\'audit conformité',
    ],
    metric: { label: 'Guides HACCP', value: '120+', numeric: 120, suffix: '+' },
    preview: 'processes',
    micro: 'HACCP',
  },
  {
    id: 'tools',
    title: 'Outils & Calculateurs',
    short: 'Outils',
    tabKey: 'tools',
    icon: Calculator,
    accent: '#D97706',
    accentSoft: '#FEF3C7',
    accentGlow: 'rgba(217,119,6,0.35)',
    headline: 'Calculateurs industriels haute précision',
    description:
      'Recalculez vos lots en secondes, appliquez des facteurs de perte massique et comparez vos marges brutes.',
    features: [
      'Dimensionnement cuves (10 kg → 10 t)',
      'Bilan massique automatique',
      'Convertisseur Brix / densité',
      'Simulateur €/kg de revient',
    ],
    metric: { label: 'Calculateurs', value: '12', numeric: 12 },
    preview: 'tools',
    micro: 'Temps réel',
  },
  {
    id: 'technical-sheets',
    title: 'Fiches Techniques',
    short: 'Fiches',
    tabKey: 'technical-sheets',
    icon: TestTubes,
    accent: '#7C3AED',
    accentSoft: '#EDE9FE',
    accentGlow: 'rgba(124,58,237,0.35)',
    headline: 'Base ingrédients & additifs',
    description:
      'Hydrocolloïdes, amidons modifiés, conservateurs, acidifiants, antioxydants — toutes les données dont vous avez besoin.',
    features: [
      'Codes CAS, INS, E-numbers',
      'Solubilité et température d\'activation',
      'Compatibilités technologiques',
      'Précautions & étiquetage',
    ],
    metric: { label: 'Fiches ingrédients', value: '3 400+', numeric: 3400, suffix: '+' },
    preview: 'sheets',
    micro: 'CAS · E-number',
  },
  {
    id: 'quality',
    title: 'Qualité & Réglementation',
    short: 'Qualité',
    tabKey: 'quality-control',
    icon: ShieldCheck,
    accent: '#2563EB',
    accentSoft: '#DBEAFE',
    accentGlow: 'rgba(37,99,235,0.35)',
    headline: 'Conformité NM & Codex Alimentarius',
    description:
      'Vérifiez la conformité de vos produits aux normes marocaines (NM) et internationales (Codex, ISO 22000).',
    features: [
      'Tolérances physico-chimiques',
      'Critères microbiologiques',
      'Méthodes normalisées ISO/AFNOR',
      'Certificats de conformité auto',
    ],
    metric: { label: 'Normes référencées', value: '180+', numeric: 180, suffix: '+' },
    preview: 'quality',
    micro: 'NM · ONSSA',
  },
  {
    id: 'inventory',
    title: 'Stocks & Traçabilité',
    short: 'Stocks',
    tabKey: 'inventory-management',
    icon: Package,
    accent: '#059669',
    accentSoft: '#D1FAE5',
    accentGlow: 'rgba(5,150,105,0.35)',
    headline: 'Traçabilité matières premières & lots',
    description:
      'Suivez vos stocks d\'ingrédients, anticipez les DLUO, gérez vos certificats d\'analyse fournisseurs.',
    features: [
      'Seuils d\'alerte et ruptures',
      'Traçabilité amont/aval',
      'Historique entrées/sorties',
      'FDS et CoA attachés',
    ],
    metric: { label: 'Lots traçables', value: '∞' },
    preview: 'inventory',
    micro: 'Traçabilité',
  },
];

export const LandingPlatformOverview: React.FC<LandingPlatformOverviewProps> = ({
  onEnterApp,
}) => {
  const [activeId, setActiveId] = useState<string>('formulations');
  const [kickerIdx, setKickerIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [displayMetric, setDisplayMetric] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];
  const ActiveIcon = active.icon;

  // Cursor parallax
  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  // Rotating kicker
  useEffect(() => {
    const t = setInterval(
      () => setKickerIdx((i) => (i + 1) % MODULES.length),
      2800
    );
    return () => clearInterval(t);
  }, []);

  // Animated metric counter
  useEffect(() => {
    const target = active.metric.numeric ?? 0;
    if (target === 0) {
      setDisplayMetric(0);
      return;
    }
    const duration = 700;
    const start = performance.now();
    const from = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayMetric(Math.round(from + (target - from) * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active.metric.numeric, activeId]);

  const metricLabel = active.metric.suffix
    ? `${displayMetric}${active.metric.suffix}`
    : active.metric.numeric
    ? `${displayMetric}`
    : active.metric.value;

  return (
    <section
      ref={sectionRef}
      id="platform-section"
      onMouseMove={onMouseMove}
      className="relative py-20 sm:py-28 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══════════════════════════════════════════
          LAYERED AMBIENT BACKGROUND
          ═══════════════════════════════════════════ */}

      {/* Aurora mesh — cursor-reactive */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70 transition-[background] duration-700"
        style={{
          background: `
            radial-gradient(ellipse 55% 45% at ${15 + mousePos.x * 15}% 15%, ${active.accent}25 0%, transparent 60%),
            radial-gradient(ellipse 50% 45% at ${85 - mousePos.x * 15}% 75%, rgba(124,58,237,0.20) 0%, transparent 65%),
            radial-gradient(ellipse 45% 40% at ${50 + mousePos.y * 15}% 50%, rgba(219,39,119,0.15) 0%, transparent 60%)
          `,
        }}
      />

      {/* Scrolling grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] animate-[gridScroll_30s_linear_infinite]"
        style={{
          backgroundImage:
            'linear-gradient(#4338CA 1px, transparent 1px), linear-gradient(90deg, #4338CA 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          maskImage:
            'radial-gradient(ellipse 70% 60% at 50% 40%, black 25%, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 40%, black 25%, transparent 85%)',
        }}
      />

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className="pointer-events-none absolute rounded-full animate-[floatParticle_22s_linear_infinite]"
          style={{
            width: i % 2 === 0 ? 4 : 6,
            height: i % 2 === 0 ? 4 : 6,
            left: `${12 + i * 18}%`,
            top: `${18 + (i % 3) * 22}%`,
            background: MODULES[i % MODULES.length].accent,
            opacity: 0.28,
            animationDelay: `${i * 3}s`,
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
              className="absolute inset-0 rounded-full opacity-40 blur-md"
              style={{
                background: `linear-gradient(90deg, ${active.accent}, #7C3AED, #DB2777)`,
                transition: 'background 0.5s',
              }}
            />
            <Sparkles className="relative w-3.5 h-3.5 text-[#8B5CF6]" strokeWidth={2.5} />
            <span className="relative text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
              Écosystème digital complet · {MODULES.length} modules
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-black text-[#0F172A] leading-[1.06] tracking-[-0.03em]">
            Tout votre univers de formulation,{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent">
                au même endroit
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
                  opacity="0.55"
                />
              </svg>
            </span>
            <span className="text-slate-300">.</span>
          </h2>

          {/* Rotating kicker */}
          <div className="mt-5 h-6 relative overflow-hidden">
            {MODULES.map((m, i) => (
              <span
                key={m.id}
                className="absolute inset-0 flex items-center justify-center transition-all duration-500"
                style={{
                  opacity: i === kickerIdx ? 1 : 0,
                  transform:
                    i === kickerIdx
                      ? 'translateY(0)'
                      : i < kickerIdx
                      ? 'translateY(-12px)'
                      : 'translateY(12px)',
                }}
              >
                <span
                  className="text-[13px] font-bold uppercase tracking-[0.16em]"
                  style={{ color: m.accent }}
                >
                  {m.micro}
                </span>
              </span>
            ))}
          </div>

          <p className="mt-3 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-2xl mx-auto">
            Recherche, formulation, validation des procédés, contrôle qualité — sept modules
            connectés dans une interface unique, pensée pour les équipes R&amp;D et production.
          </p>
        </div>

        {/* ═══════════════════════════════════════════
            MAIN SPLIT LAYOUT
            ═══════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* ═══════ LEFT: MAGNETIC MODULE RAIL ═══════ */}
          <div className="lg:col-span-4">
            <div className="relative lg:sticky lg:top-24">

              {/* Vertical spine behind the rail */}
              <div className="absolute left-[42px] top-16 bottom-16 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent hidden lg:block" />

              <div className="relative rounded-3xl bg-white border border-slate-200/70 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.1)] p-3">

                {/* Header row */}
                <div className="flex items-center justify-between px-3 py-2 mb-1">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Modules
                  </span>
                  <span
                    className="text-[10.5px] font-mono font-black px-2 py-0.5 rounded-full transition-colors"
                    style={{
                      background: active.accentSoft,
                      color: active.accent,
                    }}
                  >
                    {MODULES.findIndex((m) => m.id === activeId) + 1} / {MODULES.length}
                  </span>
                </div>

                <div className="space-y-1">
                  {MODULES.map((mod, idx) => {
                    const Icon = mod.icon;
                    const isActive = activeId === mod.id;
                    return (
                      <button
                        key={mod.id}
                        onClick={() => setActiveId(mod.id)}
                        className="group relative w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-left transition-all duration-500 overflow-hidden"
                        style={{
                          background: isActive ? mod.accentSoft : 'transparent',
                          transform: isActive ? 'scale(1.01)' : 'scale(1)',
                        }}
                      >
                        {/* Active left accent bar with glow */}
                        <span
                          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full transition-all duration-500"
                          style={{
                            background: mod.accent,
                            opacity: isActive ? 1 : 0,
                            transform: isActive ? 'scaleY(1)' : 'scaleY(0.2)',
                            boxShadow: isActive
                              ? `0 0 12px 0 ${mod.accentGlow}`
                              : 'none',
                          }}
                        />

                        {/* Icon chip */}
                        <span
                          className="relative shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-500"
                          style={{
                            background: isActive
                              ? `linear-gradient(145deg, ${mod.accent}, ${mod.accent}DD)`
                              : '#F1F5F9',
                            color: isActive ? '#fff' : '#64748B',
                            boxShadow: isActive
                              ? `0 8px 22px -8px ${mod.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.3)`
                              : 'none',
                            transform: isActive
                              ? 'scale(1.05) rotate(-4deg)'
                              : 'scale(1) rotate(0)',
                          }}
                        >
                          <Icon className="w-5 h-5" strokeWidth={2.5} />

                          {/* Active pulse */}
                          {isActive && (
                            <span
                              className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white"
                              style={{
                                background: mod.accent,
                                animation: 'pulse 2s infinite',
                              }}
                            />
                          )}
                        </span>

                        {/* Labels */}
                        <span className="flex-1 min-w-0">
                          <span
                            className="block text-[13.5px] font-bold leading-tight transition-colors"
                            style={{ color: isActive ? '#0F172A' : '#475569' }}
                          >
                            {mod.title}
                          </span>
                          <span
                            className="block text-[11px] font-medium mt-0.5 transition-colors"
                            style={{ color: isActive ? mod.accent : '#94A3B8' }}
                          >
                            {mod.metric.value} {mod.metric.label.toLowerCase()}
                          </span>
                        </span>

                        {/* Arrow */}
                        <span
                          className="shrink-0 flex items-center justify-center w-6 h-6 rounded-full transition-all duration-500"
                          style={{
                            background: isActive ? mod.accent : 'transparent',
                            transform: isActive ? 'translateX(0)' : 'translateX(-4px)',
                            opacity: isActive ? 1 : 0.4,
                          }}
                        >
                          <ArrowRight
                            className="w-3 h-3 transition-colors"
                            style={{ color: isActive ? '#fff' : '#94A3B8' }}
                            strokeWidth={2.75}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Footer CTA — glowing */}
                <div className="mt-3 pt-3 border-t border-slate-100 px-1.5 pb-1.5">
                  <button
                    onClick={() => onEnterApp(active.tabKey)}
                    className="group/cta relative w-full flex items-center justify-between h-12 pl-4 pr-1.5 rounded-2xl text-white text-[13px] font-bold transition-all active:scale-[0.98] overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${active.accent}, ${active.accent}CC)`,
                      boxShadow: `0 12px 28px -10px ${active.accentGlow}`,
                    }}
                  >
                    {/* Shimmer sweep */}
                    <span className="absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                    <span className="relative whitespace-nowrap">
                      Ouvrir {active.short.toLowerCase()}
                    </span>
                    <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/25 group-hover/cta:bg-white/35 group-hover/cta:translate-x-0.5 transition-all">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.75} />
                    </span>
=======
export const LandingPlatformOverview: React.FC<LandingPlatformOverviewProps> = ({
  onEnterApp
}) => {
  const [activeModule, setActiveModule] = useState<string>('formulations');

  const modules = [
    {
      id: 'sectors',
      title: 'Secteurs Industriels',
      tabKey: 'sectors' as NavigationTab,
      icon: Layers,
      headline: '40 Secteurs Spécialisés de l\'Agroalimentaire',
      description: 'Une cartographie exhaustive des filières de transformation : produits laitiers, sauces émulsionnées, panification, biscuiterie, jus et boissons, confiserie, charcuterie et conserves.',
      keyFeatures: [
        'Classement méthodique par famille de produits',
        'Fiches synthétiques de chaque filière industrielle',
        'Accès direct aux formulations associées',
        'Mise à jour continue selon les évolutions du marché'
      ],
      mockupTag: 'Navigation par Filière',
      mockupTitle: 'Explorateur de Secteurs Industriels',
      mockupSubtitle: '40 filières &bull; 800+ formules répertoriées'
    },
    {
      id: 'formulations',
      title: 'Formulations & Recettes',
      tabKey: 'formulations' as NavigationTab,
      icon: FlaskConical,
      headline: 'Formulations Précises & Prêtes à la Production',
      description: 'Chaque formule détaille la composition exacte en pourcentage, l\'ordre d\'incorporation, les critères physico-chimiques (Brix, pH, extrait sec) et les avertissements allergènes.',
      keyFeatures: [
        'Dosages normalisés au gramme près (base 100%)',
        'Paramètres organoleptiques et rhéologiques cibles',
        'Estimation instantanée du coût matière première',
        'Bordereaux de pesée exportables en format PDF'
      ],
      mockupTag: 'Fiche Formulation Standardisée',
      mockupTitle: 'Mayonnaise Allégée 50% MG & Stabilisants',
      mockupSubtitle: 'pH: 3.65 | Brix: 4.2 | Rendement: 99.1%'
    },
    {
      id: 'processes',
      title: 'Guides & Procédés',
      tabKey: 'processes' as NavigationTab,
      icon: BookOpen,
      headline: 'Protocoles Opératoires & Points Critiques HACCP',
      description: 'Passez de la théorie au pilote industriel. Nos guides détaillent le matériel nécessaire, les barèmes thermiques, la vitesse d\'agitation et les bonnes pratiques d\'hygiène.',
      keyFeatures: [
        'Diagrammes de fabrication chronologiques',
        'Identification des CCP et limites critiques',
        'Guide de diagnostic et résolution des anomalies',
        'Checklists d\'audit et de conformité'
      ],
      mockupTag: 'Procédé & Sécurité Sanitaire',
      mockupTitle: 'Barème Pasteurisation & Homogénéisation 2 Étages',
      mockupSubtitle: 'Température 85°C / 15s &bull; Pression 180/40 bars'
    },
    {
      id: 'tools',
      title: 'Outils & Calculateurs',
      tabKey: 'tools' as NavigationTab,
      icon: Calculator,
      headline: 'Calculateurs Industriels Haute Précision',
      description: 'Oubliez les feuilles de calcul imprécises. Recalculez vos lots en quelques secondes, appliquez des facteurs de perte massique et comparez vos marges brutes.',
      keyFeatures: [
        'Dimensionnement dynamique de cuves (10 kg à 10 000 kg)',
        'Bilan massique avec calcul automatique des pertes',
        'Convertisseur de densités, degrés Brix et concentration',
        'Simulateur de coût de revient unitaire (€/kg)'
      ],
      mockupTag: 'Calculateur R&D',
      mockupTitle: 'Simulateur de Cuve de Fabrication (500 kg)',
      mockupSubtitle: 'Pertes estimées: 1.2% &bull; Coût matière: 1.48 €/kg'
    },
    {
      id: 'technical-sheets',
      title: 'Fiches Techniques',
      tabKey: 'technical-sheets' as NavigationTab,
      icon: ClipboardList,
      headline: 'Base de Données des Ingrédients & Additifs',
      description: 'Consultez les fiches descriptives des hydrocolloïdes, amidons modifiés, conservateurs, acidifiants et antioxydants autorisés selon les normes en vigueur.',
      keyFeatures: [
        'Identification CAS, INS et codes européens (E-numbers)',
        'Conditions optimales de solubilité et température d\'activation',
        'Plages de stabilité du pH et compatibilités technologiques',
        'Précautions de manipulation et mentions d\'étiquetage'
      ],
      mockupTag: 'Fiche Additif Alimentaire',
      mockupTitle: 'Gomme Xanthane (E415) - 200 Mesh Haute Clarté',
      mockupSubtitle: 'Solubilité à froid &bull; Stabilité pH 2.0 - 12.0'
    },
    {
      id: 'quality',
      title: 'Qualité & Réglementation',
      tabKey: 'quality-control' as NavigationTab,
      icon: ShieldCheck,
      headline: 'Standards Normatifs NM & Codex Alimentarius',
      description: 'Vérifiez la conformité de vos produits aux spécifications réglementaires marocaines (NM) et internationales (Codex Alimentarius, ISO 22000).',
      keyFeatures: [
        'Tolérances physico-chimiques et microbiologiques',
        'Critères d\'acceptabilité et fréquences d\'analyse',
        'Méthodes normalisées de référence (ISO / AFNOR / NM)',
        'Génération automatique de certificats de conformité'
      ],
      mockupTag: 'Référentiel Qualité',
      mockupTitle: 'Norme NM 08.0.002 - Sauces Émulsionnées',
      mockupSubtitle: 'Conformité ONSSA & Codex Alimentarius Stan 168'
    },
    {
      id: 'inventory',
      title: 'Stocks & Traçabilité',
      tabKey: 'inventory-management' as NavigationTab,
      icon: Archive,
      headline: 'Gestion des Matières Premières & Lots',
      description: 'Suivez vos stocks d\'ingrédients critiques, anticipez les dates limites d\'utilisation optimale (DLUO) et gérez vos certificats d\'analyse (CoA).',
      keyFeatures: [
        'Suivi des seuils d\'alerte et ruptures d\'approvisionnement',
        'Traçabilité ascendante et descendante des lots',
        'Historique des mouvements entrées/sorties par opérateur',
        'Attachement des fiches de sécurité et analyses'
      ],
      mockupTag: 'Traçabilité R&D',
      mockupTitle: 'Suivi de Lot MP : Pectine HM 100% Poudre',
      mockupSubtitle: 'Lot #PCT-2026-08 &bull; DLUO: 12/2027 &bull; Statut: Optimal'
    }
  ];

  const currentMod = modules.find(m => m.id === activeModule) || modules[0];
  const CurrentIcon = currentMod.icon;

  return (
    <section className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Écosystème Digital Complet</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Tout votre univers de formulation, au même endroit.
          </h2>
          
          <p className="mt-2 text-sm sm:text-base text-slate-500 font-medium">
            FORMULAPRO® unifie la recherche, la formulation, la validation des procédés et le contrôle qualité dans une interface intuitive.
          </p>
        </div>

        {/* Module Navigation Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-3 mb-8 custom-scrollbar">
          {modules.map((mod) => {
            const Icon = mod.icon;
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  isActive
                    ? 'bg-[#0066cc] text-white shadow-md'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-[#0066cc]'}`} />
                <span>{mod.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Module Showcase Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left description */}
            <div className="lg:col-span-6 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 text-[#0066cc] text-xs font-bold">
                <CurrentIcon className="w-4 h-4" />
                <span>{currentMod.title}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                {currentMod.headline}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {currentMod.description}
              </p>

              <div className="space-y-2 pt-1">
                {currentMod.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <button
                  onClick={() => onEnterApp(currentMod.tabKey)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl shadow-sm transition-all"
                >
                  <span>Tester ce module dans l'espace de travail</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right preview interactive mockup */}
            <div className="lg:col-span-6">
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-3 shadow-inner text-left">
                
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] font-mono text-[#0066cc] bg-blue-50 px-2 py-0.5 rounded border border-blue-100 font-bold">
                    {currentMod.mockupTag}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-slate-900">{currentMod.mockupTitle}</h4>
                  <p className="text-[11px] font-mono text-slate-500">{currentMod.mockupSubtitle}</p>
                </div>

                <div className="bg-white rounded-lg p-3.5 border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>État de conformité</span>
                    <span className="text-emerald-600 font-mono">100% VALIDE</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full w-full rounded-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-600">
                    <div className="bg-slate-50 p-2 rounded-md border border-slate-100">
                      <span className="block text-slate-400 text-[9px] uppercase font-bold">Statut Formule :</span>
                      <span className="font-semibold text-slate-800">Standardisée & Auditée</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-md border border-slate-100">
                      <span className="block text-slate-400 text-[9px] uppercase font-bold">Exportation :</span>
                      <span className="font-semibold text-slate-800">PDF, Excel & Barèmes</span>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 bg-blue-50/70 rounded-lg border border-blue-100 flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">Disponible avec tous les comptes</span>
                  <button
                    onClick={() => onEnterApp(currentMod.tabKey)}
                    className="text-[#0066cc] font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Ouvrir</span>
                    <ArrowRight className="w-3 h-3" />
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
                  </button>
                </div>

              </div>
            </div>
<<<<<<< HEAD
          </div>

          {/* ═══════ RIGHT: LIVING PREVIEW ═══════ */}
          <div className="lg:col-span-8">
            <div className="relative">

              {/* ═══ Layered deck backdrop ═══ */}
              <div
                className="absolute inset-0 rounded-[2rem] rotate-[1.5deg] transition-colors duration-500"
                style={{
                  background: `${active.accent}08`,
                  border: `1px solid ${active.accent}15`,
                }}
              />
              <div
                className="absolute inset-0 rounded-[2rem] -rotate-[1deg] transition-colors duration-500"
                style={{
                  background: `${active.accent}05`,
                  border: `1px solid ${active.accent}10`,
                }}
              />

              {/* ═══ Main panel ═══ */}
              <div className="relative rounded-[2rem] bg-white border border-slate-200/70 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.2)] overflow-hidden">

                {/* Animated top rim */}
                <div
                  className="h-2 transition-colors duration-700"
                  style={{
                    background: `linear-gradient(90deg, ${active.accent}00, ${active.accent}, ${active.accent}CC, ${active.accent}, ${active.accent}00)`,
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 3.5s linear infinite',
                  }}
                />

                {/* ─── Header ─── */}
                <div className="px-6 sm:px-8 pt-7 pb-6 border-b border-slate-100 relative">
                  {/* Faint watermark number */}
                  <div
                    className="pointer-events-none absolute top-2 right-6 text-[100px] font-black leading-none select-none transition-colors duration-700"
                    style={{ color: `${active.accent}08` }}
                  >
                    {String(
                      MODULES.findIndex((m) => m.id === activeId) + 1
                    ).padStart(2, '0')}
                  </div>

                  <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* Icon — animated on switch */}
                      <div
                        key={`icon-${activeId}`}
                        className="relative w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 animate-[bounceIn_0.5s_ease-out]"
                        style={{
                          background: `linear-gradient(145deg, ${active.accent}, ${active.accent}CC)`,
                          color: '#fff',
                          boxShadow: `0 12px 30px -10px ${active.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.3)`,
                        }}
                      >
                        <ActiveIcon className="w-6 h-6" strokeWidth={2.5} />
                        <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-md">
                          <CheckCircle2
                            className="w-3.5 h-3.5"
                            style={{ color: active.accent }}
                            strokeWidth={2.75}
                          />
                        </span>
                      </div>

                      <div>
                        <span
                          className="text-[10.5px] font-black uppercase tracking-[0.16em] transition-colors"
                          style={{ color: active.accent }}
                        >
                          {active.title}
                        </span>
                        <h3 className="mt-1 text-[20px] sm:text-[23px] font-black text-[#0F172A] leading-tight max-w-md tracking-tight">
                          {active.headline}
                        </h3>
                      </div>
                    </div>

                    {/* Metric badge with counting animation */}
                    <div
                      className="shrink-0 self-start px-4 py-2.5 rounded-2xl border transition-colors"
                      style={{
                        background: active.accentSoft,
                        borderColor: `${active.accent}30`,
                      }}
                    >
                      <div
                        className="text-[10px] font-black uppercase tracking-[0.12em]"
                        style={{ color: active.accent }}
                      >
                        {active.metric.label}
                      </div>
                      <div
                        className="text-[22px] font-black leading-none mt-1 font-mono tabular-nums"
                        style={{ color: active.accent }}
                      >
                        {metricLabel}
                      </div>
                    </div>
                  </div>

                  <p className="relative mt-4 text-[14px] text-slate-600 leading-relaxed max-w-2xl">
                    {active.description}
                  </p>
                </div>

                {/* ─── Two-column body ─── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">

                  {/* Preview mockup */}
                  <div
                    key={`preview-${active.id}`}
                    className="relative animate-[fadeInUp_0.5s_cubic-bezier(0.16,1,0.3,1)]"
                  >
                    <ModulePreview module={active} />
                  </div>

                  {/* Feature checklist */}
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10.5px] font-black uppercase tracking-[0.14em] text-slate-400">
                        Inclus dans ce module
                      </span>
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Actif
                      </span>
                    </div>

                    <div className="space-y-3 flex-1">
                      {active.features.map((feat, i) => (
                        <div
                          key={feat}
                          className="group/feat flex items-start gap-3 p-2 -ml-2 rounded-xl hover:bg-slate-50/80 transition-colors opacity-0 animate-[fadeInLeft_0.4s_cubic-bezier(0.16,1,0.3,1)_forwards]"
                          style={{ animationDelay: `${i * 80}ms` }}
                        >
                          <span
                            className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover/feat:scale-110"
                            style={{
                              background: `${active.accent}15`,
                              color: active.accent,
                              boxShadow: `inset 0 0 0 1px ${active.accent}25`,
                            }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.75} />
                          </span>
                          <span className="text-[13px] text-slate-700 leading-relaxed font-medium">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Secondary CTA */}
                    <button
                      onClick={() => onEnterApp(active.tabKey)}
                      className="group/sec mt-6 inline-flex items-center gap-2 text-[13px] font-bold self-start transition-colors"
                      style={{ color: active.accent }}
                    >
                      <span>Explorer {active.short.toLowerCase()} dans l'atelier</span>
                      <span
                        className="flex items-center justify-center w-6 h-6 rounded-full transition-all duration-300 group-hover/sec:translate-x-1"
                        style={{ background: `${active.accent}15` }}
                      >
                        <ArrowRight className="w-3 h-3" strokeWidth={2.75} />
                      </span>
                    </button>
                  </div>

                </div>

              </div>

              {/* ═══ Floating meta chips ═══ */}
              <div className="absolute -top-3 -right-3 hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.25)] border border-slate-200">
                <Sparkles
                  className="w-3 h-3"
                  style={{ color: active.accent }}
                  strokeWidth={2.75}
                />
                <span className="text-[10.5px] font-black text-slate-700 tracking-tight">
                  Live · {active.micro}
                </span>
              </div>

              <div className="absolute -bottom-3 left-8 hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.25)] border border-slate-200">
                <MousePointer2
                  className="w-3 h-3 text-slate-400"
                  strokeWidth={2.5}
                />
                <span className="text-[10.5px] font-semibold text-slate-600">
                  Cliquez un module pour explorer
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* ═══ SCOPED KEYFRAMES ═══ */}
      <style>{`
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes bounceIn {
          0%   { opacity: 0; transform: scale(0.7) rotate(-15deg); }
          60%  { opacity: 1; transform: scale(1.08) rotate(4deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        @keyframes gridScroll {
          from { background-position: 0 0; }
          to   { background-position: 52px 52px; }
        }
        @keyframes floatParticle {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          20%  { opacity: 0.28; }
          80%  { opacity: 0.28; }
          100% { transform: translateY(-120px) translateX(40px); opacity: 0; }
        }
        @keyframes shimmer {
          from { background-position: 200% 0; }
          to   { background-position: -200% 0; }
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

/* ═════════════════════════════════════════════════════
   LIVING MODULE PREVIEWS — 7 unique animated screens
   ═════════════════════════════════════════════════════ */
const ModulePreview: React.FC<{ module: ModuleDef }> = ({ module }) => {
  const a = module.accent;
  const soft = module.accentSoft;

  return (
    <div className="relative">
      {/* Rotated back layer — deck feel */}
      <div
        className="absolute inset-0 rounded-2xl rotate-2 opacity-50"
        style={{ background: `${a}10`, border: `1px solid ${a}20` }}
      />

      {/* Main preview card */}
      <div className="relative rounded-2xl border border-slate-200/70 bg-gradient-to-br from-slate-50 to-white p-5 shadow-[0_15px_40px_-18px_rgba(15,23,42,0.2)]">

        {/* Corner glow */}
        <div
          className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full blur-[60px] opacity-40"
          style={{ background: a }}
        />

        <div className="relative">
          {(() => {
            switch (module.preview) {
              case 'sectors':
                return <PreviewSectors a={a} soft={soft} />;
              case 'formulations':
                return <PreviewFormulations a={a} soft={soft} />;
              case 'processes':
                return <PreviewProcesses a={a} soft={soft} />;
              case 'tools':
                return <PreviewTools a={a} soft={soft} />;
              case 'sheets':
                return <PreviewSheets a={a} soft={soft} />;
              case 'quality':
                return <PreviewQuality a={a} soft={soft} />;
              case 'inventory':
                return <PreviewInventory a={a} soft={soft} />;
              default:
                return null;
            }
          })()}
        </div>
      </div>
    </div>
  );
};

/* ─── Shared mini window chrome ─── */
const MiniWindowBar: React.FC = () => (
  <div className="flex items-center gap-1.5 mb-3">
    <span className="w-2 h-2 rounded-full bg-rose-300" />
    <span className="w-2 h-2 rounded-full bg-amber-300" />
    <span className="w-2 h-2 rounded-full bg-emerald-300" />
    <span className="ml-2 h-1 w-16 rounded-full bg-slate-200" />
    <span className="ml-auto text-[9px] font-mono text-slate-400">formulapro</span>
  </div>
);

/* ─── PREVIEW: SECTORS ─── */
const PreviewSectors: React.FC<{ a: string; soft: string }> = ({ a, soft }) => (
  <div className="space-y-2.5">
    <MiniWindowBar />
    {[
      { name: 'Produits laitiers', count: 142, w: '92%' },
      { name: 'Sauces & condiments', count: 187, w: '100%' },
      { name: 'Boulangerie industrielle', count: 118, w: '68%' },
      { name: 'Boissons & nectars', count: 96, w: '52%' },
    ].map((row, i) => (
      <div
        key={row.name}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 flex items-center gap-3 hover:border-slate-300 transition-colors opacity-0 animate-[fadeInLeft_0.4s_forwards]"
        style={{ animationDelay: `${i * 70}ms` }}
      >
        <span
          className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0"
          style={{ background: soft, color: a }}
        >
          {i + 1}
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-[12px] font-bold text-[#0F172A] truncate">
            {row.name}
          </div>
          <div className="h-1 rounded-full bg-slate-100 mt-1.5 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: row.w,
                background: `linear-gradient(90deg, ${a}60, ${a})`,
                transitionDelay: `${i * 100}ms`,
              }}
            />
          </div>
        </div>
        <span
          className="text-[11px] font-mono font-black shrink-0 tabular-nums"
          style={{ color: a }}
        >
          {row.count}
        </span>
      </div>
    ))}
  </div>
);

/* ─── PREVIEW: FORMULATIONS ─── */
const PreviewFormulations: React.FC<{ a: string; soft: string }> = ({ a, soft }) => (
  <div className="space-y-2.5">
    <MiniWindowBar />

    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
        <span className="text-[11px] font-mono font-black" style={{ color: a }}>
          FOR-SAU-002
        </span>
        <span
          className="text-[9.5px] font-black px-2 py-0.5 rounded-full flex items-center gap-1"
          style={{ background: soft, color: a }}
        >
          <CheckCircle2 className="w-2.5 h-2.5" strokeWidth={3} />
          Validée
        </span>
      </div>
      {[
        ['Huile végétale raffinée', '70,00'],
        ['Eau adoucie', '17,50'],
        ['Jaune d\'œuf pasteurisé', '5,50'],
        ['Moutarde & condiments', '4,80'],
      ].map(([k, v], i) => (
        <div
          key={k}
          className="px-3 py-2 flex items-center justify-between border-b border-slate-100 last:border-0 opacity-0 animate-[fadeInLeft_0.4s_forwards]"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <span className="text-[11.5px] text-slate-600 font-medium">{k}</span>
          <span className="text-[11.5px] font-mono font-black text-[#0F172A] tabular-nums">
            {v}%
          </span>
        </div>
      ))}
      <div className="px-3 py-2 bg-slate-50 flex items-center justify-between border-t border-slate-200">
        <span className="text-[10.5px] font-black uppercase tracking-wider text-slate-500">
          Total
        </span>
        <span className="text-[11.5px] font-mono font-black tabular-nums" style={{ color: a }}>
          100,00%
        </span>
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
          className="rounded-xl border border-slate-200 bg-white px-2 py-2 text-center opacity-0 animate-[fadeInLeft_0.4s_forwards]"
          style={{ animationDelay: `${240 + i * 60}ms` }}
        >
          <div className="text-[9px] font-black uppercase tracking-wider text-slate-400">
            {k}
          </div>
          <div
            className="text-[12px] font-mono font-black mt-0.5 tabular-nums"
            style={{ color: a }}
          >
            {v}
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ─── PREVIEW: PROCESSES ─── */
const PreviewProcesses: React.FC<{ a: string; soft: string }> = ({ a, soft }) => (
  <div className="space-y-2.5">
    <MiniWindowBar />
    {[
      { n: 1, t: 'Phase aqueuse & hydratation', ccp: false },
      { n: 2, t: 'Acidification contrôlée', ccp: true },
      { n: 3, t: 'Émulsification sous vide', ccp: false },
      { n: 4, t: 'Conditionnement aseptique', ccp: true },
    ].map((step, i) => (
      <div
        key={step.n}
        className="rounded-xl border bg-white px-3 py-2.5 flex items-center gap-3 transition-all hover:border-slate-300 opacity-0 animate-[fadeInLeft_0.4s_forwards]"
        style={{
          animationDelay: `${i * 70}ms`,
          borderColor: step.ccp ? `${a}50` : '#E2E8F0',
          background: step.ccp ? `${a}08` : '#fff',
        }}
      >
        <span
          className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black text-white shrink-0"
          style={{
            background: `linear-gradient(145deg, ${a}, ${a}CC)`,
            boxShadow: `0 4px 12px -4px ${a}60`,
          }}
        >
          {step.n}
        </span>
        <span className="text-[12px] font-semibold text-[#0F172A] flex-1 truncate">
          {step.t}
        </span>
        {step.ccp && (
          <span
            className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shrink-0"
            style={{ background: soft, color: a }}
          >
            CCP
          </span>
        )}
      </div>
    ))}
  </div>
);

/* ─── PREVIEW: TOOLS ─── */
const PreviewTools: React.FC<{ a: string; soft: string }> = ({ a, soft }) => (
  <div className="space-y-2.5">
    <MiniWindowBar />

    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10.5px] font-black uppercase tracking-wider text-slate-400">
          Lot cible
        </span>
        <span className="text-[16px] font-mono font-black tabular-nums" style={{ color: a }}>
          500 kg
        </span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full rounded-full relative overflow-hidden"
          style={{
            width: '68%',
            background: `linear-gradient(90deg, ${a}, ${a}CC)`,
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.6s linear infinite',
            }}
          />
        </div>
      </div>
    </div>

    {[
      ['Huile végétale', '350,00 kg'],
      ['Eau adoucie', '87,50 kg'],
      ['Jaune d\'œuf', '27,50 kg'],
    ].map(([k, v], i) => (
      <div
        key={k}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 flex items-center justify-between opacity-0 animate-[fadeInLeft_0.4s_forwards]"
        style={{ animationDelay: `${140 + i * 70}ms` }}
      >
        <span className="text-[11.5px] text-slate-600 font-medium">{k}</span>
        <span className="text-[11.5px] font-mono font-black text-[#0F172A] tabular-nums">
          {v}
        </span>
      </div>
    ))}
  </div>
);

/* ─── PREVIEW: SHEETS ─── */
const PreviewSheets: React.FC<{ a: string; soft: string }> = ({ a, soft }) => (
  <div className="space-y-2.5">
    <MiniWindowBar />

    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="flex items-center gap-2.5 mb-3">
        <span
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: soft, color: a }}
        >
          <TestTubes className="w-4 h-4" strokeWidth={2.5} />
        </span>
        <div className="flex-1">
          <div className="text-[12.5px] font-black text-[#0F172A]">
            Gomme Xanthane
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-0.5">
            E415 · 200 Mesh
          </div>
        </div>
        <span
          className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0"
          style={{ background: soft, color: a }}
        >
          Food grade
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {[
          ['CAS', '11138-66-2'],
          ['Solubilité', 'Eau froide'],
          ['pH range', '2,0–12,0'],
          ['Dosage', '0,1–0,5%'],
        ].map(([k, v], i) => (
          <div
            key={k}
            className="rounded-lg bg-slate-50 px-2.5 py-2 opacity-0 animate-[fadeInLeft_0.4s_forwards]"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="text-[9px] font-black uppercase tracking-wider text-slate-400">
              {k}
            </div>
            <div className="text-[11px] font-mono font-black text-[#0F172A] mt-0.5">
              {v}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ─── PREVIEW: QUALITY ─── */
const PreviewQuality: React.FC<{ a: string; soft: string }> = ({ a, soft }) => (
  <div className="space-y-2.5">
    <MiniWindowBar />

    <div
      className="rounded-xl border p-3.5"
      style={{ borderColor: `${a}40`, background: `${a}0A` }}
    >
      <div className="flex items-center gap-2.5 mb-3">
        <span
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: soft, color: a }}
        >
          <ShieldCheck className="w-4 h-4" strokeWidth={2.5} />
        </span>
        <div className="flex-1">
          <div className="text-[12.5px] font-black text-[#0F172A]">NM 08.0.002</div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            Sauces émulsionnées — ONSSA
          </div>
        </div>
        <span
          className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1"
          style={{ background: a, color: '#fff' }}
        >
          <CheckCircle2 className="w-2.5 h-2.5" strokeWidth={3} />
          OK
        </span>
      </div>

      <div className="space-y-2">
        {[
          ['pH', '3,75 < 4,20', true],
          ['Microbiologie', 'Conforme', true],
          ['Étiquetage', 'Validé', true],
        ].map(([k, v, ok], i) => (
          <div
            key={k as string}
            className="flex items-center justify-between text-[11.5px] opacity-0 animate-[fadeInLeft_0.4s_forwards]"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <span className="text-slate-600 font-medium">{k}</span>
            <span
              className="font-bold flex items-center gap-1.5"
              style={{ color: ok ? a : '#DC2626' }}
            >
              <CheckCircle2 className="w-3 h-3" strokeWidth={2.75} />
              {v}
            </span>
          </div>
        ))}
      </div>
    </div>

    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 flex items-center gap-2.5">
      <TrendingUp className="w-3.5 h-3.5 shrink-0" style={{ color: a }} strokeWidth={2.5} />
      <span className="text-[10.5px] text-slate-600 flex-1 font-medium">
        Conformité Codex Alimentarius
      </span>
      <span className="text-[10.5px] font-mono font-black" style={{ color: a }}>
        vérifiée
      </span>
    </div>
  </div>
);

/* ─── PREVIEW: INVENTORY ─── */
const PreviewInventory: React.FC<{ a: string; soft: string }> = ({ a, soft }) => (
  <div className="space-y-2.5">
    <MiniWindowBar />

    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: soft, color: a }}
          >
            <Package className="w-4 h-4" strokeWidth={2.5} />
          </span>
          <div>
            <div className="text-[12.5px] font-black text-[#0F172A]">Pectine HM</div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              PCT-26-08
            </div>
          </div>
        </div>
        <span
          className="text-[9.5px] font-black px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1"
          style={{ background: soft, color: a }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: a }} />
          Optimal
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {[
          ['Stock', '240 kg'],
          ['DLUO', '12/2027'],
          ['Seuil', '50 kg'],
          ['Statut', 'OK'],
        ].map(([k, v], i) => (
          <div
            key={k}
            className="rounded-lg bg-slate-50 px-2.5 py-2 opacity-0 animate-[fadeInLeft_0.4s_forwards]"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="text-[9px] font-black uppercase tracking-wider text-slate-400">
              {k}
            </div>
            <div className="text-[11px] font-mono font-black text-[#0F172A] mt-0.5">
              {v}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 flex items-center gap-2.5">
      <Activity className="w-3.5 h-3.5 shrink-0" style={{ color: a }} strokeWidth={2.5} />
      <span className="text-[10.5px] text-slate-600 flex-1 font-medium">
        Traçabilité amont / aval
      </span>
      <span className="text-[10.5px] font-mono font-black" style={{ color: a }}>
        12 lots
      </span>
    </div>
  </div>
);
=======

          </div>
        </div>

      </div>
    </section>
  );
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
