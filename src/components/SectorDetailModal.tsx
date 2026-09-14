import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Layers, ShieldCheck, ChevronRight, Lock, CheckCircle, Calculator } from 'lucide-react';
import { Sector, Formulation, TechnicalGuide, UserProfile } from '../types';

interface SectorDetailModalProps {
  sector: Sector;
  onBack: () => void;
  formulations: Formulation[];
  guides: TechnicalGuide[];
  onSelectFormulation: (formulation: Formulation) => void;
  onOpenCalculator: (formulation: Formulation) => void;
  user: UserProfile;
  onUpgradePrompt: () => void;
}

export const SectorDetailModal: React.FC<SectorDetailModalProps> = ({
  sector,
  onBack,
  formulations,
  onSelectFormulation,
  onOpenCalculator,
  user,
  onUpgradePrompt
}) => {
  const [activeSubcategory, setActiveSubcategory] = useState<string>('all');
  const sectorFormulations = formulations.filter(f => f.sectorId === sector.id || f.sectorName.toLowerCase() === sector.name.toLowerCase());

  // Check if user has permission to access a formulation
  const canAccess = (requiredPlan: 'free' | 'essential' | 'pro' | 'enterprise') => {
    if (user.role === 'admin') return true;
    if (requiredPlan === 'free') return true;
    if (requiredPlan === 'essential') return user.plan === 'essential' || user.plan === 'pro' || user.plan === 'enterprise';
    if (requiredPlan === 'pro') return user.plan === 'pro' || user.plan === 'enterprise';
    if (requiredPlan === 'enterprise') return user.plan === 'enterprise';
    return false;
  };

  return (
    <div className="space-y-6">
      
      {/* Back button and breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <button
          onClick={onBack}
          className="flex items-center gap-1 font-semibold text-[#005596] hover:text-[#008cc9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à tous les secteurs</span>
        </button>
        <span>/</span>
        <span className="text-slate-800 font-bold">{sector.name}</span>
      </div>

      {/* Sector Hero Card */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="relative h-48 sm:h-64 w-full overflow-hidden">
          <img
            src={sector.imageUrl}
            alt={sector.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0095d9] text-white">
                Secteur #{sector.number}
              </span>
              <span className="text-xs font-medium text-slate-300">
                {sector.productCount} produits référencés
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{sector.name}</h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-3xl leading-relaxed">
              {sector.description}
            </p>
          </div>
        </div>

        {/* Subcategories Filter Chips */}
        <div className="p-4 bg-slate-50/80 border-t border-slate-200/80 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 mr-1">
            Catégories :
          </span>
          <button
            onClick={() => setActiveSubcategory('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              activeSubcategory === 'all'
                ? 'bg-[#005596] text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            Toutes ({((sector.featuredProducts || []).length) + sectorFormulations.length})
          </button>
          {(sector.subcategories || []).map((sub, i) => (
            <button
              key={i}
              onClick={() => setActiveSubcategory(sub)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                activeSubcategory === sub
                  ? 'bg-[#005596] text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      {/* Formulations List for this sector */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#0095d9]" />
              <span>Formulations techniques documentées ({sectorFormulations.length})</span>
            </h2>
            <p className="text-xs text-slate-500">
              Formules industrielles avec composition massique %, paramètres physico-chimiques et barèmes thermiques.
            </p>
          </div>
        </div>

        {sectorFormulations.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
            <p className="text-sm font-semibold text-slate-700">Formulations en cours d'audit scientifique</p>
            <p className="text-xs text-slate-500 mt-1">
              Les experts FORMULAPRO finalisent la documentation pilote pour ce secteur.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sectorFormulations.map((form) => {
              const accessible = canAccess(form.requiredPlan);

              return (
                <div
                  key={form.id}
                  id={`formulation-card-${form.id}`}
                  className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-[#0095d9] transition-all duration-200 shadow-2xs hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    {/* Badges & Plan requirement */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60">
                          {form.code}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          v{form.version}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {form.validationStatus === 'expert_validated' && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            <ShieldCheck className="w-3 h-3" />
                            Expert Validé
                          </span>
                        )}
                        {form.validationStatus === 'reference' && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                            <CheckCircle className="w-3 h-3" />
                            Référence
                          </span>
                        )}
                        {form.validationStatus === 'pilot_tested' && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                            Testé Pilote
                          </span>
                        )}

                        {/* Plan Tag */}
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          form.requiredPlan === 'free'
                            ? 'bg-emerald-100 text-emerald-800'
                            : form.requiredPlan === 'essential'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {form.requiredPlan === 'free' ? 'Gratuit' : form.requiredPlan}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {form.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                      {form.description}
                    </p>

                    {/* Key Technical Specs Pills */}
                    <div className="mt-3 grid grid-cols-3 gap-2 p-2 bg-slate-50 rounded-xl border border-slate-100 text-center">
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Brix / ES</p>
                        <p className="text-xs font-bold text-slate-700">{form.properties?.brix || form.properties?.dryMatter || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">pH Cible</p>
                        <p className="text-xs font-bold text-slate-700">{form.properties?.ph || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">DLUO</p>
                        <p className="text-xs font-bold text-slate-700">{form.properties?.dluo || '12 mois'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    {accessible ? (
                      <>
                        <button
                          onClick={() => onOpenCalculator(form)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5"
                          title="Ouvrir dans la calculatrice de lot"
                        >
                          <Calculator className="w-3.5 h-3.5 text-[#0095d9]" />
                          <span>Calculateur</span>
                        </button>

                        <button
                          onClick={() => onSelectFormulation(form)}
                          className="px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] transition-colors flex items-center gap-1 shadow-xs"
                        >
                          <span>Consulter la page dédiée</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <div className="w-full flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                          <Lock className="w-4 h-4 text-amber-500" />
                          <span>Forfait {form.requiredPlan.toUpperCase()} requis</span>
                        </div>
                        <button
                          onClick={onUpgradePrompt}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition-colors"
                        >
                          Débloquer l'accès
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

      {/* Featured Products in this Sector */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#0095d9]" />
          <span>Produits industriels phares répertoriés dans {sector.name}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(sector.featuredProducts || []).map((prod, idx) => (
            <div key={idx} className="p-3 bg-slate-50 hover:bg-blue-50/50 rounded-xl border border-slate-200/80 transition-colors">
              <p className="text-xs font-bold text-slate-800">{prod}</p>
              <span className="text-[11px] text-[#0095d9] font-medium mt-1 inline-block">
                Fiche produit disponible
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
