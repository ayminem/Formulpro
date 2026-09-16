import React, { useState } from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  Bookmark, 
  CheckCircle2, 
  ShieldCheck, 
  FlaskConical, 
  BookOpen, 
  Sliders, 
  FileCheck, 
  Scale, 
  DollarSign, 
  RefreshCw, 
  ClipboardCheck,
  Star,
  Boxes,
  FileText
} from 'lucide-react';
import { UserProfile, Sector, Formulation, TechnicalGuide, NavigationTab } from '../types';

interface DashboardViewProps {
  user: UserProfile;
  sectors: Sector[];
  formulations: Formulation[];
  guides: TechnicalGuide[];
  onNavigateTab: (tab: NavigationTab) => void;
  onSelectSector: (sector: Sector) => void;
  onSelectFormulation: (formulation: Formulation) => void;
  onOpenCalculator?: (formulation?: Formulation) => void;
}

interface SectorCardItem {
  id: string;
  name: string;
  formulationCount: number;
  guideCount: number;
  imageUrl: string;
  badgeColor: string;
  iconType: string;
}

interface FeaturedFormulationItem {
  id: string;
  code: string;
  title: string;
  category: string;
  statusBadge: {
    label: string;
    bgColor: string;
    textColor: string;
  };
  level: string;
  hasPdf: boolean;
  ph: string;
  dryMatter: string;
  score: string;
  description: string;
  imageUrl: string;
  fullFormulation?: Formulation;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  sectors,
  formulations,
  guides,
  onNavigateTab,
  onSelectSector,
  onSelectFormulation
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'formulations' | 'guides' | 'products'>('formulations');
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>(['form-caesar', 'form-orange']);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedItems(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // 8 Curated featured sectors matching the reference image
  const FEATURED_SECTORS: SectorCardItem[] = [
    {
      id: 'sec-1',
      name: 'Sauces & Condiments',
      formulationCount: 18,
      guideCount: 6,
      imageUrl: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=600&q=80',
      badgeColor: 'bg-emerald-100 text-emerald-700',
      iconType: 'sauces'
    },
    {
      id: 'sec-2',
      name: 'Produits laitiers',
      formulationCount: 14,
      guideCount: 4,
      imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
      badgeColor: 'bg-blue-100 text-[#0066cc]',
      iconType: 'dairy'
    },
    {
      id: 'sec-5',
      name: 'Jus & Boissons',
      formulationCount: 12,
      guideCount: 5,
      imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
      badgeColor: 'bg-teal-100 text-teal-700',
      iconType: 'juice'
    },
    {
      id: 'sec-8',
      name: 'Boulangerie & Viennoiserie',
      formulationCount: 10,
      guideCount: 3,
      imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
      badgeColor: 'bg-amber-100 text-amber-700',
      iconType: 'bakery'
    },
    {
      id: 'sec-7',
      name: 'Chocolaterie & Confiserie',
      formulationCount: 9,
      guideCount: 4,
      imageUrl: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=600&q=80',
      badgeColor: 'bg-purple-100 text-purple-700',
      iconType: 'chocolate'
    },
    {
      id: 'sec-4',
      name: 'Glaces & Desserts',
      formulationCount: 8,
      guideCount: 2,
      imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
      badgeColor: 'bg-pink-100 text-pink-700',
      iconType: 'icecream'
    },
    {
      id: 'sec-6',
      name: 'Confitures & Préparations fruitières',
      formulationCount: 7,
      guideCount: 3,
      imageUrl: 'https://images.unsplash.com/photo-1568644396922-5c3bfae12521?auto=format&fit=crop&w=600&q=80',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      iconType: 'jam'
    },
    {
      id: 'sec-13',
      name: 'Céréales & Snacks',
      formulationCount: 16,
      guideCount: 6,
      imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
      badgeColor: 'bg-orange-100 text-orange-700',
      iconType: 'snacks'
    }
  ];

  // 4 Featured Formulations matching the exact cards in the design reference image
  const FEATURED_FORMULATIONS: FeaturedFormulationItem[] = [
    {
      id: 'form-caesar',
      code: 'FP-SAU-003',
      title: 'Sauce Caesar',
      category: 'Sauces & Condiments',
      statusBadge: {
        label: 'Validée',
        bgColor: 'bg-emerald-600 text-white',
        textColor: 'text-white'
      },
      level: 'Professionnel',
      hasPdf: true,
      ph: '4.2',
      dryMatter: '32%',
      score: '100,00%',
      description: 'Recette complète avec procédé de fabrication, points CCP et paramètres qualité.',
      imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'form-yaourt',
      code: 'FP-LAI-001',
      title: 'Yaourt nature',
      category: 'Produits laitiers',
      statusBadge: {
        label: 'Référence',
        bgColor: 'bg-[#0066cc] text-white',
        textColor: 'text-white'
      },
      level: 'Intermédiaire',
      hasPdf: true,
      ph: '4.5',
      dryMatter: '12%',
      score: '100,00%',
      description: 'Formulation optimisée pour une texture onctueuse et une bonne stabilité.',
      imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'form-orange',
      code: 'FP-JUS-001',
      title: "Jus d'orange",
      category: 'Jus & Boissons',
      statusBadge: {
        label: 'Expertisée',
        bgColor: 'bg-[#6f42c1] text-white',
        textColor: 'text-white'
      },
      level: 'Professionnel',
      hasPdf: true,
      ph: '3.6',
      dryMatter: '11%',
      score: '100,00%',
      description: 'Formule naturelle avec paramètres de pasteurisation et conservation.',
      imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'form-gateau',
      code: 'FP-PAT-001',
      title: 'Gâteau au chocolat',
      category: 'Pâtisserie',
      statusBadge: {
        label: 'Éducative',
        bgColor: 'bg-[#0095d9] text-white',
        textColor: 'text-white'
      },
      level: 'Débutant',
      hasPdf: true,
      ph: '6.8',
      dryMatter: '45%',
      score: '100,00%',
      description: 'Recette de base avec étapes simples et conseils pratiques.',
      imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const handleSectorClick = (sectorId: string) => {
    const found = sectors.find(s => s.id === sectorId) || sectors[0];
    onSelectSector(found);
  };

  const handleFormulationCardClick = (item: FeaturedFormulationItem) => {
    // Check if matching formulation exists in formulations pool
    const found = formulations.find(f => f.title.toLowerCase().includes(item.title.toLowerCase()) || f.id === item.id) || formulations[0];
    onSelectFormulation(found);
  };

  return (
    <div className="space-y-8 pb-8">
      
      {/* 1. HERO BANNER: EXACT MATCH WITH REFERENCE IMAGE */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#d9effe] via-[#e5f4fe] to-[#eff8ff] border border-sky-200/70 p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left Text & Call to Action */}
          <div className="lg:col-span-7 space-y-3.5 z-10">
            <span className="text-xs font-bold tracking-wide text-[#0066cc] uppercase block">
              Bienvenue sur FORMULAPRO®
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#05182d] leading-tight tracking-tight">
              Votre plateforme de référence pour les formulations et procédés agroalimentaires
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
              Des ressources techniques, des guides experts et des outils professionnels pour développer, fabriquer et industrialiser vos produits alimentaires.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigateTab('sectors')}
                className="px-6 py-2.5 rounded-xl bg-[#05182d] hover:bg-[#092748] text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-sm group"
              >
                <span>Explorer le catalogue</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Visual Image & Floating Navigation Badges */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            
            {/* Technologist in Food Lab Image */}
            <div className="relative w-full max-w-md h-52 sm:h-60 rounded-2xl overflow-hidden shadow-lg border border-white/60">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
                alt="Ingénieur R&D Agroalimentaire en laboratoire avec tablette"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Quick Link Pills overlaid on right side (exact match to reference) */}
            <div className="hidden sm:flex flex-col gap-1.5 absolute right-2 top-1/2 -translate-y-1/2 z-20">
              <button
                onClick={() => onNavigateTab('formulations')}
                className="px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-slate-800 text-xs font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all backdrop-blur-xs border border-white/80"
              >
                <div className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center">
                  <FlaskConical className="w-3 h-3" />
                </div>
                <span>Formulations</span>
              </button>

              <button
                onClick={() => onNavigateTab('processes')}
                className="px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-slate-800 text-xs font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all backdrop-blur-xs border border-white/80"
              >
                <div className="w-5 h-5 rounded-full bg-blue-100 text-[#0066cc] flex items-center justify-center">
                  <BookOpen className="w-3 h-3" />
                </div>
                <span>Guides</span>
              </button>

              <button
                onClick={() => onNavigateTab('tools')}
                className="px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-slate-800 text-xs font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all backdrop-blur-xs border border-white/80"
              >
                <div className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Sliders className="w-3 h-3" />
                </div>
                <span>Outils</span>
              </button>

              <button
                onClick={() => onNavigateTab('quality-control')}
                className="px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-slate-800 text-xs font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all backdrop-blur-xs border border-white/80"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <ShieldCheck className="w-3 h-3" />
                </div>
                <span>Qualité</span>
              </button>

              <button
                onClick={() => onNavigateTab('quality-control')}
                className="px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-slate-800 text-xs font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all backdrop-blur-xs border border-white/80"
              >
                <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <FileCheck className="w-3 h-3" />
                </div>
                <span>Conformité</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* 2. STATS & METRICS KPI ROW (UNDER HERO) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        
        <div 
          onClick={() => onNavigateTab('sectors')}
          className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center gap-3.5 hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Boxes className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-black text-slate-900">40</p>
            <p className="text-xs font-semibold text-slate-500">Secteurs</p>
          </div>
        </div>

        <div 
          onClick={() => onNavigateTab('formulations')}
          className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center gap-3.5 hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-black text-slate-900">+ 800</p>
            <p className="text-xs font-semibold text-slate-500">Formulations</p>
          </div>
        </div>

        <div 
          onClick={() => onNavigateTab('processes')}
          className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center gap-3.5 hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-black text-slate-900">120</p>
            <p className="text-xs font-semibold text-slate-500">Guides</p>
          </div>
        </div>

        <div 
          onClick={() => onNavigateTab('technical-sheets')}
          className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center gap-3.5 hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-black text-slate-900">500+</p>
            <p className="text-xs font-semibold text-slate-500">Fiches techniques</p>
          </div>
        </div>

        <div 
          onClick={() => onNavigateTab('quality-control')}
          className="col-span-2 sm:col-span-1 bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200/80 shadow-2xs flex items-center gap-3 hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-black text-emerald-900 uppercase tracking-tight">Conforme</p>
            <p className="text-[11px] font-bold text-emerald-700">NM & Codex</p>
          </div>
        </div>

      </div>

      {/* 3. "NOS SECTEURS" SECTION (4 COLUMNS X 2 ROWS = 8 CARDS) */}
      <div className="space-y-4">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Nos secteurs</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Explorez nos 40 secteurs agroalimentaires et trouvez les ressources adaptées à vos besoins.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('sectors')}
            className="text-xs font-bold text-[#0066cc] hover:text-[#0052a3] flex items-center gap-1 transition-colors self-start sm:self-auto group"
          >
            <span>Voir tous les secteurs</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 8 Sector Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURED_SECTORS.map((sec) => (
            <div
              key={sec.id}
              onClick={() => handleSectorClick(sec.id)}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group flex flex-col justify-between"
            >
              {/* Photo */}
              <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                <img
                  src={sec.imageUrl}
                  alt={sec.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bottom Card Bar matching reference */}
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${sec.badgeColor}`}>
                    <Boxes className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate group-hover:text-[#0066cc] transition-colors">
                      {sec.name}
                    </p>
                    <p className="text-[11px] text-slate-400 font-medium">
                      {sec.formulationCount} formulations &bull; {sec.guideCount} guides
                    </p>
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0066cc] group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 4. "FORMULATIONS & PRODUITS" SECTION */}
      <div className="space-y-4">
        
        {/* Section Header with Sub-tabs and "Voir tout" link */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-2">
          <div className="flex items-center gap-6">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Formulations & Produits</h2>
            
            {/* Sub-tabs: Formulations | Guides | Produits */}
            <div className="flex items-center gap-4 text-xs font-bold">
              <button
                onClick={() => setActiveSubTab('formulations')}
                className={`pb-2 -mb-2.5 transition-colors border-b-2 ${
                  activeSubTab === 'formulations'
                    ? 'text-[#0066cc] border-[#0066cc]'
                    : 'text-slate-500 border-transparent hover:text-slate-800'
                }`}
              >
                Formulations
              </button>

              <button
                onClick={() => setActiveSubTab('guides')}
                className={`pb-2 -mb-2.5 transition-colors border-b-2 ${
                  activeSubTab === 'guides'
                    ? 'text-[#0066cc] border-[#0066cc]'
                    : 'text-slate-500 border-transparent hover:text-slate-800'
                }`}
              >
                Guides
              </button>

              <button
                onClick={() => setActiveSubTab('products')}
                className={`pb-2 -mb-2.5 transition-colors border-b-2 ${
                  activeSubTab === 'products'
                    ? 'text-[#0066cc] border-[#0066cc]'
                    : 'text-slate-500 border-transparent hover:text-slate-800'
                }`}
              >
                Produits
              </button>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab(activeSubTab === 'formulations' ? 'formulations' : activeSubTab === 'guides' ? 'processes' : 'products')}
            className="text-xs font-bold text-[#0066cc] hover:text-[#0052a3] flex items-center gap-1 transition-colors self-start sm:self-auto group"
          >
            <span>Voir tout</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 4 Cards Grid (Matching reference image) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURED_FORMULATIONS.map((form) => {
            const isBookmarked = bookmarkedItems.includes(form.id);

            return (
              <div
                key={form.id}
                onClick={() => handleFormulationCardClick(form)}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between group"
              >
                {/* Image + Top Badges */}
                <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                  <img
                    src={form.imageUrl}
                    alt={form.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Left Status Badge (Validée / Référence / Expertisée / Éducative) */}
                  <div className="absolute top-2.5 left-2.5">
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold shadow-xs ${form.statusBadge.bgColor}`}>
                      {form.statusBadge.label}
                    </span>
                  </div>

                  {/* Right Bookmark Button */}
                  <button
                    onClick={(e) => toggleBookmark(form.id, e)}
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-xs transition-colors"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#0066cc] text-[#0066cc]' : 'text-slate-500'}`} />
                  </button>
                </div>

                {/* Content Body */}
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors">
                      {form.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {form.category}
                    </p>

                    {/* Level & PDF Badges */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                        {form.level}
                      </span>
                      {form.hasPdf && (
                        <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                          PDF
                        </span>
                      )}
                    </div>

                    {/* Specs Row: pH, Dry Matter, Score */}
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mt-2.5 py-1.5 border-y border-slate-100">
                      <span className="flex items-center gap-1 font-mono">
                        <span className="text-slate-400 font-sans">pH</span> {form.ph}
                      </span>
                      <span className="flex items-center gap-1 font-mono">
                        <span className="text-slate-400 font-sans">ES</span> {form.dryMatter}
                      </span>
                      <span className="flex items-center gap-1 text-amber-600 font-mono">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {form.score}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-2 leading-relaxed">
                      {form.description}
                    </p>
                  </div>

                  {/* Bottom Link matching reference image */}
                  <div className="pt-2">
                    <span className="text-xs font-bold text-[#0066cc] group-hover:text-[#0052a3] flex items-center gap-1">
                      <span>Voir la fiche</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* 5. "DES OUTILS POUR VOUS ACCOMPAGNER" BANNER */}
      <div className="rounded-2xl bg-gradient-to-r from-[#e1f2fe] via-[#ecf6fe] to-[#f4f9fe] border border-sky-200/80 p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Left Title and CTA */}
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#00b4d8]/20 text-[#0077b6] flex items-center justify-center shrink-0 border border-[#00b4d8]/30">
              <CheckCircle2 className="w-6 h-6 text-[#0077b6]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                Des outils pour vous accompagner
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Calculez, optimisez et sécurisez vos productions.
              </p>
              <div className="mt-2.5">
                <button
                  onClick={() => onNavigateTab('tools')}
                  className="px-4 py-2 rounded-xl bg-[#05182d] hover:bg-[#092748] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                >
                  <span>Découvrir les outils</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Interactive Tool Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 shrink-0">
            
            <button
              onClick={() => onNavigateTab('tools')}
              className="flex flex-col items-center text-center p-3 rounded-xl bg-white/80 hover:bg-white border border-sky-100 text-slate-800 transition-all hover:shadow-xs group"
            >
              <div className="w-9 h-9 rounded-xl bg-sky-100 text-[#0066cc] flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
                <Sliders className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold leading-tight">Calculateur<br />de lot</span>
            </button>

            <button
              onClick={() => onNavigateTab('tools')}
              className="flex flex-col items-center text-center p-3 rounded-xl bg-white/80 hover:bg-white border border-sky-100 text-slate-800 transition-all hover:shadow-xs group"
            >
              <div className="w-9 h-9 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
                <Scale className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold leading-tight">Bilan<br />massique</span>
            </button>

            <button
              onClick={() => onNavigateTab('tools')}
              className="flex flex-col items-center text-center p-3 rounded-xl bg-white/80 hover:bg-white border border-sky-100 text-slate-800 transition-all hover:shadow-xs group"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
                <DollarSign className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold leading-tight">Coût de<br />revient</span>
            </button>

            <button
              onClick={() => onNavigateTab('tools')}
              className="flex flex-col items-center text-center p-3 rounded-xl bg-white/80 hover:bg-white border border-sky-100 text-slate-800 transition-all hover:shadow-xs group"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
                <RefreshCw className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold leading-tight">Convertisseur<br />d'unités</span>
            </button>

            <button
              onClick={() => onNavigateTab('tools')}
              className="flex flex-col items-center text-center p-3 rounded-xl bg-white/80 hover:bg-white border border-sky-100 text-slate-800 transition-all hover:shadow-xs group col-span-2 sm:col-span-1"
            >
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
                <ClipboardCheck className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold leading-tight">Checklist de<br />production</span>
            </button>

          </div>

        </div>
      </div>

    </div>
  );
};
