import React from 'react';
import { Formulation, NavigationTab } from '../../types';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Flame } from 'lucide-react';

interface LandingFormulationsProps {
  formulations: Formulation[];
  onSelectFormulation: (formulation: Formulation) => void;
  onEnterApp: (tab?: NavigationTab) => void;
}

export const LandingFormulations: React.FC<LandingFormulationsProps> = ({
  formulations,
  onSelectFormulation,
  onEnterApp
}) => {
  // 4 Featured Formulations matching the exact mockup
  const featuredCards = [
    {
      id: 'yaourt-nature',
      code: 'FOR-LAI-002',
      name: 'Yaourt nature',
      tierBadge: 'Gratuit',
      tierType: 'free',
      sector: 'Produits laitiers',
      level: 'Intermédiaire',
      description: 'Formulation optimisée pour une texture onctueuse et un goût naturel.',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
      specs: {
        ph: '4.45 ± 0.10',
        brix: '13.5°Bx',
        dluo: '28 jours'
      }
    },
    {
      id: 'jus-orange',
      code: 'FOR-BOI-014',
      name: 'Jus d\'orange',
      tierBadge: 'Premium',
      tierType: 'premium',
      sector: 'Boissons',
      level: 'Professionnel',
      description: 'Formule naturelle avec paramètres de pasteurisation et conservation.',
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
      specs: {
        ph: '3.65 ± 0.10',
        brix: '11.8°Bx',
        dluo: '12 mois'
      }
    },
    {
      id: 'gateau-chocolat',
      code: 'FOR-PAT-009',
      name: 'Gâteau au chocolat',
      tierBadge: 'Premium',
      tierType: 'premium',
      sector: 'Pâtisserie',
      level: 'Expert',
      description: 'Recette de base avec étapes simples et conseils pratiques.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
      specs: {
        ph: '6.20 ± 0.20',
        brix: 'N/A',
        dluo: '21 jours'
      }
    },
    {
      id: 'margarine-vegetale',
      code: 'FOR-GRA-005',
      name: 'Margarine végétale',
      tierBadge: 'Essentiel',
      tierType: 'essential',
      sector: 'Matières grasses',
      level: 'Intermédiaire',
      description: 'Alternative végétale avec équilibre nutritionnel optimisé.',
      image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80',
      specs: {
        ph: '5.10 ± 0.15',
        brix: '4.0°Bx',
        dluo: '6 mois'
      }
    }
  ];

  const handleCardClick = (item: typeof featuredCards[0]) => {
    const matched = formulations.find(f => 
      f.name.toLowerCase().includes(item.name.toLowerCase().slice(0, 5)) ||
      f.code.toLowerCase() === item.code.toLowerCase() ||
      f.id === item.id
    ) || formulations[0];

    if (matched) {
      onSelectFormulation(matched);
    } else {
      onEnterApp('formulations');
    }
  };

  return (
    <section id="formulations-section" className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching mockup */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Formulations à la une
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-500 font-medium">
              Des exemples concrets pour vous inspirer et booster vos projets.
            </p>
          </div>

          <button
            onClick={() => onEnterApp('formulations')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group shrink-0"
          >
            <span>Voir toutes les formulations (+800)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 Cards Grid matching mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCards.map((item) => {
            return (
              <div
                key={item.id}
                onClick={() => handleCardClick(item)}
                className="group cursor-pointer bg-[#fbfdff] hover:bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-blue-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 text-left"
              >
                <div>
                  {/* Photo Thumbnail with Tier Pill */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Tier Badge Top Left */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg shadow-sm ${
                        item.tierType === 'premium'
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                          : item.tierType === 'essential'
                          ? 'bg-[#0066cc] text-white'
                          : 'bg-emerald-600 text-white'
                      }`}>
                        {item.tierBadge}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    
                    {/* Tags matching mockup */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-50 text-[#0066cc] border border-blue-100">
                        {item.sector}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600">
                        {item.level}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors">
                      {item.name}
                    </h3>

                    {/* Description */}
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    {/* Fast specs preview */}
                    <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                      <div className="bg-slate-50 p-1.5 rounded-lg">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">pH</span>
                        <span className="text-[11px] font-bold text-slate-800 font-mono">{item.specs.ph}</span>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-lg">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">Brix / ES</span>
                        <span className="text-[11px] font-bold text-slate-800 font-mono">{item.specs.brix}</span>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-lg">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">DLUO</span>
                        <span className="text-[11px] font-bold text-slate-800">{item.specs.dluo}</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Card Footer Link matching mockup */}
                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0066cc] group-hover:text-[#0052a3]">
                    <span>Voir la fiche</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
