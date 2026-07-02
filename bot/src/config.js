import 'dotenv/config'

function required(name) {
  const value = process.env[name]
  if (!value || !value.trim()) {
    console.error(`[config] Missing required env var: ${name}`)
    console.error('        Copy bot/.env.example to bot/.env and fill it in.')
    process.exit(1)
  }
  return value.trim()
}

function optional(name, fallback = '') {
  const value = process.env[name]
  return value && value.trim() ? value.trim() : fallback
}

export const config = {
  botToken: required('BOT_TOKEN'),

  // Mini App: public HTTPS URL of the deployed Zeynos PWA.
  webAppUrl: optional('WEBAPP_URL'),

  // Order notifications.
  adminChatId: optional('ADMIN_CHAT_ID'),
  orderWebhookSecret: optional('ORDER_WEBHOOK_SECRET'),
  orderWebhookPort: Number(optional('ORDER_WEBHOOK_PORT', '8787')),

  // Webhook mode (optional).
  useWebhook: optional('USE_WEBHOOK', 'false').toLowerCase() === 'true',
  webhookUrl: optional('WEBHOOK_URL'),
  webhookPort: Number(optional('WEBHOOK_PORT', '8080')),
  webhookSecret: optional('WEBHOOK_SECRET'),
}

// A valid Telegram Mini App button needs an https:// URL.
export function hasValidWebApp() {
  return /^https:\/\//i.test(config.webAppUrl)
}
