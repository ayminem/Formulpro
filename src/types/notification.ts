export type NotificationCategory = 
  | 'account_security'
  | 'subscription_billing'
  | 'content_publishing'
  | 'expert_review'
  | 'personal_activity'
  | 'system_platform';

export type NotificationPriority = 'informational' | 'important' | 'critical';

export type DeliveryChannel = 'in_app' | 'email' | 'both';

export type DeliveryStatus = 'created' | 'queued' | 'sent' | 'delivered' | 'failed' | 'read';

export type NotificationFrequency = 'immediate' | 'daily_digest' | 'weekly_digest' | 'disabled';

export type TargetAudience = 
  | 'all'
  | 'free'
  | 'essential'
  | 'pro'
  | 'enterprise'
  | 'experts'
  | 'editors'
  | 'administrators'
  | 'sector_sauces'
  | 'sector_dairy'
  | 'sector_beverages'
  | 'sector_bakery';

export interface NotificationAction {
  label: string;
  url?: string;
  targetTab?: string;
  targetId?: string;
  type?: 'link' | 'navigate' | 'modal';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  channels: DeliveryChannel[];
  deliveryStatus: DeliveryStatus;
  createdAt: string;
  read: boolean;
  readAt?: string;
  
  // Related resource metadata
  relatedResource?: {
    type: 'formulation' | 'guide' | 'procedure' | 'sector' | 'subscription' | 'review' | 'security';
    id: string;
    code?: string;
    title?: string;
  };
  
  action?: NotificationAction;
  
  // Email rendering metadata
  emailSubject?: string;
  recipientEmail?: string;
  recipientName?: string;
  emailPreviewHtml?: string;
  
  // Metadata for audit
  origin?: 'automated_system' | 'manual_announcement' | 'expert_workflow' | 'billing_event';
  authorAdmin?: string;
  failureReason?: string;
}

export interface UserNotificationPreferences {
  userId: string;
  channels: Record<NotificationCategory, DeliveryChannel>;
  frequencies: Record<NotificationCategory, NotificationFrequency>;
  followedSectorIds: string[];
  emailVerified: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
}

export interface NotificationTemplate {
  id: string;
  code: string;
  name: string;
  category: NotificationCategory;
  defaultPriority: NotificationPriority;
  subject: {
    fr: string;
    en: string;
    ar: string;
  };
  title: {
    fr: string;
    en: string;
    ar: string;
  };
  body: {
    fr: string;
    en: string;
    ar: string;
  };
  actionLabel: {
    fr: string;
    en: string;
    ar: string;
  };
  availableVariables: string[];
  isSystemMandatory: boolean; // cannot be disabled (e.g. security)
  updatedAt: string;
}

export interface BroadcastAnnouncement {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  targetAudience: TargetAudience;
  channels: DeliveryChannel;
  scheduledFor?: string; // ISO date string if scheduled
  status: 'draft' | 'scheduled' | 'sent' | 'cancelled';
  sentAt?: string;
  createdBy: string;
  actionLabel?: string;
  actionUrl?: string;
  recipientsCount: number;
  openRate?: number;
  clickRate?: number;
}

export interface NotificationAuditLog {
  id: string;
  timestamp: string;
  notificationId: string;
  event: 'CREATED' | 'QUEUED' | 'SENT_IN_APP' | 'SENT_EMAIL' | 'DELIVERED' | 'READ' | 'FAILED' | 'DISMISSED';
  recipient: string;
  channel: 'in_app' | 'email';
  status: 'success' | 'warning' | 'error';
  details: string;
}
