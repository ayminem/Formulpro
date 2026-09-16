import React from 'react';
import { Search, ChevronRight, X, Sparkles } from 'lucide-react';
import { NavigationTab } from '../../types';

interface SectorHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const SectorHero: React.FC<SectorHeroProps> = ({
  searchQuery,
  onSearchChange,
  onNavigateTab,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#09152b] text-white shadow-xl border border-slate-800">
      {/* Background with layered gradient and high-quality agro-food photography matching the screenshot */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Dark rich blue gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071120] via-[#091833]/95 to-transparent z-10" />
        
        {/* Right Food Visual (Citrus, berries, fresh mint, vibrant produce) */}
        <img
          src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=85"
          alt="Ingrédients et produits agroalimentaires frais"
          className="absolute right-0 top-0 w-full md:w-3/5 h-full object-cover object-center opacity-40 md:opacity-65 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#071120] via-transparent to-transparent z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 px-6 py-8 sm:px-10 sm:py-12 max-w-3xl">
        
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-4" aria-label="Fil d'Ariane">
          <button
            onClick={() => onNavigateTab('dashboard')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Accueil
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          <span className="text-sky-400 font-semibold">Secteurs</span>
        </nav>

        {/* Pill Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0095d9]/20 border border-[#0095d9]/40 text-[#38bdf8] text-xs font-black tracking-wider uppercase mb-3">
          <Sparkles className="w-3 h-3 text-[#38bdf8]" />
          <span>NOS SECTEURS</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
          Explorez les secteurs <br className="hidden sm:block" />
          de l'<span className="text-[#00d2ff] bg-gradient-to-r from-[#00d2ff] to-[#38bdf8] bg-clip-text text-transparent">agroalimentaire</span>
        </h1>

        {/* Description */}
        <p className="mt-3 text-sm sm:text-base text-slate-200 font-normal leading-relaxed max-w-xl">
          Retrouvez toutes nos formulations, guides et ressources techniques classées par secteur d'activité.
        </p>

        {/* Search Bar in Hero */}
        <div className="mt-6 max-w-xl">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher un secteur (laitier, sauces, boissons, boulangerie...)..."
              className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white text-slate-900 text-sm font-medium placeholder:text-slate-400 shadow-lg border-0 focus:ring-4 focus:ring-[#0095d9]/40 focus:outline-hidden transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3.5 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                title="Effacer la recherche"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
