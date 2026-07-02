/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional endpoint the checkout flow POSTs orders to; see src/lib/notifyOrder.ts */
  readonly VITE_ORDER_NOTIFY_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
