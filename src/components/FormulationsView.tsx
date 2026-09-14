import React, { useState } from 'react';
import { 
  FlaskConical, 
  Search, 
  Filter, 
  ShieldCheck, 
  CheckCircle, 
  Calculator, 
  ChevronRight, 
  Bookmark, 
  Lock,
  Sparkles,
  Layers
} from 'lucide-react';
import { Formulation, Sector, UserProfile } from '../types';

interface FormulationsViewProps {
  formulations: Formulation[];
  sectors: Sector[];
  user: UserProfile;
  onSelectFormulation: (formulation: Formulation) => void;
  onOpenCalculator: (formulation: Formulation) => void;
  onToggleFavorite: (id: string) => void;
  onUpgradePrompt: () => void;
}

export const FormulationsView: React.FC<FormulationsViewProps> = ({
  formulations,
  sectors,
  user,
  onSelectFormulation,
  onOpenCalculator,
  onToggleFavorite,
  onUpgradePrompt
}) => {
  const [search, setSearch] = useState('');
  const [selectedSectorId, setSelectedSectorId] = useState('all');
  const [selectedPlan, setSelectedPlan] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const canAccess = (requiredPlan: 'free' | 'essential' | 'pro' | 'enterprise') => {
    if (user.role === 'admin') return true;
    if (requiredPlan === 'free') return true;
    if (requiredPlan === 'essential') return user.plan === 'essential' || user.plan === 'pro' || user.plan === 'enterprise';
    if (requiredPlan === 'pro') return user.plan === 'pro' || user.plan === 'enterprise';
    if (requiredPlan === 'enterprise') return user.plan === 'enterprise';
    return false;
  };

  const filtered = formulations.filter(f => {
    const matchSearch = 
      f.title.toLowerCase().includes(search.toLowerCase()) ||
      f.code.toLowerCase().includes(search.toLowerCase()) ||
      f.sectorName.toLowerCase().includes(search.toLowerCase()) ||
      f.ingredients.some(i => i.name.toLowerCase().includes(search.toLowerCase()));

    const matchSector = selectedSectorId === 'all' || f.sectorId === selectedSectorId;
    const matchPlan = selectedPlan === 'all' || f.requiredPlan === selectedPlan;
    const matchLevel = selectedLevel === 'all' || f.level === selectedLevel;

    return matchSearch && matchSector && matchPlan && matchLevel;
  });

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#005596] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
            <FlaskConical className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Bibliothèque de Formulations Industrielles
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Formules agroalimentaires complètes avec composition centésimale %, paramètres physico-chimiques et barèmes thermiques validés.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-blue-50/70 border border-blue-100 px-3.5 py-2 rounded-xl text-xs font-semibold text-blue-900 shrink-0">
          <Layers className="w-4 h-4 text-[#0095d9]" />
          <span>{filtered.length} formules répertoriées</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Recherche (Code, ingrédient...)"
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
            />
          </div>

          {/* Sector filter */}
          <div>
            <select
              value={selectedSectorId}
              onChange={(e) => setSelectedSectorId(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
            >
              <option value="all">Tous les secteurs ({sectors.length})</option>
              {sectors.map(sec => (
                <option key={sec.id} value={sec.id}>
                  {sec.number}. {sec.name}
                </option>
              ))}
            </select>
          </div>

          {/* Plan filter */}
          <div>
            <select
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
            >
              <option value="all">Tous les forfaits</option>
              <option value="free">Gratuit</option>
              <option value="essential">Essentiel</option>
              <option value="pro">Professionnel</option>
            </select>
          </div>

          {/* Level filter */}
          <div>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
            >
              <option value="all">Tous les niveaux techniques</option>
              <option value="Débutant">Débutant</option>
              <option value="Intermédiaire">Intermédiaire</option>
              <option value="Professionnel">Professionnel</option>
            </select>
          </div>

        </div>
      </div>

      {/* Formulations Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
          <FlaskConical className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">Aucune formulation trouvée</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Aucun résultat ne correspond à vos filtres actuels. Essayez d'élargir votre recherche ou de réinitialiser les filtres.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedSectorId('all');
              setSelectedPlan('all');
              setSelectedLevel('all');
            }}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((form) => {
            const accessible = canAccess(form.requiredPlan);
            const isFavorite = user.savedFavorites.includes(form.id);

            return (
              <div
                key={form.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#0095d9] transition-all duration-200 p-5 shadow-2xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Top badges */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60">
                        {form.code}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">v{form.version}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onToggleFavorite(form.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isFavorite ? 'text-rose-500 bg-rose-50' : 'text-slate-400 hover:text-slate-600'
                        }`}
                        title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                      >
                        <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
                      </button>

                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        form.requiredPlan === 'free'
                          ? 'bg-emerald-100 text-emerald-800'
                          : form.requiredPlan === 'essential'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {form.requiredPlan}
                      </span>
                    </div>
                  </div>

                  {/* Sector info */}
                  <span className="text-[11px] font-semibold text-[#005596] block mb-1">
                    {form.sectorName} &bull; {form.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {form.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {form.description}
                  </p>

                  {/* Tech specs bar */}
                  <div className="mt-3 grid grid-cols-3 gap-1.5 p-2 bg-slate-50 rounded-xl border border-slate-100 text-center">
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-bold block">Brix / ES</span>
                      <span className="text-xs font-bold text-slate-700">{form.properties?.brix || form.properties?.dryMatter || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-bold block">pH</span>
                      <span className="text-xs font-bold text-slate-700">{form.properties?.ph || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-bold block">DLUO</span>
                      <span className="text-xs font-bold text-slate-700">{form.properties?.dluo || '12 mois'}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  {accessible ? (
                    <>
                      <button
                        onClick={() => onOpenCalculator(form)}
                        className="px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1 transition-colors"
                        title="Dimensionner un lot"
                      >
                        <Calculator className="w-3.5 h-3.5 text-[#0095d9]" />
                        <span>Calculer</span>
                      </button>

                      <button
                        onClick={() => onSelectFormulation(form)}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] transition-colors flex items-center gap-1 shadow-xs"
                      >
                        <span>Consulter la page</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    <div className="w-full flex items-center justify-between">
                      <span className="text-xs text-amber-700 font-semibold flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5 text-amber-500" />
                        <span>Plan {form.requiredPlan.toUpperCase()}</span>
                      </span>
                      <button
                        onClick={onUpgradePrompt}
                        className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition-colors"
                      >
                        Débloquer
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
