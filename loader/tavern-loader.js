/**
 * 酒馆沉浸式外语学习插件 — 毫秒级秒开 + 后台无感热更新引导器 (IndexedDB SWR)
 * 原理：
 * 1. 所有缓存全部存入 IndexedDB（零占用酒馆宝贵的 localStorage 配额），刷新瞬间启动；
 * 2. 自动清理旧版遗留在 localStorage 中的缓存；
 * 3. 后台静默比对 GitHub main 最新 commit SHA，发现新版本后多线路竞速热替换。
 */
(async () => {
  const REPO = 'cone97218-alt/language';
  const BRANCH = 'main';
  const ENTRY = 'dist/tavern-language.js';
  const IDB_NAME = 'tavern_language_storage';
  const IDB_STORE = 'kv';
  const CACHE_CODE_KEY = 'tl_loader_code_v2';
  const CACHE_SHA_KEY = 'tl_loader_sha_v2';

  const hostWin = (() => {
    try {
      return window.parent && window.parent.document ? window.parent : window;
    } catch {
      return window;
    }
  })();

  function openIdb() {
    return new Promise((resolve, reject) => {
      const idb = hostWin.indexedDB || window.indexedDB;
      if (!idb) return reject(new Error('IndexedDB unavailable'));
      const req = idb.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'k' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGet(key) {
    try {
      const db = await openIdb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => {
          db.close();
          resolve(req.result ? req.result.v : '');
        };
        req.onerror = () => {
          db.close();
          reject(req.error);
        };
      });
    } catch {
      return '';
    }
  }

  async function idbSet(key, value) {
    try {
      const db = await openIdb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put({ k: key, v: value, updatedAt: Date.now() });
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
      });
      return true;
    } catch {
      return false;
    }
  }

  // 清理旧版遗留在 localStorage 中的脚本缓存（释放约 578KB 配额）
  async function migrateLegacyLoaderCache() {
    try {
      const ls = hostWin.localStorage;
      const oldCode = ls.getItem(CACHE_CODE_KEY);
      const oldSha = ls.getItem(CACHE_SHA_KEY);
      if (oldCode) {
        const existing = await idbGet(CACHE_CODE_KEY);
        if (!existing) await idbSet(CACHE_CODE_KEY, oldCode);
        ls.removeItem(CACHE_CODE_KEY);
      }
      if (oldSha) {
        const existingSha = await idbGet(CACHE_SHA_KEY);
        if (!existingSha) await idbSet(CACHE_SHA_KEY, oldSha);
        ls.removeItem(CACHE_SHA_KEY);
      }
    } catch {
      // ignore
    }
  }

  async function bootFromCode(code, opts = {}) {
    const blobUrl = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    try {
      const mod = await import(blobUrl);
      if (mod && typeof mod.init === 'function') {
        mod.init(opts);
        return true;
      }
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
    return false;
  }

  async function fetchFastestCode(ref) {
    const ts = Date.now();
    const urls = [
      `https://cdn.jsdelivr.net/gh/${REPO}@${ref}/${ENTRY}`,
      `https://fastly.jsdelivr.net/gh/${REPO}@${ref}/${ENTRY}`,
      `https://raw.githubusercontent.com/${REPO}/${ref}/${ENTRY}?t=${ts}`,
    ];
    return Promise.any(
      urls.map(async (url) => {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        if (!text || text.length < 1000) throw new Error('empty bundle');
        return text;
      })
    );
  }

  async function fetchLatestSha() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/commits/${BRANCH}`, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!res.ok) return '';
      const data = await res.json();
      return data?.sha || '';
    } catch {
      return '';
    } finally {
      clearTimeout(timer);
    }
  }

  await migrateLegacyLoaderCache();

  // 1. 命中 IndexedDB 缓存：立即毫秒级启动，不阻塞等待网络
  let bootedFromCache = false;
  let cachedSha = '';
  try {
    const [cachedCode, sha] = await Promise.all([
      idbGet(CACHE_CODE_KEY),
      idbGet(CACHE_SHA_KEY),
    ]);
    cachedSha = sha || '';
    if (cachedCode) {
      bootedFromCache = await bootFromCode(cachedCode);
    }
  } catch (err) {
    console.warn('[TavernLanguage Loader] IndexedDB 缓存启动失败，转远程拉取:', err);
  }

  // 2. 后台静默检查更新（或首次无缓存时拉取）
  try {
    const latestSha = await fetchLatestSha();
    if (bootedFromCache && (!latestSha || latestSha === cachedSha)) {
      return;
    }

    const ref = latestSha || BRANCH;
    const freshCode = await fetchFastestCode(ref);
    await idbSet(CACHE_CODE_KEY, freshCode);
    if (latestSha) await idbSet(CACHE_SHA_KEY, latestSha);

    await bootFromCode(freshCode);
  } catch (err) {
    if (!bootedFromCache) {
      const toast = window.toastr || hostWin.toastr;
      if (toast) toast.error('远程加载失败，请检查网络后刷新重试', '外语学习');
      console.error('[TavernLanguage Loader] 首次加载失败:', err);
    }
  }
})();
