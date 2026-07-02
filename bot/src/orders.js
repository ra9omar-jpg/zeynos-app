import { createServer } from 'node:http'
import { config } from './config.js'

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// Format an incoming order into a Telegram HTML message for the admin chat.
export function formatOrder(order) {
  const lines = ['🧾 <b>Ny bestilling</b>']
  if (order.orderId) lines.push(`Ordre #${escapeHtml(order.orderId)}`)
  lines.push('')

  if (order.customerName) lines.push(`👤 ${escapeHtml(order.customerName)}`)
  if (order.phone) lines.push(`📞 ${escapeHtml(order.phone)}`)
  if (order.deliveryMethod) lines.push(`🚗 ${escapeHtml(order.deliveryMethod)}`)
  if (order.customerName || order.phone || order.deliveryMethod) lines.push('')

  const items = Array.isArray(order.items) ? order.items : []
  for (const item of items) {
    const qty = Number(item.qty) || 1
    const price = Number(item.price) || 0
    const lineTotal = qty * price
    lines.push(`• ${qty}× ${escapeHtml(item.name)} — ${lineTotal} kr.`)
    if (item.customizations) lines.push(`    <i>${escapeHtml(item.customizations)}</i>`)
  }

  const computedTotal =
    typeof order.total === 'number'
      ? order.total
      : items.reduce((sum, item) => sum + (Number(item.qty) || 1) * (Number(item.price) || 0), 0)

  lines.push('')
  lines.push(`<b>I alt: ${computedTotal} kr.</b>`)
  if (order.note) {
    lines.push('')
    lines.push(`📝 <i>${escapeHtml(order.note)}</i>`)
  }
  return lines.join('\n')
}

// Basic runtime validation of an order payload.
function validateOrder(payload) {
  if (!payload || typeof payload !== 'object') return 'body must be a JSON object'
  if (!Array.isArray(payload.items) || payload.items.length === 0) return 'items[] is required'
  for (const item of payload.items) {
    if (!item || typeof item.name !== 'string' || !item.name.trim()) {
      return 'each item needs a name'
    }
  }
  return null
}

function readBody(req, limitBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > limitBytes) {
        reject(new Error('payload too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

// Starts a small HTTP server that the frontend (or a backend) can POST orders to.
// Only enabled when both ORDER_WEBHOOK_SECRET and ADMIN_CHAT_ID are configured.
export function startOrderWebhook(bot) {
  if (!config.orderWebhookSecret || !config.adminChatId) {
    console.log('[orders] order webhook disabled (set ORDER_WEBHOOK_SECRET and ADMIN_CHAT_ID to enable)')
    return null
  }

  const server = createServer(async (req, res) => {
    // CORS preflight support so a browser client can POST directly if needed.
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Webhook-Secret')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')

    if (req.method === 'OPTIONS') {
      res.writeHead(204).end()
      return
    }

    if (req.method === 'GET' && req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: true }))
      return
    }

    if (req.method !== 'POST' || (req.url || '').split('?')[0] !== '/notify-order') {
      res.writeHead(404, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, error: 'not found' }))
      return
    }

    const secret = req.headers['x-webhook-secret']
    if (secret !== config.orderWebhookSecret) {
      res.writeHead(401, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, error: 'unauthorized' }))
      return
    }

    let payload
    try {
      payload = JSON.parse(await readBody(req))
    } catch {
      res.writeHead(400, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, error: 'invalid JSON' }))
      return
    }

    const validationError = validateOrder(payload)
    if (validationError) {
      res.writeHead(400, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, error: validationError }))
      return
    }

    try {
      await bot.api.sendMessage(config.adminChatId, formatOrder(payload), { parse_mode: 'HTML' })
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: true }))
    } catch (err) {
      console.error('[orders] failed to notify admin chat', err)
      res.writeHead(502, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, error: 'failed to send notification' }))
    }
  })

  server.listen(config.orderWebhookPort, () => {
    console.log(`[orders] order webhook listening on :${config.orderWebhookPort} (POST /notify-order)`)
  })
  return server
}
