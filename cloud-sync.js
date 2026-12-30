/* =========================================================
   मल्टी-डिवाइस ऑनलाइन क्लाउड सिंक एडाप्टर (Supabase REST API)
   - Phone ↔ Laptop conflict-free merge (records + transactions + tombstones)
   - जब तक URL और Anon Key दर्ज न हों, डेटा केवल स्थानीय डिवाइस में रहता है।
   ========================================================= */
(() => {
  'use strict';

  const CLOUD_CONFIG_KEY = 'bakaya_reminder_cloud_cfg_v1';

  function loadConfig() {
    try {
      const raw = window.localStorage.getItem(CLOUD_CONFIG_KEY);
      if (!raw) return { provider: 'none', url: '', anonKey: '', shopCode: '', lastSyncAt: '' };
      const parsed = JSON.parse(raw);
      return {
        provider: parsed.provider === 'supabase' ? 'supabase' : 'none',
        url: typeof parsed.url === 'string' ? parsed.url.trim().replace(/\/+$/, '') : '',
        anonKey: typeof parsed.anonKey === 'string' ? parsed.anonKey.trim() : '',
        shopCode: typeof parsed.shopCode === 'string' ? parsed.shopCode.trim() : '',
        lastSyncAt: typeof parsed.lastSyncAt === 'string' ? parsed.lastSyncAt : ''
      };
    } catch (_err) {
      return { provider: 'none', url: '', anonKey: '', shopCode: '', lastSyncAt: '' };
    }
  }

  function saveConfig(cfg) {
    try {
      window.localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cfg));
    } catch (_err) {}
  }

  function isConfigured(cfg) {
    return Boolean(
      cfg &&
      cfg.provider === 'supabase' &&
      /^https?:\/\/[a-z0-9.-]+/i.test(cfg.url) &&
      cfg.anonKey.length > 10 &&
      cfg.shopCode.length >= 2
    );
  }

  function buildHeaders(cfg, extra) {
    return Object.assign({
      apikey: cfg.anonKey,
      Authorization: `Bearer ${cfg.anonKey}`,
      'Content-Type': 'application/json'
    }, extra || {});
  }

  // दो डिवाइस के रिकॉर्ड्स को बिना डेटा खोए मर्ज करें (transactions + deletedIds सहित)
  function mergeTransactions(listA, listB) {
    const byId = new Map();
    [...(Array.isArray(listA) ? listA : []), ...(Array.isArray(listB) ? listB : [])].forEach((tx) => {
      if (!tx || !tx.id) return;
      const prev = byId.get(tx.id);
      if (!prev) {
        byId.set(tx.id, tx);
      } else {
        // reversed flag कभी भी false से true होने पर वापस न हटे
        byId.set(tx.id, Object.assign({}, prev, tx, {
          reversed: Boolean(prev.reversed || tx.reversed)
        }));
      }
    });
    return Array.from(byId.values())
      .sort((a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || '')));
  }

  function mergeDeletedMap(mapA, mapB) {
    const out = Object.assign({}, mapA || {});
    Object.keys(mapB || {}).forEach((id) => {
      if (!out[id] || String(mapB[id]) > String(out[id])) {
        out[id] = mapB[id];
      }
    });
    return out;
  }

  function mergeRecordsConflictFree(localRecords, remoteRecords, deletedMap) {
    const byId = new Map();
    const allLocal = Array.isArray(localRecords) ? localRecords : [];
    const allRemote = Array.isArray(remoteRecords) ? remoteRecords : [];

    const absorb = (rec) => {
      if (!rec || !rec.id) return;
      const delAt = deletedMap && deletedMap[rec.id];
      if (delAt && String(delAt) >= String(rec.updatedAt || '')) return;

      const prev = byId.get(rec.id);
      if (!prev) {
        byId.set(rec.id, Object.assign({}, rec, {
          transactions: Array.isArray(rec.transactions) ? rec.transactions : []
        }));
        return;
      }

      const prevTs = String(prev.updatedAt || '');
      const nextTs = String(rec.updatedAt || '');
      const winner = nextTs >= prevTs ? rec : prev;
      const mergedTx = mergeTransactions(prev.transactions, rec.transactions);
      byId.set(rec.id, Object.assign({}, winner, { transactions: mergedTx }));
    };

    allRemote.forEach(absorb);
    allLocal.forEach(absorb);

    return Array.from(byId.values())
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
  }

  function mergeShopProfile(localProfile, remoteProfile) {
    const lp = localProfile || {};
    const rp = remoteProfile || {};
    const lTs = String(lp.updatedAt || '');
    const rTs = String(rp.updatedAt || '');
    if (rTs > lTs) {
      return {
        name: rp.name || lp.name || '',
        phone: rp.phone || lp.phone || '',
        address: rp.address || lp.address || '',
        updatedAt: rTs
      };
    }
    return {
      name: lp.name || rp.name || '',
      phone: lp.phone || rp.phone || '',
      address: lp.address || rp.address || '',
      updatedAt: lTs || rTs || new Date().toISOString()
    };
  }

  async function pullFromSupabase(cfg) {
    if (!isConfigured(cfg)) return { ok: false, reason: 'not_configured' };
    if (!navigator.onLine) return { ok: false, reason: 'offline' };

    const query = `shop_code=eq.${encodeURIComponent(cfg.shopCode)}&select=shop_profile,records,deleted_ids,pin_hash,updated_at`;
    const res = await fetch(`${cfg.url}/rest/v1/bakaya_sync_store?${query}`, {
      method: 'GET',
      headers: buildHeaders(cfg)
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(errText || `HTTP ${res.status}`);
    }

    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) {
      return { ok: true, empty: true };
    }
    const row = rows[0];
    return {
      ok: true,
      empty: false,
      shopProfile: row.shop_profile || null,
      records: Array.isArray(row.records) ? row.records : [],
      deletedIds: (row.deleted_ids && typeof row.deleted_ids === 'object') ? row.deleted_ids : {},
      pinHash: row.pin_hash || null,
      updatedAt: row.updated_at || ''
    };
  }

  // सुरक्षित मल्टी-डिवाइस सिंक: पहले क्लाउड से pull -> merge -> फिर push
  async function syncNow(cfg, localPayload) {
    if (!isConfigured(cfg)) {
      return { ok: false, reason: 'not_configured', message: 'ऑनलाइन सिंक अभी सेट नहीं है।' };
    }
    if (!navigator.onLine) {
      return { ok: false, reason: 'offline', message: 'इंटरनेट बंद है — डेटा डिवाइस में सुरक्षित है।' };
    }

    let remote = { empty: true, records: [], shopProfile: null, deletedIds: {} };
    try {
      const pulled = await pullFromSupabase(cfg);
      if (pulled.ok && !pulled.empty) {
        remote = pulled;
      }
    } catch (_err) {
      // यदि पहली बार या नेटवर्क में अस्थायी त्रुटि हो तो आगे स्पष्ट एरर दें
      throw _err;
    }

    const mergedDeleted = mergeDeletedMap(localPayload.deletedIds, remote.deletedIds);
    const mergedRecords = mergeRecordsConflictFree(localPayload.records, remote.records, mergedDeleted);
    const mergedShop = mergeShopProfile(localPayload.shopProfile, remote.shopProfile);

    const endpoint = `${cfg.url}/rest/v1/bakaya_sync_store`;
    const body = {
      shop_code: cfg.shopCode,
      pin_hash: localPayload.pinHash || remote.pinHash || null,
      shop_profile: mergedShop,
      records: mergedRecords,
      deleted_ids: mergedDeleted,
      updated_at: new Date().toISOString()
    };

    const res = await fetch(`${endpoint}?on_conflict=shop_code`, {
      method: 'POST',
      headers: buildHeaders(cfg, { Prefer: 'resolution=merge-duplicates,return=representation' }),
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(errText || `HTTP ${res.status}`);
    }

    const nowIso = new Date().toISOString();
    const updatedCfg = Object.assign({}, cfg, { lastSyncAt: nowIso });
    saveConfig(updatedCfg);

    return {
      ok: true,
      lastSyncAt: nowIso,
      config: updatedCfg,
      shopProfile: mergedShop,
      records: mergedRecords,
      deletedIds: mergedDeleted
    };
  }

  window.BakayaCloudSync = {
    loadConfig,
    saveConfig,
    clearConfig() {
      const empty = { provider: 'none', url: '', anonKey: '', shopCode: '', lastSyncAt: '' };
      saveConfig(empty);
      return empty;
    },
    isConfigured,
    mergeRecordsConflictFree,
    mergeDeletedMap,
    pull: pullFromSupabase,
    push: syncNow,
    syncNow
  };
})();
