import React from 'react';
import { 
  FlaskConical, 
  BookOpen, 
  Calculator, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { Formulation, Sector, TechnicalGuide, NavigationTab } from '../../types';

interface SimilarResourcesTabProps {
  formulation: Formulation;
  allFormulations: Formulation[];
  sectors: Sector[];
  onSelectFormulation: (f: Formulation) => void;
  onOpenCalculator: () => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const SimilarResourcesTab: React.FC<SimilarResourcesTabProps> = ({
  formulation,
  allFormulations,
  sectors,
  onSelectFormulation,
  onOpenCalculator,
  onNavigateTab,
}) => {
  // Similar formulations in the same sector or related categories
  const similarFormulations = allFormulations
    .filter(f => f.id !== formulation.id && (f.sectorId === formulation.sectorId || f.category === formulation.category))
    .slice(0, 4);

  // If none found, take any other formulations
  const displayFormulations = similarFormulations.length > 0 
    ? similarFormulations 
    : allFormulations.filter(f => f.id !== formulation.id).slice(0, 4);

  return (
    <div className="space-y-8">
      
      {/* 1. Similar Formulations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-[#0066cc]" />
              <span>Formulations complémentaires & Déclinaisons de gamme</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Recettes industrielles dans la même filière agroalimentaire ({formulation.sectorName}).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayFormulations.map((f) => (
            <div
              key={f.id}
              onClick={() => onSelectFormulation(f)}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs hover:border-[#0066cc] hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="h-32 relative overflow-hidden bg-slate-100">
                  <img 
                    src={f.imageUrl} 
                    alt={f.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/95 text-slate-800 shadow-2xs">
                      {f.category}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 space-y-1.5">
                  <span className="text-[10px] font-mono text-slate-400 font-bold">{f.code}</span>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors line-clamp-1">
                    {f.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>

              <div className="p-3.5 pt-0 flex items-center justify-between text-[11px] font-bold text-[#0066cc]">
                <span>Consulter la fiche</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Useful R&D Tools & Calculations */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-[#0066cc]" />
          <span>Outils & Modules de calcul recommandés pour ce secteur</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div 
            onClick={onOpenCalculator}
            className="bg-white p-4 rounded-xl border border-slate-200/80 hover:border-[#0066cc] hover:shadow-2xs transition-all cursor-pointer space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 group-hover:text-[#0066cc]">Calculateur de Mise à l'Échelle (Scaling)</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0066cc]" />
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Ajustez instantanément la formulation pour des cuves de 50 kg à 5 000 kg avec respect des bilans massiques.
            </p>
          </div>

          <div 
            onClick={() => onNavigateTab('tools')}
            className="bg-white p-4 rounded-xl border border-slate-200/80 hover:border-[#0066cc] hover:shadow-2xs transition-all cursor-pointer space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 group-hover:text-[#0066cc]">Simulateur de Coût de Revient (PRU)</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0066cc]" />
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Intégrez les coûts matières, emballages, main-d'œuvre et pertes industrielles pour évaluer la rentabilité.
            </p>
          </div>

          <div 
            onClick={() => onNavigateTab('tools')}
            className="bg-white p-4 rounded-xl border border-slate-200/80 hover:border-[#0066cc] hover:shadow-2xs transition-all cursor-pointer space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 group-hover:text-[#0066cc]">Calculateur de Valeurs Nutritionnelles</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0066cc]" />
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Générez le tableau des 7 valeurs nutritionnelles obligatoires conforme au Règlement INCO et normes marocaines.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
