/* =========================================================
   Vercel Serverless Multi-Device Sync API (/api/sync)
   - Supports BOTH:
     1. Official Vercel Redis: REDIS_URL (via npm 'redis' client)
     2. Upstash/KV REST: KV_REST_API_URL + KV_REST_API_TOKEN
        OR UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
   - Conflict-free server-side merge (records + transactions + deletedIds)
   ========================================================= */

let cachedRedisClient = null;
let cachedRedisUrl = '';

function getStorageMode() {
  const redisUrl = (process.env.REDIS_URL || '').trim();
  if (redisUrl) return { type: 'tcp', url: redisUrl };

  const restUrl = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
  const restToken = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
  if (restUrl && restToken) return { type: 'rest', url: restUrl, token: restToken };

  return null;
}

async function getTcpClient(redisUrl) {
  if (cachedRedisClient && cachedRedisUrl === redisUrl && cachedRedisClient.isOpen) {
    return cachedRedisClient;
  }
  const { createClient } = require('redis');
  const client = createClient({
    url: redisUrl,
    socket: {
      connectTimeout: 8000,
      reconnectStrategy: (retries) => (retries > 2 ? false : 200)
    }
  });
  client.on('error', () => {});
  await client.connect();
  cachedRedisClient = client;
  cachedRedisUrl = redisUrl;
  return client;
}

async function storeGet(mode, key) {
  if (mode.type === 'tcp') {
    const client = await getTcpClient(mode.url);
    const raw = await client.get(key);
    return raw ? JSON.parse(raw) : null;
  }
  const res = await fetch(`${mode.url}/get/${encodeURIComponent(key)}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${mode.token}` }
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Redis GET failed (${res.status}): ${txt}`);
  }
  const data = await res.json();
  if (!data || data.result === null || data.result === undefined) return null;
  return typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
}

async function storeSet(mode, key, valueObj) {
  const serialized = JSON.stringify(valueObj);
  if (mode.type === 'tcp') {
    const client = await getTcpClient(mode.url);
    await client.set(key, serialized);
    return true;
  }
  const res = await fetch(`${mode.url}/set/${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${mode.token}`,
      'Content-Type': 'text/plain; charset=utf-8'
    },
    body: serialized
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Redis SET failed (${res.status}): ${txt}`);
  }
  return true;
}

function sanitizeShopCode(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, 64);
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function mergeTransactions(listA, listB) {
  const byId = new Map();
  [...(Array.isArray(listA) ? listA : []), ...(Array.isArray(listB) ? listB : [])].forEach((tx) => {
    if (!tx || !tx.id) return;
    const prev = byId.get(tx.id);
    if (!prev) {
      byId.set(tx.id, tx);
    } else {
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
    if (!out[id] || String(mapB[id]) > String(out[id])) out[id] = mapB[id];
  });
  return out;
}

function mergeRecords(localRecords, remoteRecords, deletedMap) {
  const byId = new Map();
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
    const winner = String(rec.updatedAt || '') >= String(prev.updatedAt || '') ? rec : prev;
    byId.set(rec.id, Object.assign({}, winner, {
      transactions: mergeTransactions(prev.transactions, rec.transactions)
    }));
  };
  (Array.isArray(remoteRecords) ? remoteRecords : []).forEach(absorb);
  (Array.isArray(localRecords) ? localRecords : []).forEach(absorb);
  return Array.from(byId.values())
    .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
}

function mergeShopProfile(localP, remoteP) {
  const lp = localP || {};
  const rp = remoteP || {};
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

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) return JSON.parse(req.body);
  return await new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

module.exports = async function handler(req, res) {
  const mode = getStorageMode();
  const reqUrl = new URL(req.url || '/api/sync', 'http://localhost');

  if (req.method === 'GET' && reqUrl.searchParams.get('status') === '1') {
    return sendJson(res, 200, {
      ok: true,
      configured: Boolean(mode),
      provider: mode ? (mode.type === 'tcp' ? 'redis-url' : 'vercel-kv-rest') : 'unconfigured'
    });
  }

  if (!mode) {
    return sendJson(res, 503, {
      ok: false,
      configured: false,
      message: 'Vercel Redis अभी कनेक्ट नहीं है (REDIS_URL नहीं मिला)।'
    });
  }

  const syncSecret = (process.env.SYNC_SECRET || '').trim();
  if (syncSecret) {
    const provided = String(req.headers['x-sync-secret'] || reqUrl.searchParams.get('secret') || '').trim();
    if (provided !== syncSecret) {
      return sendJson(res, 401, { ok: false, message: 'गलत सिंक पासकोड।' });
    }
  }

  try {
    if (req.method === 'GET') {
      const shopCode = sanitizeShopCode(reqUrl.searchParams.get('shopCode'));
      if (shopCode.length < 3) {
        return sendJson(res, 400, { ok: false, message: 'कृपया कम से कम 3 अक्षरों का दुकान कोड डालें।' });
      }
      const existing = await storeGet(mode, `bakaya:shop:${shopCode}`);
      if (!existing) {
        return sendJson(res, 200, { ok: true, empty: true, shopCode });
      }
      return sendJson(res, 200, {
        ok: true,
        empty: false,
        shopCode,
        shopProfile: existing.shopProfile || null,
        records: Array.isArray(existing.records) ? existing.records : [],
        deletedIds: existing.deletedIds || {},
        pinHash: existing.pinHash || null,
        updatedAt: existing.updatedAt || ''
      });
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const shopCode = sanitizeShopCode(body.shopCode);
      if (shopCode.length < 3) {
        return sendJson(res, 400, { ok: false, message: 'कृपया कम से कम 3 अक्षरों का दुकान कोड डालें।' });
      }

      const key = `bakaya:shop:${shopCode}`;
      const existing = (await storeGet(mode, key)) || {};
      const mergedDeleted = mergeDeletedMap(body.deletedIds, existing.deletedIds);
      const mergedRecords = mergeRecords(body.records, existing.records, mergedDeleted);
      const mergedShop = mergeShopProfile(body.shopProfile, existing.shopProfile);
      const nowIso = new Date().toISOString();

      const nextDoc = {
        shopCode,
        shopProfile: mergedShop,
        records: mergedRecords,
        deletedIds: mergedDeleted,
        pinHash: body.pinHash || existing.pinHash || null,
        updatedAt: nowIso
      };

      await storeSet(mode, key, nextDoc);

      return sendJson(res, 200, {
        ok: true,
        shopCode,
        shopProfile: mergedShop,
        records: mergedRecords,
        deletedIds: mergedDeleted,
        pinHash: nextDoc.pinHash,
        updatedAt: nowIso
      });
    }

    return sendJson(res, 405, { ok: false, message: 'Method Not Allowed' });
  } catch (err) {
    return sendJson(res, 500, {
      ok: false,
      message: 'सर्वर सिंक में समस्या आई।',
      error: err && err.message ? err.message : 'unknown'
    });
  }
};
