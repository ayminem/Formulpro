import React, { useState } from 'react';
import { 
  X, 
  Check, 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  Building, 
  FileText, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  AlertCircle,
  Clock,
  Download,
  Printer,
  ChevronRight,
  HelpCircle,
  Tag
} from 'lucide-react';
import { 
  SubscriptionPlanId, 
  BillingInterval, 
  BillingInvoice, 
  PromoCode 
} from '../../types/subscription';
import { SUBSCRIPTION_PLANS, COMPANY_LEGAL_ENTITY, INITIAL_PROMO_CODES } from '../../data/subscriptionData';
import { UserProfile } from '../../types';

interface CheckoutFlowModalProps {
  initialPlanId: SubscriptionPlanId;
  initialInterval: BillingInterval;
  user: UserProfile;
  onClose: () => void;
  onSuccess: (newPlan: SubscriptionPlanId, interval: BillingInterval, invoice: BillingInvoice) => void;
  currency?: 'EUR' | 'MAD';
}

export const CheckoutFlowModal: React.FC<CheckoutFlowModalProps> = ({
  initialPlanId,
  initialInterval,
  user,
  onClose,
  onSuccess,
  currency = 'EUR'
}) => {
  const [currentStep, setCurrentStep] = useState<number>(3); // Default opens directly to step 3 (Payment) or 1
  const [selectedPlanId, setSelectedPlanId] = useState<SubscriptionPlanId>(
    initialPlanId === 'free' ? 'pro' : initialPlanId
  );
  const [billingInterval, setBillingInterval] = useState<BillingInterval>(initialInterval);

  // Billing & Account Information
  const [companyName, setCompanyName] = useState(user.company || 'FORMULAPRO SARL');
  const [fullName, setFullName] = useState(user.name || 'Jean Dupont');
  const [email, setEmail] = useState(user.email || 'jean.dupont@entreprise.com');
  const [address, setAddress] = useState('125 Avenue des Industries');
  const [city, setCity] = useState('Casablanca');
  const [postalCode, setPostalCode] = useState('20600');
  const [country, setCountry] = useState('Maroc');
  const [iceOrVat, setIceOrVat] = useState('002938471000084');

  // Payment Method Selection
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'paypal' | 'bank_transfer'>('card');
  const [cardNumber, setCardNumber] = useState('1234 5678 9012 3456');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [cardHolder, setCardHolder] = useState(user.name || 'Jean Dupont');
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Promo code
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState('');

  // Processing & Confirmation State
  const [isProcessing, setIsProcessing] = useState(false);
  const [createdInvoice, setCreatedInvoice] = useState<BillingInvoice | null>(null);

  const selectedPlan = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlanId) || SUBSCRIPTION_PLANS[2];

  // Pricing calculations
  const rawBasePrice = billingInterval === 'monthly'
    ? (currency === 'EUR' ? selectedPlan.priceMonthlyEUR : selectedPlan.priceMonthlyMAD)
    : (currency === 'EUR' ? selectedPlan.priceYearlyEUR : selectedPlan.priceYearlyMAD);

  let discountAmount = 0;
  if (appliedPromo && appliedPromo.discountPercent) {
    discountAmount = (rawBasePrice * appliedPromo.discountPercent) / 100;
  }

  const subTotalHT = Math.max(0, rawBasePrice - discountAmount);
  const taxRate = 0.20; // 20% TVA
  const taxAmount = Number((subTotalHT * taxRate).toFixed(2));
  const totalTTC = Number((subTotalHT + taxAmount).toFixed(2));

  const handleApplyPromo = () => {
    setPromoError('');
    if (!promoInput.trim()) return;

    const found = INITIAL_PROMO_CODES.find(
      p => p.code.toUpperCase() === promoInput.trim().toUpperCase() && p.isActive
    );

    if (found) {
      if (found.applicablePlans.includes(selectedPlanId)) {
        setAppliedPromo(found);
        setPromoError('');
      } else {
        setPromoError(`Ce code s'applique uniquement aux formules : ${found.applicablePlans.join(', ')}`);
      }
    } else {
      setPromoError('Code promotionnel invalide ou expiré (Ex: AGRO20, INNOV2026).');
    }
  };

  const handleProcessPayment = () => {
    if (!agreeTerms) {
      alert('Veuillez accepter les Conditions Générales de Vente et d\'Abonnement pour continuer.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);

      // Generate certified invoice
      const invoiceNumber = `F-2026-${Math.floor(100 + Math.random() * 900)}`;
      const newInvoice: BillingInvoice = {
        id: `inv-${Date.now()}`,
        number: invoiceNumber,
        customerId: user.id || 'sub-001',
        customerName: fullName,
        customerCompany: companyName,
        customerEmail: email,
        planId: selectedPlanId,
        planName: `${selectedPlan.name} — Abonnement ${billingInterval === 'monthly' ? 'Mensuel' : 'Annuel'}`,
        interval: billingInterval,
        amountHT: subTotalHT,
        taxRate,
        taxAmount,
        amountTTC: totalTTC,
        currency: (currency || 'EUR') as 'EUR' | 'MAD',
        status: 'paid',
        invoiceDate: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
        dueDate: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
        paidAt: new Date().toLocaleString('fr-FR'),
        paymentMethodType: paymentMethod === 'card' ? 'Carte bancaire' : paymentMethod === 'apple_pay' ? 'Apple Pay' : paymentMethod === 'paypal' ? 'PayPal' : 'Virement B2B',
        paymentMethodLast4: cardNumber.replace(/\s/g, '').slice(-4) || '3456',
        transactionRef: `STRIPE-ch_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
        legalEntity: COMPANY_LEGAL_ENTITY,
        notes: `Paiement sécurisé par ${paymentMethod === 'card' ? 'Stripe 3D Secure' : paymentMethod}`
      };

      setCreatedInvoice(newInvoice);
      setCurrentStep(4); // Move to confirmation
      onSuccess(selectedPlanId, billingInterval, newInvoice);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 print:p-0 print:bg-white">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        
        {/* Top Header Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center font-black">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Paiement sécurisé FORMULAPRO®</h2>
              <p className="text-xs text-slate-500">Finalisez votre abonnement en toute sécurité</p>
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

        {/* Step Progress Breadcrumbs (Matching Screenshot Screen 2) */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200/80 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max text-xs">
            
            <button
              type="button"
              onClick={() => currentStep > 1 && setCurrentStep(1)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                currentStep === 1 
                  ? 'bg-white text-[#0066cc] font-bold shadow-xs border border-slate-200' 
                  : currentStep > 1 
                  ? 'text-emerald-700 font-semibold hover:text-emerald-800' 
                  : 'text-slate-400'
              }`}
            >
              <span className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center ${
                currentStep > 1 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
              }`}>
                {currentStep > 1 ? <Check className="w-3 h-3" /> : '1'}
              </span>
              <span>Choix de l'abonnement</span>
            </button>

            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />

            <button
              type="button"
              onClick={() => currentStep > 2 && setCurrentStep(2)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                currentStep === 2 
                  ? 'bg-white text-[#0066cc] font-bold shadow-xs border border-slate-200' 
                  : currentStep > 2 
                  ? 'text-emerald-700 font-semibold hover:text-emerald-800' 
                  : 'text-slate-400'
              }`}
            >
              <span className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center ${
                currentStep > 2 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
              }`}>
                {currentStep > 2 ? <Check className="w-3 h-3" /> : '2'}
              </span>
              <span>Informations du compte</span>
            </button>

            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />

            <button
              type="button"
              onClick={() => currentStep > 3 && setCurrentStep(3)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                currentStep === 3 
                  ? 'bg-white text-[#0066cc] font-bold shadow-xs border border-slate-200' 
                  : currentStep > 3 
                  ? 'text-emerald-700 font-semibold' 
                  : 'text-slate-400'
              }`}
            >
              <span className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center ${
                currentStep > 3 ? 'bg-emerald-100 text-emerald-700' : 'bg-[#0066cc] text-white'
              }`}>
                {currentStep > 3 ? <Check className="w-3 h-3" /> : '3'}
              </span>
              <span>Paiement</span>
            </button>

            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />

            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
              currentStep === 4 ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200' : 'text-slate-400'
            }`}>
              <span className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center ${
                currentStep === 4 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                4
              </span>
              <span>Confirmation</span>
            </div>

          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 flex-1">
          
          {/* STEP 1: Plan Selection */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">Étape 1 : Choisissez votre formule</h3>
                <p className="text-xs text-slate-500">Sélectionnez le plan adapté à vos projets et la fréquence de facturation souhaitée.</p>
              </div>

              {/* Monthly / Yearly Toggle */}
              <div className="flex justify-center">
                <div className="bg-slate-100 p-1.5 rounded-2xl inline-flex items-center gap-1 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setBillingInterval('monthly')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      billingInterval === 'monthly' ? 'bg-white text-[#0066cc] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Facturation Mensuelle
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingInterval('yearly')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      billingInterval === 'yearly' ? 'bg-white text-[#0066cc] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    <span>Facturation Annuelle</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-extrabold uppercase">
                      -20%
                    </span>
                  </button>
                </div>
              </div>

              {/* Plans Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SUBSCRIPTION_PLANS.filter(p => p.id !== 'free').map((plan) => {
                  const isSelected = selectedPlanId === plan.id;
                  const price = billingInterval === 'monthly'
                    ? (currency === 'EUR' ? `${plan.priceMonthlyEUR}€/m` : `${plan.priceMonthlyMAD} DH/m`)
                    : (currency === 'EUR' ? `${plan.priceYearlyEUR}€/an` : `${plan.priceYearlyMAD} DH/an`);

                  return (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`p-5 rounded-2xl border-2 transition-all cursor-pointer space-y-3 ${
                        isSelected 
                          ? 'border-[#0066cc] bg-blue-50/40 shadow-md' 
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 text-sm">{plan.name}</h4>
                        {plan.isPopular && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            Recommandé
                          </span>
                        )}
                      </div>
                      <p className="text-xl font-black text-slate-900">{price}</p>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {plan.features.slice(0, 3).map((f, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-6 py-3 rounded-2xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-bold text-xs flex items-center gap-2 shadow-md"
                >
                  <span>Continuer vers les informations du compte</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Account & Billing Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">Étape 2 : Informations de facturation</h3>
                <p className="text-xs text-slate-500">Ces informations figureront sur vos factures légales avec TVA déductible.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Raison Sociale / Entreprise</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    placeholder="Ex: FORMULAPRO SARL"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Nom & Prénom du responsable</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    placeholder="Ex: Jean Dupont"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">E-mail de facturation</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    placeholder="facturation@entreprise.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Identifiant Fiscal / ICE / N° TVA</label>
                  <input
                    type="text"
                    value={iceOrVat}
                    onChange={(e) => setIceOrVat(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    placeholder="Ex: 002938471000084"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Adresse du siège social</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    placeholder="125 Avenue des Industries"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Ville & Code Postal</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      placeholder="Casablanca"
                    />
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      placeholder="20600"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Pays</label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    placeholder="Maroc / France"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Précédent</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-3 rounded-2xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-bold text-xs flex items-center gap-2 shadow-md"
                >
                  <span>Continuer vers le paiement sécurisé</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment & Summary (Matching Screenshot Screen 2 layout) */}
          {currentStep === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Order Summary (Récapitulatif de votre commande) */}
              <div className="lg:col-span-5 bg-slate-50/80 rounded-2xl border border-slate-200 p-6 space-y-6">
                <div className="space-y-1 border-b border-slate-200 pb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Récapitulatif de votre commande
                  </span>
                  <h3 className="text-xl font-black text-slate-900">
                    {selectedPlan.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">
                    Abonnement {billingInterval === 'monthly' ? 'mensuel' : 'annuel'}
                  </p>
                  
                  <div className="pt-2">
                    <span className="text-2xl font-black text-slate-900">
                      {rawBasePrice.toFixed(2).replace('.', ',')} {currency === 'EUR' ? '€' : 'DH'}
                    </span>
                    <span className="text-xs text-slate-500 font-semibold"> / an</span>
                  </div>
                </div>

                {/* Plan Highlights */}
                <div className="space-y-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Accès complet aux formulations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Guides & procédés opératoires</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Outils et calculateurs industriels</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Téléchargements illimités certifiés</span>
                  </div>
                </div>

                {/* Promo Code Input */}
                <div className="pt-2 border-t border-slate-200 space-y-2">
                  <label className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#0066cc]" />
                    <span>Code promo ou coupon partenaire</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Ex: AGRO20"
                      className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-mono uppercase font-bold focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
                    >
                      Appliquer
                    </button>
                  </div>
                  {appliedPromo && (
                    <p className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>{appliedPromo.description} (-{appliedPromo.discountPercent}%)</span>
                    </p>
                  )}
                  {promoError && (
                    <p className="text-[11px] font-semibold text-rose-600">{promoError}</p>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2 border-t border-slate-200 pt-4 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Sous-total HT</span>
                    <span className="font-mono font-bold">{subTotalHT.toFixed(2).replace('.', ',')} {currency === 'EUR' ? '€' : 'DH'}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Remise promo ({appliedPromo?.discountPercent}%)</span>
                      <span className="font-mono font-bold">-{discountAmount.toFixed(2).replace('.', ',')} {currency === 'EUR' ? '€' : 'DH'}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-600">
                    <span>TVA (20%)</span>
                    <span className="font-mono font-bold">{taxAmount.toFixed(2).replace('.', ',')} {currency === 'EUR' ? '€' : 'DH'}</span>
                  </div>

                  <div className="flex justify-between text-base font-black text-slate-900 border-t border-slate-200 pt-2">
                    <span>Total TTC</span>
                    <span className="text-[#0066cc] font-mono">{totalTTC.toFixed(2).replace('.', ',')} {currency === 'EUR' ? '€' : 'DH'}</span>
                  </div>
                </div>

                {/* Security Guarantee Box */}
                <div className="p-3.5 bg-blue-50/70 border border-blue-100 rounded-xl flex items-start gap-2.5 text-xs text-blue-900">
                  <ShieldCheck className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-bold">Vos données sont protégées</p>
                    <p className="text-[11px] text-blue-800/80 leading-relaxed">
                      Nous utilisons une technologie de paiement sécurisée et ne stockons pas vos coordonnées bancaires sensibles.
                    </p>
                  </div>
                </div>

              </div>

              {/* Right Column: Payment Details & Card Form */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">Informations de paiement</h3>
                  <p className="text-xs text-slate-500">Choisissez votre moyen de paiement sécurisé</p>
                </div>

                {/* Payment Method Radio Selection */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold text-slate-700 block">Méthode de paiement</label>
                  
                  {/* Card Option */}
                  <label className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'card' ? 'border-[#0066cc] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="text-[#0066cc] focus:ring-blue-500"
                      />
                      <span className="text-xs font-bold text-slate-800">Carte bancaire</span>
                    </div>
                    <div className="flex items-center gap-1.5 opacity-80">
                      <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-[10px]">VISA</span>
                      <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-900 font-bold text-[10px]">Mastercard</span>
                      <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">CMI</span>
                    </div>
                  </label>

                  {/* Apple Pay */}
                  <label className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'apple_pay' ? 'border-[#0066cc] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        checked={paymentMethod === 'apple_pay'}
                        onChange={() => setPaymentMethod('apple_pay')}
                        className="text-[#0066cc] focus:ring-blue-500"
                      />
                      <span className="text-xs font-bold text-slate-800">Apple Pay</span>
                    </div>
                    <span className="text-xs font-bold text-slate-600">Pay</span>
                  </label>

                  {/* PayPal */}
                  <label className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'paypal' ? 'border-[#0066cc] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        checked={paymentMethod === 'paypal'}
                        onChange={() => setPaymentMethod('paypal')}
                        className="text-[#0066cc] focus:ring-blue-500"
                      />
                      <span className="text-xs font-bold text-slate-800">PayPal</span>
                    </div>
                    <span className="text-xs font-bold text-blue-700 font-mono">PayPal</span>
                  </label>

                  {/* Bank Transfer B2B */}
                  <label className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'bank_transfer' ? 'border-[#0066cc] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        checked={paymentMethod === 'bank_transfer'}
                        onChange={() => setPaymentMethod('bank_transfer')}
                        className="text-[#0066cc] focus:ring-blue-500"
                      />
                      <span className="text-xs font-bold text-slate-800">Virement bancaire (B2B)</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Facture Proforma</span>
                  </label>
                </div>

                {/* Card Fields (if card selected) */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700">Numéro de carte</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                          placeholder="1234 5678 9012 3456"
                        />
                        <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">Date d'expiration</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                          placeholder="MM/AA"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">Code CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                          placeholder="123"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700">Nom sur la carte</label>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                        placeholder="Jean Dupont"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'bank_transfer' && (
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-700">
                    <p className="font-bold text-slate-900">Modalités pour le virement bancaire entreprise :</p>
                    <p className="text-[11px] text-slate-600">
                      Une facture proforma sera émise dès la validation. L'accès aux fonctionnalités du plan {selectedPlan.name} sera activé immédiatement sous réserve de réception des fonds sous 5 jours ouvrés.
                    </p>
                    <div className="bg-white p-2.5 rounded-lg font-mono text-[11px] border border-slate-200 space-y-0.5">
                      <p><strong>Banque :</strong> Attijariwafa Bank / BMCE</p>
                      <p><strong>RIB :</strong> 007 780 0001234567890123 45</p>
                      <p><strong>Bénéficiaire :</strong> FORMULAPRO TECHNOLOGIES SARL AU</p>
                    </div>
                  </div>
                )}

                {/* Terms Agreement Checkbox */}
                <div className="space-y-3 pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded text-[#0066cc] focus:ring-blue-500"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      J'accepte les <a href="#cgu" className="text-[#0066cc] font-semibold underline">Conditions Générales</a> et la <a href="#privacy" className="text-[#0066cc] font-semibold underline">Politique de confidentialité</a>. Renouvellement automatique résiliable en 1 clic.
                    </span>
                  </label>
                </div>

                {/* Submit Payment Button */}
                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={handleProcessPayment}
                    disabled={isProcessing || !agreeTerms}
                    className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm transition-all shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Validation sécurisée auprès de la banque...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Payer {totalTTC.toFixed(2).replace('.', ',')} {currency === 'EUR' ? '€' : 'DH'}</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Paiement 100% sécurisé</span>
                    </span>
                    <span>&bull;</span>
                    <span>3D Secure 2.0</span>
                    <span>&bull;</span>
                    <span>Chiffrement SSL 256-bit</span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* STEP 4: Confirmation & Receipt (Matching Section 4 & 5 Confirmation) */}
          {currentStep === 4 && createdInvoice && (
            <div className="text-center py-8 px-4 max-w-xl mx-auto space-y-6">
              
              <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                  Paiement Confirmé avec Succès
                </span>
                <h3 className="text-2xl font-black text-slate-900">
                  Félicitations ! Vos accès {selectedPlan.name} sont activés.
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Votre abonnement annuel a été enregistré et validé. Votre facture officielle <strong>{createdInvoice.number}</strong> est disponible.
                </p>
              </div>

              {/* Receipt card summary */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left text-xs space-y-2">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-semibold">Référence Transaction :</span>
                  <span className="font-mono font-bold text-slate-800">{createdInvoice.transactionRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Client / Entreprise :</span>
                  <span className="font-bold text-slate-800">{createdInvoice.customerCompany}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Formule activée :</span>
                  <span className="font-bold text-[#0066cc]">{createdInvoice.planName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Montant TTC payé :</span>
                  <span className="font-mono font-bold text-emerald-700 text-sm">
                    {createdInvoice.amountTTC.toFixed(2).replace('.', ',')} {createdInvoice.currency === 'EUR' ? '€' : 'DH'}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2">
                  <span className="text-slate-500 font-semibold">Prochain renouvellement :</span>
                  <span className="font-bold text-slate-800">
                    {billingInterval === 'monthly' ? '14 Octobre 2026' : '14 Septembre 2027'}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-bold text-xs shadow-md"
                >
                  Accéder à mes ressources R&D
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
