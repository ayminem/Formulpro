import React, { useState } from 'react';
import { 
  Building2, 
  TrendingUp, 
  Users, 
  CreditCard, 
  Layers, 
  ShieldCheck, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Plus, 
  Eye, 
  FileEdit,
  ArrowRight,
  Filter
} from 'lucide-react';
import { Formulation, Sector } from '../types';

interface AdminWorkflowViewProps {
  formulations: Formulation[];
  sectors: Sector[];
  onUpdateFormulationStatus: (id: string, status: Formulation['validationStatus']) => void;
  onAddNewFormulation: (form: Formulation) => void;
  onSelectFormulation: (form: Formulation) => void;
  onNavigateToPublishing?: () => void;
}

export const AdminWorkflowView: React.FC<AdminWorkflowViewProps> = ({
  formulations,
  sectors,
  onUpdateFormulationStatus,
  onAddNewFormulation,
  onSelectFormulation,
  onNavigateToPublishing
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);

  // New formulation draft state
  const [newTitle, setNewTitle] = useState('');
  const [newCode, setNewCode] = useState(`FP-REC-${Math.floor(100 + Math.random() * 900)}`);
  const [newSectorId, setNewSectorId] = useState(sectors[0]?.id || '');
  const [newDesc, setNewDesc] = useState('');
  const [newPlan, setNewPlan] = useState<'free' | 'essential' | 'pro'>('essential');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const sector = sectors.find(s => s.id === newSectorId) || sectors[0];

    const newForm: Formulation = {
      id: `form-custom-${Date.now()}`,
      code: newCode,
      title: newTitle,
      sectorId: sector.id,
      sectorName: sector.name,
      category: 'Nouvelle formulation R&D',
      subcategory: 'Pilote industriel',
      description: newDesc || 'Formulation soumise pour revue experte.',
      objective: 'Validation des caractéristiques organoleptiques et rhéologiques.',
      targetYieldBaseKg: 1000,
      properties: {
        ph: '4.20 ± 0.10',
        brix: '24.0° Bx',
        dluo: '12 mois',
        storageTemp: '15 - 25°C'
      },
      ingredients: [
        { id: '1', name: 'Matière première principale', percentage: 75.0, functionalRole: 'Base produit', costPerKgDH: 12.0 },
        { id: '2', name: 'Agent stabilisant / Texturant', percentage: 1.5, functionalRole: 'Réseau gélifié', costPerKgDH: 45.0 },
        { id: '3', name: 'Eau adoucie', percentage: 23.5, functionalRole: 'Phase continue', costPerKgDH: 0.05 }
      ],
      processSteps: [
        {
          stepNumber: 1,
          title: 'Mélange et hydratation initiale',
          duration: '15 min',
          temperature: '45°C',
          instructions: 'Mélanger sous agitation modérée.'
        },
        {
          stepNumber: 2,
          title: 'Pasteurisation thermique de sécurité',
          duration: '3 min',
          temperature: '85°C',
          instructions: 'Barème de destruction microbienne.',
          ccpHaccpWarning: 'CCP 1 : Contrôle strict température > 85°C.'
        }
      ],
      packaging: {
        type: 'Conditionnement aseptique',
        shelfLife: '12 mois',
        storageConditions: 'Ambiant sec'
      },
      regulatoryNotes: 'Soumis pour audit de conformité ONSSA / Codex.',
      requiredPlan: newPlan,
      validationStatus: 'draft',
      author: 'Ingénieur R&D',
      expertValidator: 'En attente d\'attribution',
      revisionDate: new Date().toISOString().split('T')[0],
      version: '1.0.0',
      level: 'Professionnel',
      estimatedPrepTime: '45 minutes',
      tags: ['Nouveau', 'En revue']
    };

    onAddNewFormulation(newForm);
    setShowCreateModal(false);
    setNewTitle('');
    setNewDesc('');
  };

  const filtered = filterStatus === 'all'
    ? formulations
    : formulations.filter(f => f.validationStatus === filterStatus);

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Admin Dashboard Overview */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/30">
              Espace Back-Office & Comité Scientifique
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">
            Administration & Workflow de Validation Expert
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Pilotage des abonnements SaaS, revue par les experts agroalimentaires et publication des fiches techniques.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
          {onNavigateToPublishing && (
            <button
              onClick={onNavigateToPublishing}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold flex items-center gap-2 border border-white/20 transition-colors"
            >
              <span>Accéder au CMS Centralisé</span>
            </button>
          )}

          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 bg-[#0095d9] hover:bg-[#0081be] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-sky-500/20 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Créer une formulation</span>
          </button>
        </div>
      </div>

      {/* SaaS Business Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Revenu Récurrent (MRR)</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-1">124 500 DH</p>
          <span className="text-[11px] text-emerald-600 font-bold mt-1 block">+18.4% ce mois</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Abonnements actifs</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#005596] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-1">847</p>
          <span className="text-[11px] text-slate-400 mt-1 block">Industries & PME marocaines</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Formules publiées</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-1">{formulations.length}</p>
          <span className="text-[11px] text-purple-600 font-medium mt-1 block">Validées par laboratoire</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">En cours d'audit expert</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-1">
            {formulations.filter(f => f.validationStatus === 'draft' || f.validationStatus === 'under_review').length}
          </p>
          <span className="text-[11px] text-amber-600 font-bold mt-1 block">Attente de validation</span>
        </div>

      </div>

      {/* Validation Pipeline Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#005596]" />
              <span>Cycle de validation scientifique des formulations</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Suivi des statuts : Brouillon &rarr; En revue expert &rarr; Testé pilote &rarr; Expert validé &rarr; Publié.
            </p>
          </div>

          {/* Status Filters */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto self-start sm:self-auto">
            {[
              { id: 'all', label: 'Toutes' },
              { id: 'draft', label: 'Brouillons' },
              { id: 'under_review', label: 'En revue' },
              { id: 'pilot_tested', label: 'Pilote' },
              { id: 'expert_validated', label: 'Validées' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterStatus(tab.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  filterStatus === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table of Formulations under review */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Code & Titre</th>
                <th className="py-2.5 px-3">Secteur</th>
                <th className="py-2.5 px-3">Auteur / Validateur</th>
                <th className="py-2.5 px-3">Forfait requis</th>
                <th className="py-2.5 px-3">Statut actuel</th>
                <th className="py-2.5 px-3 text-right">Actions de validation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((form) => (
                <tr key={form.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {form.code}
                      </span>
                      <span className="font-bold text-slate-900">{form.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-500 font-medium">
                    {form.sectorName}
                  </td>
                  <td className="py-3 px-3">
                    <p className="font-medium text-slate-800">{form.author}</p>
                    <span className="text-[10px] text-slate-400">{form.expertValidator || 'Non assigné'}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      form.requiredPlan === 'free'
                        ? 'bg-emerald-100 text-emerald-800'
                        : form.requiredPlan === 'essential'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {form.requiredPlan}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    {form.validationStatus === 'draft' && (
                      <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                        Brouillon
                      </span>
                    )}
                    {form.validationStatus === 'under_review' && (
                      <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        En revue
                      </span>
                    )}
                    {form.validationStatus === 'pilot_tested' && (
                      <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                        Testé pilote
                      </span>
                    )}
                    {form.validationStatus === 'expert_validated' && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Validé expert
                      </span>
                    )}
                    {form.validationStatus === 'reference' && (
                      <span className="text-[11px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                        Référence
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onSelectFormulation(form)}
                        className="px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-white bg-slate-100 hover:bg-[#0066cc] rounded-lg transition-colors flex items-center gap-1"
                        title="Ouvrir la page dédiée de la formulation"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Page</span>
                      </button>

                      {/* Transition button */}
                      {form.validationStatus === 'draft' && (
                        <button
                          onClick={() => onUpdateFormulationStatus(form.id, 'under_review')}
                          className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg text-[10px] transition-colors"
                        >
                          Soumettre à l'expert
                        </button>
                      )}
                      {form.validationStatus === 'under_review' && (
                        <button
                          onClick={() => onUpdateFormulationStatus(form.id, 'expert_validated')}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[10px] transition-colors"
                        >
                          Approuver & Publier
                        </button>
                      )}
                      {form.validationStatus === 'expert_validated' && (
                        <span className="text-[10px] text-emerald-700 font-bold px-2 py-0.5">
                          En ligne
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Creation Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Créer une nouvelle formulation industrielle
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Code technique :</label>
                <input
                  type="text"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Titre de la formulation :</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex : Boisson fonctionnelle aux agrumes et électrolytes..."
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Secteur industriel :</label>
                <select
                  value={newSectorId}
                  onChange={(e) => setNewSectorId(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                >
                  {sectors.map(s => (
                    <option key={s.id} value={s.id}>{s.number}. {s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Forfait requis :</label>
                <select
                  value={newPlan}
                  onChange={(e) => setNewPlan(e.target.value as any)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                >
                  <option value="free">Gratuit (Découverte)</option>
                  <option value="essential">Essentiel (Starter)</option>
                  <option value="pro">Professionnel (Recommandé)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description sommaire :</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={2}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                  placeholder="Objectif, application produit, contraintes thermiques..."
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 bg-slate-100 hover:bg-slate-200 font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-white bg-[#005596] hover:bg-[#004275] font-bold"
                >
                  Créer le brouillon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
