/* =========================================================
   ऑनलाइन क्लाउड सिंक एडाप्टर (Supabase REST API के लिए तैयार)
   नोट: जब तक URL और Anon Key दर्ज न हों, डेटा केवल स्थानीय डिवाइस
   (localStorage) में सुरक्षित रहता है और कहीं बाहर नहीं भेजा जाता।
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
    } catch (_err) {
      // प्राइवेट मोड में इग्नोर करें
    }
  }

  function isConfigured(cfg) {
    return Boolean(
      cfg &&
      cfg.provider === 'supabase' &&
      /^https:\/\/[a-z0-9.-]+/i.test(cfg.url) &&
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

  // Supabase से डेटा सिंक करें (बकाया रिकॉर्ड और दुकान प्रोफाइल)
  async function syncWithSupabase(cfg, localPayload) {
    if (!isConfigured(cfg)) {
      return { ok: false, reason: 'not_configured', message: 'ऑनलाइन सिंक अभी सेट नहीं है।' };
    }
    if (!navigator.onLine) {
      return { ok: false, reason: 'offline', message: 'इंटरनेट बंद है — डेटा अभी डिवाइस में सुरक्षित सेव है।' };
    }

    const endpoint = `${cfg.url}/rest/v1/bakaya_sync_store`;
    const body = {
      shop_code: cfg.shopCode,
      pin_hash: localPayload.pinHash || null,
      shop_profile: localPayload.shopProfile || {},
      records: Array.isArray(localPayload.records) ? localPayload.records : [],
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
    return { ok: true, lastSyncAt: nowIso, config: updatedCfg };
  }

  async function pullFromSupabase(cfg) {
    if (!isConfigured(cfg)) {
      return { ok: false, reason: 'not_configured' };
    }
    if (!navigator.onLine) {
      return { ok: false, reason: 'offline' };
    }

    const query = `shop_code=eq.${encodeURIComponent(cfg.shopCode)}&select=shop_profile,records,pin_hash,updated_at`;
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
      pinHash: row.pin_hash || null,
      updatedAt: row.updated_at || ''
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
    push: syncWithSupabase,
    pull: pullFromSupabase
  };
})();
