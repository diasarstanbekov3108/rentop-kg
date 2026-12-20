import { createHmac, randomBytes } from 'node:crypto';

const SOM_CURRENCY_ID = 417;

export class BakaiIntegrationError extends Error {
  constructor(message, diagnostic = {}) {
    super(message);
    this.name = 'BakaiIntegrationError';
    this.code = diagnostic.code || 'BAKAI_REQUEST_FAILED';
    this.bakaiDiagnostic = Object.freeze({
      code:this.code,
      transport:diagnostic.transport || 'vercel-direct',
      path:diagnostic.path || '',
      httpStatus:Number.isInteger(diagnostic.httpStatus) ? diagnostic.httpStatus : null,
      contentType:String(diagnostic.contentType || ''),
      requestId:String(diagnostic.requestId || ''),
      responseKind:diagnostic.responseKind || 'unknown'
    });
  }
}

export function bakaiErrorDiagnostic(error) {
  return error?.bakaiDiagnostic && typeof error.bakaiDiagnostic === 'object' ? error.bakaiDiagnostic : null;
}

function isHtmlResponse(contentType, body) {
  const text = typeof body === 'string' ? body.trim().slice(0, 400).toLowerCase() : '';
  return /text\/html|application\/xhtml\+xml/i.test(String(contentType || '')) || /^<!doctype html|^<html[\s>]|<head[\s>]|<body[\s>]/i.test(text);
}

function isWhitelistResponse(body) {
  const text = typeof body === 'string' ? body : safeDetails(body);
  return /white\s*list|whitelist|source\s*ip|ip\s*(address|not allowed|denied|blocked)|access\s*denied|forbidden/i.test(text);
}

function responseKind(contentType, body) {
  if (isHtmlResponse(contentType, body)) return 'html';
  if (typeof body === 'string') return 'text';
  if (body && typeof body === 'object') return 'json';
  return 'empty';
}

function bakaiFailureMessage(code, { status, path, transport }) {
  if (code === 'BAKAI_EGRESS_OR_WHITELIST') return `Bakai GenerateQR не принял запрос как API-ответ (${transport}; ${path}; HTTP ${status || '—'}). Получен HTML/блокировка вместо JSON — вероятно, Банку не известен исходящий IP. QR не создан: используйте резервный QR с ручной сверкой либо проверьте whitelist Банка / BAKAI_EGRESS_PROXY_URL.`;
  if (code === 'BAKAI_AUTHENTICATION_FAILED') return `Bakai отклонил авторизацию для ${path} (HTTP ${status}). Проверьте BAKAI_API_TOKEN.`;
  if (code === 'BAKAI_REQUEST_REJECTED') return `Bakai отклонил параметры GenerateQR (HTTP ${status}). Проверьте договорённый контракт запроса.`;
  if (code === 'BAKAI_UPSTREAM_UNAVAILABLE') return `Bakai временно недоступен для ${path} (HTTP ${status}). QR не создан; используйте резервный QR или повторите позже.`;
  return `Bakai не выполнил запрос ${path}. QR не создан.`;
}

function diagnosticCode({ status, contentType, body }) {
  if (isHtmlResponse(contentType, body) || isWhitelistResponse(body)) return 'BAKAI_EGRESS_OR_WHITELIST';
  if (status === 401) return 'BAKAI_AUTHENTICATION_FAILED';
  if ([400, 404, 409, 422].includes(status)) return 'BAKAI_REQUEST_REJECTED';
  if (status === 429 || status >= 500) return 'BAKAI_UPSTREAM_UNAVAILABLE';
  return 'BAKAI_REQUEST_FAILED';
}

function requestTransport(config) {
  return config.bakai.egressProxyUrl ? 'fixed-egress-proxy' : 'vercel-direct';
}

function requestUrl(config, path) {
  const origin = config.bakai.egressProxyUrl || config.bakai.baseUrl;
  return `${origin.replace(/\/$/, '')}${path}`;
}

function proxySignatureHeaders(config, path, options) {
  if (!config.bakai.egressProxyUrl) return {};
  if (!config.bakai.egressProxySecret) throw new BakaiIntegrationError('Прокси Bakai включён, но в Vercel не задан BAKAI_EGRESS_PROXY_SECRET.', { code:'BAKAI_PROXY_NOT_CONFIGURED', transport:'fixed-egress-proxy', path });
  const timestamp = String(Math.floor(Date.now() / 1000));
  const method = String(options.method || 'GET').toUpperCase();
  const body = typeof options.body === 'string' ? options.body : '';
  const signature = createHmac('sha256', config.bakai.egressProxySecret).update(`${timestamp}.${method}.${path}.${body}`).digest('hex');
  return {
    'x-rentop-proxy-timestamp':timestamp,
    'x-rentop-proxy-signature':signature,
    'x-rentop-proxy-version':'1'
  };
}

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

function bankError(response, body, meta) {
  const code = diagnosticCode({ status:response.status, contentType:meta.contentType, body });
  if (code !== 'BAKAI_REQUEST_FAILED') {
    return new BakaiIntegrationError(bakaiFailureMessage(code, { status:response.status, path:meta.path, transport:meta.transport }), { ...meta, code, httpStatus:response.status, responseKind:responseKind(meta.contentType, body) });
  }
  const message = typeof body === 'string' ? body : body?.message || body?.error || body?.title || `Bakai API returned ${response.status}`;
  const details = typeof body === 'string' ? '' : safeDetails(body?.errors || body?.detail ? { detail:body.detail, errors:body.errors } : body);
  return new BakaiIntegrationError(`Bakai: ${message}${details ? ` · ${details}` : ''}`, { ...meta, code, httpStatus:response.status, responseKind:responseKind(meta.contentType, body) });
}

async function bankRequest(config, path, options = {}) {
  const controller = new AbortController();
  // Keep below the default Vercel serverless limit so the manager receives
  // a useful error instead of a terminated request and a frozen button.
  const timeout = setTimeout(() => controller.abort(), 8_000);
  try {
    const response = await fetch(requestUrl(config, path), {
      ...options,
      signal:controller.signal,
      headers: { accept:'application/json', 'content-type':'application/json', ...(options.headers || {}), ...proxySignatureHeaders(config, path, options) }
    });
    const rawBody = await response.text();
    let body = {};
    if (rawBody) {
      try { body = JSON.parse(rawBody); } catch { body = rawBody.trim(); }
    }
    const meta = {
      status:response.status,
      contentType:response.headers.get('content-type') || 'не указан',
      requestId:response.headers.get('x-request-id') || response.headers.get('request-id') || '',
      path,
      transport:requestTransport(config)
    };
    if (!response.ok) throw bankError(response, body, meta);
    return {
      body,
      meta
    };
  } catch (error) {
    if (error?.name === 'AbortError') throw new BakaiIntegrationError(`Bakai не ответил за 8 секунд на ${path}. Проверьте доступ API у Банка, фиксированный IP или повторите позже.`, { code:'BAKAI_NETWORK_TIMEOUT', transport:requestTransport(config), path, responseKind:'timeout' });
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
  return getBakaiConnectionInfo(config);
}

export function getBakaiConnectionInfo(config) {
  const proxyEnabled = Boolean(config.bakai.egressProxyUrl);
  return Object.freeze({
    transport:requestTransport(config),
    proxyEnabled,
    proxySigned:proxyEnabled && Boolean(config.bakai.egressProxySecret),
    generateQrPath:'/api/Qr/GenerateQR'
  });
}

export function makePaymentOperationId(orderId) {
  return `R-${String(orderId).replace(/-/g, '').slice(0, 12)}-${randomBytes(3).toString('hex')}`.slice(0, 25);
}

export async function generateBakaiQr(config, { operationId, amount, comment, ttlHours = 24 }) {
  const token = await activeBakaiToken(config);
  let body;
  let meta;
  try {
    // Match the active Bakai Business Swagger contract exactly. The plain
    // GenerateQR service accepts these four fields; omit fields absent from
    // the contract so the request matches the Bank's working Swagger example.
    ({ body, meta } = await bankRequest(config, '/api/Qr/GenerateQR', {
      method:'POST',
      headers:{ Authorization:`Bearer ${token}` },
      body:JSON.stringify({
        accountNo:config.bakai.accountNo,
        currencyId:SOM_CURRENCY_ID,
        amount:Number(amount),
        operationID:operationId
      })
    }));
  } catch (error) {
    if (error instanceof BakaiIntegrationError) {
      error.message = `Ошибка создания QR Bakai (GenerateQR): ${error.message}`;
      throw error;
    }
    throw new BakaiIntegrationError(`Ошибка создания QR Bakai (GenerateQR): ${error.message}`, { code:'BAKAI_NETWORK_ERROR', transport:requestTransport(config), path:'/api/Qr/GenerateQR', responseKind:'network' });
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
    const code = diagnosticCode({ status:meta?.status || 200, contentType:meta?.contentType, body });
    if (code === 'BAKAI_EGRESS_OR_WHITELIST') {
      throw new BakaiIntegrationError(bakaiFailureMessage(code, { status:meta?.status, path:'/api/Qr/GenerateQR', transport:meta?.transport || requestTransport(config) }), { ...meta, code, path:'/api/Qr/GenerateQR', responseKind:responseKind(meta?.contentType, body) });
    }
    throw new Error(`Bakai вернул не API-ответ (${responseDetails}; поля: ${fields}). QR банком не подтверждён, счёт Rentop не сохранён.`);
  }
  return { ...body, qrImage, qrImageWithFrame, qrLink };
}
