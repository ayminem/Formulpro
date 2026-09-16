export type ContentType = 
  | 'sector'
  | 'formulation'
  | 'guide'
  | 'procedure'
  | 'product_ingredient'
  | 'technical_sheet'
  | 'regulatory_resource';

export type PublishingStatus = 
  | 'draft'
  | 'in_review'
  | 'changes_requested'
  | 'approved'
  | 'scheduled'
  | 'published'
  | 'unpublished'
  | 'archived'
  | 'rejected';

export type AccessLevel = 
  | 'public'
  | 'free'
  | 'essential'
  | 'pro'
  | 'enterprise'
  | 'internal';

export type PublishingRole = 
  | 'admin'
  | 'editor'
  | 'reviewer'
  | 'publisher'
  | 'subscriber';

export type ValidationMaturity = 
  | 'theoretical'
  | 'pilot_tested'
  | 'industrial_validated';

export interface ContentAuthor {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface ContentReviewer {
  id: string;
  name: string;
  title: string;
  registrationNumber?: string;
  institution?: string;
}

export interface ReviewComment {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  createdAt: string;
  comment: string;
  type: 'correction' | 'approval' | 'rejection' | 'observation';
  resolved?: boolean;
}

export interface ContentRevision {
  version: string;
  createdAt: string;
  author: string;
  summary: string;
  status: PublishingStatus;
  dataSnapshot?: string; // serialized JSON
}

export interface AttachedFile {
  id: string;
  name: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX' | 'IMAGE';
  sizeFormatted: string;
  url?: string;
  category: 'Fiche Technique' | 'Certificat' | 'FDS' | 'Protocole' | 'Autre';
  uploadedAt: string;
}

export interface QualityChecklist {
  dataComplete: boolean;
  calculationsVerified: boolean;
  safetyHaccpChecked: boolean;
  regulationsReferenced: boolean;
  expertApproved: boolean;
  documentsAttached: boolean;
}

export interface SEOMetadata {
  metaTitle?: string;
  metaDescription?: string;
  slug: string;
  keywords?: string[];
  canonicalUrl?: string;
}

// Universal Content Item Model
export interface ContentItem {
  id: string;
  code: string;
  type: ContentType;
  title: string;
  subtitle?: string;
  sectorId: string;
  sectorName: string;
  category: string;
  subcategory?: string;
  shortDescription: string;
  fullDescription: string;
  coverImageUrl?: string;
  
  // Status & Access
  status: PublishingStatus;
  accessLevel: AccessLevel;
  version: string;
  maturity: ValidationMaturity; // distinguishes theoretical vs pilot vs industrial
  
  // People & Dates
  author: ContentAuthor;
  reviewer?: ContentReviewer;
  publisher?: { name: string; date: string };
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
  reviewedAt?: string;
  publishedAt?: string;
  scheduledFor?: string; // ISO date string for future scheduled publication
  
  // Technical Data (type-specific payloads stored flexibly)
  formulationData?: {
    targetYieldBaseKg: number;
    properties: {
      brix?: string;
      ph?: string;
      viscosity?: string;
      density?: string;
      dryMatter?: string;
      dluo?: string;
      storageTemp?: string;
    };
    ingredients: Array<{
      id: string;
      name: string;
      percentage: number;
      functionalRole: string;
      minRange?: number;
      maxRange?: number;
      costPerKgDH?: number;
      allergen?: boolean;
    }>;
    processSteps: Array<{
      stepNumber: number;
      title: string;
      duration?: string;
      temperature?: string;
      speedOrShear?: string;
      equipment?: string;
      instructions: string;
      ccpHaccpWarning?: string;
    }>;
    packaging: {
      type: string;
      atmosphere?: string;
      shelfLife: string;
      storageConditions: string;
    };
    regulatoryNotes: string;
    allergens: string[];
  };

  guideData?: {
    level: 'Débutant' | 'Intermédiaire' | 'Professionnel';
    readTimeMinutes: number;
    introduction: string;
    requiredMaterials: string[];
    equipment: string[];
    steps: Array<{
      stepNumber: number;
      title: string;
      content: string;
      keyPoints?: string[];
    }>;
    ccpChecks: string[];
    commonErrors: string[];
    troubleshooting: Array<{ problem: string; solution: string }>;
    safetyNotes: string;
  };

  procedureData?: {
    procedureType: 'Production' | 'Contrôle Qualité' | 'Nettoyage & Désinfection (NEP/CIP)' | 'Conditionnement' | 'Stockage & Manutention';
    scope: string;
    responsibilities: string[];
    frequency: string;
    steps: Array<{
      order: number;
      action: string;
      operator: string;
      criticalLimits?: string;
      recordForm?: string;
    }>;
    recordsRequired: string[];
  };

  productData?: {
    casOrInsNumber?: string;
    function: string;
    origin: string;
    standardDosage: string;
    solubility: string;
    applications: string[];
    supplier?: string;
  };

  regulatoryData?: {
    standardReference: string; // e.g. NM 08.0.002 or Codex CXS 192-1995
    jurisdiction: 'Maroc (ONSSA/IMANOR)' | 'International (Codex)' | 'Union Européenne (EFSA)';
    legalScope: string;
    mandatoryRequirements: string[];
    officialSourceUrl?: string;
  };

  // Workflow & Revisions
  reviewComments: ReviewComment[];
  revisions: ContentRevision[];
  qualityChecklist: QualityChecklist;
  completionScore: number; // 0 to 100%
  attachedFiles: AttachedFile[];
  seo: SEOMetadata;
  tags: string[];
  
  // Analytics
  viewCount?: number;
  downloadCount?: number;
  saveCount?: number;
}

export interface PublishingFilter {
  searchQuery: string;
  contentType: 'all' | ContentType;
  status: 'all' | PublishingStatus;
  accessLevel: 'all' | AccessLevel;
  sectorId: string;
  sortBy: 'recent' | 'title' | 'score' | 'version';
}

export interface PublishingAuditEntry {
  id: string;
  timestamp: string;
  action: 'CREATE' | 'SUBMIT' | 'REVIEW_COMMENT' | 'APPROVE' | 'REJECT' | 'PUBLISH' | 'SCHEDULE' | 'UNPUBLISH' | 'ARCHIVE' | 'ROLLBACK';
  contentId: string;
  contentCode: string;
  contentTitle: string;
  contentType: ContentType;
  userName: string;
  userRole: string;
  details: string;
}
