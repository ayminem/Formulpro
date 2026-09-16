import React, { useState } from 'react';
<<<<<<< HEAD
import {
  HelpCircle,
  ChevronDown,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Zap,
  ShieldCheck,
  CreditCard,
  LifeBuoy,
  CheckCircle2,
  BookOpen,
  Layers,
  TestTubes,
  Grid3x3,
} from 'lucide-react';
=======
import { ChevronDown, ArrowRight, HelpCircle, MessageSquare } from 'lucide-react';
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
import { NavigationTab } from '../../types';

interface LandingFAQProps {
  onEnterApp?: (tab?: NavigationTab) => void;
}

<<<<<<< HEAD
interface FAQItem {
  id: string;
  category: string;
  categoryColor: string;
  categorySoft: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'q1',
    category: 'Plateforme',
    categoryColor: '#4338CA',
    categorySoft: '#EEF2FF',
    question: 'Qu\'est-ce que FORMULAPRO® ?',
    answer:
      'FORMULAPRO® est la plateforme SaaS B2B de référence dédiée aux professionnels de l\'agroalimentaire. Elle centralise plus de 800 formulations industrielles éprouvées, des diagrammes de fabrication détaillés, des guides de maîtrise HACCP/sanitaire et des calculateurs de lots précis pour accélérer le développement et la production alimentaire.',
  },
  {
    id: 'q2',
    category: 'Couverture',
    categoryColor: '#0D9488',
    categorySoft: '#CCFBF1',
    question: 'Quels secteurs sont couverts ?',
    answer:
      'FORMULAPRO® couvre l\'ensemble des 40 filières de l\'industrie agroalimentaire : produits laitiers, sauces & émulsions, boissons & nectars, boulangerie industrielle, pâtisserie, confiserie, corps gras, arômes & extraits, plats cuisinés, produits traiteur, alternatives végétales et nutrition spécialisée.',
  },
  {
    id: 'q3',
    category: 'Utilisateurs',
    categoryColor: '#D97706',
    categorySoft: '#FEF3C7',
    question: 'Qui peut utiliser la plateforme ?',
    answer:
      'La plateforme s\'adresse à tous les acteurs de la filière : ingénieurs R&D, responsables qualité & production, artisans, porteurs de projets, PME et grands groupes industriels, ainsi qu\'aux consultants et formateurs techniques en technologie alimentaire.',
  },
  {
    id: 'q4',
    category: 'Accès',
    categoryColor: '#DB2777',
    categorySoft: '#FCE7F3',
    question: 'Y a-t-il un accès gratuit ?',
    answer:
      'Oui ! Le plan Découverte est 100 % gratuit et sans limite de durée. Il permet de consulter une sélection de 50 formulations de base, d\'explorer les fiches sectorielles et de tester notre calculateur de lots.',
  },
  {
    id: 'q5',
    category: 'Contenu',
    categoryColor: '#7C3AED',
    categorySoft: '#EDE9FE',
    question: 'Quels types de formulations sont disponibles ?',
    answer:
      'Nos formulations incluent des recettes industrielles complètes avec pourcentages précis au centième, bilans massiques 100 %, paramètres physico-chimiques (°Brix, pH, viscosité, densité, extrait sec), barèmes thermiques de pasteurisation/stérilisation et points critiques de contrôle (CCP).',
  },
  {
    id: 'q6',
    category: 'Abonnements',
    categoryColor: '#2563EB',
    categorySoft: '#DBEAFE',
    question: 'Comment fonctionne l\'accès premium ?',
    answer:
      'Les abonnements Essentiel et Professionnel débloquent instantanément l\'ensemble des formulations avancées, les guides de fabrication complets, les simulateurs de coûts de revient et l\'export PDF/Excel certifié, avec ou sans engagement annuel (-20 %).',
  },
  {
    id: 'q7',
    category: 'Qualité',
    categoryColor: '#059669',
    categorySoft: '#D1FAE5',
    question: 'Les formulations sont-elles conformes aux normes marocaines ?',
    answer:
      'Absolument. Toutes nos formulations respectent les normes marocaines NM, les arrêtés ONSSA sur l\'étiquetage, ainsi que les référentiels internationaux Codex Alimentarius (FAO/OMS) et ISO 22000:2018. Chaque additif est vérifié selon sa dose maximale autorisée.',
  },
  {
    id: 'q8',
    category: 'Support',
    categoryColor: '#DC2626',
    categorySoft: '#FEE2E2',
    question: 'Quel support est disponible en cas de blocage ?',
    answer:
      'Selon votre plan : support communautaire pour Découverte, support email sous 48 h pour Essentiel, support prioritaire expert sous 24 h pour Professionnel, et accompagnement technique dédié + formation équipe pour Entreprise.',
  },
];

const CATEGORY_ICONS: Record<string, typeof HelpCircle> = {
  Plateforme: Layers,
  Couverture: Grid3x3,
  Utilisateurs: MessageSquare,
  Accès: Sparkles,
  Contenu: TestTubes,
  Abonnements: CreditCard,
  Qualité: ShieldCheck,
  Support: LifeBuoy,
};

export const LandingFAQ: React.FC<LandingFAQProps> = ({ onEnterApp }) => {
  const [openId, setOpenId] = useState<string | null>('q1');

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <section
      id="faq-section"
      className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══ Ambient backgrounds ══════════════════ */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-[600px] h-[500px] opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(67,56,202,0.35) 0%, transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-32 w-[550px] h-[500px] opacity-20 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(219,39,119,0.35) 0%, transparent 65%)',
        }}
      />

      {/* Faint dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #4338CA 1px, transparent 1.2px)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse 65% 45% at 60% 40%, black 20%, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 65% 45% at 60% 40%, black 20%, transparent 85%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">

          {/* ═══ LEFT — sticky header column ════════ */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-6">

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)]">
                <HelpCircle className="w-3.5 h-3.5 text-[#4338CA]" strokeWidth={2.5} />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
                  Support & réponses
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-[34px] sm:text-[42px] lg:text-[44px] font-black text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
                Questions{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent">
                    fréquentes
                  </span>
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full h-3 z-0"
                    viewBox="0 0 300 12"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <path
                      d="M2 8C60 3 140 2 298 6"
                      stroke="#FB7185"
                      strokeWidth="4"
                      strokeLinecap="round"
                      opacity="0.5"
                    />
                  </svg>
                </span>
                <span className="text-slate-300">.</span>
              </h2>

              <p className="text-[15px] sm:text-[16px] text-slate-600 leading-relaxed max-w-md">
                Trouvez rapidement les réponses aux questions techniques et commerciales
                les plus courantes sur FORMULAPRO®.
              </p>

              {/* Help card */}
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-[0_8px_40px_-16px_rgba(15,23,42,0.12)]">

                {/* Decorative orbs */}
                <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#7C3AED] opacity-20 blur-[60px]" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-[#FB7185] opacity-15 blur-[60px]" />

                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#4338CA] to-[#7C3AED] flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(67,56,202,0.6)]">
                      <LifeBuoy className="w-5 h-5 text-white" strokeWidth={2.5} />
                    </span>
                    <div>
                      <div className="text-[14px] font-black text-[#0F172A] leading-tight">
                        Vous ne trouvez pas ?
                      </div>
                      <div className="text-[11.5px] text-slate-500">
                        Notre équipe vous répond en moins de 24 h.
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-5">
                    {[
                      'Support technique expert',
                      'Aide au choix d\'abonnement',
                      'Questions réglementaires',
                    ].map((line) => (
                      <div
                        key={line}
                        className="flex items-center gap-2 text-[12px] text-slate-600"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-500 shrink-0"
                          strokeWidth={2.75}
                        />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => onEnterApp?.('support')}
                    className="group w-full inline-flex items-center justify-between h-11 pl-4 pr-1.5 rounded-full bg-[#4338CA] hover:bg-[#3730A3] text-white text-[12.5px] font-bold shadow-[0_8px_22px_-8px_rgba(67,56,202,0.6)] hover:shadow-[0_12px_28px_-8px_rgba(67,56,202,0.8)] transition-all active:scale-[0.98]"
                  >
                    <span className="whitespace-nowrap">Contacter le support</span>
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 group-hover:translate-x-0.5 transition-all">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.75} />
                    </span>
                  </button>
                </div>

              </div>

              {/* Trust chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Réponse &lt; 24 h
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  Support expert FR
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Aide réglementaire
                </span>
              </div>

            </div>
          </div>

          {/* ═══ RIGHT — accordion ═══════════════════ */}
          <div className="lg:col-span-7">
            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const CatIcon = CATEGORY_ICONS[item.category] || HelpCircle;

                return (
                  <div
                    key={item.id}
                    className="group rounded-3xl bg-white border transition-all duration-300 overflow-hidden"
                    style={{
                      borderColor: isOpen ? `${item.categoryColor}40` : '#E2E8F0',
                      boxShadow: isOpen
                        ? `0 16px 40px -18px ${item.categoryColor}50, 0 0 0 1px ${item.categoryColor}20`
                        : '0 2px 10px -6px rgba(15,23,42,0.06)',
                    }}
                  >
                    {/* Trigger */}
                    <button
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center gap-4 px-4 sm:px-5 py-4 sm:py-5 text-left transition-colors"
                    >
                      {/* Category icon chip */}
                      <span
                        className="relative w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300"
                        style={{
                          background: isOpen ? item.categoryColor : item.categorySoft,
                          color: isOpen ? '#fff' : item.categoryColor,
                          boxShadow: isOpen
                            ? `0 8px 20px -8px ${item.categoryColor}80`
                            : 'none',
                          transform: isOpen ? 'scale(1.02) rotate(-3deg)' : 'scale(1)',
                        }}
                      >
                        <CatIcon className="w-5 h-5" strokeWidth={2.5} />
                      </span>

                      {/* Question + category */}
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-[10px] font-black uppercase tracking-[0.12em] mb-1 transition-colors"
                          style={{
                            color: isOpen ? item.categoryColor : '#94A3B8',
                          }}
                        >
                          {item.category}
                        </div>
                        <div
                          className="text-[14px] sm:text-[15px] font-bold leading-snug transition-colors"
                          style={{ color: isOpen ? '#0F172A' : '#334155' }}
                        >
                          {item.question}
                        </div>
                      </div>

                      {/* Toggle button */}
                      <span
                        className="relative flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-all duration-300"
                        style={{
                          background: isOpen ? item.categoryColor : item.categorySoft,
                          color: isOpen ? '#fff' : item.categoryColor,
                        }}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                          strokeWidth={2.75}
                        />
                      </span>
                    </button>

                    {/* Answer — grid-rows trick for smooth height animation */}
                    <div
                      className="grid transition-all duration-400 ease-out"
                      style={{
                        gridTemplateRows: isOpen ? '1fr' : '0fr',
                      }}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="relative px-4 sm:px-5 pb-5">
                          {/* Colored left accent bar */}
                          <div
                            className="absolute left-4 sm:left-5 top-0 bottom-5 w-[3px] rounded-full"
                            style={{
                              background: `linear-gradient(to bottom, ${item.categoryColor}, ${item.categoryColor}30)`,
                            }}
                          />
                          <div className="pl-5">
                            <p className="text-[13px] sm:text-[13.5px] text-slate-600 leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom mini-CTA */}
            <div className="mt-6 rounded-3xl bg-white border border-slate-200/70 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0">
                  <MessageSquare
                    className="w-4 h-4 text-[#4338CA]"
                    strokeWidth={2.5}
                  />
                </span>
                <div>
                  <div className="text-[12.5px] font-bold text-[#0F172A] leading-tight">
                    Une autre question ?
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Consultez la base complète ou contactez-nous directement.
                  </div>
                </div>
              </div>

              <button
                onClick={() => onEnterApp?.('support')}
                className="group inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#4338CA] hover:text-[#3730A3] transition-colors shrink-0"
              >
                <span>Voir toutes les FAQ</span>
                <ArrowRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  strokeWidth={2.5}
                />
              </button>
            </div>

=======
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
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
          </div>

        </div>

      </div>
    </section>
  );
<<<<<<< HEAD
};
=======
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
