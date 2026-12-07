import { getHostWindow } from './host.js';

const DB_NAME = 'tavern_language_storage';
const STORE_NAME = 'kv';
const DB_VERSION = 1;

let dbPromise = null;

function openKvDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const idb = getHostWindow().indexedDB;
    if (!idb) {
      dbPromise = null;
      reject(new Error('IndexedDB 不可用'));
      return;
    }
    const req = idb.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'k' });
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };
    req.onerror = () => {
      dbPromise = null;
      reject(req.error || new Error('打开 IndexedDB 失败'));
    };
  });
  return dbPromise;
}

export async function idbGet(key) {
  try {
    const db = await openKvDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result ? req.result.v : undefined);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return undefined;
  }
}

export async function idbSet(key, value) {
  try {
    const db = await openKvDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({ k: key, v: value, updatedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}

export async function idbRemove(key) {
  try {
    const db = await openKvDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * 读取并迁移旧版 localStorage 键到 IndexedDB，迁移完成后立即清理 localStorage 释放配额
 */
export async function idbReadWithLegacyMigration(key, parseJson = true) {
  const existing = await idbGet(key);
  let legacyRaw = null;
  try {
    legacyRaw = getHostWindow().localStorage.getItem(key);
  } catch {
    legacyRaw = null;
  }

  if (existing !== undefined) {
    if (legacyRaw !== null) {
      try {
        getHostWindow().localStorage.removeItem(key);
      } catch {
        // ignore
      }
    }
    return existing;
  }

  if (legacyRaw !== null) {
    let val = legacyRaw;
    if (parseJson) {
      try {
        val = JSON.parse(legacyRaw);
      } catch {
        val = undefined;
      }
    }
    if (val !== undefined) {
      const saved = await idbSet(key, val);
      if (saved) {
        try {
          getHostWindow().localStorage.removeItem(key);
        } catch {
          // ignore
        }
      }
      return val;
    }
  }

  return undefined;
}
