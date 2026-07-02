// Menu data mirrored from the frontend (src/data/menu.ts) so the bot can render
// /menu without importing the TypeScript app. Keep prices in sync when they change.

export const menuItems = [
  { id: 'shawarma-menu', name: 'Shawarma Menu', price: 119, category: 'menu', popular: true },
  { id: 'zeynos-special-menu', name: 'Zeynos Special Menu', price: 139, category: 'menu', popular: true },
  { id: 'durum-kebab', name: 'Durum Kebab', price: 69, category: 'durum' },
  { id: 'kylling-durum', name: 'Kylling Durum', price: 72, category: 'durum' },
  { id: 'vegansk-falafel-durum', name: 'Vegansk Falafel Durum', price: 65, category: 'durum', vegansk: true },
  { id: 'pita-kebab', name: 'Pita Kebab', price: 59, category: 'pita' },
  { id: 'kylling-pita', name: 'Kylling Pita', price: 62, category: 'pita' },
  { id: 'pommes-frites', name: 'Pommes Frites', price: 25, category: 'tilbehor' },
  { id: 'logsalat', name: 'Løgsalat', price: 15, category: 'tilbehor' },
  { id: 'garlic-sauce', name: 'Garlic Sauce', price: 5, category: 'tilbehor' },
  { id: 'chili-sauce', name: 'Chili Sauce', price: 5, category: 'tilbehor', spicy: true },
  { id: 'ayran', name: 'Ayran', price: 20, category: 'drikke' },
  { id: 'cola-33cl', name: 'Cola 33cl', price: 15, category: 'drikke' },
  { id: 'pepsi-33cl', name: 'Pepsi 33cl', price: 15, category: 'drikke' },
  { id: 'fanta-33cl', name: 'Fanta 33cl', price: 15, category: 'drikke' },
  { id: 'faxe-kondi-33cl', name: 'Faxe Kondi 33cl', price: 15, category: 'drikke' },
  { id: 'sprite-33cl', name: 'Sprite 33cl', price: 15, category: 'drikke' },
  { id: 'vand', name: 'Vand', price: 10, category: 'drikke' },
]

const CATEGORY_LABELS = {
  menu: '🌯 Menuer',
  durum: '🌯 Durum',
  pita: '🥙 Pita',
  tilbehor: '🍟 Tilbehør',
  drikke: '🥤 Drikke',
}

const CATEGORY_ORDER = ['menu', 'durum', 'pita', 'tilbehor', 'drikke']

export function formatMenu() {
  const lines = ['<b>Zeynos Kebab — Menu</b>', '']
  for (const category of CATEGORY_ORDER) {
    const items = menuItems.filter((item) => item.category === category)
    if (items.length === 0) continue
    lines.push(`<b>${CATEGORY_LABELS[category]}</b>`)
    for (const item of items) {
      const tags = [item.popular ? '⭐' : '', item.spicy ? '🌶️' : '', item.vegansk ? '🌱' : '']
        .filter(Boolean)
        .join(' ')
      lines.push(`• ${item.name}${tags ? ' ' + tags : ''} — ${item.price} kr.`)
    }
    lines.push('')
  }
  lines.push('Alle priser i DKK. Bestil i appen 👇')
  return lines.join('\n')
}
