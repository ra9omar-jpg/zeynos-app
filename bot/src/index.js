import { webhookCallback } from 'grammy'
import { createServer } from 'node:http'
import { config, hasValidWebApp } from './config.js'
import { createBot } from './bot.js'
import { startOrderWebhook } from './orders.js'

const bot = createBot()

async function main() {
  const me = await bot.api.getMe()
  console.log(`[bot] starting @${me.username}`)
  if (!hasValidWebApp()) {
    console.warn('[bot] WEBAPP_URL is not a valid https URL — the Mini App button is disabled.')
    console.warn('      Set WEBAPP_URL in bot/.env and run `npm run setup` to enable it.')
  }

  // Optional order-notification endpoint (no-op unless configured).
  startOrderWebhook(bot)

  if (config.useWebhook) {
    if (!config.webhookUrl) {
      console.error('[bot] USE_WEBHOOK=true but WEBHOOK_URL is not set.')
      process.exit(1)
    }
    const secretToken = config.webhookSecret || undefined
    const handle = webhookCallback(bot, 'http', { secretToken })
    const server = createServer((req, res) => {
      if (req.method === 'POST' && (req.url || '') === '/webhook') {
        handle(req, res).catch((err) => {
          console.error('[bot] webhook handler error', err)
          if (!res.headersSent) res.writeHead(500).end()
        })
        return
      }
      res.writeHead(404).end()
    })
    server.listen(config.webhookPort, async () => {
      const url = config.webhookUrl.replace(/\/$/, '') + '/webhook'
      await bot.api.setWebhook(url, { secret_token: secretToken })
      console.log(`[bot] webhook mode: listening on :${config.webhookPort}, registered ${url}`)
    })
  } else {
    // Long-polling: make sure no stale webhook is set.
    await bot.api.deleteWebhook({ drop_pending_updates: false }).catch(() => {})
    await bot.start({
      onStart: (info) => console.log(`[bot] long-polling as @${info.username} ✅`),
    })
  }
}

// Graceful shutdown for long-polling.
const stop = () => {
  console.log('[bot] shutting down...')
  bot.stop()
  process.exit(0)
}
process.once('SIGINT', stop)
process.once('SIGTERM', stop)

main().catch((err) => {
  console.error('[bot] fatal', err)
  process.exit(1)
})
