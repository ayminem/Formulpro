import { 
  SubscriptionPlan, 
  SubscriberRecord, 
  BillingInvoice, 
  PromoCode, 
  SubscriptionAuditLog,
  BillingInformation
} from '../types/subscription';

export const COMPANY_LEGAL_ENTITY = {
  name: 'FORMULAPRO TECHNOLOGIES SARL AU',
  ice: '002938471000084',
  ifNumber: '52819203',
  rc: '492011 Casablanca',
  patente: '36491028',
  address: 'Twin Center, Tour Ouest, 16ème étage, Angle Bd Zerktouni & Bd Al Massira Al Khadra, 20100 Casablanca, Maroc'
};

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Gratuit',
    tagline: 'Découvrez la plateforme',
    badge: 'Accès limité',
    isPopular: false,
    priceMonthlyEUR: 0,
    priceYearlyEUR: 0,
    priceMonthlyMAD: 0,
    priceYearlyMAD: 0,
    features: [
      'Formulations publiques et démonstrateurs',
      'Aperçu des guides techniques',
      'Accès libre à la liste des 15 secteurs agro',
      '1 téléchargement de fiche technique / mois',
      'Calculateur de pesée de base'
    ],
    limitations: [
      'Pas d\'accès aux formulations avancées (Niveau A/B)',
      'Diagrammes opératoires et CCP restreints',
      'Pas de simulateur de barème thermique'
    ],
    accessMatrix: {
      formulationsAccess: 'public_only',
      guidesAccess: 'preview_only',
      calculatorsAccess: 'basic',
      techSheetsAccess: 'preview',
      qualityDocsAccess: 'sample',
      downloadMonthlyLimit: 1,
      teamSeats: 1,
      supportLevel: 'community'
    },
    ctaText: 'Créer un compte'
  },
  {
    id: 'essential',
    name: 'Essential',
    tagline: 'Idéal pour les professionnels',
    badge: 'Formateurs & Artisans',
    isPopular: false,
    priceMonthlyEUR: 29,
    priceYearlyEUR: 348, // 29€/mois équivalent annuel
    priceMonthlyMAD: 320,
    priceYearlyMAD: 3840,
    features: [
      'Toutes les formulations (accès de base)',
      'Guides et procédés de fabrication standard',
      'Fiches techniques matières premières & additifs',
      'Outils de base : conversion, balance massique',
      '5 téléchargements certifiés / mois',
      '1 utilisateur unique'
    ],
    limitations: [
      'Simulateurs avancés (pasteurisation/coût) restreints',
      'Téléchargements limités à 5/mois'
    ],
    accessMatrix: {
      formulationsAccess: 'standard',
      guidesAccess: 'standard',
      calculatorsAccess: 'basic',
      techSheetsAccess: 'standard',
      qualityDocsAccess: 'standard',
      downloadMonthlyLimit: 5,
      teamSeats: 1,
      supportLevel: 'standard_email'
    },
    ctaText: 'Choisir Essential'
  },
  {
    id: 'pro',
    name: 'Professional',
    tagline: 'Pour les équipes et les entreprises',
    badge: 'Le plus populaire',
    isPopular: true,
    priceMonthlyEUR: 59,
    priceYearlyEUR: 708, // 59€/m ou 49€/m en annuel
    priceMonthlyMAD: 650,
    priceYearlyMAD: 7800,
    features: [
      'Toutes les formulations sans restriction (15 secteurs)',
      'Tous les guides & procédés opératoires complets',
      'Fiches techniques complètes & fiches de sécurité (FDS)',
      'Tous les outils & calculateurs industriels avancés',
      'Téléchargements illimités (PDF, Excel, Fiches de fabrication)',
      'Jusqu\'à 5 utilisateurs inclus dans l\'équipe',
      'Support prioritaire par ingénieurs agroalimentaires'
    ],
    accessMatrix: {
      formulationsAccess: 'all_unlimited',
      guidesAccess: 'full_unlimited',
      calculatorsAccess: 'all_industrial',
      techSheetsAccess: 'full_unlimited',
      qualityDocsAccess: 'full_unlimited',
      downloadMonthlyLimit: -1, // Unlimited
      teamSeats: 5,
      supportLevel: 'priority_expert'
    },
    ctaText: 'Choisir Professional'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Solutions sur mesure',
    badge: 'Industries & Groupes',
    isPopular: false,
    priceMonthlyEUR: 149,
    priceYearlyEUR: 1490,
    priceMonthlyMAD: 1650,
    priceYearlyMAD: 16500,
    features: [
      'Tout le contenu Premium illimité',
      'Accès multi-utilisateurs illimités & gestion RBAC',
      'Accompagnement dédié R&D & audit de formulation',
      'Formation sur site ou en ligne de vos équipes',
      'Support prioritaire téléphonique 24/7 sous SLA 2h',
      'Options personnalisées : export ERP (SAP, Sage, etc.)'
    ],
    accessMatrix: {
      formulationsAccess: 'all_custom',
      guidesAccess: 'full_custom',
      calculatorsAccess: 'all_industrial_custom',
      techSheetsAccess: 'full_unlimited',
      qualityDocsAccess: 'full_unlimited',
      downloadMonthlyLimit: -1,
      teamSeats: 999,
      supportLevel: 'dedicated_manager'
    },
    ctaText: 'Nous contacter'
  }
];

export const INITIAL_SUBSCRIBERS: SubscriberRecord[] = [
  {
    id: 'sub-001',
    customerName: 'Dr. Karim Benjelloun',
    companyName: 'Société Alimeta Plus S.A.',
    email: 'k.benjelloun@alimeta-plus.ma',
    planId: 'pro',
    interval: 'yearly',
    status: 'active',
    startDate: '12 mars 2025',
    nextRenewalDate: '12 mars 2026',
    amountEUR: 708.00,
    amountMAD: 7800.00,
    paymentMethodLast4: '4242',
    paymentMethodBrand: 'Visa',
    autoRenew: true,
    notes: 'Compte R&D principal - 5 licences actives'
  },
  {
    id: 'sub-002',
    customerName: 'Yassine El Amrani',
    companyName: 'Laboratoires FoodTech Maroc',
    email: 'contact@foodtech.ma',
    planId: 'essential',
    interval: 'yearly',
    status: 'active',
    startDate: '05 avr. 2025',
    nextRenewalDate: '05 avr. 2026',
    amountEUR: 348.00,
    amountMAD: 3840.00,
    paymentMethodLast4: '8831',
    paymentMethodBrand: 'Mastercard',
    autoRenew: true,
    notes: 'Souscription annuelle renouvelée'
  },
  {
    id: 'sub-003',
    customerName: 'Nadia Mansouri',
    companyName: 'Industrie Gourmande S.A.R.L.',
    email: 'n.mansouri@gourmande.com',
    planId: 'enterprise',
    interval: 'yearly',
    status: 'active',
    startDate: '20 nov. 2025',
    nextRenewalDate: '20 nov. 2026',
    amountEUR: 1490.00,
    amountMAD: 16500.00,
    paymentMethodLast4: '1094',
    paymentMethodBrand: 'CMI / Visa',
    autoRenew: true,
    notes: 'Contrat grand compte - 25 utilisateurs'
  },
  {
    id: 'sub-004',
    customerName: 'Mehdi Tazi',
    companyName: 'Delta Agro Industries',
    email: 'mehdi.tazi@delta-agro.ma',
    planId: 'pro',
    interval: 'yearly',
    status: 'grace_period',
    startDate: '03 mars 2025',
    nextRenewalDate: '03 mars 2026',
    amountEUR: 708.00,
    amountMAD: 7800.00,
    paymentMethodLast4: '9012',
    paymentMethodBrand: 'Mastercard',
    autoRenew: true,
    notes: 'Échec de prélèvement du 03 mars - Période de grâce de 7 jours active'
  },
  {
    id: 'sub-005',
    customerName: 'Siham Chaoui',
    companyName: 'Saveurs du Maroc Délices',
    email: 's.chaoui@saveursmaroc.ma',
    planId: 'essential',
    interval: 'yearly',
    status: 'canceled',
    startDate: '15 janv. 2025',
    nextRenewalDate: '15 janv. 2026',
    amountEUR: 348.00,
    amountMAD: 3840.00,
    paymentMethodLast4: '3341',
    paymentMethodBrand: 'Visa',
    autoRenew: false,
    notes: 'Résiliation volontaire demandée le 10 janv 2026'
  },
  {
    id: 'sub-006',
    customerName: 'Omar Bennani',
    companyName: 'Casablanca Bio Ingredients',
    email: 'o.bennani@casabio.ma',
    planId: 'pro',
    interval: 'monthly',
    status: 'active',
    startDate: '01 févr. 2026',
    nextRenewalDate: '01 avr. 2026',
    amountEUR: 59.00,
    amountMAD: 650.00,
    paymentMethodLast4: '5521',
    paymentMethodBrand: 'Visa',
    autoRenew: true,
    notes: 'Facturation mensuelle'
  }
];

export const INITIAL_BILLING_INVOICES: BillingInvoice[] = [
  {
    id: 'inv-001',
    number: 'F-2026-003',
    customerId: 'sub-001',
    customerName: 'Jean Dupont / Dr. Karim Benjelloun',
    customerCompany: 'FORMULAPRO SARL / Société Alimeta Plus',
    customerEmail: 'k.benjelloun@alimeta-plus.ma',
    planId: 'pro',
    planName: 'Professional — Abonnement Annuel',
    interval: 'yearly',
    amountHT: 708.00,
    taxRate: 0.20,
    taxAmount: 141.60,
    amountTTC: 849.60,
    currency: 'EUR',
    status: 'paid',
    invoiceDate: '12 mars 2025',
    dueDate: '12 mars 2025',
    paidAt: '12 mars 2025 10:14:22',
    paymentMethodType: 'Carte bancaire',
    paymentMethodLast4: '4242',
    transactionRef: 'STRIPE-ch_3N89xL4F89dKL001',
    legalEntity: COMPANY_LEGAL_ENTITY,
    notes: 'Paiement en ligne validé 3D Secure'
  },
  {
    id: 'inv-002',
    number: 'F-2025-002',
    customerId: 'sub-001',
    customerName: 'Jean Dupont / Dr. Karim Benjelloun',
    customerCompany: 'FORMULAPRO SARL / Société Alimeta Plus',
    customerEmail: 'k.benjelloun@alimeta-plus.ma',
    planId: 'pro',
    planName: 'Professional — Abonnement Annuel',
    interval: 'yearly',
    amountHT: 708.00,
    taxRate: 0.20,
    taxAmount: 141.60,
    amountTTC: 849.60,
    currency: 'EUR',
    status: 'paid',
    invoiceDate: '12 févr. 2025',
    dueDate: '12 févr. 2025',
    paidAt: '12 févr. 2025 15:30:10',
    paymentMethodType: 'Carte bancaire',
    paymentMethodLast4: '4242',
    transactionRef: 'STRIPE-ch_2M77aK3E78cJK002',
    legalEntity: COMPANY_LEGAL_ENTITY,
    notes: 'Renouvellement automatique'
  },
  {
    id: 'inv-003',
    number: 'F-2025-001',
    customerId: 'sub-001',
    customerName: 'Jean Dupont / Dr. Karim Benjelloun',
    customerCompany: 'FORMULAPRO SARL / Société Alimeta Plus',
    customerEmail: 'k.benjelloun@alimeta-plus.ma',
    planId: 'pro',
    planName: 'Professional — Abonnement Annuel',
    interval: 'yearly',
    amountHT: 708.00,
    taxRate: 0.20,
    taxAmount: 141.60,
    amountTTC: 849.60,
    currency: 'EUR',
    status: 'paid',
    invoiceDate: '13 janv. 2025',
    dueDate: '13 janv. 2025',
    paidAt: '13 janv. 2025 09:22:04',
    paymentMethodType: 'Carte bancaire',
    paymentMethodLast4: '4242',
    transactionRef: 'STRIPE-ch_1L66zJ2D67bIJ003',
    legalEntity: COMPANY_LEGAL_ENTITY,
    notes: 'Souscription initiale'
  }
];

export const INITIAL_PROMO_CODES: PromoCode[] = [
  {
    id: 'promo-1',
    code: 'AGRO20',
    description: 'Réduction de lancement 20% sur la 1ère année',
    discountPercent: 20,
    duration: 'once',
    applicablePlans: ['essential', 'pro'],
    validUntil: '2026-12-31',
    maxRedemptions: 500,
    timesRedeemed: 68,
    isActive: true
  },
  {
    id: 'promo-2',
    code: 'INNOV2026',
    description: 'Offre Partenaire R&D Agroalimentaire (-15%)',
    discountPercent: 15,
    duration: 'repeating',
    applicablePlans: ['pro', 'enterprise'],
    validUntil: '2026-09-30',
    maxRedemptions: 200,
    timesRedeemed: 42,
    isActive: true
  },
  {
    id: 'promo-3',
    code: 'STARTUPAGRO',
    description: 'Tarif jeune pousse agroalimentaire (-30% Essential)',
    discountPercent: 30,
    duration: 'once',
    applicablePlans: ['essential'],
    validUntil: '2026-12-31',
    maxRedemptions: 100,
    timesRedeemed: 19,
    isActive: true
  }
];

export const INITIAL_AUDIT_LOGS: SubscriptionAuditLog[] = [
  {
    id: 'log-01',
    timestamp: '14 Septembre 2026 10:45:12',
    eventType: 'payment_succeeded',
    customerId: 'sub-001',
    customerEmail: 'k.benjelloun@alimeta-plus.ma',
    description: 'Paiement confirmé par Stripe pour le plan Professional (849,60 € TTC)',
    performedBy: 'system_stripe_webhook',
    metadata: { invoiceId: 'F-2026-003', amountTTC: 849.60 }
  },
  {
    id: 'log-02',
    timestamp: '12 Septembre 2026 14:20:00',
    eventType: 'auto_renew_toggled',
    customerId: 'sub-001',
    customerEmail: 'k.benjelloun@alimeta-plus.ma',
    description: 'Renouvellement automatique activé par l\'utilisateur',
    performedBy: 'user'
  },
  {
    id: 'log-03',
    timestamp: '03 Mars 2026 08:30:19',
    eventType: 'payment_failed',
    customerId: 'sub-004',
    customerEmail: 'mehdi.tazi@delta-agro.ma',
    description: 'Tentative de renouvellement échouée (Carte expirée). Début période de grâce 7j.',
    performedBy: 'system_stripe_webhook'
  },
  {
    id: 'log-04',
    timestamp: '01 Février 2026 11:15:40',
    eventType: 'plan_upgraded',
    customerId: 'sub-006',
    customerEmail: 'o.bennani@casabio.ma',
    description: 'Upgrade de plan : Essential vers Professional (Proratisation calculée)',
    performedBy: 'user'
  }
];

export const DEFAULT_USER_BILLING_INFO: BillingInformation = {
  companyName: 'FORMULAPRO SARL / Société Alimeta Plus',
  legalForm: 'SARL AU',
  address: '125 Avenue des Industries, Zone Industrielle Sidi Bernoussi',
  city: 'Casablanca',
  postalCode: '20600',
  country: 'Maroc',
  vatNumber: '12345678',
  ice: '002938471000084',
  ifNumber: '52819203',
  rc: '492011 Casablanca',
  contactEmail: 'contact@alimeta-plus.ma',
  billingEmail: 'facturation@alimeta-plus.ma'
};
