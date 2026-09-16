export type SubscriptionPlanId = 'free' | 'essential' | 'pro' | 'enterprise';

export type BillingInterval = 'monthly' | 'yearly';

export type SubscriptionStatus = 
  | 'active' 
  | 'trialing' 
  | 'grace_period' 
  | 'past_due' 
  | 'canceled' 
  | 'expired' 
  | 'pending';

export interface PlanFeatureItem {
  name: string;
  included: boolean;
  highlight?: boolean;
  note?: string;
}

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string;
  tagline: string;
  badge?: string;
  isPopular?: boolean;
  priceMonthlyEUR: number;
  priceYearlyEUR: number; // yearly price per year
  priceMonthlyMAD: number;
  priceYearlyMAD: number;
  features: string[];
  limitations?: string[];
  accessMatrix: {
    formulationsAccess: 'public_only' | 'standard' | 'all_unlimited' | 'all_custom';
    guidesAccess: 'preview_only' | 'standard' | 'full_unlimited' | 'full_custom';
    calculatorsAccess: 'basic' | 'basic' | 'all_industrial' | 'all_industrial_custom';
    techSheetsAccess: 'preview' | 'standard' | 'full_unlimited' | 'full_unlimited';
    qualityDocsAccess: 'sample' | 'standard' | 'full_unlimited' | 'full_unlimited';
    downloadMonthlyLimit: number; // 0 = none, -1 = unlimited
    teamSeats: number;
    supportLevel: 'community' | 'standard_email' | 'priority_expert' | 'dedicated_manager';
  };
  ctaText: string;
}

export interface PaymentMethodItem {
  id: string;
  type: 'card' | 'paypal' | 'apple_pay' | 'bank_transfer';
  brand?: 'visa' | 'mastercard' | 'cmi' | 'amex';
  last4?: string;
  expiry?: string;
  holderName: string;
  isDefault: boolean;
}

export interface BillingInformation {
  companyName: string;
  legalForm?: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  vatNumber?: string;
  ice?: string; // Identifiant Commun de l'Entreprise (Maroc)
  ifNumber?: string;
  rc?: string;
  contactEmail: string;
  billingEmail: string;
}

export interface UserSubscription {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  companyName: string;
  planId: SubscriptionPlanId;
  interval: BillingInterval;
  status: SubscriptionStatus;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  canceledAt?: string;
  trialEndsAt?: string;
  gracePeriodEndsAt?: string;
  paymentMethod: PaymentMethodItem;
  autoRenew: boolean;
  discountCode?: string;
  discountPercent?: number;
  currency: 'EUR' | 'MAD';
  createdAt: string;
  updatedAt: string;
}

export interface BillingInvoice {
  id: string;
  number: string;
  customerId: string;
  customerName: string;
  customerCompany: string;
  customerEmail: string;
  planId: SubscriptionPlanId;
  planName: string;
  interval: BillingInterval;
  amountHT: number;
  taxRate: number; // e.g. 0.20 for 20% TVA
  taxAmount: number;
  amountTTC: number;
  currency: 'EUR' | 'MAD';
  status: 'paid' | 'pending' | 'failed' | 'refunded';
  invoiceDate: string;
  dueDate: string;
  paidAt?: string;
  refundedAt?: string;
  paymentMethodType: string;
  paymentMethodLast4?: string;
  transactionRef: string;
  legalEntity: {
    name: string;
    ice: string;
    ifNumber: string;
    rc: string;
    patente: string;
    address: string;
  };
  pdfUrl?: string;
  notes?: string;
}

export interface PromoCode {
  id: string;
  code: string;
  description: string;
  discountPercent?: number;
  discountAmountEUR?: number;
  duration: 'once' | 'repeating' | 'forever';
  applicablePlans: SubscriptionPlanId[];
  validUntil: string;
  maxRedemptions: number;
  timesRedeemed: number;
  isActive: boolean;
}

export interface SubscriptionAuditLog {
  id: string;
  timestamp: string;
  eventType: 
    | 'subscription_created'
    | 'payment_succeeded'
    | 'payment_failed'
    | 'plan_upgraded'
    | 'plan_downgraded'
    | 'auto_renew_toggled'
    | 'cancellation_scheduled'
    | 'cancellation_revoked'
    | 'subscription_expired'
    | 'grace_period_started'
    | 'refund_issued'
    | 'payment_method_updated'
    | 'promo_applied';
  customerId: string;
  customerEmail: string;
  description: string;
  performedBy: 'user' | 'admin' | 'system_stripe_webhook';
  metadata?: Record<string, string | number | boolean>;
}

export interface SubscriberRecord {
  id: string;
  customerName: string;
  companyName: string;
  email: string;
  planId: SubscriptionPlanId;
  interval: BillingInterval;
  status: SubscriptionStatus;
  startDate: string;
  nextRenewalDate: string;
  amountEUR: number;
  amountMAD: number;
  paymentMethodLast4: string;
  paymentMethodBrand: string;
  autoRenew: boolean;
  notes?: string;
}
