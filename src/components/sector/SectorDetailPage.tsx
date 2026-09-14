import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight,
  ChevronRight, 
  Layers, 
  BookOpen, 
  FlaskConical, 
  FileText, 
  Calculator, 
  ShieldCheck, 
  Bookmark, 
  Share2, 
  Sparkles, 
  Lock, 
  CheckCircle, 
  Search, 
  Download, 
  ExternalLink,
  Clock,
  Gauge,
  Check,
  Building,
  SlidersHorizontal,
  Package
} from 'lucide-react';
import { 
  Sector, 
  Formulation, 
  TechnicalGuide, 
  UserProfile, 
  NavigationTab 
} from '../../types';
import { getSectorIconConfig } from './SectorCard';

interface SectorDetailPageProps {
  sector: Sector;
  allFormulations: Formulation[];
  allGuides: TechnicalGuide[];
  user: UserProfile;
  isFavorite: boolean;
  onBack: () => void;
  onSelectFormulation: (formulation: Formulation) => void;
  onOpenCalculator: (formulation: Formulation) => void;
  onToggleFavorite: (sectorId: string) => void;
  onNavigateTab: (tab: NavigationTab) => void;
  onUpgradePrompt: () => void;
}

export type SectorDetailTab = 
  | 'overview' 
  | 'formulations' 
  | 'guides' 
  | 'raw_materials' 
  | 'tech_sheets' 
  | 'tools' 
  | 'quality';

export const SectorDetailPage: React.FC<SectorDetailPageProps> = ({
  sector,
  allFormulations,
  allGuides,
  user,
  isFavorite,
  onBack,
  onSelectFormulation,
  onOpenCalculator,
  onToggleFavorite,
  onNavigateTab,
  onUpgradePrompt,
}) => {
  const [activeTab, setActiveTab] = useState<SectorDetailTab>('overview');
  const [activeSubcategory, setActiveSubcategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const iconConfig = getSectorIconConfig(sector);
  const IconComponent = iconConfig.icon;

  // Formulations for this sector
  const sectorFormulations = allFormulations.filter(
    f => f.sectorId === sector.id || 
         f.sectorName.toLowerCase() === sector.name.toLowerCase() ||
         sector.name.toLowerCase().includes(f.category?.toLowerCase() || '')
  );

  // Filtered formulations by search & subcategory
  const filteredFormulations = sectorFormulations.filter(f => {
    const matchesSearch = searchQuery === '' || 
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSubcat = activeSubcategory === 'all' || 
      f.subcategory?.toLowerCase() === activeSubcategory.toLowerCase() ||
      f.category?.toLowerCase() === activeSubcategory.toLowerCase();

    return matchesSearch && matchesSubcat;
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}#sector-${sector.id}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    showToast('Lien du secteur copié dans le presse-papier !');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const canAccess = (requiredPlan: 'free' | 'essential' | 'pro' | 'enterprise') => {
    if (user.role === 'admin') return true;
    if (requiredPlan === 'free') return true;
    if (requiredPlan === 'essential') return user.plan === 'essential' || user.plan === 'pro' || user.plan === 'enterprise';
    if (requiredPlan === 'pro') return user.plan === 'pro' || user.plan === 'enterprise';
    if (requiredPlan === 'enterprise') return user.plan === 'enterprise';
    return false;
  };

  const TABS_CONFIG: { key: SectorDetailTab; label: string; count?: number; icon: React.ElementType }[] = [
    { key: 'overview', label: "Vue d'ensemble", icon: Layers },
    { key: 'formulations', label: 'Formulations', count: sectorFormulations.length, icon: FlaskConical },
    { key: 'guides', label: 'Guides & Procédés', count: sector.guideCount || 5, icon: BookOpen },
    { key: 'raw_materials', label: 'Produits & Matières premières', count: (sector.featuredProducts?.length || 0) + (sector.rawIngredientCount || 6), icon: Package },
    { key: 'tech_sheets', label: 'Fiches techniques', count: sector.techSheetCount || 3, icon: FileText },
    { key: 'tools', label: 'Outils associés', count: 3, icon: Calculator },
    { key: 'quality', label: 'Qualité & Réglementation', count: sector.qualityResourceCount || 4, icon: ShieldCheck },
  ];

  return (
    <div id="sector-detail-page-root" className="space-y-6 pb-12 max-w-7xl mx-auto">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. TOP BREADCRUMB & BACK ACTION */}
      <div className="flex items-center justify-between gap-4">
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500" aria-label="Fil d'Ariane">
          <button
            onClick={() => onNavigateTab('dashboard')}
            className="hover:text-slate-800 transition-colors"
          >
            Accueil
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <button
            onClick={onBack}
            className="hover:text-slate-800 transition-colors"
          >
            Secteurs
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold truncate max-w-xs">{sector.name}</span>
        </nav>

        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-all shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour aux secteurs</span>
        </button>
      </div>

      {/* 2. SECTOR HERO HEADER */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 text-white shadow-xl">
        {/* Cover Photo */}
        <div className="relative h-56 sm:h-72 w-full overflow-hidden">
          <img
            src={sector.imageUrl}
            alt={sector.name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-900/30" />

          {/* Hero Content Overlay */}
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            
            <div className="space-y-3 max-w-3xl">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2">
                <div className={`w-8 h-8 rounded-full ${iconConfig.bgGradient} text-white flex items-center justify-center shadow-md`}>
                  <IconComponent className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/15 border border-white/20 text-white backdrop-blur-md">
                  Secteur #{sector.number}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  {sector.resourceCount || 35} ressources documentées
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  {sectorFormulations.length} Formulations validées
                </span>
              </div>

              {/* Title & Description */}
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                {sector.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl font-normal">
                {sector.description}
              </p>
            </div>

            {/* Actions: Favorite & Share */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  onToggleFavorite(sector.id);
                  showToast(isFavorite ? 'Retiré de vos favoris' : 'Ajouté à vos favoris');
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer backdrop-blur-md ${
                  isFavorite
                    ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                    : 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? 'Favori' : 'Ajouter aux favoris'}</span>
              </button>

              <button
                onClick={handleShare}
                className="px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer backdrop-blur-md"
                title="Partager ce secteur"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedLink ? 'Copié !' : 'Partager'}</span>
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* 3. INTERNAL NAVIGATION TABS */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-1.5 shadow-2xs">
        <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth" aria-label="Onglets du secteur">
          {TABS_CONFIG.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`py-2.5 px-3.5 sm:px-4 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0066cc] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* 4. ACTIVE SUB-TAB CONTENT */}
      <div>
        
        {/* TAB 1: VUE D'ENSEMBLE */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Subcategories Filter Chips */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Sous-filières et spécialités du secteur :
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {(sector.subcategories || []).length} catégories répertoriées
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setActiveSubcategory('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    activeSubcategory === 'all'
                      ? 'bg-[#0066cc] text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  Toutes les catégories ({((sector.featuredProducts || []).length) + sectorFormulations.length})
                </button>
                {(sector.subcategories || []).map((sub, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSubcategory(sub)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      activeSubcategory === sub
                        ? 'bg-[#0066cc] text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 border border-slate-200'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Metrics & Technical Archetype Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-[#0066cc] text-xs font-bold uppercase tracking-wider">
                  <Gauge className="w-4 h-4" />
                  <span>Paramètres clés typiques</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Contrôles physico-chimiques standards de la filière : pH, degré Brix, viscosité cinématique, extrait sec dégraissé et activité de l'eau ($a_w$).
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Conformité</span>
                  <span className="text-emerald-600 font-semibold">Codex Alimentarius & ONSSA</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>Stabilité & Conservation</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Barèmes de traitement thermique (pasteurisation flash, UHT ou stérilisation appertisée) garantissant la stabilité organoleptique et microbiologique.
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>DLUO moyenne</span>
                  <span className="text-slate-600 font-semibold">6 à 24 mois</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Maîtrise HACCP</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Points critiques (CCP) identifiés pour la détection corps étrangers, l'étanchéité du conditionnement et la conformité d'étiquetage des allergènes.
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Audit usine</span>
                  <span className="text-emerald-600 font-semibold">Plans de contrôle téléchargeables</span>
                </div>
              </div>
            </div>

            {/* Featured Formulations in Sector */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <FlaskConical className="w-5 h-5 text-[#0066cc]" />
                    <span>Formulations phares du secteur ({sectorFormulations.length})</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Recettes industrielles documentées avec composition massique centésimale, étapes et paramètres.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('formulations')}
                  className="text-xs font-bold text-[#0066cc] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Voir tout ({sectorFormulations.length})</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {sectorFormulations.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200/60">
                  <p className="text-xs font-semibold text-slate-600">
                    Formulations industrielles en cours de finalisation par nos experts R&D pour ce secteur.
                  </p>
                  <button
                    onClick={() => onNavigateTab('support')}
                    className="mt-3 px-4 py-2 rounded-xl bg-[#0066cc] text-white text-xs font-bold shadow-xs hover:bg-[#0055b3] transition-colors cursor-pointer"
                  >
                    Demander une formulation personnalisée
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sectorFormulations.slice(0, 4).map((form) => {
                    const accessible = canAccess(form.requiredPlan);
                    return (
                      <div
                        key={form.id}
                        className="p-4 rounded-2xl border border-slate-200/80 hover:border-[#0066cc] bg-white transition-all shadow-2xs hover:shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60">
                              {form.code}
                            </span>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              form.requiredPlan === 'free'
                                ? 'bg-emerald-100 text-emerald-800'
                                : form.requiredPlan === 'essential'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {form.requiredPlan === 'free' ? 'Gratuit' : `Plan ${form.requiredPlan}`}
                            </span>
                          </div>

                          <h4 className="text-sm font-bold text-slate-900 leading-snug">
                            {form.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                            {form.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          {accessible ? (
                            <>
                              <button
                                onClick={() => onOpenCalculator(form)}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                              >
                                <Calculator className="w-3.5 h-3.5 text-[#0066cc]" />
                                <span>Calculateur</span>
                              </button>
                              <button
                                onClick={() => onSelectFormulation(form)}
                                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0055b3] transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
                              >
                                <span>Voir la formulation</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </>
                          ) : (
                            <div className="w-full flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 text-xs text-amber-700 font-medium">
                                <Lock className="w-3.5 h-3.5 text-amber-500" />
                                <span>Plan {form.requiredPlan}</span>
                              </div>
                              <button
                                onClick={onUpgradePrompt}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition-colors cursor-pointer"
                              >
                                Débloquer
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Featured Industrial Products Catalog */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-[#0066cc]" />
                <span>Produits phares répertoriés dans la filière {sector.name}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(sector.featuredProducts || []).map((prod, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-slate-50 hover:bg-blue-50/50 rounded-xl border border-slate-200/80 transition-colors"
                  >
                    <p className="text-xs font-bold text-slate-800">{prod}</p>
                    <span className="text-[11px] text-[#0066cc] font-semibold mt-1 inline-flex items-center gap-1">
                      <span>Fiche technique disponible</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: FORMULATIONS */}
        {activeTab === 'formulations' && (
          <div className="space-y-4">
            {/* Search & Filter Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher une formule..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
                />
              </div>

              <span className="text-xs font-semibold text-slate-500 shrink-0">
                {filteredFormulations.length} formulation(s) trouvée(s)
              </span>
            </div>

            {filteredFormulations.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-200/80 text-center space-y-3">
                <FlaskConical className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-800">Aucune formulation ne correspond à votre recherche</p>
                <p className="text-xs text-slate-500">Essayez un autre mot-clé ou réinitialisez vos filtres.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredFormulations.map((form) => {
                  const accessible = canAccess(form.requiredPlan);
                  return (
                    <div
                      key={form.id}
                      className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-[#0066cc] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60">
                            {form.code}
                          </span>
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            form.requiredPlan === 'free'
                              ? 'bg-emerald-100 text-emerald-800'
                              : form.requiredPlan === 'essential'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {form.requiredPlan === 'free' ? 'Gratuit' : form.requiredPlan}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 leading-snug">
                          {form.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                          {form.description}
                        </p>

                        <div className="mt-3 grid grid-cols-3 gap-1.5 p-2 bg-slate-50 rounded-xl border border-slate-100 text-center">
                          <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">Brix / ES</p>
                            <p className="text-xs font-bold text-slate-700">{form.properties?.brix || form.properties?.dryMatter || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">pH</p>
                            <p className="text-xs font-bold text-slate-700">{form.properties?.ph || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">DLUO</p>
                            <p className="text-xs font-bold text-slate-700">{form.properties?.dluo || '12m'}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        {accessible ? (
                          <>
                            <button
                              onClick={() => onOpenCalculator(form)}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                            >
                              <Calculator className="w-3.5 h-3.5 text-[#0066cc]" />
                              <span>Calculateur</span>
                            </button>

                            <button
                              onClick={() => onSelectFormulation(form)}
                              className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0055b3] transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
                            >
                              <span>Consulter</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <div className="w-full flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-xs text-amber-700 font-medium">
                              <Lock className="w-3.5 h-3.5 text-amber-500" />
                              <span>Plan {form.requiredPlan}</span>
                            </div>
                            <button
                              onClick={onUpgradePrompt}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition-colors cursor-pointer"
                            >
                              Débloquer
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: GUIDES & PROCÉDÉS */}
        {activeTab === 'guides' && (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#0066cc]" />
                <span>Guides techniques et procédures de fabrication ({sector.name})</span>
              </h3>
              <p className="text-xs text-slate-500">
                Documentation complète sur les barèmes de pasteurisation, les techniques d'émulsion, l'extrusion et les bonnes pratiques d'hygiène HACCP.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: `Barèmes thermiques et pasteurisation en ligne : ${sector.name}`,
                    readTime: '15 min',
                    category: 'Fabrication',
                    plan: 'pro'
                  },
                  {
                    title: `Maîtrise des hydrocolloïdes et texturants dans les ${sector.name}`,
                    readTime: '18 min',
                    category: 'Formulation',
                    plan: 'essential'
                  },
                  {
                    title: `Plan HACCP et points critiques CCP pour atelier de ${sector.name}`,
                    readTime: '22 min',
                    category: 'Qualité & Hygiène',
                    plan: 'pro'
                  },
                  {
                    title: `Optimisation du foisonnement et stabilité à la rupture thermique`,
                    readTime: '12 min',
                    category: 'Industrialisation',
                    plan: 'free'
                  }
                ].map((guide, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-[#0066cc] transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                          {guide.category}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {guide.readTime}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 leading-snug">
                        {guide.title}
                      </h4>
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-500">Guide certifié R&D</span>
                      <button
                        onClick={() => onNavigateTab('processes')}
                        className="text-xs font-bold text-[#0066cc] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Lire le guide</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PRODUITS & MATIÈRES PREMIÈRES */}
        {activeTab === 'raw_materials' && (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-[#0066cc]" />
                <span>Matières premières, additifs et ingrédients ({sector.name})</span>
              </h3>
              <p className="text-xs text-slate-500">
                Spécifications techniques des ingrédients majeurs utilisés dans les formulations du secteur.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
                {[
                  { name: 'Pectine HM gélification rapide', code: 'E440i', role: 'Gélifiant & texturant', dosage: '0.4 - 1.2%' },
                  { name: 'Gomme de Xanthane 200 mesh', code: 'E415', role: 'Épaississant dispersible à froid', dosage: '0.1 - 0.5%' },
                  { name: 'Acide Citrique Anhydre', code: 'E330', role: 'Régulateur de pH & exhausteur', dosage: '0.1 - 0.4%' },
                  { name: 'Lécithine de Soja IP non-OGM', code: 'E322', role: 'Émulsifiant phase huile/eau', dosage: '0.3 - 0.8%' },
                  { name: 'Sorbate de Potassium', code: 'E202', role: 'Conservateur antimycosique', dosage: '0.05 - 0.15%' },
                  { name: 'Arôme naturel liquide hydrosoluble', code: 'AR-NAT', role: 'Profil organoleptique', dosage: '0.08 - 0.25%' },
                ].map((ing, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#0066cc] transition-all shadow-2xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                        {ing.code}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        Clean Label
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">{ing.name}</h4>
                    <p className="text-[11px] text-slate-500">{ing.role}</p>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Dosage usuel:</span>
                      <span className="font-bold text-slate-700">{ing.dosage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: FICHES TECHNIQUES */}
        {activeTab === 'tech_sheets' && (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0066cc]" />
                <span>Fiches techniques et spécifications téléchargeables (TDS)</span>
              </h3>

              <div className="space-y-2.5 pt-2">
                {[
                  { title: `Fiche Technique Globale — Standard Industriel ${sector.name}`, format: 'PDF', size: '2.4 MB', date: 'Septembre 2026' },
                  { title: `Tableau de stabilité microbiologique et physico-chimique`, format: 'XLSX', size: '850 KB', date: 'Août 2026' },
                  { title: `Cahier des charges emballage et barrière à l'oxygène`, format: 'PDF', size: '1.8 MB', date: 'Juillet 2026' },
                ].map((doc, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200/80 bg-white hover:border-[#0066cc] transition-all flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center font-bold text-xs shrink-0">
                        {doc.format}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{doc.title}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{doc.size} &bull; Mis à jour le {doc.date}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => showToast(`Téléchargement de ${doc.title} démarré`)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-[#0066cc] hover:text-white text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Télécharger</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: OUTILS & CALCULATEURS */}
        {activeTab === 'tools' && (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#0066cc]" />
                <span>Calculateurs industriels adaptés à {sector.name}</span>
              </h3>
              <p className="text-xs text-slate-500">
                Outils de calculs interactifs pour le scaling de cuve, l'optimisation des coûts matières et la balance d'ingrédients.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  {
                    title: 'Calculateur de lot & Bilan massique',
                    desc: 'Dimensionnement automatique de 100 kg à 50 000 kg avec ajustement d\'eau et pertes d\'évaporation.',
                    action: 'Ouvrir le simulateur'
                  },
                  {
                    title: 'Coût de revient matière (PRU en MAD/kg)',
                    desc: 'Calcul direct du prix de revient des matières premières selon les mercuriales d\'achats.',
                    action: 'Calculer le PRU'
                  },
                  {
                    title: 'Générateur de Déclaration Nutritionnelle',
                    desc: 'Estimation de l\'étiquetage énergie, glucides, lipides et sel conforme au règlement INCO.',
                    action: 'Générer l\'étiquette'
                  },
                ].map((tool, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-[#0066cc] transition-all flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">{tool.title}</h4>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{tool.desc}</p>
                    </div>
                    <button
                      onClick={() => onNavigateTab('tools')}
                      className="w-full py-2 px-3 rounded-xl bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{tool.action}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: QUALITÉ & RÉGLEMENTATION */}
        {activeTab === 'quality' && (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>Normes qualité, exigences réglementaires et matrice HACCP</span>
              </h3>

              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 text-xs space-y-1.5">
                  <p className="font-bold text-emerald-900">Normes Codex Alimentarius & Réglementation Marocaine (ONSSA)</p>
                  <p className="text-emerald-800 leading-relaxed">
                    Toutes les formulations du secteur {sector.name} sont élaborées pour être rigoureusement conformes à la loi 28-07 relative à la sécurité sanitaire des produits alimentaires et aux normes internationales Codex CXS.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                    <p className="text-xs font-bold text-slate-900">Allergènes majeurs surveillés</p>
                    <p className="text-xs text-slate-600">
                      Lait, gluten, œufs, fruits à coque, sulfites (&gt;10mg/kg), soja selon les recettes de la filière.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                    <p className="text-xs font-bold text-slate-900">Points critiques (CCP) standards</p>
                    <p className="text-xs text-slate-600">
                      CCP1: Barème temps/température pasteurisation &bull; CCP2: Tamisage &bull; CCP3: Détecteur métaux.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
