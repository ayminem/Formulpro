import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  Check, 
  Award, 
  FileText, 
  Layers, 
  Thermometer, 
  Clock 
} from 'lucide-react';
import { Formulation } from '../../types';

interface FormulationPdfModalProps {
  formulation: Formulation;
  onClose: () => void;
}

export const FormulationPdfModal: React.FC<FormulationPdfModalProps> = ({
  formulation,
  onClose,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const ingredients = formulation.ingredients || [];
  const totalWeight = formulation.targetYieldBaseKg || 1080;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 print:p-0 print:bg-white">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 print:max-h-none print:shadow-none print:border-none">
        
        {/* Top bar (Hidden in print) */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Fiche Technique de Fabrication R&D</h3>
              <p className="text-[11px] text-slate-500 font-mono">{formulation.code} &bull; Document certifié</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimer / Exporter PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-8 sm:p-10 space-y-8 print:p-4 text-slate-800">
          
          {/* Header of the Sheet */}
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-black text-xl tracking-tight text-slate-900">FORMULA<span className="text-[#0066cc]">PRO</span>®</span>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-slate-100 text-slate-600 px-2 py-0.5 rounded">R&D Fiche Technique</span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">{formulation.title}</h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">{formulation.category} &bull; Secteur {formulation.sectorName}</p>
            </div>

            <div className="text-right font-mono text-xs space-y-1">
              <p className="font-bold text-slate-900">RÉF : {formulation.code}</p>
              <p className="text-slate-500 text-[11px]">VERSION : v{formulation.version}</p>
              <p className="text-slate-500 text-[11px]">DATE : {formulation.revisionDate}</p>
            </div>
          </div>

          {/* Section 1: Overview & Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Rendement de base</span>
              <span className="font-bold text-slate-900 text-sm font-mono">{totalWeight} kg</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">pH cible</span>
              <span className="font-bold text-slate-900 text-sm font-mono">{formulation.properties.ph || '4.4 - 4.6'}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Conservation (DLUO)</span>
              <span className="font-bold text-slate-900 text-sm">{formulation.properties.dluo || '21 jours (2-6°C)'}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Validation</span>
              <span className="font-bold text-emerald-700 text-xs flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                {formulation.author}
              </span>
            </div>
          </div>

          {/* Section 2: Centesimal Composition */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1.5 flex items-center justify-between">
              <span>1. Formule Centésimale & Bilan des Pesées</span>
              <span className="font-mono text-slate-500 font-normal">Base 100,00 %</span>
            </h3>

            <table className="w-full text-xs text-left">
              <thead className="border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2">Matière Première</th>
                  <th className="py-2">Code Réf</th>
                  <th className="py-2 text-right">Pourcentage (%)</th>
                  <th className="py-2 text-right">Quantité pour {totalWeight} kg</th>
                  <th className="py-2">Rôle Technologique</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ingredients.map((ing) => {
                  const qty = ing.quantityKg || (ing.percentage / 100) * totalWeight;
                  return (
                    <tr key={ing.id} className="py-2">
                      <td className="py-2 font-bold text-slate-900">{ing.name}</td>
                      <td className="py-2 font-mono text-slate-500 text-[11px]">{ing.code || '-'}</td>
                      <td className="py-2 text-right font-mono font-bold">{ing.percentage.toFixed(2)} %</td>
                      <td className="py-2 text-right font-mono text-[#0066cc] font-bold">{qty.toFixed(2)} kg</td>
                      <td className="py-2 text-slate-600 text-[11px]">{ing.functionalRole}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Section 3: Operating Process Steps */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1.5">
              2. Procédé de Fabrication Séquencé
            </h3>

            <div className="space-y-3">
              {(formulation.processSteps || []).map((step) => (
                <div key={step.stepNumber} className="border border-slate-200 rounded-xl p-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">Étape {step.stepNumber} : {step.title}</span>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
                      {step.temperature && <span>Temp: {step.temperature}</span>}
                      {step.duration && <span>&bull; Durée: {step.duration}</span>}
                    </div>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{step.instructions}</p>
                  {step.ccpHaccpWarning && (
                    <p className="text-rose-700 font-semibold text-[10px] bg-rose-50 p-1.5 rounded">
                      ⚠️ CCP : {step.ccpHaccpWarning}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Quality & Regulatory Certification */}
          <div className="border-t-2 border-slate-900 pt-4 flex items-center justify-between text-[11px] text-slate-500">
            <div>
              <p className="font-bold text-slate-800">Agrément Sanitaire & Normes :</p>
              <p>Conforme aux normes ONSSA, Codex Alimentarius CXS 243-2003 et Loi 28-07.</p>
            </div>
            <div className="text-right">
              <p className="font-mono font-bold text-slate-800">FORMULAPRO® R&D LABS</p>
              <p>Validation numérique certifiée</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
