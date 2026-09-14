import React from 'react';
import { 
  Play, 
  Crown, 
  ArrowRight, 
  Search, 
  CheckCircle2, 
  CreditCard, 
  Rocket, 
  FlaskConical 
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingHowItWorksProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection?: (sectionId: string) => void;
}

export const LandingHowItWorks: React.FC<LandingHowItWorksProps> = ({
  onEnterApp,
  onScrollToSection
}) => {
  const steps = [
    {
      num: 1,
      title: 'Découvrir',
      description: 'Explorez les secteurs et les ressources.'
    },
    {
      num: 2,
      title: 'Choisir',
      description: 'Trouvez ce dont vous avez besoin.'
    },
    {
      num: 3,
      title: 'Accéder',
      description: 'Créez un compte ou choisissez votre abonnement.'
    },
    {
      num: 4,
      title: 'Développer',
      description: 'Utilisez les ressources pour vos projets.'
    }
  ];

  return (
    <section id="how-it-works-section" className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Comment ça marche ?
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-500 font-medium">
            En 4 étapes simples, accédez à tout l'univers FORMULAPRO®.
          </p>
        </div>

        {/* 3-Part Row matching mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* 1. Left Visual / Innovation Card matching mockup */}
          <div className="lg:col-span-3 relative rounded-2xl overflow-hidden shadow-md group min-h-[220px]">
            <img
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80"
              alt="Innovation laboratoire et qualité alimentaire"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
            
            <div className="absolute inset-0 p-4 flex flex-col justify-end text-left text-white">
              <div className="flex items-center gap-2 p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <div className="w-7 h-7 rounded-full bg-white text-[#0066cc] flex items-center justify-center shrink-0 shadow-sm">
                  <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
                </div>
                <span className="text-xs font-bold leading-tight">
                  Innovation alimentaire au service de la qualité.
                </span>
              </div>
            </div>
          </div>

          {/* 2. Middle 4 Steps matching mockup */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-center">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left">
              {steps.map((step) => (
                <div key={step.num} className="relative">
                  <div className="w-8 h-8 rounded-full bg-[#0066cc] text-white font-black text-xs flex items-center justify-center mb-3 shadow-md mx-auto sm:mx-0">
                    {step.num}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Right Subscription Callout Card matching mockup */}
          <div className="lg:col-span-3 bg-gradient-to-br from-[#0a2540] to-[#041427] text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl text-left border border-slate-800">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4 border border-white/10">
                <Crown className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-black text-white mb-1.5">
                Choisissez votre plan
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Accédez à tout le potentiel de FORMULAPRO®.
              </p>
            </div>

            <div className="mt-6">
              <button
                onClick={() => {
                  if (onScrollToSection) onScrollToSection('pricing-section');
                  else onEnterApp('subscription');
                }}
                className="w-full py-2.5 bg-white hover:bg-slate-100 text-[#0066cc] text-xs font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Voir les abonnements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
