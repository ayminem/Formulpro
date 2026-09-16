import React, { useState } from 'react';
import { 
  X, 
  Mail, 
  Smartphone, 
  Monitor, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Lock,
  Layers
} from 'lucide-react';
import { NotificationItem } from '../../types/notification';

interface EmailPreviewModalProps {
  notification: NotificationItem | null;
  onClose: () => void;
  onNavigateAction?: (tab: string, id?: string) => void;
}

export const EmailPreviewModal: React.FC<EmailPreviewModalProps> = ({
  notification,
  onClose,
  onNavigateAction
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');

  if (!notification) return null;

  const formattedDate = new Date(notification.createdAt).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const getPriorityBadge = () => {
    switch (notification.priority) {
      case 'critical':
        return { label: 'URGENCE CRITIQUE', bg: 'bg-rose-600', text: 'text-white' };
      case 'important':
        return { label: 'ACTION REQUISE', bg: 'bg-amber-500', text: 'text-white' };
      default:
        return { label: 'INFORMATION FORMULAPRO®', bg: 'bg-[#0066cc]', text: 'text-white' };
    }
  };

  const badge = getPriorityBadge();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Header Bar */}
        <div className="bg-[#05182d] border-b border-slate-800 p-4 flex items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">Simulateur d'Email Client FORMULAPRO®</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> SPF/DKIM Valide
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate max-w-md">
                Objet : {notification.emailSubject || notification.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Device Switcher */}
            <div className="bg-slate-800 p-1 rounded-xl flex items-center gap-1 border border-slate-700">
              <button
                onClick={() => setDeviceMode('desktop')}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  deviceMode === 'desktop'
                    ? 'bg-[#0066cc] text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Affichage Ordinateur"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Bureau</span>
              </button>
              <button
                onClick={() => setDeviceMode('mobile')}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  deviceMode === 'mobile'
                    ? 'bg-[#0066cc] text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Affichage Mobile"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Email Header Envelope Meta */}
        <div className="bg-slate-800/80 border-b border-slate-700/80 p-3 sm:px-6 text-xs text-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <span className="text-slate-400 font-medium">De : </span>
            <span className="font-semibold text-white">FORMULAPRO® Notifications &lt;no-reply@formulapro.ma&gt;</span>
          </div>
          <div>
            <span className="text-slate-400 font-medium">À : </span>
            <span className="font-semibold text-white">{notification.recipientName || 'Aymane E.'} &lt;{notification.recipientEmail || 'emissaouiaymane@gmail.com'}&gt;</span>
          </div>
          <div>
            <span className="text-slate-400 font-medium">Date d'expédition : </span>
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1 text-emerald-400 font-medium">
            <Lock className="w-3 h-3" />
            <span>Chiffrement TLS 1.3 / Serveur certifié ISO 27001</span>
          </div>
        </div>

        {/* Email Body Workspace */}
        <div className="p-4 sm:p-8 bg-slate-950 flex-1 overflow-y-auto flex justify-center items-start">
          <div 
            className={`bg-white text-slate-900 rounded-xl shadow-xl transition-all duration-200 overflow-hidden border border-slate-200 ${
              deviceMode === 'mobile' ? 'w-full max-w-sm my-2' : 'w-full max-w-2xl my-2'
            }`}
          >
            {/* Branded Brand Header Banner */}
            <div className="bg-gradient-to-r from-[#05182d] via-[#0b2b4e] to-[#0066cc] p-6 text-white text-center sm:text-left relative overflow-hidden">
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 justify-center sm:justify-start">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00b4d8] to-[#0077b6] flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 2v7.31M14 2v7.31M8.5 2h7M14 9.3a6.5 6.5 0 1 1-4 0" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-lg font-black tracking-tight text-white block">FORMULAPRO<span className="text-cyan-400">®</span></span>
                    <span className="text-[10px] tracking-wider text-slate-300 uppercase block font-medium">Système de Formulation & R&D Agroalimentaire</span>
                  </div>
                </div>

                <span className={`self-center sm:self-auto text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs ${badge.bg} ${badge.text}`}>
                  {badge.label}
                </span>
              </div>
            </div>

            {/* Content Container */}
            <div className="p-6 sm:p-8 space-y-6">
              
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">
                  Bonjour {notification.recipientName || 'Monsieur/Madame'},
                </p>
                <h2 className="text-xl font-black text-slate-900 leading-tight">
                  {notification.title}
                </h2>
              </div>

              {/* Message Box */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5 text-sm leading-relaxed text-slate-700 space-y-3">
                <p>{notification.message}</p>
                
                {notification.relatedResource && (
                  <div className="bg-white border border-slate-200 rounded-lg p-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {notification.relatedResource.title}
                      </p>
                      {notification.relatedResource.code && (
                        <p className="text-[11px] font-mono text-slate-500">
                          Code : {notification.relatedResource.code}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Primary Call to Action Button */}
              {notification.action && (
                <div className="text-center sm:text-left pt-1">
                  <button
                    onClick={() => {
                      if (onNavigateAction && notification.action?.targetTab) {
                        onNavigateAction(notification.action.targetTab, notification.action.targetId);
                        onClose();
                      }
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-[#0066cc] hover:bg-[#0055aa] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md shadow-blue-600/20 transition-all cursor-pointer"
                  >
                    <span>{notification.action.label}</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Notice footnote */}
              <div className="text-xs text-slate-500 space-y-2 pt-2 border-t border-slate-100">
                <p>
                  Si le bouton ci-dessus ne répond pas, vous pouvez vous connecter directement sur votre espace sécurisé <strong>app.formulapro.ma</strong>.
                </p>
                <p className="text-[11px] text-slate-400">
                  Cet e-mail automatique a été émis conformément à vos préférences d'alertes FORMULAPRO®.
                </p>
              </div>

            </div>

            {/* Professional Email Footer */}
            <div className="bg-slate-100 border-t border-slate-200 p-6 text-center text-xs text-slate-500 space-y-3">
              <div className="flex flex-wrap justify-center items-center gap-4 text-[11px] font-medium text-slate-600">
                <span className="hover:underline cursor-pointer">Gérer mes préférences de notification</span>
                <span>&bull;</span>
                <span className="hover:underline cursor-pointer">Centre d'aide technique</span>
                <span>&bull;</span>
                <span className="hover:underline cursor-pointer">Politique de confidentialité RGPD</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal max-w-lg mx-auto">
                FORMULAPRO® Maroc — Département R&D et Technologies Agroalimentaires.<br />
                Tour Casablanca Technopark, Route de Nouaceur, Casablanca 20150.<br />
                © 2026 FORMULAPRO®. Tous droits réservés.
              </p>
            </div>

          </div>
        </div>

        {/* Footer Modal Action Bar */}
        <div className="bg-slate-900 border-t border-slate-800 p-3 sm:px-6 flex items-center justify-between text-xs text-slate-400">
          <span>Format HTML Responsive certifié Litmus & Email on Acid</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-colors"
          >
            Fermer l'aperçu
          </button>
        </div>

      </div>
    </div>
  );
};
