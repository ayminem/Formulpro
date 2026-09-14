import React, { useState } from 'react';
import { 
  CreditCard, 
  Download, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  HelpCircle, 
  RefreshCw, 
  FileText, 
  Building2, 
  Plus, 
  Trash2, 
  Edit3, 
  ShieldCheck, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Printer,
  ExternalLink,
  Users,
  Layers,
  History
} from 'lucide-react';
import { 
  SubscriptionPlanId, 
  BillingInterval, 
  BillingInvoice, 
  PaymentMethodItem, 
  BillingInformation,
  SubscriptionAuditLog
} from '../../types/subscription';
import { 
  SUBSCRIPTION_PLANS, 
  INITIAL_BILLING_INVOICES, 
  DEFAULT_USER_BILLING_INFO,
  INITIAL_AUDIT_LOGS 
} from '../../data/subscriptionData';
import { UserProfile } from '../../types';
import { InvoicePrintModal } from './InvoicePrintModal';

interface CustomerPortalViewProps {
  user: UserProfile;
  onOpenUpgradeModal: () => void;
  onOpenCancelModal: () => void;
  onNavigateTab: (tab: any) => void;
  currency?: 'EUR' | 'MAD';
}

export const CustomerPortalView: React.FC<CustomerPortalViewProps> = ({
  user,
  onOpenUpgradeModal,
  onOpenCancelModal,
  onNavigateTab,
  currency = 'EUR'
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'invoices' | 'payment_methods' | 'history' | 'quotas'>('invoices');
  const [autoRenew, setAutoRenew] = useState<boolean>(true);
  const [invoices, setInvoices] = useState<BillingInvoice[]>(INITIAL_BILLING_INVOICES);
  const [selectedInvoiceToPrint, setSelectedInvoiceToPrint] = useState<BillingInvoice | null>(null);
  
  // Billing Information State
  const [billingInfo, setBillingInfo] = useState<BillingInformation>(DEFAULT_USER_BILLING_INFO);
  const [isEditingBillingInfo, setIsEditingBillingInfo] = useState(false);
  const [savedBillingSuccess, setSavedBillingSuccess] = useState(false);

  // Saved Payment Methods
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodItem[]>([
    {
      id: 'pm-1',
      type: 'card',
      brand: 'visa',
      last4: '4242',
      expiry: '12/28',
      holderName: user.name || 'Jean Dupont',
      isDefault: true
    }
  ]);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentPlan = SUBSCRIPTION_PLANS.find(p => p.id === user.plan) || SUBSCRIPTION_PLANS[2];
  const isYearly = user.planPeriod === 'yearly';

  const priceFormatted = isYearly
    ? (currency === 'EUR' ? `${currentPlan.priceYearlyEUR.toFixed(2).replace('.', ',')} €` : `${currentPlan.priceYearlyMAD.toFixed(2).replace('.', ',')} DH`)
    : (currency === 'EUR' ? `${currentPlan.priceMonthlyEUR.toFixed(2).replace('.', ',')} €` : `${currentPlan.priceMonthlyMAD.toFixed(2).replace('.', ',')} DH`);

  const toggleAutoRenew = () => {
    setAutoRenew(prev => !prev);
  };

  const handleSaveBilling = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditingBillingInfo(false);
    setSavedBillingSuccess(true);
    setTimeout(() => setSavedBillingSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Mon abonnement & Espace Facturation
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Gérez votre formule, vos coordonnées de facturation, vos téléchargements et téléchargez vos factures officielles.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenUpgradeModal}
            className="px-4 py-2.5 rounded-2xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-bold text-xs shadow-md shadow-blue-500/15 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Changer d'abonnement</span>
          </button>
        </div>
      </div>

      {/* 2. Main Active Subscription Card (Matching Screen 3) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        
        {/* Top bar with plan & status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">{currentPlan.name}</h3>
              <span className="px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Actif</span>
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Abonnement {isYearly ? 'annuel avec facturation en une fois' : 'mensuel sans engagement'}
            </p>
          </div>

          <div className="sm:text-right">
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-mono">
              {priceFormatted}
              <span className="text-xs text-slate-500 font-sans font-semibold"> / {isYearly ? 'an' : 'mois'}</span>
            </div>
            <p className="text-[11px] text-slate-400">TVA 20% incluse &bull; Certifié conforme</p>
          </div>
        </div>

        {/* Subscription Key Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-[#0066cc]" />
              <span>Date de début</span>
            </div>
            <p className="text-sm font-bold text-slate-800">12 mars 2025</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Prochain renouvellement</span>
            </div>
            <p className="text-sm font-bold text-slate-800">{user.renewalDate || '12 mars 2026'}</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
              <span>Renouvellement auto</span>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold ${autoRenew ? 'text-emerald-700' : 'text-slate-500'}`}>
                {autoRenew ? 'Activé' : 'Désactivé'}
              </span>
              <button
                type="button"
                onClick={toggleAutoRenew}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                  autoRenew ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    autoRenew ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <CreditCard className="w-3.5 h-3.5 text-purple-600" />
              <span>Moyen de paiement</span>
            </div>
            <p className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <span className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200">VISA</span>
              <span>**** 4242</span>
            </p>
          </div>

        </div>

        {/* Bottom actions row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenUpgradeModal}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Changer d'abonnement</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenCancelModal}
              className="px-3.5 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-xs transition-colors cursor-pointer"
            >
              Résilier l'abonnement
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Protection des données & Facturation sécurisée</span>
          </div>
        </div>

      </div>

      {/* 3. Sub-Tabs Navigation (Factures / Moyens de paiement / Historique / Quotas) */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-px">
        <button
          type="button"
          onClick={() => setActiveSubTab('invoices')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeSubTab === 'invoices'
              ? 'border-[#0066cc] text-[#0066cc]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Factures & Reçus</span>
          <span className="px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px]">
            {invoices.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('payment_methods')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeSubTab === 'payment_methods'
              ? 'border-[#0066cc] text-[#0066cc]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Moyens de paiement & Facturation</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('history')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeSubTab === 'history'
              ? 'border-[#0066cc] text-[#0066cc]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Historique des paiements</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('quotas')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeSubTab === 'quotas'
              ? 'border-[#0066cc] text-[#0066cc]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Quotas & Licences R&D</span>
        </button>
      </div>

      {/* 4. Sub-Tab Content 1: Factures (Invoices) Table (Matching Screen 3) */}
      {activeSubTab === 'invoices' && (
        <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs space-y-4">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Historique de vos factures officielles</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Téléchargez vos factures avec TVA légale et référence de paiement bancaire.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-6">N° Facture</th>
                  <th className="py-3.5 px-4">Date d'émission</th>
                  <th className="py-3.5 px-4">Désignation</th>
                  <th className="py-3.5 px-4">Montant TTC</th>
                  <th className="py-3.5 px-4 text-center">Statut</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-slate-900">
                      {inv.number}
                    </td>
                    <td className="py-4 px-4 text-slate-600">
                      {inv.invoiceDate}
                    </td>
                    <td className="py-4 px-4 font-medium text-slate-800">
                      {inv.planName}
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-slate-900">
                      {inv.amountTTC.toFixed(2).replace('.', ',')} {inv.currency === 'EUR' ? '€' : 'DH'}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[10px] uppercase">
                        Payée
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedInvoiceToPrint(inv)}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5 text-[#0066cc]" />
                          <span>Voir / Imprimer</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. Sub-Tab Content 2: Moyens de paiement & Facturation (Matching Screen 5) */}
      {activeSubTab === 'payment_methods' && (
        <div className="space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Billing Details Card */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Informations de facturation</h3>
                    <p className="text-[11px] text-slate-500">Coordonnées figurant sur les reçus fiscaux</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsEditingBillingInfo(prev => !prev)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#0066cc]" />
                  <span>{isEditingBillingInfo ? 'Annuler' : 'Modifier'}</span>
                </button>
              </div>

              {savedBillingSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Vos coordonnées de facturation ont été mises à jour avec succès !</span>
                </div>
              )}

              {isEditingBillingInfo ? (
                <form onSubmit={handleSaveBilling} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Raison Sociale</label>
                    <input
                      type="text"
                      value={billingInfo.companyName}
                      onChange={(e) => setBillingInfo({ ...billingInfo, companyName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Identifiant Fiscal / ICE</label>
                      <input
                        type="text"
                        value={billingInfo.ice || ''}
                        onChange={(e) => setBillingInfo({ ...billingInfo, ice: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">N° TVA Intracommunautaire</label>
                      <input
                        type="text"
                        value={billingInfo.vatNumber || ''}
                        onChange={(e) => setBillingInfo({ ...billingInfo, vatNumber: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Adresse du siège</label>
                    <input
                      type="text"
                      value={billingInfo.address}
                      onChange={(e) => setBillingInfo({ ...billingInfo, address: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Ville</label>
                      <input
                        type="text"
                        value={billingInfo.city}
                        onChange={(e) => setBillingInfo({ ...billingInfo, city: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Code Postal & Pays</label>
                      <input
                        type="text"
                        value={`${billingInfo.postalCode}, ${billingInfo.country}`}
                        onChange={(e) => setBillingInfo({ ...billingInfo, country: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#0066cc] text-white font-bold hover:bg-[#0055aa] transition-colors"
                  >
                    Enregistrer les modifications
                  </button>
                </form>
              ) : (
                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-400">Entreprise :</span>
                    <span className="font-bold text-slate-800">{billingInfo.companyName}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-400">ICE :</span>
                    <span className="font-mono font-bold text-slate-800">{billingInfo.ice || 'Non renseigné'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-400">TVA / IF :</span>
                    <span className="font-mono font-bold text-slate-800">{billingInfo.vatNumber || billingInfo.ifNumber}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-400">Adresse :</span>
                    <span className="font-medium text-slate-800">{billingInfo.address}, {billingInfo.postalCode} {billingInfo.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Email Facturation :</span>
                    <span className="font-mono text-slate-800">{billingInfo.billingEmail}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Saved Payment Methods Card */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Moyens de paiement enregistrés</h3>
                    <p className="text-[11px] text-slate-500">Cartes bancaires pour le renouvellement automatique</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-8 rounded-lg bg-blue-900 text-white font-black text-xs flex items-center justify-center font-mono">
                        VISA
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900 font-mono">•••• •••• •••• {pm.last4}</span>
                          {pm.isDefault && (
                            <span className="px-2 py-0.5 rounded-md bg-blue-100 text-[#0066cc] font-extrabold text-[9px] uppercase">
                              Par défaut
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500">Expire le {pm.expiry} &bull; {pm.holderName}</p>
                      </div>
                    </div>

                    <span className="text-[11px] font-bold text-emerald-600">Active</span>
                  </div>
                ))}
              </div>

              <div className="p-3.5 bg-blue-50/60 border border-blue-100 rounded-2xl flex items-start gap-2.5 text-xs text-blue-900">
                <ShieldCheck className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  Toutes les transactions sont chiffrées de bout en bout selon la norme PCI-DSS de niveau 1.
                </p>
              </div>
            </div>

          </div>

          {/* FAQ Section (Matching Screen 5 Bottom) */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <HelpCircle className="w-5 h-5 text-[#0066cc]" />
              <h3 className="text-base font-bold text-slate-900">Questions fréquentes sur la facturation</h3>
            </div>

            <div className="space-y-3 text-xs">
              
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
                  className="w-full p-4 text-left font-bold text-slate-900 bg-slate-50/70 hover:bg-slate-100/80 flex items-center justify-between"
                >
                  <span>Comment obtenir une facture avec mon numéro de TVA / ICE ?</span>
                  {openFaq === 0 ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>
                {openFaq === 0 && (
                  <div className="p-4 bg-white text-slate-600 border-t border-slate-200 leading-relaxed">
                    Toutes les factures émises sur FORMULAPRO® comportent automatiquement les mentions fiscales légales (ICE, IF, RC, Patente et TVA à 20%). Vous pouvez renseigner votre ICE dans l'onglet "Informations de facturation" ci-dessus pour qu'il soit répercuté instantanément sur toutes vos factures antérieures et futures.
                  </div>
                )}
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                  className="w-full p-4 text-left font-bold text-slate-900 bg-slate-50/70 hover:bg-slate-100/80 flex items-center justify-between"
                >
                  <span>Puis-je changer de moyen de paiement à tout moment ?</span>
                  {openFaq === 1 ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>
                {openFaq === 1 && (
                  <div className="p-4 bg-white text-slate-600 border-t border-slate-200 leading-relaxed">
                    Oui. Vous pouvez ajouter une nouvelle carte bancaire Visa, Mastercard ou CMI en quelques secondes. La nouvelle carte deviendra automatiquement votre moyen de paiement principal pour les futurs renouvellements.
                  </div>
                )}
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                  className="w-full p-4 text-left font-bold text-slate-900 bg-slate-50/70 hover:bg-slate-100/80 flex items-center justify-between"
                >
                  <span>Comment fonctionne le renouvellement automatique ?</span>
                  {openFaq === 2 ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>
                {openFaq === 2 && (
                  <div className="p-4 bg-white text-slate-600 border-t border-slate-200 leading-relaxed">
                    Le renouvellement se fait à la date d'échéance de votre période (annuelle ou mensuelle). Un email récapitulatif vous est envoyé 7 jours avant le prélèvement. Vous pouvez désactiver le renouvellement automatique à tout moment sans frais.
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      )}

      {/* 6. Sub-Tab Content 3: Historique des paiements (Audit Logs) */}
      {activeSubTab === 'history' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900">Journal d'audit & transactions bancaires</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Historique complet des tentatives de prélèvement, activations et modifications de contrat.
            </p>
          </div>

          <div className="space-y-3">
            {INITIAL_AUDIT_LOGS.map((log) => (
              <div key={log.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/70 flex items-start gap-3.5 text-xs">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-900">{log.description}</p>
                    <span className="text-[11px] font-mono text-slate-400">{log.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Déclenché par : <strong className="font-mono text-slate-700">{log.performedBy}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. Sub-Tab Content 4: Quotas & Licences R&D */}
      {activeSubTab === 'quotas' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900">Utilisation de vos quotas & licences R&D</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Suivez l'utilisation de vos ressources et vos limites mensuelles selon votre formule {currentPlan.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Téléchargements Fiches</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-900">
                  {currentPlan.accessMatrix.downloadMonthlyLimit === -1 ? 'Illimités' : '3 / 5'}
                </span>
                <span className="text-xs text-slate-500 font-semibold">ce mois-ci</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-emerald-500 w-full" />
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Postes / Utilisateurs</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-900">1 / {currentPlan.accessMatrix.teamSeats}</span>
                <span className="text-xs text-slate-500 font-semibold">licences actives</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-[#0066cc] w-1/5" />
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Accès Simulateurs</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-emerald-700">Complet (100%)</span>
              </div>
              <p className="text-[11px] text-slate-500">Barème thermique F0, bilans massiques & prix de revient</p>
            </div>
          </div>
        </div>
      )}

      {/* Printable Invoice Modal Component */}
      {selectedInvoiceToPrint && (
        <InvoicePrintModal
          invoice={selectedInvoiceToPrint}
          onClose={() => setSelectedInvoiceToPrint(null)}
        />
      )}

    </div>
  );
};
