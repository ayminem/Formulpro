import React from 'react';
import { 
  FlaskConical, 
  Utensils, 
  CupSoda, 
  Wheat, 
  Cake, 
  Candy, 
  Beef, 
  Leaf, 
  Fish, 
  WheatOff, 
  Snowflake, 
  LayoutGrid, 
  ArrowRight, 
  Star, 
  Bookmark,
  Sparkles
} from 'lucide-react';
import { Sector } from '../../types';

interface SectorCardProps {
  sector: Sector;
  isFavorite: boolean;
  onSelectSector: (sector: Sector) => void;
  onToggleFavorite: (sectorId: string, e: React.MouseEvent) => void;
}

// Map sector type to icon and gradient background
export const getSectorIconConfig = (sector: Sector) => {
  const name = sector.name.toLowerCase();
  const iconType = sector.iconType || '';

  if (iconType === 'dairy' || name.includes('laitier') || name.includes('fromage')) {
    return {
      icon: FlaskConical,
      bgGradient: 'bg-gradient-to-br from-[#0095d9] to-[#0066cc]',
      shadowColor: 'shadow-blue-500/25',
    };
  }
  if (iconType === 'sauces' || name.includes('sauce') || name.includes('épice')) {
    return {
      icon: Utensils,
      bgGradient: 'bg-gradient-to-br from-[#fb923c] to-[#ea580c]',
      shadowColor: 'shadow-orange-500/25',
    };
  }
  if (iconType === 'drinks' || name.includes('boisson') || name.includes('jus')) {
    return {
      icon: CupSoda,
      bgGradient: 'bg-gradient-to-br from-[#34d399] to-[#059669]',
      shadowColor: 'shadow-emerald-500/25',
    };
  }
  if (iconType === 'bakery' || name.includes('boulangerie') || name.includes('viennoiserie')) {
    return {
      icon: Wheat,
      bgGradient: 'bg-gradient-to-br from-[#fbbf24] to-[#d97706]',
      shadowColor: 'shadow-amber-500/25',
    };
  }
  if (iconType === 'pastry' || name.includes('pâtisserie') || name.includes('biscuit')) {
    return {
      icon: Cake,
      bgGradient: 'bg-gradient-to-br from-[#f472b6] to-[#db2777]',
      shadowColor: 'shadow-pink-500/25',
    };
  }
  if (iconType === 'confectionery' || name.includes('confiserie') || name.includes('chocolat')) {
    return {
      icon: Candy,
      bgGradient: 'bg-gradient-to-br from-[#a78bfa] to-[#7c3aed]',
      shadowColor: 'shadow-purple-500/25',
    };
  }
  if (iconType === 'meat' || name.includes('carné') || name.includes('charcuterie') || name.includes('viande')) {
    return {
      icon: Beef,
      bgGradient: 'bg-gradient-to-br from-[#f87171] to-[#dc2626]',
      shadowColor: 'shadow-red-500/25',
    };
  }
  if (iconType === 'fruits_veg' || name.includes('fruit') || name.includes('légume') || name.includes('tomate')) {
    return {
      icon: Leaf,
      bgGradient: 'bg-gradient-to-br from-[#4ade80] to-[#16a34a]',
      shadowColor: 'shadow-green-500/25',
    };
  }
  if (iconType === 'seafood' || name.includes('mer') || name.includes('poisson')) {
    return {
      icon: Fish,
      bgGradient: 'bg-gradient-to-br from-[#22d3ee] to-[#0891b2]',
      shadowColor: 'shadow-cyan-500/25',
    };
  }
  if (iconType === 'gluten_free' || name.includes('sans gluten')) {
    return {
      icon: WheatOff,
      bgGradient: 'bg-gradient-to-br from-[#60a5fa] to-[#2563eb]',
      shadowColor: 'shadow-blue-500/25',
    };
  }
  if (iconType === 'frozen' || name.includes('surgelé') || name.includes('glace')) {
    return {
      icon: Snowflake,
      bgGradient: 'bg-gradient-to-br from-[#818cf8] to-[#4f46e5]',
      shadowColor: 'shadow-indigo-500/25',
    };
  }

  // Default fallback
  return {
    icon: LayoutGrid,
    bgGradient: 'bg-gradient-to-br from-[#94a3b8] to-[#475569]',
    shadowColor: 'shadow-slate-500/25',
  };
};

export const SectorCard: React.FC<SectorCardProps> = ({
  sector,
  isFavorite,
  onSelectSector,
  onToggleFavorite,
}) => {
  const iconConfig = getSectorIconConfig(sector);
  const IconComponent = iconConfig.icon;

  const totalResources = sector.resourceCount || (((sector.featuredProducts?.length || 0) * 2) + 15);

  return (
    <div
      id={`sector-card-${sector.id}`}
      onClick={() => onSelectSector(sector)}
      className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-[#0095d9]/60 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={sector.imageUrl}
          alt={sector.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Favorite Bookmark Button */}
        <button
          onClick={(e) => onToggleFavorite(sector.id, e)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
            isFavorite
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30'
              : 'bg-slate-900/50 hover:bg-slate-900/80 text-white/90 hover:text-white'
          }`}
          title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Floating Circular Sector Icon matching the screenshot */}
        <div className="absolute -bottom-4 left-4 z-10">
          <div className={`w-10 h-10 rounded-full ${iconConfig.bgGradient} text-white flex items-center justify-center shadow-md ${iconConfig.shadowColor} ring-4 ring-white group-hover:scale-110 transition-transform duration-300`}>
            <IconComponent className="w-5 h-5 stroke-[2.2]" />
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="pt-6 px-4 pb-4 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Sector Title */}
          <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors leading-snug tracking-tight line-clamp-1">
            {sector.name}
          </h3>

          {/* Description matching screenshot format */}
          <p className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2">
            {sector.description}
          </p>
        </div>

        {/* Card Footer (Voir les ressources -> / XX ressources) */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="font-bold text-[#0066cc] group-hover:text-[#004f9e] inline-flex items-center gap-1.5 transition-colors">
            <span>Voir les ressources</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>

          <span className="text-slate-400 font-medium text-[11px]">
            {totalResources} ressources
          </span>
        </div>

      </div>
    </div>
  );
};
