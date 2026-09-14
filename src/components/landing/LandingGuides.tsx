import React, { useState } from 'react';
import { 
  BookOpen, 
  ArrowRight, 
  ShieldCheck, 
  Flame, 
  CheckCircle2, 
  Layers,
  Thermometer,
  Clock,
  Settings,
  AlertOctagon
} from 'lucide-react';
import { TechnicalGuide, NavigationTab } from '../../types';

interface LandingGuidesProps {
  guides: TechnicalGuide[];
  onEnterApp: (tab?: NavigationTab) => void;
}

export const LandingGuides: React.FC<LandingGuidesProps> = ({
  guides,
  onEnterApp
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const sampleProcessSteps = [
    {
      stepNum: 1,
      title: 'Phase Aqueuse & Hydratation des Hydrocolloïdes',
      temp: '20°C - 25°C',
      time: '10 à 15 min',
      equipment: 'Cuve de prémélange avec agitateur haut cisaillement (3 000 tr/min)',
      details: 'Prémélanger la gomme xanthane et l\'amidon avec 5x leur poids en sucre ou sel pour éviter les grumeaux (yeux de poisson). Disperser progressivement dans l\'eau.',
      ccp: 'Vérifier la dissolution complète sans particules résiduelles avant acidification.'
    },
    {
      stepNum: 2,
      title: 'Incorporation des Agents Émulsifiants & Acidification',
      temp: '18°C - 22°C',
      time: '8 min',
      equipment: 'Injecteur sous vide avec sonde pH en ligne',
      details: 'Ajouter les jaunes d\'œufs pasteurisés et la moutarde fine. Introduire 50% du vinaigre et du jus de citron. Homogénéiser la phase continue.',
      ccp: 'CCP 1 : Contrôle du pH critique de phase continue < 3.80 pour bloquer toute flore pathogène.'
    },
    {
      stepNum: 3,
      title: 'Émulsification Progressive sous Vide Poussé',
      temp: '22°C max',
      time: '12 min',
      equipment: 'Homogénéisateur rotor-stator sous vide (-0.85 bar)',
      details: 'Injecter l\'huile végétale de manière continue et contrôlée sous cisaillement intensif afin de réduire la taille des gouttelettes à 2-5 microns.',
      ccp: 'Maintien de la dépression à -0.85 bar pour éliminer l\'oxygène dissous et prévenir le rancissement prématuré.'
    },
    {
      stepNum: 4,
      title: 'Ajustement Viscosité, Contrôle Qualité & Conditionnement',
      temp: '18°C - 20°C',
      time: 'Continu',
      equipment: 'Remplisseuse volumétrique aseptique & Détecteur de métaux',
      details: 'Incorporer le reliquat d\'acide acétique et aromates. Mesurer la viscosité au rhéomètre (45 000 cPs). Conditionnement hermétique sous atmosphère protectrice.',
      ccp: 'CCP 2 : Test d\'étanchéité des opercules et passage obligatoire sous détecteur de métaux.'
    }
  ];

  return (
    <section id="guides-section" className="py-14 sm:py-18 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Procédés & Maîtrise Industrielle</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Passez de l'idée au procédé industriel
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-500 font-medium">
              Guides opératoires complets, barèmes thermiques et protocoles de sécurité sanitaire HACCP.
            </p>
          </div>

          <button
            onClick={() => onEnterApp('processes')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group shrink-0"
          >
            <span>Explorer tous les guides & procédés</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Interactive Step-by-Step Process Sandbox */}
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-[#0066cc] uppercase tracking-wider block">
                Exemple de Protocole Opératoire Standardisé
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Fabrication Industrielle d'une Sauces Émulsionnée (Mayonnaise 70% MG)
              </h3>
            </div>

            <span className="self-start sm:self-center px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Maîtrise HACCP & CCP</span>
            </span>
          </div>

          {/* Step Selector Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-5">
            {sampleProcessSteps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  activeStep === idx
                    ? 'bg-[#0066cc] border-[#0066cc] text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                    activeStep === idx ? 'bg-white text-[#0066cc]' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {step.stepNum}
                  </span>
                  <span className={`text-[10px] font-mono ${activeStep === idx ? 'text-blue-100' : 'text-slate-400'}`}>
                    {step.temp}
                  </span>
                </div>
                <h4 className="text-xs font-bold line-clamp-1">{step.title}</h4>
              </button>
            ))}
          </div>

          {/* Active Step Details */}
          {(() => {
            const cur = sampleProcessSteps[activeStep];
            return (
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 text-left">
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Équipement Requis</span>
                    <span className="text-xs font-semibold text-slate-800">{cur.equipment}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Température & Durée</span>
                    <span className="text-xs font-bold text-slate-800 font-mono">{cur.temp} &bull; {cur.time}</span>
                  </div>
                  <div className="bg-rose-50 p-3 rounded-lg border border-rose-100">
                    <span className="text-[10px] uppercase font-bold text-rose-600 block flex items-center gap-1">
                      <AlertOctagon className="w-3 h-3" />
                      <span>Point Critique CCP</span>
                    </span>
                    <span className="text-xs font-bold text-rose-900">{cur.ccp}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-blue-50/50 rounded-lg border border-blue-100/80">
                  <span className="text-[10px] uppercase font-bold text-[#0066cc] block mb-1">
                    Instructions opératoires détaillées
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {cur.details}
                  </p>
                </div>

              </div>
            );
          })()}

        </div>

      </div>
    </section>
  );
};
