import React, { useState, useEffect, useMemo } from 'react';
import {
  Bell,
  BellRing,
  CheckCheck,
  Clock,
  ShieldAlert,
  Megaphone,
  Vote,
  UserCheck,
  AlertCircle,
  Calendar,
  Sparkles,
  RefreshCw,
  ChevronRight,
  Volume2,
  Check,
  Radio,
  Plus,
  Trash2,
  Music,
  MessageSquare,
  X,
} from 'lucide-react';
import {
  markNotificationAsRead,
  deleteNotification,
  clearAllNotifications,
  createReminder,
  deleteReminder,
  clearAllReminders,
} from '../services/mandaliService.ts';
import {
  getUpcoming24hItems,
  checkAndSendAutomatedReminders,
  requestBrowserNotificationPermission,
  Upcoming24hItem,
} from '../services/reminderService.ts';
import { dispatchDevicePopup } from '../components/DeviceNotificationPopup.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { EmptyState } from '../components/EmptyState.tsx';
import type { NotificationItem, Poll, Announcement, ReminderItem } from '../types.ts';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  reminders?: ReminderItem[];
  polls?: Poll[];
  announcements?: Announcement[];
  onNavigate: (view: string) => void;
  onOpenAuth?: () => void;
}

type FilterType = 'all' | 'reminder' | 'cultural' | 'poll' | 'announcement' | 'membership' | 'emergency';

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications = [],
  reminders = [],
  polls = [],
  announcements = [],
  onNavigate,
}) => {
  const { currentUser } = useAuth();
  const { tr } = useLanguage();

  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);
  const [browserPermission, setBrowserPermission] = useState<NotificationPermission>('default');
  const [upcomingItems, setUpcomingItems] = useState<Upcoming24hItem[]>([]);

  // Optimistic local state for Reminders and Deleted Notifications/Reminders
  const [localReminders, setLocalReminders] = useState<ReminderItem[]>(() => {
    try {
      const saved = localStorage.getItem('gmm_local_reminders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [deletedReminderIds, setDeletedReminderIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gmm_deleted_reminders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [deletedNotificationIds, setDeletedNotificationIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gmm_deleted_notifications');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [readNotificationIds, setReadNotificationIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gmm_read_notifications');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Custom Reminder Modal State
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [remTitle, setRemTitle] = useState('');
  const [remMessage, setRemMessage] = useState('');
  const [remCategory, setRemCategory] = useState<'Pooja' | 'Cultural' | 'Meeting' | 'Poll' | 'General'>('Cultural');
  const [remDateTime, setRemDateTime] = useState(() => {
    const d = new Date(Date.now() + 30 * 60 * 1000);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  });
  const [isSavingReminder, setIsSavingReminder] = useState(false);

  const saveLocalReminders = (updater: (prev: ReminderItem[]) => ReminderItem[]) => {
    setLocalReminders((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem('gmm_local_reminders', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const markReminderDeleted = (ids: string[]) => {
    setDeletedReminderIds((prev) => {
      const next = Array.from(new Set([...prev, ...ids]));
      try {
        localStorage.setItem('gmm_deleted_reminders', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const markNotifDeleted = (ids: string[]) => {
    setDeletedNotificationIds((prev) => {
      const next = Array.from(new Set([...prev, ...ids]));
      try {
        localStorage.setItem('gmm_deleted_notifications', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const markNotifReadLocal = (ids: string[]) => {
    setReadNotificationIds((prev) => {
      const next = Array.from(new Set([...prev, ...ids]));
      try {
        localStorage.setItem('gmm_read_notifications', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  // Visible reminders (merging Firestore + local optimistic - deleted)
  const visibleReminders = useMemo(() => {
    const deletedSet = new Set(deletedReminderIds);
    const map = new Map<string, ReminderItem>();
    reminders.forEach((r) => {
      if (!deletedSet.has(r.id)) {
        map.set(r.id, r);
      }
    });
    localReminders.forEach((lr) => {
      if (!deletedSet.has(lr.id)) {
        map.set(lr.id, lr);
      }
    });
    return Array.from(map.values()).sort(
      (a, b) => new Date(a.remindAt).getTime() - new Date(b.remindAt).getTime()
    );
  }, [reminders, localReminders, deletedReminderIds]);

  // Visible notifications (excluding deleted ones, applying local read state)
  const visibleNotifications = useMemo(() => {
    const deletedSet = new Set(deletedNotificationIds);
    const readSet = new Set(readNotificationIds);
    return notifications
      .filter((n) => !deletedSet.has(n.id))
      .map((n) => (readSet.has(n.id) ? { ...n, isRead: true } : n));
  }, [notifications, deletedNotificationIds, readNotificationIds]);

  // Check browser notification permission status
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setBrowserPermission(Notification.permission);
    }
  }, []);

  // Compute upcoming 24h items whenever polls or announcements change
  useEffect(() => {
    const items = getUpcoming24hItems(polls, announcements);
    setUpcomingItems(items);
  }, [polls, announcements]);

  const handleMarkAllRead = async () => {
    const unreadIds = visibleNotifications.filter((n) => !n.isRead).map((n) => n.id);
    if (unreadIds.length === 0) return;
    markNotifReadLocal(unreadIds);
    for (const id of unreadIds) {
      void markNotificationAsRead(id);
    }
  };

  const handleDeleteNotification = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    markNotifDeleted([id]);
    void deleteNotification(id);
  };

  const handleClearAllNotifications = async () => {
    const idsToClear =
      activeFilter === 'all'
        ? visibleNotifications.map((n) => n.id)
        : filteredNotifications.map((n) => n.id);
    if (idsToClear.length === 0) return;
    markNotifDeleted(idsToClear);
    setScanMessage(
      tr(
        'Cleared notifications!',
        'ಎಲ್ಲಾ ನೋಟಿಫಿಕೇಶನ್‌ಗಳನ್ನು ಅಳಿಸಲಾಗಿದೆ!'
      )
    );
    setTimeout(() => setScanMessage(null), 3500);
    void clearAllNotifications(idsToClear);
  };

  const handleDeleteReminder = async (id: string) => {
    markReminderDeleted([id]);
    saveLocalReminders((prev) => prev.filter((r) => r.id !== id));
    void deleteReminder(id);
  };

  const handleClearAllReminders = async () => {
    const ids = visibleReminders.map((r) => r.id);
    if (ids.length === 0) return;
    markReminderDeleted(ids);
    saveLocalReminders(() => []);
    setScanMessage(
      tr('Cleared all scheduled reminders!', 'ಎಲ್ಲಾ ಜ್ಞಾಪನೆಗಳನ್ನು ಅಳಿಸಲಾಗಿದೆ!')
    );
    setTimeout(() => setScanMessage(null), 3500);
    void clearAllReminders(ids);
  };

  const handleRunScan = async () => {
    setIsScanning(true);
    setScanMessage(null);
    try {
      const result = await checkAndSendAutomatedReminders(polls, announcements);
      const items = getUpcoming24hItems(polls, announcements);
      setUpcomingItems(items);

      if (result.sentCount > 0) {
        setScanMessage(`Dispatched ${result.sentCount} automated 24-hour reminder(s) to members!`);
      } else if (items.length > 0) {
        setScanMessage(`Automated check complete: All ${items.length} upcoming 24h deadline(s) have active reminders.`);
      } else {
        setScanMessage('Automated check complete: All scheduled reminders and device alerts are active.');
      }
    } catch (err: any) {
      setScanMessage(err.message || 'Scan completed.');
    } finally {
      setIsScanning(false);
      setTimeout(() => setScanMessage(null), 5000);
    }
  };

  const handleRequestPermission = async () => {
    const perm = await requestBrowserNotificationPermission();
    setBrowserPermission(perm);
    if (perm === 'granted') {
      dispatchDevicePopup({
        id: `perm_${Date.now()}`,
        category: 'reminder',
        badge: 'Device Notification Panel Active',
        title: '🔔 Device Notifications Enabled!',
        body: 'Alerts for announcements, new members, polls, cultural activities, messages & reminders will now appear in your device notification panel.',
        targetView: 'notifications',
        timestamp: new Date().toISOString(),
      });
    }
  };

  const handleSetQuickPreset = (minutesFromNow: number) => {
    const target = new Date(Date.now() + minutesFromNow * 60 * 1000);
    const localIso = new Date(target.getTime() - target.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);
    setRemDateTime(localIso);
  };

  const handleCreateReminderSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isSavingReminder) return;

    const finalTitle = remTitle.trim() || `${remCategory} Reminder`;
    const finalMessage =
      remMessage.trim() || `${remCategory} reminder for Ganesh Mitra Mandali (H. Hosahalli)`;
    const isoRemindAt = remDateTime
      ? new Date(remDateTime).toISOString()
      : new Date(Date.now() + 5 * 60 * 1000).toISOString();

    const actorUid = currentUser?.uid || 'member';
    const actorName = currentUser?.fullName || 'Mandali Member';

    setIsSavingReminder(true);

    const tempId = `rem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const newReminderPayload = {
      title: finalTitle,
      message: finalMessage,
      remindAt: isoRemindAt,
      category: remCategory,
      createdBy: actorUid,
      creatorName: actorName,
    };

    const optimisticReminder: ReminderItem = {
      id: tempId,
      ...newReminderPayload,
      isTriggered: false,
      createdAt: new Date().toISOString(),
    };

    saveLocalReminders((prev) => [optimisticReminder, ...prev]);
    setRemTitle('');
    setRemMessage('');
    setShowReminderModal(false);
    setIsSavingReminder(false);
    setScanMessage(
      tr(
        'Reminder scheduled! Notification will appear in the device notification panel at the scheduled time.',
        'ಜ್ಞಾಪನೆಯನ್ನು ನಿಗದಿಪಡಿಸಲಾಗಿದೆ! ನಿಗದಿತ ಸಮಯಕ್ಕೆ ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿ ಅಲರ್ಟ್ ಬರುತ್ತದೆ.'
      )
    );
    setTimeout(() => setScanMessage(null), 5000);

    void createReminder(newReminderPayload, actorUid, actorName)
      .then((firestoreId) => {
        if (firestoreId && firestoreId !== tempId) {
          saveLocalReminders((prev) =>
            prev.map((r) => (r.id === tempId ? { ...r, id: firestoreId } : r))
          );
        }
      })
      .catch(() => {
        // Keep local optimistic reminder if offline
      });
  };

  const handleTriggerInstantTestPopup = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission !== 'granted') {
      const perm = await requestBrowserNotificationPermission();
      setBrowserPermission(perm);
    }
    dispatchDevicePopup({
      id: `test_panel_${Date.now()}`,
      category: 'reminder',
      badge: 'Device Panel Alert',
      title: tr('🔔 Ganesh Mitra Mandali Reminder', '🔔 ಗಣೇಶ ಮಿತ್ರ ಮಂಡಳಿ ಜ್ಞಾಪನೆ'),
      body: tr(
        'Notifications are delivered directly to your device notification panel for Announcements, New Members, Polls, Cultural Activities, Messages & Reminders!',
        'ಪ್ರಕಟಣೆಗಳು, ಹೊಸ ಸದಸ್ಯರು, ಮತದಾನ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ಚಾಟ್ ಮತ್ತು ಜ್ಞಾಪನೆಗಳು ನಿಮ್ಮ ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿ ಬರುತ್ತವೆ!'
      ),
      targetView: 'cultural',
      timestamp: new Date().toISOString(),
    });
    setScanMessage(
      tr(
        'Test notification sent to your device notification panel!',
        'ಪರೀಕ್ಷಾ ನೋಟಿಫಿಕೇಶನ್ ನಿಮ್ಮ ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಪ್ಯಾನೆಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ!'
      )
    );
    setTimeout(() => setScanMessage(null), 4000);
  };

  const filteredNotifications = useMemo(() => {
    if (activeFilter === 'all') return visibleNotifications;
    return visibleNotifications.filter((n) => n.type === activeFilter);
  }, [visibleNotifications, activeFilter]);

  const reminderCount = visibleNotifications.filter((n) => n.type === 'reminder').length;
  const culturalCount = visibleNotifications.filter((n) => n.type === 'cultural').length;
  const pollCount = visibleNotifications.filter((n) => n.type === 'poll').length;
  const announcementCount = visibleNotifications.filter((n) => n.type === 'announcement').length;
  const membershipCount = visibleNotifications.filter((n) => n.type === 'membership').length;
  const emergencyCount = visibleNotifications.filter((n) => n.type === 'emergency').length;

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'reminder':
        return <BellRing className="w-5 h-5 text-amber-600 animate-bounce" />;
      case 'cultural':
        return <Music className="w-5 h-5 text-amber-600" />;
      case 'emergency':
        return <ShieldAlert className="w-5 h-5 text-red-600 animate-pulse" />;
      case 'announcement':
        return <Megaphone className="w-5 h-5 text-blue-600" />;
      case 'poll':
        return <Vote className="w-5 h-5 text-purple-600" />;
      case 'membership':
        return <UserCheck className="w-5 h-5 text-emerald-600" />;
      case 'message':
        return <MessageSquare className="w-5 h-5 text-teal-600" />;
      case 'issue':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      default:
        return <Bell className="w-5 h-5 text-amber-600" />;
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-black text-[var(--text-primary)] tracking-tight">
              {tr('Notifications & Reminders', 'ನೋಟಿಫಿಕೇಶನ್ ಮತ್ತು ಜ್ಞಾಪನೆಗಳು')}
            </h1>
            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
              <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
              {tr('Device Panel Alerts Active', 'ಡಿವೈಸ್ ನೋಟಿಫಿಕೇಶನ್ ಸಕ್ರಿಯ')}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            {tr(
              'Device notification panel alerts for announcements, new members, polls, cultural activities, chat messages & scheduled reminders.',
              'ಪ್ರಕಟಣೆಗಳು, ಹೊಸ ಸದಸ್ಯರು, ಮತದಾನ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ಚಾಟ್ ಸಂದೇಶಗಳು ಮತ್ತು ಜ್ಞಾಪನೆಗಳ ನೇರ ಅಲರ್ಟ್ ಕೇಂದ್ರ.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowReminderModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{tr('+ Add Reminder', '+ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ')}</span>
          </button>

          {visibleNotifications.some((n) => !n.isRead) && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-bold transition cursor-pointer"
            >
              <CheckCheck className="w-4 h-4" />
              <span>{tr('Mark all read', 'ಎಲ್ಲಾ ಓದಲಾಗಿದೆ')}</span>
            </button>
          )}

          {visibleNotifications.length > 0 && (
            <button
              type="button"
              onClick={handleClearAllNotifications}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white border border-red-500/30 text-xs font-extrabold transition cursor-pointer"
              title={tr('Clear All Notifications', 'ಎಲ್ಲಾ ನೋಟಿಫಿಕೇಶನ್ ಅಳಿಸಿ')}
            >
              <Trash2 className="w-4 h-4" />
              <span>{tr('Clear Notifications', 'ನೋಟಿಫಿಕೇಶನ್ ಅಳಿಸಿ')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Scheduled Reminders & Live Popup Engine Hub Card */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-red-500/10 border border-amber-300/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-xs shrink-0">
              <Clock className="w-6 h-6 stroke-[2.3]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {tr('Scheduled Reminders & Device Alert Hub', 'ನಿಗದಿತ ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಅಲರ್ಟ್ ಕೇಂದ್ರ')}
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase rounded bg-emerald-100 text-emerald-800">
                  {tr('Real-Time', 'ನೇರ ಅಲರ್ಟ್')}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {tr(
                  'Set custom reminders for Pooja, Cultural Activities, Meetings, or Polls. Alerts appear in your device notification panel.',
                  'ಪೂಜೆ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ಸಭೆ ಅಥವಾ ಮತದಾನಕ್ಕಾಗಿ ಜ್ಞಾಪನೆಗಳನ್ನು ಸೇರಿಸಿ.'
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowReminderModal(true)}
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold flex items-center gap-1.5 shrink-0 self-start sm:self-auto shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{tr('Schedule Reminder', 'ಹೊಸ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ')}</span>
          </button>
        </div>

        {/* Status Feedback Message */}
        {scanMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{scanMessage}</span>
          </div>
        )}

        {/* Active Custom Reminders List */}
        <div className="space-y-2 pt-2 border-t border-amber-200/60">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-primary)]">
            <span className="flex items-center gap-1.5">
              <BellRing className="w-3.5 h-3.5 text-red-600" />
              <span>
                {tr('Custom Scheduled Reminders', 'ನಿಗದಿತ ಜ್ಞಾಪನೆಗಳ ಪಟ್ಟಿ')} ({visibleReminders.length})
              </span>
            </span>

            {visibleReminders.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllReminders}
                className="px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>{tr('Clear All Reminders', 'ಎಲ್ಲಾ ಜ್ಞಾಪನೆ ಅಳಿಸಿ')}</span>
              </button>
            )}
          </div>

          {visibleReminders.length === 0 ? (
            <div className="p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] text-center">
              <p className="text-xs text-[var(--text-secondary)] font-medium">
                {tr(
                  'No custom reminders scheduled yet. Click "+ Add Reminder" to set a reminder for any cultural program or pooja!',
                  'ಇನ್ನೂ ಯಾವುದೇ ಜ್ಞಾಪನೆಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ. ಹೊಸ ಜ್ಞಾಪನೆ ಸೇರಿಸಲು "+ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ" ಬಟನ್ ಒತ್ತಿ!'
                )}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {visibleReminders.map((rem) => {
                const isPast = new Date(rem.remindAt).getTime() <= Date.now();
                return (
                  <div
                    key={rem.id}
                    className="p-3 bg-[var(--bg-surface)] rounded-2xl border border-amber-200 dark:border-amber-800/60 shadow-2xs flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                          {rem.category}
                        </span>
                        <span
                          className={`text-[10px] font-bold ${
                            rem.isTriggered || isPast ? 'text-emerald-600' : 'text-red-600'
                          }`}
                        >
                          {rem.isTriggered || isPast
                            ? tr('✓ Alert Dispatched', '✓ ಅಲರ್ಟ್ ಕಳುಹಿಸಲಾಗಿದೆ')
                            : `⏰ ${new Date(rem.remindAt).toLocaleString([], {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}`}
                        </span>
                      </div>
                      <h4 className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                        {rem.title}
                      </h4>
                      <p className="text-[11px] text-[var(--text-secondary)] line-clamp-1">
                        {rem.message}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          dispatchDevicePopup({
                            id: `rem_manual_${rem.id}_${Date.now()}`,
                            category: 'reminder',
                            badge: `${rem.category} Reminder`,
                            title: `🔔 ${rem.title}`,
                            body: rem.message,
                            targetView: rem.category === 'Cultural' ? 'cultural' : 'notifications',
                            timestamp: new Date().toISOString(),
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-bold transition cursor-pointer"
                        title="Send to device notification panel now"
                      >
                        {tr('Notify', 'ನೋಟಿಫೈ')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteReminder(rem.id)}
                        className="px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                        title="Delete reminder"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{tr('Delete', 'ಅಳಿಸಿ')}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Upcoming 24-Hour Windows List */}
        {upcomingItems.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-amber-200/60">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--text-primary)]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Upcoming 24-Hour Deadlines ({upcomingItems.length})</span>
              </span>
            </div>
            <div className="space-y-2">
              {upcomingItems.map((item) => (
                <div
                  key={`${item.type}_${item.id}`}
                  className="p-3 bg-[var(--bg-surface)] rounded-2xl border border-amber-200 shadow-2xs flex items-center justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[var(--text-primary)] truncate">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      In {item.hoursRemaining}h {item.minutesRemaining}m
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate(item.type === 'poll' ? 'discussions' : 'announcements')}
                    className="px-2.5 py-1 text-xs font-bold rounded-xl bg-amber-100 text-amber-950"
                  >
                    {tr('View', 'ನೋಡಿ')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Engine Controls / Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-200/60">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleTriggerInstantTestPopup}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow-2xs active:scale-95 cursor-pointer"
            >
              <BellRing className="w-3.5 h-3.5" />
              <span>{tr('Test Device Notification', 'ಡಿವೈಸ್ ನೋಟಿಫಿಕೇಶನ್ ಪರೀಕ್ಷಿಸಿ')}</span>
            </button>

            <button
              onClick={handleRunScan}
              disabled={isScanning}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] hover:bg-amber-50 text-[var(--text-primary)] border border-[var(--border-default)] text-xs font-bold transition shadow-2xs active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin text-amber-600' : ''}`} />
              <span>{isScanning ? 'Scanning...' : tr('Check Reminders', 'ಜ್ಞಾಪನೆ ಪರಿಶೀಲಿಸಿ')}</span>
            </button>
          </div>

          {/* Browser / Device Alert Permission Button */}
          {browserPermission !== 'granted' ? (
            <button
              onClick={handleRequestPermission}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition shadow-xs active:scale-95 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{tr('Enable Device Notifications', 'ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಆನ್ ಮಾಡಿ')}</span>
            </button>
          ) : (
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>{tr('Device Notifications Enabled', 'ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಸಕ್ರಿಯ')}</span>
            </div>
          )}
        </div>
      </div>

      {/* Filter Tabs + Clear Button Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1 border-b border-[var(--border-default)]">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 chat-scroll">
          {[
            { id: 'all', label: `${tr('All', 'ಎಲ್ಲಾ')} (${visibleNotifications.length})` },
            { id: 'reminder', label: `⏰ ${tr('Reminders', 'ಜ್ಞಾಪನೆಗಳು')} (${reminderCount})` },
            { id: 'cultural', label: `🎭 ${tr('Culturals', 'ಸಾಂಸ್ಕೃತಿಕ')} (${culturalCount})` },
            { id: 'announcement', label: `📢 ${tr('Notices', 'ಪ್ರಕಟಣೆಗಳು')} (${announcementCount})` },
            { id: 'poll', label: `📊 ${tr('Polls', 'ಮತದಾನ')} (${pollCount})` },
            { id: 'membership', label: `🎉 ${tr('Members', 'ಸದಸ್ಯರು')} (${membershipCount})` },
            { id: 'emergency', label: `🚨 ${tr('Emergency', 'ತುರ್ತು')} (${emergencyCount})` },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as FilterType)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-red-700 text-white shadow-xs'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-default)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filteredNotifications.length > 0 && (
          <button
            type="button"
            onClick={handleClearAllNotifications}
            className="px-3 py-1.5 rounded-xl bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white border border-red-500/30 text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 self-end sm:self-auto transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{tr('Clear All', 'ಎಲ್ಲಾ ಅಳಿಸಿ')}</span>
          </button>
        )}
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={tr('No notifications in this category yet.', 'ಈ ವಿಭಾಗದಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ನೋಟಿಫಿಕೇಶನ್ ಇಲ್ಲ.')}
          description={tr(
            'New announcements, member joins, polls, cultural activities, chat messages, and scheduled reminders will appear here and in your device notification panel.',
            'ಹೊಸ ಪ್ರಕಟಣೆಗಳು, ಸದಸ್ಯರು, ಮತದಾನ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಜ್ಞಾಪನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.'
          )}
          className="my-8"
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((n) => {
            const isReminder = n.type === 'reminder';

            return (
              <div
                key={n.id}
                onClick={() => {
                  if (!n.isRead) {
                    markNotifReadLocal([n.id]);
                    void markNotificationAsRead(n.id);
                  }
                  if (n.link) onNavigate(n.link);
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  isReminder
                    ? n.isRead
                      ? 'bg-[var(--bg-surface)] border-amber-200 hover:border-amber-400 shadow-2xs'
                      : 'bg-gradient-to-r from-amber-50/90 to-orange-50/70 dark:from-amber-950/40 dark:to-orange-950/30 border-amber-400 shadow-xs'
                    : n.isRead
                    ? 'bg-[var(--bg-surface)] border-[var(--border-card)] shadow-2xs'
                    : 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-300 shadow-xs'
                }`}
              >
                <div className="p-2.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface-muted)] shrink-0 mt-0.5">
                  {getIcon(n.type)}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      {isReminder && (
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-500 text-white tracking-wider">
                          {tr('Reminder', 'ಜ್ಞಾಪನೆ')}
                        </span>
                      )}
                      {n.type === 'cultural' && (
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-red-600 text-white tracking-wider">
                          {tr('Cultural', 'ಸಾಂಸ್ಕೃತಿಕ')}
                        </span>
                      )}
                      <h3 className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                        {n.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {!n.isRead && (
                        <span className="w-2.5 h-2.5 rounded-full bg-red-600 shrink-0 ring-2 ring-white" />
                      )}
                      <button
                        type="button"
                        onClick={(e) => handleDeleteNotification(n.id, e)}
                        className="px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                        title={tr('Delete Notification', 'ನೋಟಿಫಿಕೇಶನ್ ಅಳಿಸಿ')}
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>{tr('Delete', 'ಅಳಿಸಿ')}</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {n.message}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1 text-[10px] text-[var(--text-muted)] tabular-nums">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(n.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}{' '}
                      at {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>

                    {n.link && (
                      <span className="text-red-600 dark:text-red-400 font-bold hover:underline flex items-center gap-0.5">
                        <span>{tr('Open', 'ತೆರೆಯಿರಿ')}</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= ADD CUSTOM REMINDER MODAL ================= */}
      {showReminderModal && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-md w-full p-5 sm:p-6 border border-[var(--border-default)] shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500 text-white">
                  <BellRing className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold">
                    {tr('Schedule Community Reminder', 'ಹೊಸ ಜ್ಞಾಪನೆ ನಿಗದಿಪಡಿಸಿ')}
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {tr('Sends alert to device notification panel at scheduled time', 'ನಿಗದಿತ ಸಮಯಕ್ಕೆ ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಪ್ಯಾನೆಲ್‌ಗೆ ಅಲರ್ಟ್ ಕಳುಹಿಸುತ್ತದೆ')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowReminderModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateReminderSubmit} noValidate className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {tr('Reminder Title', 'ಜ್ಞಾಪನೆಯ ಶೀರ್ಷಿಕೆ')}
                </label>
                <input
                  type="text"
                  value={remTitle}
                  onChange={(e) => setRemTitle(e.target.value)}
                  placeholder={tr(
                    'e.g., Evening Mahapooja, Cultural Dance Program, Committee Meeting',
                    'ಉದಾ: ಸಂಜೆಯ ಮಹಾಪೂಜೆ, ಸಾಂಸ್ಕೃತಿಕ ನೃತ್ಯ ಕಾರ್ಯಕ್ರಮ...'
                  )}
                  className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {tr('Category', 'ವಿಭಾಗ')}
                </label>
                <select
                  value={remCategory}
                  onChange={(e) => setRemCategory(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs font-semibold"
                >
                  <option value="Cultural">🎭 Cultural Activity / ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ</option>
                  <option value="Pooja">🕉️ Pooja & Aarti / ಪೂಜೆ ಮತ್ತು ಆರತಿ</option>
                  <option value="Meeting">👥 Committee Meeting / ಮಂಡಳಿ ಸಭೆ</option>
                  <option value="Poll">📊 Poll & Decision / ಮತದಾನ</option>
                  <option value="General">🔔 General Reminder / ಸಾಮಾನ್ಯ ಜ್ಞಾಪನೆ</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {tr('Reminder Date & Time', 'ಜ್ಞಾಪನೆಯ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ')}
                </label>
                <input
                  type="datetime-local"
                  value={remDateTime}
                  onChange={(e) => setRemDateTime(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                />
                <div className="flex items-center gap-1.5 flex-wrap mt-2">
                  <button
                    type="button"
                    onClick={() => handleSetQuickPreset(0.15)}
                    className="px-2 py-1 rounded-lg bg-amber-100 text-amber-900 text-[10px] font-bold hover:bg-amber-200 cursor-pointer"
                  >
                    ⚡ {tr('In 10 Sec (Test)', '10 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetQuickPreset(5)}
                    className="px-2 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] text-[10px] font-semibold hover:bg-slate-200 cursor-pointer"
                  >
                    +5 Min
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetQuickPreset(30)}
                    className="px-2 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] text-[10px] font-semibold hover:bg-slate-200 cursor-pointer"
                  >
                    +30 Min
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetQuickPreset(60)}
                    className="px-2 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] text-[10px] font-semibold hover:bg-slate-200 cursor-pointer"
                  >
                    +1 Hour
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {tr('Reminder Message / Details', 'ಜ್ಞಾಪನೆಯ ಸಂದೇಶ / ವಿವರ')}
                </label>
                <textarea
                  value={remMessage}
                  onChange={(e) => setRemMessage(e.target.value)}
                  rows={2}
                  placeholder={tr(
                    'All members and villagers are requested to gather at the Mandapa...',
                    'ಎಲ್ಲಾ ಸದಸ್ಯರು ಮತ್ತು ಗ್ರಾಮಸ್ಥರು ಮಂಟಪದ ಬಳಿ ಸೇರಲು ವಿನಂತಿ...'
                  )}
                  className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReminderModal(false)}
                  className="px-4 py-2 rounded-xl border border-[var(--border-default)] text-xs font-semibold cursor-pointer"
                >
                  {tr('Cancel', 'ರದ್ದುಮಾಡಿ')}
                </button>
                <button
                  type="submit"
                  disabled={isSavingReminder}
                  onClick={() => handleCreateReminderSubmit()}
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  {isSavingReminder
                    ? tr('Scheduling...', 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...')
                    : tr('Set Reminder & Notify', 'ಜ್ಞಾಪನೆ ಹೊಂದಿಸಿ')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
