import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Layers, 
  Sliders, 
  FileText, 
  BookOpen, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  Edit3, 
  History, 
  Send, 
  Archive, 
  Calendar, 
  BarChart3, 
  Lock, 
  Unlock, 
  ChevronRight, 
  ArrowUpDown, 
  Sparkles, 
  RefreshCw, 
  Download, 
  Share2, 
  Award, 
  FileSpreadsheet,
  Package,
  Globe,
  Tag,
  AlertCircle
} from 'lucide-react';
import { 
  ContentItem, 
  ContentType, 
  PublishingStatus, 
  AccessLevel, 
  PublishingRole,
  PublishingFilter,
  PublishingAuditEntry 
} from '../../types/publishing';
import { Sector, Formulation } from '../../types';
import { 
  loadPublishingItems, 
  savePublishingItems, 
  loadAuditEntries, 
  appendAuditEntry,
  evaluateContentQuality 
} from '../../utils/publishingStorage';
import { ContentEditorModal } from './ContentEditorModal';
import { ExpertReviewModal } from './ExpertReviewModal';
import { PublishModal } from './PublishModal';
import { VersionHistoryModal } from './VersionHistoryModal';

interface PublishingCenterProps {
  sectors: Sector[];
  onSelectFormulation?: (formulation: Formulation) => void;
  onSelectSector?: (sector: Sector) => void;
}

export const PublishingCenter: React.FC<PublishingCenterProps> = ({
  sectors,
  onSelectFormulation,
  onSelectSector
}) => {
  // Persistence state
  const [items, setItems] = useState<ContentItem[]>(() => loadPublishingItems());
  const [audits, setAudits] = useState<PublishingAuditEntry[]>(() => loadAuditEntries());

  // Active Tab
  const [activeMainTab, setActiveMainTab] = useState<'library' | 'review_queue' | 'scheduled' | 'analytics' | 'audit'>('library');

  // Simulated User Role for Testing RBAC
  const [currentRole, setCurrentRole] = useState<PublishingRole>('admin');
  const currentUser = useMemo(() => {
    switch (currentRole) {
      case 'reviewer':
        return { name: 'Pr. M. Alami', email: 'm.alami@expert-agro.ma', role: 'Expert Reviewer' };
      case 'editor':
        return { name: 'Sofia Mansouri', email: 's.mansouri@dairy-tech.ma', role: 'Content Editor' };
      case 'publisher':
        return { name: 'Karim Naciri', email: 'k.naciri@formulapro.ma', role: 'Publisher' };
      case 'subscriber':
        return { name: 'Abonné Pro', email: 'pro@industriel.ma', role: 'Subscriber' };
      default:
        return { name: 'Admin FORMULAPRO®', email: 'admin@formulapro.ma', role: 'Super Administrator' };
    }
  }, [currentRole]);

  // Filters State
  const [filters, setFilters] = useState<PublishingFilter>({
    searchQuery: '',
    contentType: 'all',
    status: 'all',
    accessLevel: 'all',
    sectorId: 'all',
    sortBy: 'recent'
  });

  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  // Modals state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null);

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewingItem, setReviewingItem] = useState<ContentItem | null>(null);

  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [publishingItem, setPublishingItem] = useState<ContentItem | null>(null);

  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [historyItem, setHistoryItem] = useState<ContentItem | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Sync with storage on items change
  const updateItems = (newItems: ContentItem[]) => {
    setItems(newItems);
    savePublishingItems(newItems);
  };

  // Refresh audit logs
  const refreshAudits = () => {
    setAudits(loadAuditEntries());
  };

  // KPI Calculations
  const stats = useMemo(() => {
    const total = items.length;
    const published = items.filter(i => i.status === 'published').length;
    const inReview = items.filter(i => i.status === 'in_review' || i.status === 'changes_requested').length;
    const scheduled = items.filter(i => i.status === 'scheduled').length;
    const drafts = items.filter(i => i.status === 'draft').length;
    const avgScore = Math.round(items.reduce((acc, curr) => acc + (curr.completionScore || 0), 0) / (total || 1));

    return { total, published, inReview, scheduled, drafts, avgScore };
  }, [items]);

  // Filtered & Sorted items
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Search
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matches = 
          item.title.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.tags?.some(t => t.toLowerCase().includes(q));
        if (!matches) return false;
      }

      // Content Type
      if (filters.contentType !== 'all' && item.type !== filters.contentType) {
        return false;
      }

      // Status
      if (filters.status !== 'all' && item.status !== filters.status) {
        return false;
      }

      // Access Level
      if (filters.accessLevel !== 'all' && item.accessLevel !== filters.accessLevel) {
        return false;
      }

      // Sector
      if (filters.sectorId !== 'all' && item.sectorId !== filters.sectorId) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'recent') {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
      if (filters.sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      if (filters.sortBy === 'score') {
        return (b.completionScore || 0) - (a.completionScore || 0);
      }
      return 0;
    });
  }, [items, filters]);

  // Review Queue items
  const reviewQueueItems = useMemo(() => {
    return items.filter(i => i.status === 'in_review' || i.status === 'changes_requested');
  }, [items]);

  // Scheduled items
  const scheduledItems = useMemo(() => {
    return items.filter(i => i.status === 'scheduled');
  }, [items]);

  // Handlers for Editor Modal
  const handleSaveDraft = (item: ContentItem) => {
    const existingIndex = items.findIndex(i => i.id === item.id);
    let updated: ContentItem[];
    if (existingIndex >= 0) {
      updated = [...items];
      updated[existingIndex] = item;
    } else {
      updated = [item, ...items];
    }
    updateItems(updated);
    appendAuditEntry({
      action: 'CREATE',
      contentId: item.id,
      contentCode: item.code,
      contentTitle: item.title,
      contentType: item.type,
      userName: currentUser.name,
      userRole: currentUser.role,
      details: `Brouillon sauvegardé (v${item.version}). Score de complétion : ${item.completionScore}%.`
    });
    refreshAudits();
    setEditorOpen(false);
    showToast(`Brouillon "${item.title}" enregistré.`);
  };

  const handleSubmitForReview = (item: ContentItem) => {
    const existingIndex = items.findIndex(i => i.id === item.id);
    const itemWithStatus: ContentItem = {
      ...item,
      status: 'in_review',
      submittedAt: new Date().toISOString()
    };
    let updated: ContentItem[];
    if (existingIndex >= 0) {
      updated = [...items];
      updated[existingIndex] = itemWithStatus;
    } else {
      updated = [itemWithStatus, ...items];
    }
    updateItems(updated);
    appendAuditEntry({
      action: 'SUBMIT',
      contentId: item.id,
      contentCode: item.code,
      contentTitle: item.title,
      contentType: item.type,
      userName: currentUser.name,
      userRole: currentUser.role,
      details: `Soumission officielle pour examen scientifique et validation experte.`
    });
    refreshAudits();
    setEditorOpen(false);
    showToast(`Contenu "${item.title}" soumis avec succès pour revue experte.`);
  };

  // Handlers for Review Modal
  const handleApproveContent = (itemId: string, comment: string) => {
    const target = items.find(i => i.id === itemId);
    if (!target) return;

    const newComment = {
      id: `comm-${Date.now()}`,
      authorId: 'rev-current',
      authorName: currentUser.name,
      authorRole: currentUser.role,
      createdAt: new Date().toISOString(),
      comment,
      type: 'approval' as const,
      resolved: true
    };

    const updated = items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          status: 'approved' as PublishingStatus,
          reviewedAt: new Date().toISOString(),
          reviewer: {
            id: 'rev-01',
            name: currentUser.name,
            title: currentUser.role,
            institution: 'Comité de Validation FORMULAPRO®'
          },
          reviewComments: [newComment, ...(item.reviewComments || [])],
          qualityChecklist: {
            ...item.qualityChecklist,
            expertApproved: true
          }
        };
      }
      return item;
    });

    updateItems(updated);
    appendAuditEntry({
      action: 'APPROVE',
      contentId: target.id,
      contentCode: target.code,
      contentTitle: target.title,
      contentType: target.type,
      userName: currentUser.name,
      userRole: currentUser.role,
      details: `Approbation certifiée : ${comment}`
    });
    refreshAudits();
    setReviewModalOpen(false);
    showToast(`Contenu "${target.title}" certifié et approuvé.`);
  };

  const handleRequestChanges = (itemId: string, comment: string) => {
    const target = items.find(i => i.id === itemId);
    if (!target) return;

    const newComment = {
      id: `comm-${Date.now()}`,
      authorId: 'rev-current',
      authorName: currentUser.name,
      authorRole: currentUser.role,
      createdAt: new Date().toISOString(),
      comment,
      type: 'correction' as const,
      resolved: false
    };

    const updated = items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          status: 'changes_requested' as PublishingStatus,
          reviewComments: [newComment, ...(item.reviewComments || [])]
        };
      }
      return item;
    });

    updateItems(updated);
    appendAuditEntry({
      action: 'REVIEW_COMMENT',
      contentId: target.id,
      contentCode: target.code,
      contentTitle: target.title,
      contentType: target.type,
      userName: currentUser.name,
      userRole: currentUser.role,
      details: `Modifications requises : ${comment}`
    });
    refreshAudits();
    setReviewModalOpen(false);
    showToast(`Modifications demandées pour "${target.title}". L'auteur a été notifié.`);
  };

  const handleRejectContent = (itemId: string, comment: string) => {
    const target = items.find(i => i.id === itemId);
    if (!target) return;

    const newComment = {
      id: `comm-${Date.now()}`,
      authorId: 'rev-current',
      authorName: currentUser.name,
      authorRole: currentUser.role,
      createdAt: new Date().toISOString(),
      comment,
      type: 'rejection' as const,
      resolved: false
    };

    const updated = items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          status: 'rejected' as PublishingStatus,
          reviewComments: [newComment, ...(item.reviewComments || [])]
        };
      }
      return item;
    });

    updateItems(updated);
    appendAuditEntry({
      action: 'REJECT',
      contentId: target.id,
      contentCode: target.code,
      contentTitle: target.title,
      contentType: target.type,
      userName: currentUser.name,
      userRole: currentUser.role,
      details: `Rejet du contenu : ${comment}`
    });
    refreshAudits();
    setReviewModalOpen(false);
    showToast(`Contenu "${target.title}" rejeté.`);
  };

  // Handlers for Publishing & Scheduling
  const handleConfirmPublish = (itemId: string, scheduleDate?: string) => {
    const target = items.find(i => i.id === itemId);
    if (!target) return;

    const isScheduled = Boolean(scheduleDate);

    const updated = items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          status: (isScheduled ? 'scheduled' : 'published') as PublishingStatus,
          publishedAt: isScheduled ? undefined : new Date().toISOString(),
          scheduledFor: scheduleDate,
          publisher: {
            name: currentUser.name,
            date: new Date().toISOString().split('T')[0]
          }
        };
      }
      return item;
    });

    updateItems(updated);
    appendAuditEntry({
      action: isScheduled ? 'SCHEDULE' : 'PUBLISH',
      contentId: target.id,
      contentCode: target.code,
      contentTitle: target.title,
      contentType: target.type,
      userName: currentUser.name,
      userRole: currentUser.role,
      details: isScheduled
        ? `Publication programmée pour le ${new Date(scheduleDate!).toLocaleString('fr-FR')}.`
        : `Publication en ligne immédiate au niveau d'accès ${target.accessLevel.toUpperCase()}.`
    });
    refreshAudits();
    setPublishModalOpen(false);
    showToast(isScheduled ? `Publication de "${target.title}" programmée.` : `"${target.title}" est maintenant en ligne !`);
  };

  // Unpublish / Archive handler
  const handleStatusChange = (itemId: string, newStatus: PublishingStatus) => {
    const target = items.find(i => i.id === itemId);
    if (!target) return;

    const updated = items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          status: newStatus
        };
      }
      return item;
    });

    updateItems(updated);
    appendAuditEntry({
      action: newStatus === 'archived' ? 'ARCHIVE' : 'UNPUBLISH',
      contentId: target.id,
      contentCode: target.code,
      contentTitle: target.title,
      contentType: target.type,
      userName: currentUser.name,
      userRole: currentUser.role,
      details: `Changement d'état : passage en "${newStatus}".`
    });
    refreshAudits();
    showToast(`Contenu "${target.title}" basculé en ${newStatus}.`);
  };

  // Restore revision handler
  const handleRestoreVersion = (itemId: string, version: string) => {
    const target = items.find(i => i.id === itemId);
    if (!target) return;

    const updated = items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          version,
          updatedAt: new Date().toISOString()
        };
      }
      return item;
    });

    updateItems(updated);
    appendAuditEntry({
      action: 'ROLLBACK',
      contentId: target.id,
      contentCode: target.code,
      contentTitle: target.title,
      contentType: target.type,
      userName: currentUser.name,
      userRole: currentUser.role,
      details: `Restauration de la révision antérieure v${version}.`
    });
    refreshAudits();
    setHistoryModalOpen(false);
    showToast(`Restauration de la version v${version} appliquée.`);
  };

  // Quick helper to render status badges
  const renderStatusBadge = (status: PublishingStatus) => {
    switch (status) {
      case 'published':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Publié</span>
          </span>
        );
      case 'in_review':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 animate-pulse">
            <Clock className="w-3 h-3 text-amber-600" />
            <span>En revue experte</span>
          </span>
        );
      case 'changes_requested':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
            <AlertTriangle className="w-3 h-3 text-orange-600" />
            <span>Modifications demandées</span>
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
            <ShieldCheck className="w-3 h-3 text-blue-600" />
            <span>Approuvé (Prêt à publier)</span>
          </span>
        );
      case 'scheduled':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
            <Calendar className="w-3 h-3 text-purple-600" />
            <span>Programmé</span>
          </span>
        );
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            <Edit3 className="w-3 h-3 text-slate-500" />
            <span>Brouillon</span>
          </span>
        );
      case 'archived':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-600">
            <Archive className="w-3 h-3 text-slate-500" />
            <span>Archivé</span>
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
            <AlertCircle className="w-3 h-3 text-rose-600" />
            <span>Rejeté</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            <span>{status}</span>
          </span>
        );
    }
  };

  const renderAccessBadge = (level: AccessLevel) => {
    switch (level) {
      case 'public':
        return <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">Public</span>;
      case 'free':
        return <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">Gratuit</span>;
      case 'essential':
        return <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">Essentiel</span>;
      case 'pro':
        return <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">Pro</span>;
      case 'enterprise':
        return <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">Entreprise</span>;
      case 'internal':
        return <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Interne</span>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Toast alert notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-[#05182d] text-white px-4 py-3 rounded-xl shadow-2xl border border-cyan-500/30 flex items-center gap-3 animate-in slide-in-from-top-4">
          <Sparkles className="w-4 h-4 text-[#00b4d8]" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Top Banner: Central Management System Header */}
      <div className="bg-gradient-to-r from-[#05182d] via-[#092b4f] to-[#0c3e6d] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-96 opacity-10 pointer-events-none flex items-center justify-center">
          <Layers className="w-80 h-80 text-white" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-cyan-500/20 text-[#00b4d8] border border-cyan-400/30">
                Système Centralisé de Publication
              </span>
              <span className="text-xs text-slate-300 font-mono">
                FORMULAPRO® CMS v2.4
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Gestion du Cycle de Vie des Contenus
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Créez, éditez, examinez, certifiez, programmez et publiez l'ensemble des 7 types de ressources techniques agroalimentaires avec contrôle rigoureux des accès par abonnement.
            </p>
          </div>

          {/* Action & RBAC Persona Switcher */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            
            {/* RBAC Role Selector */}
            <div className="bg-white/10 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/15 flex items-center gap-2 text-xs">
              <span className="text-slate-300 font-medium">Rôle actif :</span>
              <select
                value={currentRole}
                onChange={e => setCurrentRole(e.target.value as PublishingRole)}
                className="bg-transparent text-white font-bold focus:outline-hidden cursor-pointer"
              >
                <option value="admin" className="text-slate-900">Administrateur</option>
                <option value="editor" className="text-slate-900">Éditeur / Formulateur</option>
                <option value="reviewer" className="text-slate-900">Expert Valideur</option>
                <option value="publisher" className="text-slate-900">Responsable Publication</option>
                <option value="subscriber" className="text-slate-900">Abonné (Lecture seule)</option>
              </select>
            </div>

            {/* Create Content Action Button */}
            {(currentRole === 'admin' || currentRole === 'editor') && (
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setEditorOpen(true);
                }}
                className="px-4 py-2 bg-gradient-to-r from-[#00b4d8] to-[#0077b6] hover:from-[#0096c7] hover:to-[#023e8a] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition-all hover:scale-102 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Nouveau contenu</span>
              </button>
            )}
          </div>
        </div>

        {/* 6 Key Performance Metric Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-6 border-t border-white/10 text-xs">
          <div className="bg-white/5 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
            <span className="text-slate-300 block text-[10px] uppercase font-semibold">Total Ressources</span>
            <span className="text-lg font-black text-white">{stats.total}</span>
          </div>

          <div className="bg-white/5 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
            <span className="text-emerald-300 block text-[10px] uppercase font-semibold">Publiées en ligne</span>
            <span className="text-lg font-black text-emerald-400">{stats.published}</span>
          </div>

          <div className="bg-white/5 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
            <span className="text-amber-300 block text-[10px] uppercase font-semibold">En revue experte</span>
            <span className="text-lg font-black text-amber-400">{stats.inReview}</span>
          </div>

          <div className="bg-white/5 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
            <span className="text-purple-300 block text-[10px] uppercase font-semibold">Programmées</span>
            <span className="text-lg font-black text-purple-400">{stats.scheduled}</span>
          </div>

          <div className="bg-white/5 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Brouillons actifs</span>
            <span className="text-lg font-black text-slate-300">{stats.drafts}</span>
          </div>

          <div className="bg-white/5 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
            <span className="text-[#00b4d8] block text-[10px] uppercase font-semibold">Complétion moy.</span>
            <span className="text-lg font-black text-[#00b4d8]">{stats.avgScore}%</span>
          </div>
        </div>

      </div>

      {/* Main Tab Navigation */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 rounded-xl shadow-2xs">
        <div className="flex items-center gap-2 overflow-x-auto text-xs font-bold text-slate-600">
          <button
            type="button"
            onClick={() => setActiveMainTab('library')}
            className={`py-3.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeMainTab === 'library' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Bibliothèque centrale ({filteredItems.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMainTab('review_queue')}
            className={`py-3.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeMainTab === 'review_queue' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4 text-amber-500" />
            <span>File de validation experte ({reviewQueueItems.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMainTab('scheduled')}
            className={`py-3.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeMainTab === 'scheduled' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4 text-purple-500" />
            <span>Publications programmées ({scheduledItems.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMainTab('analytics')}
            className={`py-3.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeMainTab === 'analytics' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-emerald-500" />
            <span>Analytique éditoriale</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMainTab('audit')}
            className={`py-3.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeMainTab === 'audit' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <History className="w-4 h-4 text-slate-500" />
            <span>Journal d'audit & Traçabilité</span>
          </button>
        </div>

        {/* View mode toggle (Table / Grid) */}
        {activeMainTab === 'library' && (
          <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded text-xs font-semibold ${
                viewMode === 'table' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Vue Tableau détaillé"
            >
              <FileSpreadsheet className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded text-xs font-semibold ${
                viewMode === 'grid' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Vue Grille de fiches"
            >
              <Package className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* VIEW 1: CENTRAL CONTENT LIBRARY */}
      {activeMainTab === 'library' && (
        <div className="space-y-4">
          
          {/* Multifunctional Filter Toolbar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              
              {/* Search Bar */}
              <div className="sm:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filters.searchQuery}
                  onChange={e => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                  placeholder="Rechercher par titre, code (FP-...), ingrédient ou mot-clé..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                />
              </div>

              {/* Type Filter */}
              <div className="sm:col-span-3">
                <select
                  value={filters.contentType}
                  onChange={e => setFilters(prev => ({ ...prev, contentType: e.target.value as any }))}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0066cc]"
                >
                  <option value="all">Tous les types de contenu (7)</option>
                  <option value="formulation">Formulations</option>
                  <option value="guide">Guides usine</option>
                  <option value="procedure">Procédures standardisées</option>
                  <option value="product_ingredient">Matières & Ingrédients</option>
                  <option value="technical_sheet">Fiches techniques</option>
                  <option value="regulatory_resource">Réglementation & Normes</option>
                  <option value="sector">Secteurs industriels</option>
                </select>
              </div>

              {/* Status Filter */}
              <div className="sm:col-span-2">
                <select
                  value={filters.status}
                  onChange={e => setFilters(prev => ({ ...prev, status: e.target.value as any }))}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0066cc]"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="published">Publiés</option>
                  <option value="in_review">En revue</option>
                  <option value="changes_requested">Modif. demandées</option>
                  <option value="approved">Approuvés</option>
                  <option value="scheduled">Programmés</option>
                  <option value="draft">Brouillons</option>
                  <option value="archived">Archivés</option>
                  <option value="rejected">Rejetés</option>
                </select>
              </div>

              {/* Access Tier Filter */}
              <div className="sm:col-span-2">
                <select
                  value={filters.accessLevel}
                  onChange={e => setFilters(prev => ({ ...prev, accessLevel: e.target.value as any }))}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0066cc]"
                >
                  <option value="all">Tous les accès</option>
                  <option value="public">Public</option>
                  <option value="free">Gratuit</option>
                  <option value="essential">Essentiel</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Entreprise</option>
                </select>
              </div>

            </div>

            {/* Quick Filter Tags by Agro Sector */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-1 text-[11px] font-semibold text-slate-500">
              <span className="text-slate-400 shrink-0">Secteur :</span>
              <button
                type="button"
                onClick={() => setFilters(prev => ({ ...prev, sectorId: 'all' }))}
                className={`px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap ${
                  filters.sectorId === 'all' ? 'bg-[#0066cc] text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                Tous les secteurs
              </button>
              {sectors.map(s => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setFilters(prev => ({ ...prev, sectorId: s.id }))}
                  className={`px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap ${
                    filters.sectorId === s.id ? 'bg-[#0066cc] text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results Display */}
          {filteredItems.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Aucun contenu trouvé</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Aucun document ne correspond à vos filtres de recherche. Essayez de réinitialiser les critères.
              </p>
              <button
                type="button"
                onClick={() => setFilters({
                  searchQuery: '',
                  contentType: 'all',
                  status: 'all',
                  accessLevel: 'all',
                  sectorId: 'all',
                  sortBy: 'recent'
                })}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : viewMode === 'table' ? (
            
            /* Detailed Table View */
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Ressource / Code</th>
                      <th className="py-3 px-3">Type & Secteur</th>
                      <th className="py-3 px-3">Statut Workflow</th>
                      <th className="py-3 px-3 text-center">Accès</th>
                      <th className="py-3 px-3 text-center">Qualité QA</th>
                      <th className="py-3 px-3">Dernière mise à jour</th>
                      <th className="py-3 px-4 text-right">Actions Équipe</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {filteredItems.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                        
                        {/* Title & Code */}
                        <td className="py-3 px-4 max-w-sm">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="font-mono text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                              {item.code}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">v{item.version}</span>
                          </div>
                          <div className="font-bold text-slate-900 line-clamp-1 hover:text-[#0066cc] cursor-pointer"
                               onClick={() => {
                                 setEditingItem(item);
                                 setEditorOpen(true);
                               }}>
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {item.shortDescription}
                          </div>
                        </td>

                        {/* Type & Sector */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="block font-semibold text-slate-800 capitalize">
                            {item.type.replace('_', ' ')}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {item.sectorName}
                          </span>
                        </td>

                        {/* Workflow Status */}
                        <td className="py-3 px-3 whitespace-nowrap">
                          {renderStatusBadge(item.status)}
                          {item.status === 'scheduled' && item.scheduledFor && (
                            <span className="block text-[10px] text-purple-600 font-semibold mt-0.5">
                              {new Date(item.scheduledFor).toLocaleDateString('fr-FR')}
                            </span>
                          )}
                        </td>

                        {/* Subscription Tier */}
                        <td className="py-3 px-3 text-center whitespace-nowrap">
                          {renderAccessBadge(item.accessLevel)}
                        </td>

                        {/* Quality Score */}
                        <td className="py-3 px-3 text-center whitespace-nowrap">
                          <span className={`inline-block font-mono font-bold text-xs px-2 py-0.5 rounded-full ${
                            (item.completionScore || 0) >= 90 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            (item.completionScore || 0) >= 70 ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                            'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {item.completionScore || 0}%
                          </span>
                        </td>

                        {/* Updated Info */}
                        <td className="py-3 px-3 whitespace-nowrap text-slate-500 text-[11px]">
                          <div>{new Date(item.updatedAt).toLocaleDateString('fr-FR')}</div>
                          <div className="text-[10px] text-slate-400 truncate max-w-[110px]">{item.author.name}</div>
                        </td>

                        {/* Actions */}
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1">
                            
                            {/* Review Action (if pending and reviewer/admin) */}
                            {(item.status === 'in_review' || item.status === 'changes_requested') && (currentRole === 'admin' || currentRole === 'reviewer') && (
                              <button
                                type="button"
                                onClick={() => {
                                  setReviewingItem(item);
                                  setReviewModalOpen(true);
                                }}
                                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 shadow-2xs"
                                title="Examiner et certifier"
                              >
                                <Award className="w-3 h-3" />
                                <span>Examiner</span>
                              </button>
                            )}

                            {/* Publish Action (if approved or draft and publisher/admin) */}
                            {(item.status === 'approved' || item.status === 'draft') && (currentRole === 'admin' || currentRole === 'publisher') && (
                              <button
                                type="button"
                                onClick={() => {
                                  setPublishingItem(item);
                                  setPublishModalOpen(true);
                                }}
                                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 shadow-2xs"
                                title="Publier en ligne"
                              >
                                <Send className="w-3 h-3" />
                                <span>Publier</span>
                              </button>
                            )}

                            {/* Unpublish Action (if published) */}
                            {item.status === 'published' && (currentRole === 'admin' || currentRole === 'publisher') && (
                              <button
                                type="button"
                                onClick={() => handleStatusChange(item.id, 'unpublished')}
                                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold text-[10px]"
                                title="Retirer de la mise en ligne"
                              >
                                Dépublier
                              </button>
                            )}

                            {/* Edit Action */}
                            {(currentRole === 'admin' || currentRole === 'editor') && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingItem(item);
                                  setEditorOpen(true);
                                }}
                                className="p-1.5 text-slate-500 hover:text-[#0066cc] hover:bg-slate-100 rounded-lg"
                                title="Modifier"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {/* Version History Action */}
                            <button
                              type="button"
                              onClick={() => {
                                setHistoryItem(item);
                                setHistoryModalOpen(true);
                              }}
                              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
                              title="Historique des versions & Rollback"
                            >
                              <History className="w-3.5 h-3.5" />
                            </button>

                            {/* Preview / View in Formulation Page if formulation */}
                            {item.type === 'formulation' && onSelectFormulation && (
                              <button
                                type="button"
                                onClick={() => {
                                  // Navigate to dedicated full formulation page
                                  window.location.hash = `formulation-${item.code.toLowerCase()}`;
                                }}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                                title="Consulter la fiche page complète"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                            )}

                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          ) : (

            /* Grid Card View */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map(item => (
                <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between hover:border-blue-300 transition-all">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {item.code}
                      </span>
                      {renderStatusBadge(item.status)}
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {item.type} &bull; {item.sectorName}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 line-clamp-2 mt-0.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                        {item.shortDescription}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                      <span>Accès : {renderAccessBadge(item.accessLevel)}</span>
                      <span>Complétion : <strong className="font-mono text-blue-700">{item.completionScore}%</strong></span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">v{item.version} &bull; {new Date(item.updatedAt).toLocaleDateString('fr-FR')}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingItem(item);
                        setEditorOpen(true);
                      }}
                      className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors"
                    >
                      Détails
                    </button>
                  </div>
                </div>
              ))}
            </div>

          )}

        </div>
      )}

      {/* VIEW 2: EXPERT REVIEW QUEUE */}
      {activeMainTab === 'review_queue' && (
        <div className="space-y-4">
          <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-white font-bold shadow-md shadow-amber-500/20">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-amber-950">File d'Attente d'Examen Scientifique & Qualité</h3>
                <p className="text-xs text-amber-800">
                  {reviewQueueItems.length} ressource(s) en attente de vérification par un expert ou auditeur certifié.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {reviewQueueItems.map(item => (
              <div key={item.id} className="p-5 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {item.code}
                    </span>
                    {renderStatusBadge(item.status)}
                    <span className="text-xs text-slate-400">&bull;</span>
                    <span className="text-xs font-semibold text-slate-600">{item.sectorName}</span>
                  </div>

                  <span className="text-xs text-slate-400">
                    Soumis le {item.submittedAt ? new Date(item.submittedAt).toLocaleString('fr-FR') : 'Récemment'}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-900">{item.title}</h4>
                  <p className="text-xs text-slate-600 mt-1">{item.shortDescription}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block">Auteur</span>
                    <span className="font-bold text-slate-800">{item.author.name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block">Maturité R&D</span>
                    <span className="font-bold text-slate-800 capitalize">{item.maturity.replace('_', ' ')}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block">Complétion QA</span>
                    <span className="font-bold text-blue-700 font-mono">{item.completionScore}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block">Documents joints</span>
                    <span className="font-bold text-slate-800">{item.attachedFiles?.length || 0} fichier(s)</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(item);
                      setEditorOpen(true);
                    }}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                  >
                    Voir le contenu
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReviewingItem(item);
                      setReviewModalOpen(true);
                    }}
                    className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-amber-500/20"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Lancer la revue experte</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 3: SCHEDULED PUBLICATIONS */}
      {activeMainTab === 'scheduled' && (
        <div className="space-y-4">
          <div className="p-4 bg-purple-50/70 border border-purple-200 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold shadow-md shadow-purple-600/20">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-purple-950">Calendrier de Déploiement & Programmation</h3>
                <p className="text-xs text-purple-800">
                  {scheduledItems.length} publication(s) automatisée(s) en attente de déploiement à une date fixée.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {scheduledItems.map(item => (
              <div key={item.id} className="p-5 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {item.code}
                  </span>
                  <span className="text-xs font-bold text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Prévu le {item.scheduledFor ? new Date(item.scheduledFor).toLocaleDateString('fr-FR') : 'Date future'}</span>
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{item.shortDescription}</p>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span>Accès : <strong className="uppercase">{item.accessLevel}</strong></span>
                  <button
                    type="button"
                    onClick={() => handleConfirmPublish(item.id)}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    Publier immédiatement
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 4: PUBLISHING ANALYTICS */}
      {activeMainTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Distribution by Content Type */}
            <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Répartition par Type de Contenu
              </h4>
              <div className="space-y-2">
                {[
                  { type: 'formulation', label: 'Formulations', count: items.filter(i => i.type === 'formulation').length, color: 'bg-blue-600' },
                  { type: 'guide', label: 'Guides de Fabrication', count: items.filter(i => i.type === 'guide').length, color: 'bg-emerald-600' },
                  { type: 'procedure', label: 'Procédures Opérationnelles', count: items.filter(i => i.type === 'procedure').length, color: 'bg-cyan-600' },
                  { type: 'product_ingredient', label: 'Ingrédients & Additifs', count: items.filter(i => i.type === 'product_ingredient').length, color: 'bg-purple-600' },
                  { type: 'technical_sheet', label: 'Fiches Techniques', count: items.filter(i => i.type === 'technical_sheet').length, color: 'bg-amber-600' },
                  { type: 'regulatory_resource', label: 'Ressources Réglementaires', count: items.filter(i => i.type === 'regulatory_resource').length, color: 'bg-rose-600' }
                ].map((row, idx) => (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-700">{row.label}</span>
                      <span className="font-mono font-bold text-slate-900">{row.count} ({Math.round((row.count / items.length) * 100)}%)</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color}`} style={{ width: `${(row.count / items.length) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Access Tier Distribution */}
            <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Couverture des Niveaux d'Abonnement
              </h4>
              <div className="space-y-2">
                {[
                  { label: 'Public & Découverte', count: items.filter(i => i.accessLevel === 'public').length, color: 'bg-emerald-500' },
                  { label: 'Compte Gratuit', count: items.filter(i => i.accessLevel === 'free').length, color: 'bg-sky-500' },
                  { label: 'Forfait Essentiel', count: items.filter(i => i.accessLevel === 'essential').length, color: 'bg-blue-600' },
                  { label: 'Forfait Professionnel', count: items.filter(i => i.accessLevel === 'pro').length, color: 'bg-indigo-600' },
                  { label: 'Offre Entreprise', count: items.filter(i => i.accessLevel === 'enterprise').length, color: 'bg-purple-600' }
                ].map((row, idx) => (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-700">{row.label}</span>
                      <span className="font-mono font-bold text-slate-900">{row.count}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color}`} style={{ width: `${(row.count / items.length) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Highlights */}
            <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Indicateurs de Performance Éditoriale
              </h4>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-500 block text-[10px]">Délai moyen de validation R&D</span>
                  <span className="text-base font-black text-slate-900">4.2 jours</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-500 block text-[10px]">Taux d'approbation au premier tour</span>
                  <span className="text-base font-black text-emerald-600">78%</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-500 block text-[10px]">Total consultations membres</span>
                  <span className="text-base font-black text-blue-600">14 280 vues</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* VIEW 5: AUDIT LOG & SECURITY TRAIL */}
      {activeMainTab === 'audit' && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white font-bold">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Registre d'Audit & Traçabilité Opérationnelle</h3>
                <p className="text-xs text-slate-500">
                  Historique immuable de chaque création, soumission, révision, approbation, publication et restauration.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Date & Heure</th>
                  <th className="py-3 px-3">Action</th>
                  <th className="py-3 px-3">Ressource Concernée</th>
                  <th className="py-3 px-3">Utilisateur Responsable</th>
                  <th className="py-3 px-4">Détails de l'opération</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {audits.map(entry => (
                  <tr key={entry.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                      {new Date(entry.timestamp).toLocaleString('fr-FR')}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        entry.action === 'PUBLISH' ? 'bg-emerald-100 text-emerald-800' :
                        entry.action === 'APPROVE' ? 'bg-blue-100 text-blue-800' :
                        entry.action === 'SCHEDULE' ? 'bg-purple-100 text-purple-800' :
                        entry.action === 'SUBMIT' ? 'bg-amber-100 text-amber-800' :
                        entry.action === 'ROLLBACK' ? 'bg-rose-100 text-rose-800' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {entry.action}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 max-w-xs">
                      <span className="font-mono text-[10px] font-bold text-blue-700 block">{entry.contentCode}</span>
                      <span className="font-medium text-slate-800 line-clamp-1">{entry.contentTitle}</span>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="font-bold text-slate-800 block">{entry.userName}</span>
                      <span className="text-[10px] text-slate-400">{entry.userRole}</span>
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 text-[11px] leading-relaxed">
                      {entry.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL 1: CONTENT EDITOR */}
      {editorOpen && (
        <ContentEditorModal
          initialItem={editingItem}
          sectors={sectors}
          currentUser={currentUser}
          isOpen={editorOpen}
          onClose={() => {
            setEditorOpen(false);
            setEditingItem(null);
          }}
          onSaveDraft={handleSaveDraft}
          onSubmitForReview={handleSubmitForReview}
        />
      )}

      {/* MODAL 2: EXPERT REVIEW */}
      {reviewModalOpen && reviewingItem && (
        <ExpertReviewModal
          item={reviewingItem}
          isOpen={reviewModalOpen}
          currentUser={currentUser}
          onClose={() => {
            setReviewModalOpen(false);
            setReviewingItem(null);
          }}
          onApprove={handleApproveContent}
          onRequestChanges={handleRequestChanges}
          onReject={handleRejectContent}
        />
      )}

      {/* MODAL 3: PUBLICATION & SCHEDULING */}
      {publishModalOpen && publishingItem && (
        <PublishModal
          item={publishingItem}
          isOpen={publishModalOpen}
          onClose={() => {
            setPublishModalOpen(false);
            setPublishingItem(null);
          }}
          onConfirmPublish={handleConfirmPublish}
        />
      )}

      {/* MODAL 4: VERSION HISTORY & ROLLBACK */}
      {historyModalOpen && historyItem && (
        <VersionHistoryModal
          item={historyItem}
          isOpen={historyModalOpen}
          onClose={() => {
            setHistoryModalOpen(false);
            setHistoryItem(null);
          }}
          onRestoreVersion={handleRestoreVersion}
        />
      )}

    </div>
  );
};
