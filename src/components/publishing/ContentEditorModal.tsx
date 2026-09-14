import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  Send, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  FileText, 
  Sliders, 
  Upload, 
  Trash2, 
  Plus, 
  Eye, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  Smartphone, 
  Monitor, 
  HelpCircle,
  Tag,
  ExternalLink,
  ChevronRight,
  Clock,
  Scale
} from 'lucide-react';
import { 
  ContentItem, 
  ContentType, 
  PublishingStatus, 
  AccessLevel, 
  ValidationMaturity 
} from '../../types/publishing';
import { Sector } from '../../types';
import { evaluateContentQuality } from '../../utils/publishingStorage';

interface ContentEditorModalProps {
  initialItem?: ContentItem | null;
  sectors: Sector[];
  currentUser: { name: string; email: string; role: string };
  isOpen: boolean;
  onClose: () => void;
  onSaveDraft: (item: ContentItem) => void;
  onSubmitForReview: (item: ContentItem) => void;
}

export const ContentEditorModal: React.FC<ContentEditorModalProps> = ({
  initialItem,
  sectors,
  currentUser,
  isOpen,
  onClose,
  onSaveDraft,
  onSubmitForReview
}) => {
  if (!isOpen) return null;

  // Active sub-tab inside editor
  const [editorTab, setEditorTab] = useState<'general' | 'technical' | 'media' | 'seo' | 'checklist' | 'preview'>('general');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [previewPlan, setPreviewPlan] = useState<'free' | 'pro'>('pro');

  // Form State
  const [contentType, setContentType] = useState<ContentType>(initialItem?.type || 'formulation');
  const [code, setCode] = useState(initialItem?.code || `FP-REC-${Math.floor(100 + Math.random() * 900)}`);
  const [title, setTitle] = useState(initialItem?.title || '');
  const [subtitle, setSubtitle] = useState(initialItem?.subtitle || '');
  const [sectorId, setSectorId] = useState(initialItem?.sectorId || sectors[0]?.id || 'sec-1');
  const [category, setCategory] = useState(initialItem?.category || 'Sauces & émulsions');
  const [subcategory, setSubcategory] = useState(initialItem?.subcategory || 'Formulation industrielle');
  const [shortDescription, setShortDescription] = useState(initialItem?.shortDescription || '');
  const [fullDescription, setFullDescription] = useState(initialItem?.fullDescription || '');
  const [coverImageUrl, setCoverImageUrl] = useState(initialItem?.coverImageUrl || 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80');
  const [accessLevel, setAccessLevel] = useState<AccessLevel>(initialItem?.accessLevel || 'essential');
  const [maturity, setMaturity] = useState<ValidationMaturity>(initialItem?.maturity || 'pilot_tested');
  const [tagsInput, setTagsInput] = useState(initialItem?.tags ? initialItem.tags.join(', ') : 'Formulation, R&D, Agroalimentaire');

  // Formulation specific state
  const [ingredients, setIngredients] = useState<Array<{ id: string; name: string; percentage: number; functionalRole: string; costPerKgDH?: number; allergen?: boolean }>>(
    initialItem?.formulationData?.ingredients || [
      { id: '1', name: 'Huile de tournesol raffinée', percentage: 70.0, functionalRole: 'Phase continue lipidique', costPerKgDH: 14.50 },
      { id: '2', name: 'Eau adoucie déminéralisée', percentage: 17.5, functionalRole: 'Phase aqueuse', costPerKgDH: 0.05 },
      { id: '3', name: 'Jaune d\'œuf liquide pasteurisé', percentage: 5.5, functionalRole: 'Émulsifiant principal (Lécithine)', costPerKgDH: 32.00, allergen: true },
      { id: '4', name: 'Vinaigre d\'alcool 10°', percentage: 3.2, functionalRole: 'Acidifiant et abaissement pH', costPerKgDH: 4.80 },
      { id: '5', name: 'Sucre cristallisé', percentage: 1.8, functionalRole: 'Équilibre sapide', costPerKgDH: 7.20 },
      { id: '6', name: 'Sel de mer raffiné', percentage: 1.2, functionalRole: 'Exaltateur et ionique', costPerKgDH: 1.80 },
      { id: '7', name: 'Gomme de xanthane 200 mesh E415', percentage: 0.8, functionalRole: 'Stabilisant anti-synérèse', costPerKgDH: 68.00 }
    ]
  );

  const [propBrix, setPropBrix] = useState(initialItem?.formulationData?.properties?.brix || '14.2° Bx');
  const [propPh, setPropPh] = useState(initialItem?.formulationData?.properties?.ph || '3.85 ± 0.15');
  const [propViscosity, setPropViscosity] = useState(initialItem?.formulationData?.properties?.viscosity || '42 000 cP');
  const [propDluo, setPropDluo] = useState(initialItem?.formulationData?.properties?.dluo || '12 mois');
  const [propStorage, setPropStorage] = useState(initialItem?.formulationData?.properties?.storageTemp || '15 - 25°C');

  const [processSteps, setProcessSteps] = useState<Array<{ stepNumber: number; title: string; duration?: string; temperature?: string; instructions: string; ccpHaccpWarning?: string }>>(
    initialItem?.formulationData?.processSteps || [
      { stepNumber: 1, title: 'Hydratation de la phase aqueuse', duration: '10 min', temperature: '20°C', instructions: 'Mélanger sous vide partiel -0.3 bar.' },
      { stepNumber: 2, title: 'Émulsification continue', duration: '15 min', temperature: '22°C', instructions: 'Rotor-Stator 3 200 tr/min sous vide poussé -0.85 bar.', ccpHaccpWarning: 'CCP 1 : Débit d\'injection huile et température < 25°C' }
    ]
  );

  // Guide specific state
  const [guideIntro, setGuideIntro] = useState(initialItem?.guideData?.introduction || 'Introduction aux procédés thermiques et rhéologiques.');
  const [guideLevel, setGuideLevel] = useState(initialItem?.guideData?.level || 'Professionnel');
  const [guideReadTime, setGuideReadTime] = useState(initialItem?.guideData?.readTimeMinutes || 20);

  // Procedure specific state
  const [procType, setProcType] = useState(initialItem?.procedureData?.procedureType || 'Nettoyage & Désinfection (NEP/CIP)');
  const [procScope, setProcScope] = useState(initialItem?.procedureData?.scope || 'Lignes de transfert et cuves inox 316L');

  // Attached files state
  const [attachedFiles, setAttachedFiles] = useState(initialItem?.attachedFiles || [
    { id: 'doc-1', name: 'Fiche_Technique_Officielle.pdf', fileType: 'PDF' as const, sizeFormatted: '1.2 MB', category: 'Fiche Technique' as const, uploadedAt: '2026-03-14' }
  ]);

  // Sum of ingredients
  const totalPercentage = ingredients.reduce((sum, item) => sum + (Number(item.percentage) || 0), 0);
  const isHundredPercent = Math.abs(totalPercentage - 100) < 0.1;

  // Selected Sector Object
  const selectedSector = sectors.find(s => s.id === sectorId) || sectors[0];

  // Assemble full item for validation
  const buildCurrentItem = (statusOverride?: PublishingStatus): ContentItem => {
    const selectedTags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

    const base: ContentItem = {
      id: initialItem?.id || `pub-${Date.now()}`,
      code,
      type: contentType,
      title: title || 'Sans titre',
      subtitle,
      sectorId: selectedSector?.id || 'sec-1',
      sectorName: selectedSector?.name || 'Sauces & condiments',
      category,
      subcategory,
      shortDescription,
      fullDescription,
      coverImageUrl,
      status: statusOverride || initialItem?.status || 'draft',
      accessLevel,
      version: initialItem?.version || '1.0.0',
      maturity,
      author: initialItem?.author || {
        id: 'auth-current',
        name: currentUser.name,
        email: currentUser.email,
        role: currentUser.role
      },
      reviewer: initialItem?.reviewer,
      publisher: initialItem?.publisher,
      createdAt: initialItem?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      submittedAt: statusOverride === 'in_review' ? new Date().toISOString() : initialItem?.submittedAt,
      reviewComments: initialItem?.reviewComments || [],
      revisions: initialItem?.revisions || [
        {
          version: '1.0.0',
          createdAt: new Date().toISOString(),
          author: currentUser.name,
          summary: 'Création initiale du document.',
          status: statusOverride || 'draft'
        }
      ],
      qualityChecklist: initialItem?.qualityChecklist || {
        dataComplete: false,
        calculationsVerified: false,
        safetyHaccpChecked: false,
        regulationsReferenced: false,
        expertApproved: false,
        documentsAttached: false
      },
      completionScore: 0,
      attachedFiles,
      seo: {
        slug: (title || 'ressource').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        metaTitle: `${title} | FORMULAPRO`,
        metaDescription: shortDescription
      },
      tags: selectedTags,
      viewCount: initialItem?.viewCount || 0,
      downloadCount: initialItem?.downloadCount || 0,
      saveCount: initialItem?.saveCount || 0
    };

    if (contentType === 'formulation') {
      base.formulationData = {
        targetYieldBaseKg: 1000,
        properties: {
          brix: propBrix,
          ph: propPh,
          viscosity: propViscosity,
          dluo: propDluo,
          storageTemp: propStorage
        },
        ingredients,
        processSteps,
        packaging: {
          type: 'Emballage multicouche barrière',
          shelfLife: propDluo,
          storageConditions: propStorage
        },
        regulatoryNotes: 'Conforme Codex Alimentarius et Normes Marocaines NM applicables.',
        allergens: ingredients.filter(i => i.allergen).map(i => i.name)
      };
    } else if (contentType === 'guide') {
      base.guideData = {
        level: guideLevel as any,
        readTimeMinutes: Number(guideReadTime) || 15,
        introduction: guideIntro,
        requiredMaterials: ['Équipement de mesure', 'Matières premières certifiées'],
        equipment: ['Ligne de transformation', 'Sondes thermocouples'],
        steps: [
          { stepNumber: 1, title: 'Phase préparatoire', content: 'Contrôle des matières premières et étalonnage.' },
          { stepNumber: 2, title: 'Mise en œuvre du procédé', content: 'Exécution selon les paramètres de consigne.' }
        ],
        ccpChecks: ['Surveillance continue des paramètres critiques'],
        commonErrors: ['Écart de température au chambrage'],
        troubleshooting: [{ problem: 'Perte de viscosité', solution: 'Vérifier la température de cisaillement.' }],
        safetyNotes: 'Respecter les équipements de protection individuelle (EPI).'
      };
    } else if (contentType === 'procedure') {
      base.procedureData = {
        procedureType: procType as any,
        scope: procScope,
        responsibilities: ['Opérateur', 'Responsable Qualité'],
        frequency: 'À chaque changement de lot',
        steps: [
          { order: 1, action: 'Prélavage à l\'eau 45°C', operator: 'Opérateur' },
          { order: 2, action: 'Circulation détergent alcalin 75°C', operator: 'Automate' },
          { order: 3, action: 'Rinçage final et contrôle pH', operator: 'Qualité' }
        ],
        recordsRequired: ['Fiche de contrôle sanitation']
      };
    }

    // Auto calculate completion score & checklist
    const evalResult = evaluateContentQuality(base);
    base.completionScore = evalResult.score;
    base.qualityChecklist = evalResult.checklist;

    return base;
  };

  const currentEvaluation = evaluateContentQuality(buildCurrentItem());

  // Handlers
  const handleSave = () => {
    const item = buildCurrentItem('draft');
    onSaveDraft(item);
  };

  const handleSubmit = () => {
    const item = buildCurrentItem('in_review');
    onSubmitForReview(item);
  };

  const handleAddIngredient = () => {
    setIngredients(prev => [
      ...prev,
      {
        id: `ing-${Date.now()}`,
        name: 'Nouvel ingrédient / additif',
        percentage: 1.0,
        functionalRole: 'Rôle fonctionnel',
        costPerKgDH: 10.0
      }
    ]);
  };

  const handleRemoveIngredient = (id: string) => {
    setIngredients(prev => prev.filter(i => i.id !== id));
  };

  const handleAddProcessStep = () => {
    setProcessSteps(prev => [
      ...prev,
      {
        stepNumber: prev.length + 1,
        title: `Étape ${prev.length + 1} : Action opératoire`,
        duration: '10 min',
        temperature: '20°C',
        instructions: 'Consignes de fabrication détaillées.'
      }
    ]);
  };

  const handleRemoveProcessStep = (stepNumber: number) => {
    setProcessSteps(prev => prev.filter(s => s.stepNumber !== stepNumber).map((s, idx) => ({ ...s, stepNumber: idx + 1 })));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#05182d] text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00b4d8] to-[#0077b6] flex items-center justify-center text-white font-bold shadow-md shadow-cyan-500/20">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#00b4d8] bg-white/10 px-2 py-0.5 rounded">
                  {code}
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  Éditeur Professionnel &bull; {initialItem ? 'Modification' : 'Nouveau contenu'}
                </span>
              </div>
              <h2 className="text-base font-bold text-white truncate max-w-md">
                {title || 'Nouvelle ressource agroalimentaire'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Completion Score Indicator */}
            <div className="hidden sm:flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl text-xs font-bold text-white">
              <Scale className="w-4 h-4 text-[#00b4d8]" />
              <span>Complétion : {currentEvaluation.score}%</span>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex items-center gap-1 px-6 border-b border-slate-200 bg-slate-50/70 shrink-0 overflow-x-auto text-xs font-bold text-slate-600">
          <button
            onClick={() => setEditorTab('general')}
            className={`py-3 px-3.5 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              editorTab === 'general' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>1. Généralités</span>
          </button>

          <button
            onClick={() => setEditorTab('technical')}
            className={`py-3 px-3.5 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              editorTab === 'technical' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>2. Données techniques ({contentType})</span>
          </button>

          <button
            onClick={() => setEditorTab('media')}
            className={`py-3 px-3.5 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              editorTab === 'media' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>3. Fichiers & Documents ({attachedFiles.length})</span>
          </button>

          <button
            onClick={() => setEditorTab('seo')}
            className={`py-3 px-3.5 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              editorTab === 'seo' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>4. Indexation & SEO</span>
          </button>

          <button
            onClick={() => setEditorTab('checklist')}
            className={`py-3 px-3.5 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              editorTab === 'checklist' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${currentEvaluation.issues.length === 0 ? 'text-emerald-500' : 'text-amber-500'}`} />
            <span>5. Checklist Qualité ({currentEvaluation.issues.length} alertes)</span>
          </button>

          <button
            onClick={() => setEditorTab('preview')}
            className={`py-3 px-3.5 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              editorTab === 'preview' ? 'border-[#0066cc] text-[#0066cc]' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-[#0066cc]" />
            <span>6. Prévisualisation directe</span>
          </button>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* TAB 1: GENERAL INFORMATION */}
          {editorTab === 'general' && (
            <div className="space-y-5">
              
              {/* Content Type Selector */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  Type de contenu FORMULAPRO® <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                  {[
                    { id: 'formulation', label: 'Formulation' },
                    { id: 'guide', label: 'Guide usine' },
                    { id: 'procedure', label: 'Procédure' },
                    { id: 'product_ingredient', label: 'Matière / Ingrédient' },
                    { id: 'technical_sheet', label: 'Fiche technique' },
                    { id: 'regulatory_resource', label: 'Réglementation' },
                    { id: 'sector', label: 'Secteur' }
                  ].map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setContentType(t.id as ContentType)}
                      className={`py-2 px-2.5 rounded-xl text-xs font-bold text-center border transition-all ${
                        contentType === t.id
                          ? 'bg-[#0066cc] text-white border-[#0066cc] shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title & Technical Code */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-3">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Code Technique Unique <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono font-bold bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                    placeholder="FP-SAU-001"
                  />
                </div>

                <div className="sm:col-span-9">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Titre professionnel du contenu <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                    placeholder="Ex: Mayonnaise industrielle stable 70% MG (Procédé sous vide)"
                  />
                </div>
              </div>

              {/* Subtitle */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Sous-titre technique / Promesse technologique
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={e => setSubtitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                  placeholder="Ex: Émulsion H/E haute résistance à la synérèse et stabilité 12 mois"
                />
              </div>

              {/* Sector, Category & Access Level */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Secteur Agroalimentaire <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={sectorId}
                    onChange={e => setSectorId(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                  >
                    {sectors.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Sous-catégorie produit <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                    placeholder="Ex: Sauces émulsionnées froides"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Niveau d'accès requis (Abonnement) <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={accessLevel}
                    onChange={e => setAccessLevel(e.target.value as AccessLevel)}
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden font-bold"
                  >
                    <option value="public">Public (Accessible à tous)</option>
                    <option value="free">Gratuit (Compte membre requis)</option>
                    <option value="essential">Essentiel (Abonnement standard)</option>
                    <option value="pro">Professionnel (R&D & Procédés complets)</option>
                    <option value="enterprise">Entreprise (Grands comptes)</option>
                    <option value="internal">Usage interne (Brouillon confidentiel)</option>
                  </select>
                </div>
              </div>

              {/* Validation Maturity (Distinguishing theoretical vs validated) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Niveau de maturité technologique <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={maturity}
                    onChange={e => setMaturity(e.target.value as ValidationMaturity)}
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                  >
                    <option value="theoretical">R&D Théorique (Formule bibliographique / modèle)</option>
                    <option value="pilot_tested">Testé en atelier pilote (Validation rhéologique & sensorielle)</option>
                    <option value="industrial_validated">Validé en ligne industrielle (Référence usine certifiée)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Image d'illustration (URL Unsplash / CDN)
                  </label>
                  <input
                    type="text"
                    value={coverImageUrl}
                    onChange={e => setCoverImageUrl(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                    placeholder="https://images.unsplash.com/photo-..."
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Résumé technique court (Catalogue & fiches synthèses) <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  value={shortDescription}
                  onChange={e => setShortDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                  placeholder="Bref résumé de la technologie, texture, stabilité et procédé."
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Description technique complète & Contexte industriel
                </label>
                <textarea
                  rows={4}
                  value={fullDescription}
                  onChange={e => setFullDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc] focus:outline-hidden"
                  placeholder="Explication détaillée des choix d'ingrédients, du mécanisme d'émulsion ou de texturation, et des critères de conservation."
                />
              </div>

            </div>
          )}

          {/* TAB 2: STRUCTURED TECHNICAL DATA */}
          {editorTab === 'technical' && (
            <div className="space-y-6">
              
              {/* FORMULATION SPECIFIC EDITOR */}
              {contentType === 'formulation' && (
                <div className="space-y-6">
                  
                  {/* Physico-chemical properties */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-[#0066cc]" />
                      <span>Paramètres Physico-Chimiques Cibles</span>
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">Brix (°Bx)</label>
                        <input
                          type="text"
                          value={propBrix}
                          onChange={e => setPropBrix(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                          placeholder="14.2° Bx"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">pH Cible</label>
                        <input
                          type="text"
                          value={propPh}
                          onChange={e => setPropPh(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                          placeholder="3.85 ± 0.15"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">Viscosité (cP)</label>
                        <input
                          type="text"
                          value={propViscosity}
                          onChange={e => setPropViscosity(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                          placeholder="42 000 cP"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">DLUO / Durabilité</label>
                        <input
                          type="text"
                          value={propDluo}
                          onChange={e => setPropDluo(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                          placeholder="12 mois"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">T° de stockage</label>
                        <input
                          type="text"
                          value={propStorage}
                          onChange={e => setPropStorage(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                          placeholder="15 - 25°C"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Ingredients Table with live % calculator */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          Recette & Formule de Dosage (Base 100%)
                        </h3>
                        <p className="text-xs text-slate-500">
                          Total actuel : <span className={`font-mono font-bold ${isHundredPercent ? 'text-emerald-600' : 'text-amber-600'}`}>{totalPercentage.toFixed(2)}%</span>
                          {!isHundredPercent && <span className="ml-2 text-amber-600 font-semibold">(La somme doit égaler 100.0%)</span>}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleAddIngredient}
                        className="px-3 py-1.5 bg-[#0066cc] text-white rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-[#0052a3] transition-colors shadow-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Ajouter ingrédient</span>
                      </button>
                    </div>

                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="py-2.5 px-3">Nom de la matière première</th>
                            <th className="py-2.5 px-3 w-28">Dosage (%)</th>
                            <th className="py-2.5 px-3">Rôle fonctionnel / Technologique</th>
                            <th className="py-2.5 px-3 w-24">Prix (DH/kg)</th>
                            <th className="py-2.5 px-3 w-20 text-center">Allergène</th>
                            <th className="py-2.5 px-3 w-12 text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-800">
                          {ingredients.map((ing, idx) => (
                            <tr key={ing.id || idx} className="hover:bg-slate-50/70">
                              <td className="py-2 px-3">
                                <input
                                  type="text"
                                  value={ing.name}
                                  onChange={e => {
                                    const val = e.target.value;
                                    setIngredients(prev => prev.map(item => item.id === ing.id ? { ...item, name: val } : item));
                                  }}
                                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs"
                                  placeholder="Nom matière"
                                />
                              </td>
                              <td className="py-2 px-3">
                                <input
                                  type="number"
                                  step="0.01"
                                  value={ing.percentage}
                                  onChange={e => {
                                    const val = parseFloat(e.target.value) || 0;
                                    setIngredients(prev => prev.map(item => item.id === ing.id ? { ...item, percentage: val } : item));
                                  }}
                                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold text-blue-700"
                                />
                              </td>
                              <td className="py-2 px-3">
                                <input
                                  type="text"
                                  value={ing.functionalRole}
                                  onChange={e => {
                                    const val = e.target.value;
                                    setIngredients(prev => prev.map(item => item.id === ing.id ? { ...item, functionalRole: val } : item));
                                  }}
                                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs text-slate-600"
                                  placeholder="Ex: Émulsifiant, conservateur"
                                />
                              </td>
                              <td className="py-2 px-3">
                                <input
                                  type="number"
                                  step="0.1"
                                  value={ing.costPerKgDH || 0}
                                  onChange={e => {
                                    const val = parseFloat(e.target.value) || 0;
                                    setIngredients(prev => prev.map(item => item.id === ing.id ? { ...item, costPerKgDH: val } : item));
                                  }}
                                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                                />
                              </td>
                              <td className="py-2 px-3 text-center">
                                <input
                                  type="checkbox"
                                  checked={ing.allergen || false}
                                  onChange={e => {
                                    const checked = e.target.checked;
                                    setIngredients(prev => prev.map(item => item.id === ing.id ? { ...item, allergen: checked } : item));
                                  }}
                                  className="rounded text-[#0066cc]"
                                />
                              </td>
                              <td className="py-2 px-3 text-center">
                                <button
                                  type="button"
                                  onClick={() => handleRemoveIngredient(ing.id)}
                                  className="p-1 text-slate-400 hover:text-rose-600 rounded"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Manufacturing Process Steps & CCP */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          Procédé Industriel Étape par Étape & Points Critiques HACCP
                        </h3>
                        <p className="text-xs text-slate-500">
                          Détaillez les barèmes temps/température, ordres d'introduction et points de contrôle.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleAddProcessStep}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#0066cc]" />
                        <span>Ajouter étape</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {processSteps.map((step) => (
                        <div key={step.stepNumber} className="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-white bg-[#05182d] px-2 py-0.5 rounded">
                              Étape {step.stepNumber}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveProcessStep(step.stepNumber)}
                              className="text-xs text-slate-400 hover:text-rose-600"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="text-[10px] font-bold text-slate-500 block mb-1">Titre de l'étape</label>
                              <input
                                type="text"
                                value={step.title}
                                onChange={e => {
                                  const val = e.target.value;
                                  setProcessSteps(prev => prev.map(s => s.stepNumber === step.stepNumber ? { ...s, title: val } : s));
                                }}
                                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-bold text-slate-500 block mb-1">Durée opératoire</label>
                              <input
                                type="text"
                                value={step.duration || ''}
                                onChange={e => {
                                  const val = e.target.value;
                                  setProcessSteps(prev => prev.map(s => s.stepNumber === step.stepNumber ? { ...s, duration: val } : s));
                                }}
                                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                                placeholder="15 min"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-bold text-slate-500 block mb-1">Température de consigne</label>
                              <input
                                type="text"
                                value={step.temperature || ''}
                                onChange={e => {
                                  const val = e.target.value;
                                  setProcessSteps(prev => prev.map(s => s.stepNumber === step.stepNumber ? { ...s, temperature: val } : s));
                                }}
                                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                                placeholder="85°C"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[10px] font-bold text-slate-500 block mb-1">Instructions détaillées</label>
                            <textarea
                              rows={2}
                              value={step.instructions}
                              onChange={e => {
                                const val = e.target.value;
                                setProcessSteps(prev => prev.map(s => s.stepNumber === step.stepNumber ? { ...s, instructions: val } : s));
                              }}
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] font-bold text-amber-700 block mb-1 flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3 text-amber-500" />
                              <span>Alerte CCP / PRPo HACCP (Optionnel si point critique)</span>
                            </label>
                            <input
                              type="text"
                              value={step.ccpHaccpWarning || ''}
                              onChange={e => {
                                const val = e.target.value;
                                setProcessSteps(prev => prev.map(s => s.stepNumber === step.stepNumber ? { ...s, ccpHaccpWarning: val } : s));
                              }}
                              className="w-full px-2.5 py-1.5 text-xs bg-amber-50/50 border border-amber-300 rounded-lg text-amber-900"
                              placeholder="Ex: CCP 1 : Débit d'injection et température < 25°C"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* GUIDE SPECIFIC EDITOR */}
              {contentType === 'guide' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Niveau de technicité</label>
                      <select
                        value={guideLevel}
                        onChange={e => setGuideLevel(e.target.value as any)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl font-semibold"
                      >
                        <option value="Débutant">Débutant (Notions de base)</option>
                        <option value="Intermédiaire">Intermédiaire (Opérateur confirmé)</option>
                        <option value="Professionnel">Professionnel (Ingénieur R&D & Responsable usine)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Temps de lecture estimé (minutes)</label>
                      <input
                        type="number"
                        value={guideReadTime}
                        onChange={e => setGuideReadTime(parseInt(e.target.value) || 15)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Introduction & Contexte opératoire</label>
                    <textarea
                      rows={3}
                      value={guideIntro}
                      onChange={e => setGuideIntro(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>
              )}

              {/* PROCEDURE SPECIFIC EDITOR */}
              {contentType === 'procedure' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Type de procédure industrielle</label>
                      <select
                        value={procType}
                        onChange={e => setProcType(e.target.value as any)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl font-semibold"
                      >
                        <option value="Production">Procédure de Production</option>
                        <option value="Contrôle Qualité">Procédure Contrôle Qualité (CQ)</option>
                        <option value="Nettoyage & Désinfection (NEP/CIP)">Nettoyage & Désinfection (NEP/CIP)</option>
                        <option value="Conditionnement">Procédure de Conditionnement</option>
                        <option value="Stockage & Manutention">Stockage & Gestion des flux</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Périmètre & Équipements visés</label>
                      <input
                        type="text"
                        value={procScope}
                        onChange={e => setProcScope(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: MEDIA & ATTACHED DOCUMENTS */}
          {editorTab === 'media' && (
            <div className="space-y-5">
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <Upload className="w-8 h-8 text-[#0066cc] mx-auto mb-2" />
                <h4 className="text-sm font-bold text-slate-800">
                  Joindre des fiches techniques, certificats ou documents PDF
                </h4>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  Formats supportés : PDF, XLSX, DOCX (taille max 25 MB par fichier). Les documents sont indexés et accessibles selon le niveau d'abonnement.
                </p>
                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setAttachedFiles(prev => [
                        ...prev,
                        {
                          id: `doc-${Date.now()}`,
                          name: `Document_Technique_Formule_v${initialItem?.version || '1.0'}.pdf`,
                          fileType: 'PDF',
                          sizeFormatted: '1.4 MB',
                          category: 'Fiche Technique',
                          uploadedAt: new Date().toISOString().split('T')[0]
                        }
                      ]);
                    }}
                    className="px-4 py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Ajouter un document technique</span>
                  </button>
                </div>
              </div>

              {/* List of current attached files */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Documents associés ({attachedFiles.length})
                </h4>
                {attachedFiles.map((file) => (
                  <div key={file.id} className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xs">
                        PDF
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{file.name}</p>
                        <p className="text-[10px] text-slate-400">{file.category} &bull; {file.sizeFormatted} &bull; Ajouté le {file.uploadedAt}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAttachedFiles(prev => prev.filter(f => f.id !== file.id))}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SEO & METADATA */}
          {editorTab === 'seo' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Mots-clés industriels / Tags (séparés par des virgules)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={e => setTagsInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0066cc]"
                  placeholder="Mayonnaise, Émulsion, HACCP, Procédé sous vide"
                />
              </div>

              {/* Google Search Result Preview */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Aperçu moteur de recherche</span>
                <p className="text-xs text-blue-800 font-semibold hover:underline cursor-pointer">
                  https://formulapro.ma/ressources/{title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                </p>
                <h4 className="text-sm font-bold text-[#1a0dab] leading-snug">
                  {title || 'Titre de la ressource FORMULAPRO®'}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {shortDescription || 'Spécifications techniques industrielles, formulation alimentaire certifiée et paramètres de fabrication.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: QUALITY CHECKLIST */}
          {editorTab === 'checklist' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-blue-900">Score de validation avant publication</h4>
                  <p className="text-xs text-blue-700">Le système vérifie la conformité technique et la complétude des données.</p>
                </div>
                <div className="text-2xl font-black text-[#0066cc]">
                  {currentEvaluation.score} / 100
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Critères de contrôle</h4>
                {[
                  { label: 'Métadonnées générales et secteur complétés', ok: currentEvaluation.checklist.dataComplete },
                  { label: 'Vérification arithmétique de la recette (Somme = 100.0%)', ok: currentEvaluation.checklist.calculationsVerified },
                  { label: 'Spécification des points critiques de sécurité (CCP / HACCP)', ok: currentEvaluation.checklist.safetyHaccpChecked },
                  { label: 'Références normatives renseignées (Codex / NM / ONSSA)', ok: currentEvaluation.checklist.regulationsReferenced },
                  { label: 'Documents techniques et fiches associées joints', ok: currentEvaluation.checklist.documentsAttached }
                ].map((crit, idx) => (
                  <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-700">{crit.label}</span>
                    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      crit.ok ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {crit.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                      <span>{crit.ok ? 'Conforme' : 'À compléter'}</span>
                    </span>
                  </div>
                ))}
              </div>

              {(currentEvaluation.issues || []).length > 0 && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-1 text-xs text-amber-800">
                  <div className="font-bold flex items-center gap-1.5 text-amber-900">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Points à corriger avant soumission :</span>
                  </div>
                  {(currentEvaluation.issues || []).map((iss, i) => (
                    <p key={i} className="pl-5">&bull; {iss}</p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: DIRECT PREVIEW */}
          {editorTab === 'preview' && (
            <div className="space-y-4">
              
              {/* Preview Controls Bar */}
              <div className="flex items-center justify-between p-3 bg-slate-100 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">Périphérique :</span>
                  <div className="flex bg-white rounded-lg border border-slate-200 p-0.5">
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('desktop')}
                      className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 ${
                        previewDevice === 'desktop' ? 'bg-[#0066cc] text-white' : 'text-slate-600'
                      }`}
                    >
                      <Monitor className="w-3 h-3" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('mobile')}
                      className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 ${
                        previewDevice === 'mobile' ? 'bg-[#0066cc] text-white' : 'text-slate-600'
                      }`}
                    >
                      <Smartphone className="w-3 h-3" />
                      <span>Mobile</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">Vue Utilisateur :</span>
                  <div className="flex bg-white rounded-lg border border-slate-200 p-0.5">
                    <button
                      type="button"
                      onClick={() => setPreviewPlan('free')}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${
                        previewPlan === 'free' ? 'bg-slate-800 text-white' : 'text-slate-600'
                      }`}
                    >
                      Membre Gratuit
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewPlan('pro')}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${
                        previewPlan === 'pro' ? 'bg-[#0066cc] text-white' : 'text-slate-600'
                      }`}
                    >
                      Abonné Professionnel
                    </button>
                  </div>
                </div>
              </div>

              {/* Render Simulation Frame */}
              <div className={`mx-auto transition-all ${previewDevice === 'mobile' ? 'max-w-sm' : 'max-w-full'}`}>
                <div className="border border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-4">
                  
                  {/* Card Header in preview */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {code}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                      {accessLevel.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{title || 'Titre de la formule'}</h3>
                  <p className="text-xs text-slate-500">{shortDescription || 'Description de la formulation industrielle.'}</p>

                  {/* If user is free and access requires pro */}
                  {previewPlan === 'free' && accessLevel !== 'public' && accessLevel !== 'free' ? (
                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-2">
                      <Lock className="w-6 h-6 text-amber-500 mx-auto" />
                      <h4 className="text-xs font-bold text-slate-800">Contenu technique protégé</h4>
                      <p className="text-[11px] text-slate-500">
                        La recette détaillée, le dosage exact et le procédé étape par étape sont réservés aux membres abonnés au forfait {accessLevel.toUpperCase()}.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Recette & Pourcentages</h4>
                      <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                        {ingredients.slice(0, 4).map((ing, i) => (
                          <div key={i} className="p-2 flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-700">{ing.name}</span>
                            <span className="font-mono font-bold text-blue-700">{ing.percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>Sauvegarde automatique du brouillon activée</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
            >
              Annuler
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-200 hover:bg-slate-300 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Enregistrer brouillon</span>
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="px-5 py-2 text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-blue-500/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Soumettre pour validation</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
