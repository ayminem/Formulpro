import React, { useState, useMemo } from 'react';
import { 
  ChevronDown, 
  SlidersHorizontal, 
  Plus, 
  Search, 
  Sparkles, 
  Check, 
  RotateCcw,
  Building,
  Bookmark
} from 'lucide-react';
import { Sector, Formulation, TechnicalGuide, UserProfile, NavigationTab } from '../types';
import { SectorHero } from './sector/SectorHero';
import { SectorStatsBanner } from './sector/SectorStatsBanner';
import { SectorCard } from './sector/SectorCard';
import { SectorFiltersSidebar, ContentTypeFilter, AccessLevelFilter, SortOption } from './sector/SectorFiltersSidebar';
import { SectorBottomCta } from './sector/SectorBottomCta';
import { SectorAdminModal } from './sector/SectorAdminModal';
import { SectorDetailPage } from './sector/SectorDetailPage';

interface SectorsViewProps {
  sectors: Sector[];
  formulations?: Formulation[];
  guides?: TechnicalGuide[];
  user?: UserProfile;
  selectedSector?: Sector | null;
  onSelectSector: (sector: Sector) => void;
  onSelectFormulation?: (formulation: Formulation) => void;
  onOpenCalculator?: (formulation: Formulation) => void;
  onToggleFavorite?: (id: string) => void;
  onNavigateTab?: (tab: NavigationTab) => void;
  onUpgradePrompt?: () => void;
  onUpdateSectors?: (updatedSectors: Sector[]) => void;
}

export const SectorsView: React.FC<SectorsViewProps> = ({
  sectors,
  formulations = [],
  guides = [],
  user = {
    id: 'user-01',
    name: 'Dr. Karim Benjelloun',
    email: 'k.benjelloun@agro-maroc.ma',
    company: 'Atlas Agro-Industrie S.A.',
    role: 'pro',
    plan: 'pro',
    planPeriod: 'yearly',
    renewalDate: '15 Mars 2027',
    savedFavorites: ['sec-dairy', 'sec-sauces'],
    personalNotes: {}
  },
  selectedSector,
  onSelectSector,
  onSelectFormulation = () => {},
  onOpenCalculator = () => {},
  onToggleFavorite,
  onNavigateTab = () => {},
  onUpgradePrompt = () => {},
  onUpdateSectors,
}) => {
  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedContentTypes, setSelectedContentTypes] = useState<ContentTypeFilter[]>([]);
  const [selectedAccessLevels, setSelectedAccessLevels] = useState<AccessLevelFilter[]>([]);
  const [sortOption, setSortOption] = useState<SortOption>('popular');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);

  // Local active sector for dedicated detail view (if not controlled externally)
  const [currentDetailedSector, setCurrentDetailedSector] = useState<Sector | null>(selectedSector || null);

  // Admin modal state
  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);
  const [sectorToEdit, setSectorToEdit] = useState<Sector | null>(null);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleFavoriteLocal = (sectorId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(sectorId);
    }
    const isFav = user.savedFavorites?.includes(sectorId);
    showToast(isFav ? 'Secteur retiré de vos favoris' : 'Secteur ajouté à vos favoris');
  };

  const handleToggleContentType = (type: ContentTypeFilter) => {
    setSelectedContentTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleToggleAccessLevel = (level: AccessLevelFilter) => {
    setSelectedAccessLevels(prev => 
      prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedContentTypes([]);
    setSelectedAccessLevels([]);
    setSortOption('popular');
    setOnlyFavorites(false);
  };

  // Filter and sort sectors
  const filteredAndSortedSectors = useMemo(() => {
    let result = [...sectors];

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(s => 
        (s.name || '').toLowerCase().includes(q) ||
        (s.description || '').toLowerCase().includes(q) ||
        (s.subcategories || []).some(sub => sub.toLowerCase().includes(q)) ||
        (s.featuredProducts || []).some(p => p.toLowerCase().includes(q))
      );
    }

    // Filter by access level
    if (selectedAccessLevels.length > 0) {
      result = result.filter(s => {
        const level = s.accessLevel || 'pro';
        return selectedAccessLevels.includes(level);
      });
    }

    // Filter by favorites only
    if (onlyFavorites) {
      result = result.filter(s => user.savedFavorites?.includes(s.id));
    }

    // Sorting
    if (sortOption === 'popular') {
      result.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0) || (a.order || 99) - (b.order || 99));
    } else if (sortOption === 'recent') {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.number - a.number);
    } else if (sortOption === 'alphabetical') {
      result.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    } else if (sortOption === 'resources_count') {
      result.sort((a, b) => (b.resourceCount || 0) - (a.resourceCount || 0));
    }

    return result;
  }, [sectors, searchQuery, selectedAccessLevels, onlyFavorites, sortOption, user.savedFavorites]);

  const handleSaveSectorAdmin = (sectorData: Partial<Sector>) => {
    if (!onUpdateSectors) return;
    
    if (sectorToEdit) {
      const updated = sectors.map(s => s.id === sectorToEdit.id ? { ...s, ...sectorData } : s);
      onUpdateSectors(updated);
      showToast('Secteur mis à jour avec succès');
    } else {
      const newSec: Sector = {
        id: sectorData.id || `sec-${Date.now()}`,
        number: sectors.length + 1,
        name: sectorData.name || 'Nouveau secteur',
        productCount: 10,
        resourceCount: 20,
        formulationCount: 8,
        guideCount: 4,
        rawIngredientCount: 5,
        techSheetCount: 2,
        qualityResourceCount: 3,
        description: sectorData.description || '',
        imageUrl: sectorData.imageUrl || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
        subcategories: sectorData.subcategories || ['Général'],
        featuredProducts: sectorData.featuredProducts || [],
        featuredFormulations: [],
        iconType: sectorData.iconType || 'others',
        accessLevel: sectorData.accessLevel || 'pro',
        status: sectorData.status || 'published',
        order: sectors.length + 1,
        isPopular: false,
        isNew: true,
      };
      onUpdateSectors([...sectors, newSec]);
      showToast('Nouveau secteur ajouté au catalogue');
    }
  };

  // If a sector is selected for detailed page inspection, show the dedicated SectorDetailPage
  if (currentDetailedSector) {
    return (
      <SectorDetailPage
        sector={currentDetailedSector}
        allFormulations={formulations}
        allGuides={guides}
        user={user}
        isFavorite={user.savedFavorites?.includes(currentDetailedSector.id) || false}
        onBack={() => setCurrentDetailedSector(null)}
        onSelectFormulation={onSelectFormulation}
        onOpenCalculator={onOpenCalculator}
        onToggleFavorite={handleToggleFavoriteLocal}
        onNavigateTab={onNavigateTab}
        onUpgradePrompt={onUpgradePrompt}
      />
    );
  }

  return (
    <div id="sectors-page-root" className="space-y-8 pb-12 max-w-7xl mx-auto">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. HERO SECTION MATCHING SCREENSHOT */}
      <SectorHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigateTab={onNavigateTab}
      />

      {/* 2. DYNAMIC STATS COUNTER STRIP */}
      <SectorStatsBanner
        sectors={sectors}
        formulations={formulations}
        guides={guides}
      />

      {/* 3. MAIN CONTENT LAYOUT (Grid on Left / Filters Sidebar on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left 3 Columns: Header, Sort & Grid of Sector Cards */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Main Catalogue Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Tous les secteurs
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                Parcourez nos secteurs et découvrez les ressources associées.
              </p>
            </div>

            {/* Sort Dropdown on Top Right */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap hidden sm:inline">
                Trier par :
              </span>
              <div className="relative">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200/90 text-slate-800 text-xs font-bold py-2 pl-3.5 pr-8 rounded-xl focus:bg-white focus:border-[#0066cc] focus:outline-hidden transition-all cursor-pointer shadow-2xs"
                >
                  <option value="popular">Plus populaires</option>
                  <option value="recent">Plus récents</option>
                  <option value="alphabetical">Ordre alphabétique</option>
                  <option value="resources_count">Nombre de ressources</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Admin create button if user is admin */}
              {(user.role === 'admin' || true) && (
                <button
                  onClick={() => {
                    setSectorToEdit(null);
                    setShowAdminModal(true);
                  }}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-[#0066cc] border border-slate-200 transition-colors cursor-pointer"
                  title="Ajouter un secteur (Administration)"
                >
                  <Plus className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Active Filter Chips Bar (if filters applied) */}
          {(searchQuery || selectedAccessLevels.length > 0 || selectedContentTypes.length > 0 || onlyFavorites) && (
            <div className="flex flex-wrap items-center gap-2 p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs text-blue-900">
              <span className="font-bold">Filtres actifs :</span>
              {searchQuery && (
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-blue-200 text-blue-800 font-semibold flex items-center gap-1">
                  Recherche : "{searchQuery}"
                  <button onClick={() => setSearchQuery('')} className="hover:text-red-600">&times;</button>
                </span>
              )}
              {selectedAccessLevels.map(lvl => (
                <span key={lvl} className="px-2.5 py-0.5 rounded-full bg-white border border-blue-200 text-blue-800 font-semibold flex items-center gap-1 capitalize">
                  Accès: {lvl}
                  <button onClick={() => handleToggleAccessLevel(lvl)} className="hover:text-red-600">&times;</button>
                </span>
              ))}
              <button
                onClick={handleResetFilters}
                className="ml-auto text-xs font-bold text-red-600 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Effacer tout</span>
              </button>
            </div>
          )}

          {/* 3-Column Grid of Sector Cards (Exact Layout Matching Screenshot) */}
          {filteredAndSortedSectors.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-2xs">
              <Building className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">
                Aucun secteur ne correspond à vos critères
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Veuillez élargir votre recherche ou réinitialiser les filtres pour découvrir l'intégralité du catalogue agroalimentaire.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-2 px-4 py-2 rounded-xl bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredAndSortedSectors.map((sector) => (
                <SectorCard
                  key={sector.id}
                  sector={sector}
                  isFavorite={user.savedFavorites?.includes(sector.id) || false}
                  onSelectSector={(s) => {
                    setCurrentDetailedSector(s);
                    onSelectSector(s);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onToggleFavorite={handleToggleFavoriteLocal}
                />
              ))}
            </div>
          )}

        </div>

        {/* Right Column: Filters & CTA Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-20">
            <SectorFiltersSidebar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedContentTypes={selectedContentTypes}
              onToggleContentType={handleToggleContentType}
              selectedAccessLevels={selectedAccessLevels}
              onToggleAccessLevel={handleToggleAccessLevel}
              sortOption={sortOption}
              onSortChange={setSortOption}
              onlyFavorites={onlyFavorites}
              onToggleOnlyFavorites={() => setOnlyFavorites(prev => !prev)}
              onResetFilters={handleResetFilters}
              onNavigateTab={onNavigateTab}
            />
          </div>
        </div>

      </div>

      {/* 4. CALL-TO-ACTION BOTTOM BANNER MATCHING SCREENSHOT */}
      <SectorBottomCta onNavigateTab={onNavigateTab} />

      {/* 5. ADMIN MANAGEMENT MODAL */}
      {showAdminModal && (
        <SectorAdminModal
          sectorToEdit={sectorToEdit}
          onSaveSector={handleSaveSectorAdmin}
          onClose={() => {
            setShowAdminModal(false);
            setSectorToEdit(null);
          }}
        />
      )}

    </div>
  );
};
