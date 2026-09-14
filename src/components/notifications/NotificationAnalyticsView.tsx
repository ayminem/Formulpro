import React, { useState } from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  Mail, 
  Bell, 
  ShieldAlert, 
  Clock, 
  Search, 
  Download, 
  Filter, 
  AlertTriangle,
  Activity,
  Send,
  Eye,
  MousePointerClick,
  TrendingUp,
  RefreshCw
} from 'lucide-react';
import { NotificationAuditLog } from '../../types/notification';
import { loadAuditLogs } from '../../utils/notificationStorage';

export const NotificationAnalyticsView: React.FC = () => {
  const [logs, setLogs] = useState<NotificationAuditLog[]>(loadAuditLogs());
  const [filterChannel, setFilterChannel] = useState<'all' | 'in_app' | 'email'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'success' | 'warning' | 'error'>('all');
  const [searchLog, setSearchLog] = useState('');

  const refreshLogs = () => {
    setLogs(loadAuditLogs());
  };

  const filteredLogs = logs.filter(log => {
    const matchChannel = filterChannel === 'all' || log.channel === filterChannel;
    const matchStatus = filterStatus === 'all' || log.status === filterStatus;
    const matchSearch = log.recipient.toLowerCase().includes(searchLog.toLowerCase()) ||
      log.event.toLowerCase().includes(searchLog.toLowerCase()) ||
      log.details.toLowerCase().includes(searchLog.toLowerCase());
    return matchChannel && matchStatus && matchSearch;
  });

  const handleExportCSV = () => {
    const headers = 'ID,Date,NotificationId,Evenement,Destinataire,Canal,Statut,Details\n';
    const rows = filteredLogs.map(l => 
      `"${l.id}","${l.timestamp}","${l.notificationId}","${l.event}","${l.recipient}","${l.channel}","${l.status}","${l.details.replace(/"/g, '""')}"`
    ).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `audit_notifications_${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Top SaaS KPI Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Émis (30j)</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center">
              <Send className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">3 842</p>
          <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+14.2% ce mois</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Taux de Délivrabilité</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">99.4 %</p>
          <p className="text-xs text-slate-500">SMTP sécurisé TLS 1.3 pass</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Taux d'Ouverture Email</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">64.8 %</p>
          <p className="text-xs text-slate-500">Benchmark SaaS B2B : 38%</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Clics CTA Actifs</span>
            <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <MousePointerClick className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">34.1 %</p>
          <p className="text-xs text-slate-500">1 310 actions exécutées</p>
        </div>

      </div>

      {/* Lifecycle Status Pipeline */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Entonnoir du Cycle de Vie des Notifications (Delivery Pipeline)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Suivi temps réel de la chaîne d'acheminement des messages du déclenchement jusqu'à la lecture.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          {[
            { step: '1. Créé', count: '3 842', pct: '100%', bg: 'bg-blue-50 border-blue-200 text-blue-900' },
            { step: '2. En file', count: '3 836', pct: '99.8%', bg: 'bg-indigo-50 border-indigo-200 text-indigo-900' },
            { step: '3. Expédié', count: '3 825', pct: '99.6%', bg: 'bg-cyan-50 border-cyan-200 text-cyan-900' },
            { step: '4. Délivré', count: '3 818', pct: '99.4%', bg: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
            { step: '5. Lu & Agi', count: '3 004', pct: '78.2%', bg: 'bg-purple-50 border-purple-200 text-purple-900' }
          ].map((pipeline, i) => (
            <div key={i} className={`p-4 rounded-xl border text-center space-y-1 ${pipeline.bg}`}>
              <span className="text-xs font-bold block">{pipeline.step}</span>
              <p className="text-lg font-black">{pipeline.count}</p>
              <span className="text-[10px] font-semibold opacity-80">{pipeline.pct}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Category Breakdown */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h4 className="text-sm font-bold text-slate-900">Répartition par Catégorie Métier</h4>
          
          <div className="space-y-3 text-xs">
            {[
              { label: 'Publications de Contenu (Formules, Guides)', count: 1420, pct: 37, color: 'bg-cyan-500' },
              { label: 'Validation Experte & Revues R&D', count: 850, pct: 22, color: 'bg-amber-500' },
              { label: 'Abonnements & Factures DH', count: 720, pct: 19, color: 'bg-indigo-500' },
              { label: 'Compte & Sécurité des accès', count: 460, pct: 12, color: 'bg-rose-500' },
              { label: 'Système, Annonces & Maintenance', count: 392, pct: 10, color: 'bg-slate-600' }
            ].map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>{cat.label}</span>
                  <span className="text-slate-500">{cat.count} ({cat.pct}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${cat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverability by Channel */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h4 className="text-sm font-bold text-slate-900">Performance par Canal de Diffusion</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-center">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-[#0066cc] flex items-center justify-center mx-auto">
                <Bell className="w-5 h-5" />
              </div>
              <h5 className="font-bold text-xs text-slate-900">Notifications In-App</h5>
              <p className="text-xl font-black text-slate-900">89.2%</p>
              <span className="text-[10px] text-slate-500">Taux de consultation sous 4h</span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-center">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto">
                <Mail className="w-5 h-5" />
              </div>
              <h5 className="font-bold text-xs text-slate-900">Courriels Transactionnels</h5>
              <p className="text-xl font-black text-slate-900">99.1%</p>
              <span className="text-[10px] text-slate-500">Délivrés en boîte principale (0 spam)</span>
            </div>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#0066cc] shrink-0" />
            <span>Serveurs SMTP conformes aux exigences réglementaires et chiffrés de bout en bout.</span>
          </div>
        </div>

      </div>

      {/* Real-time Audit & Delivery Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:px-6 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
              Journal d'Audit & Historique des Événements
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Traçabilité légale et technique de chaque transmission de notification
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={refreshLogs}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-200 transition-colors"
              title="Rafraîchir les logs"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={handleExportCSV}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exporter CSV</span>
            </button>
          </div>
        </div>

        {/* Filter controls */}
        <div className="p-3 bg-white border-b border-slate-200 flex flex-col sm:flex-row items-center gap-2 text-xs">
          <div className="relative flex-1 w-full">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filtrer par destinataire, ID ou détails..."
              value={searchLog}
              onChange={(e) => setSearchLog(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={filterChannel}
              onChange={(e) => setFilterChannel(e.target.value as any)}
              className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
            >
              <option value="all">Tous les canaux</option>
              <option value="in_app">In-App</option>
              <option value="email">Email</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
            >
              <option value="all">Tous les statuts</option>
              <option value="success">Succès</option>
              <option value="warning">Avertissement</option>
              <option value="error">Erreur</option>
            </select>
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto max-h-80 overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-3">Horodatage</th>
                <th className="p-3">Événement</th>
                <th className="p-3">Destinataire</th>
                <th className="p-3">Canal</th>
                <th className="p-3">Statut</th>
                <th className="p-3">Détails techniques</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    Aucun événement d'audit ne correspond à vos filtres.
                  </td>
                </tr>
              ) : (
                filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleTimeString('fr-FR')} ({new Date(log.timestamp).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })})
                    </td>
                    <td className="p-3">
                      <span className="font-bold text-slate-800 font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                        {log.event}
                      </span>
                    </td>
                    <td className="p-3 font-medium text-slate-700 truncate max-w-[160px]">
                      {log.recipient}
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                        {log.channel === 'email' ? <Mail className="w-3 h-3 text-indigo-600" /> : <Bell className="w-3 h-3 text-cyan-600" />}
                        <span>{log.channel === 'email' ? 'Email' : 'In-App'}</span>
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        log.status === 'success'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : log.status === 'warning'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        {log.status === 'success' ? 'DÉLIVRÉ' : log.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3 text-slate-600 max-w-xs truncate">
                      {log.details}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
