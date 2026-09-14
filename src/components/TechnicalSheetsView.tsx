import React, { useState } from 'react';
import { ClipboardList, Search, FileText, Download, ShieldCheck, AlertTriangle } from 'lucide-react';
import { INITIAL_TECHNICAL_SHEETS } from '../data/guidesData';
import { TechnicalSheet } from '../types';

export const TechnicalSheetsView: React.FC = () => {
  const [sheets] = useState<TechnicalSheet[]>(INITIAL_TECHNICAL_SHEETS as any);
  const [search, setSearch] = useState('');
  const [selectedSheet, setSelectedSheet] = useState<TechnicalSheet | null>(sheets[0] || null);

  const filteredSheets = sheets.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.code.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-md shadow-purple-500/20 shrink-0">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Fiches Techniques & Ingrédients Fonctionnels
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Spécifications techniques des hydrocolloïdes, émulsifiants, enzymes, acidifiants et conservateurs alimentaires autorisés.
            </p>
          </div>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filtrer un additif, n° INS, rôle..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
          />
        </div>
      </div>

      {/* Main Grid: Left List, Right Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: List */}
        <div className="space-y-3">
          {filteredSheets.map((sheet) => (
            <div
              key={sheet.id}
              onClick={() => setSelectedSheet(sheet)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                selectedSheet?.id === sheet.id
                  ? 'bg-purple-50/70 border-purple-300 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded">
                  {sheet.code}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  {sheet.casOrInsNumber}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">{sheet.name}</h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-1">{sheet.function}</p>
            </div>
          ))}
        </div>

        {/* Right: Detailed Specification Sheet */}
        <div className="lg:col-span-2">
          {selectedSheet ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded">
                      {selectedSheet.code}
                    </span>
                    <span className="text-xs text-slate-500">{selectedSheet.category}</span>
                  </div>
                  <h2 className="text-xl font-black text-slate-900">{selectedSheet.name}</h2>
                </div>

                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Exporter FT (PDF)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Rôle fonctionnel</span>
                  <p className="font-semibold text-slate-800">{selectedSheet.function}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Origine / Procédé</span>
                  <p className="font-semibold text-slate-800">{selectedSheet.origin}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Dosage usuel indicatif</span>
                  <p className="font-semibold text-slate-800">{selectedSheet.standardDosage}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Statut réglementaire</span>
                  <p className="font-semibold text-slate-800">{selectedSheet.regulatoryStatus}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Solubilité & Température critique</span>
                  <p className="font-semibold text-slate-800">{selectedSheet.solubility}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Stabilité au pH</span>
                  <p className="font-semibold text-slate-800">{selectedSheet.phStability}</p>
                </div>
              </div>

              {/* Applications */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Applications industrielles typiques :
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(selectedSheet.applications || []).map((app, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-50 text-blue-800 font-semibold text-xs rounded-full border border-blue-200/60">
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Handling precautions */}
              <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Précautions d'incorporation & manipulation atelier :</span>
                  <p className="mt-0.5">{selectedSheet.handlingPrecautions}</p>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
              Sélectionnez une fiche technique pour afficher ses spécifications.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
