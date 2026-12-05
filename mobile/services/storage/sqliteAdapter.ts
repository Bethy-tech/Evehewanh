import * as SQLite from 'expo-sqlite';

let dbPromise: Promise<SQLite.SQLiteDatabase | null> | null = null;

export async function getNativeSqliteDb(): Promise<SQLite.SQLiteDatabase | null> {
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
