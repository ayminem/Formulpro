import React, { useState } from 'react';
<<<<<<< HEAD
import {
  Check,
  Crown,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Lock,
  CreditCard,
  RefreshCw,
  Star,
  Rocket,
  Building2,
  User,
=======
import { 
  Check, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  HelpCircle, 
  Zap, 
  Building2, 
  Crown,
  Lock
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingPricingProps {
  onEnterApp: (tab?: NavigationTab) => void;
}

<<<<<<< HEAD
type PlanId = 'free' | 'essential' | 'professional' | 'enterprise';

interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  badge: string;
  icon: typeof User;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  ctaLabel: string;
  popular?: boolean;
  features: string[];
}

const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Découverte',
    tagline: 'Pour tester la plateforme sans engagement.',
    monthly: 0,
    yearly: 0,
    badge: 'Gratuit',
    icon: User,
    accent: '#0D9488',
    accentSoft: '#CCFBF1',
    accentGlow: 'rgba(13,148,136,0.3)',
    ctaLabel: 'Créer un compte gratuit',
    features: [
      '50+ formulations de base',
      'Fiches sectorielles complètes',
      'Calculateur de lot basique',
      'Support communautaire',
      'Accès illimité dans le temps',
    ],
  },
  {
    id: 'essential',
    name: 'Essentiel',
    tagline: 'Pour les artisans, créateurs et TPE.',
    monthly: 49,
    yearly: 39,
    badge: 'Artisans & PME',
    icon: Rocket,
    accent: '#4338CA',
    accentSoft: '#EEF2FF',
    accentGlow: 'rgba(67,56,202,0.35)',
    ctaLabel: 'Choisir Essentiel',
    features: [
      '300+ formulations industrielles',
      'Procédés complets étape par étape',
      'Calculateur de lot avancé',
      'Points critiques CCP identifiés',
      'Export PDF des fiches',
      'Support email (48 h)',
    ],
  },
  {
    id: 'professional',
    name: 'Professionnel',
    tagline: 'Pour les ingénieurs R&D, consultants et usines.',
    monthly: 129,
    yearly: 99,
    badge: 'Le plus choisi',
    icon: Crown,
    accent: '#DB2777',
    accentSoft: '#FCE7F3',
    accentGlow: 'rgba(219,39,119,0.4)',
    ctaLabel: 'Démarrer l\'essai',
    popular: true,
    features: [
      '800+ formulations + 40 secteurs',
      'Barèmes thermiques & DLUO',
      'Simulateur de coût de revient',
      'Guides HACCP complets',
      'Formulations personnalisables',
      'Exports PDF, Excel & JSON',
      'Support prioritaire expert (24 h)',
    ],
  },
  {
    id: 'enterprise',
    name: 'Entreprise',
    tagline: 'Pour les groupes multi-sites, labos et universités.',
    monthly: 299,
    yearly: 249,
    badge: 'Sur-mesure',
    icon: Building2,
    accent: '#7C3AED',
    accentSoft: '#EDE9FE',
    accentGlow: 'rgba(124,58,237,0.35)',
    ctaLabel: 'Contacter l\'équipe',
    features: [
      'Tout le plan Professionnel',
      '5 utilisateurs et +',
      'Formulations R&D sur-mesure',
      'Accompagnement technique dédié',
      'Intégration API ERP / GPAO',
      'Formation équipe incluse',
      'Accord de confidentialité (NDA)',
    ],
  },
];

export const LandingPricing: React.FC<LandingPricingProps> = ({ onEnterApp }) => {
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <section
      id="pricing-section"
      className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══ Ambient backgrounds ══════════════════ */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(219,39,119,0.35) 0%, transparent 60%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -right-32 w-[550px] h-[500px] opacity-20 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(67,56,202,0.4) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══ Section header ══════════════════════ */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-6">
            <Crown className="w-3.5 h-3.5 text-[#DB2777]" strokeWidth={2.5} />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
              Tarification transparente
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-black text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
            Un plan adapté à{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent">
                chaque activité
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

          <p className="mt-5 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-2xl mx-auto">
            Du plan Découverte 100 % gratuit à la licence Entreprise multi-sites — sans
            engagement, résiliable à tout moment.
          </p>
        </div>

        {/* ═══ Billing cycle toggle ═══════════════ */}
        <div className="flex flex-col items-center mb-12 sm:mb-14">
          <div className="relative flex items-center p-1 rounded-full bg-white border border-slate-200 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.12)]">
            {/* Sliding background */}
            <span
              className="absolute top-1 bottom-1 rounded-full transition-all duration-400 ease-out"
              style={{
                left: cycle === 'monthly' ? '4px' : '50%',
                right: cycle === 'monthly' ? '50%' : '4px',
                background:
                  cycle === 'yearly'
                    ? 'linear-gradient(135deg, #DB2777, #7C3AED)'
                    : '#0F172A',
                boxShadow:
                  cycle === 'yearly'
                    ? '0 6px 18px -6px rgba(219,39,119,0.5)'
                    : '0 6px 18px -6px rgba(15,23,42,0.3)',
              }}
            />

            <button
              onClick={() => setCycle('monthly')}
              className={`relative px-6 py-2.5 text-[13px] font-bold rounded-full transition-colors z-10 ${
                cycle === 'monthly' ? 'text-white' : 'text-slate-600'
              }`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setCycle('yearly')}
              className={`relative px-6 py-2.5 text-[13px] font-bold rounded-full transition-colors z-10 flex items-center gap-2 ${
                cycle === 'yearly' ? 'text-white' : 'text-slate-600'
              }`}
            >
              <span>Annuel</span>
              <span
                className={`px-1.5 py-0.5 text-[10px] font-black rounded-full transition-colors ${
                  cycle === 'yearly'
                    ? 'bg-white text-[#DB2777]'
                    : 'bg-[#DCFCE7] text-[#166534]'
                }`}
              >
                −20 %
              </span>
            </button>
          </div>
          <p className="mt-3 text-[12px] text-slate-500">
            {cycle === 'yearly'
              ? 'Facturé annuellement — économisez jusqu\'à 360 €/an'
              : 'Facturé mensuellement — résiliable à tout moment'}
          </p>
        </div>

        {/* ═══ Plans grid ══════════════════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-12">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            const price = cycle === 'yearly' ? plan.yearly : plan.monthly;
            const isPopular = !!plan.popular;
=======
export const LandingPricing: React.FC<LandingPricingProps> = ({ onEnterApp }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  const plans = [
    {
      id: 'free',
      name: 'Découverte',
      badge: 'Accès Libre',
      monthlyPrice: 0,
      yearlyPrice: 0,
      period: 'Gratuit pour toujours',
      description: 'Idéal pour découvrir la plateforme et tester les formulations de base.',
      isPopular: false,
      ctaText: 'Créer un compte gratuit',
      ctaStyle: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200',
      features: [
        'Accès à 50+ formulations de base',
        'Fiches synthétiques et bilans massiques simples',
        'Calculateur de lot basique',
        'Consultation des fiches secteurs',
        'Support communautaire'
      ]
    },
    {
      id: 'essential',
      name: 'Essentiel',
      badge: 'Artisans & PME',
      monthlyPrice: 49,
      yearlyPrice: 39,
      period: 'par mois',
      description: 'Pour les artisans, créateurs et TPE souhaitant développer rapidement leurs gammes.',
      isPopular: false,
      ctaText: 'Choisir Essentiel',
      ctaStyle: 'bg-[#0066cc] hover:bg-[#0052a3] text-white',
      features: [
        'Accès à 300+ formulations industrielles',
        'Procédés de fabrication détaillés étape par étape',
        'Calculateur de lot & bilans de rendements',
        'Fiches techniques & points critiques CCP',
        'Export PDF des fiches de fabrication',
        'Support technique par email (48h)'
      ]
    },
    {
      id: 'professional',
      name: 'Professionnel',
      badge: 'Le Plus Populaire',
      monthlyPrice: 129,
      yearlyPrice: 99,
      period: 'par mois',
      description: 'La solution complète pour les ingénieurs R&D, consultants et usines agroalimentaires.',
      isPopular: true,
      ctaText: 'Démarrer l\'essai Professionnel',
      ctaStyle: 'bg-gradient-to-r from-[#0066cc] to-[#0095d9] hover:from-[#0052a3] hover:to-[#0080bd] text-white shadow-lg shadow-blue-500/25',
      features: [
        'Accès illimité aux 800+ formulations et 40 secteurs',
        'Barèmes de pasteurisation, stérilisation et DLUO',
        'Simulateur avancé de coût de revient & rentabilité',
        'Guides HACCP complets, diagrammes de flux & CCP',
        'Modèles de formulation personnalisables',
        'Export formats PDF, Excel & données techniques',
        'Support prioritaire d\'experts agroalimentaires (24h)'
      ]
    },
    {
      id: 'enterprise',
      name: 'Entreprise',
      badge: 'Sur-Mesure',
      monthlyPrice: 299,
      yearlyPrice: 249,
      period: 'par mois (ou sur devis)',
      description: 'Pour les groupes industriels multi-sites, laboratoires et universités.',
      isPopular: false,
      ctaText: 'Contacter l\'équipe',
      ctaStyle: 'bg-slate-900 hover:bg-slate-800 text-white',
      features: [
        'Tout le forfait Professionnel en multi-utilisateurs (5+)',
        'Formulations sur-mesure développées par nos ingénieurs',
        'Accompagnement R&D dédié et audits de procédés',
        'Intégration API avec vos ERP / GPAO',
        'Formation des équipes et support téléphonique dédié',
        'Accords de confidentialité stricts (NDA)'
      ]
    }
  ];

  return (
    <section id="pricing-section" className="py-14 sm:py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold mb-3">
            <Crown className="w-3.5 h-3.5" />
            <span>Tarification transparente & sans engagement</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            Des formules adaptées à votre niveau d'activité
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-500 font-medium">
            Accédez aux meilleures formulations et outils de l'industrie agroalimentaire.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-6 inline-flex items-center p-1 bg-slate-100 rounded-2xl border border-slate-200">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Facturation mensuelle
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-[#0066cc] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Facturation annuelle</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold ${
                billingCycle === 'yearly' ? 'bg-white text-[#0066cc]' : 'bg-emerald-100 text-emerald-700'
              }`}>
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03

            return (
              <div
                key={plan.id}
<<<<<<< HEAD
                className="relative flex flex-col rounded-[2rem] bg-white border transition-all duration-500"
                style={{
                  borderColor: isPopular ? `${plan.accent}50` : '#E2E8F0',
                  boxShadow: isPopular
                    ? `0 24px 60px -20px ${plan.accentGlow}, 0 0 0 1px ${plan.accent}30`
                    : '0 2px 12px -6px rgba(15,23,42,0.08)',
                  transform: isPopular ? 'translateY(-8px)' : 'none',
                }}
              >
                {/* Colored top rim */}
                <div
                  className="h-1.5 rounded-t-[2rem] transition-colors duration-500"
                  style={{
                    background: `linear-gradient(90deg, ${plan.accent}00, ${plan.accent}, ${plan.accent}00)`,
                  }}
                />

                {/* Popular ribbon */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-white text-[10.5px] font-black uppercase tracking-[0.12em] shadow-[0_8px_24px_-8px_rgba(219,39,119,0.7)]"
                    style={{
                      background: `linear-gradient(135deg, ${plan.accent}, #7C3AED)`,
                    }}
                  >
                    <Star className="w-3 h-3 fill-white" strokeWidth={2.5} />
                    Le plus choisi
                  </div>
                )}

                {/* Header */}
                <div className="p-6 pb-5">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300"
                      style={{
                        background: plan.accentSoft,
                        color: plan.accent,
                        boxShadow: `0 6px 18px -10px ${plan.accentGlow}`,
                      }}
                    >
                      <Icon className="w-5 h-5" strokeWidth={2.5} />
                    </div>

                    <span
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider"
                      style={{
                        background: plan.accentSoft,
                        color: plan.accent,
                      }}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="text-[20px] font-black text-[#0F172A] leading-tight tracking-tight">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] text-slate-500 leading-relaxed min-h-[36px]">
                    {plan.tagline}
                  </p>

                  {/* Price */}
                  <div className="mt-5 pb-5 border-b border-slate-100">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className="text-[40px] sm:text-[42px] font-black font-mono leading-none tabular-nums tracking-tight"
                        style={{ color: isPopular ? plan.accent : '#0F172A' }}
                      >
                        {price === 0 ? '0' : price}
                        <span className="text-[20px] ml-1">€</span>
                      </span>
                      {price > 0 && (
                        <span className="text-[13px] font-bold text-slate-400">
=======
                className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  plan.isPopular
                    ? 'bg-white border-2 border-[#0066cc] shadow-xl hover:shadow-2xl ring-4 ring-blue-50 -translate-y-1'
                    : 'bg-[#fbfdff] hover:bg-white border border-slate-200/90 shadow-xs hover:shadow-lg'
                }`}
              >
                {/* Popular Pill */}
                {plan.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#0066cc] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-black text-slate-900">{plan.name}</h3>
                    {!plan.isPopular && (
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 min-h-[36px] leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mt-5 mb-5 pb-5 border-b border-slate-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-slate-900 font-mono">
                        {price === 0 ? '0 €' : `${price} €`}
                      </span>
                      {price > 0 && (
                        <span className="text-xs text-slate-500 font-medium">
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
                          / mois
                        </span>
                      )}
                    </div>
<<<<<<< HEAD
                    <div className="mt-2 text-[11px] text-slate-500 leading-relaxed">
                      {price === 0 ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0D9488]">
                          <Check className="w-3 h-3" strokeWidth={3} />
                          Sans carte bancaire
                        </span>
                      ) : cycle === 'yearly' ? (
                        <span>
                          Facturé{' '}
                          <strong className="font-mono text-slate-700">
                            {(price * 12).toLocaleString('fr-FR')} €
                          </strong>{' '}
                          par an
                        </span>
                      ) : (
                        <span>Sans engagement · résiliable à tout moment</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Features list */}
                <div className="px-6 flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400 mb-3.5">
                    Inclus
                  </p>
                  <div className="space-y-2.5">
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5">
                        <span
                          className="mt-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0"
                          style={{
                            background: plan.accentSoft,
                            color: plan.accent,
                          }}
                        >
                          <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
                        </span>
                        <span className="text-[12.5px] text-slate-700 leading-relaxed">
                          {feat}
                        </span>
=======
                    <span className="text-[11px] text-slate-400 block mt-1">
                      {price === 0 
                        ? 'Sans carte bancaire' 
                        : billingCycle === 'yearly' 
                        ? `Facturé ${(price * 12).toLocaleString('fr-FR')} € / an` 
                        : 'Sans engagement'}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 mb-6 text-left">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Inclus dans cette offre :
                    </p>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
                      </div>
                    ))}
                  </div>
                </div>

<<<<<<< HEAD
                {/* CTA */}
                <div className="p-6 pt-6">
                  <button
                    onClick={() => onEnterApp('subscription')}
                    className="group/cta w-full inline-flex items-center justify-between h-12 pl-5 pr-1.5 rounded-full text-[13px] font-bold transition-all active:scale-[0.98]"
                    style={{
                      background: isPopular ? plan.accent : 'transparent',
                      color: isPopular ? '#fff' : plan.accent,
                      border: isPopular ? 'none' : `2px solid ${plan.accent}`,
                      boxShadow: isPopular
                        ? `0 10px 26px -10px ${plan.accentGlow}`
                        : 'none',
                    }}
                  >
                    <span className="whitespace-nowrap">{plan.ctaLabel}</span>
                    <span
                      className="flex items-center justify-center w-8 h-8 rounded-full transition-all group-hover/cta:translate-x-0.5"
                      style={{
                        background: isPopular
                          ? 'rgba(255,255,255,0.22)'
                          : plan.accentSoft,
                        color: isPopular ? '#fff' : plan.accent,
                      }}
                    >
                      <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
                    </span>
                  </button>

                  {isPopular && (
                    <p className="mt-3 text-center text-[10.5px] font-semibold text-slate-500">
                      Essai gratuit 14 jours · sans engagement
                    </p>
                  )}
=======
                {/* Bottom CTA Button */}
                <div>
                  <button
                    onClick={() => onEnterApp('subscription')}
                    className={`w-full py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${plan.ctaStyle}`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
                </div>
              </div>
            );
          })}
        </div>

<<<<<<< HEAD
        {/* ═══ Guarantee strip ═════════════════════ */}
        <div className="rounded-[2rem] bg-white border border-slate-200/70 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.1)] px-6 sm:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:divide-x md:divide-slate-100">
            {[
              {
                icon: ShieldCheck,
                accent: '#0D9488',
                accentSoft: '#CCFBF1',
                title: 'Satisfait ou remboursé 14 jours',
                desc: 'Essayez la plateforme gratuitement. Annulez dans les 14 jours, remboursement intégral.',
              },
              {
                icon: Lock,
                accent: '#4338CA',
                accentSoft: '#EEF2FF',
                title: 'Paiement sécurisé',
                desc: 'Transactions chiffrées SSL. Cartes bancaires, virements et paiements sur facture acceptés.',
              },
              {
                icon: RefreshCw,
                accent: '#D97706',
                accentSoft: '#FEF3C7',
                title: 'Résiliation en 1 clic',
                desc: 'Aucun engagement. Changez de plan ou résiliez à tout moment depuis votre compte.',
              },
            ].map((g, i) => {
              const Icon = g.icon;
              return (
                <div
                  key={g.title}
                  className={`flex items-start gap-3.5 ${
                    i > 0 ? 'md:pl-6' : ''
                  }`}
                >
                  <span
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ background: g.accentSoft, color: g.accent }}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2.5} />
                  </span>
                  <div>
                    <div className="text-[13.5px] font-black text-[#0F172A] leading-tight">
                      {g.title}
                    </div>
                    <p className="mt-1 text-[11.5px] text-slate-500 leading-relaxed">
                      {g.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ═══ Bottom FAQ-lite band ════════════════ */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 rounded-3xl bg-slate-50/60 border border-slate-200/70">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" strokeWidth={2.5} />
            <span className="text-[12.5px] text-slate-600">
              Une question sur les abonnements ?
            </span>
          </div>
          <button
            onClick={() => onEnterApp('support')}
            className="group inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#4338CA] hover:text-[#3730A3] transition-colors"
          >
            <span>Consulter la FAQ abonnements</span>
            <ArrowRight
              className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
              strokeWidth={2.5}
            />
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
