import React from 'react';
import { 
  ArrowLeft, 
  Bookmark, 
  Share2, 
  Download, 
  Crown, 
  ShieldCheck, 
  Layers, 
  Award, 
  User, 
  Calendar, 
  Tag, 
  Check, 
  AlertCircle,
  Clock,
  Sparkles,
  Printer
} from 'lucide-react';
import { Formulation, NavigationTab } from '../../types';

interface FormulationHeaderProps {
  formulation: Formulation;
  isFavorite: boolean;
  copiedLink: boolean;
  onBack: () => void;
  onNavigateTab: (tab: NavigationTab) => void;
  onToggleFavorite: () => void;
  onShare: () => void;
  onOpenPdfModal: () => void;
  onOpenReportModal: () => void;
  onOpenVersionModal: () => void;
}

export const FormulationHeader: React.FC<FormulationHeaderProps> = ({
  formulation,
  isFavorite,
  copiedLink,
  onBack,
  onNavigateTab,
  onToggleFavorite,
  onShare,
  onOpenPdfModal,
  onOpenReportModal,
  onOpenVersionModal,
}) => {
  const getBadgeStyle = () => {
    switch (formulation.requiredPlan) {
      case 'pro':
      case 'enterprise':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'essential':
        return 'bg-blue-50 text-[#0066cc] border-blue-200';
      default:
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  const getBadgeLabel = () => {
    switch (formulation.requiredPlan) {
      case 'pro':
      case 'enterprise':
        return 'Formulation premium';
      case 'essential':
        return 'Formulation essentielle';
      default:
        return 'Formulation gratuite';
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. Breadcrumbs */}
      <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
        <button
          onClick={onBack}
          className="hover:text-slate-900 transition-colors font-medium flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
          <span>Accueil</span>
        </button>
        <span className="text-slate-300">›</span>
        <button
          onClick={() => onNavigateTab('formulations')}
          className="hover:text-[#0066cc] transition-colors font-medium"
        >
          Formulations
        </button>
        <span className="text-slate-300">›</span>
        <span className="font-semibold text-slate-800">{formulation.title}</span>
      </nav>

      {/* 2. Hero Presentation Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 justify-between items-start">
          
          {/* Left info column */}
          <div className="flex-1 space-y-3.5 max-w-3xl">
            
            {/* Badges row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getBadgeStyle()}`}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>{getBadgeLabel()}</span>
              </span>

              <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
                {formulation.code}
              </span>
            </div>

            {/* Title & category */}
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                {formulation.title}
              </h1>
              <p className="text-sm font-semibold text-slate-500 mt-1">
                {formulation.category} &bull; <span className="text-[#0066cc]">{formulation.subcategory || formulation.sectorName}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              {formulation.description}
            </p>

            {/* Meta tags row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2">
              
              {/* Secteur */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block">Secteur</span>
                  <span className="text-xs font-bold text-slate-800 truncate block">{formulation.sectorName}</span>
                </div>
              </div>

              {/* Niveau */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block">Niveau</span>
                  <span className="text-xs font-bold text-slate-800 truncate block">{formulation.level}</span>
                </div>
              </div>

              {/* Auteur */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block">Auteur</span>
                  <span className="text-xs font-bold text-slate-800 truncate block">{formulation.author}</span>
                </div>
              </div>

              {/* Dernière révision */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block">Dernière révision</span>
                  <span className="text-xs font-bold text-slate-800 truncate block">{formulation.revisionDate}</span>
                </div>
              </div>

              {/* Version */}
              <button 
                onClick={onOpenVersionModal}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200/70 rounded-xl p-2.5 flex items-center gap-2.5 transition-colors text-left group"
                title="Consulter l'historique des versions"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#0066cc] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block flex items-center gap-1">
                    Version
                  </span>
                  <span className="text-xs font-black text-[#0066cc] truncate block">v{formulation.version}</span>
                </div>
              </button>

            </div>

          </div>

          {/* Right Product Image & Action Card */}
          <div className="w-full lg:w-72 shrink-0 flex flex-col sm:flex-row lg:flex-col gap-4">
            
            {/* Product image with subtle border */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs h-40 sm:w-1/2 lg:w-full">
              <img 
                src={formulation.imageUrl || 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80'} 
                alt={formulation.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-3 right-3 text-white text-[11px] font-medium drop-shadow-xs flex items-center justify-between">
                <span>Visualisation R&D</span>
                <span className="bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded text-[10px]">Photo certifiée</span>
              </div>
            </div>

            {/* Actions Panel */}
            <div className="space-y-2 sm:w-1/2 lg:w-full">
              
              {/* Access badge card */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-xl p-2.5 flex items-center gap-2.5 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Crown className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-amber-950 block">Accès Premium</span>
                  <span className="text-[10px] text-amber-700 block">Ressource R&D certifiée</span>
                </div>
              </div>

              {/* Download PDF Button */}
              <button
                onClick={onOpenPdfModal}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger la fiche PDF</span>
              </button>

              {/* Secondary Buttons Row */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={onToggleFavorite}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all border ${
                    isFavorite 
                      ? 'bg-rose-50 text-rose-600 border-rose-200' 
                      : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-500' : ''}`} />
                  <span>{isFavorite ? 'Favori' : 'Ajouter aux favoris'}</span>
                </button>

                <button
                  onClick={onShare}
                  className="py-2 px-3 rounded-xl text-xs font-semibold bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 transition-all"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{copiedLink ? 'Copié !' : 'Partager'}</span>
                </button>
              </div>

              {/* Signal error link */}
              <button
                onClick={onOpenReportModal}
                className="w-full text-center text-[11px] font-medium text-slate-400 hover:text-slate-600 transition-colors pt-1 flex items-center justify-center gap-1"
              >
                <AlertCircle className="w-3 h-3" />
                <span>Signaler une erreur ou demander une correction</span>
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
