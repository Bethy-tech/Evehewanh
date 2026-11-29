import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';
import { DEFAULT_LANGUAGE } from '@/locales';
import type {
  AppSettings,
  IncidentReport,
  MimiMessage,
  NotificationItem,
} from '@/types';

const SETTINGS_KEY = 'shecanreach_settings_v1';
const REPORTS_FALLBACK_KEY = 'shecanreach_reports_fallback_v1';
const OFFLINE_LESSONS_FALLBACK_KEY = 'shecanreach_offline_lessons_v1';
const MIMI_FALLBACK_KEY = 'shecanreach_mimi_fallback_v1';
const NOTIFICATIONS_FALLBACK_KEY = 'shecanreach_notifications_v1';

export const DEFAULT_SETTINGS: AppSettings = {
  language: DEFAULT_LANGUAGE,
  fontScale: 'standard',
  lowBandwidth: false,
  doubleTapExitEnabled: true,
  hasCompletedOnboarding: false,
};

let dbPromise: Promise<SQLite.SQLiteDatabase | null> | null = null;

async function getDb(): Promise<SQLite.SQLiteDatabase | null> {
  if (Platform.OS === 'web') {
    return null;
  }
  if (!dbPromise) {
    dbPromise = (async () => {
      try {
        const db = await SQLite.openDatabaseAsync('shecanreach_local.db');
        await db.execAsync(`
          PRAGMA journal_mode = WAL;
          CREATE TABLE IF NOT EXISTS reports (
            id TEXT PRIMARY KEY NOT NULL,
            reference_number TEXT NOT NULL,
            user_id TEXT NOT NULL,
            status TEXT NOT NULL,
            payload_json TEXT NOT NULL,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
          );
          CREATE TABLE IF NOT EXISTS offline_lessons (
            lesson_id TEXT PRIMARY KEY NOT NULL,
            downloaded_at TEXT NOT NULL
          );
          CREATE TABLE IF NOT EXISTS mimi_messages (
            id TEXT PRIMARY KEY NOT NULL,
            payload_json TEXT NOT NULL,
            created_at TEXT NOT NULL
          );
          CREATE TABLE IF NOT EXISTS notifications (
            id TEXT PRIMARY KEY NOT NULL,
            payload_json TEXT NOT NULL,
            read INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL
          );
        `);
        return db;
      } catch {
        return null;
      }
    })();
  }
  return dbPromise;
}

export async function loadAppSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } as AppSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveAppSettings(settings: AppSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage failure in constrained environments
  }
}

export async function listSavedReports(): Promise<IncidentReport[]> {
  const db = await getDb();
  if (db) {
    const rows = await db.getAllAsync<{ payload_json: string }>(
      'SELECT payload_json FROM reports ORDER BY created_at DESC'
    );
    return rows.map((r) => JSON.parse(r.payload_json) as IncidentReport);
  }
  try {
    const raw = await AsyncStorage.getItem(REPORTS_FALLBACK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as IncidentReport[];
    return parsed.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export async function saveReportRecord(report: IncidentReport): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.runAsync(
      `INSERT OR REPLACE INTO reports (id, reference_number, user_id, status, payload_json, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        report.id,
        report.referenceNumber,
        report.userId,
        report.status,
        JSON.stringify(report),
        report.createdAt,
        report.updatedAt,
      ]
    );
    return;
  }
  const existing = await listSavedReports();
  const next = [report, ...existing.filter((item) => item.id !== report.id)];
  await AsyncStorage.setItem(REPORTS_FALLBACK_KEY, JSON.stringify(next));
}

export async function deleteSingleReport(reportId: string): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.runAsync('DELETE FROM reports WHERE id = ?', [reportId]);
    return;
  }
  const existing = await listSavedReports();
  await AsyncStorage.setItem(
    REPORTS_FALLBACK_KEY,
    JSON.stringify(existing.filter((item) => item.id !== reportId))
  );
}

export async function listOfflineLessonIds(): Promise<string[]> {
  const db = await getDb();
  if (db) {
    const rows = await db.getAllAsync<{ lesson_id: string }>(
      'SELECT lesson_id FROM offline_lessons'
    );
    return rows.map((r) => r.lesson_id);
  }
  try {
    const raw = await AsyncStorage.getItem(OFFLINE_LESSONS_FALLBACK_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export async function markLessonsSavedOffline(lessonIds: string[]): Promise<string[]> {
  const now = new Date().toISOString();
  const db = await getDb();
  if (db) {
    for (const id of lessonIds) {
      await db.runAsync(
        'INSERT OR REPLACE INTO offline_lessons (lesson_id, downloaded_at) VALUES (?, ?)',
        [id, now]
      );
    }
    return listOfflineLessonIds();
  }
  const existing = await listOfflineLessonIds();
  const merged = Array.from(new Set([...existing, ...lessonIds]));
  await AsyncStorage.setItem(OFFLINE_LESSONS_FALLBACK_KEY, JSON.stringify(merged));
  return merged;
}

export async function loadMimiHistory(): Promise<MimiMessage[]> {
  const db = await getDb();
  if (db) {
    const rows = await db.getAllAsync<{ payload_json: string }>(
      'SELECT payload_json FROM mimi_messages ORDER BY created_at ASC'
    );
    return rows.map((r) => JSON.parse(r.payload_json) as MimiMessage);
  }
  try {
    const raw = await AsyncStorage.getItem(MIMI_FALLBACK_KEY);
    return raw ? (JSON.parse(raw) as MimiMessage[]) : [];
  } catch {
    return [];
  }
}

export async function saveMimiMessage(msg: MimiMessage): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.runAsync(
      'INSERT OR REPLACE INTO mimi_messages (id, payload_json, created_at) VALUES (?, ?, ?)',
      [msg.id, JSON.stringify(msg), msg.timestamp]
    );
    return;
  }
  const existing = await loadMimiHistory();
  const next = [...existing.filter((m) => m.id !== msg.id), msg];
  await AsyncStorage.setItem(MIMI_FALLBACK_KEY, JSON.stringify(next));
}

export async function clearMimiHistory(): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.runAsync('DELETE FROM mimi_messages');
    return;
  }
  await AsyncStorage.removeItem(MIMI_FALLBACK_KEY);
}

export async function loadNotifications(): Promise<NotificationItem[]> {
  const db = await getDb();
  if (db) {
    const rows = await db.getAllAsync<{ payload_json: string; read: number }>(
      'SELECT payload_json, read FROM notifications ORDER BY created_at DESC'
    );
    return rows.map((r) => ({
      ...(JSON.parse(r.payload_json) as NotificationItem),
      read: r.read === 1,
    }));
  }
  try {
    const raw = await AsyncStorage.getItem(NOTIFICATIONS_FALLBACK_KEY);
    return raw ? (JSON.parse(raw) as NotificationItem[]) : [];
  } catch {
    return [];
  }
}

export async function pushNotification(item: NotificationItem): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.runAsync(
      'INSERT OR REPLACE INTO notifications (id, payload_json, read, created_at) VALUES (?, ?, ?, ?)',
      [item.id, JSON.stringify(item), item.read ? 1 : 0, item.timestamp]
    );
    return;
  }
  const existing = await loadNotifications();
  const next = [item, ...existing.filter((n) => n.id !== item.id)];
  await AsyncStorage.setItem(NOTIFICATIONS_FALLBACK_KEY, JSON.stringify(next));
}

export async function markAllNotificationsRead(): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.runAsync('UPDATE notifications SET read = 1');
    return;
  }
  const existing = await loadNotifications();
  const next = existing.map((n) => ({ ...n, read: true }));
  await AsyncStorage.setItem(NOTIFICATIONS_FALLBACK_KEY, JSON.stringify(next));
}

export async function eraseAllLocalDatabaseData(): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.execAsync(`
      DELETE FROM reports;
      DELETE FROM offline_lessons;
      DELETE FROM mimi_messages;
      DELETE FROM notifications;
    `);
  }
  await AsyncStorage.multiRemove([
    SETTINGS_KEY,
    REPORTS_FALLBACK_KEY,
    OFFLINE_LESSONS_FALLBACK_KEY,
    MIMI_FALLBACK_KEY,
    NOTIFICATIONS_FALLBACK_KEY,
  ]);
}
