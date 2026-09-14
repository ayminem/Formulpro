import { 
  NotificationItem, 
  UserNotificationPreferences, 
  NotificationTemplate, 
  BroadcastAnnouncement, 
  NotificationAuditLog,
  NotificationCategory
} from '../types/notification';

const STORAGE_KEYS = {
  NOTIFICATIONS: 'formulapro_notifications_v1',
  PREFERENCES: 'formulapro_notification_prefs_v1',
  TEMPLATES: 'formulapro_notification_templates_v1',
  ANNOUNCEMENTS: 'formulapro_announcements_v1',
  AUDIT_LOGS: 'formulapro_notification_audits_v1'
};

// Initial Seed Notifications covering Categories A through F
export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-001',
    title: 'Nouvelle formulation certifiée publiée',
    message: 'La formulation "Mayonnaise Traiteur Allégée 50% MG" (Code: FP-SAU-002) est désormais en ligne dans le secteur Sauces & Condiments.',
    category: 'content_publishing',
    priority: 'informational',
    channels: ['in_app', 'email'],
    deliveryStatus: 'delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 min ago
    read: false,
    relatedResource: {
      type: 'formulation',
      id: 'sau-002',
      code: 'FP-SAU-002',
      title: 'Mayonnaise Traiteur Allégée 50% MG'
    },
    action: {
      label: 'Consulter la formulation',
      targetTab: 'formulations',
      targetId: 'sau-002'
    },
    emailSubject: 'Nouvelle formulation disponible : Mayonnaise Traiteur 50% MG',
    recipientEmail: 'emissaouiaymane@gmail.com',
    recipientName: 'Aymane E.',
    origin: 'automated_system'
  },
  {
    id: 'notif-002',
    title: 'Validation experte requise : Barème thermique Yaourt',
    message: 'Une mise à jour critique du barème de pasteurisation (92°C pendant 5 min) pour le Yaourt Ferme Nature (FP-LAI-001) a été soumise pour examen technique.',
    category: 'expert_review',
    priority: 'important',
    channels: ['in_app', 'email'],
    deliveryStatus: 'delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
    read: false,
    relatedResource: {
      type: 'review',
      id: 'lai-001',
      code: 'FP-LAI-001',
      title: 'Yaourt Ferme Brassé Nature'
    },
    action: {
      label: 'Examiner le dossier scientifique',
      targetTab: 'publishing',
      targetId: 'lai-001'
    },
    emailSubject: 'Examen technique requis — FORMULAPRO® Comité de Validation',
    recipientEmail: 'emissaouiaymane@gmail.com',
    recipientName: 'Pr. M. Alami',
    origin: 'expert_workflow'
  },
  {
    id: 'notif-003',
    title: 'Alerte de sécurité critique : Connexion inhabituelle détectée',
    message: 'Une tentative de connexion à votre compte a été identifiée depuis une nouvelle adresse IP (Casablanca, Maroc - 196.12.45.88). Si vous n\'êtes pas à l\'origine de cette action, modifiez votre mot de passe immédiatement.',
    category: 'account_security',
    priority: 'critical',
    channels: ['in_app', 'email'],
    deliveryStatus: 'delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(), // 7 hours ago
    read: false,
    relatedResource: {
      type: 'security',
      id: 'sec-audit-99',
      title: 'Audit de sécurité session IP'
    },
    action: {
      label: 'Vérifier la sécurité du compte',
      targetTab: 'settings',
      targetId: 'security'
    },
    emailSubject: 'URGENT : Alerte de sécurité sur votre compte FORMULAPRO®',
    recipientEmail: 'emissaouiaymane@gmail.com',
    recipientName: 'Aymane E.',
    origin: 'automated_system'
  },
  {
    id: 'notif-004',
    title: 'Rappel d\'échéance d\'abonnement annuel (J-7)',
    message: 'Votre abonnement FORMULAPRO® Forfait PROFESSIONNEL arrive à échéance le 21 Septembre 2026. Le renouvellement automatique s\'effectuera via votre carte enregistrée (Carte bancaire terminant par 4242).',
    category: 'subscription_billing',
    priority: 'important',
    channels: ['in_app', 'email'],
    deliveryStatus: 'delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    read: true,
    readAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    relatedResource: {
      type: 'subscription',
      id: 'sub-pro-2026',
      title: 'Abonnement Professionnel Annuel'
    },
    action: {
      label: 'Gérer mon abonnement',
      targetTab: 'subscription'
    },
    emailSubject: 'Rappel : Renouvellement de votre forfait FORMULAPRO® Professionnel',
    recipientEmail: 'emissaouiaymane@gmail.com',
    recipientName: 'Aymane E.',
    origin: 'billing_event'
  },
  {
    id: 'notif-005',
    title: 'Génération du dossier technique PDF terminée',
    message: 'L\'export complet du dossier de formulation "Sauce Algérienne Industrielle (Code FP-SAU-001)" avec barèmes HACCP et tableau des allergènes est prêt pour téléchargement.',
    category: 'personal_activity',
    priority: 'informational',
    channels: ['in_app'],
    deliveryStatus: 'delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(), // 1.2 days ago
    read: true,
    readAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    relatedResource: {
      type: 'formulation',
      id: 'sau-001',
      code: 'FP-SAU-001',
      title: 'Sauce Algérienne Industrielle'
    },
    action: {
      label: 'Accéder aux documents exportés',
      targetTab: 'documents'
    },
    origin: 'automated_system'
  },
  {
    id: 'notif-006',
    title: 'Maintenance technique planifiée du serveur de calculs',
    message: 'Une mise à niveau de l\'infrastructure des calculateurs stœchiométriques et nutritionnels est programmée ce dimanche de 02h00 à 04h00 GMT. Les calculateurs seront indisponibles pendant environ 45 minutes.',
    category: 'system_platform',
    priority: 'informational',
    channels: ['in_app', 'email'],
    deliveryStatus: 'delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    read: true,
    readAt: new Date(Date.now() - 1000 * 60 * 60 * 40).toISOString(),
    action: {
      label: 'Voir l\'état du système',
      targetTab: 'support'
    },
    emailSubject: 'Information : Maintenance technique programmée FORMULAPRO®',
    recipientEmail: 'emissaouiaymane@gmail.com',
    recipientName: 'Aymane E.',
    origin: 'manual_announcement',
    authorAdmin: 'Super Administrator'
  },
  {
    id: 'notif-007',
    title: 'Corrections requises : Spécification Limonade Citron',
    message: 'Le comité réglementaire a relevé une anomalie sur la teneur en acide benzoïque (E210) dépassant les seuils autorisés par la norme marocaine NM 08.0.012.',
    category: 'expert_review',
    priority: 'important',
    channels: ['in_app', 'email'],
    deliveryStatus: 'delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    read: true,
    readAt: new Date(Date.now() - 1000 * 60 * 60 * 65).toISOString(),
    relatedResource: {
      type: 'formulation',
      id: 'bev-001',
      code: 'FP-BEV-001',
      title: 'Boisson Gazeuse Type Limonade'
    },
    action: {
      label: 'Consulter les remarques de l\'auditeur',
      targetTab: 'publishing',
      targetId: 'bev-001'
    },
    origin: 'expert_workflow'
  },
  {
    id: 'notif-008',
    title: 'Paiement mensuel confirmé avec succès',
    message: 'Votre prélèvement de 950 DH HT pour le forfait Professionnel FORMULAPRO® a été validé. La facture n° FP-INV-2026-09 est disponible dans votre espace client.',
    category: 'subscription_billing',
    priority: 'informational',
    channels: ['email', 'in_app'],
    deliveryStatus: 'delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
    read: true,
    readAt: new Date(Date.now() - 1000 * 60 * 60 * 110).toISOString(),
    action: {
      label: 'Télécharger la facture PDF',
      targetTab: 'subscription'
    },
    origin: 'billing_event'
  }
];

// Initial User Preferences
export const DEFAULT_USER_PREFERENCES: UserNotificationPreferences = {
  userId: 'usr-current',
  channels: {
    account_security: 'both', // mandatory email + in_app
    subscription_billing: 'both',
    content_publishing: 'both',
    expert_review: 'both',
    personal_activity: 'in_app',
    system_platform: 'both'
  },
  frequencies: {
    account_security: 'immediate', // Non-modifiable
    subscription_billing: 'immediate',
    content_publishing: 'immediate',
    expert_review: 'immediate',
    personal_activity: 'immediate',
    system_platform: 'immediate'
  },
  followedSectorIds: ['1', '2', '3', '4', '5'],
  emailVerified: true,
  quietHoursEnabled: false,
  quietHoursStart: '21:00',
  quietHoursEnd: '07:00'
};

// 15 Complete System Notification Templates
export const INITIAL_TEMPLATES: NotificationTemplate[] = [
  {
    id: 'tpl-001',
    code: 'WELCOME_USER',
    name: 'Bienvenue sur FORMULAPRO®',
    category: 'account_security',
    defaultPriority: 'informational',
    isSystemMandatory: false,
    updatedAt: '2026-09-01',
    availableVariables: ['{{user_name}}', '{{company_name}}', '{{plan_name}}', '{{login_url}}'],
    subject: {
      fr: 'Bienvenue sur FORMULAPRO® — Votre portail R&D agroalimentaire',
      en: 'Welcome to FORMULAPRO® — Your Food Industry R&D Portal',
      ar: 'مرحبًا بك في FORMULAPRO® — بوابتك للبحث والتطوير في الصناعات الغذائية'
    },
    title: {
      fr: 'Bienvenue {{user_name}} au sein de l\'écosystème FORMULAPRO®',
      en: 'Welcome {{user_name}} to the FORMULAPRO® Ecosystem',
      ar: 'مرحبًا {{user_name}} في منصة FORMULAPRO®'
    },
    body: {
      fr: 'Nous sommes ravis d\'accompagner {{company_name}} dans la formulation, l\'optimisation des coûts et la conformité réglementaire de vos produits alimentaires. Votre compte avec le forfait {{plan_name}} est maintenant activé.',
      en: 'We are thrilled to support {{company_name}} in food formulation, cost optimization and regulatory compliance. Your {{plan_name}} plan is now active.',
      ar: 'يسعدنا مرافقة {{company_name}} في تركيب وتحسين تكاليف منتجاتكم الغذائية والامتثال للمعايير. حسابكم بالاشتراك {{plan_name}} نشط الآن.'
    },
    actionLabel: {
      fr: 'Explorer les 40 secteurs industriels',
      en: 'Explore the 40 industrial sectors',
      ar: 'استكشف 40 قطاعًا صناعيًا'
    }
  },
  {
    id: 'tpl-002',
    code: 'ACCOUNT_VERIFY',
    name: 'Vérification de l\'adresse e-mail',
    category: 'account_security',
    defaultPriority: 'important',
    isSystemMandatory: true,
    updatedAt: '2026-08-15',
    availableVariables: ['{{user_name}}', '{{verification_link}}', '{{expiry_hours}}'],
    subject: {
      fr: 'Confirmez votre adresse email — FORMULAPRO®',
      en: 'Verify your email address — FORMULAPRO®',
      ar: 'تأكيد بريدك الإلكتروني — FORMULAPRO®'
    },
    title: {
      fr: 'Finalisez l\'activation de votre compte industriel',
      en: 'Finalize your industrial account activation',
      ar: 'أكمل تفعيل حسابك الصناعي'
    },
    body: {
      fr: 'Veuillez cliquer sur le lien ci-dessous pour certifier votre adresse email professionnelle. Ce lien sécurisé expire dans {{expiry_hours}} heures.',
      en: 'Please click the link below to verify your professional email address. This secure link expires in {{expiry_hours}} hours.',
      ar: 'يرجى النقر على الرابط أدناه لتأكيد بريدك المهني. تنتهي صلاحية الرابط بعد {{expiry_hours}} ساعة.'
    },
    actionLabel: {
      fr: 'Vérifier mon adresse e-mail',
      en: 'Verify my email address',
      ar: 'تأكيد بريدي الإلكتروني'
    }
  },
  {
    id: 'tpl-003',
    code: 'PASSWORD_RESET',
    name: 'Réinitialisation du mot de passe',
    category: 'account_security',
    defaultPriority: 'critical',
    isSystemMandatory: true,
    updatedAt: '2026-08-10',
    availableVariables: ['{{user_name}}', '{{reset_link}}', '{{ip_address}}'],
    subject: {
      fr: 'Réinitialisation de votre mot de passe FORMULAPRO®',
      en: 'Reset your FORMULAPRO® password',
      ar: 'إعادة تعيين كلمة المرور الخاصة بك على FORMULAPRO®'
    },
    title: {
      fr: 'Demande de modification d\'accès sécurisé',
      en: 'Secure access modification request',
      ar: 'طلب تعديل الوصول الآمن'
    },
    body: {
      fr: 'Une demande de réinitialisation de mot de passe a été émise depuis l\'adresse IP {{ip_address}}. Si vous n\'avez pas initié cette action, ignorez cet e-mail et vérifiez vos paramètres de sécurité.',
      en: 'A password reset request was initiated from IP {{ip_address}}. If you did not request this, please ignore this email and review your security settings.',
      ar: 'تم طلب إعادة تعيين كلمة المرور من عنوان IP {{ip_address}}. إذا لم تكن أنت من قام بهذا الإجراء، يرجى تجاهل هذه الرسالة.'
    },
    actionLabel: {
      fr: 'Définir un nouveau mot de passe',
      en: 'Set new password',
      ar: 'تعيين كلمة مرور جديدة'
    }
  },
  {
    id: 'tpl-004',
    code: 'SUBSCRIPTION_ACTIVATED',
    name: 'Activation d\'abonnement',
    category: 'subscription_billing',
    defaultPriority: 'important',
    isSystemMandatory: false,
    updatedAt: '2026-08-20',
    availableVariables: ['{{user_name}}', '{{plan_name}}', '{{period}}', '{{renewal_date}}'],
    subject: {
      fr: 'Confirmation : Votre forfait {{plan_name}} est actif',
      en: 'Confirmation: Your {{plan_name}} subscription is active',
      ar: 'تأكيد: اشتراكك في باقة {{plan_name}} نشط الآن'
    },
    title: {
      fr: 'Bienvenue dans le forfait {{plan_name}} FORMULAPRO®',
      en: 'Welcome to the {{plan_name}} Plan',
      ar: 'مرحبًا بك في باقة {{plan_name}}'
    },
    body: {
      fr: 'Toutes les fonctionnalités avancées (formules complètes, calculateurs de lot, seuils HACCP et exports PDF) sont désormais débloquées sur votre espace.',
      en: 'All advanced features (full recipes, batch calculators, HACCP thresholds and PDF exports) are now unlocked on your workspace.',
      ar: 'تم تفعيل جميع الميزات المتقدمة (الوصفات الكاملة، حاسبات الدفعات، حدود HACCP وتحميل ملفات PDF) في حسابكم.'
    },
    actionLabel: {
      fr: 'Accéder aux formules débloquées',
      en: 'Access unlocked recipes',
      ar: 'الوصول إلى الوصفات المفتوحة'
    }
  },
  {
    id: 'tpl-005',
    code: 'PAYMENT_CONFIRMATION',
    name: 'Confirmation de paiement',
    category: 'subscription_billing',
    defaultPriority: 'informational',
    isSystemMandatory: true,
    updatedAt: '2026-08-25',
    availableVariables: ['{{user_name}}', '{{amount_dh}}', '{{invoice_number}}', '{{payment_date}}'],
    subject: {
      fr: 'Reçu de paiement — Facture n° {{invoice_number}} FORMULAPRO®',
      en: 'Payment Receipt — Invoice #{{invoice_number}} FORMULAPRO®',
      ar: 'إيصال دفع — فاتورة رقم {{invoice_number}} FORMULAPRO®'
    },
    title: {
      fr: 'Paiement validé avec succès',
      en: 'Payment successfully processed',
      ar: 'تمت معالجة الدفعة بنجاح'
    },
    body: {
      fr: 'Nous confirmons la réception de votre règlement de {{amount_dh}} DH HT en date du {{payment_date}}. Votre facture conforme aux normes comptables est prête.',
      en: 'We confirm receipt of your payment of {{amount_dh}} DH excluding tax on {{payment_date}}. Your tax invoice is ready.',
      ar: 'نؤكد استلام مبلغ {{amount_dh}} درهم مغربي بتاريخ {{payment_date}}. فاتورتكم المحاسبية جاهزة للتحميل.'
    },
    actionLabel: {
      fr: 'Télécharger la facture PDF',
      en: 'Download PDF Invoice',
      ar: 'تحميل الفاتورة بصيغة PDF'
    }
  },
  {
    id: 'tpl-006',
    code: 'PAYMENT_FAILED',
    name: 'Échec de prélèvement bancaire',
    category: 'subscription_billing',
    defaultPriority: 'critical',
    isSystemMandatory: true,
    updatedAt: '2026-08-25',
    availableVariables: ['{{user_name}}', '{{amount_dh}}', '{{retry_date}}', '{{update_card_url}}'],
    subject: {
      fr: 'URGENT : Échec de renouvellement de votre abonnement FORMULAPRO®',
      en: 'URGENT: Renewal payment failed for FORMULAPRO®',
      ar: 'عاجل: فشل تجديد اشتراك FORMULAPRO®'
    },
    title: {
      fr: 'Incident de paiement sur votre moyen de règlement',
      en: 'Payment issue on your registered card',
      ar: 'مشكلة في وسيلة الدفع المسجلة'
    },
    body: {
      fr: 'Le prélèvement automatique de {{amount_dh}} DH n\'a pas pu aboutir. Une nouvelle tentative aura lieu le {{retry_date}}. Veuillez mettre à jour vos coordonnées bancaires pour éviter l\'interruption de vos accès industriels.',
      en: 'The automatic charge of {{amount_dh}} DH could not be processed. A new attempt will be made on {{retry_date}}. Please update your payment method to avoid service disruption.',
      ar: 'تعذر اقتطاع مبلغ {{amount_dh}} درهم. ستتم محاولة جديدة بتاريخ {{retry_date}}. يرجى تحديث بيانات بطاقتكم البنكية لتجنب تعليق الخدمة.'
    },
    actionLabel: {
      fr: 'Mettre à jour ma carte bancaire',
      en: 'Update payment method',
      ar: 'تحديث وسيلة الدفع'
    }
  },
  {
    id: 'tpl-007',
    code: 'RENEWAL_REMINDER',
    name: 'Rappel d\'échéance d\'abonnement',
    category: 'subscription_billing',
    defaultPriority: 'important',
    isSystemMandatory: false,
    updatedAt: '2026-08-30',
    availableVariables: ['{{user_name}}', '{{plan_name}}', '{{renewal_date}}', '{{amount_dh}}'],
    subject: {
      fr: 'Rappel : Renouvellement prochain de votre abonnement FORMULAPRO®',
      en: 'Reminder: Upcoming renewal of your FORMULAPRO® subscription',
      ar: 'تذكير: اقتراب موعد تجديد اشتراكك على FORMULAPRO®'
    },
    title: {
      fr: 'Votre abonnement annuel arrive à échéance le {{renewal_date}}',
      en: 'Your subscription will renew on {{renewal_date}}',
      ar: 'سيتم تجديد اشتراككم بتاريخ {{renewal_date}}'
    },
    body: {
      fr: 'Le renouvellement automatique du forfait {{plan_name}} d\'un montant de {{amount_dh}} DH HT interviendra sous peu. Vous pouvez ajuster vos options de facturation à tout moment.',
      en: 'Automatic renewal of your {{plan_name}} plan ({{amount_dh}} DH) will occur shortly. You can manage your billing preferences anytime.',
      ar: 'سيتم التجديد التلقائي لخطة {{plan_name}} بمبلغ {{amount_dh}} درهم قريبًا. يمكنك تعديل خياراتك في أي وقت.'
    },
    actionLabel: {
      fr: 'Gérer mon abonnement',
      en: 'Manage subscription',
      ar: 'إدارة اشتراكي'
    }
  },
  {
    id: 'tpl-008',
    code: 'SUBSCRIPTION_CANCELLED',
    name: 'Résiliation d\'abonnement',
    category: 'subscription_billing',
    defaultPriority: 'important',
    isSystemMandatory: true,
    updatedAt: '2026-08-18',
    availableVariables: ['{{user_name}}', '{{plan_name}}', '{{end_date}}'],
    subject: {
      fr: 'Confirmation de résiliation — FORMULAPRO®',
      en: 'Cancellation confirmation — FORMULAPRO®',
      ar: 'تأكيد إلغاء الاشتراك — FORMULAPRO®'
    },
    title: {
      fr: 'Votre demande de résiliation a été enregistrée',
      en: 'Your cancellation request has been recorded',
      ar: 'تم تسجيل طلب إلغاء الاشتراك الخاص بك'
    },
    body: {
      fr: 'Votre accès aux fonctionnalités avancées du forfait {{plan_name}} restera pleinement disponible jusqu\'au {{end_date}}. Aucun prélèvement ultérieur ne sera effectué.',
      en: 'Your access to {{plan_name}} features remains fully active until {{end_date}}. No further charges will be billed.',
      ar: 'سيظل وصولك لميزات {{plan_name}} متاحًا حتى {{end_date}}. لن يتم إجراء أي اقتطاعات أخرى.'
    },
    actionLabel: {
      fr: 'Réactiver mon abonnement',
      en: 'Reactivate subscription',
      ar: 'إعادة تفعيل الاشتراك'
    }
  },
  {
    id: 'tpl-009',
    code: 'NEW_FORMULATION_PUBLISHED',
    name: 'Nouvelle formulation publiée',
    category: 'content_publishing',
    defaultPriority: 'informational',
    isSystemMandatory: false,
    updatedAt: '2026-09-05',
    availableVariables: ['{{user_name}}', '{{formulation_title}}', '{{formulation_code}}', '{{sector_name}}'],
    subject: {
      fr: 'Nouvelle formule certifiée : {{formulation_title}} ({{formulation_code}})',
      en: 'New certified recipe: {{formulation_title}} ({{formulation_code}})',
      ar: 'تركيبة جديدة معتمدة: {{formulation_title}} ({{formulation_code}})'
    },
    title: {
      fr: 'Formule disponible dans le secteur {{sector_name}}',
      en: 'New recipe available in sector {{sector_name}}',
      ar: 'تركيبة جديدة متاحة في قطاع {{sector_name}}'
    },
    body: {
      fr: 'La ressource technique "{{formulation_title}}" a été validée par le comité scientifique et publiée. Elle inclut les pourcentages exacts d\'ingrédients, le barème thermique et les points critiques HACCP.',
      en: 'The technical resource "{{formulation_title}}" was approved by the scientific board and published. It includes exact percentages, thermal schedule and HACCP CCPs.',
      ar: 'تمت المصادقة على التركيبة الصناعية "{{formulation_title}}" ونشرها مع النسب الدقيقة والمخطط الحراري ونقاط CCP.'
    },
    actionLabel: {
      fr: 'Consulter la formule en ligne',
      en: 'View recipe online',
      ar: 'عرض التركيبة على المنصة'
    }
  },
  {
    id: 'tpl-010',
    code: 'REVIEW_ASSIGNMENT',
    name: 'Attribution d\'une revue experte',
    category: 'expert_review',
    defaultPriority: 'important',
    isSystemMandatory: false,
    updatedAt: '2026-09-02',
    availableVariables: ['{{reviewer_name}}', '{{content_title}}', '{{content_code}}', '{{deadline_date}}'],
    subject: {
      fr: 'Dossier technique assigné pour révision : {{content_code}}',
      en: 'Technical file assigned for review: {{content_code}}',
      ar: 'ملف تقني مكلف للمراجعة: {{content_code}}'
    },
    title: {
      fr: 'Nouvelle évaluation scientifique attribuée',
      en: 'New scientific evaluation assigned',
      ar: 'تم تكليفكم بمراجعة علمية جديدة'
    },
    body: {
      fr: 'Le document "{{content_title}}" (Code : {{content_code}}) requiert votre audit de conformité technique avant publication. Échéance recommandée : {{deadline_date}}.',
      en: 'The document "{{content_title}}" (Code: {{content_code}}) requires your technical compliance audit before publication. Recommended deadline: {{deadline_date}}.',
      ar: 'الوثيقة "{{content_title}}" (الرمز: {{content_code}}) تتطلب تدقيقكم الفني قبل النشر. الموعد الموصى به: {{deadline_date}}.'
    },
    actionLabel: {
      fr: 'Ouvrir le dossier d\'expertise',
      en: 'Open evaluation file',
      ar: 'فتح ملف التقييم'
    }
  },
  {
    id: 'tpl-011',
    code: 'CORRECTIONS_REQUESTED',
    name: 'Modifications demandées par l\'expert',
    category: 'expert_review',
    defaultPriority: 'important',
    isSystemMandatory: false,
    updatedAt: '2026-09-04',
    availableVariables: ['{{author_name}}', '{{content_title}}', '{{expert_name}}', '{{comments_summary}}'],
    subject: {
      fr: 'Modifications requises sur "{{content_title}}" — Rapport d\'expertise',
      en: 'Corrections requested on "{{content_title}}" — Expert report',
      ar: 'تعديلات مطلوبة على "{{content_title}}" — تقرير الخبير'
    },
    title: {
      fr: 'Remarques techniques formulées par {{expert_name}}',
      en: 'Technical comments formulated by {{expert_name}}',
      ar: 'ملاحظات تقنية من الخبير {{expert_name}}'
    },
    body: {
      fr: 'Votre soumission a été examinée. Des ajustements techniques sont nécessaires : {{comments_summary}}. Veuillez mettre à jour la formulation et la soumettre à nouveau.',
      en: 'Your submission has been reviewed. Technical adjustments are required: {{comments_summary}}. Please update and resubmit.',
      ar: 'تمت مراجعة الملف. هناك تعديلات تقنية مطلوبة: {{comments_summary}}. يرجى التحديث وإعادة الإرسال.'
    },
    actionLabel: {
      fr: 'Modifier la formulation',
      en: 'Edit formulation',
      ar: 'تعديل التركيبة'
    }
  },
  {
    id: 'tpl-012',
    code: 'CONTENT_APPROVAL',
    name: 'Validation et certification du contenu',
    category: 'expert_review',
    defaultPriority: 'informational',
    isSystemMandatory: false,
    updatedAt: '2026-09-06',
    availableVariables: ['{{author_name}}', '{{content_title}}', '{{content_code}}', '{{validator_name}}'],
    subject: {
      fr: 'Félicitations : {{content_code}} validé et certifié conforme',
      en: 'Congratulations: {{content_code}} certified and approved',
      ar: 'تهانينا: تمت المصادقة على {{content_code}} واعتمادها'
    },
    title: {
      fr: 'Certification réussie pour {{content_title}}',
      en: 'Certification successful for {{content_title}}',
      ar: 'اعتماد ناجح للتركيبة {{content_title}}'
    },
    body: {
      fr: 'Le comité technique piloté par {{validator_name}} a validé sans réserve l\'ensemble des calculs, des barèmes thermiques et de la conformité réglementaire. Le contenu est prêt pour déploiement public.',
      en: 'The technical committee led by {{validator_name}} approved all calculations, thermal schedules and regulatory compliance without reservation.',
      ar: 'صادقت اللجنة التقنية بقيادة {{validator_name}} على جميع الحسابات والمخططات الحرارية. المحتوى جاهز للنشر.'
    },
    actionLabel: {
      fr: 'Voir le statut de publication',
      en: 'View publishing status',
      ar: 'عرض حالة النشر'
    }
  },
  {
    id: 'tpl-013',
    code: 'PLATFORM_ANNOUNCEMENT',
    name: 'Annonce générale de la plateforme',
    category: 'system_platform',
    defaultPriority: 'informational',
    isSystemMandatory: false,
    updatedAt: '2026-09-08',
    availableVariables: ['{{user_name}}', '{{announcement_title}}', '{{announcement_body}}'],
    subject: {
      fr: 'Nouveauté FORMULAPRO® : {{announcement_title}}',
      en: 'FORMULAPRO® Update: {{announcement_title}}',
      ar: 'جديد FORMULAPRO®: {{announcement_title}}'
    },
    title: {
      fr: '{{announcement_title}}',
      en: '{{announcement_title}}',
      ar: '{{announcement_title}}'
    },
    body: {
      fr: '{{announcement_body}}',
      en: '{{announcement_body}}',
      ar: '{{announcement_body}}'
    },
    actionLabel: {
      fr: 'Découvrir la mise à jour',
      en: 'Discover the update',
      ar: 'اكتشف التحديث'
    }
  },
  {
    id: 'tpl-014',
    code: 'SERVICE_INTERRUPTION',
    name: 'Alerte d\'interruption de service',
    category: 'system_platform',
    defaultPriority: 'critical',
    isSystemMandatory: true,
    updatedAt: '2026-09-01',
    availableVariables: ['{{user_name}}', '{{service_name}}', '{{expected_restoration_time}}'],
    subject: {
      fr: 'URGENT : Incident technique temporaire sur {{service_name}}',
      en: 'URGENT: Temporary technical disruption on {{service_name}}',
      ar: 'عاجل: خلل تقني مؤقت في خدمة {{service_name}}'
    },
    title: {
      fr: 'Interruption non planifiée sur les services FORMULAPRO®',
      en: 'Unplanned interruption on FORMULAPRO® services',
      ar: 'انقطاع غير مخطط له في خدمات FORMULAPRO®'
    },
    body: {
      fr: 'Une dégradation temporaire affecte actuellement {{service_name}}. Nos équipes d\'ingénierie interviennent en priorité. Rétablissement estimé d\'ici {{expected_restoration_time}}.',
      en: 'A temporary disruption currently affects {{service_name}}. Our engineering team is actively investigating. Estimated restoration by {{expected_restoration_time}}.',
      ar: 'هناك خلل مؤقت يؤثر حاليًا على {{service_name}}. فريقنا الهندسي يعمل على الإصلاح. الوقت المتوقع للعودة: {{expected_restoration_time}}.'
    },
    actionLabel: {
      fr: 'Suivre la page de statut en direct',
      en: 'Follow live status page',
      ar: 'متابعة صفحة حالة الخدمة'
    }
  },
  {
    id: 'tpl-015',
    code: 'SERVICE_RESTORED',
    name: 'Rétablissement de service',
    category: 'system_platform',
    defaultPriority: 'informational',
    isSystemMandatory: false,
    updatedAt: '2026-09-01',
    availableVariables: ['{{user_name}}', '{{service_name}}', '{{restoration_timestamp}}'],
    subject: {
      fr: 'Rétablissement confirmé : {{service_name}} est 100% opérationnel',
      en: 'Restored: {{service_name}} is 100% operational',
      ar: 'تم الإصلاح: خدمة {{service_name}} تعمل الآن بشكل كامل'
    },
    title: {
      fr: 'Retour à la normale sur l\'infrastructure',
      en: 'Normal operations resumed',
      ar: 'عودة العمل الطبيعي للبنية التحتية'
    },
    body: {
      fr: 'L\'ensemble des fonctionnalités de {{service_name}} a été pleinement rétabli à {{restoration_timestamp}}. Nous vous remercions pour votre compréhension.',
      en: 'All features of {{service_name}} were fully restored at {{restoration_timestamp}}. Thank you for your patience.',
      ar: 'تم استئناف جميع ميزات {{service_name}} بالكامل في {{restoration_timestamp}}. شكرًا لتفهمكم.'
    },
    actionLabel: {
      fr: 'Accéder à la plateforme',
      en: 'Access platform',
      ar: 'الدخول إلى المنصة'
    }
  }
];

// Initial Targeted Announcements
export const INITIAL_ANNOUNCEMENTS: BroadcastAnnouncement[] = [
  {
    id: 'ann-001',
    title: 'Déploiement du Module de Simulation des Coûts en DH',
    message: 'Tous les abonnés PRO et Entreprise peuvent désormais calculer le coût de revient unitaire (DH/Kg) en injectant les cours actuels des matières premières.',
    category: 'system_platform',
    priority: 'important',
    targetAudience: 'pro',
    channels: 'both',
    status: 'sent',
    sentAt: '2026-09-10T14:30:00Z',
    createdBy: 'Super Administrator',
    actionLabel: 'Découvrir le calculateur de coûts',
    actionUrl: '#tools',
    recipientsCount: 420,
    openRate: 72.4,
    clickRate: 38.1
  },
  {
    id: 'ann-002',
    title: 'Nouvelle Réglementation ONSSA sur les additifs conservateurs',
    message: 'Mise à jour des fiches techniques pour les secteurs Sauces et Produits Carnés suite aux nouvelles directives sur le sorbate de potassium.',
    category: 'content_publishing',
    priority: 'critical',
    targetAudience: 'all',
    channels: 'both',
    status: 'sent',
    sentAt: '2026-09-05T09:00:00Z',
    createdBy: 'Comité Réglementaire',
    actionLabel: 'Lire la synthèse réglementaire',
    actionUrl: '#technical-sheets',
    recipientsCount: 1850,
    openRate: 84.1,
    clickRate: 59.3
  },
  {
    id: 'ann-003',
    title: 'Webinaire R&D : Optimisation du Foisonnement des Glaces',
    message: 'Session live animée par notre expert consultant laitier le jeudi 24 Septembre à 15h00 GMT.',
    category: 'personal_activity',
    priority: 'informational',
    targetAudience: 'sector_dairy',
    channels: 'email',
    scheduledFor: '2026-09-18T10:00:00Z',
    status: 'scheduled',
    createdBy: 'Equipe Marketing & Formation',
    actionLabel: 'Réserver ma place en ligne',
    recipientsCount: 230
  }
];

// Initial Audit Logs
export const INITIAL_AUDIT_LOGS: NotificationAuditLog[] = [
  {
    id: 'aud-001',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    notificationId: 'notif-001',
    event: 'DELIVERED',
    recipient: 'emissaouiaymane@gmail.com',
    channel: 'email',
    status: 'success',
    details: 'Email délivré avec succès via SMTP sécurisé (DMARC/SPF pass).'
  },
  {
    id: 'aud-002',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    notificationId: 'notif-001',
    event: 'SENT_IN_APP',
    recipient: 'Aymane E. (usr-current)',
    channel: 'in_app',
    status: 'success',
    details: 'Notification push in-app injectée dans le centre de notifications.'
  },
  {
    id: 'aud-003',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    notificationId: 'notif-002',
    event: 'DELIVERED',
    recipient: 'm.alami@expert-agro.ma',
    channel: 'email',
    status: 'success',
    details: 'Email d\'assignation technique envoyé avec pièce jointe PDF.'
  },
  {
    id: 'aud-004',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(),
    notificationId: 'notif-003',
    event: 'DELIVERED',
    recipient: 'emissaouiaymane@gmail.com',
    channel: 'email',
    status: 'success',
    details: 'Alerte de sécurité critique expédiée en haute priorité.'
  }
];

// Storage Access Functions
export const loadNotifications = (): NotificationItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (!raw) {
      saveNotifications(INITIAL_NOTIFICATIONS);
      return INITIAL_NOTIFICATIONS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_NOTIFICATIONS;
  }
};

export const saveNotifications = (items: NotificationItem[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save notifications', e);
  }
};

export const loadUserPreferences = (): UserNotificationPreferences => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
    if (!raw) {
      saveUserPreferences(DEFAULT_USER_PREFERENCES);
      return DEFAULT_USER_PREFERENCES;
    }
    return JSON.parse(raw);
  } catch (e) {
    return DEFAULT_USER_PREFERENCES;
  }
};

export const saveUserPreferences = (prefs: UserNotificationPreferences): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(prefs));
  } catch (e) {
    console.error('Failed to save preferences', e);
  }
};

export const loadTemplates = (): NotificationTemplate[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
    if (!raw) {
      saveTemplates(INITIAL_TEMPLATES);
      return INITIAL_TEMPLATES;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_TEMPLATES;
  }
};

export const saveTemplates = (templates: NotificationTemplate[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates));
  } catch (e) {
    console.error('Failed to save templates', e);
  }
};

export const loadAnnouncements = (): BroadcastAnnouncement[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    if (!raw) {
      saveAnnouncements(INITIAL_ANNOUNCEMENTS);
      return INITIAL_ANNOUNCEMENTS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_ANNOUNCEMENTS;
  }
};

export const saveAnnouncements = (announcements: BroadcastAnnouncement[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
  } catch (e) {
    console.error('Failed to save announcements', e);
  }
};

export const loadAuditLogs = (): NotificationAuditLog[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    if (!raw) {
      saveAuditLogs(INITIAL_AUDIT_LOGS);
      return INITIAL_AUDIT_LOGS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_AUDIT_LOGS;
  }
};

export const saveAuditLogs = (logs: NotificationAuditLog[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(logs));
  } catch (e) {
    console.error('Failed to save audit logs', e);
  }
};

export const appendAuditLog = (log: Omit<NotificationAuditLog, 'id' | 'timestamp'>): void => {
  const current = loadAuditLogs();
  const newEntry: NotificationAuditLog = {
    ...log,
    id: `aud-${Date.now()}`,
    timestamp: new Date().toISOString()
  };
  saveAuditLogs([newEntry, ...current]);
};
