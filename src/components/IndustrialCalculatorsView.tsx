import React, { useState } from 'react';
import { 
  Calculator, 
  Percent, 
  Coins, 
  ArrowRightLeft, 
  ClipboardCheck, 
  Printer, 
  RotateCcw, 
  Plus, 
  Trash2, 
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { Formulation } from '../types';

interface IndustrialCalculatorsViewProps {
  formulations: Formulation[];
  initialFormulation?: Formulation | null;
}

export const IndustrialCalculatorsView: React.FC<IndustrialCalculatorsViewProps> = ({
  formulations,
  initialFormulation
}) => {
  const [activeTab, setActiveTab] = useState<'batch' | 'percent' | 'costing' | 'converter' | 'checklist'>('batch');

  // -------------------------------------------------------------
  // Calculator A: Batch Scaling State
  // -------------------------------------------------------------
  const [selectedFormulationId, setSelectedFormulationId] = useState<string>(
    initialFormulation ? initialFormulation.id : formulations[0]?.id || ''
  );
  const [targetBatchKg, setTargetBatchKg] = useState<number>(1000);
  const [processLossPercent, setProcessLossPercent] = useState<number>(2.0); // 2% process loss default
  const [roundDecimals, setRoundDecimals] = useState<number>(2);

  const selectedFormulation = formulations.find(f => f.id === selectedFormulationId) || formulations[0];

  // Scale calculations
  const totalProductionNeededKg = targetBatchKg * (1 + processLossPercent / 100);
  const scaledIngredients = (selectedFormulation?.ingredients || []).map(ing => {
    const rawKg = (ing.percentage / 100) * totalProductionNeededKg;
    const finalKg = Number(rawKg.toFixed(roundDecimals));
    return {
      ...ing,
      scaledKg: finalKg,
      scaledGrams: Math.round(rawKg * 1000)
    };
  });

  // -------------------------------------------------------------
  // Calculator B: Percent & Mass Balance State
  // -------------------------------------------------------------
  const [balanceItems, setBalanceItems] = useState<Array<{ id: string; name: string; weightKg: number }>>([
    { id: '1', name: 'Phase aqueuse (Eau)', weightKg: 65.0 },
    { id: '2', name: 'Sucre cristallisé', weightKg: 25.0 },
    { id: '3', name: 'Jus concentré', weightKg: 8.5 },
    { id: '4', name: 'Pectine & Acide', weightKg: 1.5 },
  ]);

  const totalBalanceWeight = balanceItems.reduce((acc, item) => acc + (item.weightKg || 0), 0);

  const handleAddBalanceItem = () => {
    setBalanceItems(prev => [
      ...prev,
      { id: Date.now().toString(), name: `Composant ${prev.length + 1}`, weightKg: 5 }
    ]);
  };

  const handleUpdateBalanceItem = (id: string, field: 'name' | 'weightKg', val: any) => {
    setBalanceItems(prev => prev.map(item => item.id === id ? { ...item, [field]: val } : item));
  };

  const handleRemoveBalanceItem = (id: string) => {
    setBalanceItems(prev => prev.filter(item => item.id !== id));
  };

  // -------------------------------------------------------------
  // Calculator C: Industrial Costing State (DH)
  // -------------------------------------------------------------
  const [costBatchSizeKg, setCostBatchSizeKg] = useState<number>(1000);
  const [unitPackageSizeGrams, setUnitPackageSizeGrams] = useState<number>(370); // e.g. 370g jar
  const [packagingUnitCostDH, setPackagingUnitCostDH] = useState<number>(2.80); // Jar + cap + label + carton
  const [laborEnergyOverheadDH, setLaborEnergyOverheadDH] = useState<number>(1500); // Fixed batch operational cost
  const [targetMarginPercent, setTargetMarginPercent] = useState<number>(35); // 35% margin

  // Calculate raw materials cost for selected formulation scaled
  const rawMaterialsCostTotalDH = scaledIngredients.reduce((acc, ing) => {
    const unitCost = ing.costPerKgDH || 12.0;
    return acc + (ing.scaledKg * unitCost);
  }, 0);

  const totalFinishedUnits = Math.floor((costBatchSizeKg * 1000) / unitPackageSizeGrams);
  const totalPackagingCostDH = totalFinishedUnits * packagingUnitCostDH;
  const totalBatchCostDH = rawMaterialsCostTotalDH + totalPackagingCostDH + laborEnergyOverheadDH;
  const unitCostDH = totalFinishedUnits > 0 ? (totalBatchCostDH / totalFinishedUnits) : 0;
  const recommendedSellingPriceDH = targetMarginPercent < 100 ? (unitCostDH / (1 - targetMarginPercent / 100)) : unitCostDH * 1.5;
  const unitGrossProfitDH = Math.max(0, recommendedSellingPriceDH - unitCostDH);
  const markupPercent = unitCostDH > 0 ? ((recommendedSellingPriceDH - unitCostDH) / unitCostDH) * 100 : 0;
  const multiplierCoeff = unitCostDH > 0 ? (recommendedSellingPriceDH / unitCostDH) : 1;
  const totalBatchProfitDH = unitGrossProfitDH * totalFinishedUnits;

  // Batch identification for operator slip
  const [productionBatchCode, setProductionBatchCode] = useState('LOT-2026-B94');
  const [operatorName, setOperatorName] = useState('Amine Tazi (Atelier 2)');
  const [qaInspectorName, setQaInspectorName] = useState('Dr. Salma Alami (Qualité)');

  // -------------------------------------------------------------
  // Calculator D: Food Science Unit Converter
  // -------------------------------------------------------------
  const [brixInput, setBrixInput] = useState<number>(12);
  const sugarContentGL = (brixInput * 10).toFixed(1);
  const estimatedDensity = (1 + (brixInput / (258.6 - (brixInput * 0.879)))).toFixed(3);

  const [celsiusInput, setCelsiusInput] = useState<number>(85);
  const fahrenheitResult = ((celsiusInput * 9/5) + 32).toFixed(1);

  const [barInput, setBarInput] = useState<number>(2.5);
  const psiResult = (barInput * 14.5038).toFixed(1);
  const kpaResult = (barInput * 100).toFixed(0);

  // Volume / Mass / Density calculation
  const [liquidVolumeL, setLiquidVolumeL] = useState<number>(500);
  const [liquidDensity, setLiquidDensity] = useState<number>(1.045);
  const calculatedMassKg = (liquidVolumeL * liquidDensity).toFixed(2);

  // -------------------------------------------------------------
  // Calculator E: Production Batch Checklist State
  // -------------------------------------------------------------
  const [checklist, setChecklist] = useState([
    { id: '1', category: 'Préparation', label: 'Nettoyage NEP/CIP de la cuve et validation écouvillon ATP', done: true },
    { id: '2', category: 'Préparation', label: 'Étalonnage des balances de pesée (Poids étalons certifiés)', done: true },
    { id: '3', category: 'Matières premières', label: 'Contrôle des numéros de lots et DLUO de chaque ingrédient', done: false },
    { id: '4', category: 'Matières premières', label: 'Pré-dispersion à sec des hydrocolloïdes pour éviter les grumeaux', done: false },
    { id: '5', category: 'Procédé & CCP', label: 'Contrôle du barème de pasteurisation (Température & temps de maintien)', done: false },
    { id: '6', category: 'Procédé & CCP', label: 'Mesure du pH produit fini sur pH-mètre étalonné à 20°C', done: false },
    { id: '7', category: 'Procédé & CCP', label: 'Mesure du degré Brix au réfractomètre optique ou numérique', done: false },
    { id: '8', category: 'Conditionnement', label: 'Test d\'étanchéité sous cloche à vide des premiers contenants fermés', done: false },
    { id: '9', category: 'Conditionnement', label: 'Vérification du marquage jet d\'encre (N° Lot + Date Limite)', done: false },
    { id: '10', category: 'Clôture de lot', label: 'Prélèvement d\'échantillons de l\'échantillothèque (Conservation 18 mois)', done: false }
  ]);

  const toggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  return (
    <div className="space-y-6">
      
      {/* Title Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#005596] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Outils & Calculateurs professionnels
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Calculatrices industrielles vérifiables pour le dimensionnement de lots, les coûts de revient et le contrôle qualité.
            </p>
          </div>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto self-start md:self-auto">
          <button
            onClick={() => setActiveTab('batch')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'batch'
                ? 'bg-white text-[#005596] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Calcul de Lot</span>
          </button>

          <button
            onClick={() => setActiveTab('percent')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'percent'
                ? 'bg-white text-[#005596] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Percent className="w-3.5 h-3.5" />
            <span>Balance & %</span>
          </button>

          <button
            onClick={() => setActiveTab('costing')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'costing'
                ? 'bg-white text-[#005596] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Coins className="w-3.5 h-3.5" />
            <span>Coût de Revient</span>
          </button>

          <button
            onClick={() => setActiveTab('converter')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'converter'
                ? 'bg-white text-[#005596] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>Convertisseur</span>
          </button>

          <button
            onClick={() => setActiveTab('checklist')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'checklist'
                ? 'bg-white text-[#005596] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Checklist Lot</span>
          </button>
        </div>
      </div>

      {/* TAB A: BATCH SCALING CALCULATOR */}
      {activeTab === 'batch' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Select formulation */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Formulation source :
                </label>
                <select
                  value={selectedFormulationId}
                  onChange={(e) => setSelectedFormulationId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
                >
                  {formulations.map(f => (
                    <option key={f.id} value={f.id}>
                      {f.code} - {f.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Target Batch Quantity */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Taille de lot cible (kg) :
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={1}
                    max={100000}
                    value={targetBatchKg}
                    onChange={(e) => setTargetBatchKg(Math.max(1, Number(e.target.value)))}
                    className="w-full p-2.5 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    kg
                  </span>
                </div>
              </div>

              {/* Process loss */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Pertes procédé estimées (%) :
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    max={15}
                    step={0.5}
                    value={processLossPercent}
                    onChange={(e) => setProcessLossPercent(Number(e.target.value))}
                    className="w-full p-2.5 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    %
                  </span>
                </div>
              </div>

            </div>

            {/* Scale-up Notice */}
            <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Règle de sécurité industrielle :</span> Pour obtenir {targetBatchKg} kg de produit conditionné avec {processLossPercent}% de pertes matière (collage parois cuve, tuyauteries, dégazage), la préparation totale requise est de <span className="font-bold text-slate-950">{totalProductionNeededKg.toFixed(2)} kg</span>.
              </div>
            </div>

            {/* Scaled Ingredients Weigh Sheet (Bordereau de pesée) */}
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-[#005596]" />
                    <span>Bordereau de pesée opérateur &mdash; Lot #{targetBatchKg} kg</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Formule : {selectedFormulation?.title} (Code : {selectedFormulation?.code})
                  </p>
                </div>

                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimer le bordereau</span>
                </button>
              </div>

              <div className="overflow-x-auto mt-3">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100/80 text-slate-600 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">Ingrédient</th>
                      <th className="py-2.5 px-3 text-right">Formule (%)</th>
                      <th className="py-2.5 px-3 text-right">Pesée requise (kg)</th>
                      <th className="py-2.5 px-3 text-right">Pesée en grammes (g)</th>
                      <th className="py-2.5 px-3 text-center">Pointage Opérateur</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {scaledIngredients.map((ing) => (
                      <tr key={ing.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          {ing.name}
                          <span className="block text-[11px] font-normal text-slate-400">{ing.functionalRole}</span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-600">
                          {ing.percentage.toFixed(2)} %
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-sm font-extrabold text-[#005596]">
                          {ing.scaledKg.toLocaleString('fr-FR', { minimumFractionDigits: roundDecimals })} kg
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-xs text-slate-500">
                          {ing.scaledGrams.toLocaleString('fr-FR')} g
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <input type="checkbox" className="w-4 h-4 rounded text-[#0095d9] border-slate-300 focus:ring-0 cursor-pointer" />
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-blue-50/60 font-bold text-slate-900 border-t-2 border-blue-200">
                      <td className="py-3 px-3">TOTAL DU LOT À PESER</td>
                      <td className="py-3 px-3 text-right font-mono text-blue-800">100.00 %</td>
                      <td className="py-3 px-3 text-right font-mono text-sm text-blue-900 font-black">
                        {scaledIngredients.reduce((acc, i) => acc + i.scaledKg, 0).toFixed(2)} kg
                      </td>
                      <td colSpan={2} className="py-3 px-3 text-xs text-slate-500 font-normal">
                        Conforme au rendement cible {targetBatchKg} kg
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB B: PERCENTAGE & MASS BALANCE */}
      {activeTab === 'percent' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Calculateur de pourcentage & Balance de matière
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Saisissez les poids mesurés de chaque constituant pour dériver automatiquement la composition centésimale (%).
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={() => {
                  // Normalize all items to total exactly 100 kg
                  if (balanceItems.length === 0 || totalBalanceWeight === 0) return;
                  const ratio = 100 / totalBalanceWeight;
                  setBalanceItems(prev => prev.map(item => ({
                    ...item,
                    weightKg: Number((item.weightKg * ratio).toFixed(2))
                  })));
                }}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                title="Normaliser automatiquement la formule pour atteindre exactement 100.00 kg"
              >
                <span>Normaliser à 100.00 kg</span>
              </button>

              <button
                onClick={handleAddBalanceItem}
                className="px-3 py-1.5 bg-[#005596] hover:bg-[#004275] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un composant</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Nom du composant</th>
                  <th className="py-2.5 px-3 text-right">Masse mesurée (kg)</th>
                  <th className="py-2.5 px-3 text-right">Fraction massique (%)</th>
                  <th className="py-2.5 px-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {balanceItems.map((item) => {
                  const percent = totalBalanceWeight > 0 ? (item.weightKg / totalBalanceWeight) * 100 : 0;
                  return (
                    <tr key={item.id}>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => handleUpdateBalanceItem(item.id, 'name', e.target.value)}
                          className="w-full p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                        />
                      </td>
                      <td className="py-2 px-3 text-right">
                        <input
                          type="number"
                          step={0.1}
                          min={0}
                          value={item.weightKg}
                          onChange={(e) => handleUpdateBalanceItem(item.id, 'weightKg', Math.max(0, Number(e.target.value)))}
                          className="w-28 p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold text-right"
                        />
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-bold text-blue-700 text-sm">
                        {percent.toFixed(2)} %
                      </td>
                      <td className="py-2 px-3 text-center">
                        <button
                          onClick={() => handleRemoveBalanceItem(item.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-slate-50 font-bold text-slate-900 border-t-2 border-slate-200">
                  <td className="py-3 px-3">MASSE TOTALE DU MÉLANGE</td>
                  <td className="py-3 px-3 text-right font-mono text-sm text-[#005596]">
                    {totalBalanceWeight.toFixed(2)} kg
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-emerald-700 text-sm">
                    100.00 %
                  </td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB C: INDUSTRIAL COSTING & MARGIN */}
      {activeTab === 'costing' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Calculateur de Coût de Revient Industriel & Prix de Vente
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Évaluez le prix de revient matière première, emballage et frais d'atelier pour déterminer votre marge brute et prix unitaire.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Lot (kg) :</label>
              <input
                type="number"
                value={costBatchSizeKg}
                onChange={(e) => setCostBatchSizeKg(Math.max(1, Number(e.target.value)))}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Format unitaire (g) :</label>
              <input
                type="number"
                value={unitPackageSizeGrams}
                onChange={(e) => setUnitPackageSizeGrams(Math.max(10, Number(e.target.value)))}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Packaging unitaire (DH) :</label>
              <input
                type="number"
                step={0.1}
                value={packagingUnitCostDH}
                onChange={(e) => setPackagingUnitCostDH(Number(e.target.value))}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Marge brute visée (%) :</label>
              <input
                type="number"
                value={targetMarginPercent}
                onChange={(e) => setTargetMarginPercent(Number(e.target.value))}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
              />
            </div>
          </div>

          {/* Results Summary KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-xl">
              <p className="text-xs font-semibold text-blue-700">Nombre d'unités produites</p>
              <p className="text-2xl font-black text-slate-900 mt-1">
                {totalFinishedUnits.toLocaleString('fr-FR')} <span className="text-xs font-normal text-slate-500">pots/flacons</span>
              </p>
            </div>

            <div className="p-4 bg-emerald-50/70 border border-emerald-100 rounded-xl">
              <p className="text-xs font-semibold text-emerald-700">Coût total matières premières</p>
              <p className="text-2xl font-black text-slate-900 mt-1">
                {rawMaterialsCostTotalDH.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} <span className="text-xs font-normal text-slate-500">DH</span>
              </p>
            </div>

            <div className="p-4 bg-purple-50/70 border border-purple-100 rounded-xl">
              <p className="text-xs font-semibold text-purple-700">Coût de revient unitaire (PRU)</p>
              <p className="text-2xl font-black text-purple-900 mt-1">
                {unitCostDH.toFixed(2)} <span className="text-xs font-normal text-slate-500">DH / unité</span>
              </p>
            </div>

            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl">
              <p className="text-xs font-semibold text-amber-800">Prix de vente conseillé (HT)</p>
              <p className="text-2xl font-black text-amber-900 mt-1">
                {recommendedSellingPriceDH.toFixed(2)} <span className="text-xs font-normal text-slate-500">DH HT</span>
              </p>
            </div>
          </div>

          {/* Detailed Margin & Profit Breakdown */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-500 font-medium block">Marge brute unitaire :</span>
              <span className="text-base font-black text-emerald-700">{unitGrossProfitDH.toFixed(2)} DH / pot</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Bénéfice brut du lot :</span>
              <span className="text-base font-black text-blue-900">{totalBatchProfitDH.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} DH</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Taux de marque (sur coût) :</span>
              <span className="text-base font-black text-purple-800">{markupPercent.toFixed(1)} %</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Coefficient multiplicateur :</span>
              <span className="text-base font-black text-amber-800">{multiplierCoeff.toFixed(2)}x</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB D: FOOD SCIENCE CONVERTER */}
      {activeTab === 'converter' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Brix Converter */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Réfractométrie & Degré Brix (°Bx)
            </h3>
            <p className="text-[11px] text-slate-400">Normalisé à 20°C</p>
            <div>
              <label className="text-xs text-slate-500 font-semibold block mb-1">Degré Brix mesuré :</label>
              <input
                type="number"
                step={0.5}
                value={brixInput}
                onChange={(e) => setBrixInput(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
              />
            </div>
            <div className="p-3 bg-blue-50/80 rounded-xl text-xs space-y-1">
              <p><span className="font-semibold text-slate-700">Teneur en sucre :</span> <strong className="text-blue-900">{sugarContentGL} g/L</strong></p>
              <p><span className="font-semibold text-slate-700">Densité relative :</span> <strong className="text-blue-900">{estimatedDensity}</strong></p>
            </div>
          </div>

          {/* Temperature Converter */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Barème de pasteurisation
            </h3>
            <p className="text-[11px] text-slate-400">Conversion thermique</p>
            <div>
              <label className="text-xs text-slate-500 font-semibold block mb-1">Température en °C :</label>
              <input
                type="number"
                value={celsiusInput}
                onChange={(e) => setCelsiusInput(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
              />
            </div>
            <div className="p-3 bg-orange-50/80 rounded-xl text-xs space-y-1">
              <p><span className="font-semibold text-slate-700">Équivalent Fahrenheit :</span> <strong className="text-orange-900">{fahrenheitResult} °F</strong></p>
              <p><span className="font-semibold text-slate-700">Température absolue :</span> <strong className="text-slate-800">{(celsiusInput + 273.15).toFixed(1)} K</strong></p>
            </div>
          </div>

          {/* Pressure Converter */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Pression d'homogénéisation & Cuves
            </h3>
            <p className="text-[11px] text-slate-400">Autoclave & manomètre</p>
            <div>
              <label className="text-xs text-slate-500 font-semibold block mb-1">Pression en bar :</label>
              <input
                type="number"
                step={0.5}
                value={barInput}
                onChange={(e) => setBarInput(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
              />
            </div>
            <div className="p-3 bg-purple-50/80 rounded-xl text-xs space-y-1">
              <p><span className="font-semibold text-slate-700">Équivalent PSI :</span> <strong className="text-purple-900">{psiResult} psi</strong></p>
              <p><span className="font-semibold text-slate-700">Équivalent kPa :</span> <strong className="text-slate-800">{kpaResult} kPa</strong></p>
            </div>
          </div>

          {/* Volume to Mass with Density */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Volume &rarr; Masse (Densité &rho;)
            </h3>
            <p className="text-[11px] text-slate-400">m = V &times; &rho; avec correction liquide</p>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-0.5">Volume liquide (L) :</label>
                <input
                  type="number"
                  value={liquidVolumeL}
                  onChange={(e) => setLiquidVolumeL(Math.max(0, Number(e.target.value)))}
                  className="w-full p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 font-semibold block mb-0.5">Densité &rho; (kg/L) :</label>
                <input
                  type="number"
                  step={0.005}
                  value={liquidDensity}
                  onChange={(e) => setLiquidDensity(Math.max(0.1, Number(e.target.value)))}
                  className="w-full p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-900"
                />
              </div>
            </div>
            <div className="p-3 bg-emerald-50/80 rounded-xl text-xs space-y-1 mt-2">
              <p className="flex justify-between items-center"><span className="font-semibold text-slate-700">Masse nette :</span> <strong className="text-emerald-900 text-sm font-mono">{calculatedMassKg} kg</strong></p>
            </div>
          </div>

        </div>
      )}

      {/* TAB E: PRODUCTION BATCH CHECKLIST */}
      {activeTab === 'checklist' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Checklist d'assurance qualité & Libération de lot
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Protocole de validation étape par étape avant démarrage et avant libération commerciale du lot.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {checklist.filter(c => c.done).length} / {checklist.length} points vérifiés
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {checklist.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleChecklist(item.id)}
                className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50 px-2 rounded-lg cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => {}}
                    className="w-4 h-4 rounded text-[#0095d9] border-slate-300 focus:ring-0 cursor-pointer"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      {item.category}
                    </span>
                    <span className={`text-xs sm:text-sm font-medium ${item.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {item.label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
