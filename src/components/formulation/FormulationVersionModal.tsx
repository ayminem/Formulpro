import React from 'react';
import { 
  X, 
  Clock, 
  GitCommit, 
  CheckCircle2, 
  User, 
  Calendar, 
  Tag, 
  ArrowRight,
  ShieldCheck 
} from 'lucide-react';
import { Formulation } from '../../types';

interface FormulationVersionModalProps {
  formulation: Formulation;
  onClose: () => void;
}

export const FormulationVersionModal: React.FC<FormulationVersionModalProps> = ({
  formulation,
  onClose,
}) => {
  const versions = formulation.versionHistory || [
    {
      version: formulation.version || '2.1',
      date: formulation.revisionDate || '12 Janvier 2026',
      author: formulation.author || 'Dr. K. Benjelloun',
      validator: 'Comité Scientifique FORMULAPRO®',
      changeSummary: 'Optimisation du barème de pasteurisation (85°C - 15 min) et ajout de la matrice microbiologique conforme NM 08.4.015.',
      isCurrent: true,
    },
    {
      version: '2.0',
      date: '18 Septembre 2025',
      author: 'Ing. S. Mansouri',
      validator: 'Dr. K. Benjelloun',
      changeSummary: 'Ajustement de la teneur en matière grasse (3,5%) et validation du seuil d\'extrait sec à 13,0%.',
      isCurrent: false,
    },
    {
      version: '1.0',
      date: '10 Janvier 2025',
      author: 'Laboratoire R&D Agro',
      validator: 'Ing. S. Mansouri',
      changeSummary: 'Création initiale de la fiche recette pilote pour ligne de production industrielle standard.',
      isCurrent: false,
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Historique des versions & Traçabilité R&D</h3>
              <p className="text-xs text-slate-500 font-mono">{formulation.code} &bull; {formulation.title}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Timeline of versions */}
        <div className="space-y-4">
          {versions.map((ver, idx) => (
            <div 
              key={idx}
              className={`p-4 rounded-2xl border transition-all space-y-2.5 ${
                ver.isCurrent 
                  ? 'bg-blue-50/40 border-blue-200 shadow-2xs' 
                  : 'bg-slate-50 border-slate-200/80'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-black font-mono ${
                    ver.isCurrent ? 'bg-[#0066cc] text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    v{ver.version}
                  </span>
                  {ver.isCurrent && (
                    <span className="text-[10px] font-bold text-[#0066cc] bg-blue-100/80 px-2 py-0.5 rounded-full">
                      Version active en production
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  {ver.date}
                </span>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {ver.changeSummary}
              </p>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/50">
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3 text-slate-400" />
                  <span>Rédacteur : <strong>{ver.author}</strong></span>
                </div>
                {ver.validator && (
                  <div className="flex items-center gap-1 text-emerald-700 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Validé par : {ver.validator}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800"
          >
            Fermer
          </button>
        </div>

      </div>
    </div>
  );
};
