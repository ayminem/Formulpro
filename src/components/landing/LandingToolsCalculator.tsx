import React, { useState } from 'react';
import { 
  Calculator, 
  Scale, 
  Coins, 
  ArrowRightLeft, 
  TrendingDown, 
  ClipboardCheck, 
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Zap,
  Sliders
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingToolsCalculatorProps {
  onEnterApp: (tab?: NavigationTab) => void;
}

export const LandingToolsCalculator: React.FC<LandingToolsCalculatorProps> = ({
  onEnterApp
}) => {
  // 6 Tools from the mockup
  const tools = [
    {
      id: 'batch',
      title: 'Calculateur de lot',
      description: 'Adapter vos recettes',
      icon: Calculator,
      badge: 'Essentiel'
    },
    {
      id: 'mass-balance',
      title: 'Bilan massique',
      description: 'Contrôler vos équilibres',
      icon: Scale,
      badge: 'Précision'
    },
    {
      id: 'costing',
      title: 'Coût de revient',
      description: 'Optimiser vos marges',
      icon: Coins,
      badge: 'Rentabilité'
    },
    {
      id: 'converter',
      title: 'Convertisseur d\'unités',
      description: 'Plus de 50 unités',
      icon: ArrowRightLeft,
      badge: 'Instantané'
    },
    {
      id: 'losses',
      title: 'Pertes procédé',
      description: 'Anticiper vos rendements',
      icon: TrendingDown,
      badge: 'Rendement'
    },
    {
      id: 'checklist',
      title: 'Checklist production',
      description: 'Sécuriser votre fabrication',
      icon: ClipboardCheck,
      badge: 'Qualité'
    }
  ];

  // Interactive Live Batch Scaler Simulation
  const [targetBatchKg, setTargetBatchKg] = useState<number>(500);
  const [activePreset, setActivePreset] = useState<'mayo' | 'jus' | 'sauce'>('mayo');

  const presets = {
    mayo: {
      name: 'Mayonnaise Gastronomique 70% MG',
      base: 100,
      ingredients: [
        { name: 'Huile végétale raffinée', pct: 70.0, costPerKg: 1.85 },
        { name: 'Eau adoucie', pct: 17.5, costPerKg: 0.02 },
        { name: 'Jaune d\'œuf pasteurisé', pct: 5.5, costPerKg: 4.60 },
        { name: 'Moutarde & condiments', pct: 4.8, costPerKg: 2.30 },
        { name: 'Vinaigre & stabilisants', pct: 2.2, costPerKg: 1.95 }
      ]
    },
    jus: {
      name: 'Jus d\'Orange & Pulpe Flash',
      base: 100,
      ingredients: [
        { name: 'Eau osmosée', pct: 55.0, costPerKg: 0.02 },
        { name: 'Concentré de jus d\'orange 65°Bx', pct: 35.0, costPerKg: 3.20 },
        { name: 'Sirop de sucre 65°Bx', pct: 9.0, costPerKg: 1.15 },
        { name: 'Acide citrique & arômes', pct: 1.0, costPerKg: 3.80 }
      ]
    },
    sauce: {
      name: 'Sauce Tomate Cuisinée Herbes',
      base: 100,
      ingredients: [
        { name: 'Purée de tomate double concentré', pct: 40.0, costPerKg: 1.45 },
        { name: 'Eau de dilution', pct: 45.0, costPerKg: 0.02 },
        { name: 'Huile d\'olive vierge extra', pct: 6.0, costPerKg: 7.20 },
        { name: 'Oignons & ail sués', pct: 5.0, costPerKg: 2.10 },
        { name: 'Sel, sucre & basilic', pct: 4.0, costPerKg: 3.50 }
      ]
    }
  };

  const currentPreset = presets[activePreset];
  const totalCost = currentPreset.ingredients.reduce((acc, ing) => {
    const qty = (targetBatchKg * ing.pct) / 100;
    return acc + qty * ing.costPerKg;
  }, 0);

  const costPerKg = totalCost / targetBatchKg;

  return (
    <section id="tools-section" className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching mockup */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Outils & calculateurs
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-500 font-medium">
              Des outils puissants pour gagner en précision et en productivité.
            </p>
          </div>

          <button
            onClick={() => onEnterApp('tools')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group shrink-0"
          >
            <span>Voir tous les outils</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Tools Row matching mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-10">
          {tools.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.id}
                onClick={() => onEnterApp('tools')}
                className="group cursor-pointer bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-blue-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0066cc] text-[#0066cc] group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors line-clamp-1">
                  {t.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                  {t.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Live Tool Preview Box */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-md text-left">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simulateur interactif en direct</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Dimensionnez un lot de production en 1 clic
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Ajustez le volume souhaité et visualisez automatiquement les pesées réelles et le coût matière.
              </p>
            </div>

            {/* Recipe Presets */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 hidden sm:inline">Recette démo :</span>
              {(['mayo', 'jus', 'sauce'] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => setActivePreset(key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activePreset === key 
                      ? 'bg-[#0066cc] text-white shadow-sm' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {key === 'mayo' ? 'Mayonnaise' : key === 'jus' ? 'Jus d\'orange' : 'Sauce tomate'}
                </button>
              ))}
            </div>
          </div>

          {/* Scaler Controls & Live Output */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Interactive Slider */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-700 uppercase">Taille du lot cible</span>
                  <span className="text-xl font-black text-[#0066cc] font-mono">{targetBatchKg.toLocaleString('fr-FR')} kg</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="5000"
                  step="20"
                  value={targetBatchKg}
                  onChange={(e) => setTargetBatchKg(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0066cc]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1 font-mono">
                  <span>20 kg (Labo/Pilote)</span>
                  <span>1 000 kg</span>
                  <span>5 000 kg (Industriel)</span>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex items-center gap-2">
                {[100, 250, 500, 1000, 2500].map((kg) => (
                  <button
                    key={kg}
                    onClick={() => setTargetBatchKg(kg)}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                      targetBatchKg === kg 
                        ? 'bg-blue-50 border-[#0066cc] text-[#0066cc]' 
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {kg} kg
                  </button>
                ))}
              </div>

              {/* Cost Summary Box */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Coût matière total</span>
                  <span className="text-lg font-black text-slate-900 font-mono">
                    {totalCost.toFixed(2)} €
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Coût au kg</span>
                  <span className="text-lg font-black text-emerald-600 font-mono">
                    {costPerKg.toFixed(2)} € / kg
                  </span>
                </div>
              </div>

              <button
                onClick={() => onEnterApp('tools')}
                className="w-full py-3 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors"
              >
                <span>Ouvrir dans l'atelier de calcul FORMULAPRO®</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Real-time Ingredient Table */}
            <div className="lg:col-span-7 bg-slate-50 rounded-xl p-4 border border-slate-200/80">
              <div className="flex items-center justify-between mb-3 px-2">
                <span className="text-xs font-bold text-slate-800">{currentPreset.name}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Pesée exacte (100.0%)</span>
              </div>

              <div className="space-y-2">
                {currentPreset.ingredients.map((ing) => {
                  const calculatedKg = (targetBatchKg * ing.pct) / 100;
                  return (
                    <div 
                      key={ing.name}
                      className="bg-white p-2.5 rounded-lg border border-slate-200/80 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0066cc]" />
                        <span className="font-semibold text-slate-800">{ing.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-slate-500 text-[11px]">{ing.pct.toFixed(1)} %</span>
                        <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-xs min-w-[75px] text-right">
                          {calculatedKg.toFixed(2)} kg
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
