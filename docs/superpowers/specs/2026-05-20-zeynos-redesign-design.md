# Zeynos App — Full Redesign + New Game

**Date:** 2026-05-20  
**Status:** Approved

---

## 1. Scope

Complete visual overhaul of the existing React/Vite/Tailwind PWA at `/Users/Sara/zeynos-app/` + full game replacement. Based on: 12-screen Stitch reference (`stitch_eynos_kebab_digital_experience/`) and new pixel-art asset pack (`/Users/Sara/Desktop/ranis fil/Zeynos/Ny spil/`).

---

## 2. Design System

**Colors (replace existing tailwind.config.ts):**
- Background: `#131313` (Night Market dark)
- Surface containers: `#0e0e0e` → `#353534` (tonal stacking)
- Primary: `#ffb3ac` (chili pink — used for text/icons on dark)
- Primary container: `#d32f2f` (chili red — CTAs, buttons)
- Secondary container: `#feb300` (gold — loyalty points, level badges)
- On-surface: `#e5e2e1` (cream white text)
- Cream card surface: `#FFFDE7` (floating product cards)

**Typography:**
- Headlines/body: `Geist` (Google Fonts)
- Labels/data/prices: `Space Mono` (monospace — receipt/game feel)

**Shape:** min 24px card radius, pill buttons (rounded-full)

**Elevation:** tonal stacking (no shadows except cream cards: `0px 20px 40px rgba(0,0,0,0.4)`)

---

## 3. App Pages (12 screens)

| # | Screen | Key elements |
|---|--------|-------------|
| 1 | Splash | Logo animation, pixel-art kebab icon, "DEN BEDSTE STREET FOOD I BYEN" |
| 2 | Login/Guest | Phone number input, SMS flow, guest option |
| 3 | Dashboard | Points balance, level badge, stamp card, today's deal, reorder, leaderboard teaser |
| 4 | Menu | Category tabs (horizontal scroll), cream product cards with food photo, price in Space Mono |
| 5 | Customize order | Build-your-own flow, modifier chips, running total |
| 6 | Cart + Checkout | Item list, points earned preview, Apple Pay / card |
| 7 | Order status | Live status steps (Afventer → Accepteret → Klar) |
| 8 | Rewards | Points balance, stamp card (10 slots), member levels (Bronze/Sølv/Guld), coupons |
| 9 | Game page | Game canvas embedded, score HUD, "Spil nu" pill button, leaderboard below |
| 10 | Leaderboard/Prizes | Top 10 this week, prize display, user's rank |
| 11 | Profile | Order history, saved payment, settings, logout |
| 12 | Admin dashboard | Incoming orders, accept/reject, menu toggle, push send |

**Bottom nav (5 tabs):** Hjem · Menu · Rewards · Game · Profil

---

## 4. Game — Yasins Kebab Quest

**Delete:** `src/game-v2/`, `public/mario-game/`, `public/game/`

**New assets** (copy from Ranis folder to `public/game-new/`):
- `hero/`: 18 sprites — default/kebab-master/chili/garlic/mega-durum × idle/run/jump
- `enemies/`: 6 types × idle/run/jump (onion, hooded-sauce-carrier, fire-demon, winged-envelope, angry-fries, scooter)
- `powerups/`: 4 items (kebab-master, chili-flower, garlic-orb, mega-durum-star)
- `obstacles/`: kebab-box, toast-stack, burger-crate
- `backgrounds/`: 10 level backgrounds (Herlev, Kebab-kælder, etc.)

**Engine:** Canvas 2D, no external deps, replacing game-v2.  
Architecture: `engine.ts` (game loop) · `physics.ts` (gravity, collision) · `player.ts` · `enemies.ts` · `levels.ts` · `sprites.ts` (asset loader + white-bg removal) · `input.ts`

**Gameplay:**
- Side-scrolling platformer
- Hop: spacebar / tap
- Enemies patrol platforms, reverse on edge
- Stomp enemies (jump on top) to defeat
- Collect powerups for abilities (chili = speed, garlic = shield, mega = size+strength)
- Score: 10pts/coin, 50pts/enemy stomp, 100pts/level complete
- 3 lives → game over
- 3 playable levels (Herlev, Kebab-kælder, Chili-tunnel) for MVP; 10 total in spec

**Integration:**
- `GamePage.tsx` embeds the canvas via React component (not iframe)
- Score posted to localStorage leaderboard on game over
- Win screen → share prompt

---

## 5. Architecture Notes

- Keep existing `App.tsx` routing structure (page-based state machine)
- Keep `store.ts` context
- Replace all page components with redesigned versions
- Replace `tailwind.config.ts` color tokens and font families
- Add Geist + Space Mono to `index.html` via Google Fonts link

---

## 6. Out of Scope (MVP)

- Real SMS auth (mock phone login)
- Real payment processing (mock checkout)
- Real backend / order management
- Push notifications
- QR scan
- Social share image generation
- Anti-cheat server validation
