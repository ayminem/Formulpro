import React, { useState, useEffect } from 'react';
import { 
  Archive, 
  Search, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  FileCheck, 
  TrendingDown, 
  Coins, 
  Layers, 
  ShieldAlert, 
  ArrowUpDown,
  FileSpreadsheet,
  Printer,
  Download,
  History,
  ArrowDownLeft,
  ArrowUpRight
} from 'lucide-react';
import { StockItem, StockMovement } from '../types';
import { safeLocalStorage, STORAGE_KEYS } from '../utils/storage';

const INITIAL_STOCKS: StockItem[] = [
  {
    id: 'stk-1',
    code: 'MP-XAN-001',
    name: 'Gomme de xanthane 80 mesh (E415)',
    category: 'Hydrocolloïde',
    batchNumber: 'LOT-2026-X89',
    supplier: 'SoluTextur International',
    quantityKg: 350,
    minThresholdKg: 100,
    dluo: '15/11/2027',
    storageCondition: 'Ambiant sec (< 25°C)',
    allergenPresence: [],
    unitCostDH: 48.50,
    status: 'optimal',
    coaAvailable: true
  },
  {
    id: 'stk-2',
    code: 'MP-PEC-004',
    name: 'Pectine de pomme haut-méthoxyle (HM) 150° SAG',
    category: 'Hydrocolloïde',
    batchNumber: 'LOT-2026-P14',
    supplier: 'AgroGel Maroc',
    quantityKg: 45,
    minThresholdKg: 80,
    dluo: '28/04/2026',
    storageCondition: 'Local sec ventilé',
    allergenPresence: [],
    unitCostDH: 92.00,
    status: 'warning',
    coaAvailable: true
  },
  {
    id: 'stk-3',
    code: 'MP-OIL-012',
    name: 'Huile de tournesol raffinée alimentaire',
    category: 'Matière grasse',
    batchNumber: 'LOT-2026-T552',
    supplier: 'Lesieur Cristal',
    quantityKg: 4200,
    minThresholdKg: 1000,
    dluo: '10/01/2027',
    storageCondition: 'Cuve inox sous azote',
    allergenPresence: [],
    unitCostDH: 14.80,
    status: 'optimal',
    coaAvailable: true
  },
  {
    id: 'stk-4',
    code: 'MP-EGG-008',
    name: 'Jaune d\'œuf pasteurisé liquide standard (10% sel)',
    category: 'Émulsifiant',
    batchNumber: 'LOT-2026-J09',
    supplier: 'Ovovita Maroc',
    quantityKg: 180,
    minThresholdKg: 200,
    dluo: '22/03/2026',
    storageCondition: 'Chambre froide (+2°C / +4°C)',
    allergenPresence: ['Œufs & dérivés'],
    unitCostDH: 26.00,
    status: 'critical',
    coaAvailable: true
  },
  {
    id: 'stk-5',
    code: 'MP-CIT-021',
    name: 'Acide citrique anhydre alimentaire (E330)',
    category: 'Conservateur & Acidifiant',
    batchNumber: 'LOT-2025-C77',
    supplier: 'Jungbunzlauer',
    quantityKg: 850,
    minThresholdKg: 250,
    dluo: '05/09/2028',
    storageCondition: 'Ambiant sec à l\'abri de l\'humidité',
    allergenPresence: [],
    unitCostDH: 18.20,
    status: 'optimal',
    coaAvailable: true
  },
  {
    id: 'stk-6',
    code: 'MP-SOR-003',
    name: 'Sorbate de potassium granulé (E202)',
    category: 'Conservateur & Acidifiant',
    batchNumber: 'LOT-2026-S33',
    supplier: 'FoodChem Global',
    quantityKg: 65,
    minThresholdKg: 50,
    dluo: '18/12/2027',
    storageCondition: 'Ambiant sec',
    allergenPresence: [],
    unitCostDH: 42.00,
    status: 'optimal',
    coaAvailable: true
  }
];

const INITIAL_MOVEMENTS: StockMovement[] = [
  {
    id: 'mov-1',
    stockItemId: 'stk-1',
    stockItemName: 'Gomme de xanthane 80 mesh (E415)',
    type: 'ENTRÉE_RÉCEPTION',
    quantityKg: 350,
    date: '10/09/2026 14:30',
    batchNumber: 'LOT-2026-X89',
    operator: 'Amine T. (Magasin)',
    reason: 'Réception bon de livraison BL-88421'
  },
  {
    id: 'mov-2',
    stockItemId: 'stk-3',
    stockItemName: 'Huile de tournesol raffinée',
    type: 'SORTIE_FABRICATION',
    quantityKg: -620,
    date: '12/09/2026 09:15',
    batchNumber: 'LOT-2026-T552',
    productionBatchCode: 'LOT-2026-B94',
    operator: 'Youssef K. (Atelier)',
    reason: 'Fabrication sauce mayonnaise 1000 kg'
  }
];

export const InventoryManagementView: React.FC = () => {
  const [stocks, setStocks] = useState<StockItem[]>(() => {
    return safeLocalStorage.get<StockItem[]>(STORAGE_KEYS.STOCKS, INITIAL_STOCKS);
  });

  const [movements, setMovements] = useState<StockMovement[]>(() => {
    return safeLocalStorage.get<StockMovement[]>(STORAGE_KEYS.MOVEMENTS, INITIAL_MOVEMENTS);
  });

  const [activeTab, setActiveTab] = useState<'inventory' | 'movements'>('inventory');

  useEffect(() => {
    safeLocalStorage.set(STORAGE_KEYS.STOCKS, stocks);
  }, [stocks]);

  useEffect(() => {
    safeLocalStorage.set(STORAGE_KEYS.MOVEMENTS, movements);
  }, [movements]);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New stock item form state
  const [newCode, setNewCode] = useState(`MP-RAW-${Math.floor(100 + Math.random() * 900)}`);
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<StockItem['category']>('Hydrocolloïde');
  const [newQty, setNewQty] = useState(100);
  const [newMinThreshold, setNewMinThreshold] = useState(50);
  const [newSupplier, setNewSupplier] = useState('');
  const [newUnitCost, setNewUnitCost] = useState(25);
  const [newDluo, setNewDluo] = useState('2027-12-31');

  const totalStockValueDH = stocks.reduce((acc, s) => acc + (s.quantityKg * s.unitCostDH), 0);
  const totalStockQuantityKg = stocks.reduce((acc, s) => acc + s.quantityKg, 0);
  const warningCount = stocks.filter(s => s.status === 'warning' || s.status === 'critical').length;

  const exportInventoryCSV = () => {
    const headers = ['Code', 'Désignation', 'Catégorie', 'N° Lot', 'Fournisseur', 'Quantité (kg)', 'Seuil Min (kg)', 'DLUO', 'Prix Unitaire (DH/kg)', 'Valeur Totale (DH)', 'Statut'];
    const rows = stocks.map(s => [
      s.code,
      `"${s.name.replace(/"/g, '""')}"`,
      s.category,
      s.batchNumber,
      `"${s.supplier.replace(/"/g, '""')}"`,
      s.quantityKg,
      s.minThresholdKg,
      s.dluo,
      s.unitCostDH,
      (s.quantityKg * s.unitCostDH).toFixed(2),
      s.status
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(';'), ...rows.map(e => e.join(';'))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `inventaire_formulapro_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCreateStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const batchCode = `LOT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newItem: StockItem = {
      id: `stk-${Date.now()}`,
      code: newCode,
      name: newName,
      category: newCat,
      batchNumber: batchCode,
      supplier: newSupplier || 'Fournisseur Agréé',
      quantityKg: Number(newQty),
      minThresholdKg: Number(newMinThreshold),
      dluo: newDluo,
      storageCondition: 'Ambiant sec',
      allergenPresence: [],
      unitCostDH: Number(newUnitCost),
      status: newQty <= newMinThreshold ? 'warning' : 'optimal',
      coaAvailable: true
    };

    const newMovement: StockMovement = {
      id: `mov-${Date.now()}`,
      stockItemId: newItem.id,
      stockItemName: newItem.name,
      type: 'ENTRÉE_RÉCEPTION',
      quantityKg: Number(newQty),
      date: new Date().toLocaleString('fr-FR'),
      batchNumber: batchCode,
      operator: 'Gestionnaire de stock',
      reason: `Réception nouveau lot fournisseur ${newSupplier || 'Standard'}`
    };

    setStocks([newItem, ...stocks]);
    setMovements([newMovement, ...movements]);
    setShowAddModal(false);
    setNewName('');
    setNewSupplier('');
  };

  const handleUpdateQty = (id: string, delta: number) => {
    const target = stocks.find(s => s.id === id);
    if (!target) return;

    const nextQty = Math.max(0, target.quantityKg + delta);
    let nextStatus: StockItem['status'] = 'optimal';
    if (nextQty <= target.minThresholdKg * 0.5) nextStatus = 'critical';
    else if (nextQty <= target.minThresholdKg) nextStatus = 'warning';

    const newMovement: StockMovement = {
      id: `mov-${Date.now()}`,
      stockItemId: target.id,
      stockItemName: target.name,
      type: delta > 0 ? 'ENTRÉE_RÉCEPTION' : 'SORTIE_FABRICATION',
      quantityKg: delta,
      date: new Date().toLocaleString('fr-FR'),
      batchNumber: target.batchNumber,
      operator: 'Opérateur atelier',
      reason: delta > 0 ? 'Ajustement inventaire ou réapprovisionnement' : 'Consommation fabrication ou pesée lot'
    };

    setStocks(prev => prev.map(s => s.id === id ? { ...s, quantityKg: nextQty, status: nextStatus } : s));
    setMovements(prev => [newMovement, ...prev]);
  };

  const filtered = stocks.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
      s.code.toLowerCase().includes(search.toLowerCase()) || 
      s.batchNumber.toLowerCase().includes(search.toLowerCase()) ||
      s.supplier.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'all' || s.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md shadow-slate-900/20 shrink-0">
            <Archive className="w-6 h-6 text-sky-400" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Gestion des Stocks & Traçabilité Matières Premières
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Suivi des lots entrants, contrôle des DLUO résiduelles, gestion des seuils critiques et fiches allergènes.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportInventoryCSV}
            className="px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
            title="Exporter l'inventaire complet au format CSV"
          >
            <Download className="w-3.5 h-3.5 text-emerald-700" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Imprimer</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-xl bg-[#005596] hover:bg-[#004275] text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Réceptionner un lot</span>
          </button>
        </div>
      </div>

      {/* Mode Tabs: Inventory vs Movement Traceability */}
      <div className="flex border-b border-slate-200 bg-slate-100 p-1 rounded-xl w-fit gap-1">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-2 ${
            activeTab === 'inventory'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Archive className="w-3.5 h-3.5" />
          <span>Inventaire matières premières ({stocks.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('movements')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-2 ${
            activeTab === 'movements'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Journal de traçabilité & Mouvements ({movements.length})</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Valeur totale du stock</span>
          <p className="text-2xl font-black text-slate-900 mt-1">
            {totalStockValueDH.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} <span className="text-xs font-normal text-slate-500">DH</span>
          </p>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">Valorisation au prix d'achat</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Masse en stock</span>
          <p className="text-2xl font-black text-slate-900 mt-1">
            {(totalStockQuantityKg / 1000).toFixed(2)} <span className="text-xs font-normal text-slate-500">tonnes</span>
          </p>
          <span className="text-[11px] text-slate-400 mt-1 block">{stocks.length} références actives</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Alertes de réapprovisionnement</span>
          <p className="text-2xl font-black text-amber-600 mt-1">{warningCount}</p>
          <span className="text-[11px] text-amber-600 font-bold mt-1 block">Sous le seuil minimum</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Conformité Certificats CoA</span>
          <p className="text-2xl font-black text-emerald-700 mt-1">100 %</p>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">Analyses labo vérifiées</span>
        </div>
      </div>

      {/* Inventory Tab View */}
      {activeTab === 'inventory' && (
        <>
          {/* Filter and search */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par matière première, N° de lot, fournisseur..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
          />
        </div>

        <div className="w-full sm:w-64">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
          >
            <option value="all">Toutes les catégories</option>
            <option value="Hydrocolloïde">Hydrocolloïdes</option>
            <option value="Matière grasse">Matières grasses</option>
            <option value="Émulsifiant">Émulsifiants</option>
            <option value="Conservateur & Acidifiant">Conservateurs & Acidifiants</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Code & Matière Première</th>
                <th className="py-3 px-3">Catégorie</th>
                <th className="py-3 px-3">N° Lot & Fournisseur</th>
                <th className="py-3 px-3 text-right">Quantité en Stock</th>
                <th className="py-3 px-3 text-right">Prix Unitaire</th>
                <th className="py-3 px-3">DLUO résiduelle</th>
                <th className="py-3 px-3 text-center">Allergènes</th>
                <th className="py-3 px-3 text-center">Statut</th>
                <th className="py-3 px-3 text-right">Ajustement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4">
                    <span className="font-mono text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded mr-1.5">
                      {item.code}
                    </span>
                    <span className="font-bold text-slate-900">{item.name}</span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-500">
                    {item.category}
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-mono font-bold text-blue-800 text-xs block">{item.batchNumber}</span>
                    <span className="text-[10px] text-slate-400">{item.supplier}</span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="font-mono font-black text-sm text-slate-900">
                      {item.quantityKg.toLocaleString('fr-FR')} kg
                    </span>
                    <span className="text-[10px] text-slate-400 block">Min: {item.minThresholdKg} kg</span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-700">
                    {item.unitCostDH.toFixed(2)} DH
                  </td>
                  <td className="py-3 px-3 font-medium">
                    <span className={item.status === 'critical' ? 'text-rose-600 font-bold' : 'text-slate-600'}>
                      {item.dluo}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {item.allergenPresence.length > 0 ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                        {item.allergenPresence[0]}
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400">Sans allergène</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {item.status === 'optimal' && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        Optimal
                      </span>
                    )}
                    {item.status === 'warning' && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        <AlertTriangle className="w-3 h-3" />
                        Seuil Bas
                      </span>
                    )}
                    {item.status === 'critical' && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                        <ShieldAlert className="w-3 h-3" />
                        Critique
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleUpdateQty(item.id, -25)}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-700 font-bold"
                        title="Consommer 25 kg en fabrication"
                      >
                        -25
                      </button>
                      <button
                        onClick={() => handleUpdateQty(item.id, 50)}
                        className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-[#005596] rounded font-bold"
                        title="Ajouter 50 kg"
                      >
                        +50
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}

      {/* Movements Tab View */}
      {activeTab === 'movements' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs space-y-4 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <History className="w-4 h-4 text-[#005596]" />
                <span>Registre d'Entrées / Sorties & Traçabilité des Lots</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Journal d'audit horodaté pour la conformité HACCP, l'audit de certification et les contrôles ONSSA.
              </p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-medium self-start sm:self-auto">
              {movements.length} enregistrements
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Date & Heure</th>
                  <th className="py-2.5 px-3">Type d'opération</th>
                  <th className="py-2.5 px-3">Matière première</th>
                  <th className="py-2.5 px-3">N° de Lot</th>
                  <th className="py-2.5 px-3 text-right">Quantité</th>
                  <th className="py-2.5 px-3">Opérateur / Responsable</th>
                  <th className="py-2.5 px-3">Motif & Référence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {movements.map((mov) => (
                  <tr key={mov.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 font-mono text-slate-500 text-[11px] whitespace-nowrap">
                      {mov.date}
                    </td>
                    <td className="py-2.5 px-3">
                      {mov.quantityKg > 0 ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          <ArrowDownLeft className="w-3 h-3 text-emerald-600" />
                          RÉCEPTION / ENTRÉE
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                          <ArrowUpRight className="w-3 h-3 text-blue-600" />
                          SORTIE FABRICATION
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">
                      {mov.stockItemName}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-blue-700 font-semibold">
                      {mov.batchNumber}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-bold text-sm">
                      <span className={mov.quantityKg > 0 ? 'text-emerald-700' : 'text-slate-800'}>
                        {mov.quantityKg > 0 ? `+${mov.quantityKg}` : mov.quantityKg} kg
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      {mov.operator}
                    </td>
                    <td className="py-2.5 px-3 text-slate-500 text-[11px]">
                      {mov.reason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Réception d'un lot matière première</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateStock} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Code article :</label>
                <input
                  type="text"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Désignation matière première :</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex : Amidon modifié de maïs E1422..."
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Catégorie :</label>
                  <select
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                  >
                    <option value="Hydrocolloïde">Hydrocolloïde</option>
                    <option value="Matière grasse">Matière grasse</option>
                    <option value="Émulsifiant">Émulsifiant</option>
                    <option value="Conservateur & Acidifiant">Conservateur & Acidifiant</option>
                    <option value="Packaging">Packaging</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Fournisseur :</label>
                  <input
                    type="text"
                    value={newSupplier}
                    onChange={(e) => setNewSupplier(e.target.value)}
                    placeholder="Nom du fournisseur"
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Quantité (kg) :</label>
                  <input
                    type="number"
                    value={newQty}
                    onChange={(e) => setNewQty(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Seuil Min (kg) :</label>
                  <input
                    type="number"
                    value={newMinThreshold}
                    onChange={(e) => setNewMinThreshold(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Prix (DH/kg) :</label>
                  <input
                    type="number"
                    value={newUnitCost}
                    onChange={(e) => setNewUnitCost(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 bg-slate-100 hover:bg-slate-200 font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-white bg-[#005596] hover:bg-[#004275] font-bold shadow-xs"
                >
                  Enregistrer en stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
