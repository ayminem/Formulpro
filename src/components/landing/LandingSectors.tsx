import React, { useState } from 'react';
import { Sector, NavigationTab } from '../../types';
import { ArrowRight, Search, Layers, Sparkles } from 'lucide-react';

interface LandingSectorsProps {
  sectors: Sector[];
  onSelectSector: (sector: Sector) => void;
  onEnterApp: (tab?: NavigationTab) => void;
}

export const LandingSectors: React.FC<LandingSectorsProps> = ({
  sectors,
  onSelectSector,
  onEnterApp
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [sectorSearch, setSectorSearch] = useState<string>('');

  // Curated prominent mockup sectors with high-res photography matching the mockups
  const curatedSectorCards = [
    {
      id: 'dairy',
      name: 'Produits laitiers',
      count: 14,
      image: 'https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=600&q=80',
      description: 'Fromages, yaourts, beurres, laits fermentés et crèmes glacées.'
    },
    {
      id: 'sauces',
      name: 'Sauces & condiments',
      count: 18,
      image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=600&q=80',
      description: 'Mayonnaises, ketchups, vinaigrettes, marinades et émulsions.'
    },
    {
      id: 'beverages',
      name: 'Boissons',
      count: 7,
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
      description: 'Jus, nectars, sodas, sirops, boissons énergétiques et infusions.'
    },
    {
      id: 'bakery',
      name: 'Boulangerie & viennoiserie',
      count: 10,
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
      description: 'Pains spéciaux, brioches, viennoiseries et pâtes levées.'
    },
    {
      id: 'pastry',
      name: 'Pâtisserie',
      count: 11,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
      description: 'Gâteaux, entremets, crèmes, ganaches et biscuits industriels.'
    },
    {
      id: 'confectionery',
      name: 'Confiserie',
      count: 8,
      image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=600&q=80',
      description: 'Bonbons gélifiés, caramels, sucettes, dragées et chocolats.'
    }
  ];

  return (
    <section id="sectors-section" className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching mockup */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Explorez nos secteurs
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-500 font-medium">
              Des ressources adaptées à tous les secteurs de l'industrie agroalimentaire.
            </p>
          </div>

          <button
            onClick={() => onEnterApp('sectors')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066cc] hover:text-[#0052a3] group shrink-0"
          >
            <span>Voir tous les secteurs (40)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Sector Photographic Cards Grid matching mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {curatedSectorCards.map((sec) => {
            const matchedSector = sectors.find(s => 
              s.name.toLowerCase().includes(sec.name.toLowerCase().slice(0, 5)) ||
              s.id === sec.id
            ) || sectors[0];

            return (
              <div
                key={sec.id}
                onClick={() => {
                  if (matchedSector) onSelectSector(matchedSector);
                  else onEnterApp('sectors');
                }}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-blue-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1"
              >
                {/* Photo Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={sec.image}
                    alt={sec.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Card Content matching mockup */}
                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors leading-snug line-clamp-1">
                      {sec.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 font-medium">
                      {sec.count} formulations
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-end">
                    <div className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-[#0066cc] text-slate-500 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Fast Search / Direct Access Banner */}
        <div className="mt-8 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Vous recherchez un secteur spécifique ?</p>
              <p className="text-[11px] text-slate-500">Plats cuisinés, charcuterie, corps gras, arômes, snacking, nutrition sportive...</p>
            </div>
          </div>

          <button
            onClick={() => onEnterApp('sectors')}
            className="w-full sm:w-auto px-4 py-2 bg-slate-100 hover:bg-blue-50 hover:text-[#0066cc] text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-colors shrink-0"
          >
            Explorer le catalogue complet des 40 filières
          </button>
        </div>

      </div>
    </section>
  );
};
