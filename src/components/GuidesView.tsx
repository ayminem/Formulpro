import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Clock, 
  ChevronRight, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle,
  Lightbulb,
  Printer
} from 'lucide-react';
import { TechnicalGuide } from '../types';

interface GuidesViewProps {
  guides: TechnicalGuide[];
}

export const GuidesView: React.FC<GuidesViewProps> = ({ guides }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGuide, setSelectedGuide] = useState<TechnicalGuide | null>(guides[0] || null);

  const categories = ['all', ...Array.from(new Set(guides.map(g => g.category)))];

  const filteredGuides = guides.filter(g => {
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase()) || g.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'all' || g.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#005596] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Guides Techniques & Procédés Industriels
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Manuel pratique pour technologues et formulateurs : émulsions, gélification, scale-up et diagnostic des défauts.
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un guide, mot-clé..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-[#005596] text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat === 'all' ? 'Tous les guides' : cat}
          </button>
        ))}
      </div>

      {/* Two Column Layout: Guides List & Guide Detail Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Guides list */}
        <div className="space-y-3">
          {filteredGuides.map((guide) => (
            <div
              key={guide.id}
              onClick={() => setSelectedGuide(guide)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                selectedGuide?.id === guide.id
                  ? 'bg-blue-50/80 border-[#0095d9] shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-bold text-blue-800 bg-blue-100/70 px-2 py-0.5 rounded-md">
                  {guide.category}
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {guide.readTimeMinutes} min
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 leading-snug">
                {guide.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                {guide.description}
              </p>
            </div>
          ))}
        </div>

        {/* Right Column: Full Interactive Guide Reader */}
        <div className="lg:col-span-2">
          {selectedGuide ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
              
              {/* Top Guide Meta */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold text-[#0095d9] uppercase tracking-wider">
                    {selectedGuide.category} &bull; v{selectedGuide.version}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                    {selectedGuide.title}
                  </h2>
                </div>

                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimer le guide</span>
                </button>
              </div>

              {/* Pedagogical Objectives Box */}
              <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-[#005596] uppercase tracking-wider flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Objectifs pédagogiques & industriels du guide :</span>
                </h4>
                <ul className="space-y-1 text-xs text-blue-950">
                  {(selectedGuide.objectives || []).map((obj, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Guide Chapters */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#005596]" />
                  <span>Chapitres techniques détaillés</span>
                </h3>

                <div className="space-y-3">
                  {(selectedGuide.chapters || []).map((chapter) => (
                    <div key={chapter.number} className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-1.5">
                      <h4 className="text-xs font-bold text-slate-800">
                        {chapter.number}. {chapter.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {chapter.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Troubleshooting Table (Problèmes fréquents, causes et solutions) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Diagnostic des défauts atelier (Troubleshooting)
                  </h3>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3">Défaut observé</th>
                        <th className="py-2.5 px-3">Causes probables en atelier</th>
                        <th className="py-2.5 px-3">Actions correctives recommandées</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {(selectedGuide.troubleshooting || []).map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 font-semibold text-rose-800 bg-rose-50/30">
                            {item.issue}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600">
                            {item.cause}
                          </td>
                          <td className="py-2.5 px-3 text-emerald-800 font-medium">
                            {item.solution}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-xs text-slate-400">
              Sélectionnez un guide technique pour commencer la consultation.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
