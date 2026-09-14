import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Scale, 
  FlaskConical, 
  FileCheck, 
  AlertCircle,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const LandingTrustQuality: React.FC = () => {
  const standards = [
    {
      icon: ShieldCheck,
      title: 'Normes Marocaines & Internationales (NM & ONSSA)',
      desc: 'Formulations et dosages d\'additifs rigoureusement alignés sur les textes réglementaires et arrêtés d\'étiquetage.',
      badge: 'Conformité'
    },
    {
      icon: Award,
      title: 'Codex Alimentarius (FAO / OMS)',
      desc: 'Spécifications de pureté, limites maximales de résidus (LMR) et bonnes pratiques de sécurité sanitaire.',
      badge: 'International'
    },
    {
      icon: FileCheck,
      title: 'Démarche HACCP & ISO 22000',
      desc: 'Points critiques (CCP) identifiés à chaque étape clé (acidification, barème thermique, filtration, détection des métaux).',
      badge: 'Sécurité Sanitaire'
    },
    {
      icon: FlaskConical,
      title: 'Validation Pilote & Rhéologique',
      desc: 'Paramètres physico-chimiques réalistes (°Brix, pH actif, viscosité, extrait sec) testés sur des matrices reproductibles.',
      badge: 'Reproductibilité'
    }
  ];

  return (
    <section className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Sécurité & Rigueur Scientifique</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Une conformité réglementaire et analytique irréprochable
          </h2>
          
          <p className="mt-2 text-sm sm:text-base text-slate-500 font-medium leading-relaxed">
            La sécurité du consommateur et la conformité légale sont au cœur de chaque formulation hébergée sur FORMULAPRO®.
          </p>
        </div>

        {/* 4 Standards Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {standards.map((std, idx) => {
            const Icon = std.icon;
            return (
              <div
                key={idx}
                className="bg-[#f8fbff] rounded-2xl border border-blue-100/80 p-5 space-y-3 flex flex-col justify-between hover:shadow-lg transition-all hover:bg-white hover:border-blue-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center border border-blue-100">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white text-[#0066cc] border border-blue-100 shadow-xs">
                      {std.badge}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">{std.title}</h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {std.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[11px] font-medium text-emerald-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Audit technique validé</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Responsible Industry Notice Box */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3 max-w-3xl mx-auto text-left">
          <AlertCircle className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs text-slate-600">
            <h4 className="font-bold text-slate-900">Engagement de Qualité Industrielle :</h4>
            <p className="leading-relaxed">
              Les recettes et procédés de FORMULAPRO® constituent des bases techniques fiables et éprouvées. La transposition industrielle est facilitée grâce à nos bilans massiques et contrôles CCP intégrés.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
