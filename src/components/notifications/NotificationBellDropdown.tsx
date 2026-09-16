import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  CheckCheck, 
  ExternalLink, 
  Sliders, 
  ShieldAlert, 
  CreditCard, 
  FlaskConical, 
  Clock, 
  AlertCircle,
  Inbox,
  ArrowRight
} from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { NotificationCategory, NotificationPriority } from '../../types/notification';

interface NotificationBellDropdownProps {
  onOpenNotificationCenter: (subTab?: string) => void;
  onNavigateAction?: (tab: string, id?: string) => void;
}

export const NotificationBellDropdown: React.FC<NotificationBellDropdownProps> = ({
  onOpenNotificationCenter,
  onNavigateAction
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread' | 'urgent'>('all');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { 
    notifications, 
    unreadCount, 
    criticalCount, 
    markAsRead, 
    markAllAsRead, 
    setPreviewEmailItem 
  } = useNotifications();

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getFilteredList = () => {
    let list = [...notifications];
    if (filter === 'unread') {
      list = list.filter(n => !n.read);
    } else if (filter === 'urgent') {
      list = list.filter(n => n.priority === 'critical' || n.priority === 'important');
    }
    return list.slice(0, 5); // display 5 most recent in the popover
  };

  const filteredItems = getFilteredList();

  const getCategoryIcon = (category: NotificationCategory) => {
    switch (category) {
      case 'account_security':
        return <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />;
      case 'subscription_billing':
        return <CreditCard className="w-3.5 h-3.5 text-indigo-600" />;
      case 'content_publishing':
      case 'expert_review':
        return <FlaskConical className="w-3.5 h-3.5 text-cyan-600" />;
      default:
        return <Bell className="w-3.5 h-3.5 text-slate-600" />;
    }
  };

  const getRelativeTime = (isoString: string) => {
    const diffMs = Date.now() - new Date(isoString).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "À l'instant";
    if (diffMins < 60) return `${diffMins} min`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}j`;
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* Bell Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
        aria-label="Centre de notifications"
        title="Centre de notifications"
      >
        <Bell className="w-5 h-5 text-slate-700" />
        
        {unreadCount > 0 && (
          <span 
            className={`absolute top-1 right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-black text-white rounded-full shadow-xs ${
              criticalCount > 0 ? 'bg-rose-600 animate-pulse' : 'bg-[#0066cc]'
            }`}
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          
          {/* Header */}
          <div className="p-3 sm:px-4 bg-[#05182d] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black tracking-wide uppercase">Notifications</span>
              {unreadCount > 0 ? (
                <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                  {unreadCount} non lues
                </span>
              ) : (
                <span className="text-[10px] font-medium text-slate-300 bg-slate-800 px-2 py-0.5 rounded-full">
                  À jour
                </span>
              )}
            </div>

            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-[11px] text-blue-300 hover:text-white flex items-center gap-1 font-semibold transition-colors"
                title="Tout marquer comme lu"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Tout marquer lu</span>
              </button>
            )}
          </div>

          {/* Subfilter Pills */}
          <div className="flex border-b border-slate-100 bg-slate-50/80 p-1.5 gap-1 text-[11px] font-bold">
            <button
              onClick={() => setFilter('all')}
              className={`flex-1 py-1 text-center rounded-lg transition-all ${
                filter === 'all'
                  ? 'bg-white text-[#0066cc] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Toutes ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`flex-1 py-1 text-center rounded-lg transition-all ${
                filter === 'unread'
                  ? 'bg-white text-[#0066cc] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Non lues ({unreadCount})
            </button>
            <button
              onClick={() => setFilter('urgent')}
              className={`flex-1 py-1 text-center rounded-lg transition-all ${
                filter === 'urgent'
                  ? 'bg-white text-rose-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Urgentes ({notifications.filter(n => n.priority === 'critical' || n.priority === 'important').length})
            </button>
          </div>

          {/* List Body */}
          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {filteredItems.length === 0 ? (
              <div className="py-8 px-4 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <Inbox className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-slate-700">Aucune notification dans cette vue</p>
                <p className="text-[11px] text-slate-400">Toutes vos alertes ont été traitées ou lues.</p>
              </div>
            ) : (
              filteredItems.map(item => (
                <div
                  key={item.id}
                  onClick={() => {
                    if (!item.read) markAsRead(item.id);
                    if (item.action && onNavigateAction && item.action.targetTab) {
                      onNavigateAction(item.action.targetTab, item.action.targetId);
                      setIsOpen(false);
                    }
                  }}
                  className={`p-3 transition-colors cursor-pointer text-left flex items-start gap-3 hover:bg-slate-50 ${
                    !item.read ? 'bg-blue-50/40' : 'bg-white'
                  }`}
                >
                  {/* Category icon */}
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                    item.priority === 'critical'
                      ? 'bg-rose-100 border-rose-200 text-rose-700'
                      : item.priority === 'important'
                      ? 'bg-amber-100 border-amber-200 text-amber-700'
                      : 'bg-blue-50 border-blue-200 text-blue-700'
                  }`}>
                    {getCategoryIcon(item.category)}
                  </div>

                  {/* Content snippet */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h5 className={`text-xs font-bold truncate ${!item.read ? 'text-slate-900 font-extrabold' : 'text-slate-700'}`}>
                        {item.title}
                      </h5>
                      <span className="text-[10px] text-slate-400 shrink-0 flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" /> {getRelativeTime(item.createdAt)}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">
                      {item.message}
                    </p>

                    {/* Quick action buttons row */}
                    <div className="mt-2 flex items-center justify-between text-[10px]">
                      {item.action ? (
                        <span className="text-[#0066cc] font-bold flex items-center gap-1 hover:underline">
                          <span>{item.action.label}</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </span>
                      ) : <span />}

                      {item.channels.includes('email') && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewEmailItem(item);
                            setIsOpen(false);
                          }}
                          className="text-slate-400 hover:text-blue-600 font-semibold"
                          title="Aperçu Email"
                        >
                          Aperçu Email
                        </button>
                      )}
                    </div>
                  </div>

                  {!item.read && (
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => {
                onOpenNotificationCenter();
                setIsOpen(false);
              }}
              className="text-xs font-bold text-[#0066cc] hover:text-[#0055aa] flex items-center gap-1.5 py-1 px-2 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <span>Accéder au Centre complet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                onOpenNotificationCenter('preferences');
                setIsOpen(false);
              }}
              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 rounded-lg transition-colors"
              title="Configurer les préférences de notification"
            >
              <Sliders className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
