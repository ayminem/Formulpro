import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { 
  NotificationItem, 
  UserNotificationPreferences, 
  NotificationCategory,
  NotificationPriority
} from '../types/notification';
import { 
  loadNotifications, 
  saveNotifications, 
  loadUserPreferences, 
  saveUserPreferences,
  appendAuditLog
} from '../utils/notificationStorage';

interface NotificationContextType {
  notifications: NotificationItem[];
  unreadCount: number;
  criticalCount: number;
  markAsRead: (id: string) => void;
  markAsUnread: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  addNotification: (item: Partial<NotificationItem> & { title: string; message: string; category: NotificationCategory; priority: NotificationPriority }) => NotificationItem;
  previewEmailItem: NotificationItem | null;
  setPreviewEmailItem: (item: NotificationItem | null) => void;
  activeToast: NotificationItem | null;
  dismissToast: () => void;
  preferences: UserNotificationPreferences;
  updatePreferences: (newPrefs: UserNotificationPreferences) => void;
  triggerSimulationEvent: (simulationKey: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [preferences, setPreferences] = useState<UserNotificationPreferences>(loadUserPreferences());
  const [previewEmailItem, setPreviewEmailItem] = useState<NotificationItem | null>(null);
  const [activeToast, setActiveToast] = useState<NotificationItem | null>(null);

  // Load notifications from local storage on mount
  useEffect(() => {
    const loaded = loadNotifications();
    setNotifications(loaded);
  }, []);

  // Save notifications whenever they change
  const updateNotificationsState = useCallback((newItems: NotificationItem[]) => {
    setNotifications(newItems);
    saveNotifications(newItems);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = notifications.filter(n => !n.read && n.priority === 'critical').length;

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, read: true, readAt: new Date().toISOString(), deliveryStatus: 'read' as const } : n);
      saveNotifications(updated);
      return updated;
    });

    appendAuditLog({
      notificationId: id,
      event: 'READ',
      recipient: 'Utilisateur connecté',
      channel: 'in_app',
      status: 'success',
      details: 'Notification marquée comme lue par l\'utilisateur.'
    });
  }, []);

  const markAsUnread = useCallback((id: string) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, read: false, readAt: undefined, deliveryStatus: 'delivered' as const } : n);
      saveNotifications(updated);
      return updated;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => {
      const updated = prev.map(n => ({ ...n, read: true, readAt: new Date().toISOString(), deliveryStatus: 'read' as const }));
      saveNotifications(updated);
      return updated;
    });

    appendAuditLog({
      notificationId: 'bulk-read',
      event: 'READ',
      recipient: 'Utilisateur connecté',
      channel: 'in_app',
      status: 'success',
      details: 'Toutes les notifications non lues ont été marquées comme lues.'
    });
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setNotifications(prev => {
      const updated = prev.filter(n => n.id !== id);
      saveNotifications(updated);
      return updated;
    });

    appendAuditLog({
      notificationId: id,
      event: 'DISMISSED',
      recipient: 'Utilisateur connecté',
      channel: 'in_app',
      status: 'success',
      details: 'Notification supprimée de la boîte de réception.'
    });
  }, []);

  const addNotification = useCallback((data: Partial<NotificationItem> & { title: string; message: string; category: NotificationCategory; priority: NotificationPriority }): NotificationItem => {
    const newItem: NotificationItem = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title: data.title,
      message: data.message,
      category: data.category,
      priority: data.priority,
      channels: data.channels || ['in_app', 'email'],
      deliveryStatus: 'delivered',
      createdAt: new Date().toISOString(),
      read: false,
      relatedResource: data.relatedResource,
      action: data.action,
      emailSubject: data.emailSubject || data.title,
      recipientEmail: data.recipientEmail || 'emissaouiaymane@gmail.com',
      recipientName: data.recipientName || 'Aymane E.',
      origin: data.origin || 'automated_system'
    };

    setNotifications(prev => {
      const updated = [newItem, ...prev];
      saveNotifications(updated);
      return updated;
    });

    // Check preferences: show in-app toast if channel enabled
    const channelPref = preferences.channels[data.category] || 'both';
    if (channelPref === 'in_app' || channelPref === 'both') {
      setActiveToast(newItem);
    }

    // Audit logs
    appendAuditLog({
      notificationId: newItem.id,
      event: 'CREATED',
      recipient: newItem.recipientEmail || 'Utilisateur',
      channel: 'in_app',
      status: 'success',
      details: `Événement ${newItem.category} déclenché (${newItem.priority}).`
    });

    if (newItem.channels.includes('email')) {
      appendAuditLog({
        notificationId: newItem.id,
        event: 'DELIVERED',
        recipient: newItem.recipientEmail || 'emissaouiaymane@gmail.com',
        channel: 'email',
        status: 'success',
        details: `Email "${newItem.emailSubject}" transmis au relais SMTP.`
      });
    }

    return newItem;
  }, [preferences]);

  const updatePreferences = useCallback((newPrefs: UserNotificationPreferences) => {
    setPreferences(newPrefs);
    saveUserPreferences(newPrefs);
  }, []);

  const dismissToast = useCallback(() => {
    setActiveToast(null);
  }, []);

  // Live simulation event triggers for demonstration & testing
  const triggerSimulationEvent = useCallback((simulationKey: string) => {
    switch (simulationKey) {
      case 'new_formulation':
        addNotification({
          title: 'Nouvelle formulation : Sauce Barbecue Smoky Chef',
          message: 'Une nouvelle formule standardisée (FP-SAU-003) vient d\'être validée et ajoutée au secteur Sauces & Condiments avec barème d\'émulsification.',
          category: 'content_publishing',
          priority: 'informational',
          channels: ['in_app', 'email'],
          emailSubject: 'Nouvelle formulation certifiée : Sauce Barbecue Smoky Chef',
          relatedResource: {
            type: 'formulation',
            id: 'sau-001',
            code: 'FP-SAU-003',
            title: 'Sauce Barbecue Smoky Chef'
          },
          action: {
            label: 'Consulter la formule',
            targetTab: 'formulations',
            targetId: 'sau-001'
          }
        });
        break;

      case 'payment_failed':
        addNotification({
          title: 'Échec de prélèvement bancaire (Incident facturation)',
          message: 'Le prélèvement mensuel de 950 DH sur la carte expirant en 09/26 a échoué (Code: INSUFFICIENT_FUNDS). Veuillez régulariser sous 48h.',
          category: 'subscription_billing',
          priority: 'critical',
          channels: ['in_app', 'email'],
          emailSubject: 'URGENT : Problème de prélèvement FORMULAPRO®',
          action: {
            label: 'Mettre à jour le moyen de paiement',
            targetTab: 'subscription'
          }
        });
        break;

      case 'review_assigned':
        addNotification({
          title: 'Examen technique assigné : Nectar d\'Orange Pulpé',
          message: 'Le dossier scientifique FP-BEV-002 vous a été assigné pour audit du barème thermique flash (95°C / 15 sec) et du ratio Brix/Acidité.',
          category: 'expert_review',
          priority: 'important',
          channels: ['in_app', 'email'],
          emailSubject: 'Attribution d\'expertise technique FORMULAPRO®',
          action: {
            label: 'Examiner le dossier',
            targetTab: 'publishing'
          }
        });
        break;

      case 'security_alert':
        addNotification({
          title: 'Alerte de sécurité critique : Connexion depuis un nouvel appareil',
          message: 'Connexion détectée sur Chrome / MacOS depuis Rabat, Maroc (IP 105.158.32.19). Confirmez l\'authenticité de cette session.',
          category: 'account_security',
          priority: 'critical',
          channels: ['in_app', 'email'],
          emailSubject: 'URGENT : Détection d\'une nouvelle connexion à votre compte',
          action: {
            label: 'Sécuriser mon compte',
            targetTab: 'settings'
          }
        });
        break;

      case 'pdf_export_ready':
        addNotification({
          title: 'Exportation de dossier technique PDF terminée',
          message: 'Le dossier complet de formulation (Fiche technique, seuils HACCP, calculs stœchiométriques) est prêt au téléchargement.',
          category: 'personal_activity',
          priority: 'informational',
          channels: ['in_app'],
          action: {
            label: 'Voir les documents',
            targetTab: 'documents'
          }
        });
        break;

      case 'system_maintenance':
        addNotification({
          title: 'Avis de maintenance serveur planifiée',
          message: 'Une opération de maintenance préventive de la base de données nutritionnelle aura lieu le dimanche 27 Septembre de 03h00 à 04h30 GMT.',
          category: 'system_platform',
          priority: 'informational',
          channels: ['in_app', 'email'],
          emailSubject: 'Avis de maintenance technique FORMULAPRO®',
          action: {
            label: 'Consulter l\'état des services',
            targetTab: 'support'
          }
        });
        break;

      default:
        addNotification({
          title: 'Notification de test de la plateforme',
          message: 'Ceci est une notification de test envoyée par le simulateur d\'événements FORMULAPRO®.',
          category: 'system_platform',
          priority: 'informational',
          channels: ['in_app']
        });
    }
  }, [addNotification]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        criticalCount,
        markAsRead,
        markAsUnread,
        markAllAsRead,
        deleteNotification,
        addNotification,
        previewEmailItem,
        setPreviewEmailItem,
        activeToast,
        dismissToast,
        preferences,
        updatePreferences,
        triggerSimulationEvent
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
