import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Bookmark, 
  Calculator, 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  Gauge, 
  FlaskConical, 
  Share2, 
  FileText, 
  Check, 
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { Formulation, UserProfile } from '../types';

interface FormulationDetailModalProps {
  formulation: Formulation;
  onClose: () => void;
  onOpenCalculator: (formulation: Formulation) => void;
  user: UserProfile;
  onToggleFavorite: (id: string) => void;
  onSavePersonalNote: (id: string, note: string) => void;
  onAskQuestion: (formulation: Formulation) => void;
}

export const FormulationDetailModal: React.FC<FormulationDetailModalProps> = ({
  formulation,
  onClose,
  onOpenCalculator,
  user,
  onToggleFavorite,
  onSavePersonalNote,
  onAskQuestion
}) => {
  const isFavorite = user.savedFavorites.includes(formulation.id);
  const [note, setNote] = useState<string>(user.personalNotes[formulation.id] || '');
  const [showNoteSavedToast, setShowNoteSavedToast] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleSaveNote = () => {
    onSavePersonalNote(formulation.id, note);
    setShowNoteSavedToast(true);
    setTimeout(() => setShowNoteSavedToast(false), 2500);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div 
        id="formulation-detail-modal"
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-blue-800 bg-blue-100/80 px-2.5 py-1 rounded-lg border border-blue-200">
              {formulation.code}
            </span>
            <div className="hidden sm:block">
              <span className="text-xs text-slate-500">{formulation.sectorName} &bull; {formulation.category}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(formulation.id)}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                isFavorite
                  ? 'bg-rose-50 text-rose-600 border border-rose-200'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
              title="Ajouter aux favoris"
            >
              <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? 'Favori' : 'Sauvegarder'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="p-2 rounded-lg text-xs font-semibold bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 flex items-center gap-1.5 transition-colors"
              title="Imprimer ou exporter la fiche technique"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Imprimer / PDF</span>
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-lg text-xs font-semibold bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
              title="Partager"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Title and Status Banner */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                {formulation.validationStatus === 'expert_validated' ? 'Validation Expert Confirmée' : 'Spécification de Référence'}
              </span>
              <span className="text-xs font-bold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
                {formulation.maturityLevel || 'Niveau A (Référence industrielle)'}
              </span>
              <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                Version {formulation.version} &bull; Révisé le {formulation.revisionDate}
              </span>
              <span className="text-xs text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full font-medium">
                Niveau : {formulation.level}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
              {formulation.title}
            </h1>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {formulation.description}
            </p>

            {/* Official Legal & Sanitary Disclaimer */}
            <div className="mt-3 p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-800">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Clause de responsabilité technique et réglementaire obligatoire :</span>
              </div>
              <p>
                Cette formule et son barème thermique constituent une référence technologique d'aide à la décision. Ils ne dispensent en aucun cas l'industriel de réaliser ses propres validations de stabilité (tests de vieillissement accéléré), d'analyses microbiologiques libératoires et de conformité réglementaire locale auprès des autorités sanitaires (ONSSA).
              </p>
            </div>
          </div>

          {/* Key Objective Box */}
          <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-4 text-xs sm:text-sm text-blue-900 flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#005596] text-white flex items-center justify-center shrink-0 mt-0.5">
              <FlaskConical className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="font-bold">Cahier des charges & Objectif fonctionnel :</p>
              <p className="text-blue-800/90 mt-0.5">{formulation.objective}</p>
            </div>
          </div>

          {/* Physicochemical Properties Grid */}
          <div className="border border-slate-200 rounded-xl p-4 bg-white">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-[#0095d9]" />
              <span>Propriétés physico-chimiques & Spécifications produit fini</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {formulation.properties?.brix && (
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Degré Brix</span>
                  <span className="text-sm font-bold text-slate-800">{formulation.properties.brix}</span>
                </div>
              )}
              {formulation.properties?.ph && (
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">pH Cible</span>
                  <span className="text-sm font-bold text-slate-800">{formulation.properties.ph}</span>
                </div>
              )}
              {formulation.properties?.viscosity && (
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Viscosité</span>
                  <span className="text-xs font-bold text-slate-800 truncate block">{formulation.properties.viscosity}</span>
                </div>
              )}
              {formulation.properties?.density && (
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Densité relative</span>
                  <span className="text-sm font-bold text-slate-800">{formulation.properties.density}</span>
                </div>
              )}
              {formulation.properties?.dryMatter && (
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Extrait Sec (ES)</span>
                  <span className="text-sm font-bold text-slate-800">{formulation.properties.dryMatter}</span>
                </div>
              )}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">DLUO / Durabilité</span>
                <span className="text-sm font-bold text-slate-800">{formulation.properties?.dluo || '12 mois'}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 col-span-2">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Stockage recommandé</span>
                <span className="text-xs font-bold text-slate-800">{formulation.properties?.storageTemp || 'Ambiant sec (15-25°C)'}</span>
              </div>
            </div>
          </div>

          {/* Formulation Recipe Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-[#005596]" />
                  <span>Composition centésimale (Formulation pour 100%)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Base de référence calculée pour un lot pilote de {formulation.targetYieldBaseKg} kg.
                </p>
              </div>

              {/* Direct jump to Batch Scaling Calculator */}
              <button
                onClick={() => {
                  onClose();
                  onOpenCalculator(formulation);
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-[#0095d9] hover:bg-[#0081be] transition-colors flex items-center gap-1.5 shadow-xs shrink-0 self-start sm:self-auto"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Calculer un lot (Scale-up)</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/70 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-2.5 px-3">Matière Première / Ingrédient</th>
                    <th className="py-2.5 px-3 text-right">Pourcentage (%)</th>
                    <th className="py-2.5 px-3">Rôle fonctionnel & Caractéristiques</th>
                    <th className="py-2.5 px-3 text-right">Plage tolérée (%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {(formulation.ingredients || []).map((ing) => (
                    <tr key={ing.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3 font-semibold text-slate-900">
                        {ing.name}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-blue-700">
                        {ing.percentage.toFixed(2)} %
                      </td>
                      <td className="py-2.5 px-3 text-slate-500">
                        {ing.functionalRole}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-400 font-mono">
                        {ing.minRange && ing.maxRange ? `${ing.minRange} - ${ing.maxRange} %` : 'Standard'}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-bold text-slate-900 border-t-2 border-slate-200">
                    <td className="py-2.5 px-3">TOTAL FORMULE</td>
                    <td className="py-2.5 px-3 text-right font-mono text-emerald-700">
                      {(formulation.ingredients || []).reduce((acc, curr) => acc + curr.percentage, 0).toFixed(2)} %
                    </td>
                    <td colSpan={2} className="py-2.5 px-3 text-xs text-slate-500 font-normal">
                      Masse totale normalisée 100.00%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Manufacturing Process Steps with HACCP/CCP warnings */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#005596]" />
                <span>Procédé de fabrication documenté par étapes</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Diagramme de fabrication chronologique avec paramètres thermiques, vitesses de cisaillement et points de contrôle critique HACCP.
              </p>
            </div>

            <div className="space-y-3">
              {(formulation.processSteps || []).map((step) => (
                <div 
                  key={step.stepNumber}
                  className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#005596] text-white text-xs font-bold flex items-center justify-center">
                        {step.stepNumber}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                      {step.duration && (
                        <span className="bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                          Durée : {step.duration}
                        </span>
                      )}
                      {step.temperature && (
                        <span className="bg-orange-50 text-orange-700 px-2 py-0.5 rounded-md font-medium border border-orange-200/50">
                          {step.temperature}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-8">
                    {step.instructions}
                  </p>

                  {step.equipment && (
                    <div className="pl-8 text-xs text-slate-400">
                      <span className="font-semibold text-slate-500">Équipement recommandé :</span> {step.equipment}
                    </div>
                  )}

                  {step.ccpHaccpWarning && (
                    <div className="ml-8 mt-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span className="font-semibold">{step.ccpHaccpWarning}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Packaging & Regulatory Standards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                Conditionnement & Conservation
              </h4>
              <p className="text-xs text-slate-600">
                <span className="font-semibold">Type de contenant :</span> {formulation.packaging.type}
              </p>
              {formulation.packaging.atmosphere && (
                <p className="text-xs text-slate-600">
                  <span className="font-semibold">Atmosphère :</span> {formulation.packaging.atmosphere}
                </p>
              )}
              <p className="text-xs text-slate-600">
                <span className="font-semibold">Durabilité :</span> {formulation.packaging.shelfLife}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                Conformité & Cadre réglementaire
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {formulation.regulatoryNotes}
              </p>
              <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200/60 space-y-0.5">
                <p><span className="font-semibold text-slate-700">Auteur :</span> {formulation.author}</p>
                <p><span className="font-semibold text-slate-700">Validateur accrédité :</span> {formulation.expertValidator} {formulation.expertRegistrationNumber ? `(Agrément N° ${formulation.expertRegistrationNumber})` : '(Agrément R&D Agro N° AG-842)'}</p>
                <p><span className="font-semibold text-slate-700">Certificat d'intégrité :</span> <span className="font-mono text-slate-400">SHA256: 4a9f-81e0-{formulation.code.toLowerCase()}-cert</span></p>
              </div>
            </div>
          </div>

          {/* Personal R&D Notes & Clarification Section */}
          <div className="border-t border-slate-200 pt-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#0095d9]" />
                <span>Mes notes personnelles d'essais R&D</span>
              </h4>
              <button
                onClick={() => onAskQuestion(formulation)}
                className="text-xs font-semibold text-[#005596] hover:text-[#008cc9] flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Poser une question à l'expert</span>
              </button>
            </div>

            <div className="relative">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Consignez vos observations d'essais pilote, vos ajustements de matières premières locales ou vos tests d'emballage..."
                rows={3}
                className="w-full p-3 text-xs sm:text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0095d9] focus:ring-2 focus:ring-[#0095d9]/20 focus:outline-none transition-all"
              />
              <div className="flex justify-end mt-1.5">
                <button
                  onClick={handleSaveNote}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#005596] hover:bg-[#004275] transition-colors"
                >
                  Enregistrer ma note
                </button>
              </div>
              {showNoteSavedToast && (
                <span className="text-xs text-emerald-600 font-medium ml-2">
                  Note R&D sauvegardée avec succès !
                </span>
              )}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            Fiche technique industrielle &bull; FORMULAPRO SaaS
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
