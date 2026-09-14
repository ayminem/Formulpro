import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2, FlaskConical } from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingFinalCTAProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const LandingFinalCTA: React.FC<LandingFinalCTAProps> = ({
  onEnterApp,
  onScrollToSection
}) => {
  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-[#f8fafc] to-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Banner Card */}
        <div className="bg-gradient-to-br from-[#0a2540] to-[#041427] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>Prêt à industrialiser vos formulations ?</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              Développez vos produits avec une plateforme pensée pour les professionnels.
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Accédez dès maintenant aux 40 filières de transformation, plus de 800 formulations standardisées, barèmes HACCP et calculateurs de lots pour accélérer vos lancements sur le marché.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => onEnterApp('dashboard')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-sm font-bold rounded-xl shadow-lg transition-all"
              >
                <span>Découvrir FORMULAPRO®</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onScrollToSection('pricing-section')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-bold rounded-xl backdrop-blur-sm transition-all"
              >
                <span>Voir les abonnements</span>
              </button>
            </div>

            {/* Badges */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Accès immédiat sans installation</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Normes NM & Codex Alimentarius</span>
              </div>
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-amber-400" />
                <span>+800 Formules reproductibles</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
