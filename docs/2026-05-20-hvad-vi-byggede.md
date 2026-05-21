# Zeynos App — Alt vi har bygget (2026-05-20)

## Kom i gang igen

```bash
cd /Users/Sara/zeynos-app
npm run dev
```

Åbn: http://localhost:3334/

---

## Hvad appen er

React/Vite/TypeScript PWA til Zeynos Kebab restaurant i Herlev.
Lyst design (hvid + rød #D32F2F + guld #FEB300). Font: Poppins.
Logo: `/public/logo.png` (det rigtige orange graffiti-logo).

---

## Sider og funktioner

| Side | Fil | Hvad den gør |
|------|-----|-------------|
| Velkomst | `src/pages/WelcomePage.tsx` | Logo-animation, +45 telefon-input med dansk flag, "Fortsæt som gæst" |
| Hjem | `src/pages/HomePage.tsx` | Dashboard for logget ind bruger |
| Menu/Bestilling | `src/pages/OrderPage.tsx` | Menukort med kategori-chips, tilføj til kurv |
| Kurv/Checkout | `src/pages/CheckoutPage.tsx` | Kurv + "Special instrukser" tekstfelt |
| Profil | `src/pages/ProfilePage.tsx` | Ordrehistorik + "Genbestil" 1-klik knap |
| Belønninger | `src/pages/RewardsPage.tsx` | 4 loyalitetsniveauer (Bronce/Sølv/Guld/Kebab Kongen) |
| Spil | `src/game/index.tsx` | Canvas platformer "Herlev Hustle" |

---

## Gæst-flow

Gæst (tryk "Fortsæt som gæst") ser kun 3 faner: Menu / Spil / Log ind.
Log ind-fanen sender dem tilbage til velkomst.
Fulde brugere ser alle 5 faner.

---

## Loyalitetsniveauer

```
Bronce (0-9 ordrer)   → brand lokal_fire_department
Sølv   (10-24 ordrer) → gra workspace_premium
Guld   (25-49 ordrer) → gul star
Kebab Kongen (50+)    → rod military_tech
```

---

## Spillet: Herlev Hustle

### Filer
| Fil | Ansvar |
|-----|--------|
| `src/game/engine.ts` | Hoved-loop, rendering, HUD, overlays |
| `src/game/player.ts` | Spillerbevægelse, hop, powerups |
| `src/game/enemies.ts` | Fjendpatrulje, kantdetektering |
| `src/game/physics.ts` | Tyngdekraft, kollision, kamera |
| `src/game/levels.ts` | 10 baner med huller i gulvet |
| `src/game/sprites.ts` | Sprite-cache, baggrunde, isAssetsReady() |
| `src/game/input.ts` | Tastatur + D-pad knapper |
| `src/game/types.ts` | Alle TypeScript-typer |
| `src/game/index.tsx` | React-wrapper, D-pad UI, share-kort |

### Spil-konstanter (physics.ts)
```
GRAVITY        = 2600
JUMP_FORCE     = -660
PLAYER_SPEED   = 185
ENEMY_SPEED    = 65
CHILI_SPEED    = 185 * 1.55
```

### Vigtige features
- **Coyote time**: 0.10s hop-vindue efter man forlader kanten
- **Jump buffer**: 0.12s — hop gemmes og udloses ved landing
- **Checkpoint respawn**: dor man i hul → spawn 180px bag sin fremgang
- **10 baner**: bredde 3000–5000px, huller der kræver hop
- **D-pad**: synlige knapper (venstre/højre + rød hop-knap)
- **Loading overlay**: logo + "Indlæser spil..." mens sprites loades
- **Share-kort**: efter game over/sejr — del score, spil igen

### Powerups
- Chili: +55% hastighed, 12 sek
- Garlic: uovervindelig skjold, 12 sek
- Mega: stoerst karakter, 1.3x hophoejde, 12 sek

### HUD
- Venstre: score (pt)
- Midten: BANE X/10
- Hoejre: BEDST: X (guld)
- Under: 3 hjerter (liv)
- Hoejre under: aktiv powerup-label

---

## Sprite-billeder

Alle sprites ligger i `/public/game-new/`:
```
/game-new/hero/      — helt (idle/run/jump for none/chili/garlic/mega)
/game-new/enemies/   — 6 fjendtyper (onion/sauce/fire/envelope/fries/scooter)
/game-new/powerups/  — chili/garlic/mega/master
/game-new/bg/        — level1.png, level2.png, level3.png (bagggrunde)
```

Hvid baggrund fjernes automatisk via OffscreenCanvas (tærskel 218 på alle 3 RGB-kanaler).

---

## Design-system

```
Baggrund:     #FFFFFF
Primær (CTA): #D32F2F (rod)
Guld:         #FEB300
Tekst:        #1A1A1A
Graa kant:    #E5DDD9
Lys baggrund: #F5F1EE
Font:         Poppins (alle vagte)
```

---

## Naeste skridt (hvis du vil fortsaette)

- [ ] Test spillet i browser — hop, huller, D-pad, share-kort
- [ ] Commit i GitHub Desktop naar du er tilfreds
- [ ] Deploy via Netlify naar klar

---

## Hvad vi IKKE byggede (naevnt men ikke implementeret)

- Byg-din-shawarma customization modal
- Streak-bonus i spillet
- "Populaere valg" sektion på menusiden
