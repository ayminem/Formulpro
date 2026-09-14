import React, { useState } from 'react';
import { 
  FolderArchive, 
  Search, 
  Download, 
  FileText, 
  FileSpreadsheet, 
  ShieldCheck, 
  Eye, 
  Clock, 
  Layers, 
  CheckCircle,
  FileCheck,
  Printer
} from 'lucide-react';
import { DocumentItem } from '../types';

export const DocumentsView: React.FC = () => {
  const [documents] = useState<DocumentItem[]>([
    {
      id: 'doc-1',
      title: 'Fiche Technique de Fabrication - Mayonnaise 70% MG',
      code: 'FT-MAY-0101',
      category: 'Fiche Technique',
      format: 'PDF',
      size: '2.4 Mo',
      date: '10/03/2026',
      version: 'v2.1',
      status: 'Certifié'
    },
    {
      id: 'doc-2',
      title: 'Bordereau de Pesée Opérateur - Lot 1 000 kg Nectar d\'Orange',
      code: 'BP-NEC-0204',
      category: 'Bordereau de Pesée',
      format: 'PDF',
      size: '1.1 Mo',
      date: '08/03/2026',
      version: 'v1.0',
      status: 'En vigueur'
    },
    {
      id: 'doc-3',
      title: 'Matrice de Détermination des CCP & Barèmes Thermiques',
      code: 'PR-HAC-008',
      category: 'Procédé & HACCP',
      format: 'PDF',
      size: '4.8 Mo',
      date: '01/03/2026',
      version: 'v3.0',
      status: 'Certifié'
    },
    {
      id: 'doc-4',
      title: 'Fiche de Données de Sécurité (FDS) - Gomme de Xanthane E415',
      code: 'FDS-XAN-415',
      category: 'Fiche de Sécurité (FDS)',
      format: 'PDF',
      size: '850 Ko',
      date: '15/01/2026',
      version: 'v4.2',
      status: 'Certifié'
    },
    {
      id: 'doc-5',
      title: 'Certificat d\'Analyse (CoA) - Pectine de Pomme HM Lot P14',
      code: 'COA-PEC-2026',
      category: 'Certificat d\'Analyse (CoA)',
      format: 'PDF',
      size: '1.3 Mo',
      date: '18/02/2026',
      version: 'v1.0',
      status: 'Certifié'
    },
    {
      id: 'doc-6',
      title: 'Tableau de Modélisation du Coût de Revient Industriel',
      code: 'MOD-PRU-2026',
      category: 'Bordereau de Pesée',
      format: 'XLSX',
      size: '340 Ko',
      date: '05/03/2026',
      version: 'v2.0',
      status: 'En vigueur'
    }
  ]);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);

  const categories = ['all', 'Fiche Technique', 'Bordereau de Pesée', 'Procédé & HACCP', 'Fiche de Sécurité (FDS)', 'Certificat d\'Analyse (CoA)'];

  const filteredDocs = documents.filter(doc => {
    const matchSearch = doc.title.toLowerCase().includes(search.toLowerCase()) || doc.code.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'all' || doc.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const handleDownload = (doc: DocumentItem) => {
    // Generate simple text download blob to simulate realistic file export
    const content = `FORMULAPRO CERTIFIED DOCUMENT\n\nDocument: ${doc.title}\nCode: ${doc.code}\nDate: ${doc.date}\nVersion: ${doc.version}\nStatut: ${doc.status}\n\nConforme au référentiel agroalimentaire FORMULAPRO.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.code}-${doc.title.replace(/[^a-zA-Z0-9]/g, '_')}.${doc.format.toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#005596] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
            <FolderArchive className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Coffre Documentaire & Fiches Techniques Archivées
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Dépôt sécurisé des documents officiels, certificats d'analyse, bordereaux de pesée et dossiers de fabrication.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-blue-50/70 border border-blue-100 px-3.5 py-2 rounded-xl text-xs font-semibold text-blue-900 shrink-0">
          <FileCheck className="w-4 h-4 text-[#0095d9]" />
          <span>{documents.length} documents certifiés</span>
        </div>
      </div>

      {/* Filter and search bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par titre, référence code..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#005596] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat === 'all' ? 'Tous' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl border border-slate-200 hover:border-[#0095d9] transition-all p-5 shadow-2xs hover:shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60">
                    {doc.code}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">{doc.version}</span>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  {doc.status}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 leading-snug">
                {doc.title}
              </h3>

              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                <span>{doc.category}</span>
                <span>{doc.size} &bull; {doc.date}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setPreviewDoc(doc)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-slate-500" />
                <span>Aperçu</span>
              </button>

              <button
                onClick={() => handleDownload(doc)}
                className="px-3.5 py-1.5 rounded-xl bg-[#005596] hover:bg-[#004275] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger ({doc.format})</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#005596]" />
                <h3 className="text-base font-bold text-slate-900">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            {/* Document sheet representation */}
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3 font-mono text-xs text-slate-700 relative overflow-hidden">
              <div className="absolute right-4 top-4 border-2 border-emerald-500 text-emerald-600 font-sans font-black text-[10px] uppercase px-3 py-1 rounded-md rotate-12 opacity-80 select-none">
                Certifié FORMULAPRO &bull; Validé R&D
              </div>

              <div className="border-b border-slate-200 pb-2">
                <p className="font-bold text-slate-900">FORMULAPRO INDUSTRIAL REPOSITORIES &mdash; FICHE OFFICIELLE</p>
                <p className="text-[11px] text-slate-500">Référence : {previewDoc.code} | Version : {previewDoc.version} | Format : {previewDoc.format}</p>
              </div>

              <div className="space-y-1 text-[11px]">
                <p><span className="font-bold">Date de certification :</span> {previewDoc.date}</p>
                <p><span className="font-bold">Cadre réglementaire :</span> Conforme Norme Marocaine NM & Codex Alimentarius</p>
                <p><span className="font-bold">Autorité d'approbation :</span> Comité d'Audit Technique & Laboratoire Partenaire</p>
              </div>

              <div className="p-3 bg-white rounded-lg border border-slate-200 text-slate-600 leading-relaxed text-[11px]">
                Ce document certifie la conformité des données techniques de fabrication, des équilibres rhéologiques et des seuils d'incorporation déclarés. Toute reproduction atelier doit respecter les consignes de pesée et de traçabilité des lots.
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimer</span>
              </button>

              <button
                onClick={() => {
                  handleDownload(previewDoc);
                  setPreviewDoc(null);
                }}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#005596] hover:bg-[#004275] flex items-center gap-1.5 shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger le fichier officiel</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
