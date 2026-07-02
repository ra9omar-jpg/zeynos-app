# Zeynos Telegram Bot

A small [grammY](https://grammy.dev) bot for the Zeynos Kebab app. It:

- Launches the Zeynos PWA as a **Telegram Mini App** (WebApp button + chat menu button).
- Answers info commands: `/start`, `/menu`, `/order`, `/hours`, `/help`.
- Optionally forwards **new-order notifications** to a restaurant admin chat via a
  small HTTP endpoint the app can POST to.

No build step — plain ES modules, runs on **Node 18+**.

---

## 1. Configure

```bash
cd bot
cp .env.example .env
# edit .env and fill in the values
npm install
```

Required:

- `BOT_TOKEN` — from [@BotFather](https://t.me/BotFather).
- `WEBAPP_URL` — the **HTTPS** URL where the Zeynos PWA is deployed (Netlify/Vercel/…).
  Telegram Mini Apps require HTTPS; `http://localhost` will not work. For local testing,
  expose the Vite dev server through a tunnel (`ngrok http 3334` / `cloudflared`) and use
  that HTTPS URL.

> ⚠️ **Security:** the bot token that was shared in chat is compromised. Revoke it in
> BotFather (`/revoke`), then put the fresh token in `.env`. `.env` is git-ignored — never
> commit it.

## 2. Register commands + Mini App button (once)

```bash
npm run setup
```

This sets the slash-command list and, if `WEBAPP_URL` is a valid HTTPS URL, points the
chat menu button at the Mini App.

## 3. Run

```bash
npm start
```

By default it runs in **long-polling** mode — no public URL needed for the bot itself.
Open `t.me/<your-bot>` and send `/start`.

---

## Order notifications (optional)

When both `ADMIN_CHAT_ID` and `ORDER_WEBHOOK_SECRET` are set, `npm start` also opens a
tiny HTTP endpoint:

```
POST http://<bot-host>:<ORDER_WEBHOOK_PORT>/notify-order
Header: X-Webhook-Secret: <ORDER_WEBHOOK_SECRET>
Body (JSON):
{
  "orderId": "1042",
  "customerName": "Sara",
  "phone": "+45 12 34 56 78",
  "deliveryMethod": "Afhentning",
  "items": [
    { "name": "Shawarma Menu", "qty": 1, "price": 119 },
    { "name": "Cola 33cl", "qty": 2, "price": 15 }
  ],
  "total": 149,
  "note": "Ekstra chili tak"
}
```

The bot formats this and sends it to `ADMIN_CHAT_ID`.

**Finding `ADMIN_CHAT_ID`:** add the bot to the target chat/channel, send any message,
then open `https://api.telegram.org/bot<token>/getUpdates` and copy `message.chat.id`.

**Wiring the frontend:** call the endpoint from your checkout flow. Prefer routing the
call through your own backend/serverless function so `ORDER_WEBHOOK_SECRET` is never
shipped in browser code. A ready-to-use helper lives at
[`src/lib/notifyOrder.ts`](../src/lib/notifyOrder.ts) — it is a no-op unless
`VITE_ORDER_NOTIFY_URL` is set, so it is safe to import today.

---

## Webhook mode (optional)

For a hosted deployment you can switch from long-polling to webhooks:

```env
USE_WEBHOOK=true
WEBHOOK_URL=https://bot.yourdomain.com
WEBHOOK_PORT=8080
WEBHOOK_SECRET=<a long random string>
```

`npm start` will register `${WEBHOOK_URL}/webhook` with Telegram and serve it.

## Files

| File | Purpose |
|------|---------|
| `src/config.js` | Loads/validates env vars. |
| `src/bot.js` | Bot instance, commands, keyboards. |
| `src/menu.js` | Menu data (mirror of the app's menu) + `/menu` formatting. |
| `src/info.js` | Restaurant info + opening hours. |
| `src/orders.js` | Order formatting + optional notification HTTP endpoint. |
| `src/setup.js` | One-time command + Mini App button registration. |
| `src/index.js` | Entry point (long-polling / webhook). |

> Keep prices in `src/menu.js` in sync with `../src/data/menu.ts` and the real opening
> hours / phone number in `src/info.js`.
