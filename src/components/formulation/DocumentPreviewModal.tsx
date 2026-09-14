import React from 'react';
import { 
  X, 
  Download, 
  FileText, 
  Check, 
  Lock, 
  ShieldCheck, 
  Printer, 
  ExternalLink 
} from 'lucide-react';
import { Formulation } from '../../types';

interface DocumentPreviewModalProps {
  document: any;
  formulation: Formulation;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  document,
  formulation,
  onClose,
  onDownloadPdf,
}) => {
  if (!document) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0066cc] bg-blue-50 px-2 py-0.5 rounded">
                {document.category || 'Document technique'}
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">{document.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Thumbnail Preview Banner */}
        <div className="relative rounded-2xl overflow-hidden h-48 bg-slate-100 border border-slate-200">
          <img 
            src={document.thumbnailUrl || 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=600&q=80'} 
            alt={document.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
            <div className="text-white text-xs space-y-0.5">
              <p className="font-bold">{formulation.title} ({formulation.code})</p>
              <p className="text-[11px] text-slate-300">Format : {document.format || 'PDF'} &bull; Taille : {document.size || '2,4 Mo'}</p>
            </div>
          </div>
        </div>

        {/* Description & Technical Summary */}
        <div className="space-y-3 text-xs text-slate-600">
          <p className="leading-relaxed">
            {document.description || 'Ce document contient les instructions opératoires détaillées, les schémas techniques de chaîne de production et les barèmes de contrôle qualité certifiés par FORMULAPRO®.'}
          </p>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-500">Statut de conformité réglementaire :</span>
            <span className="font-bold text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Certifié conforme ONSSA / Codex
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            Fermer
          </button>
          
          <button
            onClick={() => {
              onDownloadPdf();
              onClose();
            }}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] transition-colors flex items-center gap-2 shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger le document complet ({document.size || 'PDF'})</span>
          </button>
        </div>

      </div>
    </div>
  );
};
