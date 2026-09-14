import React from 'react';
import { 
  Bell, 
  ShieldAlert, 
  CreditCard, 
  FlaskConical, 
  Activity, 
  Server, 
  Mail, 
  ExternalLink, 
  Check, 
  Trash2, 
  Clock, 
  Layers,
  Eye,
  AlertOctagon,
  AlertTriangle,
  Info
} from 'lucide-react';
import { NotificationItem, NotificationCategory, NotificationPriority } from '../../types/notification';

interface NotificationCardProps {
  notification: NotificationItem;
  onMarkRead: (id: string) => void;
  onMarkUnread: (id: string) => void;
  onDelete: (id: string) => void;
  onOpenEmailPreview: (item: NotificationItem) => void;
  onNavigateAction?: (tab: string, id?: string) => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onMarkRead,
  onMarkUnread,
  onDelete,
  onOpenEmailPreview,
  onNavigateAction
}) => {
  const getCategoryMeta = (cat: NotificationCategory) => {
    switch (cat) {
      case 'account_security':
        return {
          label: 'Compte & Sécurité',
          icon: ShieldAlert,
          bg: 'bg-rose-50 text-rose-700 border-rose-200'
        };
      case 'subscription_billing':
        return {
          label: 'Abonnement & Facturation',
          icon: CreditCard,
          bg: 'bg-indigo-50 text-indigo-700 border-indigo-200'
        };
      case 'content_publishing':
        return {
          label: 'Publication de contenu',
          icon: FlaskConical,
          bg: 'bg-cyan-50 text-cyan-700 border-cyan-200'
        };
      case 'expert_review':
        return {
          label: 'Validation & Expertise',
          icon: Layers,
          bg: 'bg-amber-50 text-amber-700 border-amber-200'
        };
      case 'personal_activity':
        return {
          label: 'Activité Personnelle',
          icon: Activity,
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200'
        };
      case 'system_platform':
      default:
        return {
          label: 'Système & Plateforme',
          icon: Server,
          bg: 'bg-slate-100 text-slate-700 border-slate-200'
        };
    }
  };

  const getPriorityMeta = (priority: NotificationPriority) => {
    switch (priority) {
      case 'critical':
        return {
          border: 'border-l-4 border-l-rose-600',
          badge: 'bg-rose-100 text-rose-800 border-rose-300',
          label: 'Critique',
          icon: AlertOctagon
        };
      case 'important':
        return {
          border: 'border-l-4 border-l-amber-500',
          badge: 'bg-amber-100 text-amber-800 border-amber-300',
          label: 'Important',
          icon: AlertTriangle
        };
      default:
        return {
          border: 'border-l-4 border-l-blue-500',
          badge: 'bg-blue-50 text-blue-700 border-blue-200',
          label: 'Information',
          icon: Info
        };
    }
  };

  const catMeta = getCategoryMeta(notification.category);
  const prioMeta = getPriorityMeta(notification.priority);
  const CategoryIcon = catMeta.icon;
  const PriorityIcon = prioMeta.icon;

  const dateObj = new Date(notification.createdAt);
  const relativeTime = (() => {
    const diffMs = Date.now() - dateObj.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "À l'instant";
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    const diffDays = Math.floor(diffHours / 24);
    return `Il y a ${diffDays} j`;
  })();

  const fullDate = dateObj.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 p-4 sm:p-5 ${
        prioMeta.border
      } ${
        !notification.read
          ? 'bg-white shadow-sm border-slate-300 ring-1 ring-blue-500/10'
          : 'bg-slate-50/70 border-slate-200 hover:bg-white text-slate-600'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        
        {/* Left Category & Priority Tags */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Category Tag */}
          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg border ${catMeta.bg}`}>
            <CategoryIcon className="w-3.5 h-3.5" />
            <span>{catMeta.label}</span>
          </span>

          {/* Priority Tag */}
          <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${prioMeta.badge}`}>
            <PriorityIcon className="w-3 h-3" />
            <span>{prioMeta.label}</span>
          </span>

          {/* Channel badges */}
          <div className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
            {notification.channels.includes('email') && (
              <span className="flex items-center gap-0.5 bg-slate-200/80 px-1.5 py-0.5 rounded text-slate-700" title="Canal Email">
                <Mail className="w-2.5 h-2.5" /> Email
              </span>
            )}
            {notification.channels.includes('in_app') && (
              <span className="flex items-center gap-0.5 bg-slate-200/80 px-1.5 py-0.5 rounded text-slate-700" title="Canal In-App">
                <Bell className="w-2.5 h-2.5" /> In-App
              </span>
            )}
          </div>

          {!notification.read && (
            <span className="inline-flex items-center text-[10px] font-extrabold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
              Non lu
            </span>
          )}
        </div>

        {/* Timestamp */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-700">{relativeTime}</span>
          <span className="text-slate-400 hidden sm:inline">({fullDate})</span>
        </div>
      </div>

      {/* Main Body */}
      <div className="mt-3 space-y-1.5">
        <h4 className={`text-sm sm:text-base font-bold ${!notification.read ? 'text-slate-900 font-extrabold' : 'text-slate-800'}`}>
          {notification.title}
        </h4>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {notification.message}
        </p>
      </div>

      {/* Related Resource pill if present */}
      {notification.relatedResource && (
        <div className="mt-3 flex items-center gap-2 p-2.5 bg-white rounded-xl border border-slate-200/90 text-xs text-slate-700">
          <div className="w-6 h-6 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <span className="font-medium text-slate-500">Ressource liée :</span>
          <span className="font-bold text-slate-900 truncate">{notification.relatedResource.title}</span>
          {notification.relatedResource.code && (
            <span className="font-mono text-[11px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
              {notification.relatedResource.code}
            </span>
          )}
        </div>
      )}

      {/* Actions footer bar */}
      <div className="mt-4 pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center flex-wrap gap-2">
          {/* Primary Action Button */}
          {notification.action && (
            <button
              onClick={() => {
                if (!notification.read) {
                  onMarkRead(notification.id);
                }
                if (onNavigateAction && notification.action?.targetTab) {
                  onNavigateAction(notification.action.targetTab, notification.action.targetId);
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-[#0066cc] hover:bg-[#0055aa] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
            >
              <span>{notification.action.label}</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          )}

          {/* Email Preview button */}
          {notification.channels.includes('email') && (
            <button
              onClick={() => onOpenEmailPreview(notification)}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Prévisualiser le message tel qu'il a été formaté pour l'email"
            >
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              <span>Aperçu de l'e-mail</span>
            </button>
          )}
        </div>

        {/* Read / Unread toggle and Delete */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          {!notification.read ? (
            <button
              onClick={() => onMarkRead(notification.id)}
              className="p-1.5 sm:px-2.5 sm:py-1 rounded-xl text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors font-medium flex items-center gap-1"
              title="Marquer comme lu"
            >
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">Marquer lu</span>
            </button>
          ) : (
            <button
              onClick={() => onMarkUnread(notification.id)}
              className="p-1.5 sm:px-2.5 sm:py-1 rounded-xl text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors font-medium flex items-center gap-1"
              title="Marquer comme non lu"
            >
              <Eye className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden sm:inline">Marquer non lu</span>
            </button>
          )}

          <button
            onClick={() => onDelete(notification.id)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            title="Supprimer la notification"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
