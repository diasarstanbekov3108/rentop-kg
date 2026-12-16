import { randomBytes } from 'node:crypto';

const SOM_CURRENCY_ID = 417;

function nestedResponseValue(body, ...names) {
  const wanted = new Set(names.map((name) => String(name).replace(/[^a-z0-9]/gi, '').toLowerCase()));
  const queue = [{ value:body, depth:0 }];
  const visited = new Set();
  while (queue.length) {
    const { value, depth } = queue.shift();
    if (!value || typeof value !== 'object' || visited.has(value)) continue;
    visited.add(value);
    for (const [key, item] of Object.entries(value)) {
      if (wanted.has(key.replace(/[^a-z0-9]/gi, '').toLowerCase()) && item !== null && item !== undefined && item !== '') return item;
      if (depth < 3 && item && typeof item === 'object') queue.push({ value:item, depth:depth + 1 });
    }
  }
  return null;
}

function responseFieldNames(body) {
  const queue = [{ value:body, depth:0 }];
  const visited = new Set();
  const names = new Set();
  while (queue.length) {
    const { value, depth } = queue.shift();
    if (!value || typeof value !== 'object' || visited.has(value)) continue;
    visited.add(value);
    for (const [key, item] of Object.entries(value)) {
      names.add(key.replace(/[^a-zA-Z0-9_]/g, ''));
      if (depth < 2 && item && typeof item === 'object') queue.push({ value:item, depth:depth + 1 });
    }
  }
  return [...names].join(', ').slice(0, 200);
}

function isImagePayload(value) {
  const text = String(value || '').trim();
  return /^data:image\//i.test(text) || /^(iVBORw0|\/9j\/|R0lGOD|PHN2Zy)/.test(text);
}

function safeDetails(value) {
  if (typeof value === 'string') return value.slice(0, 700);
  if (!value || typeof value !== 'object') return '';
  const blocked = /password|token|authorization|account/i;
  const clean = Object.fromEntries(Object.entries(value).map(([key, item]) => [key, blocked.test(key) ? '[скрыто]' : item]));
  try { return JSON.stringify(clean).slice(0, 700); } catch { return ''; }
}

function bankError(response, body) {
  const message = typeof body === 'string' ? body : body?.message || body?.error || body?.title || `Bakai API returned ${response.status}`;
  const details = typeof body === 'string' ? '' : safeDetails(body?.errors || body?.detail ? { detail:body.detail, errors:body.errors } : body);
  return new Error(`Bakai: ${message}${details ? ` · ${details}` : ''}`);
}

async function bankRequest(config, path, options = {}) {
  const controller = new AbortController();
  // Keep below the default Vercel serverless limit so the manager receives
  // a useful error instead of a terminated request and a frozen button.
  const timeout = setTimeout(() => controller.abort(), 8_000);
  try {
    const response = await fetch(`${config.bakai.baseUrl}${path}`, {
      ...options,
      signal:controller.signal,
      headers: { accept:'application/json', 'content-type':'application/json', ...(options.headers || {}) }
    });
    const rawBody = await response.text();
    let body = {};
    if (rawBody) {
      try { body = JSON.parse(rawBody); } catch { body = rawBody.trim(); }
    }
    if (!response.ok) throw bankError(response, body);
    return {
      body,
      meta:{
        status:response.status,
        contentType:response.headers.get('content-type') || 'не указан',
        requestId:response.headers.get('x-request-id') || response.headers.get('request-id') || ''
      }
    };
  } catch (error) {
    if (error?.name === 'AbortError') throw new Error(`Bakai не ответил за 8 секунд на ${path}. Проверьте доступ API у Банка и повторите позже.`);
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export function getBakaiToken(config) {
  if (!config.bakai.apiToken) throw new Error('В Vercel не задан резервный BAKAI_API_TOKEN.');
  return config.bakai.apiToken;
}

async function createBakaiToken(config) {
  if (!config.bakai.login || !config.bakai.password) return null;
  let body;
  try {
    ({ body } = await bankRequest(config, '/Auth/Login', {
      method:'POST',
      body:JSON.stringify({ login:config.bakai.login, password:config.bakai.password })
    }));
  } catch (error) {
    throw new Error(`Не удалось обновить токен Bakai: ${error.message}`);
  }
  const token = nestedResponseValue(body, 'token', 'accessToken', 'access_token', 'jwt');
  if (typeof token !== 'string' || !token.trim()) throw new Error('Bakai не вернул токен после авторизации. Проверьте BAKAI_API_LOGIN и BAKAI_API_PASSWORD в Vercel.');
  return token.trim();
}

async function activeBakaiToken(config) {
  if (!config.bakai.enabled) throw new Error('Интеграция Bakai ещё не настроена: добавьте расчётный счёт и данные Bakai в Vercel.');
  // The enabled external Bakai service provides its own bearer token. Do not
  // replace it with mobile/Business app credentials: those credentials are for
  // the user interface and are not an Open Banking API token.
  if (config.bakai.apiToken) return getBakaiToken(config);
  return createBakaiToken(config);
}

export async function verifyBakaiToken(config) {
  getBakaiToken(config);
  return true;
}

export function makePaymentOperationId(orderId) {
  return `R-${String(orderId).replace(/-/g, '').slice(0, 12)}-${randomBytes(3).toString('hex')}`.slice(0, 25);
}

export async function generateBakaiQr(config, { operationId, amount, comment, ttlHours = 24 }) {
  const token = await activeBakaiToken(config);
  let body;
  let meta;
  try {
    // The enabled Bakai Business service is the regular "Создание QR-кода
    // для оплаты". Its documented endpoint is GenerateQR; operationID is
    // enough to reconcile the webhook with the Rentop order.
    ({ body, meta } = await bankRequest(config, '/api/Qr/GenerateQR', {
      method:'POST',
      headers:{ Authorization:`Bearer ${token}` },
      body:JSON.stringify({
        accountNo:config.bakai.accountNo,
        currencyId:SOM_CURRENCY_ID,
        amount:Number(amount),
        operationID:operationId,
        qrTtlUnits:2,
        qrTtl:Math.max(1, Math.min(Number(ttlHours) || 24, 24))
      })
    }));
  } catch (error) {
    throw new Error(`Ошибка создания QR Bakai (GenerateQR): ${error.message}`);
  }
  // Bakai has returned the payload in different wrappers for different
  // Business environments (data/result/response) and uses both QRImage and
  // QRCode naming. Read only known QR fields, never persist an arbitrary bank
  // payload as an image or public link.
  const qrImageCandidate = nestedResponseValue(body, 'qrImage', 'QRImage', 'qr_image', 'qrImageBase64', 'qrBase64');
  const framedCandidate = nestedResponseValue(body, 'qrImageWithFrame', 'QRImageWithFrame', 'qr_image_with_frame');
  const linkCandidate = nestedResponseValue(body, 'qrLink', 'QRLink', 'qr_link', 'paymentLink', 'paymentUrl', 'url');
  const codeCandidate = nestedResponseValue(body, 'qrCode', 'QRCode', 'qr_code', 'qrData', 'qr_data');
  const qrImage = isImagePayload(qrImageCandidate) ? String(qrImageCandidate).trim() : (isImagePayload(codeCandidate) ? String(codeCandidate).trim() : null);
  const qrImageWithFrame = isImagePayload(framedCandidate) ? String(framedCandidate).trim() : null;
  const qrLink = typeof linkCandidate === 'string' && /^https?:\/\//i.test(linkCandidate.trim())
    ? linkCandidate.trim()
    : (typeof codeCandidate === 'string' && /^https?:\/\//i.test(codeCandidate.trim()) ? codeCandidate.trim() : null);
  if (!qrLink && !qrImage && !qrImageWithFrame) {
    const fields = responseFieldNames(body) || 'пустой ответ';
    const responseDetails = `HTTP ${meta?.status || '—'}, ${meta?.contentType || 'тип не указан'}${meta?.requestId ? `, запрос ${meta.requestId}` : ''}`;
    throw new Error(`Bakai вернул не API-ответ (${responseDetails}; поля: ${fields}). QR банком не подтверждён, счёт Rentop не сохранён.`);
  }
  return { ...body, qrImage, qrImageWithFrame, qrLink };
}
