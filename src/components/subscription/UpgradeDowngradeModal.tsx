import React, { useState } from 'react';
import { 
  X, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  Calendar, 
  AlertTriangle, 
  ShieldCheck, 
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { SubscriptionPlanId, BillingInterval, SubscriptionPlan } from '../../types/subscription';
import { SUBSCRIPTION_PLANS } from '../../data/subscriptionData';
import { UserProfile } from '../../types';

interface UpgradeDowngradeModalProps {
  currentPlanId: SubscriptionPlanId;
  currentInterval: BillingInterval;
  user: UserProfile;
  onClose: () => void;
  onConfirmPlanChange: (newPlanId: SubscriptionPlanId, newInterval: BillingInterval, immediate: boolean) => void;
  currency?: 'EUR' | 'MAD';
}

export const UpgradeDowngradeModal: React.FC<UpgradeDowngradeModalProps> = ({
  currentPlanId,
  currentInterval,
  user,
  onClose,
  onConfirmPlanChange,
  currency = 'EUR'
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedTargetPlanId, setSelectedTargetPlanId] = useState<SubscriptionPlanId>(
    currentPlanId === 'pro' ? 'enterprise' : 'pro'
  );
  const [transitionTiming, setTransitionTiming] = useState<'immediate' | 'end_of_period'>('immediate');

  const currentPlan = SUBSCRIPTION_PLANS.find(p => p.id === currentPlanId) || SUBSCRIPTION_PLANS[2];
  const targetPlan = SUBSCRIPTION_PLANS.find(p => p.id === selectedTargetPlanId) || SUBSCRIPTION_PLANS[3];

  const isUpgrade = (
    (currentPlanId === 'free' && selectedTargetPlanId !== 'free') ||
    (currentPlanId === 'essential' && (selectedTargetPlanId === 'pro' || selectedTargetPlanId === 'enterprise')) ||
    (currentPlanId === 'pro' && selectedTargetPlanId === 'enterprise')
  );

  const currentPriceDisplay = currentInterval === 'monthly'
    ? `${currency === 'EUR' ? currentPlan.priceMonthlyEUR : currentPlan.priceMonthlyMAD} ${currency === 'EUR' ? '€' : 'DH'} / mois`
    : `${currency === 'EUR' ? currentPlan.priceYearlyEUR : currentPlan.priceYearlyMAD} ${currency === 'EUR' ? '€' : 'DH'} / an`;

  const targetPriceDisplay = currentInterval === 'monthly'
    ? `${currency === 'EUR' ? targetPlan.priceMonthlyEUR : targetPlan.priceMonthlyMAD} ${currency === 'EUR' ? '€' : 'DH'} / mois`
    : (targetPlan.id === 'enterprise' 
        ? 'Sur demande' 
        : `${currency === 'EUR' ? targetPlan.priceYearlyEUR : targetPlan.priceYearlyMAD} ${currency === 'EUR' ? '€' : 'DH'} / an`);

  // Prorata calculation estimate
  const daysRemainingInYear = 180;
  const currentDailyRate = currentPlan.priceYearlyEUR / 365;
  const targetDailyRate = targetPlan.priceYearlyEUR / 365;
  const prorataAdjustment = Math.max(0, Number(((targetDailyRate - currentDailyRate) * daysRemainingInYear).toFixed(2)));

  const handleFinalize = () => {
    onConfirmPlanChange(selectedTargetPlanId, currentInterval, transitionTiming === 'immediate');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        
        {/* Top Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black ${
              isUpgrade ? 'bg-blue-50 text-[#0066cc]' : 'bg-amber-50 text-amber-600'
            }`}>
              {isUpgrade ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Changer d'abonnement</h2>
              <p className="text-xs text-slate-500">Passez à un plan supérieur ou inférieur selon vos besoins</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Breadcrumbs (Matching Screen 4) */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200/80">
          <div className="flex items-center gap-2 text-xs">
            
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
              currentStep === 1 ? 'bg-white text-[#0066cc] font-bold shadow-xs border border-slate-200' : 'text-slate-500'
            }`}>
              <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-black flex items-center justify-center">
                1
              </span>
              <span>Choix de l'abonnement</span>
            </div>

            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />

            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
              currentStep === 2 ? 'bg-white text-[#0066cc] font-bold shadow-xs border border-slate-200' : 'text-slate-500'
            }`}>
              <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-black flex items-center justify-center">
                2
              </span>
              <span>Détails de la transition</span>
            </div>

            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />

            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
              currentStep === 3 ? 'bg-white text-[#0066cc] font-bold shadow-xs border border-slate-200' : 'text-slate-500'
            }`}>
              <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-black flex items-center justify-center">
                3
              </span>
              <span>Confirmation</span>
            </div>

          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 flex-1 space-y-6">
          
          {/* STEP 1: Plan Target Selection */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-slate-400">
                  Sélectionnez votre nouvelle formule
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {SUBSCRIPTION_PLANS.filter(p => p.id !== 'free').map((plan) => {
                  const isCurrent = plan.id === currentPlanId;
                  const isSelected = plan.id === selectedTargetPlanId;

                  return (
                    <div
                      key={plan.id}
                      onClick={() => !isCurrent && setSelectedTargetPlanId(plan.id)}
                      className={`p-5 rounded-2xl border-2 transition-all relative flex flex-col justify-between ${
                        isCurrent 
                          ? 'border-slate-200 bg-slate-50 opacity-75 cursor-not-allowed' 
                          : isSelected
                          ? 'border-[#0066cc] bg-blue-50/40 shadow-md cursor-pointer'
                          : 'border-slate-200 hover:border-slate-300 bg-white cursor-pointer'
                      }`}
                    >
                      {isCurrent && (
                        <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold uppercase">
                          Actuel
                        </span>
                      )}

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-900 text-sm">{plan.name}</h4>
                        <p className="text-xl font-black text-slate-900">
                          {plan.id === 'enterprise' ? 'Sur demande' : `${plan.priceMonthlyEUR}€`}
                          <span className="text-xs text-slate-500 font-semibold"> / mois</span>
                        </p>
                        <p className="text-[11px] text-slate-500 line-clamp-2">{plan.tagline}</p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 mt-4">
                        <span className={`text-xs font-bold ${isSelected ? 'text-[#0066cc]' : 'text-slate-500'}`}>
                          {isCurrent ? 'Plan en cours' : isSelected ? 'Formule sélectionnée' : 'Choisir ce plan'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-6 py-3 rounded-2xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <span>Continuer vers les détails de la transition</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Transition Details & Side-by-Side Comparison (Matching Screen 4) */}
          {currentStep === 2 && (
            <div className="space-y-6">
              
              {/* Side-by-side Plan Cards (Current vs New) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Current Plan Card */}
                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 text-base">{currentPlan.name}</h4>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                      Actuel
                    </span>
                  </div>

                  <div>
                    <span className="text-2xl font-black text-slate-900">
                      {currentPriceDisplay}
                    </span>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-slate-200">
                    {currentPlan.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Target Plan Card */}
                <div className="p-5 rounded-2xl border-2 border-[#0066cc] bg-blue-50/30 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-[#0066cc] text-base">{targetPlan.name}</h4>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0066cc] text-[10px] font-bold uppercase">
                      Nouvelle formule
                    </span>
                  </div>

                  <div>
                    <span className="text-2xl font-black text-slate-900">
                      {targetPriceDisplay}
                    </span>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-blue-200">
                    {targetPlan.features.slice(0, 4).map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                        <span className="font-medium">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Timing Transition Choice Radio Group (Matching Screen 4) */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Détails de la transition :
                </h4>

                <div className="space-y-3">
                  
                  {/* Immediate Option */}
                  <label className={`p-4 rounded-2xl border-2 flex items-start gap-3.5 cursor-pointer transition-all ${
                    transitionTiming === 'immediate' 
                      ? 'border-[#0066cc] bg-blue-50/20' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}>
                    <input
                      type="radio"
                      name="transition_timing"
                      checked={transitionTiming === 'immediate'}
                      onChange={() => setTransitionTiming('immediate')}
                      className="mt-1 text-[#0066cc] focus:ring-blue-500"
                    />
                    <div className="space-y-1">
                      <p className="font-bold text-slate-900 text-xs">Prendre effet immédiatement</p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Votre nouvel abonnement et vos nouveaux droits d'accès seront activés dès validation. Un ajustement au prorata sur le solde restant sera calculé.
                      </p>
                    </div>
                  </label>

                  {/* End of Period Option */}
                  <label className={`p-4 rounded-2xl border-2 flex items-start gap-3.5 cursor-pointer transition-all ${
                    transitionTiming === 'end_of_period' 
                      ? 'border-[#0066cc] bg-blue-50/20' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}>
                    <input
                      type="radio"
                      name="transition_timing"
                      checked={transitionTiming === 'end_of_period'}
                      onChange={() => setTransitionTiming('end_of_period')}
                      className="mt-1 text-[#0066cc] focus:ring-blue-500"
                    />
                    <div className="space-y-1">
                      <p className="font-bold text-slate-900 text-xs">À la fin de la période actuelle</p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Votre abonnement actuel restera actif avec tous ses droits jusqu'à sa date d'échéance ({user.renewalDate || '12 Mars 2026'}). Le nouveau tarif s'appliquera au renouvellement.
                      </p>
                    </div>
                  </label>

                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex items-center justify-between border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Retour</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <span>Continuer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: Final Confirmation */}
          {currentStep === 3 && (
            <div className="space-y-6 text-center py-4 max-w-lg mx-auto">
              
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#0066cc] flex items-center justify-center mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-black text-slate-900">
                  Confirmer le passage à {targetPlan.name}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {transitionTiming === 'immediate'
                    ? `Vos nouveaux droits d'accès seront disponibles instantanément pour votre équipe.`
                    : `Votre changement a été programmé pour le ${user.renewalDate || '12 Mars 2026'}.`}
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Nouveau plan :</span>
                  <span className="font-bold text-slate-900">{targetPlan.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Prise d'effet :</span>
                  <span className="font-bold text-[#0066cc]">
                    {transitionTiming === 'immediate' ? 'Immédiate' : 'Au renouvellement'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Moyen de débit :</span>
                  <span className="font-bold text-slate-800">Visa se terminant par 4242</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                >
                  Modifier
                </button>

                <button
                  type="button"
                  onClick={handleFinalize}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Valider définitivement le changement</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
