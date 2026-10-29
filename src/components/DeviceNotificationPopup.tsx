import React, { useEffect, useRef } from 'react';
import { triggerBrowserNotification } from '../services/reminderService.ts';
import { markReminderTriggered, createNotification } from '../services/mandaliService.ts';
import type {
  Announcement,
  MemberProfile,
  JoinRequest,
  Poll,
  CulturalProgram,
  ChatMessage,
  ReminderItem,
} from '../types.ts';

export interface DevicePopupItem {
  id: string;
  category: 'announcement' | 'member' | 'poll' | 'cultural' | 'message' | 'reminder';
  title: string;
  body: string;
  badge: string;
  targetView: string;
  timestamp: string;
}

interface DeviceNotificationPopupProps {
  announcements: Announcement[];
  members: MemberProfile[];
  joinRequests: JoinRequest[];
  polls: Poll[];
  culturalPrograms: CulturalProgram[];
  chatMessages: ChatMessage[];
  reminders: ReminderItem[];
  currentUserId?: string;
  onNavigate: (view: string) => void;
}

/**
 * Helper to dispatch a notification directly to the Device Notifications Panel (OS notification tray).
 * Never shows an in-app popup overlay.
 */
export function dispatchDevicePopup(item: DevicePopupItem) {
  triggerBrowserNotification(item.title, {
    body: item.body,
    icon: '/favicon.svg',
    badge: '/favicon.svg',
    tag: item.id,
    data: {
      targetView: item.targetView,
      category: item.category,
    },
  });
}

/**
 * Background listener that monitors live Firestore updates (announcements, new members,
 * polls, cultural programs, chat messages, and due reminders) and sends alerts ONLY
 * to the Device Notifications Panel (system notification shade).
 *
 * Strictly ignores all existing items when the user enters the app, and renders no in-app popup UI.
 */
export const DeviceNotificationPopup: React.FC<DeviceNotificationPopupProps> = ({
  announcements,
  members,
  joinRequests,
  polls,
  culturalPrograms,
  chatMessages,
  reminders,
  currentUserId,
  onNavigate,
}) => {
  // Timestamp when the user entered the app — any item created before or during boot is ignored
  const appEnterTimestamp = useRef<number>(Date.now());

  // Track seen IDs per collection so we never re-notify for the same document
  const seenAnnouncements = useRef<Set<string>>(new Set());
  const seenMembers = useRef<Set<string>>(new Set());
  const seenJoinRequests = useRef<Set<string>>(new Set());
  const seenPolls = useRef<Set<string>>(new Set());
  const seenCulturals = useRef<Set<string>>(new Set());
  const seenMessages = useRef<Set<string>>(new Set());
  const triggeredReminders = useRef<Set<string>>(new Set());

  // Track whether each collection has completed its initial load
  const initAnnouncements = useRef(false);
  const initMembers = useRef(false);
  const initJoinRequests = useRef(false);
  const initPolls = useRef(false);
  const initCulturals = useRef(false);
  const initMessages = useRef(false);

  // Listen for clicks on OS / Device Notification Panel alerts via Service Worker message
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    // Ensure service worker is registered for device panel notifications
    navigator.serviceWorker.register('/firebase-messaging-sw.js').catch(() => {});

    const handleSWMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'GMM_NAVIGATE' && event.data.targetView) {
        onNavigate(event.data.targetView);
      }
    };

    navigator.serviceWorker.addEventListener('message', handleSWMessage);
    return () => {
      navigator.serviceWorker.removeEventListener('message', handleSWMessage);
    };
  }, [onNavigate]);

  // Helper to check if a record was genuinely created AFTER the user entered the app
  const isCreatedAfterAppEntry = (isoDateString?: string): boolean => {
    if (!isoDateString) return false;
    const itemTime = new Date(isoDateString).getTime();
    if (isNaN(itemTime)) return false;
    // Allow 4 seconds grace window after mount so initial Firestore snapshot never fires popups
    return itemTime > appEnterTimestamp.current + 4000;
  };

  // 1. Watch Announcements
  useEffect(() => {
    if (announcements.length === 0) return;

    if (!initAnnouncements.current) {
      announcements.forEach((a) => seenAnnouncements.current.add(a.id));
      initAnnouncements.current = true;
      return;
    }

    announcements.forEach((a) => {
      if (!seenAnnouncements.current.has(a.id)) {
        seenAnnouncements.current.add(a.id);
        if (isCreatedAfterAppEntry(a.createdAt)) {
          dispatchDevicePopup({
            id: `ann_${a.id}`,
            category: 'announcement',
            badge: 'New Announcement',
            title: `📢 ${a.title}`,
            body: a.content,
            targetView: 'announcements',
            timestamp: a.createdAt || new Date().toISOString(),
          });
        }
      }
    });
  }, [announcements]);

  // 2. Watch Members (New Approved Members)
  useEffect(() => {
    if (members.length === 0) return;

    if (!initMembers.current) {
      members.forEach((m) => seenMembers.current.add(m.id));
      initMembers.current = true;
      return;
    }

    members.forEach((m) => {
      if (!seenMembers.current.has(m.id)) {
        seenMembers.current.add(m.id);
        if (isCreatedAfterAppEntry(m.joinedAt)) {
          dispatchDevicePopup({
            id: `mem_${m.id}`,
            category: 'member',
            badge: 'New Mandali Member',
            title: `🙏 Welcome ${m.fullName}!`,
            body: `${m.fullName} (${m.role === 'admin' ? 'Admin' : 'Member'}) joined Ganesh Mitra Mandali, H. Hosahalli.`,
            targetView: 'members',
            timestamp: m.joinedAt || new Date().toISOString(),
          });
        }
      }
    });
  }, [members]);

  // 2b. Watch Join Requests (New Member Applications)
  useEffect(() => {
    if (joinRequests.length === 0) return;

    if (!initJoinRequests.current) {
      joinRequests.forEach((r) => seenJoinRequests.current.add(r.id));
      initJoinRequests.current = true;
      return;
    }

    joinRequests.forEach((r) => {
      if (!seenJoinRequests.current.has(r.id)) {
        seenJoinRequests.current.add(r.id);
        if (r.status === 'pending' && isCreatedAfterAppEntry(r.createdAt)) {
          dispatchDevicePopup({
            id: `req_${r.id}`,
            category: 'member',
            badge: 'Membership Request',
            title: `👤 New Member Request: ${r.fullName}`,
            body: `${r.fullName} requested to join the Mandali (${r.villageAddress || 'H. Hosahalli'}).`,
            targetView: 'members',
            timestamp: r.createdAt || new Date().toISOString(),
          });
        }
      }
    });
  }, [joinRequests]);

  // 3. Watch Polls
  useEffect(() => {
    if (polls.length === 0) return;

    if (!initPolls.current) {
      polls.forEach((p) => seenPolls.current.add(p.id));
      initPolls.current = true;
      return;
    }

    polls.forEach((p) => {
      if (!seenPolls.current.has(p.id)) {
        seenPolls.current.add(p.id);
        if (isCreatedAfterAppEntry(p.createdAt)) {
          dispatchDevicePopup({
            id: `poll_${p.id}`,
            category: 'poll',
            badge: 'New Community Poll',
            title: `🗳️ Poll: ${p.question}`,
            body: `Started by ${p.authorName}. Tap to cast your vote!`,
            targetView: 'discussions',
            timestamp: p.createdAt || new Date().toISOString(),
          });
        }
      }
    });
  }, [polls]);

  // 4. Watch Cultural Programs
  useEffect(() => {
    if (culturalPrograms.length === 0) return;

    if (!initCulturals.current) {
      culturalPrograms.forEach((c) => seenCulturals.current.add(c.id));
      initCulturals.current = true;
      return;
    }

    culturalPrograms.forEach((c) => {
      if (!seenCulturals.current.has(c.id)) {
        seenCulturals.current.add(c.id);
        if (isCreatedAfterAppEntry(c.createdAt)) {
          dispatchDevicePopup({
            id: `cult_${c.id}`,
            category: 'cultural',
            badge: 'Cultural Activity Added',
            title: `🎭 ${c.title}`,
            body: `${c.scheduleDay} at ${c.scheduleTime} · ${c.venue} (Coordinator: ${c.coordinatorName})`,
            targetView: 'cultural',
            timestamp: c.createdAt || new Date().toISOString(),
          });
        }
      }
    });
  }, [culturalPrograms]);

  // 5. Watch Live Chat Messages
  useEffect(() => {
    if (chatMessages.length === 0) return;

    if (!initMessages.current) {
      chatMessages.forEach((m) => seenMessages.current.add(m.id));
      initMessages.current = true;
      return;
    }

    chatMessages.forEach((m) => {
      if (!seenMessages.current.has(m.id)) {
        seenMessages.current.add(m.id);
        // Do not notify the sender of their own message or old messages
        if (m.senderId === currentUserId) return;
        if (isCreatedAfterAppEntry(m.createdAt)) {
          dispatchDevicePopup({
            id: `msg_${m.id}`,
            category: 'message',
            badge: 'New Group Message',
            title: `💬 ${m.senderName}`,
            body: m.text || (m.mediaUrl ? '📷 Shared media in Mandali Chat' : 'New message'),
            targetView: 'chat',
            timestamp: m.createdAt || new Date().toISOString(),
          });
        }
      }
    });
  }, [chatMessages, currentUserId]);

  // 6. Watch Scheduled Reminders & Trigger Device Notification Panel Alert When Due
  useEffect(() => {
    const checkDueReminders = () => {
      const now = Date.now();
      reminders.forEach((r) => {
        if (r.isTriggered || triggeredReminders.current.has(r.id)) return;
        const remindTime = new Date(r.remindAt).getTime();
        if (isNaN(remindTime)) return;

        // If reminder time has arrived (within the last 15 minutes)
        if (remindTime <= now && now - remindTime < 15 * 60 * 1000) {
          triggeredReminders.current.add(r.id);
          markReminderTriggered(r.id).catch(() => {});

          createNotification({
            userId: 'all',
            title: `🔔 Reminder Alert: ${r.title}`,
            message: `${r.message} (${r.category})`,
            type: 'reminder',
            link: r.category === 'Cultural' ? 'cultural' : 'notifications',
          }).catch(() => {});

          dispatchDevicePopup({
            id: `rem_due_${r.id}`,
            category: 'reminder',
            badge: `${r.category} Reminder`,
            title: `⏰ Reminder: ${r.title}`,
            body: r.message,
            targetView: r.category === 'Cultural' ? 'cultural' : 'notifications',
            timestamp: new Date().toISOString(),
          });
        }
      });
    };

    checkDueReminders();
    const interval = setInterval(checkDueReminders, 10000);
    return () => clearInterval(interval);
  }, [reminders]);

  // Render nothing in-app — notifications are delivered exclusively to the Device Notifications Panel
  return null;
};
