import React, { useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  ShieldAlert, 
  FlaskConical, 
  CreditCard,
  Bell
} from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { NotificationCategory, NotificationPriority } from '../../types/notification';

interface NotificationToastContainerProps {
  onNavigateAction?: (tab: string, id?: string) => void;
}

export const NotificationToastContainer: React.FC<NotificationToastContainerProps> = ({
  onNavigateAction
}) => {
  const { activeToast, dismissToast, setPreviewEmailItem } = useNotifications();

  // Auto-dismiss after 7 seconds
  useEffect(() => {
    if (!activeToast) return;
    const timer = setTimeout(() => {
      dismissToast();
    }, 7000);
    return () => clearTimeout(timer);
  }, [activeToast, dismissToast]);

  if (!activeToast) return null;

  const getPriorityStyle = (priority: NotificationPriority) => {
    switch (priority) {
      case 'critical':
        return {
          border: 'border-rose-500 bg-rose-950/90 text-white',
          iconBg: 'bg-rose-600 text-white',
          badgeBg: 'bg-rose-500 text-white',
          badgeText: 'CRITIQUE'
        };
      case 'important':
        return {
          border: 'border-amber-500 bg-slate-900/95 text-white',
          iconBg: 'bg-amber-500 text-white',
          badgeBg: 'bg-amber-500/20 text-amber-400 border border-amber-500/40',
          badgeText: 'IMPORTANT'
        };
      default:
        return {
          border: 'border-cyan-500/40 bg-slate-900/95 text-white',
          iconBg: 'bg-cyan-600 text-white',
          badgeBg: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30',
          badgeText: 'NOTIFICATION'
        };
    }
  };

  const getCategoryIcon = (category: NotificationCategory) => {
    switch (category) {
      case 'account_security':
        return <ShieldAlert className="w-5 h-5" />;
      case 'subscription_billing':
        return <CreditCard className="w-5 h-5" />;
      case 'content_publishing':
      case 'expert_review':
        return <FlaskConical className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const style = getPriorityStyle(activeToast.priority);

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-md w-full animate-in fade-in slide-in-from-bottom-5 duration-300 pointer-events-auto">
      <div className={`rounded-2xl border shadow-2xl p-4 backdrop-blur-md ${style.border}`}>
        
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${style.iconBg}`}>
            {getCategoryIcon(activeToast.category)}
          </div>

          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${style.badgeBg}`}>
                {style.badgeText}
              </span>
              <span className="text-[10px] text-slate-400">À l'instant</span>
            </div>

            <h4 className="text-xs font-bold text-white leading-tight">
              {activeToast.title}
            </h4>

            <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
              {activeToast.message}
            </p>

            <div className="flex items-center gap-2 pt-2">
              {activeToast.action && (
                <button
                  onClick={() => {
                    if (onNavigateAction && activeToast.action?.targetTab) {
                      onNavigateAction(activeToast.action.targetTab, activeToast.action.targetId);
                    }
                    dismissToast();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#0066cc] hover:bg-[#0077ed] text-white text-[11px] font-bold flex items-center gap-1 transition-colors"
                >
                  <span>{activeToast.action.label}</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}

              {activeToast.channels.includes('email') && (
                <button
                  onClick={() => {
                    setPreviewEmailItem(activeToast);
                    dismissToast();
                  }}
                  className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] font-semibold transition-colors"
                >
                  Aperçu Email
                </button>
              )}
            </div>
          </div>

          <button
            onClick={dismissToast}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
