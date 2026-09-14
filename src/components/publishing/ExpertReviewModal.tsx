import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  MessageSquare, 
  Check, 
  ThumbsDown, 
  FileCheck, 
  Award,
  UserCheck,
  Scale,
  Sparkles
} from 'lucide-react';
import { ContentItem } from '../../types/publishing';

interface ExpertReviewModalProps {
  item: ContentItem;
  isOpen: boolean;
  currentUser: { name: string; email: string; role: string };
  onClose: () => void;
  onApprove: (itemId: string, comment: string) => void;
  onRequestChanges: (itemId: string, comment: string) => void;
  onReject: (itemId: string, comment: string) => void;
}

export const ExpertReviewModal: React.FC<ExpertReviewModalProps> = ({
  item,
  isOpen,
  currentUser,
  onClose,
  onApprove,
  onRequestChanges,
  onReject
}) => {
  if (!isOpen) return null;

  const [commentText, setCommentText] = useState('');
  const [checkCalculations, setCheckCalculations] = useState(true);
  const [checkHaccp, setCheckHaccp] = useState(true);
  const [checkRegulatory, setCheckRegulatory] = useState(true);
  const [checkAllergens, setCheckAllergens] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const handleApproveAction = () => {
    if (!checkCalculations || !checkHaccp || !checkRegulatory || !checkAllergens) {
      setErrorMsg('Veuillez cocher tous les points de vérification technique pour certifier le contenu.');
      return;
    }
    onApprove(item.id, commentText || 'Contenu validé sans réserve par l\'expert agroalimentaire.');
  };

  const handleRequestChangesAction = () => {
    if (!commentText.trim()) {
      setErrorMsg('Veuillez formuler des remarques détaillées pour guider l\'auteur dans ses corrections.');
      return;
    }
    onRequestChanges(item.id, commentText);
  };

  const handleRejectAction = () => {
    if (!commentText.trim()) {
      setErrorMsg('Veuillez préciser le motif réglementaire ou technique du rejet.');
      return;
    }
    onReject(item.id, commentText);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#05182d] text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                Revue Scientifique & Validation Experte
              </span>
              <h3 className="text-base font-bold text-white truncate max-w-md">
                {item.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Summary Card */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {item.code}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Soumis par {item.author.name} ({item.author.role})
              </span>
            </div>
            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              {item.shortDescription}
            </p>
          </div>

          {/* Verification Checklist */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-[#0066cc]" />
              <span>Contrôles d'intégrité & Sécurité Sanitaire</span>
            </h4>

            <div className="space-y-2 bg-white border border-slate-200 rounded-xl p-3.5">
              <label className="flex items-start gap-3 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={checkCalculations}
                  onChange={e => setCheckCalculations(e.target.checked)}
                  className="mt-0.5 rounded text-[#0066cc]"
                />
                <div>
                  <span className="font-bold text-slate-800">Conformité de la recette et des calculs</span>
                  <p className="text-slate-500 text-[11px]">Pourcentages, matières sèches, brix et ratio HLB vérifiés.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={checkHaccp}
                  onChange={e => setCheckHaccp(e.target.checked)}
                  className="mt-0.5 rounded text-[#0066cc]"
                />
                <div>
                  <span className="font-bold text-slate-800">Validation des barèmes thermiques & CCP HACCP</span>
                  <p className="text-slate-500 text-[11px]">Les seuils critiques (température/temps/pH) garantissent la stabilité microbiologique.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={checkRegulatory}
                  onChange={e => setCheckRegulatory(e.target.checked)}
                  className="mt-0.5 rounded text-[#0066cc]"
                />
                <div>
                  <span className="font-bold text-slate-800">Conformité réglementaire (ONSSA / Codex)</span>
                  <p className="text-slate-500 text-[11px]">Doses maximales d'additifs conformes aux arrêtés ministériels et Codex CXS 192-1995.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={checkAllergens}
                  onChange={e => setCheckAllergens(e.target.checked)}
                  className="mt-0.5 rounded text-[#0066cc]"
                />
                <div>
                  <span className="font-bold text-slate-800">Déclaration rigoureuse des allergènes majeurs</span>
                  <p className="text-slate-500 text-[11px]">Tous les allergènes à déclaration obligatoire sont correctement étiquetés.</p>
                </div>
              </label>
            </div>
          </div>

          {/* Expert Comments Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#0066cc]" />
                <span>Rapport d'expertise / Avis motivé</span>
              </span>
              <span className="text-[11px] font-normal text-slate-400">Visible par l'auteur et dans l'historique</span>
            </label>
            <textarea
              rows={3}
              value={commentText}
              onChange={e => {
                setCommentText(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
              placeholder="Indiquez vos remarques techniques, recommandations ou motifs de correction..."
            />
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl"
          >
            Fermer
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={handleRejectAction}
              className="px-3.5 py-2 text-xs font-bold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center gap-1"
            >
              <ThumbsDown className="w-3.5 h-3.5" />
              <span>Rejeter</span>
            </button>

            <button
              type="button"
              onClick={handleRequestChangesAction}
              className="px-3.5 py-2 text-xs font-bold text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl transition-colors flex items-center gap-1"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Demander des corrections</span>
            </button>

            <button
              type="button"
              onClick={handleApproveAction}
              className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors flex items-center gap-1.5 shadow-md shadow-emerald-600/20"
            >
              <Check className="w-4 h-4" />
              <span>Certifier & Approuver</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
