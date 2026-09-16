import React from 'react';
import { Search, SlidersHorizontal, Briefcase, ArrowRight, RotateCcw, Check } from 'lucide-react';
import { NavigationTab } from '../../types';

export type ContentTypeFilter = 'formulations' | 'guides' | 'raw_materials' | 'technical_sheets' | 'quality';
export type AccessLevelFilter = 'public' | 'free' | 'essential' | 'pro' | 'enterprise';
export type SortOption = 'popular' | 'recent' | 'alphabetical' | 'resources_count';

interface SectorFiltersSidebarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedContentTypes: ContentTypeFilter[];
  onToggleContentType: (type: ContentTypeFilter) => void;
  selectedAccessLevels: AccessLevelFilter[];
  onToggleAccessLevel: (level: AccessLevelFilter) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
  onResetFilters: () => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const SectorFiltersSidebar: React.FC<SectorFiltersSidebarProps> = ({
  searchQuery,
  onSearchChange,
  selectedContentTypes,
  onToggleContentType,
  selectedAccessLevels,
  onToggleAccessLevel,
  sortOption,
  onSortChange,
  onlyFavorites,
  onToggleOnlyFavorites,
  onResetFilters,
  onNavigateTab,
}) => {
  const CONTENT_TYPE_OPTIONS: { id: ContentTypeFilter; label: string; count: number }[] = [
    { id: 'formulations', label: 'Formulations', count: 320 },
    { id: 'guides', label: 'Guides & Procédés', count: 180 },
    { id: 'raw_materials', label: 'Produits & Matières premières', count: 140 },
    { id: 'technical_sheets', label: 'Fiches techniques', count: 90 },
    { id: 'quality', label: 'Ressources qualité', count: 70 },
  ];

  const ACCESS_LEVEL_OPTIONS: { id: AccessLevelFilter; label: string; count: number }[] = [
    { id: 'public', label: 'Public', count: 250 },
    { id: 'free', label: 'Compte gratuit', count: 180 },
    { id: 'essential', label: 'Abonnement essentiel', count: 120 },
    { id: 'pro', label: 'Abonnement professionnel', count: 80 },
    { id: 'enterprise', label: 'Abonnement entreprise', count: 50 },
  ];

  const hasActiveFilters = 
    searchQuery.trim() !== '' || 
    selectedContentTypes.length > 0 || 
    selectedAccessLevels.length > 0 || 
    onlyFavorites ||
    sortOption !== 'popular';

  return (
    <div className="space-y-5">
      
      {/* Filters Card Container */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-5">
        
        {/* Header & Reset Button */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#0066cc]" />
            <h2 className="text-base font-bold text-slate-900">Filtres</h2>
          </div>

          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="text-xs font-semibold text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Réinitialiser</span>
            </button>
          )}
        </div>

        {/* 1. Recherche Input */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
            Recherche
          </label>
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher un secteur..."
              className="w-full pl-3 pr-8 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20 focus:outline-hidden transition-all"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 pointer-events-none" />
          </div>
        </div>

        {/* 2. Type de contenu */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
            Type de contenu
          </label>
          <div className="space-y-2">
            {CONTENT_TYPE_OPTIONS.map((item) => {
              const isChecked = selectedContentTypes.includes(item.id);
              return (
                <label
                  key={item.id}
                  className="flex items-center justify-between gap-2 text-xs text-slate-600 hover:text-slate-900 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      onClick={() => onToggleContentType(item.id)}
                      className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                        isChecked
                          ? 'bg-[#0066cc] border-[#0066cc] text-white'
                          : 'border-slate-300 bg-white group-hover:border-slate-400'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="truncate">{item.label}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">
                    ({item.count})
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* 3. Niveau d'accès */}
        <div className="pt-3 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
            Niveau d'accès
          </label>
          <div className="space-y-2">
            {ACCESS_LEVEL_OPTIONS.map((item) => {
              const isChecked = selectedAccessLevels.includes(item.id);
              return (
                <label
                  key={item.id}
                  className="flex items-center justify-between gap-2 text-xs text-slate-600 hover:text-slate-900 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      onClick={() => onToggleAccessLevel(item.id)}
                      className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                        isChecked
                          ? 'bg-[#0066cc] border-[#0066cc] text-white'
                          : 'border-slate-300 bg-white group-hover:border-slate-400'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="truncate">{item.label}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">
                    ({item.count})
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* 4. Trier par */}
        <div className="pt-3 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
            Trier par
          </label>
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="w-full py-2 px-3 text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-semibold focus:bg-white focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20 focus:outline-hidden transition-all cursor-pointer"
          >
            <option value="popular">Plus populaires</option>
            <option value="recent">Plus récents</option>
            <option value="alphabetical">Ordre alphabétique (A-Z)</option>
            <option value="resources_count">Nombre de ressources (Décroissant)</option>
          </select>
        </div>

      </div>

      {/* CTA Card in Sidebar: "Besoin d'une formulation spécifique ?" */}
      <div className="rounded-2xl bg-gradient-to-b from-[#09172f] to-[#040c1b] text-white p-5 border border-slate-800 shadow-md relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#0066cc]/20 blur-2xl pointer-events-none" />

        {/* Icon in soft blue container */}
        <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#38bdf8] mb-3.5">
          <Briefcase className="w-5 h-5" />
        </div>

        {/* Content */}
        <h3 className="text-sm font-bold text-white leading-snug">
          Besoin d'une formulation spécifique ?
        </h3>

        <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
          Notre équipe d'experts vous accompagne dans vos projets de développement produit.
        </p>

        {/* Action Button */}
        <button
          onClick={() => onNavigateTab('support')}
          className="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer group"
        >
          <span>Nous contacter</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

    </div>
  );
};
