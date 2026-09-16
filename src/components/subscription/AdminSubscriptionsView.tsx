import React, { useState } from 'react';
import { 
  Users, 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  Search, 
  Filter, 
  Sparkles, 
  Tag, 
  FileText, 
  BarChart3, 
  Settings, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  RefreshCw, 
  Plus, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  Check, 
  X, 
  Download, 
  Printer, 
  Zap,
  Activity,
  Layers,
  Send,
  Building
} from 'lucide-react';
import { 
  SubscriberRecord, 
  SubscriptionPlanId, 
  SubscriptionStatus, 
  PromoCode, 
  BillingInvoice, 
  SubscriptionAuditLog 
} from '../../types/subscription';
import { 
  INITIAL_SUBSCRIBERS, 
  SUBSCRIPTION_PLANS, 
  INITIAL_PROMO_CODES, 
  INITIAL_BILLING_INVOICES,
  COMPANY_LEGAL_ENTITY 
} from '../../data/subscriptionData';
import { InvoicePrintModal } from './InvoicePrintModal';

export const AdminSubscriptionsView: React.FC = () => {
  const [adminTab, setAdminTab] = useState<'overview' | 'subscribers' | 'invoices' | 'promotions' | 'webhooks'>('subscribers');
  
  // Subscribers State
  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>(INITIAL_SUBSCRIBERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [planFilter, setPlanFilter] = useState<string>('all');

  // Selected Subscriber for Detail / Action
  const [selectedSub, setSelectedSub] = useState<SubscriberRecord | null>(null);
  const [editStatusValue, setEditStatusValue] = useState<SubscriptionStatus>('active');

  // Promo Codes State
  const [promos, setPromos] = useState<PromoCode[]>(INITIAL_PROMO_CODES);
  const [showNewPromoModal, setShowNewPromoModal] = useState(false);
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoDesc, setNewPromoDesc] = useState('');
  const [newPromoPercent, setNewPromoPercent] = useState<number>(20);

  // Invoices & Invoice Modal
  const [invoicesList, setInvoicesList] = useState<BillingInvoice[]>(INITIAL_BILLING_INVOICES);
  const [selectedInvoiceToPrint, setSelectedInvoiceToPrint] = useState<BillingInvoice | null>(null);

  // Webhook Simulator State
  const [simulatedLog, setSimulatedLog] = useState<string | null>(null);

  // Filtered Subscribers
  const filteredSubscribers = subscribers.filter(sub => {
    const matchesSearch = 
      sub.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
    const matchesPlan = planFilter === 'all' || sub.planId === planFilter;

    return matchesSearch && matchesStatus && matchesPlan;
  });

  // Action handlers
  const handleUpdateSubscriberStatus = (subId: string, newStatus: SubscriptionStatus) => {
    setSubscribers(prev => prev.map(s => s.id === subId ? { ...s, status: newStatus } : s));
    if (selectedSub && selectedSub.id === subId) {
      setSelectedSub(prev => prev ? { ...prev, status: newStatus } : null);
    }
    setSimulatedLog(`Statut de l'abonné ${subId} mis à jour : ${newStatus.toUpperCase()}`);
  };

  const handleTriggerRefund = (sub: SubscriberRecord) => {
    if (confirm(`Confirmer le remboursement de ${sub.amountEUR} € pour ${sub.companyName} ?`)) {
      handleUpdateSubscriberStatus(sub.id, 'canceled');
      setSimulatedLog(`Remboursement de ${sub.amountEUR} € validé via Stripe pour ${sub.email}`);
    }
  };

  const handleGrantGracePeriod = (sub: SubscriberRecord) => {
    handleUpdateSubscriberStatus(sub.id, 'grace_period');
    setSimulatedLog(`Période de grâce de 7 jours accordée à ${sub.companyName}. Notification de relance envoyée.`);
  };

  const handleCreatePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromoCode.trim()) return;

    const newCoupon: PromoCode = {
      id: `promo-${Date.now()}`,
      code: newPromoCode.trim().toUpperCase(),
      description: newPromoDesc || `Réduction de ${newPromoPercent}%`,
      discountPercent: newPromoPercent,
      duration: 'once',
      applicablePlans: ['essential', 'pro'],
      validUntil: '2026-12-31',
      maxRedemptions: 200,
      timesRedeemed: 0,
      isActive: true
    };

    setPromos(prev => [newCoupon, ...prev]);
    setShowNewPromoModal(false);
    setNewPromoCode('');
    setNewPromoDesc('');
    setSimulatedLog(`Nouveau code promo ${newCoupon.code} activé avec succès (-${newPromoPercent}%)`);
  };

  const handleSimulateWebhook = (eventType: string) => {
    const timestamp = new Date().toLocaleTimeString('fr-FR');
    if (eventType === 'invoice.payment_succeeded') {
      setSimulatedLog(`[${timestamp}] Stripe Webhook: invoice.payment_succeeded (849,60 € TTC - Droits Pro confirmés)`);
    } else if (eventType === 'invoice.payment_failed') {
      setSimulatedLog(`[${timestamp}] Stripe Webhook: invoice.payment_failed (Tentative 1/3 échouée - Période de grâce 7j déclenchée)`);
    } else if (eventType === 'customer.subscription.deleted') {
      setSimulatedLog(`[${timestamp}] Stripe Webhook: customer.subscription.deleted (Abonnement clôturé et droits révoqués)`);
    } else if (eventType === 'charge.refunded') {
      setSimulatedLog(`[${timestamp}] Stripe Webhook: charge.refunded (Avoir comptable émis automatiquement)`);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-slate-200 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Portail Administrateur & Direction Commerciale</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Gestion des Abonnements & Facturation
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Supervisez les abonnés, suivez le chiffre d'affaires, gérez les litiges et configurez les promotions.
          </p>
        </div>

        {/* Global Action */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowNewPromoModal(true)}
            className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-emerald-600/15 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nouveau code promo</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid (Matching Screen 6) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Subscribed */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total abonnés</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900">248</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                +12%
              </span>
            </div>
            <p className="text-xs text-slate-500">Clients professionnels actifs</p>
          </div>
        </div>

        {/* Card 2: Monthly Subscriptions */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Abonnements mensuels</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <RefreshCw className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900">142</span>
              <span className="text-xs text-slate-400 font-semibold">57% du total</span>
            </div>
            <p className="text-xs text-slate-500">Revenus récurrents mensuels (MRR)</p>
          </div>
        </div>

        {/* Card 3: Yearly Subscriptions */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Abonnements annuels</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900">106</span>
              <span className="text-xs text-slate-400 font-semibold">43% du total</span>
            </div>
            <p className="text-xs text-slate-500">Trésorerie encaissée à l'avance</p>
          </div>
        </div>

        {/* Card 4: Revenue 30 Days */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Chiffre d'affaires 30j</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">24 850 €</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">≈ 275 000 MAD &bull; Factures acquittées</p>
          </div>
        </div>

      </div>

      {/* Admin Sub-Tabs Navigation (Matching Screen 6 Left Bar as Top Pills) */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-px">
        <button
          type="button"
          onClick={() => setAdminTab('subscribers')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            adminTab === 'subscribers'
              ? 'border-[#0066cc] text-[#0066cc]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Tous les abonnés ({subscribers.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('invoices')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            adminTab === 'invoices'
              ? 'border-[#0066cc] text-[#0066cc]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Grand livre des Factures ({invoicesList.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('promotions')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            adminTab === 'promotions'
              ? 'border-[#0066cc] text-[#0066cc]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Codes promo & Réductions ({promos.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('webhooks')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            adminTab === 'webhooks'
              ? 'border-[#0066cc] text-[#0066cc]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-500" />
          <span>Simulateur Webhook Stripe / Paiement</span>
        </button>
      </div>

      {/* Simulated Event Banner if triggered */}
      {simulatedLog && (
        <div className="p-3.5 bg-slate-900 text-emerald-400 font-mono text-xs rounded-2xl flex items-center justify-between border border-slate-800 shadow-md">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>{simulatedLog}</span>
          </div>
          <button
            type="button"
            onClick={() => setSimulatedLog(null)}
            className="text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* TAB 1: ALL SUBSCRIBERS TABLE (Matching Screen 6) */}
      {adminTab === 'subscribers' && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden space-y-4">
          
          {/* Search & Filter Toolbar */}
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Search input */}
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par client, entreprise, email..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>

            {/* Filter Dropdowns */}
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-white"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actif</option>
                <option value="grace_period">En période de grâce (7j)</option>
                <option value="canceled">Résilié</option>
                <option value="pending">En attente</option>
              </select>

              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-white"
              >
                <option value="all">Toutes les formules</option>
                <option value="free">Gratuit</option>
                <option value="essential">Essential</option>
                <option value="pro">Professional</option>
                <option value="enterprise">Enterprise</option>
              </select>

            </div>

          </div>

          {/* Subscribers Table (Matching Screen 6 layout) */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-6">Client / Entreprise</th>
                  <th className="py-3.5 px-4">Formule</th>
                  <th className="py-3.5 px-4">Statut</th>
                  <th className="py-3.5 px-4">Date de début</th>
                  <th className="py-3.5 px-4">Renouvellement</th>
                  <th className="py-3.5 px-4">Montant TTC</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredSubscribers.map((sub) => {
                  const planObj = SUBSCRIPTION_PLANS.find(p => p.id === sub.planId);
                  
                  return (
                    <tr key={sub.id} className="hover:bg-slate-50/70 transition-colors">
                      
                      {/* Customer Info */}
                      <td className="py-4 px-6">
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-900 text-sm">{sub.companyName}</p>
                          <p className="text-slate-600 font-medium">{sub.customerName}</p>
                          <p className="text-[11px] text-slate-400 font-mono">{sub.email}</p>
                        </div>
                      </td>

                      {/* Plan & Interval */}
                      <td className="py-4 px-4">
                        <div className="space-y-0.5">
                          <span className={`inline-block px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                            sub.planId === 'pro' 
                              ? 'bg-blue-100 text-[#0066cc]' 
                              : sub.planId === 'enterprise'
                              ? 'bg-slate-900 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}>
                            {planObj?.name}
                          </span>
                          <p className="text-[11px] text-slate-400 capitalize font-medium">{sub.interval === 'monthly' ? 'Mensuel' : 'Annuel'}</p>
                        </div>
                      </td>

                      {/* Status Pill */}
                      <td className="py-4 px-4">
                        {sub.status === 'active' && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase">
                            Actif
                          </span>
                        )}
                        {sub.status === 'grace_period' && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold text-[10px] uppercase flex items-center gap-1 w-max">
                            <Clock className="w-3 h-3" />
                            <span>Grâce (7j)</span>
                          </span>
                        )}
                        {sub.status === 'canceled' && (
                          <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-[10px] uppercase">
                            Résilié
                          </span>
                        )}
                        {sub.status === 'pending' && (
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-extrabold text-[10px] uppercase">
                            En attente
                          </span>
                        )}
                      </td>

                      {/* Start Date */}
                      <td className="py-4 px-4 text-slate-600">
                        {sub.startDate}
                      </td>

                      {/* Next Renewal Date */}
                      <td className="py-4 px-4 text-slate-600 font-medium">
                        {sub.nextRenewalDate}
                      </td>

                      {/* Amount */}
                      <td className="py-4 px-4 font-mono font-bold text-slate-900">
                        {sub.amountEUR.toFixed(2).replace('.', ',')} €
                      </td>

                      {/* Action buttons */}
                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedSub(sub)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer"
                        >
                          Gérer
                        </button>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* TAB 2: INVOICES LEDGER */}
      {adminTab === 'invoices' && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden space-y-4">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Grand livre des encaissements & Factures légales</h3>
            <button
              type="button"
              onClick={() => alert('Export du grand livre comptable (CSV/Excel) généré.')}
              className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-[#0066cc]" />
              <span>Exporter pour l'expert-comptable</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-6">N° Facture</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Client</th>
                  <th className="py-3.5 px-4">Montant HT</th>
                  <th className="py-3.5 px-4">TVA (20%)</th>
                  <th className="py-3.5 px-4">Montant TTC</th>
                  <th className="py-3.5 px-4 text-center">Statut</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {invoicesList.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/60">
                    <td className="py-4 px-6 font-mono font-bold text-slate-900">{inv.number}</td>
                    <td className="py-4 px-4">{inv.invoiceDate}</td>
                    <td className="py-4 px-4 font-bold text-slate-800">{inv.customerCompany}</td>
                    <td className="py-4 px-4 font-mono">{inv.amountHT.toFixed(2).replace('.', ',')} €</td>
                    <td className="py-4 px-4 font-mono">{inv.taxAmount.toFixed(2).replace('.', ',')} €</td>
                    <td className="py-4 px-4 font-mono font-bold text-slate-900">{inv.amountTTC.toFixed(2).replace('.', ',')} €</td>
                    <td className="py-4 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] uppercase">
                        Payée
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedInvoiceToPrint(inv)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                        title="Voir Facture"
                      >
                        <Printer className="w-4 h-4 text-[#0066cc]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PROMOTIONS & COUPONS */}
      {adminTab === 'promotions' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Codes promotionnels & Campagnes marketing</h3>
              <p className="text-xs text-slate-500">Créez et contrôlez vos remises sur les souscriptions mensuelles et annuelles.</p>
            </div>

            <button
              type="button"
              onClick={() => setShowNewPromoModal(true)}
              className="px-4 py-2 rounded-xl bg-[#0066cc] text-white font-bold text-xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Créer un coupon</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {promos.map((promo) => (
              <div key={promo.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-slate-900 text-base px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs">
                    {promo.code}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase">
                    -{promo.discountPercent}%
                  </span>
                </div>

                <p className="text-xs text-slate-600">{promo.description}</p>

                <div className="text-[11px] text-slate-400 space-y-1 pt-2 border-t border-slate-200">
                  <p>Utilisations : <strong className="text-slate-700">{promo.timesRedeemed} / {promo.maxRedemptions}</strong></p>
                  <p>Valide jusqu'au : <strong>{promo.validUntil}</strong></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: WEBHOOKS & PAYMENT SIMULATOR */}
      {adminTab === 'webhooks' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <span>Simulateur d'événements Stripe & Cycle de vie de paiement</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Testez et vérifiez le comportement instantané de FORMULAPRO® lors de la réception d'événements asynchrones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <button
              type="button"
              onClick={() => handleSimulateWebhook('invoice.payment_succeeded')}
              className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100/60 text-left space-y-2 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Paiement réussi</span>
              </div>
              <p className="text-[11px] text-emerald-900/80">
                Déclenche la confirmation de commande, l'émission de la facture et l'activation des droits Pro.
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleSimulateWebhook('invoice.payment_failed')}
              className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 hover:bg-amber-100/60 text-left space-y-2 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Échec de paiement (Grâce 7j)</span>
              </div>
              <p className="text-[11px] text-amber-900/80">
                Enclenche la période de grâce de 7 jours avec notification de mise à jour bancaire.
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleSimulateWebhook('customer.subscription.deleted')}
              className="p-4 rounded-2xl border border-rose-200 bg-rose-50/50 hover:bg-rose-100/60 text-left space-y-2 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 text-rose-800 font-bold text-xs">
                <X className="w-4 h-4 text-rose-600" />
                <span>Résiliation effective</span>
              </div>
              <p className="text-[11px] text-rose-900/80">
                Clôture l'abonnement et rétrograde le compte au plan Gratuit.
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleSimulateWebhook('charge.refunded')}
              className="p-4 rounded-2xl border border-blue-200 bg-blue-50/50 hover:bg-blue-100/60 text-left space-y-2 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 text-blue-800 font-bold text-xs">
                <RefreshCw className="w-4 h-4 text-[#0066cc]" />
                <span>Remboursement bancaire</span>
              </div>
              <p className="text-[11px] text-blue-900/80">
                Émet un avoir fiscal et ajuste le statut de la souscription.
              </p>
            </button>

          </div>
        </div>
      )}

      {/* Subscriber Manage Modal */}
      {selectedSub && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{selectedSub.companyName}</h3>
                <p className="text-xs text-slate-500 font-mono">{selectedSub.email}</p>
              </div>
              <button onClick={() => setSelectedSub(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Plan en cours :</span>
                  <span className="font-bold text-slate-900 uppercase">{selectedSub.planId} ({selectedSub.interval})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Montant :</span>
                  <span className="font-mono font-bold text-slate-900">{selectedSub.amountEUR} € / an</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Statut actuel :</span>
                  <span className="font-bold text-emerald-700 capitalize">{selectedSub.status}</span>
                </div>
              </div>

              {/* Status change selector */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700">Modifier le statut de l'abonné :</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleUpdateSubscriberStatus(selectedSub.id, 'active')}
                    className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 font-bold hover:bg-emerald-100"
                  >
                    Marquer Actif
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGrantGracePeriod(selectedSub)}
                    className="p-2.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-800 font-bold hover:bg-amber-100"
                  >
                    Accorder Grâce (7j)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTriggerRefund(selectedSub)}
                    className="p-2.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 font-bold hover:bg-blue-100"
                  >
                    Rembourser
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUpdateSubscriberStatus(selectedSub.id, 'canceled')}
                    className="p-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 font-bold hover:bg-rose-100"
                  >
                    Résilier
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedSub(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Fermer
              </button>
            </div>

          </div>
        </div>
      )}

      {/* New Promo Code Modal */}
      {showNewPromoModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-900">Créer un nouveau code promotionnel</h3>
              <button onClick={() => setShowNewPromoModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePromo} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Code (Ex: PARTENAIRE2026)</label>
                <input
                  type="text"
                  value={newPromoCode}
                  onChange={(e) => setNewPromoCode(e.target.value)}
                  placeholder="EX: PRO20"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono uppercase font-bold focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Pourcentage de réduction (%)</label>
                <input
                  type="number"
                  min="5"
                  max="100"
                  value={newPromoPercent}
                  onChange={(e) => setNewPromoPercent(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Description marketing</label>
                <input
                  type="text"
                  value={newPromoDesc}
                  onChange={(e) => setNewPromoDesc(e.target.value)}
                  placeholder="Offre spéciale salon agroalimentaire"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#0066cc] text-white font-bold hover:bg-[#0055aa] transition-colors"
              >
                Activer le code promo
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Invoice View / Print Modal */}
      {selectedInvoiceToPrint && (
        <InvoicePrintModal
          invoice={selectedInvoiceToPrint}
          onClose={() => setSelectedInvoiceToPrint(null)}
        />
      )}

    </div>
  );
};
