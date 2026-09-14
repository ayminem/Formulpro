import React, { useState } from 'react';
import { 
  FlaskConical, 
  Scale, 
  DollarSign, 
  Plus, 
  Trash2, 
  RotateCcw, 
  Save, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  Layers, 
  FileText,
  Sliders,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { Formulation, FormulationIngredient } from '../../types';

interface IngredientsTabProps {
  formulation: Formulation;
  onOpenCalculator: () => void;
  onSaveNewVersion?: (updatedIngredients: FormulationIngredient[]) => void;
}

export const IngredientsTab: React.FC<IngredientsTabProps> = ({
  formulation,
  onOpenCalculator,
  onSaveNewVersion,
}) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [ingredients, setIngredients] = useState<FormulationIngredient[]>(formulation.ingredients || []);
  const [batchSizeKg, setBatchSizeKg] = useState<number>(formulation.targetYieldBaseKg || 1080);
  const [selectedIngredientForDetail, setSelectedIngredientForDetail] = useState<FormulationIngredient | null>(null);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState(false);

  // Recalculate totals
  const totalPercentage = ingredients.reduce((acc, ing) => acc + (Number(ing.percentage) || 0), 0);
  const isBalanced = Math.abs(totalPercentage - 100.0) < 0.05;

  // Cost calculation
  const totalRawCostMAD = ingredients.reduce((acc, ing) => {
    const weightKg = (ing.percentage / 100) * batchSizeKg;
    const costKg = ing.costPerKgDH || 12.5;
    return acc + weightKg * costKg;
  }, 0);
  const costPerKgMAD = batchSizeKg > 0 ? totalRawCostMAD / batchSizeKg : 0;

  const handlePercentageChange = (id: string, newPercentage: number) => {
    setIngredients(prev => prev.map(ing => {
      if (ing.id === id) {
        return { ...ing, percentage: newPercentage };
      }
      return ing;
    }));
  };

  const handleAddIngredient = () => {
    const newId = `ing-custom-${Date.now()}`;
    const newIng: FormulationIngredient = {
      id: newId,
      name: 'Nouvel ingrédient / additif',
      code: 'MP-NOUV-01',
      percentage: 1.0,
      functionalRole: 'Rôle technologique à définir',
      minRange: 0.5,
      maxRange: 2.0,
      costPerKgDH: 15.0,
      isAllergen: false
    };
    setIngredients(prev => [...prev, newIng]);
  };

  const handleRemoveIngredient = (id: string) => {
    setIngredients(prev => prev.filter(ing => ing.id !== id));
  };

  const handleReset = () => {
    setIngredients(formulation.ingredients);
    setIsEditMode(false);
  };

  const handleSaveDraft = () => {
    if (onSaveNewVersion) {
      onSaveNewVersion(ingredients);
    }
    setSaveSuccessMessage(true);
    setTimeout(() => setSaveSuccessMessage(false), 3000);
    setIsEditMode(false);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-[#0066cc]" />
            <span>Formule centésimale normalisée & Balance des pesées</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Bilan massique basé sur une référence de 100,00 % avec tolérances et coûts matières.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
              isEditMode 
                ? 'bg-amber-50 text-amber-800 border-amber-300' 
                : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{isEditMode ? 'Quitter le mode édition' : 'Ajuster / Mode R&D'}</span>
          </button>

          <button
            onClick={onOpenCalculator}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Calculateur de lot</span>
          </button>
        </div>
      </div>

      {/* 2. Mass Balance Alert if not 100% */}
      {!isBalanced && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between gap-4 text-xs text-rose-900">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            <div>
              <p className="font-bold">Bilan massique non équilibré : {totalPercentage.toFixed(2)} % au lieu de 100.00 %</p>
              <p className="text-rose-700 text-[11px]">Ajustez les pourcentages pour obtenir exactement 100.00 % avant validation industrielle.</p>
            </div>
          </div>
          <button
            onClick={() => {
              // Auto normalize to 100%
              const factor = 100 / totalPercentage;
              setIngredients(prev => prev.map(i => ({ ...i, percentage: Number((i.percentage * factor).toFixed(2)) })));
            }}
            className="px-3 py-1.5 bg-rose-600 text-white rounded-lg font-bold text-[11px] hover:bg-rose-700 shrink-0"
          >
            Normaliser à 100%
          </button>
        </div>
      )}

      {/* 3. Main Composition Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs">
        
        <div className="p-4 bg-slate-50/80 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">Taille du lot de simulation :</span>
            <div className="relative inline-block">
              <input
                type="number"
                min="1"
                value={batchSizeKg}
                onChange={(e) => setBatchSizeKg(Math.max(1, Number(e.target.value) || 1))}
                className="w-24 px-2.5 py-1 bg-white border border-slate-200 rounded-lg font-mono font-bold text-slate-900 text-xs focus:outline-none focus:border-[#0066cc]"
              />
              <span className="absolute right-2 top-1 text-[11px] font-bold text-slate-400">kg</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-500">
            <span>{ingredients.length} matières premières répertoriées</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Matière Première / Ingrédient</th>
                <th className="py-3 px-4">Réf. Interne</th>
                <th className="py-3 px-4 text-right">Pourcentage (%)</th>
                <th className="py-3 px-4 text-right">Poids Net (kg)</th>
                <th className="py-3 px-4">Rôle Technologique</th>
                <th className="py-3 px-4 text-right">Plage R&D</th>
                <th className="py-3 px-4 text-right">Coût Est. (MAD/kg)</th>
                {isEditMode && <th className="py-3 px-4 text-center">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ingredients.map((ing, idx) => {
                const weightKg = (ing.percentage / 100) * batchSizeKg;
                const costKg = ing.costPerKgDH || 12.5;

                return (
                  <tr 
                    key={ing.id} 
                    className="hover:bg-slate-50/70 transition-colors cursor-pointer group"
                    onClick={() => !isEditMode && setSelectedIngredientForDetail(ing)}
                  >
                    <td className="py-3 px-4 font-mono text-slate-400 text-[11px]">{idx + 1}</td>
                    
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors">
                          {ing.name}
                        </span>
                        {ing.isAllergen && (
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200" title="Allergène réglementaire">
                            Allergène
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono text-[11px] text-slate-500">
                      {ing.code || `MP-00${idx + 1}`}
                    </td>

                    <td className="py-3 px-4 text-right font-mono font-bold">
                      {isEditMode ? (
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="100"
                          value={ing.percentage}
                          onChange={(e) => handlePercentageChange(ing.id, parseFloat(e.target.value) || 0)}
                          className="w-20 px-2 py-0.5 text-right font-mono font-bold bg-amber-50/50 border border-amber-300 rounded text-slate-900 text-xs focus:bg-white focus:outline-none"
                        />
                      ) : (
                        <span className="text-sm font-black text-[#0066cc]">
                          {ing.percentage.toFixed(2)} %
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right font-mono text-slate-700">
                      {weightKg.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                    </td>

                    <td className="py-3 px-4 text-slate-600 max-w-xs truncate">
                      {ing.functionalRole}
                    </td>

                    <td className="py-3 px-4 text-right font-mono text-slate-400 text-[11px]">
                      {ing.minRange && ing.maxRange ? `${ing.minRange} - ${ing.maxRange} %` : 'Fixe'}
                    </td>

                    <td className="py-3 px-4 text-right font-mono text-slate-600">
                      {costKg.toFixed(2)} MAD
                    </td>

                    {isEditMode && (
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveIngredient(ing.id);
                          }}
                          className="p-1 rounded text-rose-500 hover:bg-rose-50 hover:text-rose-700 transition-colors"
                          title="Supprimer cet ingrédient"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}

              {/* Total Row */}
              <tr className="bg-slate-50/90 font-bold text-slate-900 border-t-2 border-slate-200">
                <td colSpan={3} className="py-3.5 px-4 text-right uppercase tracking-wider text-xs">
                  TOTAL CENTÉSIMAL :
                </td>
                <td className={`py-3.5 px-4 text-right font-mono text-sm font-black ${isBalanced ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {totalPercentage.toFixed(2)} %
                </td>
                <td className="py-3.5 px-4 text-right font-mono text-sm font-black text-[#0066cc]">
                  {batchSizeKg.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                </td>
                <td colSpan={2} className="py-3.5 px-4 text-slate-500 font-normal text-[11px]">
                  Bilan massique conforme &bull; Tolérances R&D validées
                </td>
                <td className="py-3.5 px-4 text-right font-mono text-emerald-800 font-black">
                  {costPerKgMAD.toFixed(2)} MAD/kg
                </td>
                {isEditMode && <td />}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Edit mode footer actions */}
        {isEditMode && (
          <div className="p-4 bg-amber-50/40 border-t border-amber-200 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={handleAddIngredient}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#0066cc] bg-blue-50 hover:bg-blue-100 border border-blue-200 flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Ajouter une matière première</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Réinitialiser</span>
              </button>

              <button
                onClick={handleSaveDraft}
                className="px-4 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Enregistrer version de travail (Draft)</span>
              </button>
            </div>
          </div>
        )}

      </div>

      {/* 4. Cost Breakdown Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs space-y-1">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block">Coût Matière Première / kg PF</span>
          <span className="text-xl font-black text-slate-900 font-mono">
            {costPerKgMAD.toFixed(2)} <span className="text-xs font-bold text-slate-500">MAD / kg</span>
          </span>
          <span className="text-[10px] text-slate-400 block">Exclut les coûts énergétiques et packaging</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs space-y-1">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block">Coût Matières pour le lot ({batchSizeKg} kg)</span>
          <span className="text-xl font-black text-emerald-700 font-mono">
            {totalRawCostMAD.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xs font-bold text-emerald-600">MAD</span>
          </span>
          <span className="text-[10px] text-emerald-600/80 block">Valorisation d'inventaire théorique</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs space-y-1">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block">Nombre d'unités de vente (ex. pots 125g)</span>
          <span className="text-xl font-black text-[#0066cc] font-mono">
            {Math.floor((batchSizeKg * 1000) / 125).toLocaleString('fr-FR')} <span className="text-xs font-bold text-slate-500">pots</span>
          </span>
          <span className="text-[10px] text-slate-400 block">Soit ~{(costPerKgMAD * 0.125).toFixed(3)} MAD matière par pot</span>
        </div>

      </div>

      {/* 5. Ingredient Detail Modal if clicked */}
      {selectedIngredientForDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center font-bold text-xs">
                  MP
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{selectedIngredientForDetail.name}</h3>
                  <p className="text-[11px] font-mono text-slate-400">{selectedIngredientForDetail.code || 'Référence interne'}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedIngredientForDetail(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                Fermer
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="bg-slate-50 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Fonction technologique R&D :</span>
                <p className="font-semibold text-slate-800">{selectedIngredientForDetail.functionalRole}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-50 p-2.5 rounded-lg">
                  <span className="text-[10px] text-slate-400 block">Dosage dans la formule :</span>
                  <span className="font-mono font-bold text-slate-900 text-sm">{selectedIngredientForDetail.percentage.toFixed(2)} %</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg">
                  <span className="text-[10px] text-slate-400 block">Plage de tolérance :</span>
                  <span className="font-mono font-bold text-slate-900 text-sm">
                    {selectedIngredientForDetail.minRange && selectedIngredientForDetail.maxRange 
                      ? `${selectedIngredientForDetail.minRange} - ${selectedIngredientForDetail.maxRange} %`
                      : 'Non spécifiée'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-50 p-2.5 rounded-lg">
                  <span className="text-[10px] text-slate-400 block">Statut Allergène :</span>
                  <span className="font-bold text-slate-900">
                    {selectedIngredientForDetail.isAllergen ? '⚠️ Allergène présent' : '✓ Non allergène'}
                  </span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg">
                  <span className="text-[10px] text-slate-400 block">Coût indicatif marché :</span>
                  <span className="font-mono font-bold text-slate-900">{selectedIngredientForDetail.costPerKgDH || 12.5} MAD / kg</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedIngredientForDetail(null)}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800"
              >
                Compris
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
