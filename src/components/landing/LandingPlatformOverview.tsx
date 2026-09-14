import React, { useState } from 'react';
import { 
  Layers, 
  FlaskConical, 
  BookOpen, 
  Calculator, 
  ClipboardList, 
  ShieldCheck, 
  Archive, 
  ArrowRight,
  CheckCircle,
  Eye,
  Sparkles
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface LandingPlatformOverviewProps {
  onEnterApp: (tab?: NavigationTab) => void;
}

export const LandingPlatformOverview: React.FC<LandingPlatformOverviewProps> = ({
  onEnterApp
}) => {
  const [activeModule, setActiveModule] = useState<string>('formulations');

  const modules = [
    {
      id: 'sectors',
      title: 'Secteurs Industriels',
      tabKey: 'sectors' as NavigationTab,
      icon: Layers,
      headline: '40 Secteurs Spécialisés de l\'Agroalimentaire',
      description: 'Une cartographie exhaustive des filières de transformation : produits laitiers, sauces émulsionnées, panification, biscuiterie, jus et boissons, confiserie, charcuterie et conserves.',
      keyFeatures: [
        'Classement méthodique par famille de produits',
        'Fiches synthétiques de chaque filière industrielle',
        'Accès direct aux formulations associées',
        'Mise à jour continue selon les évolutions du marché'
      ],
      mockupTag: 'Navigation par Filière',
      mockupTitle: 'Explorateur de Secteurs Industriels',
      mockupSubtitle: '40 filières &bull; 800+ formules répertoriées'
    },
    {
      id: 'formulations',
      title: 'Formulations & Recettes',
      tabKey: 'formulations' as NavigationTab,
      icon: FlaskConical,
      headline: 'Formulations Précises & Prêtes à la Production',
      description: 'Chaque formule détaille la composition exacte en pourcentage, l\'ordre d\'incorporation, les critères physico-chimiques (Brix, pH, extrait sec) et les avertissements allergènes.',
      keyFeatures: [
        'Dosages normalisés au gramme près (base 100%)',
        'Paramètres organoleptiques et rhéologiques cibles',
        'Estimation instantanée du coût matière première',
        'Bordereaux de pesée exportables en format PDF'
      ],
      mockupTag: 'Fiche Formulation Standardisée',
      mockupTitle: 'Mayonnaise Allégée 50% MG & Stabilisants',
      mockupSubtitle: 'pH: 3.65 | Brix: 4.2 | Rendement: 99.1%'
    },
    {
      id: 'processes',
      title: 'Guides & Procédés',
      tabKey: 'processes' as NavigationTab,
      icon: BookOpen,
      headline: 'Protocoles Opératoires & Points Critiques HACCP',
      description: 'Passez de la théorie au pilote industriel. Nos guides détaillent le matériel nécessaire, les barèmes thermiques, la vitesse d\'agitation et les bonnes pratiques d\'hygiène.',
      keyFeatures: [
        'Diagrammes de fabrication chronologiques',
        'Identification des CCP et limites critiques',
        'Guide de diagnostic et résolution des anomalies',
        'Checklists d\'audit et de conformité'
      ],
      mockupTag: 'Procédé & Sécurité Sanitaire',
      mockupTitle: 'Barème Pasteurisation & Homogénéisation 2 Étages',
      mockupSubtitle: 'Température 85°C / 15s &bull; Pression 180/40 bars'
    },
    {
      id: 'tools',
      title: 'Outils & Calculateurs',
      tabKey: 'tools' as NavigationTab,
      icon: Calculator,
      headline: 'Calculateurs Industriels Haute Précision',
      description: 'Oubliez les feuilles de calcul imprécises. Recalculez vos lots en quelques secondes, appliquez des facteurs de perte massique et comparez vos marges brutes.',
      keyFeatures: [
        'Dimensionnement dynamique de cuves (10 kg à 10 000 kg)',
        'Bilan massique avec calcul automatique des pertes',
        'Convertisseur de densités, degrés Brix et concentration',
        'Simulateur de coût de revient unitaire (€/kg)'
      ],
      mockupTag: 'Calculateur R&D',
      mockupTitle: 'Simulateur de Cuve de Fabrication (500 kg)',
      mockupSubtitle: 'Pertes estimées: 1.2% &bull; Coût matière: 1.48 €/kg'
    },
    {
      id: 'technical-sheets',
      title: 'Fiches Techniques',
      tabKey: 'technical-sheets' as NavigationTab,
      icon: ClipboardList,
      headline: 'Base de Données des Ingrédients & Additifs',
      description: 'Consultez les fiches descriptives des hydrocolloïdes, amidons modifiés, conservateurs, acidifiants et antioxydants autorisés selon les normes en vigueur.',
      keyFeatures: [
        'Identification CAS, INS et codes européens (E-numbers)',
        'Conditions optimales de solubilité et température d\'activation',
        'Plages de stabilité du pH et compatibilités technologiques',
        'Précautions de manipulation et mentions d\'étiquetage'
      ],
      mockupTag: 'Fiche Additif Alimentaire',
      mockupTitle: 'Gomme Xanthane (E415) - 200 Mesh Haute Clarté',
      mockupSubtitle: 'Solubilité à froid &bull; Stabilité pH 2.0 - 12.0'
    },
    {
      id: 'quality',
      title: 'Qualité & Réglementation',
      tabKey: 'quality-control' as NavigationTab,
      icon: ShieldCheck,
      headline: 'Standards Normatifs NM & Codex Alimentarius',
      description: 'Vérifiez la conformité de vos produits aux spécifications réglementaires marocaines (NM) et internationales (Codex Alimentarius, ISO 22000).',
      keyFeatures: [
        'Tolérances physico-chimiques et microbiologiques',
        'Critères d\'acceptabilité et fréquences d\'analyse',
        'Méthodes normalisées de référence (ISO / AFNOR / NM)',
        'Génération automatique de certificats de conformité'
      ],
      mockupTag: 'Référentiel Qualité',
      mockupTitle: 'Norme NM 08.0.002 - Sauces Émulsionnées',
      mockupSubtitle: 'Conformité ONSSA & Codex Alimentarius Stan 168'
    },
    {
      id: 'inventory',
      title: 'Stocks & Traçabilité',
      tabKey: 'inventory-management' as NavigationTab,
      icon: Archive,
      headline: 'Gestion des Matières Premières & Lots',
      description: 'Suivez vos stocks d\'ingrédients critiques, anticipez les dates limites d\'utilisation optimale (DLUO) et gérez vos certificats d\'analyse (CoA).',
      keyFeatures: [
        'Suivi des seuils d\'alerte et ruptures d\'approvisionnement',
        'Traçabilité ascendante et descendante des lots',
        'Historique des mouvements entrées/sorties par opérateur',
        'Attachement des fiches de sécurité et analyses'
      ],
      mockupTag: 'Traçabilité R&D',
      mockupTitle: 'Suivi de Lot MP : Pectine HM 100% Poudre',
      mockupSubtitle: 'Lot #PCT-2026-08 &bull; DLUO: 12/2027 &bull; Statut: Optimal'
    }
  ];

  const currentMod = modules.find(m => m.id === activeModule) || modules[0];
  const CurrentIcon = currentMod.icon;

  return (
    <section className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0066cc] text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Écosystème Digital Complet</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Tout votre univers de formulation, au même endroit.
          </h2>
          
          <p className="mt-2 text-sm sm:text-base text-slate-500 font-medium">
            FORMULAPRO® unifie la recherche, la formulation, la validation des procédés et le contrôle qualité dans une interface intuitive.
          </p>
        </div>

        {/* Module Navigation Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-3 mb-8 custom-scrollbar">
          {modules.map((mod) => {
            const Icon = mod.icon;
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  isActive
                    ? 'bg-[#0066cc] text-white shadow-md'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-[#0066cc]'}`} />
                <span>{mod.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Module Showcase Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left description */}
            <div className="lg:col-span-6 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 text-[#0066cc] text-xs font-bold">
                <CurrentIcon className="w-4 h-4" />
                <span>{currentMod.title}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                {currentMod.headline}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {currentMod.description}
              </p>

              <div className="space-y-2 pt-1">
                {currentMod.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <button
                  onClick={() => onEnterApp(currentMod.tabKey)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl shadow-sm transition-all"
                >
                  <span>Tester ce module dans l'espace de travail</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right preview interactive mockup */}
            <div className="lg:col-span-6">
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-3 shadow-inner text-left">
                
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] font-mono text-[#0066cc] bg-blue-50 px-2 py-0.5 rounded border border-blue-100 font-bold">
                    {currentMod.mockupTag}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-slate-900">{currentMod.mockupTitle}</h4>
                  <p className="text-[11px] font-mono text-slate-500">{currentMod.mockupSubtitle}</p>
                </div>

                <div className="bg-white rounded-lg p-3.5 border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>État de conformité</span>
                    <span className="text-emerald-600 font-mono">100% VALIDE</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full w-full rounded-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-600">
                    <div className="bg-slate-50 p-2 rounded-md border border-slate-100">
                      <span className="block text-slate-400 text-[9px] uppercase font-bold">Statut Formule :</span>
                      <span className="font-semibold text-slate-800">Standardisée & Auditée</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-md border border-slate-100">
                      <span className="block text-slate-400 text-[9px] uppercase font-bold">Exportation :</span>
                      <span className="font-semibold text-slate-800">PDF, Excel & Barèmes</span>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 bg-blue-50/70 rounded-lg border border-blue-100 flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">Disponible avec tous les comptes</span>
                  <button
                    onClick={() => onEnterApp(currentMod.tabKey)}
                    className="text-[#0066cc] font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Ouvrir</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
