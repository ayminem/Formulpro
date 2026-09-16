import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  ShieldCheck, 
  CreditCard, 
  Clock, 
  Headphones, 
  Building2, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  HelpCircle,
  Award,
  Layers,
  Zap,
  Globe,
  Lock,
  Compass
} from 'lucide-react';
import { SubscriptionPlan, SubscriptionPlanId, BillingInterval } from '../../types/subscription';
import { SUBSCRIPTION_PLANS } from '../../data/subscriptionData';

interface PricingPlansViewProps {
  currentPlanId: SubscriptionPlanId;
  billingInterval: BillingInterval;
  onBillingIntervalChange: (interval: BillingInterval) => void;
  onSelectPlan: (planId: SubscriptionPlanId) => void;
  onOpenDiscovery?: () => void;
  currency?: 'EUR' | 'MAD';
  onCurrencyChange?: (c: 'EUR' | 'MAD') => void;
}

export const PricingPlansView: React.FC<PricingPlansViewProps> = ({
  currentPlanId,
  billingInterval,
  onBillingIntervalChange,
  onSelectPlan,
  onOpenDiscovery,
  currency = 'EUR',
  onCurrencyChange,
}) => {
  const [showComparisonTable, setShowComparisonTable] = useState(true);
  const [selectedCurrency, setSelectedCurrency] = useState<'EUR' | 'MAD'>(currency);

  const handleCurrencySwitch = (curr: 'EUR' | 'MAD') => {
    setSelectedCurrency(curr);
    if (onCurrencyChange) onCurrencyChange(curr);
  };

  return (
    <div className="space-y-12 pb-12">
      
      {/* 1. Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-[#071e3d] to-[#003b73] text-white p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-xl">
        {/* Background ambient lighting and food imagery overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,102,204,0.35),transparent_60%)] pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 hidden lg:block pointer-events-none overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80" 
            alt="Agro-industrial food formulations" 
            className="w-full h-full object-cover mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#00a8ff]" />
            <span>Abonnements FORMULAPRO® — R&D & Production Agroalimentaire</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Choisissez l'abonnement qui fait avancer vos projets.
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            Accédez à toutes les <strong className="text-white font-semibold">ressources certifiées</strong> de FORMULAPRO® avec des plans flexibles adaptés à vos besoins professionnels : R&D, industrialisation, audits qualité et calculs de coûts atelier.
          </p>

          {/* Billing Cadence Toggle */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <div className="bg-slate-950/80 p-1.5 rounded-2xl border border-slate-700/80 inline-flex items-center shadow-inner backdrop-blur-md">
              <button
                type="button"
                onClick={() => onBillingIntervalChange('monthly')}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  billingInterval === 'monthly'
                    ? 'bg-[#0066cc] text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Mensuel
              </button>

              <button
                type="button"
                onClick={() => onBillingIntervalChange('yearly')}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  billingInterval === 'yearly'
                    ? 'bg-[#0066cc] text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Annuel</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold uppercase tracking-wide animate-pulse">
                  Économisez jusqu'à 20%
                </span>
              </button>
            </div>

            {/* Currency switcher (EUR / MAD) */}
            <div className="bg-slate-950/60 p-1 rounded-xl border border-slate-700/60 inline-flex items-center text-xs">
              <button
                type="button"
                onClick={() => handleCurrencySwitch('EUR')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  selectedCurrency === 'EUR' ? 'bg-white/20 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                EUR (€)
              </button>
              <button
                type="button"
                onClick={() => handleCurrencySwitch('MAD')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  selectedCurrency === 'MAD' ? 'bg-white/20 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                MAD (DH)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Pricing Plan Cards Grid (4 Tiers matching Screenshot) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = currentPlanId === plan.id;
          const isPro = plan.id === 'pro';
          const isEnterprise = plan.id === 'enterprise';

          // Pricing display
          let priceStr = '';
          let subtext = '';

          if (plan.id === 'free') {
            priceStr = '0€';
            subtext = '/ mois';
          } else if (plan.id === 'enterprise') {
            priceStr = 'Sur mesure';
            subtext = 'Devis personnalisé';
          } else {
            if (selectedCurrency === 'EUR') {
              if (billingInterval === 'monthly') {
                priceStr = `${plan.priceMonthlyEUR}€`;
                subtext = `/ mois`;
              } else {
                priceStr = `${plan.priceMonthlyEUR}€`;
                subtext = `/ mois (${plan.priceYearlyEUR}€ / an)`;
              }
            } else {
              if (billingInterval === 'monthly') {
                priceStr = `${plan.priceMonthlyMAD} DH`;
                subtext = `/ mois`;
              } else {
                priceStr = `${plan.priceMonthlyMAD} DH`;
                subtext = `/ mois (${plan.priceYearlyMAD} DH / an)`;
              }
            }
          }

          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl transition-all duration-200 flex flex-col justify-between ${
                isPro
                  ? 'bg-white border-2 border-[#0066cc] shadow-xl ring-4 ring-blue-500/10'
                  : 'bg-white border border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-md'
              }`}
            >
              {/* Top popular badge if Pro */}
              {isPro && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Le plus populaire</span>
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-7 space-y-6">
                
                {/* Header info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    {isCurrent && (
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0066cc] font-extrabold text-[10px] uppercase">
                        Plan Actuel
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 min-h-[32px]">{plan.tagline}</p>
                </div>

                {/* Price Display */}
                <div className="py-2 border-y border-slate-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                      {priceStr}
                    </span>
                    {subtext && (
                      <span className="text-xs font-semibold text-slate-500">{subtext}</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium mt-1">
                    {plan.id === 'free' && 'Accès limité pour tester'}
                    {plan.id === 'essential' && 'Sans engagement, annulable à tout moment'}
                    {plan.id === 'pro' && 'Facturation annuelle avec 2 mois offerts'}
                    {plan.id === 'enterprise' && 'Accompagnement ingénieur R&D dédié'}
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Inclus dans cette offre :
                  </span>
                  <ul className="space-y-2.5 text-xs text-slate-700">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Action Button */}
              <div className="p-6 sm:p-7 pt-0">
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  disabled={isCurrent}
                  className={`w-full py-3.5 px-4 rounded-2xl font-bold text-xs transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer ${
                    isCurrent
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isPro
                      ? 'bg-[#0066cc] hover:bg-[#0055aa] text-white shadow-blue-500/20 shadow-md hover:shadow-lg'
                      : isEnterprise
                      ? 'bg-slate-900 hover:bg-slate-800 text-white'
                      : 'bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <span>{isCurrent ? 'Votre formule actuelle' : plan.ctaText}</span>
                  {!isCurrent && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* 3. Trust & Assurance Badges (Matching Screenshot row) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4.5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Paiement sécurisé</h4>
            <p className="text-[11px] text-slate-500">Stripe & cartes bancaires 3D Secure</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4.5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Annulation à tout moment</h4>
            <p className="text-[11px] text-slate-500">Sans engagement, en 1 clic</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4.5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Support réactif</h4>
            <p className="text-[11px] text-slate-500">Équipe d'ingénieurs agroalimentaires</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4.5 flex items-center gap-3.5 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Facturation entreprise</h4>
            <p className="text-[11px] text-slate-500">TVA déductible & documents officiels</p>
          </div>
        </div>

      </div>

      {/* 4. Full Feature Comparison Matrix Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
        <div className="p-6 sm:p-8 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#0066cc]" />
              <span>Tableau comparatif détaillé des fonctionnalités</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Consultez les droits d'accès techniques, limites d'export et privilèges selon chaque formule.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowComparisonTable(prev => !prev)}
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5"
          >
            <span>{showComparisonTable ? 'Réduire' : 'Afficher'}</span>
            {showComparisonTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {showComparisonTable && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-700">
                <tr>
                  <th className="py-4 px-6 font-bold uppercase text-[11px] tracking-wider w-1/3">
                    Fonctionnalités & Ressources
                  </th>
                  <th className="py-4 px-4 font-bold text-center">Gratuit</th>
                  <th className="py-4 px-4 font-bold text-center">Essential</th>
                  <th className="py-4 px-4 font-bold text-center text-[#0066cc] bg-blue-50/50">
                    Professional
                  </th>
                  <th className="py-4 px-4 font-bold text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                
                {/* Group 1: Formulations */}
                <tr className="bg-slate-100/60">
                  <td colSpan={5} className="py-2.5 px-6 font-black uppercase text-[10px] text-slate-700 tracking-wider">
                    1. Formulations & Recettes Industrielles
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Accès aux formulations de base (15 secteurs)</td>
                  <td className="py-3 px-4 text-center font-bold text-slate-400">Échantillons</td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center bg-blue-50/30"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Formulations certifiées Niveau A (Pilotes validés)</td>
                  <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-slate-300 mx-auto" /></td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-500">Standard</td>
                  <td className="py-3 px-4 text-center bg-blue-50/30"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center font-bold text-emerald-700">Illimité + R&D</td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Export fiches de pesée & diagrammes opératoires</td>
                  <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-slate-300 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center bg-blue-50/30"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                </tr>

                {/* Group 2: Guides & Procédés */}
                <tr className="bg-slate-100/60">
                  <td colSpan={5} className="py-2.5 px-6 font-black uppercase text-[10px] text-slate-700 tracking-wider">
                    2. Procédés de Fabrication & HACCP
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Guides techniques & bonnes pratiques</td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-400">Aperçu</td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center bg-blue-50/30"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Points de contrôle critiques CCP & arbres de décision</td>
                  <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-slate-300 mx-auto" /></td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-500">De base</td>
                  <td className="py-3 px-4 text-center bg-blue-50/30"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Troubleshooting atelier (causes et remèdes)</td>
                  <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-slate-300 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center bg-blue-50/30"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                </tr>

                {/* Group 3: Calculators & Tools */}
                <tr className="bg-slate-100/60">
                  <td colSpan={5} className="py-2.5 px-6 font-black uppercase text-[10px] text-slate-700 tracking-wider">
                    3. Calculateurs Industriels & Outils d'Atelier
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Mise à l'échelle de recettes (Batch scaling)</td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-500">Max 50 kg</td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-800">Max 500 kg</td>
                  <td className="py-3 px-4 text-center font-bold text-[#0066cc] bg-blue-50/30">Illimité</td>
                  <td className="py-3 px-4 text-center font-bold text-emerald-700">Illimité</td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Calculateur de barème thermique (F0 / PU Pasteurisation)</td>
                  <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-slate-300 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-slate-300 mx-auto" /></td>
                  <td className="py-3 px-4 text-center bg-blue-50/30"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Calculateur de prix de revient matière & coût atelier</td>
                  <td className="py-3 px-4 text-center"><X className="w-4 h-4 text-slate-300 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center bg-blue-50/30"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><Check className="w-4 h-4 text-emerald-600 mx-auto" /></td>
                </tr>

                {/* Group 4: Users & Support */}
                <tr className="bg-slate-100/60">
                  <td colSpan={5} className="py-2.5 px-6 font-black uppercase text-[10px] text-slate-700 tracking-wider">
                    4. Utilisateurs, Quotas & Support
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Nombre d'utilisateurs inclus</td>
                  <td className="py-3 px-4 text-center font-semibold">1 compte</td>
                  <td className="py-3 px-4 text-center font-semibold">1 compte</td>
                  <td className="py-3 px-4 text-center font-bold text-[#0066cc] bg-blue-50/30">Jusqu'à 5 utilisateurs</td>
                  <td className="py-3 px-4 text-center font-bold text-emerald-700">Illimité</td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Téléchargements mensuels certifiés</td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-500">1 / mois</td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-800">5 / mois</td>
                  <td className="py-3 px-4 text-center font-bold text-[#0066cc] bg-blue-50/30">Illimité</td>
                  <td className="py-3 px-4 text-center font-bold text-emerald-700">Illimité</td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium text-slate-800">Niveau de support technique</td>
                  <td className="py-3 px-4 text-center text-slate-400">Communauté</td>
                  <td className="py-3 px-4 text-center font-semibold">Email 48h</td>
                  <td className="py-3 px-4 text-center font-bold text-[#0066cc] bg-blue-50/30">Expert R&D prioritaire (12h)</td>
                  <td className="py-3 px-4 text-center font-bold text-emerald-700">Manager dédié 24/7 (2h)</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 5. Bottom Discovery Banner (Matching Screenshot) */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="p-1 rounded-lg bg-emerald-500/20 text-emerald-300">
              <Compass className="w-5 h-5" />
            </span>
            <h4 className="text-base sm:text-lg font-bold">Vous hésitez encore ?</h4>
          </div>
          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-xl">
            Découvrez nos ressources gratuites et évaluez la valeur industrielle et la rigueur scientifique de FORMULAPRO®.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDiscovery}
            className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-bold text-xs hover:bg-emerald-50 transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <span>Découvrir la plateforme</span>
            <ArrowRight className="w-4 h-4 text-emerald-700" />
          </button>
        </div>
      </div>

    </div>
  );
};
