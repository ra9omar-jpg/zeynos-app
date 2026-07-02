import type { CartItem } from '../types'

// Optional integration with the Telegram bot's order-notification endpoint.
//
// This is a no-op unless `VITE_ORDER_NOTIFY_URL` is defined at build time.
// Point it at a small backend/serverless proxy that injects the bot's
// `X-Webhook-Secret` header before forwarding to the bot's `/notify-order`
// endpoint — the secret must never be shipped in browser code.
//
// See bot/README.md for the endpoint contract.

export interface OrderNotification {
  orderId?: string
  customerName?: string
  phone?: string
  deliveryMethod?: string
  items: { name: string; qty: number; price: number; customizations?: string }[]
  total: number
  note?: string
}

export function buildOrderNotification(
  cart: CartItem[],
  extra: Omit<OrderNotification, 'items' | 'total'> = {},
): OrderNotification {
  const items = cart.map((item) => ({
    name: item.name,
    qty: item.qty,
    price: item.price,
    customizations: item.customizations,
  }))
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  return { ...extra, items, total }
}

/**
 * Sends an order to the notification endpoint if configured.
 * Never throws — notification failures must not block checkout.
 * Returns true if the notification was accepted, false otherwise.
 */
export async function notifyOrder(order: OrderNotification): Promise<boolean> {
  const url = import.meta.env?.VITE_ORDER_NOTIFY_URL as string | undefined
  if (!url) return false
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    })
    return res.ok
  } catch {
    return false
  }
}
