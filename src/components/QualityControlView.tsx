import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  FileCheck, 
  BookOpen,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Printer,
  FileText,
  BadgeCheck,
  RefreshCw,
  QrCode
} from 'lucide-react';

interface QualityNorm {
  id: string;
  code: string;
  title: string;
  category: string;
  targetCriteria: string;
  tolerance: string;
  referenceStandard: string;
  testingMethod: string;
  onssaRef?: string;
}

const QUALITY_NORMS: QualityNorm[] = [
  {
    id: '1',
    code: 'QC-NM-08.0.001',
    title: 'Boissons aux fruits et nectars pasteurisés',
    category: 'Boissons & Jus',
    targetCriteria: 'Brix ≥ 11.2°Bx, pH 3.20 - 3.80, Stabilité microbiologique',
    tolerance: 'Levures & Moisissures < 10 UFC/g, E. Coli = 0 UFC/g',
    referenceStandard: 'NM 08.5.012 / Codex Stan 247-2005',
    testingMethod: 'Réfractométrie normalisée à 20°C & pH-métrie compensée',
    onssaRef: 'Guide sectoriel ONSSA Boissons v3'
  },
  {
    id: '2',
    code: 'QC-NM-08.0.015',
    title: 'Mayonnaises et sauces émulsionnées froides',
    category: 'Sauces & Condiments',
    targetCriteria: 'Matière grasse ≥ 70%, pH ≤ 4.10, Stabilité émulsion à 40°C',
    tolerance: 'Salmonella = Absence dans 25g, Listeria monocytogenes = Absence',
    referenceStandard: 'NM 08.3.004 / Codex Stan 168-1989',
    testingMethod: 'Extraction éthérée Soxhlet & Test centrifuge 3000 tr/min',
    onssaRef: 'Arrêté ministériel conjoint n° 440-14'
  },
  {
    id: '3',
    code: 'QC-NM-08.0.040',
    title: 'Confitures, gelées et marmelades de fruits',
    category: 'Fruits & Légumes',
    targetCriteria: 'Extrait Sec Réfractométrique (Brix) ≥ 55°Bx, pH 2.90 - 3.30',
    tolerance: 'SO2 résiduel < 50 mg/kg si sulfité, Moisissures nulles',
    referenceStandard: 'NM 08.5.020 / Codex Stan 296-2009',
    testingMethod: 'Réfractomètre d\'Abbe avec correction thermique',
    onssaRef: 'Décret n° 2-10-373 étiquetage & dénominations'
  },
  {
    id: '4',
    code: 'QC-NM-08.0.088',
    title: 'Fromages fondus et préparations laitières pasteurisées',
    category: 'Produits Laitiers',
    targetCriteria: 'Matière sèche totale ≥ 45%, MG/Sec ≥ 40%',
    tolerance: 'Coliformes à 30°C < 100 UFC/g, Staphylocoques à coagulase + < 10 UFC/g',
    referenceStandard: 'NM 08.4.015 / Codex Stan 283-1978',
    testingMethod: 'Dessiccation à l\'étuve 102°C & Méthode Van Gulik',
    onssaRef: 'Circulaire ONSSA Produits Laitiers n° 12/2021'
  },
  {
    id: '5',
    code: 'QC-NM-08.0.102',
    title: 'Produits de panification et viennoiseries industrielles',
    category: 'Boulangerie & Céréales',
    targetCriteria: 'Aw (Activité de l\'eau) ≤ 0.78, Teneur en humidité ≤ 28%',
    tolerance: 'Acide sorbique / sorbate de potassium ≤ 2 000 mg/kg',
    referenceStandard: 'NM 08.1.002 / Norme Européenne EN 12822',
    testingMethod: 'Appareil de mesure Aw par capteur à miroir refroidi',
    onssaRef: 'NM 08.1.200 Céréales & Dérivés'
  },
  {
    id: '6',
    code: 'QC-NM-08.2.001',
    title: 'Conserves de sardines et thon à l\'huile végétale',
    category: 'Produits de la Mer',
    targetCriteria: 'Poids net égoutté ≥ 70%, Indice de peroxyde huile ≤ 10 meq O2/kg',
    tolerance: 'Histamine < 100 mg/kg (ppm), Absence de toxines botuliques',
    referenceStandard: 'NM 08.2.001 / Codex Stan 94-1981',
    testingMethod: 'Chromatographie HPLC pour l\'histamine & Stérilité d\'étuvage 37°C / 55°C',
    onssaRef: 'Exigence agrément sanitaire export ONSSA filière poisson'
  },
  {
    id: '7',
    code: 'QC-NM-08.5.000',
    title: 'Huile d\'olive vierge extra marocaine',
    category: 'Corps Gras & Huiles',
    targetCriteria: 'Acidité libre (en acide oléique) ≤ 0.8%, Indice de peroxyde ≤ 20 meq O2/kg',
    tolerance: 'Absence d\'huiles de graines ou d\'huiles raffinées (test stérolique)',
    referenceStandard: 'NM 08.5.000 / Norme COI (Conseil Oléicole International)',
    testingMethod: 'Titrimétrie acido-basique normalisée & Spectrophotométrie UV',
    onssaRef: 'Guide AOP/IGP Huiles Terroir Maroc'
  },
  {
    id: '8',
    code: 'QC-NM-08.0.800',
    title: 'Management des denrées alimentaires Halal',
    category: 'Certification Transversale',
    targetCriteria: 'Traçabilité intégrale sans contamination croisée porcine ou dérivés éthyliques',
    tolerance: 'Teneur en alcool résiduel d\'origine fermentaire fortuite < 0.1% (p/p)',
    referenceStandard: 'NM 08.0.800 / SMIIC 1 (Standard OIC)',
    testingMethod: 'Audit documentaire chaîne d\'approvisionnement & PCR porcine',
    onssaRef: 'Label National Halal IMANOR'
  }
];

const CATEGORIES = [
  'all',
  'Boissons & Jus',
  'Sauces & Condiments',
  'Fruits & Légumes',
  'Produits Laitiers',
  'Boulangerie & Céréales',
  'Produits de la Mer',
  'Corps Gras & Huiles',
  'Certification Transversale'
];

export const QualityControlView: React.FC = () => {
  const [activeViewTab, setActiveViewTab] = useState<'norms' | 'batch_checker'>('norms');
  const [norms] = useState<QualityNorm[]>(QUALITY_NORMS);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Batch Compliance Simulator State
  const [batchPreset, setBatchPreset] = useState<'mayo' | 'nectar' | 'jam' | 'cheese'>('mayo');
  const [batchCode, setBatchCode] = useState('LOT-2026-FP-084');
  const [sampleDate, setSampleDate] = useState(new Date().toISOString().split('T')[0]);
  const [operatorName, setOperatorName] = useState('Ing. Tazi / Contrôle Ligne 2');
  const [measuredPh, setMeasuredPh] = useState<number>(3.85);
  const [measuredBrix, setMeasuredBrix] = useState<number>(14.2);
  const [measuredAw, setMeasuredAw] = useState<number>(0.92);
  const [measuredViscosity, setMeasuredViscosity] = useState<number>(41500);
  const [microbioPassed, setMicrobioPassed] = useState<boolean>(true);
  const [visualInspectionPassed, setVisualInspectionPassed] = useState<boolean>(true);

  // Preset loading
  const handleLoadPreset = (preset: 'mayo' | 'nectar' | 'jam' | 'cheese') => {
    setBatchPreset(preset);
    if (preset === 'mayo') {
      setMeasuredPh(3.85);
      setMeasuredBrix(14.2);
      setMeasuredAw(0.92);
      setMeasuredViscosity(41500);
    } else if (preset === 'nectar') {
      setMeasuredPh(3.45);
      setMeasuredBrix(11.5);
      setMeasuredAw(0.98);
      setMeasuredViscosity(150);
    } else if (preset === 'jam') {
      setMeasuredPh(3.15);
      setMeasuredBrix(59.5);
      setMeasuredAw(0.81);
      setMeasuredViscosity(35000);
    } else if (preset === 'cheese') {
      setMeasuredPh(5.65);
      setMeasuredBrix(28.0);
      setMeasuredAw(0.94);
      setMeasuredViscosity(52000);
    }
  };

  // Evaluation logic against Moroccan standard specifications
  let isPhOk = true;
  let isBrixOk = true;
  let isAwOk = true;
  let isViscosityOk = true;
  let reasonFailure = '';

  if (batchPreset === 'mayo') {
    // Mayo target: pH <= 4.10 (strict CCP for Salmonella control), viscosity between 35000 and 50000 cP
    isPhOk = measuredPh <= 4.10;
    isViscosityOk = measuredViscosity >= 35000 && measuredViscosity <= 50000;
    if (!isPhOk) reasonFailure = 'pH > 4.10 : Déviation critique CCP-2 microbiologique (Risque de survie pathogène)';
    else if (!isViscosityOk) reasonFailure = 'Viscosité hors tolérance rhéologique (Risque de rupture d\'émulsion)';
  } else if (batchPreset === 'nectar') {
    // Nectar: Brix >= 11.2, pH between 3.20 and 3.80
    isBrixOk = measuredBrix >= 11.2;
    isPhOk = measuredPh >= 3.20 && measuredPh <= 3.80;
    if (!isBrixOk) reasonFailure = 'Brix < 11.2°Bx : Non-conformité avec la norme NM 08.5.012 (dénomination nectar)';
    else if (!isPhOk) reasonFailure = 'pH hors de l\'intervalle de sécurité thermique (3.20 - 3.80)';
  } else if (batchPreset === 'jam') {
    // Jam: Brix >= 55.0, pH between 2.90 and 3.35
    isBrixOk = measuredBrix >= 55.0;
    isPhOk = measuredPh >= 2.90 && measuredPh <= 3.35;
    if (!isBrixOk) reasonFailure = 'Brix < 55.0°Bx : Non-respect du décret confiture extra (défaut de cuisson / gélification)';
    else if (!isPhOk) reasonFailure = 'pH non optimal pour la prise de pectine HM (requis 2.90 - 3.35)';
  } else if (batchPreset === 'cheese') {
    // Processed cheese: pH between 5.40 and 5.85
    isPhOk = measuredPh >= 5.40 && measuredPh <= 5.85;
    if (!isPhOk) reasonFailure = 'pH hors intervalle 5.40 - 5.85 : Risque de synérèse ou défaut de texture';
  }

  const overallCompliant = isPhOk && isBrixOk && isAwOk && isViscosityOk && microbioPassed && visualInspectionPassed;

  const filteredNorms = norms.filter(n => {
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) || 
                        n.code.toLowerCase().includes(search.toLowerCase()) ||
                        n.referenceStandard.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'all' || n.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Contrôle Qualité & Référentiel Réglementaire
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Spécifications normatives marocaines (NM), seuils microbiologiques, arrêtés ministériels et simulateur de libération de lot.
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start md:self-auto">
          <button
            onClick={() => setActiveViewTab('norms')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeViewTab === 'norms'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Référentiel Normatif</span>
          </button>
          <button
            onClick={() => setActiveViewTab('batch_checker')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeViewTab === 'batch_checker'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Simulateur de Libération</span>
          </button>
        </div>
      </div>

      {/* VIEW TAB 1: NORMATIVE CATALOGUE */}
      {activeViewTab === 'norms' && (
        <div className="space-y-4">
          
          {/* Filter Bar */}
          <div className="bg-white rounded-xl p-4 border border-slate-200 flex flex-col sm:flex-row gap-3 items-center justify-between shadow-xs">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher une norme, Codex, décret..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="flex gap-1">
                {CATEGORIES.slice(0, 5).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg whitespace-nowrap transition-colors ${
                      selectedCategory === cat
                        ? 'bg-[#005596] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat === 'all' ? 'Toutes les filières' : cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Norms Table Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-600" />
                <span>Fiches de conformité qualité & exigences officielles marocaines</span>
              </h2>
              <span className="text-xs text-slate-400 font-semibold">{filteredNorms.length} normes référencées</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="py-2.5 px-3">Référence Normative</th>
                    <th className="py-2.5 px-3">Produit & Catégorie</th>
                    <th className="py-2.5 px-3">Critères Physico-chimiques Cibles</th>
                    <th className="py-2.5 px-3">Tolérances Microbiologiques / Additifs</th>
                    <th className="py-2.5 px-3">Méthode de test atelier</th>
                    <th className="py-2.5 px-3 text-right">Cadre ONSSA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredNorms.map((norm) => (
                    <tr key={norm.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-3">
                        <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 block w-fit">
                          {norm.code}
                        </span>
                        <span className="text-[10px] text-slate-400 mt-1 block font-mono">{norm.referenceStandard}</span>
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-bold text-slate-900">{norm.title}</p>
                        <span className="text-[10px] text-slate-400">{norm.category}</span>
                      </td>
                      <td className="py-3 px-3 font-medium text-slate-800">
                        {norm.targetCriteria}
                      </td>
                      <td className="py-3 px-3 text-slate-600">
                        {norm.tolerance}
                      </td>
                      <td className="py-3 px-3 text-[11px] text-slate-500">
                        {norm.testingMethod}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                          {norm.onssaRef || 'ONSSA Agréé'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* VIEW TAB 2: BATCH COMPLIANCE & RELEASE SIMULATOR */}
      {activeViewTab === 'batch_checker' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Controls column */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 text-emerald-600" />
                <span>Paramètres de contrôle atelier</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Saisissez les données mesurées en laboratoire d'usine pour évaluer la conformité avant expédition.
              </p>
            </div>

            {/* Presets */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">Produit étalon à contrôler :</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleLoadPreset('mayo')}
                  className={`p-2 rounded-xl text-left border text-xs transition-colors ${
                    batchPreset === 'mayo'
                      ? 'border-[#005596] bg-blue-50 text-[#005596] font-bold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Mayonnaise 70% MG
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadPreset('nectar')}
                  className={`p-2 rounded-xl text-left border text-xs transition-colors ${
                    batchPreset === 'nectar'
                      ? 'border-[#005596] bg-blue-50 text-[#005596] font-bold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Nectar de Fruits
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadPreset('jam')}
                  className={`p-2 rounded-xl text-left border text-xs transition-colors ${
                    batchPreset === 'jam'
                      ? 'border-[#005596] bg-blue-50 text-[#005596] font-bold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Confiture Extra Fraise
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadPreset('cheese')}
                  className={`p-2 rounded-xl text-left border text-xs transition-colors ${
                    batchPreset === 'cheese'
                      ? 'border-[#005596] bg-blue-50 text-[#005596] font-bold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Fromage Fondu Portion
                </button>
              </div>
            </div>

            {/* Batch Identifiers */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Code de Lot Usine</label>
                <input
                  type="text"
                  value={batchCode}
                  onChange={(e) => setBatchCode(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-[#0095d9]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Date d'échantillonnage</label>
                <input
                  type="date"
                  value={sampleDate}
                  onChange={(e) => setSampleDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0095d9]"
                />
              </div>
            </div>

            {/* Measurements inputs */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-bold text-slate-800">Potentiel Hydrogène (pH)</label>
                  <span className="text-[10px] text-slate-400 block">Seuil critique acidité</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.05"
                    value={measuredPh}
                    onChange={(e) => setMeasuredPh(parseFloat(e.target.value) || 0)}
                    className="w-20 px-2 py-1 text-xs text-right bg-slate-50 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-[#0095d9]"
                  />
                  <span className="text-xs font-mono text-slate-400 w-8">pH</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-bold text-slate-800">Extrait sec soluble (°Brix)</label>
                  <span className="text-[10px] text-slate-400 block">Réfractomètre à 20°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    value={measuredBrix}
                    onChange={(e) => setMeasuredBrix(parseFloat(e.target.value) || 0)}
                    className="w-20 px-2 py-1 text-xs text-right bg-slate-50 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-[#0095d9]"
                  />
                  <span className="text-xs font-mono text-slate-400 w-8">°Bx</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-bold text-slate-800">Viscosité apparente</label>
                  <span className="text-[10px] text-slate-400 block">Brookfield Helipath</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="100"
                    value={measuredViscosity}
                    onChange={(e) => setMeasuredViscosity(parseInt(e.target.value, 10) || 0)}
                    className="w-20 px-2 py-1 text-xs text-right bg-slate-50 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-[#0095d9]"
                  />
                  <span className="text-xs font-mono text-slate-400 w-8">cP</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-bold text-slate-800">Activité de l'eau (Aw)</label>
                  <span className="text-[10px] text-slate-400 block">Capteur miroir refroidi</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={measuredAw}
                    onChange={(e) => setMeasuredAw(parseFloat(e.target.value) || 0)}
                    className="w-20 px-2 py-1 text-xs text-right bg-slate-50 border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-[#0095d9]"
                  />
                  <span className="text-xs font-mono text-slate-400 w-8">Aw</span>
                </div>
              </div>
            </div>

            {/* Checklist toggles */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                <span className="text-xs font-semibold text-slate-700">Contrôle microbiologique rapide (ATP / coliformes)</span>
                <input
                  type="checkbox"
                  checked={microbioPassed}
                  onChange={(e) => setMicrobioPassed(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                <span className="text-xs font-semibold text-slate-700">Inspection organoleptique & scellage opercule</span>
                <input
                  type="checkbox"
                  checked={visualInspectionPassed}
                  onChange={(e) => setVisualInspectionPassed(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
              </label>
            </div>

          </div>

          {/* Certificate Preview column */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Certificate Header */}
              <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400 font-mono">BULLETIN D'ANALYSE USINE</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono">NM ISO 17025</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">Certificat de Libération de Lot</h3>
                  <p className="text-xs text-slate-500">Réf. Lot : <span className="font-mono font-bold text-slate-800">{batchCode}</span> &bull; Émis le {sampleDate}</p>
                </div>

                <div className="text-right">
                  {overallCompliant ? (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-black">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>LOT CONFORME &bull; LIBÉRÉ</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-100 text-rose-800 border border-rose-300 rounded-xl text-xs font-black">
                      <XCircle className="w-4 h-4 text-rose-600" />
                      <span>LOT BLOQUÉ &bull; DÉVIATION</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Alert Banner */}
              {!overallCompliant && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Alerte de Non-Conformité Sanitaire / Normative</p>
                    <p className="text-[11px] text-rose-700 mt-0.5">{reasonFailure || 'Une ou plusieurs vérifications de sécurité ont échoué.'}</p>
                    <p className="text-[10px] text-rose-500 mt-1">Consigne : Mettre le lot en quarantaine physique et aviser le Responsable Qualité.</p>
                  </div>
                </div>
              )}

              {/* Measurements Breakdown Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-2 px-3">Paramètre</th>
                      <th className="py-2 px-3">Valeur Mesurée</th>
                      <th className="py-2 px-3">Spécification NM</th>
                      <th className="py-2 px-3 text-right">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2 px-3 font-medium">Potentiel Hydrogène (pH)</td>
                      <td className="py-2 px-3 font-mono">{measuredPh.toFixed(2)}</td>
                      <td className="py-2 px-3 text-slate-500 text-[11px]">
                        {batchPreset === 'mayo' ? '≤ 4.10' : batchPreset === 'nectar' ? '3.20 - 3.80' : batchPreset === 'jam' ? '2.90 - 3.35' : '5.40 - 5.85'}
                      </td>
                      <td className="py-2 px-3 text-right">
                        {isPhOk ? (
                          <span className="text-emerald-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Conforme
                          </span>
                        ) : (
                          <span className="text-rose-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Déviation
                          </span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium">Extrait sec Brix (°Bx)</td>
                      <td className="py-2 px-3 font-mono">{measuredBrix.toFixed(1)} °Bx</td>
                      <td className="py-2 px-3 text-slate-500 text-[11px]">
                        {batchPreset === 'nectar' ? '≥ 11.2 °Bx' : batchPreset === 'jam' ? '≥ 55.0 °Bx' : 'Standard formule'}
                      </td>
                      <td className="py-2 px-3 text-right">
                        {isBrixOk ? (
                          <span className="text-emerald-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Conforme
                          </span>
                        ) : (
                          <span className="text-rose-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Déviation
                          </span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium">Viscosité Rhéologique</td>
                      <td className="py-2 px-3 font-mono">{measuredViscosity.toLocaleString()} cP</td>
                      <td className="py-2 px-3 text-slate-500 text-[11px]">
                        {batchPreset === 'mayo' ? '35 000 - 50 000 cP' : 'Tolérance produit'}
                      </td>
                      <td className="py-2 px-3 text-right">
                        {isViscosityOk ? (
                          <span className="text-emerald-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Conforme
                          </span>
                        ) : (
                          <span className="text-rose-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Déviation
                          </span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium">Analyse Microbiologique</td>
                      <td className="py-2 px-3 font-mono">{microbioPassed ? 'Stérile / Conforme' : 'Présence suspecte'}</td>
                      <td className="py-2 px-3 text-slate-500 text-[11px]">NM 08 Microbiologie des aliments</td>
                      <td className="py-2 px-3 text-right">
                        {microbioPassed ? (
                          <span className="text-emerald-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Conforme
                          </span>
                        ) : (
                          <span className="text-rose-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Rejet
                          </span>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Digital signature and verification */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
                <div className="flex items-center gap-2">
                  <QrCode className="w-8 h-8 text-slate-700" />
                  <div>
                    <p className="font-bold text-slate-800">Signature Numérique d'Atelier</p>
                    <p className="font-mono text-[9px] text-slate-400">HASH: SHA256-LOT-{batchCode}-REL</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">{operatorName}</p>
                  <p className="text-[10px] text-slate-400">Audit de conformité interne FORMULAPRO</p>
                </div>
              </div>

            </div>

            {/* Print / Action Button */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                Document certifié archivable dans le système HACCP.
              </span>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimer le Bulletin de Libération</span>
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
