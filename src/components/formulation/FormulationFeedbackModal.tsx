import React, { useState } from 'react';
import { 
  X, 
  AlertCircle, 
  Send, 
  CheckCircle2, 
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { Formulation } from '../../types';

interface FormulationFeedbackModalProps {
  formulation: Formulation;
  onClose: () => void;
}

export const FormulationFeedbackModal: React.FC<FormulationFeedbackModalProps> = ({
  formulation,
  onClose,
}) => {
  const [category, setCategory] = useState('dosage');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [priority, setPriority] = useState('normal');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6">
        
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Signaler une anomalie R&D</h3>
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

        {isSubmitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Signalement transmis avec succès</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Notre comité technique d'ingénieurs agroalimentaires va analyser votre remarque et réviser la fiche sous 24h.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-700">
            
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">Catégorie de l'observation :</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-[#0066cc]"
              >
                <option value="dosage">Erreur de dosage ou équilibre centésimal</option>
                <option value="process">Incohérence dans le barème du procédé (T° / Temps)</option>
                <option value="params">Paramètre physico-chimique erroné (pH, Brix, viscosité)</option>
                <option value="regulatory">Réglementation ou allergène non mentionné</option>
                <option value="other">Autre suggestion d'amélioration technique</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">Description détaillée :</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Précisez l'étape, l'ingrédient ou la valeur concernée avec vos observations de terrain..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#0066cc]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-800">Niveau de criticité :</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-[#0066cc]"
                >
                  <option value="low">Faible (coquille / remarque)</option>
                  <option value="normal">Moyen (optimisation de rendement)</option>
                  <option value="high">Critique (sécurité sanitaire / CCP)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-800">Votre adresse email :</label>
                <input
                  type="email"
                  placeholder="nom@entreprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#0066cc]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] flex items-center gap-1.5 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Envoyer au comité R&D</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
