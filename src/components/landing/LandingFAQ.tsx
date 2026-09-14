import React, { useState } from 'react';
import { ChevronDown, ArrowRight, HelpCircle, MessageSquare } from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingFAQProps {
  onEnterApp?: (tab?: NavigationTab) => void;
}

export const LandingFAQ: React.FC<LandingFAQProps> = ({ onEnterApp }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqItems = [
    {
      q: "Qu'est-ce que FORMULAPRO® ?",
      a: "FORMULAPRO® est la plateforme SaaS B2B de référence dédiée aux professionnels de l'agroalimentaire. Elle centralise plus de 800 formulations industrielles éprouvées, des diagrammes de fabrication détaillés, des guides de maîtrise HACCP/sanitaire et des calculateurs de lots précis pour accélérer le développement et la production alimentaire."
    },
    {
      q: "Quels secteurs sont couverts ?",
      a: "FORMULAPRO® couvre l'ensemble des 40 filières de l'industrie agroalimentaire : produits laitiers, sauces & émulsions, boissons & nectars, boulangerie industrielle, pâtisserie, confiserie, corps gras, arômes & extraits, plats cuisinés, produits traiteur, alternatives végétales et nutrition spécialisée."
    },
    {
      q: "Qui peut utiliser la plateforme ?",
      a: "La plateforme s'adresse à tous les acteurs de la filière : ingénieurs R&D, responsables qualité & production, artisans, porteurs de projets, PME et grands groupes industriels, ainsi qu'aux consultants et formateurs techniques en technologie alimentaire."
    },
    {
      q: "Y a-t-il un accès gratuit ?",
      a: "Oui ! Le plan Découverte est 100% gratuit et sans limite de durée. Il permet de consulter une sélection de 50 formulations de base, d'explorer les fiches sectorielles et de tester notre calculateur de lots."
    },
    {
      q: "Quels types de formulations sont disponibles ?",
      a: "Nos formulations incluent des recettes industrielles complètes avec pourcentages précis au centième, bilans massiques 100%, paramètres physico-chimiques (°Brix, pH, viscosité, densité, extrait sec), barèmes thermiques de pasteurisation/stérilisation et points critiques de contrôle (CCP)."
    },
    {
      q: "Comment fonctionne l'accès premium ?",
      a: "Les abonnements Essentiel et Professionnel débloquent instantanément l'ensemble des formulations avancées, les guides de fabrication complets, les simulateurs de coûts de revient et l'export PDF/Excel certifié, avec ou sans engagement annuel (-20%)."
    }
  ];

  return (
    <section id="faq-section" className="py-14 sm:py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column matching mockup */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Support & Réponses</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Questions fréquentes
            </h2>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Trouvez rapidement les réponses à vos questions techniques et commerciales.
            </p>
            
            <div className="pt-2">
              <button
                onClick={() => onEnterApp && onEnterApp('support')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group"
              >
                <span>Voir toutes les FAQ & contacter le support</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Clean Accordion matching mockup */}
          <div className="lg:col-span-8 space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {item.q}
                    </span>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'bg-blue-50 text-[#0066cc] rotate-180' : 'bg-slate-100 text-slate-500'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
