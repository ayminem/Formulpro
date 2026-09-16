import React, { useState } from 'react';
import { 
  Sparkles, 
  CreditCard, 
  FileText, 
  ShieldCheck, 
  Users, 
  Settings, 
  ArrowRight,
  HelpCircle,
  Compass
} from 'lucide-react';
import { UserProfile } from '../types';
import { 
  SubscriptionPlanId, 
  BillingInterval, 
  BillingInvoice 
} from '../types/subscription';
import { PricingPlansView } from './subscription/PricingPlansView';
import { CustomerPortalView } from './subscription/CustomerPortalView';
import { AdminSubscriptionsView } from './subscription/AdminSubscriptionsView';
import { CheckoutFlowModal } from './subscription/CheckoutFlowModal';
import { UpgradeDowngradeModal } from './subscription/UpgradeDowngradeModal';
import { CancelSubscriptionModal } from './subscription/CancelSubscriptionModal';

interface SubscriptionViewProps {
  user: UserProfile;
  onUpdatePlan: (plan: SubscriptionPlanId, interval: BillingInterval) => void;
  onNavigateTab?: (tab: any) => void;
}

export const SubscriptionView: React.FC<SubscriptionViewProps> = ({
  user,
  onUpdatePlan,
  onNavigateTab
}) => {
  // Navigation mode within subscription module
  const [activeViewMode, setActiveViewMode] = useState<'pricing' | 'portal' | 'admin'>('pricing');
  const [billingInterval, setBillingInterval] = useState<BillingInterval>(
    (user.planPeriod as BillingInterval) || 'yearly'
  );
  const [currency, setCurrency] = useState<'EUR' | 'MAD'>('EUR');

  // Modal states
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);
  const [checkoutTargetPlan, setCheckoutTargetPlan] = useState<SubscriptionPlanId>('pro');
  
  const [showUpgradeModal, setShowUpgradeModal] = useState<boolean>(false);
  const [showCancelModal, setShowCancelModal] = useState<boolean>(false);

  // Trigger Plan selection from Pricing Cards
  const handleSelectPlan = (planId: SubscriptionPlanId) => {
    if (planId === user.plan) {
      setActiveViewMode('portal');
      return;
    }

    if (user.plan === 'free') {
      setCheckoutTargetPlan(planId);
      setShowCheckoutModal(true);
    } else {
      setShowUpgradeModal(true);
    }
  };

  const handleCheckoutSuccess = (newPlan: SubscriptionPlanId, interval: BillingInterval, invoice: BillingInvoice) => {
    onUpdatePlan(newPlan, interval);
    setActiveViewMode('portal');
  };

  const handleConfirmPlanChange = (newPlanId: SubscriptionPlanId, newInterval: BillingInterval, immediate: boolean) => {
    onUpdatePlan(newPlanId, newInterval);
    setShowUpgradeModal(false);
    setActiveViewMode('portal');
  };

  const handleConfirmCancel = (reason: string, immediate: boolean) => {
    if (immediate) {
      onUpdatePlan('free', 'monthly');
    }
    setShowCancelModal(false);
    setActiveViewMode('portal');
  };

  return (
    <div className="space-y-6 max-w-[1450px] mx-auto">
      
      {/* Top Main Mode Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-2 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          
          <button
            type="button"
            onClick={() => setActiveViewMode('pricing')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeViewMode === 'pricing'
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Nos Offres & Formules</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveViewMode('portal')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeViewMode === 'portal'
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Mon Espace Abonnement</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
              {user.plan}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveViewMode('admin')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeViewMode === 'admin'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Administration & Facturation (B2B)</span>
          </button>

        </div>

        {/* Currency Switcher badge */}
        <div className="flex items-center gap-1.5 bg-slate-100 px-2 py-1 rounded-xl text-xs">
          <span className="text-[11px] font-bold text-slate-500">Devise :</span>
          <button
            type="button"
            onClick={() => setCurrency('EUR')}
            className={`px-2 py-0.5 rounded-lg font-bold text-[11px] transition-all ${
              currency === 'EUR' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-400'
            }`}
          >
            EUR (€)
          </button>
          <button
            type="button"
            onClick={() => setCurrency('MAD')}
            className={`px-2 py-0.5 rounded-lg font-bold text-[11px] transition-all ${
              currency === 'MAD' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-400'
            }`}
          >
            MAD (DH)
          </button>
        </div>
      </div>

      {/* Main View Mode Component */}
      {activeViewMode === 'pricing' && (
        <PricingPlansView
          currentPlanId={(user.plan as SubscriptionPlanId) || 'free'}
          billingInterval={billingInterval}
          onBillingIntervalChange={setBillingInterval}
          onSelectPlan={handleSelectPlan}
          currency={currency}
          onCurrencyChange={setCurrency}
          onOpenDiscovery={() => {
            if (onNavigateTab) onNavigateTab('sectors');
          }}
        />
      )}

      {activeViewMode === 'portal' && (
        <CustomerPortalView
          user={user}
          onOpenUpgradeModal={() => setShowUpgradeModal(true)}
          onOpenCancelModal={() => setShowCancelModal(true)}
          onNavigateTab={onNavigateTab || (() => {})}
          currency={currency}
        />
      )}

      {activeViewMode === 'admin' && (
        <AdminSubscriptionsView />
      )}

      {/* Checkout Wizard Modal (Screen 2) */}
      {showCheckoutModal && (
        <CheckoutFlowModal
          initialPlanId={checkoutTargetPlan}
          initialInterval={billingInterval}
          user={user}
          onClose={() => setShowCheckoutModal(false)}
          onSuccess={handleCheckoutSuccess}
          currency={currency}
        />
      )}

      {/* Upgrade / Downgrade Modal (Screen 4) */}
      {showUpgradeModal && (
        <UpgradeDowngradeModal
          currentPlanId={(user.plan as SubscriptionPlanId) || 'pro'}
          currentInterval={billingInterval}
          user={user}
          onClose={() => setShowUpgradeModal(false)}
          onConfirmPlanChange={handleConfirmPlanChange}
          currency={currency}
        />
      )}

      {/* Cancel Subscription Modal */}
      {showCancelModal && (
        <CancelSubscriptionModal
          user={user}
          onClose={() => setShowCancelModal(false)}
          onConfirmCancel={handleConfirmCancel}
        />
      )}

    </div>
  );
};
