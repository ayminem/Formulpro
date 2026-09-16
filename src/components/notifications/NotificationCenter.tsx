import React, { useState } from 'react';
import { 
  Bell, 
  CheckCheck, 
  Trash2, 
  Search, 
  Sliders, 
  Send, 
  FileText, 
  BarChart3, 
  Sparkles, 
  ShieldAlert, 
  CreditCard, 
  FlaskConical, 
  Layers, 
  Activity, 
  Server, 
  Inbox, 
  Plus, 
  Zap, 
  Mail,
  AlertTriangle,
  Calendar,
  Users
} from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { NotificationCard } from './NotificationCard';
import { NotificationPreferencesView } from './NotificationPreferencesView';
import { AdminAnnouncementModal } from './AdminAnnouncementModal';
import { NotificationTemplatesView } from './NotificationTemplatesView';
import { NotificationAnalyticsView } from './NotificationAnalyticsView';
import { EmailPreviewModal } from './EmailPreviewModal';
import { NotificationCategory, BroadcastAnnouncement, NotificationPriority } from '../../types/notification';
import { Sector } from '../../types';
import { loadAnnouncements, saveAnnouncements } from '../../utils/notificationStorage';

interface NotificationCenterProps {
  sectors?: Sector[];
  onNavigateAction?: (tab: string, id?: string) => void;
  initialSubTab?: string;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  sectors = [],
  onNavigateAction,
  initialSubTab = 'feed'
}) => {
  const [activeSubTab, setActiveSubTab] = useState<string>(initialSubTab);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'unread' | 'urgent' | 'read'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showSimulatorBar, setShowSimulatorBar] = useState(true);
  const [announcements, setAnnouncements] = useState<BroadcastAnnouncement[]>(loadAnnouncements());

  const { 
    notifications, 
    unreadCount, 
    criticalCount, 
    markAsRead, 
    markAsUnread, 
    markAllAsRead, 
    deleteNotification, 
    previewEmailItem, 
    setPreviewEmailItem,
    triggerSimulationEvent,
    addNotification
  } = useNotifications();

  // Filter notification items
  const filteredNotifications = notifications.filter(n => {
    const matchCategory = selectedCategory === 'all' || n.category === selectedCategory;
    const matchStatus = 
      selectedStatusFilter === 'all' ? true :
      selectedStatusFilter === 'unread' ? !n.read :
      selectedStatusFilter === 'urgent' ? (n.priority === 'critical' || n.priority === 'important') :
      selectedStatusFilter === 'read' ? n.read : true;
    
    const query = searchQuery.toLowerCase().trim();
    const matchSearch = !query || 
      n.title.toLowerCase().includes(query) ||
      n.message.toLowerCase().includes(query) ||
      (n.relatedResource?.title && n.relatedResource.title.toLowerCase().includes(query)) ||
      (n.relatedResource?.code && n.relatedResource.code.toLowerCase().includes(query));

    return matchCategory && matchStatus && matchSearch;
  });

  const handleSendAnnouncement = (ann: BroadcastAnnouncement) => {
    const updated = [ann, ...announcements];
    setAnnouncements(updated);
    saveAnnouncements(updated);

    // If sent immediately, also trigger an in-app notification for current user
    if (ann.status === 'sent') {
      addNotification({
        title: ann.title,
        message: ann.message,
        category: ann.category,
        priority: ann.priority,
        channels: ann.channels === 'both' ? ['in_app', 'email'] : [ann.channels as any],
        emailSubject: `Annonce : ${ann.title}`,
        origin: 'manual_announcement',
        authorAdmin: ann.createdBy,
        action: ann.actionLabel ? {
          label: ann.actionLabel,
          targetTab: ann.actionUrl?.replace('#', '') || 'dashboard'
        } : undefined
      });
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* Top Banner */}
      <div className="bg-[#05182d] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-slate-800">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Hub d'Alertes Centralisé &bull; FORMULAPRO®
              </span>
              {criticalCount > 0 && (
                <span className="text-[10px] font-black uppercase px-2 py-1 rounded-full bg-rose-500 text-white animate-pulse">
                  {criticalCount} Alerte(s) Critique(s)
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Gestionnaire de Notifications & Diffusion
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Suivi en temps réel des publications de formules, des audits scientifiques, des avis de facturation et de la sécurité du compte avec routage multicanal (In-App et E-mail).
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 text-center min-w-[100px]">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Non lues</span>
              <span className="text-2xl font-black text-cyan-400">{unreadCount}</span>
            </div>
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 text-center min-w-[100px]">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Total</span>
              <span className="text-2xl font-black text-white">{notifications.length}</span>
            </div>
          </div>

        </div>

        {/* Decorative Watermark */}
        <div className="absolute right-0 bottom-0 pointer-events-none opacity-10 translate-x-12 translate-y-12">
          <Bell className="w-80 h-80 text-cyan-400" />
        </div>
      </div>

      {/* Live Event Simulator Drawer (Key capability for testing & demoing) */}
      <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900/40 border border-blue-500/30 rounded-2xl p-4 text-white shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-cyan-300 border border-blue-400/30 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white">
                Simulateur d'Événements en Direct (Live Event Generator)
              </h3>
              <p className="text-[11px] text-slate-300">
                Déclenchez instantanément de réelles alertes in-app avec bannières toast, compteur temps réel et aperçu d'e-mail formaté :
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowSimulatorBar(!showSimulatorBar)}
            className="text-[11px] text-cyan-300 hover:text-white font-semibold underline self-start sm:self-auto"
          >
            {showSimulatorBar ? 'Masquer' : 'Afficher les déclencheurs'}
          </button>
        </div>

        {showSimulatorBar && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
            <button
              onClick={() => triggerSimulationEvent('new_formulation')}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-[#0066cc] border border-slate-700/80 text-left text-xs font-semibold transition-all hover:scale-102 flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-center gap-1 text-cyan-300 text-[10px] mb-1">
                <FlaskConical className="w-3 h-3" /> Publication
              </div>
              <span className="text-[11px] text-white leading-tight font-bold">Sauce Barbecue</span>
            </button>

            <button
              onClick={() => triggerSimulationEvent('payment_failed')}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-rose-700 border border-slate-700/80 text-left text-xs font-semibold transition-all hover:scale-102 flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-center gap-1 text-rose-300 text-[10px] mb-1">
                <CreditCard className="w-3 h-3" /> Facturation
              </div>
              <span className="text-[11px] text-white leading-tight font-bold">Échec Prélèvement</span>
            </button>

            <button
              onClick={() => triggerSimulationEvent('review_assigned')}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-amber-600 border border-slate-700/80 text-left text-xs font-semibold transition-all hover:scale-102 flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-center gap-1 text-amber-300 text-[10px] mb-1">
                <Layers className="w-3 h-3" /> Validation
              </div>
              <span className="text-[11px] text-white leading-tight font-bold">Revue Nectar Flash</span>
            </button>

            <button
              onClick={() => triggerSimulationEvent('security_alert')}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-rose-800 border border-slate-700/80 text-left text-xs font-semibold transition-all hover:scale-102 flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-center gap-1 text-rose-400 text-[10px] mb-1">
                <ShieldAlert className="w-3 h-3" /> Sécurité
              </div>
              <span className="text-[11px] text-white leading-tight font-bold">Connexion Inconnue</span>
            </button>

            <button
              onClick={() => triggerSimulationEvent('pdf_export_ready')}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-emerald-700 border border-slate-700/80 text-left text-xs font-semibold transition-all hover:scale-102 flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-center gap-1 text-emerald-300 text-[10px] mb-1">
                <Activity className="w-3 h-3" /> Activité
              </div>
              <span className="text-[11px] text-white leading-tight font-bold">Export PDF Prêt</span>
            </button>

            <button
              onClick={() => triggerSimulationEvent('system_maintenance')}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-indigo-700 border border-slate-700/80 text-left text-xs font-semibold transition-all hover:scale-102 flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-center gap-1 text-indigo-300 text-[10px] mb-1">
                <Server className="w-3 h-3" /> Infrastructure
              </div>
              <span className="text-[11px] text-white leading-tight font-bold">Maintenance Serveur</span>
            </button>
          </div>
        )}
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {[
          { id: 'feed', label: `Notifications (${notifications.length})`, icon: Bell },
          { id: 'preferences', label: 'Préférences & Canaux', icon: Sliders },
          { id: 'broadcast', label: `Diffusion & Annonces (${announcements.length})`, icon: Send },
          { id: 'templates', label: 'Modèles de Messages (15)', icon: FileText },
          { id: 'analytics', label: 'Analytique & Journal d\'Audit', icon: BarChart3 }
        ].map(tab => {
          const TabIcon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0066cc] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: NOTIFICATION FEED */}
      {activeSubTab === 'feed' && (
        <div className="space-y-4">
          
          {/* Controls bar: Search, Categories, Status, Actions */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Rechercher par mot-clé, code formule, objet d'alerte..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Status Selector Pills */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold shrink-0">
                <button
                  onClick={() => setSelectedStatusFilter('all')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    selectedStatusFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Toutes ({notifications.length})
                </button>
                <button
                  onClick={() => setSelectedStatusFilter('unread')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    selectedStatusFilter === 'unread' ? 'bg-white text-[#0066cc] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Non lues ({unreadCount})
                </button>
                <button
                  onClick={() => setSelectedStatusFilter('urgent')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    selectedStatusFilter === 'urgent' ? 'bg-white text-rose-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Urgentes ({notifications.filter(n => n.priority === 'critical' || n.priority === 'important').length})
                </button>
                <button
                  onClick={() => setSelectedStatusFilter('read')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    selectedStatusFilter === 'read' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Lues ({notifications.filter(n => n.read).length})
                </button>
              </div>

              {/* Bulk mark all as read */}
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#0066cc] font-bold text-xs flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <CheckCheck className="w-4 h-4" />
                  <span>Tout marquer comme lu</span>
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-1 text-xs">
              {[
                { id: 'all', label: 'Toutes les catégories', icon: Bell },
                { id: 'content_publishing', label: 'Publications R&D', icon: FlaskConical },
                { id: 'expert_review', label: 'Validation & Expertise', icon: Layers },
                { id: 'subscription_billing', label: 'Abonnement & Facturation', icon: CreditCard },
                { id: 'account_security', label: 'Compte & Sécurité', icon: ShieldAlert },
                { id: 'personal_activity', label: 'Activité Personnelle', icon: Activity },
                { id: 'system_platform', label: 'Système & Plateforme', icon: Server }
              ].map(cat => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

          </div>

          {/* Notifications Card List */}
          {filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Inbox className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Aucune notification trouvée</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Aucune notification ne correspond aux critères de filtre sélectionnés. Vous pouvez réinitialiser les filtres ou utiliser le simulateur en haut.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedStatusFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map(notification => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  onMarkRead={markAsRead}
                  onMarkUnread={markAsUnread}
                  onDelete={deleteNotification}
                  onOpenEmailPreview={(item) => setPreviewEmailItem(item)}
                  onNavigateAction={onNavigateAction}
                />
              ))}
            </div>
          )}

        </div>
      )}

      {/* TAB 2: PREFERENCES */}
      {activeSubTab === 'preferences' && (
        <NotificationPreferencesView sectors={sectors} />
      )}

      {/* TAB 3: BROADCAST & ANNOUNCEMENTS (ADMIN) */}
      {activeSubTab === 'broadcast' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Send className="w-5 h-5 text-[#0066cc]" />
                <span>Gestionnaire des Annonces de Plateforme (Broadcasts)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-2xl">
                Diffusez des annonces ciblées selon les profils (Abonnés PRO, Entreprise, Experts scientifiques ou par secteur d'activité) avec sélection de canaux (In-App, E-mail) et aperçu en direct.
              </p>
            </div>

            <button
              onClick={() => setShowAnnouncementModal(true)}
              className="px-5 py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Créer une annonce ciblée</span>
            </button>
          </div>

          {/* Announcements list */}
          <div className="space-y-4">
            {announcements.map(ann => (
              <div key={ann.id} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                        ann.priority === 'critical' ? 'bg-rose-100 text-rose-800 border-rose-300' :
                        ann.priority === 'important' ? 'bg-amber-100 text-amber-800 border-amber-300' :
                        'bg-blue-100 text-blue-800 border-blue-200'
                      }`}>
                        {ann.priority.toUpperCase()}
                      </span>

                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        Cible : {ann.targetAudience.toUpperCase()}
                      </span>

                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 flex items-center gap-1">
                        <Mail className="w-3 h-3" /> Canal : {ann.channels.toUpperCase()}
                      </span>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ann.status === 'sent' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {ann.status === 'sent' ? 'EXPÉDIÉ' : 'PROGRAMMÉ'}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 mt-1">{ann.title}</h4>
                  </div>

                  <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
                    Créé par {ann.createdBy}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {ann.message}
                </p>

                {/* Campaign KPI footer */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-4">
                    <span className="text-slate-600 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <strong>{ann.recipientsCount}</strong> destinataires
                    </span>

                    {ann.openRate !== undefined && (
                      <span className="text-slate-600">
                        Ouverture : <strong className="text-emerald-600">{ann.openRate}%</strong>
                      </span>
                    )}

                    {ann.clickRate !== undefined && (
                      <span className="text-slate-600">
                        Clics : <strong className="text-blue-600">{ann.clickRate}%</strong>
                      </span>
                    )}
                  </div>

                  {ann.actionLabel && (
                    <span className="font-bold text-[#0066cc]">
                      Bouton : {ann.actionLabel}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 4: TEMPLATES */}
      {activeSubTab === 'templates' && (
        <NotificationTemplatesView />
      )}

      {/* TAB 5: ANALYTICS & AUDIT */}
      {activeSubTab === 'analytics' && (
        <NotificationAnalyticsView />
      )}

      {/* Email Preview Modal */}
      <EmailPreviewModal
        notification={previewEmailItem}
        onClose={() => setPreviewEmailItem(null)}
        onNavigateAction={onNavigateAction}
      />

      {/* Admin Announcement Modal */}
      <AdminAnnouncementModal
        isOpen={showAnnouncementModal}
        onClose={() => setShowAnnouncementModal(false)}
        onSendAnnouncement={handleSendAnnouncement}
      />

    </div>
  );
};
