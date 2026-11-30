import * as SQLite from 'expo-sqlite';

const DB_NAME = 'usuarios.db';
let dbPromise = null;

async function crearTablas(db) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );
  `);
}

export async function getDatabase() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync(DB_NAME);
      await crearTablas(db);
      return db;
    })();dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

export async function initDatabase() {
  await getDatabase();
}

