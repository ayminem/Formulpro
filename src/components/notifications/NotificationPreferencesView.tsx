import React, { useState } from 'react';
import { 
  Bell, 
  Mail, 
  ShieldAlert, 
  CreditCard, 
  FlaskConical, 
  Layers, 
  Activity, 
  Server, 
  Lock, 
  Check, 
  Save, 
  Moon, 
  Clock, 
  Sparkles,
  Info
} from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { NotificationCategory, DeliveryChannel, NotificationFrequency } from '../../types/notification';
import { Sector } from '../../types';

interface NotificationPreferencesViewProps {
  sectors?: Sector[];
}

export const NotificationPreferencesView: React.FC<NotificationPreferencesViewProps> = ({
  sectors = []
}) => {
  const { preferences, updatePreferences } = useNotifications();
  const [localPrefs, setLocalPrefs] = useState(preferences);
  const [showSavedToast, setShowSavedToast] = useState(false);

  const categories: {
    key: NotificationCategory;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    mandatory?: boolean;
  }[] = [
    {
      key: 'account_security',
      title: 'Compte & Sécurité',
      description: 'Tentatives de connexion suspectes, réinitialisation de mot de passe, audits de sécurité critique.',
      icon: ShieldAlert,
      mandatory: true
    },
    {
      key: 'subscription_billing',
      title: 'Abonnement & Facturation',
      description: 'Factures, avis d\'échéance, échecs de paiement, renouvellements et gestion des forfaits.',
      icon: CreditCard,
      mandatory: false
    },
    {
      key: 'content_publishing',
      title: 'Publications de Contenu',
      description: 'Nouvelles formulations certifiées, guides de fabrication industriels, mises à jour des fiches techniques.',
      icon: FlaskConical,
      mandatory: false
    },
    {
      key: 'expert_review',
      title: 'Validation & Revues Expertes',
      description: 'Attribution de dossiers d\'expertise, retours du comité scientifique, demandes de correction technique.',
      icon: Layers,
      mandatory: false
    },
    {
      key: 'personal_activity',
      title: 'Activité Personnelle & Rappels',
      description: 'Exports de dossiers PDF terminés, favoris actualisés, rappels de calculs enregistrés.',
      icon: Activity,
      mandatory: false
    },
    {
      key: 'system_platform',
      title: 'Plateforme & Infrastructure',
      description: 'Maintenances planifiées, rétablissements de service, annonces de nouvelles fonctionnalités SaaS.',
      icon: Server,
      mandatory: false
    }
  ];

  const handleChannelChange = (cat: NotificationCategory, channel: DeliveryChannel) => {
    // If mandatory, enforce at least email
    if (cat === 'account_security' && channel === 'in_app') {
      return;
    }
    setLocalPrefs(prev => ({
      ...prev,
      channels: {
        ...prev.channels,
        [cat]: channel
      }
    }));
  };

  const handleFrequencyChange = (cat: NotificationCategory, freq: NotificationFrequency) => {
    setLocalPrefs(prev => ({
      ...prev,
      frequencies: {
        ...prev.frequencies,
        [cat]: freq
      }
    }));
  };

  const handleToggleSector = (sectorId: string) => {
    setLocalPrefs(prev => {
      const exists = prev.followedSectorIds.includes(sectorId);
      const newIds = exists
        ? prev.followedSectorIds.filter(id => id !== sectorId)
        : [...prev.followedSectorIds, sectorId];
      return {
        ...prev,
        followedSectorIds: newIds
      };
    });
  };

  const handleSave = () => {
    updatePreferences(localPrefs);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3500);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Intro Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Centre de Préférences de Notification
          </h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-2xl">
            Configurez vos canaux de distribution (In-App et E-mail) ainsi que la fréquence des alertes. Les notifications de sécurité et d'incident critique restent obligatoires par courriel conformément aux règles de gouvernance industrielle.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0055aa] text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all shrink-0 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Enregistrer mes préférences</span>
        </button>
      </div>

      {showSavedToast && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Vos préférences de notification ont été mises à jour avec succès.</span>
        </div>
      )}

      {/* Category Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:px-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-black uppercase text-slate-700 tracking-wider">
            Matrice des Canaux par Catégorie
          </span>
          <span className="text-[11px] text-slate-500">6 catégories configurables</span>
        </div>

        <div className="divide-y divide-slate-200">
          {categories.map(cat => {
            const Icon = cat.icon;
            const currentChannel = localPrefs.channels[cat.key];
            const currentFreq = localPrefs.frequencies[cat.key];

            return (
              <div key={cat.key} className="p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                
                {/* Category Info */}
                <div className="flex items-start gap-3 max-w-md">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0066cc] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{cat.title}</h4>
                      {cat.mandatory && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                          <Lock className="w-2.5 h-2.5" /> Requis
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Controls: Channel + Frequency */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:self-center">
                  {/* Channel Selector */}
                  <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
                    <button
                      type="button"
                      onClick={() => handleChannelChange(cat.key, 'in_app')}
                      disabled={cat.mandatory}
                      className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all ${
                        currentChannel === 'in_app'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      } ${cat.mandatory ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                      title={cat.mandatory ? 'Canal email obligatoire pour cette catégorie' : undefined}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>In-App</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleChannelChange(cat.key, 'email')}
                      className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all ${
                        currentChannel === 'email'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      } cursor-pointer`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>E-mail</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleChannelChange(cat.key, 'both')}
                      className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all ${
                        currentChannel === 'both'
                          ? 'bg-[#0066cc] text-white shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      } cursor-pointer`}
                    >
                      <span>Les deux</span>
                    </button>
                  </div>

                  {/* Frequency Selector */}
                  <select
                    value={currentFreq}
                    onChange={(e) => handleFrequencyChange(cat.key, e.target.value as NotificationFrequency)}
                    disabled={cat.mandatory}
                    className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="immediate">Instantané</option>
                    <option value="daily_digest">Récapitulatif quotidien</option>
                    <option value="weekly_digest">Récapitulatif hebdomadaire</option>
                    {!cat.mandatory && <option value="disabled">Désactivé</option>}
                  </select>

                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Followed Sectors Subscription Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-600" />
            <span>Abonnements aux Mises à Jour Sectorielles</span>
          </h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Recevez des alertes ciblées dès qu'une nouvelle formulation industrielle ou un guide technique est certifié dans les filières qui vous concernent directement.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-2">
          {sectors.slice(0, 8).map(sector => {
            const isFollowed = localPrefs.followedSectorIds.includes(sector.id);
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => handleToggleSector(sector.id)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  isFollowed
                    ? 'bg-blue-50/80 border-[#0066cc] text-[#0066cc]'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{sector.name}</span>
                {isFollowed && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiet Hours & Security Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Quiet hours */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Moon className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Plage de silence (Quiet Hours)</h4>
              <p className="text-[11px] text-slate-500">Suspendre les alertes non urgentes la nuit</p>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-700">Activer le mode silencieux nocturne</span>
            <input
              type="checkbox"
              checked={localPrefs.quietHoursEnabled}
              onChange={(e) => setLocalPrefs(prev => ({ ...prev, quietHoursEnabled: e.target.checked }))}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
            />
          </div>

          {localPrefs.quietHoursEnabled && (
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              <div>
                <label className="block text-slate-500 text-[11px] mb-1">Début (ex: 21h00)</label>
                <input
                  type="time"
                  value={localPrefs.quietHoursStart || '21:00'}
                  onChange={(e) => setLocalPrefs(prev => ({ ...prev, quietHoursStart: e.target.value }))}
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-slate-500 text-[11px] mb-1">Fin (ex: 07h00)</label>
                <input
                  type="time"
                  value={localPrefs.quietHoursEnd || '07:00'}
                  onChange={(e) => setLocalPrefs(prev => ({ ...prev, quietHoursEnd: e.target.value }))}
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>
          )}
        </div>

        {/* Email verification and deliverability */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Adresse de notification vérifiée</h4>
              <p className="text-[11px] text-slate-500">emissaouiaymane@gmail.com</p>
            </div>
          </div>

          <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Adresse email professionnelle validée et autorisée pour les avis de sécurité.</span>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Pour transférer vos notifications vers un alias d'équipe (ex: qualite@votre-usine.ma), mettez à jour votre compte dans les paramètres de profil.
          </p>
        </div>

      </div>

    </div>
  );
};
