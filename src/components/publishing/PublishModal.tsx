import React, { useState } from 'react';
import { 
  X, 
  Send, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Globe, 
  Lock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { ContentItem } from '../../types/publishing';

interface PublishModalProps {
  item: ContentItem;
  isOpen: boolean;
  onClose: () => void;
  onConfirmPublish: (itemId: string, scheduleDate?: string) => void;
}

export const PublishModal: React.FC<PublishModalProps> = ({
  item,
  isOpen,
  onClose,
  onConfirmPublish
}) => {
  if (!isOpen) return null;

  const [mode, setMode] = useState<'immediate' | 'scheduled'>('immediate');
  const [scheduledDate, setScheduledDate] = useState(() => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    return nextWeek.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
  });

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'immediate') {
      onConfirmPublish(item.id);
    } else {
      onConfirmPublish(item.id, new Date(scheduledDate).toISOString());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#05182d] text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white font-bold shadow-md shadow-emerald-500/20">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                Mise en ligne officielle
              </span>
              <h3 className="text-base font-bold text-white truncate max-w-xs">
                Publication & Déploiement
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

        {/* Form Body */}
        <form onSubmit={handlePublishSubmit} className="p-6 space-y-5">
          
          {/* Item Recap Card */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {item.code}
              </span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Validé par expert</span>
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>Secteur : <strong>{item.sectorName}</strong></span>
              <span>&bull;</span>
              <span>Accès : <strong className="uppercase">{item.accessLevel}</strong></span>
              <span>&bull;</span>
              <span>Version : <strong>{item.version}</strong></span>
            </div>
          </div>

          {/* Mode Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 block">
              Planification de la publication <span className="text-rose-500">*</span>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode('immediate')}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  mode === 'immediate'
                    ? 'border-[#0066cc] bg-blue-50/50 text-[#0066cc] ring-2 ring-[#0066cc]/20'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Globe className="w-4 h-4" />
                  <span className="text-xs font-bold">Immédiate</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Visible en temps réel sur la plateforme pour les abonnés éligibles.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('scheduled')}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  mode === 'scheduled'
                    ? 'border-[#0066cc] bg-blue-50/50 text-[#0066cc] ring-2 ring-[#0066cc]/20'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-bold">Programmée</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Déploiement automatique à une date et heure futures spécifiées.
                </p>
              </button>
            </div>
          </div>

          {/* Scheduled Date Picker */}
          {mode === 'scheduled' && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 animate-in fade-in">
              <label className="text-xs font-bold text-slate-700 block flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#0066cc]" />
                <span>Date et Heure de mise en ligne programmée</span>
              </label>
              <input
                type="datetime-local"
                value={scheduledDate}
                onChange={e => setScheduledDate(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
              />
              <p className="text-[10px] text-slate-400">
                Le contenu restera en état "Programmé" jusqu'à l'échéance puis passera en "Publié".
              </p>
            </div>
          )}

          {/* Access Rules Notice */}
          <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-xl text-xs text-blue-800 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Visibilité garantie par les règles d'abonnement</span>
            </div>
            <p className="text-[11px] text-blue-700 pl-5">
              Ce contenu sera automatiquement synchronisé avec le catalogue public et protégé selon le niveau <strong>{item.accessLevel.toUpperCase()}</strong>.
            </p>
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-md shadow-emerald-600/20 flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{mode === 'immediate' ? 'Confirmer la publication' : 'Enregistrer la programmation'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
