import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Globe, 
  Edit3, 
  Eye, 
  Check, 
  Lock, 
  Sparkles, 
  ShieldAlert, 
  CreditCard, 
  FlaskConical, 
  Layers, 
  Server,
  X,
  Save,
  RotateCcw
} from 'lucide-react';
import { NotificationTemplate, NotificationCategory } from '../../types/notification';
import { loadTemplates, saveTemplates } from '../../utils/notificationStorage';

export const NotificationTemplatesView: React.FC = () => {
  const [templates, setTemplates] = useState<NotificationTemplate[]>(loadTemplates());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLang, setActiveLang] = useState<'fr' | 'en' | 'ar'>('fr');
  const [editingTemplate, setEditingTemplate] = useState<NotificationTemplate | null>(null);
  const [editForm, setEditForm] = useState<{
    subject: string;
    title: string;
    body: string;
    actionLabel: string;
  }>({ subject: '', title: '', body: '', actionLabel: '' });

  const filteredTemplates = templates.filter(tpl => {
    const matchCategory = selectedCategory === 'all' || tpl.category === selectedCategory;
    const matchSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.subject[activeLang].toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleOpenEdit = (tpl: NotificationTemplate) => {
    setEditingTemplate(tpl);
    setEditForm({
      subject: tpl.subject[activeLang],
      title: tpl.title[activeLang],
      body: tpl.body[activeLang],
      actionLabel: tpl.actionLabel[activeLang]
    });
  };

  const handleSaveEdit = () => {
    if (!editingTemplate) return;
    const updated = templates.map(t => {
      if (t.id === editingTemplate.id) {
        return {
          ...t,
          subject: {
            ...t.subject,
            [activeLang]: editForm.subject
          },
          title: {
            ...t.title,
            [activeLang]: editForm.title
          },
          body: {
            ...t.body,
            [activeLang]: editForm.body
          },
          actionLabel: {
            ...t.actionLabel,
            [activeLang]: editForm.actionLabel
          },
          updatedAt: new Date().toISOString().split('T')[0]
        };
      }
      return t;
    });

    setTemplates(updated);
    saveTemplates(updated);
    setEditingTemplate(null);
  };

  const getCategoryBadge = (cat: NotificationCategory) => {
    switch (cat) {
      case 'account_security':
        return { label: 'Compte & Sécurité', icon: ShieldAlert, style: 'bg-rose-50 text-rose-700 border-rose-200' };
      case 'subscription_billing':
        return { label: 'Facturation & Paiement', icon: CreditCard, style: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case 'content_publishing':
        return { label: 'Publication R&D', icon: FlaskConical, style: 'bg-cyan-50 text-cyan-700 border-cyan-200' };
      case 'expert_review':
        return { label: 'Validation & Audit', icon: Layers, style: 'bg-amber-50 text-amber-700 border-amber-200' };
      default:
        return { label: 'Système SaaS', icon: Server, style: 'bg-slate-100 text-slate-700 border-slate-200' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#0066cc]" />
            <span>Gestionnaire des Modèles de Notification (15 Templates)</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Standardisez et personnalisez les modèles de courriels et d'alertes in-app avec injection dynamique de variables et support multilingue intégral.
          </p>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 self-start md:self-auto">
          <button
            onClick={() => setActiveLang('fr')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeLang === 'fr' ? 'bg-[#0066cc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Français (FR)
          </button>
          <button
            onClick={() => setActiveLang('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeLang === 'en' ? 'bg-[#0066cc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            English (EN)
          </button>
          <button
            onClick={() => setActiveLang('ar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeLang === 'ar' ? 'bg-[#0066cc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            العربية (AR)
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher par nom de modèle, code ou objet..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 text-xs">
          {[
            { id: 'all', label: 'Tous' },
            { id: 'account_security', label: 'Sécurité' },
            { id: 'subscription_billing', label: 'Facturation' },
            { id: 'content_publishing', label: 'Publications' },
            { id: 'expert_review', label: 'Validation' },
            { id: 'system_platform', label: 'Système' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTemplates.map(tpl => {
          const badge = getCategoryBadge(tpl.category);
          const CategoryIcon = badge.icon;
          const isRTL = activeLang === 'ar';

          return (
            <div
              key={tpl.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between hover:border-slate-300 transition-all space-y-4"
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${badge.style}`}>
                      <CategoryIcon className="w-3 h-3" />
                      <span>{badge.label}</span>
                    </span>
                    {tpl.isSystemMandatory && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                        <Lock className="w-2.5 h-2.5" /> Système Requis
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                    {tpl.code}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900">{tpl.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Mise à jour : {tpl.updatedAt}
                  </p>
                </div>

                {/* Localized Subject & Content Box */}
                <div className={`p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2 text-xs ${isRTL ? 'text-right' : 'text-left'}`} dir={isRTL ? 'rtl' : 'ltr'}>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Objet de l'email :
                    </span>
                    <p className="font-semibold text-slate-800 text-xs mt-0.5">
                      {tpl.subject[activeLang]}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Titre dans le message :
                    </span>
                    <p className="font-bold text-slate-900 text-xs mt-0.5">
                      {tpl.title[activeLang]}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Corps :
                    </span>
                    <p className="text-slate-600 text-[11px] leading-relaxed mt-0.5 line-clamp-3">
                      {tpl.body[activeLang]}
                    </p>
                  </div>

                  <div className="pt-1">
                    <span className="inline-block px-2.5 py-1 bg-white border border-slate-200 text-[#0066cc] font-bold text-[10px] rounded-lg">
                      CTA : {tpl.actionLabel[activeLang]}
                    </span>
                  </div>
                </div>

                {/* Variables list */}
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-[10px] text-slate-400 font-semibold mr-1">Variables :</span>
                  {(tpl.availableVariables || []).map((v, i) => (
                    <span key={i} className="text-[10px] font-mono bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded border border-blue-100">
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(tpl)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#0066cc]" />
                  <span>Modifier ce modèle ({activeLang.toUpperCase()})</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Edit Modal */}
      {editingTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Modifier le modèle : {editingTemplate.name}
                </h3>
                <p className="text-xs text-slate-500 font-mono">
                  Code : {editingTemplate.code} &bull; Langue : {activeLang.toUpperCase()}
                </p>
              </div>
              <button
                onClick={() => setEditingTemplate(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Objet de l'e-mail :</label>
                <input
                  type="text"
                  value={editForm.subject}
                  onChange={(e) => setEditForm({ ...editForm, subject: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Titre principal du message :</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Corps du message :</label>
                <textarea
                  rows={4}
                  value={editForm.body}
                  onChange={(e) => setEditForm({ ...editForm, body: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl leading-relaxed outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Texte du bouton d'action :</label>
                <input
                  type="text"
                  value={editForm.actionLabel}
                  onChange={(e) => setEditForm({ ...editForm, actionLabel: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="p-3 bg-blue-50 rounded-xl text-[11px] text-blue-900 space-y-1">
                <span className="font-bold">Variables disponibles pour ce modèle :</span>
                <p className="font-mono text-blue-700">
                  {editingTemplate.availableVariables.join(' , ')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => setEditingTemplate(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-5 py-2 rounded-xl bg-[#0066cc] hover:bg-[#0055aa] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                <Save className="w-4 h-4" />
                <span>Enregistrer les modifications</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
