import { ContentItem, PublishingAuditEntry, PublishingStatus } from '../types/publishing';
import { INITIAL_PUBLISHING_ITEMS, INITIAL_AUDIT_ENTRIES } from '../data/initialPublishingData';
import { safeLocalStorage } from './storage';

const STORAGE_KEY_ITEMS = 'formulapro_publishing_items_v1';
const STORAGE_KEY_AUDIT = 'formulapro_publishing_audit_v1';

export const loadPublishingItems = (): ContentItem[] => {
  const stored = safeLocalStorage.get<ContentItem[]>(STORAGE_KEY_ITEMS, []);
  if (stored && Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  // Initialize with rich preloaded dataset
  safeLocalStorage.set(STORAGE_KEY_ITEMS, INITIAL_PUBLISHING_ITEMS);
  return INITIAL_PUBLISHING_ITEMS;
};

export const savePublishingItems = (items: ContentItem[]) => {
  safeLocalStorage.set(STORAGE_KEY_ITEMS, items);
};

export const loadAuditEntries = (): PublishingAuditEntry[] => {
  const stored = safeLocalStorage.get<PublishingAuditEntry[]>(STORAGE_KEY_AUDIT, []);
  if (stored && Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  safeLocalStorage.set(STORAGE_KEY_AUDIT, INITIAL_AUDIT_ENTRIES);
  return INITIAL_AUDIT_ENTRIES;
};

export const appendAuditEntry = (entry: Omit<PublishingAuditEntry, 'id' | 'timestamp'>): PublishingAuditEntry => {
  const current = loadAuditEntries();
  const newEntry: PublishingAuditEntry = {
    ...entry,
    id: `aud-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    timestamp: new Date().toISOString()
  };
  const updated = [newEntry, ...current].slice(0, 200); // retain last 200 audits
  safeLocalStorage.set(STORAGE_KEY_AUDIT, updated);
  return newEntry;
};

/**
 * Calculates a rigorous technical completion score (0-100%) and updates quality checklist
 */
export const evaluateContentQuality = (item: ContentItem): { score: number; checklist: ContentItem['qualityChecklist']; issues: string[] } => {
  const issues: string[] = [];
  let score = 0;

  // 1. Basic Metadata (25%)
  if (item.title && item.title.trim().length >= 10) score += 8; else issues.push('Titre incomplet (minimum 10 caractères requis)');
  if (item.shortDescription && item.shortDescription.trim().length >= 20) score += 6; else issues.push('Description courte incomplète');
  if (item.sectorId && item.sectorName) score += 6; else issues.push('Attribution de secteur agroalimentaire manquante');
  if (item.category) score += 5; else issues.push('Catégorie technique manquante');

  // 2. Technical completeness by content type (35%)
  if (item.type === 'formulation') {
    const data = item.formulationData;
    if (data && data.ingredients && data.ingredients.length >= 3) {
      const sumPercentage = data.ingredients.reduce((acc, curr) => acc + (Number(curr.percentage) || 0), 0);
      const isHundred = Math.abs(sumPercentage - 100) < 0.1;
      if (isHundred) {
        score += 15;
      } else {
        issues.push(`La somme des ingrédients doit être de 100.0% (actuellement ${sumPercentage.toFixed(2)}%)`);
        score += 8;
      }
    } else {
      issues.push('La formule doit comporter au moins 3 ingrédients quantifiés');
    }

    if (data && data.processSteps && data.processSteps.length >= 2) {
      score += 12;
      const hasCcp = data.processSteps.some(s => s.ccpHaccpWarning && s.ccpHaccpWarning.trim().length > 0);
      if (hasCcp) score += 8; else issues.push('Aucun point critique CCP / PRPo spécifié dans le procédé');
    } else {
      issues.push('Le procédé de fabrication doit comporter au moins 2 étapes industrielles');
    }
  } else if (item.type === 'guide') {
    const data = item.guideData;
    if (data && data.steps && data.steps.length >= 2) score += 20; else issues.push('Le guide doit détailler au moins 2 étapes opératoires');
    if (data && data.equipment && data.equipment.length > 0) score += 15; else issues.push('Liste d\'équipements industriels manquante');
  } else if (item.type === 'procedure') {
    const data = item.procedureData;
    if (data && data.steps && data.steps.length >= 3) score += 20; else issues.push('La procédure doit comporter au moins 3 actions ordonnées');
    if (data && data.responsibilities && data.responsibilities.length > 0) score += 15; else issues.push('Définition des responsabilités manquante');
  } else {
    // General products / technical sheets / regulatory
    score += 35;
  }

  // 3. Documentation & Verification (25%)
  if (item.attachedFiles && item.attachedFiles.length > 0) {
    score += 15;
  } else {
    issues.push('Aucun document technique ou PDF justificatif attaché');
  }

  if (item.tags && item.tags.length >= 2) {
    score += 10;
  } else {
    issues.push('Au moins 2 mots-clés (tags) industriels requis pour l\'indexation');
  }

  // 4. Expert Review / Approval (15%)
  if (item.status === 'approved' || item.status === 'published' || item.status === 'scheduled') {
    score += 15;
  } else if (item.reviewer) {
    score += 8;
  }

  const normalizedScore = Math.min(100, Math.max(0, score));

  const checklist = {
    dataComplete: normalizedScore >= 75,
    calculationsVerified: item.type !== 'formulation' || (item.formulationData?.ingredients ? Math.abs(item.formulationData.ingredients.reduce((a, b) => a + (Number(b.percentage) || 0), 0) - 100) < 0.1 : false),
    safetyHaccpChecked: item.type !== 'formulation' || (item.formulationData?.processSteps ? item.formulationData.processSteps.some(s => Boolean(s.ccpHaccpWarning)) : false),
    regulationsReferenced: Boolean(item.formulationData?.regulatoryNotes || item.regulatoryData?.standardReference),
    expertApproved: item.status === 'approved' || item.status === 'published' || item.status === 'scheduled',
    documentsAttached: (item.attachedFiles?.length || 0) > 0
  };

  return { score: normalizedScore, checklist, issues };
};
