import React, { useState } from 'react';
import { 
  Clock, 
  Thermometer, 
  Gauge, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  Play, 
  Pause, 
  RotateCcw,
  Check,
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Formulation, ProcessStep } from '../../types';

interface ProcessTabProps {
  formulation: Formulation;
}

export const ProcessTab: React.FC<ProcessTabProps> = ({ formulation }) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeStepExpanded, setActiveStepExpanded] = useState<number | null>(null);

  const toggleStepCompleted = (stepNum: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepNum) ? prev.filter(s => s !== stepNum) : [...prev, stepNum]
    );
  };

  const steps = formulation.processSteps || [];

  return (
    <div className="space-y-6">
      
      {/* 1. Header & Progress Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#0066cc]" />
            <span>Procédé industriel & Diagramme opératoire chronologique</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {steps.length} étapes de fabrication séquencées avec points de contrôle critiques HACCP (CCP).
          </p>
        </div>

        {/* Operator checklist progress */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl">
          <span className="text-xs font-semibold text-slate-600">
            Suivi opérateur pilote :
          </span>
          <span className="text-xs font-bold text-[#0066cc] font-mono">
            {completedSteps.length} / {steps.length} validées
          </span>
          {completedSteps.length > 0 && (
            <button
              onClick={() => setCompletedSteps([])}
              className="text-[10px] text-slate-400 hover:text-slate-600 underline"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* 2. Process Steps Timeline */}
      <div className="space-y-4">
        {steps.map((step) => {
          const isDone = completedSteps.includes(step.stepNumber);
          const isExpanded = activeStepExpanded === step.stepNumber;

          return (
            <div 
              key={step.stepNumber}
              className={`bg-white rounded-2xl border transition-all p-5 shadow-2xs space-y-4 ${
                isDone ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              {/* Step Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleStepCompleted(step.stepNumber)}
                    className={`w-7 h-7 rounded-xl font-black text-xs flex items-center justify-center transition-all ${
                      isDone 
                        ? 'bg-emerald-600 text-white shadow-xs' 
                        : 'bg-[#0066cc] text-white hover:bg-[#0052a3]'
                    }`}
                    title={isDone ? 'Étape validée (cliquer pour annuler)' : 'Marquer comme validée'}
                  >
                    {isDone ? <Check className="w-4 h-4" /> : step.stepNumber}
                  </button>

                  <div>
                    <h3 className={`text-sm font-bold ${isDone ? 'text-emerald-950' : 'text-slate-900'}`}>
                      Étape {step.stepNumber} : {step.title}
                    </h3>
                    <span className="text-[11px] text-slate-400">
                      Phase opératoire standardisée
                    </span>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {step.temperature && (
                    <span className="inline-flex items-center gap-1 bg-orange-50 text-orange-800 border border-orange-200/70 px-2.5 py-1 rounded-lg font-bold">
                      <Thermometer className="w-3.5 h-3.5 text-orange-500" />
                      <span>{step.temperature}</span>
                    </span>
                  )}
                  {step.duration && (
                    <span className="inline-flex items-center gap-1 bg-blue-50 text-[#0066cc] border border-blue-200/70 px-2.5 py-1 rounded-lg font-bold">
                      <Clock className="w-3.5 h-3.5 text-[#0066cc]" />
                      <span>{step.duration}</span>
                    </span>
                  )}
                  {step.speedOrShear && (
                    <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 border border-purple-200/70 px-2.5 py-1 rounded-lg font-semibold">
                      <Gauge className="w-3.5 h-3.5 text-purple-500" />
                      <span>{step.speedOrShear}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Instructions and Photo */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                
                <div className={`${step.imageUrl ? 'md:col-span-9' : 'md:col-span-12'} space-y-3`}>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {step.instructions}
                  </p>

                  {/* Equipment note */}
                  {step.equipment && (
                    <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <Layers className="w-4 h-4 text-[#0066cc] shrink-0" />
                      <span><strong className="text-slate-800">Équipement requis :</strong> {step.equipment}</span>
                    </div>
                  )}

                  {/* CCP HACCP Warning Alert */}
                  {step.ccpHaccpWarning && (
                    <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900 flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold uppercase tracking-wide text-[10px] text-rose-700 block">
                          Point Critique de Contrôle Sanitaire (CCP) :
                        </span>
                        <p className="font-semibold mt-0.5">{step.ccpHaccpWarning}</p>
                      </div>
                    </div>
                  )}
                </div>

                {step.imageUrl && (
                  <div className="md:col-span-3 rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
                    <img 
                      src={step.imageUrl} 
                      alt={step.title}
                      className="w-full h-32 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-1.5 bg-slate-50 text-[10px] text-slate-500 text-center font-medium">
                      Vue opératoire
                    </div>
                  </div>
                )}

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
