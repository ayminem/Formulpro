import React, { useState } from 'react';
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
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingPricingProps {
  onEnterApp: (tab?: NavigationTab) => void;
}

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

            return (
              <div
                key={plan.id}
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
                          / mois
                        </span>
                      )}
                    </div>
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
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div>
                  <button
                    onClick={() => onEnterApp('subscription')}
                    className={`w-full py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${plan.ctaStyle}`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
