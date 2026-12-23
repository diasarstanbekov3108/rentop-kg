const required = [
  'TELEGRAM_BOT_TOKEN',
  'RENTOP_ADMIN_USER_IDS',
  'RENTOP_ADMIN_CHAT_ID',
  'SUPABASE_URL',
  'MBANK_PAYMENT_DETAILS',
  'SIMBANK_PAYMENT_DETAILS'
];

export function loadConfig(env = process.env) {
  const missing = required.filter((key) => !env[key] || env[key].startsWith('replace_with'));
  const supabaseServerKey = env.SUPABASE_SECRET_KEY || env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseServerKey || supabaseServerKey.startsWith('replace_with')) missing.push('SUPABASE_SECRET_KEY');
  if (missing.length) {
    throw new Error(`Missing private server configuration: ${missing.join(', ')}`);
  }

  const adminUserIds = new Set(
    env.RENTOP_ADMIN_USER_IDS
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean)
  );

  if (!adminUserIds.size) {
    throw new Error('RENTOP_ADMIN_USER_IDS must contain at least one Telegram user ID.');
  }
  const otpProvider = String(env.OTP_PROVIDER || 'telegram').trim().toLowerCase();
  if (!['telegram', 'nikita'].includes(otpProvider)) {
    throw new Error('OTP_PROVIDER должен быть telegram или nikita.');
  }
  // Values pasted into Vercel may contain an invisible trailing newline or a
  // surrounding space. Nikita treats that as a different credential and only
  // answers with the generic "invalid authorization" status. A frequent
  // second mistake is copying an .env-style value together with its outer
  // quotes, which Vercel stores literally. Normalise those wrappers here.
  const nikitaValue = (value) => {
    const normalized = String(value || '').trim();
    return /^(["'])([\s\S]*)\1$/.test(normalized) ? normalized.slice(1, -1) : normalized;
  };
  const nikitaLogin = nikitaValue(env.NIKITA_LOGIN || env.NIKITA_SMS_LOGIN);
  // Nikita can use a dedicated API/SMPP password which is different from the
  // password used to enter its web cabinet. Prefer the explicit name so a
  // future cabinet-password change cannot silently break Rentop SMS.
  const nikitaPassword = nikitaValue(env.NIKITA_SMS_API_PASSWORD || env.NIKITA_PASSWORD || env.NIKITA_SMS_PASSWORD);
  const nikitaSender = nikitaValue(env.NIKITA_SENDER_ID || env.NIKITA_SMS_SENDER);
  const nikitaOtpChannel = String(env.NIKITA_OTP_CHANNEL || 'sms').trim().toLowerCase();
  if (!['sms', 'whatsapp'].includes(nikitaOtpChannel)) {
    throw new Error('NIKITA_OTP_CHANNEL должен быть sms или whatsapp.');
  }

  return Object.freeze({
    port: Number(env.PORT || 3000),
    telegramBotToken: env.TELEGRAM_BOT_TOKEN,
    telegramWebhookSecret: env.TELEGRAM_WEBHOOK_SECRET || '',
    adminUserIds,
    adminChatId: env.RENTOP_ADMIN_CHAT_ID,
    supabaseUrl: env.SUPABASE_URL.replace(/\/$/, ''),
    supabaseServerKey,
    mbankPaymentDetails: env.MBANK_PAYMENT_DETAILS,
    simbankPaymentDetails: env.SIMBANK_PAYMENT_DETAILS,
    mbankQrImageSource: env.MBANK_QR_IMAGE_URL || env.MBANK_QR_IMAGE_PATH || '',
    archaPointSupportContact: env.ARCHA_POINT_SUPPORT_CONTACT || '',
    publicAppUrl: env.PUBLIC_APP_URL || 'https://rentop.com.kg',
    // A controlled fallback for an unavailable bank API. Rentop stores the
    // exact amount separately and confirms the transfer only after review.
    backupPayment: {
      providerName: String(env.BACKUP_PAYMENT_PROVIDER_NAME || 'Резервный банковский QR Rentop').trim(),
      qrImageUrl: String(env.BACKUP_PAYMENT_QR_IMAGE_URL || `${(env.PUBLIC_APP_URL || 'https://rentop.com.kg').replace(/\/$/, '')}/assets/rentop-backup-payment-qr.png`).trim()
    },
    backendPublicUrl: env.BACKEND_PUBLIC_URL || '',
    otpProvider,
    nikitaSms: {
      endpoint: env.NIKITA_SMS_ENDPOINT || 'https://smspro.nikita.kg/api/message',
      login: nikitaLogin,
      password: nikitaPassword,
      sender: nikitaSender,
      enabled: Boolean(nikitaLogin && nikitaPassword && nikitaSender)
    },
    // Nikita configures WhatsApp routing on its side. The existing delivery
    // request remains unchanged unless the provider supplies another endpoint.
    nikitaOtpChannel,
    // Vercel sends this value in Authorization when it invokes a configured
    // cron route. It must never be exposed to browser code.
    cronSecret: String(env.CRON_SECRET || '').trim(),
    offerOtpHmacSecret: env.OFFER_OTP_HMAC_SECRET || '',
    customerOtpHmacSecret: env.CUSTOMER_OTP_HMAC_SECRET || '',
    managerPhone: String(env.RENTOP_MANAGER_PHONE || '').replace(/[^0-9+]/g, ''),
    // The chief administrator may be separated from day-to-day managers later.
    // Until then the configured manager retains the responsibility and access.
    adminManagerPhone: String(env.RENTOP_ADMIN_MANAGER_PHONE || env.RENTOP_MANAGER_PHONE || '').replace(/[^0-9+]/g, ''),
    // Keep direct support available even if the optional Vercel variable was
    // not configured yet. It may still be overridden without a code change.
    rentopWhatsappPhone: String(env.RENTOP_WHATSAPP_PHONE || '996707880857').replace(/\D/g, ''),
    offerVersion: env.OFFER_VERSION || '2026-11-22',
    offerUrl: env.OFFER_URL || '',
    // Для новых заявок SMS-подтверждение оферты обязательно. Временно
    // отключить его можно только явным OFFER_SMS_CONSENT_REQUIRED=false.
    offerSmsConsentRequired: String(env.OFFER_SMS_CONSENT_REQUIRED || 'true').trim().toLowerCase() !== 'false',
    bakai: {
      baseUrl: (env.BAKAI_API_BASE_URL || 'https://openbanking-api.bakai.kg').replace(/\/$/, ''),
      // Optional signed egress proxy. Use it when Bakai whitelists source IPs:
      // the proxy owns the fixed IP and accepts only signed Rentop requests.
      egressProxyUrl: String(env.BAKAI_EGRESS_PROXY_URL || '').trim().replace(/\/$/, ''),
      egressProxySecret: String(env.BAKAI_EGRESS_PROXY_SECRET || '').trim(),
      // The bearer token is issued after the one-time Bakai API credentials
      // are used. Rentop sends that issued token for QR requests.
      // Bakai displays the token together with the "Bearer" scheme in some
      // screens. Store either form safely, but send the scheme exactly once.
      apiToken: String(env.BAKAI_API_TOKEN || '').trim().replace(/^Bearer\s+/i, '').replace(/\s+/g, ''),
      login: String(env.BAKAI_API_LOGIN || '').trim(),
      password: String(env.BAKAI_API_PASSWORD || '').trim(),
      accountNo: String(env.BAKAI_ACCOUNT_NO || '').trim(),
      webhookBearerToken: env.BAKAI_WEBHOOK_BEARER_TOKEN || '',
      enabled: Boolean(env.BAKAI_ACCOUNT_NO && (String(env.BAKAI_API_TOKEN || '').trim() || (String(env.BAKAI_API_LOGIN || '').trim() && String(env.BAKAI_API_PASSWORD || '').trim())))
    }
  });
}
