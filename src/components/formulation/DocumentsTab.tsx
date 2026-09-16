import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Eye, 
  Lock, 
  Sparkles, 
  Search, 
  Filter, 
  CheckCircle2, 
  ArrowRight,
  Layers,
  Crown
} from 'lucide-react';
import { Formulation } from '../../types';

interface DocumentsTabProps {
  formulation: Formulation;
  onOpenPdfModal: () => void;
  onSelectDocument: (doc: any) => void;
}

export const DocumentsTab: React.FC<DocumentsTabProps> = ({
  formulation,
  onOpenPdfModal,
  onSelectDocument,
}) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const docs = formulation.associatedDocuments || [
    { id: 'doc-01', title: 'Guide opératoire complet de fabrication', category: 'Guide', format: 'PDF', size: '2,4 Mo', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=400&q=80', description: 'Procédure détaillée pas-à-pas avec diagramme de flux et check-lists atelier.' },
    { id: 'doc-02', title: 'Fiche technique officielle produit fini', category: 'Fiche technique', format: 'PDF', size: '1,8 Mo', isPremium: false, thumbnailUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', description: 'Spécifications physico-chimiques, microbiologiques et étiquetage légal.' },
    { id: 'doc-03', title: 'Protocole HACCP & Plan de maîtrise sanitaire', category: 'Qualité & HACCP', format: 'PDF', size: '1,2 Mo', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80', description: 'Tableau des CCP, limites critiques, fréquences de surveillance et actions correctives.' },
    { id: 'doc-04', title: 'Fiche spécification matière première : Ferments lactiques', category: 'Matières premières', format: 'PDF', size: '860 Ko', isPremium: false, thumbnailUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80', description: 'Certificat d\'analyse fournisseur (CoA), conditions de revivification et dosage optimal.' },
    { id: 'doc-05', title: 'Fiche de calculs de rendement & bilan matière Excel', category: 'Outil de calcul', format: 'XLSX', size: '450 Ko', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80', description: 'Tableau dynamique de simulation des coûts et mass balance de production.' }
  ];

  const filteredDocs = docs.filter(d => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'guides') return d.category === 'Guide';
    if (selectedFilter === 'technical') return d.category === 'Fiche technique';
    if (selectedFilter === 'haccp') return d.category === 'Qualité & HACCP';
    if (selectedFilter === 'raw') return d.category === 'Matières premières';
    return true;
  });

  const handleDownload = (docId: string) => {
    setDownloadingId(docId);
    setTimeout(() => {
      setDownloadingId(null);
      // Trigger PDF export if primary
      onOpenPdfModal();
    }, 900);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#0066cc]" />
            <span>Bibliothèque documentaire & Fiches téléchargeables</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Documents techniques certifiés, guides d'application industrielle et fiches de spécification.
          </p>
        </div>

        {/* Filter chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: 'Tous' },
            { id: 'guides', label: 'Guides' },
            { id: 'technical', label: 'Fiches techniques' },
            { id: 'haccp', label: 'HACCP & Qualité' },
            { id: 'raw', label: 'Matières 1ères' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setSelectedFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFilter === f.id
                  ? 'bg-[#0066cc] text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Document Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredDocs.map((doc) => {
          const isDownloading = downloadingId === doc.id;

          return (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs hover:border-[#0066cc] hover:shadow-xs transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Photo banner */}
                <div className="h-36 relative overflow-hidden bg-slate-100">
                  <img 
                    src={doc.thumbnailUrl} 
                    alt={doc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/95 text-slate-800 shadow-2xs backdrop-blur-xs">
                      {doc.category}
                    </span>
                    {doc.isPremium && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white shadow-2xs flex items-center gap-1">
                        <Crown className="w-2.5 h-2.5" />
                        <span>Premium</span>
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2.5 right-3 text-white text-[10px] font-mono bg-black/60 px-2 py-0.5 rounded">
                    {doc.format} &bull; {doc.size}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-[#0066cc] transition-colors line-clamp-2">
                    {doc.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">
                    {doc.description}
                  </p>
                </div>
              </div>

              {/* Action footer */}
              <div className="p-4 pt-0 flex items-center gap-2">
                <button
                  onClick={() => onSelectDocument(doc)}
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors flex items-center justify-center gap-1.5 border border-slate-200/80"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  <span>Aperçu</span>
                </button>

                <button
                  onClick={() => handleDownload(doc.id)}
                  disabled={isDownloading}
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-[#0066cc] hover:bg-[#0052a3] text-white transition-colors flex items-center justify-center gap-1.5 shadow-2xs disabled:opacity-75"
                >
                  <Download className={`w-3.5 h-3.5 ${isDownloading ? 'animate-bounce' : ''}`} />
                  <span>{isDownloading ? 'Préparation...' : 'Télécharger'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
