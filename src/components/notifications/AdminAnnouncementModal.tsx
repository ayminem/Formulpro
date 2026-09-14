import React, { useState } from 'react';
import { 
  X, 
  Send, 
  Users, 
  Calendar, 
  Clock, 
  ShieldAlert, 
  Mail, 
  Bell, 
  Eye, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  Monitor,
  ExternalLink
} from 'lucide-react';
import { 
  NotificationCategory, 
  NotificationPriority, 
  TargetAudience, 
  DeliveryChannel, 
  BroadcastAnnouncement 
} from '../../types/notification';
import { appendAuditLog } from '../../utils/notificationStorage';

interface AdminAnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendAnnouncement: (announcement: BroadcastAnnouncement) => void;
}

export const AdminAnnouncementModal: React.FC<AdminAnnouncementModalProps> = ({
  isOpen,
  onClose,
  onSendAnnouncement
}) => {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState<NotificationCategory>('system_platform');
  const [priority, setPriority] = useState<NotificationPriority>('informational');
  const [targetAudience, setTargetAudience] = useState<TargetAudience>('all');
  const [channels, setChannels] = useState<DeliveryChannel>('both');
  const [scheduleType, setScheduleType] = useState<'immediate' | 'scheduled'>('immediate');
  const [scheduledDateTime, setScheduledDateTime] = useState('');
  const [actionLabel, setActionLabel] = useState('Consulter la ressource');
  const [actionUrl, setActionUrl] = useState('#formulations');
  const [previewTab, setPreviewTab] = useState<'form' | 'in_app_preview' | 'email_preview'>('form');

  if (!isOpen) return null;

  const getEstimatedAudienceCount = (target: TargetAudience): number => {
    switch (target) {
      case 'all': return 2450;
      case 'pro': return 820;
      case 'enterprise': return 140;
      case 'essential': return 690;
      case 'free': return 800;
      case 'experts': return 45;
      case 'editors': return 28;
      case 'administrators': return 12;
      case 'sector_dairy': return 310;
      case 'sector_sauces': return 420;
      case 'sector_beverages': return 260;
      case 'sector_bakery': return 380;
      default: return 500;
    }
  };

  const recipientCount = getEstimatedAudienceCount(targetAudience);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;

    const newAnnouncement: BroadcastAnnouncement = {
      id: `ann-${Date.now()}`,
      title,
      message,
      category,
      priority,
      targetAudience,
      channels,
      status: scheduleType === 'immediate' ? 'sent' : 'scheduled',
      sentAt: scheduleType === 'immediate' ? new Date().toISOString() : undefined,
      scheduledFor: scheduleType === 'scheduled' ? scheduledDateTime : undefined,
      createdBy: 'Super Administrateur R&D',
      actionLabel: actionLabel.trim() || undefined,
      actionUrl: actionUrl.trim() || undefined,
      recipientsCount: recipientCount,
      openRate: 0,
      clickRate: 0
    };

    onSendAnnouncement(newAnnouncement);

    appendAuditLog({
      notificationId: newAnnouncement.id,
      event: 'CREATED',
      recipient: `Groupe ciblé: ${targetAudience} (${recipientCount} utilisateurs)`,
      channel: channels === 'both' ? 'email' : channels,
      status: 'success',
      details: `Campagne d'annonce "${title}" créée par Super Administrateur.`
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white border border-slate-200 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="bg-[#05182d] p-4 sm:px-6 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                Diffusion d'une Annonce Ciblée (Broadcast)
              </h3>
              <p className="text-xs text-slate-300">
                Administration centrale &bull; Estimation : <strong>{recipientCount} destinataires</strong>
              </p>
            </div>
          </div>

          {/* Preview Navigation Switcher */}
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1 rounded-xl flex items-center gap-1 text-xs">
              <button
                type="button"
                onClick={() => setPreviewTab('form')}
                className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                  previewTab === 'form' ? 'bg-[#0066cc] text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                Édition
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab('in_app_preview')}
                className={`px-3 py-1 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                  previewTab === 'in_app_preview' ? 'bg-[#0066cc] text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Bell className="w-3 h-3" />
                <span className="hidden sm:inline">Aperçu In-App</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab('email_preview')}
                className={`px-3 py-1 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                  previewTab === 'email_preview' ? 'bg-[#0066cc] text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Mail className="w-3 h-3" />
                <span className="hidden sm:inline">Aperçu Email</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {previewTab === 'form' && (
            <form id="announcement-form" onSubmit={handleSubmit} className="space-y-5">
              
              {/* Target & Priority Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Audience Cible (Destinataires) :
                  </label>
                  <select
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value as TargetAudience)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="all">Tous les utilisateurs ({getEstimatedAudienceCount('all')})</option>
                    <option value="pro">Abonnés Professionnels ({getEstimatedAudienceCount('pro')})</option>
                    <option value="enterprise">Clients Entreprise ({getEstimatedAudienceCount('enterprise')})</option>
                    <option value="essential">Abonnés Essentiel ({getEstimatedAudienceCount('essential')})</option>
                    <option value="free">Utilisateurs Gratuits ({getEstimatedAudienceCount('free')})</option>
                    <option value="experts">Comité d'Experts & Auditeurs ({getEstimatedAudienceCount('experts')})</option>
                    <option value="editors">Éditeurs de Contenu R&D ({getEstimatedAudienceCount('editors')})</option>
                    <option value="sector_sauces">Filière Sauces & Condiments ({getEstimatedAudienceCount('sector_sauces')})</option>
                    <option value="sector_dairy">Filière Produits Laitiers ({getEstimatedAudienceCount('sector_dairy')})</option>
                    <option value="sector_beverages">Filière Boissons & Jus ({getEstimatedAudienceCount('sector_beverages')})</option>
                    <option value="sector_bakery">Filière Boulangerie ({getEstimatedAudienceCount('sector_bakery')})</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Catégorie :
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as NotificationCategory)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="system_platform">Système & Plateforme</option>
                    <option value="content_publishing">Publication de contenu</option>
                    <option value="expert_review">Validation & Expertise</option>
                    <option value="subscription_billing">Abonnement & Facturation</option>
                    <option value="account_security">Sécurité & Compte</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Niveau de Priorité :
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as NotificationPriority)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="informational">Information (Bleu)</option>
                    <option value="important">Important / Action Requise (Ambre)</option>
                    <option value="critical">Urgence Critique (Rouge)</option>
                  </select>
                </div>
              </div>

              {/* Title & Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Titre de l'annonce :
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Mise à jour majeure des seuils microbiologiques 2026..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Corps du message (Texte complet) :
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Rédigez le texte détaillé transmis aux destinataires..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 leading-relaxed outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Channels & Action Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Canaux de diffusion :
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['both', 'in_app', 'email'] as DeliveryChannel[]).map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setChannels(ch)}
                        className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                          channels === ch
                            ? 'bg-[#0066cc] text-white border-[#0066cc]'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {ch === 'both' ? 'In-App + Email' : ch === 'in_app' ? 'In-App seul' : 'Email seul'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Intitulé bouton d'action :
                    </label>
                    <input
                      type="text"
                      value={actionLabel}
                      onChange={(e) => setActionLabel(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Lien d'action (Onglet / URL) :
                    </label>
                    <input
                      type="text"
                      value={actionUrl}
                      onChange={(e) => setActionUrl(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Scheduling Options */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                <span className="text-xs font-bold text-slate-800 block">Planification de l'envoi :</span>
                <div className="flex items-center gap-4 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="schedule"
                      checked={scheduleType === 'immediate'}
                      onChange={() => setScheduleType('immediate')}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800">Expédier immédiatement</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="schedule"
                      checked={scheduleType === 'scheduled'}
                      onChange={() => setScheduleType('scheduled')}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800">Programmer à une date ultérieure</span>
                  </label>
                </div>

                {scheduleType === 'scheduled' && (
                  <div className="pt-1 max-w-xs">
                    <input
                      type="datetime-local"
                      required
                      value={scheduledDateTime}
                      onChange={(e) => setScheduledDateTime(e.target.value)}
                      className="w-full p-2 bg-white border border-slate-300 rounded-xl text-xs font-medium"
                    />
                  </div>
                )}
              </div>

            </form>
          )}

          {/* In-App Notification Preview */}
          {previewTab === 'in_app_preview' && (
            <div className="p-6 bg-slate-100 rounded-2xl flex flex-col items-center justify-center space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Aperçu du rendu in-app pour l'utilisateur
              </span>
              <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-300 shadow-md p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                    {category.toUpperCase()}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">À l'instant</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{title || 'Titre de l\'annonce...'}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{message || 'Contenu détaillé du message de notification...'}</p>
                {actionLabel && (
                  <button type="button" className="px-3 py-1.5 rounded-lg bg-[#0066cc] text-white text-xs font-bold flex items-center gap-1 shadow-xs">
                    <span>{actionLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Email Preview */}
          {previewTab === 'email_preview' && (
            <div className="p-4 bg-slate-100 rounded-2xl flex flex-col items-center justify-center space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Aperçu de l'email HTML formaté
              </span>
              <div className="w-full max-w-md bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden text-slate-900">
                <div className="bg-[#05182d] p-4 text-white flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-[#00b4d8] flex items-center justify-center text-[10px] font-bold">FP</div>
                  <span className="font-bold text-xs">FORMULAPRO® Notification Officielle</span>
                </div>
                <div className="p-5 space-y-3 text-xs">
                  <h3 className="font-bold text-sm text-slate-900">{title || 'Titre de l\'annonce'}</h3>
                  <p className="text-slate-600 leading-relaxed">{message || 'Corps du message électronique...'}</p>
                  {actionLabel && (
                    <div className="pt-2 text-center">
                      <span className="inline-block px-4 py-2 rounded-lg bg-[#0066cc] text-white font-bold text-xs shadow-xs">
                        {actionLabel}
                      </span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-slate-100 text-[10px] text-slate-400 text-center">
                    FORMULAPRO® Technopark Casablanca &bull; Cet e-mail est expédié aux abonnés concernés.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Users className="w-4 h-4 text-slate-400" />
            <span>Portée : <strong>{recipientCount} destinataires</strong></span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              form="announcement-form"
              className="px-5 py-2 rounded-xl bg-[#0066cc] hover:bg-[#0055aa] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{scheduleType === 'immediate' ? 'Diffuser maintenant' : 'Programmer l\'envoi'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
