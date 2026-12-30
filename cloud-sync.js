/* =========================================================
   Vercel Serverless मल्टी-डिवाइस सिंक एडाप्टर (/api/sync)
   - Zero Supabase! कोई लंबा URL या Anon Key नहीं भरना।
   - बस एक "दुकान कोड" डालें (वैकल्पिक पासकोड के साथ) और
     फोन ↔ लैपटॉप दोनों पर conflict-free सिंक चालू।
   ========================================================= */
(() => {
  'use strict';

  const CLOUD_CONFIG_KEY = 'bakaya_reminder_vercel_sync_v1';

  function sanitizeShopCode(raw) {
    return String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '')
      .slice(0, 64);
  }

  function loadConfig() {
    try {
      const raw = window.localStorage.getItem(CLOUD_CONFIG_KEY);
      if (!raw) return { provider: 'none', shopCode: '', secret: '', lastSyncAt: '' };
      const p = JSON.parse(raw);
      return {
        provider: p.provider === 'vercel' ? 'vercel' : 'none',
        shopCode: sanitizeShopCode(p.shopCode),
        secret: typeof p.secret === 'string' ? p.secret.trim() : '',
        lastSyncAt: typeof p.lastSyncAt === 'string' ? p.lastSyncAt : ''
      };
    } catch (_err) {
      return { provider: 'none', shopCode: '', secret: '', lastSyncAt: '' };
    }
  }

  function saveConfig(cfg) {
    try {
      window.localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cfg));
    } catch (_err) {}
  }

  function isConfigured(cfg) {
    return Boolean(cfg && cfg.provider === 'vercel' && cfg.shopCode && cfg.shopCode.length >= 3);
  }

  function buildHeaders(cfg) {
    const h = { 'Content-Type': 'application/json' };
    if (cfg && cfg.secret) h['X-Sync-Secret'] = cfg.secret;
    return h;
  }

  function mergeTransactions(listA, listB) {
    const byId = new Map();
    [...(Array.isArray(listA) ? listA : []), ...(Array.isArray(listB) ? listB : [])].forEach((tx) => {
      if (!tx || !tx.id) return;
      const prev = byId.get(tx.id);
      if (!prev) byId.set(tx.id, tx);
      else byId.set(tx.id, Object.assign({}, prev, tx, { reversed: Boolean(prev.reversed || tx.reversed) }));
    });
    return Array.from(byId.values())
      .sort((a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || '')));
  }

  function mergeDeletedMap(mapA, mapB) {
    const out = Object.assign({}, mapA || {});
    Object.keys(mapB || {}).forEach((id) => {
      if (!out[id] || String(mapB[id]) > String(out[id])) out[id] = mapB[id];
    });
    return out;
  }

  function mergeRecordsConflictFree(localRecords, remoteRecords, deletedMap) {
    const byId = new Map();
    const absorb = (rec) => {
      if (!rec || !rec.id) return;
      const delAt = deletedMap && deletedMap[rec.id];
      if (delAt && String(delAt) >= String(rec.updatedAt || '')) return;
      const prev = byId.get(rec.id);
      if (!prev) {
        byId.set(rec.id, Object.assign({}, rec, { transactions: Array.isArray(rec.transactions) ? rec.transactions : [] }));
        return;
      }
      const winner = String(rec.updatedAt || '') >= String(prev.updatedAt || '') ? rec : prev;
      byId.set(rec.id, Object.assign({}, winner, { transactions: mergeTransactions(prev.transactions, rec.transactions) }));
    };
    (Array.isArray(remoteRecords) ? remoteRecords : []).forEach(absorb);
    (Array.isArray(localRecords) ? localRecords : []).forEach(absorb);
    return Array.from(byId.values()).sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
  }

  async function checkServerStatus() {
    if (!navigator.onLine) return { ok: false, configured: false, offline: true };
    try {
      const res = await fetch('./api/sync?status=1', { method: 'GET', cache: 'no-store' });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return { ok: false, configured: false, unavailable: true };
      const data = await res.json();
      return { ok: Boolean(data.ok), configured: Boolean(data.configured), provider: data.provider || '' };
    } catch (_err) {
      return { ok: false, configured: false, unavailable: true };
    }
  }

  async function pull(cfg) {
    if (!isConfigured(cfg)) return { ok: false, reason: 'not_configured' };
    if (!navigator.onLine) return { ok: false, reason: 'offline' };

    const res = await fetch(`./api/sync?shopCode=${encodeURIComponent(cfg.shopCode)}`, {
      method: 'GET',
      headers: buildHeaders(cfg),
      cache: 'no-store'
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: false, reason: 'api_unavailable', message: 'Vercel API उपलब्ध नहीं है।' };
    }
    const data = await res.json();
    if (!res.ok) {
      return { ok: false, status: res.status, configured: data.configured, message: data.message || `HTTP ${res.status}` };
    }
    return {
      ok: true,
      empty: Boolean(data.empty),
      shopProfile: data.shopProfile || null,
      records: Array.isArray(data.records) ? data.records : [],
      deletedIds: (data.deletedIds && typeof data.deletedIds === 'object') ? data.deletedIds : {},
      pinHash: data.pinHash || null,
      updatedAt: data.updatedAt || ''
    };
  }

  async function syncNow(cfg, localPayload) {
    if (!isConfigured(cfg)) return { ok: false, reason: 'not_configured', message: 'कृपया कम से कम 3 अक्षरों का दुकान कोड दर्ज करें।' };
    if (!navigator.onLine) return { ok: false, reason: 'offline', message: 'इंटरनेट बंद है — डेटा डिवाइस में सुरक्षित है।' };

    const res = await fetch('./api/sync', {
      method: 'POST',
      headers: buildHeaders(cfg),
      body: JSON.stringify({
        shopCode: cfg.shopCode,
        shopProfile: localPayload.shopProfile || {},
        records: Array.isArray(localPayload.records) ? localPayload.records : [],
        deletedIds: localPayload.deletedIds || {},
        pinHash: localPayload.pinHash || null
      })
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: false, reason: 'api_unavailable', message: 'यह वेबसाइट अभी Vercel सर्वर पर खुली नहीं है।' };
    }
    const data = await res.json();
    if (!res.ok || !data.ok) {
      return { ok: false, status: res.status, configured: data.configured, message: data.message || 'सिंक असफल रहा।' };
    }

    const updatedCfg = Object.assign({}, cfg, { lastSyncAt: data.updatedAt || new Date().toISOString() });
    saveConfig(updatedCfg);
    return {
      ok: true,
      lastSyncAt: updatedCfg.lastSyncAt,
      config: updatedCfg,
      shopProfile: data.shopProfile || null,
      records: Array.isArray(data.records) ? data.records : [],
      deletedIds: (data.deletedIds && typeof data.deletedIds === 'object') ? data.deletedIds : {}
    };
  }

  window.BakayaCloudSync = {
    sanitizeShopCode,
    loadConfig,
    saveConfig,
    clearConfig() {
      const empty = { provider: 'none', shopCode: '', secret: '', lastSyncAt: '' };
      saveConfig(empty);
      return empty;
    },
    isConfigured,
    checkServerStatus,
    mergeRecordsConflictFree,
    mergeDeletedMap,
    pull,
    push: syncNow,
    syncNow
  };
})();
