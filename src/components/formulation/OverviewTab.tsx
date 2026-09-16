import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Thermometer, 
  FlaskConical, 
  Gauge, 
  ShieldCheck, 
  AlertTriangle, 
  Calculator, 
  Download, 
  FileText, 
  Layers, 
  ArrowRight,
  Sparkles,
  Info,
  Check,
  Eye,
  Crown
} from 'lucide-react';
import { Formulation, NavigationTab } from '../../types';

interface OverviewTabProps {
  formulation: Formulation;
  onOpenCalculator: () => void;
  onNavigateTab: (tab: NavigationTab) => void;
  onSelectSubTab: (tabKey: string) => void;
  onOpenPdfModal: () => void;
  onSelectDocument: (doc: any) => void;
}

const COLORS = ['#0066cc', '#00a3e0', '#34d399', '#f59e0b', '#fbbf24', '#8b5cf6'];

export const OverviewTab: React.FC<OverviewTabProps> = ({
  formulation,
  onOpenCalculator,
  onNavigateTab,
  onSelectSubTab,
  onOpenPdfModal,
  onSelectDocument,
}) => {
  // Compute total mass and percentages for the donut chart
  const ingredients = formulation.ingredients || [];
  const totalPercentage = ingredients.reduce((acc, curr) => acc + curr.percentage, 0) || 100;
  const totalWeightKg = ingredients.reduce((acc, curr) => acc + (curr.quantityKg || (curr.percentage / 100) * (formulation.targetYieldBaseKg || 1000)), 0);

  // SVG Donut chart calculation
  let cumulativeAngle = 0;
  const donutSegments = ingredients.map((ing, i) => {
    const angle = (ing.percentage / totalPercentage) * 360;
    const startAngle = cumulativeAngle;
    cumulativeAngle += angle;
    return {
      ...ing,
      color: COLORS[i % COLORS.length],
      startAngle,
      angle,
    };
  });

  // Helper for SVG arc path
  const createArc = (startAngle: number, endAngle: number, radius: number, innerRadius: number) => {
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = 100 + radius * Math.cos(startRad);
    const y1 = 100 + radius * Math.sin(startRad);
    const x2 = 100 + radius * Math.cos(endRad);
    const y2 = 100 + radius * Math.sin(endRad);

    const x3 = 100 + innerRadius * Math.cos(endRad);
    const y3 = 100 + innerRadius * Math.sin(endRad);
    const x4 = 100 + innerRadius * Math.cos(startRad);
    const y4 = 100 + innerRadius * Math.sin(startRad);

    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4} Z`;
  };

  return (
    <div className="space-y-8">
      
      {/* 2-Column Grid matching UI screenshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        
        {/* LEFT COLUMN (2/3 width on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 1. Composition et ingrédients Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-5">
            
            {/* Card Header with circular step badge */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#0066cc] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Composition et ingrédients
                  </h2>
                  <p className="text-xs text-slate-500">
                    Bilan massique centésimal - 100,00 %
                  </p>
                </div>
              </div>

              <button
                onClick={() => onSelectSubTab('recipe')}
                className="text-xs font-semibold text-[#0066cc] hover:text-[#0052a3] flex items-center gap-1 transition-colors"
              >
                <span>Détails de composition</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Content: Table on Left + Donut Chart on Right */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Table (7 cols on md) */}
              <div className="md:col-span-7 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-slate-400 font-semibold border-b border-slate-100">
                    <tr>
                      <th className="py-2.5 font-medium">Ingrédient</th>
                      <th className="py-2.5 text-right font-medium">Quantité (kg)</th>
                      <th className="py-2.5 text-right font-medium">%</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/70 text-slate-700">
                    {ingredients.map((ing) => {
                      const qty = ing.quantityKg || (ing.percentage / 100) * formulation.targetYieldBaseKg;
                      return (
                        <tr key={ing.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-2.5 pr-2 font-medium text-slate-800">
                            {ing.name}
                          </td>
                          <td className="py-2.5 text-right font-mono text-slate-600">
                            {qty.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                          <td className="py-2.5 text-right font-mono font-bold text-slate-900">
                            {ing.percentage.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="border-t-2 border-slate-200 font-bold text-slate-900 bg-slate-50/50">
                      <td className="py-2.5">Total</td>
                      <td className="py-2.5 text-right font-mono text-[#0066cc]">
                        {totalWeightKg.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-2.5 text-right font-mono text-[#0066cc]">
                        {totalPercentage.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Donut Chart & Legend (5 cols on md) */}
              <div className="md:col-span-5 flex flex-col items-center justify-center p-2 bg-slate-50/60 rounded-xl border border-slate-100">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                    {donutSegments.map((segment) => {
                      // Avoid invalid SVG arc if segment is 100% or very small
                      const end = segment.startAngle + (segment.angle >= 360 ? 359.99 : segment.angle);
                      const pathData = createArc(segment.startAngle, end, 85, 55);
                      return (
                        <path
                          key={segment.id}
                          d={pathData}
                          fill={segment.color}
                          className="hover:opacity-85 transition-opacity cursor-pointer"
                        >
                          <title>{`${segment.name}: ${segment.percentage.toFixed(2)}%`}</title>
                        </path>
                      );
                    })}
                  </svg>
                  
                  {/* Center badge in donut */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                    <span className="text-sm font-black text-slate-900">100%</span>
                    <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-tighter">Bilan massique</span>
                  </div>
                </div>

                {/* Donut Legend */}
                <div className="w-full space-y-1 mt-3 px-2">
                  {donutSegments.map((seg) => (
                    <div key={seg.id} className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1.5 truncate max-w-[130px]">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                        <span className="text-slate-600 truncate">{seg.name}</span>
                      </div>
                      <span className="font-mono font-bold text-slate-800 shrink-0">
                        {seg.percentage.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* 2. Étapes de fabrication Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-5">
            
            {/* Card Header with circular badge */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#0066cc] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <h2 className="text-base font-bold text-slate-900">
                  Étapes de fabrication
                </h2>
              </div>

              <button
                onClick={() => onSelectSubTab('process')}
                className="text-xs font-semibold text-[#0066cc] hover:text-[#0052a3] flex items-center gap-1 transition-colors"
              >
                <span>Voir le procédé complet</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Vertical timeline of steps */}
            <div className="relative pl-6 sm:pl-8 space-y-5 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-0.5 before:bg-blue-100">
              {(formulation.processSteps || []).map((step) => (
                <div 
                  key={step.stepNumber} 
                  className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/50 transition-all bg-white shadow-2xs"
                >
                  
                  {/* Step numbered badge on the vertical line */}
                  <span className="absolute -left-[27px] sm:-left-[35px] top-3.5 w-6 h-6 rounded-full bg-[#0066cc] text-white text-xs font-bold flex items-center justify-center shadow-xs">
                    {step.stepNumber}
                  </span>

                  {/* Step main details */}
                  <div className="space-y-1.5 flex-1 pr-2">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {step.instructions}
                    </p>

                    {/* Tags row */}
                    <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px]">
                      {step.temperature && (
                        <span className="inline-flex items-center gap-1 text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                          <Thermometer className="w-3 h-3 text-orange-500" />
                          <span>Température : <strong>{step.temperature}</strong></span>
                        </span>
                      )}
                      {step.duration && (
                        <span className="inline-flex items-center gap-1 text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                          <Clock className="w-3 h-3 text-blue-500" />
                          <span>Durée : <strong>{step.duration}</strong></span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Step photo thumbnail */}
                  {step.imageUrl && (
                    <div className="w-20 h-14 sm:w-24 sm:h-16 rounded-lg overflow-hidden border border-slate-200 shrink-0 shadow-2xs">
                      <img 
                        src={step.imageUrl} 
                        alt={step.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                </div>
              ))}
            </div>

          </div>

          {/* 3. Paramètres de contrôle qualité Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
            
            {/* Header with circular badge */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#0066cc] text-white text-xs font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <h2 className="text-base font-bold text-slate-900">
                Paramètres de contrôle qualité
              </h2>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              
              {/* Microbiologie */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-[#0066cc]">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-bold text-slate-800">Microbiologie</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  Conforme aux normes
                </p>
              </div>

              {/* Aspect */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-blue-600">
                  <Eye className="w-4 h-4" />
                  <span className="text-xs font-bold text-slate-800">Aspect</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  Lisse et homogène
                </p>
              </div>

              {/* Goût & odeur */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-600">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-bold text-slate-800">Goût & odeur</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  Caractéristique, sans défaut
                </p>
              </div>

              {/* Teneur en matière grasse */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-600">
                  <FlaskConical className="w-4 h-4" />
                  <span className="text-xs font-bold text-slate-800">Teneur en matière grasse</span>
                </div>
                <p className="text-xs text-slate-600 font-bold font-mono">
                  {formulation.properties.fatContent || '3,5 % ± 0,5 %'}
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SIDEBAR COLUMN (1/3 width on desktop) */}
        <div className="space-y-5">
          
          {/* Card: Informations clés */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Info className="w-4 h-4 text-[#0066cc]" />
              <span>Informations clés</span>
            </h3>

            <div className="space-y-3 divide-y divide-slate-100 text-xs">
              
              <div className="flex items-center justify-between pt-2 first:pt-0">
                <span className="text-slate-500 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-slate-400" />
                  Rendement
                </span>
                <span className="font-bold text-slate-900 font-mono">
                  {formulation.targetYieldBaseKg ? `${formulation.targetYieldBaseKg.toLocaleString('fr-FR')} kg` : '1 080 kg'}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-slate-500 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  Durée de conservation (DLUO)
                </span>
                <span className="font-bold text-slate-900">
                  {formulation.properties.dluo || '21 jours (2 - 6°C)'}
                </span>
              </div>

              {formulation.properties.ph && (
                <div className="flex items-center justify-between pt-2">
                  <span className="text-slate-500 flex items-center gap-2">
                    <FlaskConical className="w-3.5 h-3.5 text-slate-400" />
                    pH cible
                  </span>
                  <span className="font-bold font-mono text-slate-900">
                    {formulation.properties.ph}
                  </span>
                </div>
              )}

              {formulation.properties.viscosity && (
                <div className="flex items-center justify-between pt-2">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Gauge className="w-3.5 h-3.5 text-slate-400" />
                    Viscosité
                  </span>
                  <span className="font-bold text-slate-900">
                    {formulation.properties.viscosity}
                  </span>
                </div>
              )}

              {formulation.properties.dryMatter && (
                <div className="flex items-center justify-between pt-2">
                  <span className="text-slate-500 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
                    Extrait sec
                  </span>
                  <span className="font-bold text-slate-900">
                    {formulation.properties.dryMatter}
                  </span>
                </div>
              )}

            </div>
          </div>

          {/* Card: Points critiques HACCP / CCP */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Points critiques HACCP / CCP</span>
            </h3>

            <div className="space-y-2 text-xs text-slate-700">
              {(formulation.haccpPoints || [
                'Pasteurisation du lait (85°C - 15 min)',
                'Refroidissement rapide (4°C)',
                'Hygiène de la chaîne de production',
                'Contrôle du pH final'
              ]).map((point, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                  <span className="font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card: Équipements recommandés */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0066cc]" />
              <span>Équipements recommandés</span>
            </h3>

            <div className="space-y-2 text-xs text-slate-700">
              {(formulation.recommendedEquipment || [
                { name: 'Cuve de pasteurisation', function: '' },
                { name: 'Homogénéisateur (optionnel)', function: '' },
                { name: 'Cuve de fermentation', function: '' },
                { name: 'Conditionneuse', function: '' }
              ]).map((eq, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-[#0066cc] shrink-0" />
                  <span className="font-semibold text-slate-800">{eq.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card: Allergènes */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 shadow-2xs space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Allergènes</span>
            </div>
            <p className="text-xs font-semibold text-amber-950">
              {formulation.allergensList?.join(', ') || 'Lait et produits laitiers'}
            </p>
          </div>

          {/* Card: Réglementation */}
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-4 shadow-2xs space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#0066cc]" />
              <span>Réglementation</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              {formulation.regulatoryNotes || 'Conforme aux normes NM et Codex Alimentarius.'}
            </p>
          </div>

          {/* Card: Besoin d'adapter cette formulation ? */}
          <div className="bg-gradient-to-br from-slate-900 to-[#05182d] text-white rounded-2xl p-5 shadow-sm space-y-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-400/30 text-blue-300 flex items-center justify-center">
              <Calculator className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-white">
                Besoin d'adapter cette formulation ?
              </h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Utilisez nos outils de calcul pour ajuster les quantités, les coûts ou le rendement selon vos besoins.
              </p>
            </div>
            <button
              onClick={onOpenCalculator}
              className="w-full py-2 px-3 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Accéder aux calculateurs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

      {/* 3. RESSOURCES ASSOCIÉES SECTION (Bottom cards matching screenshot) */}
      <div className="space-y-4 pt-6 border-t border-slate-200/80">
        
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Ressources associées
          </h2>
          <button
            onClick={() => onNavigateTab('documents')}
            className="text-xs font-semibold text-[#0066cc] hover:text-[#0052a3] flex items-center gap-1 transition-colors"
          >
            <span>Voir toutes les ressources</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 5 Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {(formulation.associatedDocuments || [
            { id: 'd1', title: 'Guide de fabrication', category: 'Guide', format: 'PDF', size: '2,4 Mo', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=400&q=80' },
            { id: 'd2', title: 'Fiche technique', category: 'Technique', format: 'PDF', size: '1,8 Mo', isPremium: false, thumbnailUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80' },
            { id: 'd3', title: 'Guide HACCP', category: 'Qualité', format: 'PDF', size: '1,2 Mo', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80' },
            { id: 'd4', title: 'Fiche ingrédient', category: 'Produit', format: 'PDF', size: '860 Ko', isPremium: false, thumbnailUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80' },
            { id: 'd5', title: 'Formulation similaire', category: 'Technique', format: 'PDF', size: '2,1 Mo', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80' },
          ]).map((doc, idx) => (
            <div
              key={doc.id || idx}
              onClick={() => onSelectDocument(doc)}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-[#0066cc] hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
            >
              {/* Photo header */}
              <div className="h-28 relative overflow-hidden bg-slate-100">
                <img 
                  src={doc.thumbnailUrl || 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=400&q=80'} 
                  alt={doc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 left-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-slate-800 shadow-2xs backdrop-blur-xs">
                    {doc.category}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors line-clamp-2">
                    {doc.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {formulation.title}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                  <span>{doc.format} &bull; {doc.size}</span>
                  <div className="w-6 h-6 rounded-full bg-slate-50 group-hover:bg-blue-50 group-hover:text-[#0066cc] flex items-center justify-center transition-colors">
                    <Download className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>

      </div>

      {/* 4. BOTTOM BANNER matching screenshot */}
      <div className="bg-[#0b1e36] text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
            <Crown className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs sm:text-sm font-bold text-white">
              Cette formulation est accessible avec un abonnement Premium.
            </p>
            <p className="text-[11px] text-slate-400">
              Débloquez l'ensemble des barèmes industriels, fichiers PDF et calculateurs R&D.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab('subscription')}
          className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] transition-colors shrink-0 shadow-xs flex items-center gap-2"
        >
          <span>Voir les abonnements</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};
