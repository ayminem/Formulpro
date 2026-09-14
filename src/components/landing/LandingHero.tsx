import React, { useState } from 'react';
import { 
  ArrowRight, 
  FlaskConical, 
  CheckCircle2, 
  Layers, 
  Calculator, 
  CreditCard,
  BookOpen,
  Sparkles,
  Sliders,
  Check,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingHeroProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
  onExploreSectors: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onEnterApp,
  onScrollToSection,
  onExploreSectors
}) => {
  const [activeRecipeIndex, setActiveRecipeIndex] = useState(0);

  const heroRecipes = [
    {
      name: 'Nectar de Fruits & Pulpe',
      sector: 'Boissons & Jus',
      yield: '100%',
      ph: '4,2',
      brix: '12,5',
      viscosity: '180 mPa·s',
      dluo: '12 mois',
      ccp: 'Pasteurisation Flash 92°C / 20s'
    },
    {
      name: 'Mayonnaise Émulsionnée 70%',
      sector: 'Sauces & Condiments',
      yield: '99,5%',
      ph: '3,75',
      brix: '4,2',
      viscosity: '42 000 cP',
      dluo: '9 mois',
      ccp: 'Acidification pH < 3.85'
    },
    {
      name: 'Yaourt Brassé Onctueux',
      sector: 'Produits Laitiers',
      yield: '100%',
      ph: '4,45',
      brix: '14,0',
      viscosity: '3 500 cP',
      dluo: '28 jours (4°C)',
      ccp: 'Fermentation 42°C & Arrêt de froid'
    }
  ];

  const currentRecipe = heroRecipes[activeRecipeIndex];

  return (
    <section id="hero-section" className="relative pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-18 lg:pb-20 overflow-hidden bg-gradient-to-b from-[#f0f7ff]/70 via-[#f8fafc] to-white">
      
      {/* Subtle background ambient blur */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-cyan-100/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Core Positioning & Value Messaging */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Eyebrow matching mockup */}
            <div className="inline-block">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0066cc] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
                PLATEFORME PROFESSIONNELLE
              </span>
            </div>

            {/* Main Headline matching mockup */}
            <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[46px] font-black text-slate-900 leading-[1.14] tracking-tight">
              La plateforme pour formuler, développer et produire les produits alimentaires de demain.
            </h1>

            {/* Subtitle matching mockup */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl">
              <strong className="text-slate-800 font-semibold">FORMULAPRO®</strong> rassemble les formulations, procédés de fabrication, guides techniques et outils professionnels dont vous avez besoin pour développer vos produits alimentaires avec plus de méthode, de précision et d'efficacité.
            </p>

            {/* CTA Buttons matching mockup */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onEnterApp('dashboard')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-sm sm:text-base font-bold rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl transition-all active:scale-95 group"
              >
                <span>Découvrir FORMULAPRO®</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreSectors}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm sm:text-base font-bold rounded-xl shadow-xs transition-all hover:border-slate-300"
              >
                <span>Explorer les secteurs</span>
              </button>
            </div>

            {/* 4 Stats / Trust badges matching mockup */}
            <div className="pt-6 border-t border-slate-200/70 grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                  <Layers className="w-4 h-4 text-[#0066cc]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">40 secteurs</div>
                  <div className="text-[10px] text-slate-500">agroalimentaires</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                  <BookOpen className="w-4 h-4 text-[#0066cc]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">800+ formulations</div>
                  <div className="text-[10px] text-slate-500">et ressources</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                  <Calculator className="w-4 h-4 text-[#0066cc]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Outils & calculateurs</div>
                  <div className="text-[10px] text-slate-500">professionnels</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                  <CreditCard className="w-4 h-4 text-[#0066cc]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Accès selon</div>
                  <div className="text-[10px] text-slate-500">votre abonnement</div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Hero Visual with Interactive Floating Formulation Card */}
          <div className="lg:col-span-5 relative">
            
            {/* Visual Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-900 aspect-[4/3] sm:aspect-[16/11]">
              
              {/* High Quality Food Science & Ingredients Background Image */}
              <img
                src="https://images.unsplash.com/photo-1579165466741-7f35e4755660?auto=format&fit=crop&w=1200&q=80"
                alt="Ingénieur agroalimentaire R&D et ingrédients"
                className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent pointer-events-none" />

              {/* Bottom Ingredients Banner */}
              <div className="absolute bottom-3 left-3 right-3 p-3 bg-white/90 backdrop-blur-md rounded-xl border border-white/40 shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold text-slate-900">R&D & Contrôle Qualité</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {heroRecipes.map((r, i) => (
                    <button
                      key={r.name}
                      onClick={() => setActiveRecipeIndex(i)}
                      className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all ${
                        activeRecipeIndex === i 
                          ? 'bg-[#0066cc] text-white shadow-xs' 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {r.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Formulation Spec Card matching exact mockup */}
            <div className="absolute -top-4 sm:-top-6 -right-2 sm:-right-4 w-64 sm:w-72 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-2xl border border-slate-200/80 z-20 text-left animate-in fade-in slide-in-from-right-4 duration-300">
              
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0 border border-blue-100">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Formulation</div>
                  <div className="text-[10px] text-slate-500 font-medium">Bilan massique 100%</div>
                </div>
              </div>

              {/* Checklist matching mockup */}
              <div className="mt-3.5 space-y-2">
                
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[2.5]" />
                    <span>pH cible</span>
                  </div>
                  <span className="font-bold text-slate-900 font-mono">{currentRecipe.ph}</span>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[2.5]" />
                    <span>°Brix / Extrait Sec</span>
                  </div>
                  <span className="font-bold text-slate-900 font-mono">{currentRecipe.brix}°Bx</span>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[2.5]" />
                    <span>Viscosité</span>
                  </div>
                  <span className="font-bold text-slate-900">{currentRecipe.viscosity}</span>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[2.5]" />
                    <span>DLUO</span>
                  </div>
                  <span className="font-bold text-slate-900">{currentRecipe.dluo}</span>
                </div>

              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-medium">{currentRecipe.sector}</span>
                <button
                  onClick={() => onEnterApp('formulations')}
                  className="text-[11px] font-bold text-[#0066cc] hover:underline flex items-center gap-1"
                >
                  <span>Tester cette formule</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
