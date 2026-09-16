import React from 'react';
import { FlaskConical, ArrowRight } from 'lucide-react';
import { NavigationTab } from '../../types';

interface SectorBottomCtaProps {
  onNavigateTab: (tab: NavigationTab) => void;
}

export const SectorBottomCta: React.FC<SectorBottomCtaProps> = ({
  onNavigateTab,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#003870] via-[#005596] to-[#0066cc] text-white p-6 sm:p-8 shadow-xl border border-blue-400/20">
      {/* Background ambient elements */}
      <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-32 h-32 rounded-full bg-sky-300/10 blur-xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Left: Icon & Text */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-white shrink-0 shadow-inner">
            <FlaskConical className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
          </div>

          <div>
            <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight leading-tight">
              Accédez à toutes les ressources de votre secteur
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-blue-100 font-normal leading-relaxed">
              Formulations, guides, procédés, outils et documents techniques en un seul endroit.
            </p>
          </div>
        </div>

        {/* Right: CTA Button */}
        <div className="shrink-0">
          <button
            onClick={() => onNavigateTab('subscription')}
            className="w-full sm:w-auto py-3 px-6 rounded-xl bg-white hover:bg-slate-50 text-[#005596] hover:text-[#003870] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-black/10 transition-all transform hover:-translate-y-0.5 cursor-pointer group"
          >
            <span>Créer un compte gratuitement</span>
            <ArrowRight className="w-4 h-4 text-[#005596] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
};
