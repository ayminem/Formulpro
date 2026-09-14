export type NavigationTab = 
  | 'landing'
  | 'dashboard'
  | 'sectors'
  | 'products'
  | 'formulations'
  | 'formulation-detail'
  | 'processes'
  | 'technical-sheets'
  | 'quality-control'
  | 'inventory-management'
  | 'tools'
  | 'documents'
  | 'subscription'
  | 'settings'
  | 'support'
  | 'admin-workflow'
  | 'publishing'
  | 'notifications';

export * from './types/publishing';
export * from './types/notification';
export * from './types/subscription';

export type UserRole = 'visitor' | 'free' | 'essential' | 'pro' | 'enterprise' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  company: string;
  role: UserRole;
  plan: 'free' | 'essential' | 'pro' | 'enterprise';
  planPeriod: 'monthly' | 'yearly';
  renewalDate: string;
  avatarUrl?: string;
  savedFavorites: string[]; // formulation or guide IDs
  personalNotes: Record<string, string>; // resourceId -> user notes
}

export interface Sector {
  id: string;
  number: number;
  name: string;
  productCount: number;
  description: string;
  imageUrl: string;
  subcategories: string[];
  featuredProducts: string[];
  featuredFormulations: string[];
  iconType?: string;
  categoryGroup?: string;
  resourceCount?: number;
  formulationCount?: number;
  guideCount?: number;
  rawIngredientCount?: number;
  techSheetCount?: number;
  qualityResourceCount?: number;
  accessLevel?: 'public' | 'free' | 'essential' | 'pro' | 'enterprise';
  isPopular?: boolean;
  isNew?: boolean;
  status?: 'published' | 'draft' | 'archived';
  order?: number;
}

export interface FormulationIngredient {
  id: string;
  name: string;
  code?: string;
  percentage: number; // e.g. 68.5%
  quantityKg?: number;
  unit?: string;
  functionalRole: string; // e.g. "Phase grasse continue", "Émulsifiant principal"
  minRange?: number;
  maxRange?: number;
  costPerKgDH?: number; // Cost in Dirhams per kg
  isAllergen?: boolean;
  allergenName?: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  duration?: string;
  temperature?: string;
  speedOrShear?: string;
  equipment?: string;
  instructions: string;
  ccpHaccpWarning?: string;
  imageUrl?: string;
}

export interface TechnicalProperties {
  brix?: string;
  ph?: string;
  viscosity?: string;
  density?: string;
  dryMatter?: string;
  fatContent?: string;
  dluo?: string;
  storageTemp?: string;
}

export interface FormulationEquipment {
  name: string;
  function: string;
  capacity?: string;
  optional?: boolean;
}

export interface FormulationQualityCriterion {
  name: string;
  target: string;
  method?: string;
  tolerance?: string;
  status?: 'conforme' | 'valide' | 'requis';
}

export interface FormulationDocument {
  id: string;
  title: string;
  category: 'Guide' | 'Technique' | 'Qualité' | 'Produit' | 'HACCP' | 'Réglementation';
  format: 'PDF' | 'XLSX' | 'DOCX';
  size: string;
  date?: string;
  version?: string;
  isPremium?: boolean;
  thumbnailUrl?: string;
}

export interface FormulationVersionHistory {
  version: string;
  date: string;
  author: string;
  validator: string;
  changes: string;
  status: 'validé' | 'publié' | 'archivé';
}

export interface Formulation {
  id: string;
  code: string;
  title: string;
  sectorId: string;
  sectorName: string;
  category: string;
  subcategory: string;
  description: string;
  objective: string;
  targetYieldBaseKg: number;
  imageUrl?: string;
  properties: TechnicalProperties;
  ingredients: FormulationIngredient[];
  processSteps: ProcessStep[];
  packaging: {
    type: string;
    atmosphere?: string;
    shelfLife: string;
    storageConditions: string;
  };
  qualityCriteria?: FormulationQualityCriterion[];
  haccpPoints?: string[];
  recommendedEquipment?: FormulationEquipment[];
  allergensList?: string[];
  associatedDocuments?: FormulationDocument[];
  versionHistory?: FormulationVersionHistory[];
  regulatoryNotes: string;
  requiredPlan: 'free' | 'essential' | 'pro' | 'enterprise';
  validationStatus: 'draft' | 'under_review' | 'pilot_tested' | 'expert_validated' | 'reference';
  maturityLevel?: 'Niveau A (Référence industrielle)' | 'Niveau B (Testé atelier pilote)' | 'Niveau C (R&D exploratoire)';
  author: string;
  expertValidator?: string;
  expertRegistrationNumber?: string;
  regulatoryReferences?: string[];
  disclaimer?: string;
  revisionDate: string;
  version: string;
  level: 'Débutant' | 'Intermédiaire' | 'Professionnel';
  estimatedPrepTime: string;
  tags: string[];
}

export interface TechnicalGuide {
  id: string;
  title: string;
  category: 'Développement produit' | 'Formulation' | 'Fabrication' | 'Qualité' | 'HACCP & Hygiène' | 'Conditionnement' | 'Réglementation' | 'Industrialisation';
  level: 'Débutant' | 'Intermédiaire' | 'Professionnel';
  readTimeMinutes: number;
  summary: string;
  requiredPlan: 'free' | 'essential' | 'pro';
  chapters: {
    title: string;
    content: string;
    keyPoints?: string[];
    commonMistakes?: string[];
  }[];
  checklist: string[];
  updatedAt: string;
}

export interface TechnicalSheet {
  id: string;
  code: string;
  name: string;
  category: string;
  function: string;
  origin: string;
  casOrInsNumber?: string;
  standardDosage: string;
  regulatoryStatus: string;
  solubility: string;
  phStability: string;
  applications: string[];
  handlingPrecautions: string;
}

export interface QualityControlStandard {
  id: string;
  productType: string;
  parameter: string;
  targetRange: string;
  tolerance: string;
  method: string;
  frequency: string;
  standardReference: string; // Ex: NM 08.0.002 ou Codex Stan
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: 'Paiement et abonnement' | 'Accès à une ressource' | 'Question sur un guide' | 'Erreur technique' | 'Signalement' | 'Commercial';
  resourceCode?: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
  reply?: string;
}

export interface Invoice {
  id: string;
  number: string;
  date: string;
  plan: string;
  interval: 'monthly' | 'yearly';
  amountDH: number;
  taxTVA_DH: number;
  totalTTC_DH: number;
  legalEntity: {
    name: string;
    ice: string;
    ifNumber: string;
    rc: string;
    patente: string;
  };
  status: 'paid' | 'pending' | 'refunded';
  downloadUrl?: string;
  transactionRef?: string;
}

export interface StockMovement {
  id: string;
  stockItemId: string;
  stockItemName: string;
  type: 'ENTRÉE_RÉCEPTION' | 'SORTIE_FABRICATION' | 'AJUSTEMENT_INVENTAIRE' | 'REBUT_QUALITÉ';
  quantityKg: number;
  date: string;
  batchNumber: string;
  productionBatchCode?: string;
  operator: string;
  reason?: string;
}

export interface StockItem {
  id: string;
  code: string;
  name: string;
  category: 'Hydrocolloïde' | 'Matière grasse' | 'Sucre & Édulcorant' | 'Émulsifiant' | 'Arôme & Épice' | 'Conservateur & Acidifiant' | 'Packaging';
  batchNumber: string;
  supplier: string;
  quantityKg: number;
  minThresholdKg: number;
  dluo: string;
  storageCondition: string;
  allergenPresence: string[];
  unitCostDH: number;
  status: 'optimal' | 'warning' | 'critical';
  coaAvailable: boolean;
}

export interface DocumentItem {
  id: string;
  title: string;
  code: string;
  category: 'Fiche Technique' | 'Bordereau de Pesée' | 'Procédé & HACCP' | 'Fiche de Sécurité (FDS)' | 'Certificat d\'Analyse (CoA)';
  format: 'PDF' | 'XLSX';
  size: string;
  date: string;
  version: string;
  status: 'Certifié' | 'En vigueur';
}

