import React, { useState } from 'react';
import { Package, Search, ChevronRight, Layers, Factory, ArrowRight } from 'lucide-react';
import { Sector, Formulation } from '../types';

interface ProductsViewProps {
  sectors: Sector[];
  formulations: Formulation[];
  onSelectSector: (sector: Sector) => void;
  onSelectFormulation: (formulation: Formulation) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  sectors,
  formulations,
  onSelectSector,
  onSelectFormulation
}) => {
  const [search, setSearch] = useState('');
  const [selectedSectorId, setSelectedSectorId] = useState('all');

  // Flatten all featured products across sectors
  const allProducts = sectors.flatMap(sec => 
    (sec.featuredProducts || []).map((prodName, idx) => {
      // Find matching formulation if exists
      const matchingFormulation = formulations.find(f => 
        f.sectorId === sec.id && 
        (f.title.toLowerCase().includes(prodName.toLowerCase()) || prodName.toLowerCase().includes(f.title.toLowerCase().split(' ')[0]))
      );

      return {
        id: `${sec.id}-prod-${idx}`,
        name: prodName,
        sectorId: sec.id,
        sectorName: sec.name,
        sectorNumber: sec.number,
        sectorImage: sec.imageUrl,
        formulation: matchingFormulation || null
      };
    })
  );

  const filtered = allProducts.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sectorName.toLowerCase().includes(search.toLowerCase());
    const matchSector = selectedSectorId === 'all' || p.sectorId === selectedSectorId;
    return matchSearch && matchSector;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#005596] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Répertoire des Produits Agroalimentaires
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Catalogue exhaustif des références industrielles commercialisables avec accès aux fiches de fabrication.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-blue-50/70 border border-blue-100 px-3.5 py-2 rounded-xl text-xs font-semibold text-blue-900 shrink-0">
          <Layers className="w-4 h-4 text-[#0095d9]" />
          <span>{allProducts.length} références produits</span>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un produit fini (ex: Mayonnaise, Nectar, Biscuit...)"
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
          />
        </div>

        <div className="w-full sm:w-72">
          <select
            value={selectedSectorId}
            onChange={(e) => setSelectedSectorId(e.target.value)}
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
          >
            <option value="all">Tous les secteurs ({sectors.length})</option>
            {sectors.map(sec => (
              <option key={sec.id} value={sec.id}>
                {sec.number}. {sec.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((prod) => (
          <div
            key={prod.id}
            className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-[#0095d9] transition-all duration-200 shadow-2xs hover:shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                <span className="font-semibold text-[#005596]">Secteur #{prod.sectorNumber}</span>
                <span>{prod.sectorName.slice(0, 18)}...</span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 leading-snug">
                {prod.name}
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                Fiche produit industrielle & spécifications de recette disponibles.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              {prod.formulation ? (
                <button
                  onClick={() => onSelectFormulation(prod.formulation!)}
                  className="w-full py-2 px-3 bg-blue-50 hover:bg-[#0066cc] text-[#0066cc] hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-2xs"
                >
                  <span>Consulter la page de formule</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    const sector = sectors.find(s => s.id === prod.sectorId);
                    if (sector) onSelectSector(sector);
                  }}
                  className="w-full py-1.5 px-3 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                >
                  <Factory className="w-3 h-3 text-slate-400" />
                  <span>Voir le secteur</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
