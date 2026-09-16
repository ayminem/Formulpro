import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  FlaskConical, 
  Clock, 
  Gauge, 
  ShieldCheck, 
  FileText, 
  BookOpen, 
  Calculator, 
  Crown, 
  Bookmark, 
  Share2, 
  Download, 
  Check, 
  AlertCircle 
} from 'lucide-react';
import { Formulation, Sector, UserProfile, NavigationTab, FormulationIngredient } from '../types';
import { FormulationHeader } from './formulation/FormulationHeader';
import { OverviewTab } from './formulation/OverviewTab';
import { IngredientsTab } from './formulation/IngredientsTab';
import { ProcessTab } from './formulation/ProcessTab';
import { TechnicalParamsTab } from './formulation/TechnicalParamsTab';
import { QualitySecurityTab } from './formulation/QualitySecurityTab';
import { DocumentsTab } from './formulation/DocumentsTab';
import { SimilarResourcesTab } from './formulation/SimilarResourcesTab';
import { FormulationPdfModal } from './formulation/FormulationPdfModal';
import { FormulationFeedbackModal } from './formulation/FormulationFeedbackModal';
import { FormulationVersionModal } from './formulation/FormulationVersionModal';
import { DocumentPreviewModal } from './formulation/DocumentPreviewModal';

interface FormulationPageViewProps {
  formulation: Formulation;
  allFormulations: Formulation[];
  sectors: Sector[];
  user: UserProfile;
  onBack: () => void;
  onSelectFormulation: (formulation: Formulation) => void;
  onOpenCalculator: (formulation: Formulation) => void;
  onToggleFavorite: (id: string) => void;
  onSavePersonalNote: (id: string, note: string) => void;
  onAskQuestion: (formulation: Formulation) => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export type FormulationSubTab = 
  | 'overview' 
  | 'recipe' 
  | 'process' 
  | 'technical' 
  | 'quality' 
  | 'documents' 
  | 'similar';

export const FormulationPageView: React.FC<FormulationPageViewProps> = ({
  formulation,
  allFormulations,
  sectors,
  user,
  onBack,
  onSelectFormulation,
  onOpenCalculator,
  onToggleFavorite,
  onSavePersonalNote,
  onAskQuestion,
  onNavigateTab,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<FormulationSubTab>('overview');
  const [copiedLink, setCopiedLink] = useState(false);
  
  // Modals state
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showVersionModal, setShowVersionModal] = useState(false);
  const [selectedDocForPreview, setSelectedDocForPreview] = useState<any | null>(null);
  
  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isFavorite = user.savedFavorites.includes(formulation.id);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}#formulation-${formulation.id}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    showToast('Lien de la formulation copié dans le presse-papier !');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleToggleFavoriteWithToast = () => {
    onToggleFavorite(formulation.id);
    showToast(isFavorite ? 'Retiré de vos favoris' : 'Ajouté à vos favoris');
  };

  const handleSaveDraftVersion = (updatedIngredients: FormulationIngredient[]) => {
    showToast('Version de travail sauvegardée en brouillon local');
  };

  // 7 Tabs configuration matching Section 3 and design mockups
  const SUB_TABS: { key: FormulationSubTab; label: string; icon: React.ElementType }[] = [
    { key: 'overview', label: "Vue d'ensemble", icon: Layers },
    { key: 'recipe', label: 'Ingrédients', icon: FlaskConical },
    { key: 'process', label: 'Processus de fabrication', icon: Clock },
    { key: 'technical', label: 'Paramètres techniques', icon: Gauge },
    { key: 'quality', label: 'Qualité & Sécurité', icon: ShieldCheck },
    { key: 'documents', label: 'Documents', icon: FileText },
    { key: 'similar', label: 'Ressources similaires', icon: BookOpen },
  ];

  return (
    <div id="formulation-page-root" className="space-y-6 pb-12 max-w-7xl mx-auto">
      
      {/* 1. TOAST NOTIFICATION POPUP */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 2. EN-TÊTE ET IDENTIFICATION DE LA FORMULATION (Section 2 & Screenshot) */}
      <FormulationHeader
        formulation={formulation}
        isFavorite={isFavorite}
        copiedLink={copiedLink}
        onBack={onBack}
        onNavigateTab={onNavigateTab}
        onToggleFavorite={handleToggleFavoriteWithToast}
        onShare={handleShare}
        onOpenPdfModal={() => setShowPdfModal(true)}
        onOpenReportModal={() => setShowFeedbackModal(true)}
        onOpenVersionModal={() => setShowVersionModal(true)}
      />

      {/* 3. NAVIGATION PAR ONGLETS (Section 3 & Screenshot) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-1.5 shadow-2xs">
        <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth" aria-label="Navigation des onglets">
          {SUB_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.key;

            return (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveSubTab(tab.key);
                  window.scrollTo({ top: 220, behavior: 'smooth' });
                }}
                className={`py-2.5 px-3.5 sm:px-4 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all shrink-0 ${
                  isActive
                    ? 'bg-[#0066cc] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* 4. ACTIVE SUB-TAB CONTENT VIEW */}
      <div>
        {/* Tab 1: Vue d'ensemble */}
        {activeSubTab === 'overview' && (
          <OverviewTab
            formulation={formulation}
            onOpenCalculator={() => onOpenCalculator(formulation)}
            onNavigateTab={onNavigateTab}
            onSelectSubTab={(tabKey) => setActiveSubTab(tabKey as FormulationSubTab)}
            onOpenPdfModal={() => setShowPdfModal(true)}
            onSelectDocument={(doc) => setSelectedDocForPreview(doc)}
          />
        )}

        {/* Tab 2: Ingrédients & Composition */}
        {activeSubTab === 'recipe' && (
          <IngredientsTab
            formulation={formulation}
            onOpenCalculator={() => onOpenCalculator(formulation)}
            onSaveNewVersion={handleSaveDraftVersion}
          />
        )}

        {/* Tab 3: Processus de fabrication */}
        {activeSubTab === 'process' && (
          <ProcessTab formulation={formulation} />
        )}

        {/* Tab 4: Paramètres techniques */}
        {activeSubTab === 'technical' && (
          <TechnicalParamsTab formulation={formulation} />
        )}

        {/* Tab 5: Qualité & Sécurité */}
        {activeSubTab === 'quality' && (
          <QualitySecurityTab formulation={formulation} />
        )}

        {/* Tab 6: Documents */}
        {activeSubTab === 'documents' && (
          <DocumentsTab
            formulation={formulation}
            onOpenPdfModal={() => setShowPdfModal(true)}
            onSelectDocument={(doc) => setSelectedDocForPreview(doc)}
          />
        )}

        {/* Tab 7: Ressources similaires */}
        {activeSubTab === 'similar' && (
          <SimilarResourcesTab
            formulation={formulation}
            allFormulations={allFormulations}
            sectors={sectors}
            onSelectFormulation={onSelectFormulation}
            onOpenCalculator={() => onOpenCalculator(formulation)}
            onNavigateTab={onNavigateTab}
          />
        )}
      </div>

      {/* 5. MODALS & POPUPS */}
      
      {/* PDF Export & Printable Sheet Modal */}
      {showPdfModal && (
        <FormulationPdfModal
          formulation={formulation}
          onClose={() => setShowPdfModal(false)}
        />
      )}

      {/* Feedback & Error Reporting Modal */}
      {showFeedbackModal && (
        <FormulationFeedbackModal
          formulation={formulation}
          onClose={() => setShowFeedbackModal(false)}
        />
      )}

      {/* Version History & Changelog Modal */}
      {showVersionModal && (
        <FormulationVersionModal
          formulation={formulation}
          onClose={() => setShowVersionModal(false)}
        />
      )}

      {/* Document Quick Preview Modal */}
      {selectedDocForPreview && (
        <DocumentPreviewModal
          document={selectedDocForPreview}
          formulation={formulation}
          onClose={() => setSelectedDocForPreview(null)}
          onDownloadPdf={() => setShowPdfModal(true)}
        />
      )}

    </div>
  );
};
