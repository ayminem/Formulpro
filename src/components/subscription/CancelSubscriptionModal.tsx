import React, { useState } from 'react';
import { 
  X, 
  AlertTriangle, 
  Calendar, 
  ShieldAlert, 
  ArrowRight, 
  Check, 
  HelpCircle,
  Clock
} from 'lucide-react';
import { UserProfile } from '../../types';

interface CancelSubscriptionModalProps {
  user: UserProfile;
  onClose: () => void;
  onConfirmCancel: (reason: string, immediate: boolean) => void;
}

export const CancelSubscriptionModal: React.FC<CancelSubscriptionModalProps> = ({
  user,
  onClose,
  onConfirmCancel,
}) => {
  const [reason, setReason] = useState('Projet R&D temporairement suspendu');
  const [cancelType, setCancelType] = useState<'period_end' | 'immediate'>('period_end');
  const [understoodLoss, setUnderstoodLoss] = useState(false);

  const expirationDate = user.renewalDate || '12 Mars 2026';

  const handleConfirm = () => {
    onConfirmCancel(reason, cancelType === 'immediate');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Résilier mon abonnement FORMULAPRO®</h3>
              <p className="text-xs text-slate-500">Plan actuel : <strong className="capitalize text-slate-700">{user.plan}</strong></p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Warning Impact Box */}
        <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-2xl space-y-2 text-xs text-amber-900">
          <div className="font-bold flex items-center gap-1.5 text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Conséquences sur vos accès industriels :</span>
          </div>
          <ul className="space-y-1 text-amber-900/90 pl-5 list-disc">
            <li>Perte des accès aux recettes et formulations complètes de Niveau A/B.</li>
            <li>Désactivation des calculateurs industriels avancés (barèmes thermiques F0, simulateurs de coûts).</li>
            <li>Suspension des téléchargements de fiches techniques et fiches de fabrication d'atelier.</li>
            <li>Vos notes et favoris resteront enregistrés et seront réactivés lors de votre réabonnement.</li>
          </ul>
        </div>

        {/* Cancellation Timing Choices */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-slate-700 block">Date d'effet de la résiliation :</span>
          
          <label className={`p-3.5 rounded-xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
            cancelType === 'period_end' ? 'border-[#0066cc] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
          }`}>
            <input
              type="radio"
              name="cancel_type"
              checked={cancelType === 'period_end'}
              onChange={() => setCancelType('period_end')}
              className="mt-0.5 text-[#0066cc]"
            />
            <div className="space-y-0.5 text-xs">
              <p className="font-bold text-slate-900">À la fin de la période payée (Recommandé)</p>
              <p className="text-slate-500">
                Vous conservez l'accès intégral à toutes vos ressources jusqu'au <strong>{expirationDate}</strong>. Aucun prélèvement futur ne sera effectué.
              </p>
            </div>
          </label>

          <label className={`p-3.5 rounded-xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
            cancelType === 'immediate' ? 'border-rose-500 bg-rose-50/20' : 'border-slate-200 hover:border-slate-300'
          }`}>
            <input
              type="radio"
              name="cancel_type"
              checked={cancelType === 'immediate'}
              onChange={() => setCancelType('immediate')}
              className="mt-0.5 text-rose-600"
            />
            <div className="space-y-0.5 text-xs">
              <p className="font-bold text-slate-900">Résiliation immédiate</p>
              <p className="text-slate-500">
                Vos accès premium sont coupés immédiatement dès confirmation.
              </p>
            </div>
          </label>
        </div>

        {/* Reason Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Pourriez-vous nous indiquer la raison principale ?</label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
          >
            <option value="Projet R&D temporairement suspendu">Projet R&D temporairement suspendu</option>
            <option value="Tarif trop élevé pour mon activité actuelle">Tarif trop élevé pour mon activité actuelle</option>
            <option value="Besoin ponctuel terminé">Besoin ponctuel terminé</option>
            <option value="Fonctionnalité recherchée manquante">Fonctionnalité recherchée manquante</option>
            <option value="Autre raison">Autre raison</option>
          </select>
        </div>

        {/* Checkbox confirmation */}
        <div>
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 font-medium">
            <input
              type="checkbox"
              checked={understoodLoss}
              onChange={(e) => setUnderstoodLoss(e.target.checked)}
              className="rounded text-rose-600 focus:ring-rose-500"
            />
            <span>Je confirme vouloir résilier mon abonnement et renoncer à mes privilèges.</span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
          >
            Conserver mon abonnement
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={!understoodLoss}
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirmer la résiliation
          </button>
        </div>

      </div>
    </div>
  );
};
