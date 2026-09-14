import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Sliders, 
  ArrowRight,
  Sparkles,
  Layers
} from 'lucide-react';

interface LandingWhyUsProps {
  onEnterApp?: () => void;
  onScrollToSection?: (sectionId: string) => void;
}

export const LandingWhyUs: React.FC<LandingWhyUsProps> = ({
  onEnterApp,
  onScrollToSection
}) => {
  const pillars = [
    {
      id: 'expertise',
      title: 'Expertise métier',
      description: 'Contenus validés par des spécialistes du secteur.',
      icon: ShieldCheck
    },
    {
      id: 'time',
      title: 'Gain de temps',
      description: 'Accédez rapidement aux bonnes ressources.',
      icon: Clock
    },
    {
      id: 'reliability',
      title: 'Fiabilité',
      description: 'Des informations fiables et à jour.',
      icon: CheckCircle2
    },
    {
      id: 'scalability',
      title: 'Évolutivité',
      description: 'Une bibliothèque en constante expansion.',
      icon: TrendingUp
    },
    {
      id: 'flexibility',
      title: 'Flexibilité',
      description: 'Des abonnements adaptés à chaque profil.',
      icon: Sliders
    }
  ];

  return (
    <section id="why-us-section" className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column matching mockup */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              Pourquoi choisir <span className="text-[#0066cc]">FORMULAPRO®</span> ?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Une plateforme pensée par et pour les professionnels de l'agroalimentaire.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  if (onScrollToSection) onScrollToSection('how-it-works-section');
                  else if (onEnterApp) onEnterApp();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-colors"
              >
                <span>En savoir plus</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: 5 Pillars matching mockup */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.id}
                    className="p-4 bg-[#f8fbff] hover:bg-white rounded-2xl border border-blue-100 hover:border-blue-300 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center text-left hover:-translate-y-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center mb-3 border border-blue-100">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-1.5">
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
