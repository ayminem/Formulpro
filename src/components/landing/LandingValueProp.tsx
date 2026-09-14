import React from 'react';
import { 
  FlaskConical, 
  BookOpen, 
  Calculator, 
  FileText, 
  Crown, 
  ArrowRight 
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingValuePropProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const LandingValueProp: React.FC<LandingValuePropProps> = ({
  onEnterApp,
  onScrollToSection
}) => {
  const features = [
    {
      id: 'formulations',
      title: 'Formulations',
      description: 'Accédez à des formulations professionnelles et validées par secteur.',
      icon: FlaskConical,
      cta: 'Découvrir',
      target: 'formulations-section',
      tab: 'formulations' as NavigationTab
    },
    {
      id: 'guides',
      title: 'Guides & Procédés',
      description: 'Apprenez avec des guides pratiques et des procédures industrielles.',
      icon: BookOpen,
      cta: 'Découvrir',
      target: 'guides-section',
      tab: 'processes' as NavigationTab
    },
    {
      id: 'tools',
      title: 'Outils professionnels',
      description: 'Calculez, dimensionnez, optimisez avec nos outils spécialisés.',
      icon: Calculator,
      cta: 'Découvrir',
      target: 'tools-section',
      tab: 'tools' as NavigationTab
    },
    {
      id: 'resources',
      title: 'Ressources techniques',
      description: 'Consultez fiches techniques, référentiels qualité et documents réglementaires.',
      icon: FileText,
      cta: 'Découvrir',
      target: 'tools-section',
      tab: 'technical-sheets' as NavigationTab
    },
    {
      id: 'plans',
      title: 'Abonnements',
      description: 'Choisissez le plan adapté à vos besoins et accédez au contenu premium.',
      icon: Crown,
      cta: 'Voir les plans',
      target: 'pricing-section',
      tab: 'subscription' as NavigationTab
    }
  ];

  return (
    <section className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching mockup */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Une solution complète pour les professionnels de l'agroalimentaire
          </h2>
          <p className="mt-2 text-base text-slate-500 font-medium">
            Tout ce dont vous avez besoin, dans un seul espace.
          </p>
        </div>

        {/* 5 Feature Cards Grid matching mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                className="group relative bg-[#f8fbff] hover:bg-white rounded-2xl p-5 border border-blue-100/80 hover:border-blue-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left hover:-translate-y-1"
              >
                <div>
                  {/* Icon Box */}
                  <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-[#0066cc] text-[#0066cc] group-hover:text-white flex items-center justify-center mb-4 transition-all duration-300 border border-blue-100/80">
                    <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors mb-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom CTA Link */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center">
                  <button
                    onClick={() => {
                      if (item.target) onScrollToSection(item.target);
                      else onEnterApp(item.tab);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0066cc] group-hover:text-[#0052a3] group-hover:underline"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
