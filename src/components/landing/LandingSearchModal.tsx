import React, { useState, useEffect, useRef } from 'react';
import { Search, X, FlaskConical, Layers, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';
import { Sector, Formulation, TechnicalGuide, NavigationTab } from '../../types';

interface LandingSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  sectors: Sector[];
  formulations: Formulation[];
  guides: TechnicalGuide[];
  onSelectSector: (sector: Sector) => void;
  onSelectFormulation: (formulation: Formulation) => void;
  onEnterApp: (tab?: NavigationTab) => void;
}

export const LandingSearchModal: React.FC<LandingSearchModalProps> = ({
  isOpen,
  onClose,
  sectors,
  formulations,
  guides,
  onSelectSector,
  onSelectFormulation,
  onEnterApp
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const trimmedQuery = query.trim().toLowerCase();

  const matchingSectors = trimmedQuery
    ? sectors.filter(s => s.name.toLowerCase().includes(trimmedQuery) || s.description.toLowerCase().includes(trimmedQuery)).slice(0, 4)
    : [];

  const matchingFormulations = trimmedQuery
    ? formulations.filter(f => 
        f.title.toLowerCase().includes(trimmedQuery) || 
        f.code.toLowerCase().includes(trimmedQuery) || 
        f.sectorName.toLowerCase().includes(trimmedQuery) ||
        f.ingredients.some(ing => ing.name.toLowerCase().includes(trimmedQuery))
      ).slice(0, 6)
    : [];

  const matchingGuides = trimmedQuery
    ? guides.filter(g => g.title.toLowerCase().includes(trimmedQuery) || g.sector.toLowerCase().includes(trimmedQuery)).slice(0, 3)
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="fixed inset-0"
        onClick={onClose}
      />

      <div className="bg-[#0b1e36] w-full max-w-2xl rounded-2xl border border-slate-700 shadow-2xl overflow-hidden relative z-10 text-white">
        
        {/* Search Input Header */}
        <div className="p-4 border-b border-slate-700 flex items-center gap-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une formulation, ingrédient (ex: pectine, yaourt, mayonnaise, brioche)..."
            className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-black/40 border border-slate-700 rounded">
            ESC
          </kbd>
        </div>

        {/* Search Results Content */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6 custom-scrollbar">
          
          {trimmedQuery === '' ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-xs text-slate-400">
                Tapez au moins une lettre pour explorer instantanément les 40 secteurs et +800 formulations.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {['Mayonnaise', 'Pectine', 'Yaourt', 'Jus d\'orange', 'Brioche', 'Chocolat'].map((sug) => (
                  <button
                    key={sug}
                    onClick={() => setQuery(sug)}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-cyan-300 border border-white/10"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          ) : matchingSectors.length === 0 && matchingFormulations.length === 0 && matchingGuides.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <p className="text-sm font-bold text-slate-300">Aucun résultat trouvé pour "{query}"</p>
              <p className="text-xs text-slate-500">Essayez un autre terme ou explorez directement le catalogue complet.</p>
            </div>
          ) : (
            <>
              {/* Formulations Results */}
              {matchingFormulations.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-cyan-400 uppercase tracking-wider font-mono">
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>Formulations ({matchingFormulations.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingFormulations.map((form) => (
                      <div
                        key={form.id}
                        onClick={() => {
                          onClose();
                          onSelectFormulation(form);
                          onEnterApp('formulation-detail');
                        }}
                        className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 hover:border-cyan-500/40 cursor-pointer flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-cyan-400 font-bold">{form.code}</span>
                            <span className="text-xs font-bold text-white">{form.title}</span>
                          </div>
                          <span className="text-[11px] text-slate-400">{form.sectorName}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sectors Results */}
              {matchingSectors.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-blue-400 uppercase tracking-wider font-mono">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Secteurs Industriels ({matchingSectors.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingSectors.map((sec) => (
                      <div
                        key={sec.id}
                        onClick={() => {
                          onClose();
                          onSelectSector(sec);
                          onEnterApp('sectors');
                        }}
                        className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 hover:border-blue-500/40 cursor-pointer flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <span className="text-xs font-bold text-white block">{sec.name}</span>
                          <span className="text-[11px] text-slate-400">{sec.productCount} formules</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Guides Results */}
              {matchingGuides.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-400 uppercase tracking-wider font-mono">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Guides de fabrication ({matchingGuides.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingGuides.map((guide) => (
                      <div
                        key={guide.id}
                        onClick={() => {
                          onClose();
                          onEnterApp('processes');
                        }}
                        className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 hover:border-emerald-500/40 cursor-pointer flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <span className="text-xs font-bold text-white block">{guide.title}</span>
                          <span className="text-[11px] text-slate-400">{guide.sector} &bull; {guide.level}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

        </div>

        {/* Footer info */}
        <div className="p-3 bg-black/40 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Plateforme FORMULAPRO® certifiée</span>
          <button
            onClick={() => {
              onClose();
              onEnterApp('formulations');
            }}
            className="text-cyan-400 font-bold hover:underline flex items-center gap-1"
          >
            <span>Voir tout le catalogue</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

      </div>
    </div>
  );
};
