# Design System — Fabricloop BD

> **Inspired by Supabase.com** — dark-mode-native, emerald-green brand accent, Circular/Inter typography, border-depth model, no shadows.

---

## 1. Visual Theme & Atmosphere

Fabricloop's design system is a dark-mode-native developer platform that channels the aesthetic of Supabase — deep black backgrounds (`#0f0f0f`, `#171717`) with emerald green accents (`#3ecf8e`, `#00c573`).

Typography is built on `Circular` (falling back to `Inter`). The monospace companion `Source Code Pro` appears for uppercase technical labels.

**Key Characteristics:**
- Dark-mode-native: near-black backgrounds (`#0f0f0f`, `#171717`)
- Emerald green brand accent (`#3ecf8e`, `#00c573`) — used sparingly
- Circular font — geometric sans-serif
- Source Code Pro for uppercase technical labels
- HSL-based color tokens with alpha channels for translucent layering
- Pill buttons (9999px) for primary CTAs, 6px radius for secondary
- Neutral gray scale from `#171717` through `#898989` to `#fafafa`
- Border-depth model — depth through border contrast, **no box-shadows**
- Radix color primitives (crimson, purple, violet, indigo, yellow, slate)

---

## 2. Color Palette & Roles

### Brand
| Token | Value | Usage |
|-------|-------|-------|
| Supabase Green | `#3ecf8e` | Logo, accent borders, active states |
| Green Link | `#00c573` | Interactive links and actions |
| Green Border | `rgba(62, 207, 142, 0.3)` | Subtle green border accent |

### Neutral Scale (Dark Mode)
| Name | Value | Usage |
|------|-------|-------|
| Near Black | `#0f0f0f` | Primary button background |
| Dark | `#171717` | Page background, primary canvas |
| Dark Border | `#242424` | Section dividers |
| Border Dark | `#2e2e2e` | Card borders |
| Mid Border | `#363636` | Button borders |
| Border Light | `#393939` | Secondary borders |
| Dark Gray | `#898989` | Muted text |
| Off White | `#fafafa` | Primary text |

### CSS Custom Properties (`:root`)
```src/index.css
--sb-bg: #171717
--sb-bg-deep: #0f0f0f
--sb-surface: #1b1b1b
--sb-surface-2: rgba(41, 41, 41, 0.84)
--sb-border-subtle: #242424
--sb-border: #2e2e2e
--sb-border-strong: #363636
--sb-border-green: rgba(62, 207, 142, 0.3)
--sb-text: #fafafa
--sb-text-secondary: #b4b4b4
--sb-text-muted: #898989
--sb-green: #3ecf8e
--sb-green-link: #00c573
```

---

## 3. Typography

### Font Stack
```src/index.css
--font-sans: "Circular", "Circular Std", "Inter", "Helvetica Neue", Helvetica, Arial, ui-sans-serif
--font-heading: same as --font-sans
--font-mono: "Source Code Pro", "Office Code Pro", Menlo, Monaco, Consolas, monospace
```

### Scale
| Role | Size | Weight | Line Height | Notes |
|------|------|--------|-------------|-------|
| Display Hero | 72px | 400 | 1.00 | Zero-leading — compressed density |
| Section Heading | 36px | 400 | 1.25 | Feature section titles |
| Card Title | 24px | 400 | 1.33 | letter-spacing: -0.16px |
| Body | 16px | 400 | 1.50 | Standard body text |
| Button / Nav | 14px | 500 | 1.14 | Only place for weight 500 |
| Code Label | 12px | 400 | 1.33 | Source Code Pro, uppercase, 1.2px tracking |

---

## 4. Component Styles

### Buttons (defined in `index.css`)
| Class | Shape | Background | Border | Text | Usage |
|-------|-------|-----------|--------|------|-------|
| `.sb-btn-primary` | Pill (9999px) | `#0f0f0f` | `1px solid #fafafa` | `#fafafa` | Primary CTA |
| `.sb-btn-secondary` | Pill (9999px) | `#0f0f0f` | `1px solid #2e2e2e` | `#fafafa` | Secondary action |

### Cards & Panels
| Class | Background | Border | Radius |
|-------|-----------|--------|--------|
| `.sb-card` | `rgba(23,23,23,0.92)` | `1px solid var(--sb-border)` | 16px |
| `.sb-card-muted` | `rgba(41,41,41,0.84)` | `1px solid var(--sb-border)` | 16px |
| `.sb-panel` | `rgba(23,23,23,0.92)` | `1px solid var(--sb-border)` | 16px |

### Inputs
| Class | Background | Border | Focus |
|-------|-----------|--------|-------|
| `.sb-input`, `.sb-select`, `.sb-textarea` | `rgba(15,15,15,0.84)` | `1px solid var(--sb-border)` | green + glow |

### Role Pill
```src/index.css
.sb-role-pill {
  border: 1px solid var(--sb-border-green);
  background: rgba(62,207,142,0.08);
  color: var(--sb-green);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  border-radius: 9999px;
}
```

---

## 5. Page-level Skin Classes

### `.sb-dashboard-page`
Applied to **Admin, Seller, and Buyer** dashboard root `<div>`. Provides the radial green + purple ambient gradient background.

```src/index.css
.sb-dashboard-page {
  background:
    radial-gradient(circle at 12% 0%, rgba(62,207,142,0.1), transparent 28rem),
    radial-gradient(circle at 88% 14%, hsla(251,63%,63%,0.08), transparent 30rem),
    var(--sb-bg);
  color: var(--sb-text);
}
```

### `.sb-marketplace-page`
Applied to the public Marketplace `<div>`. Same ambient treatment.

### `.sb-sidebar-item-active`
Applied to the **active nav item** in all dashboard sidebars.

```src/index.css
.sb-sidebar-item-active {
  background: rgba(62,207,142,0.08) !important;
  border: 1px solid var(--sb-border-green) !important;
  color: var(--sb-green) !important;
}
```

### `.sb-marketplace-card`
Applied to each fabric product card in the Marketplace listing.

```src/index.css
.sb-marketplace-card {
  background: rgba(23,23,23,0.92);
  border: 1px solid var(--sb-border);
  border-radius: 16px;
  overflow: hidden;
  transition: border-color 160ms ease, transform 160ms ease;
}
.sb-marketplace-card:hover {
  border-color: var(--sb-border-green);
  transform: translateY(-2px);
}
```

---

## 6. Role-based UI Surfaces

### Admin Dashboard (`/admin`)
- **Root class:** `sb-dashboard-page`
- **Active sidebar nav:** `sb-sidebar-item-active`
- **Header accent:** Rose/red gradient profile banner
- **Tabs:** Overview, User Management, Marketplace Approvals, Monetization & Plans, Transaction Logs, Platform Settings, Fraud Monitoring, Partner Applications, Support Tickets, My Profile
- **Language toggle** (EN / বাং) in sidebar footer

### Seller Dashboard (`/seller-dashboard`)
- **Root class:** `sb-dashboard-page`
- **Active sidebar nav:** `sb-sidebar-item-active`
- **Sidebar footer card:** "Verified Supplier — Your store is live on FabricLoop marketplace."
- **Collapsible sidebar** (260px expanded / 80px collapsed)
- **POS sub-navigation:** Overview, POS Terminal, Product Management, Quotations, Sales & Returns, Purchases
- **Tabs:** Overview, POS & Inventory, Clients, Leads & RFQs, Accounting, Analytics, Subscription, My Profile, Settings

### Buyer Dashboard (`/buyer-dashboard`)
- **Root class:** `sb-dashboard-page`
- **Active sidebar nav:** Tailwind `bg-dash-accent` (consistent with seller/admin)
- **AI Search bar:** drag-and-drop image search, visual search, upgrade modal
- **Tabs:** Overview, Marketplace & AI Search, Subscription, Procurement Planner, My RFQs, Order History, CRM & Quotes, Sustainability, My Profile, Settings

### Marketplace (`/marketplace`)
- **Root class:** `sb-marketplace-page`
- **Product cards:** `.sb-marketplace-card` with green border-glow on hover
- **Hero section:** `#0f0f0f/70` + `backdrop-blur-xl`, role pill, stat signal card
- **Search bar:** `.sb-input` + `.sb-btn-primary`
- **Filters sidebar:** `.sb-panel` with `.sb-card-accent` (green border) for the "New products only" toggle
- **Product data chips:** `#0f0f0f/70` background, `#242424` border, `sb-label` caption
- **Action buttons per card:** `sb-btn-primary` (Request Quote), `sb-btn-secondary` (WhatsApp, Add to Cart, Details)

---

## 7. Layout Principles

### Spacing System
- Base unit: 8px
- Scale: `1px 4px 6px 8px 12px 16px 20px 24px 32px 40px 48px 90px 96px 128px`
- Major section spacing: 90–128px

### Grid & Container
- `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Dashboard: fixed sidebar (260px) + fluid main content
- Marketplace: sticky filter sidebar (288px) + fluid product list

### Dashboard Shell Layout
```
DashboardHeader (fixed top, h-[64px])
└── flex pt-[64px]
    ├── Sidebar (fixed left, top-[64px] to bottom)
    │   ├── User avatar + role badge
    │   ├── Nav items (rounded-3xl buttons)
    │   └── Footer card (language / health)
    └── Main content (md:ml-[260px])
        ├── Page header (greeting, breadcrumb pill, CTA)
        └── Tab content
```

### Border Radius Scale
| Usage | Value |
|-------|-------|
| Ghost buttons | 6px |
| Inputs | 12px |
| Cards/panels | 16px |
| Sidebar nav items | 9999px (rounded-3xl) |
| Pill buttons | 9999px |

---

## 8. Depth & Elevation

| Level | Treatment |
|-------|-----------|
| Flat (0) | Border `#2e2e2e`, no shadow |
| Hover (1) | Border `#363636` |
| Focus (2) | `0 0 0 1px rgba(62,207,142,0.16)` |
| Brand accent (3) | Border `rgba(62,207,142,0.3)` |

**No `box-shadow` on cards.** Depth is communicated exclusively through border color progression.

---

## 9. Implementation Files Changed

| File | Change |
|------|--------|
| `frontend/src/index.css` | Added `.sb-dashboard-page`, `.sb-marketplace-page`, `.sb-panel`, `.sb-input/.sb-select/.sb-textarea`, `.sb-role-pill`, `.sb-sidebar-item-active`, `.sb-marketplace-card` |
| `frontend/src/pages/Marketplace.tsx` | Full rewrite to dark Supabase design — hero section, `.sb-marketplace-page`, `.sb-marketplace-card`, `.sb-btn-primary/secondary`, `.sb-role-pill`, `.sb-panel`, `.sb-input`, `.sb-card-accent` |
| `frontend/src/pages/seller/SellerDashboardShell.tsx` | Root `<div>` class → `sb-dashboard-page`; sidebar active nav → `sb-sidebar-item-active` |
| `frontend/src/pages/BuyerDashboard.tsx` | Root `<div>` class → `sb-dashboard-page`; sidebar active nav → `sb-sidebar-item-active` |
| `frontend/src/pages/AdminDashboard.tsx` | Root `<div>` class → `sb-dashboard-page`; sidebar active nav → `sb-sidebar-item-active` |
| `frontend/src/pages/Login.tsx` | Full rewrite — dark `.sb-card` form, `.sb-input` fields, `.sb-btn-primary` submit, `.sb-role-pill` demo badge, `.sb-label` captions, ambient glow blobs, Fabricloop logo, green links |

---

## 10. Backend API Summary

The backend (`backend/src/index.ts`) is an Express.js server on Firebase Functions.

### Route Map
| Prefix | Module | Auth |
|--------|--------|------|
| `/api/v1/auth` | `auth.routes.ts` | Public (rate-limited) |
| `/api/v1/inventory` | `inventory.routes.ts` | Protected |
| `/api/v1/orders` | `order.routes.ts` | Protected |
| `/api/v1/rfqs` | `rfqs.routes.ts` | Protected |
| `/api/v1/clients` | `client.routes.ts` | Protected (Seller) |
| `/api/v1/ai` | `ai.routes.ts` | Protected (rate + plan limits) |
| `/api/v1/subscriptions` | `subscription.routes.ts` | Protected |
| `/api/v1/payments` | `payment.routes.ts` | Protected (rate-limited) |
| `/api/v1/admin` | `admin.routes.ts` | Admin only |
| `/api/v1/admin/users` | `admin-users.routes.ts` | Admin only |
| `/api/v1/admin/transactions` | `admin-transactions.routes.ts` | Admin only |
| `/api/v1/admin/tickets` | `admin-tickets.routes.ts` | Admin only |
| `/api/v1/partners` | `partner.routes.ts` | Public (rate-limited) |
| `/api/v1/watchlist` | `watchlist.routes.ts` | Protected |
| `/api/v1/expenses` | `expenses.routes.ts` | Protected (Seller) |
| `/api/v1/purchases` | `purchases.routes.ts` | Protected (Seller) |
| `/api/v1/upload` | `upload.routes.ts` | Protected |

### Rate Limiters
| Limiter | Window | Max | Routes |
|---------|--------|-----|--------|
| General | 60s | 100 | All `/api/*` |
| Auth | 60s | 15 | `/api/v1/auth` |
| Payment | 10min | 10 | `/api/v1/payments` |
| Subscription | 15min | 10 | `/api/v1/subscriptions` |
| AI | 60s | 30 | `/api/v1/ai` |
| Partner apply | 1hr | 3 | `/api/v1/partners` |

### Security Middleware
- **Helmet** — HTTP security headers
- **CORS** — restricted to `fabricloop.com`, `fabricloopbd.com`, `localhost:*`
- **JWT authentication** — via `authenticateToken` middleware
- **Role guards** — `requireRole(['ADMIN'])`, `requireRole(['SELLER'])` etc.

---

## 11. Agent Prompt Guide

### Quick Reference — Dark Page
```
Background: #171717 (page) / #0f0f0f (button, deep surface)
Text: #fafafa (primary) / #b4b4b4 (secondary) / #898989 (muted)
Brand: #3ecf8e (green) / #00c573 (links)
Borders: #242424 (subtle) / #2e2e2e (standard) / #363636 (prominent)
Green border: rgba(62, 207, 142, 0.3)
```

### Example Component Prompts
- **Hero:** `#171717` bg, 72px Circular 400 weight, line-height 1.00, `#fafafa` text. Sub-text 16px `#b4b4b4`. Pill CTA `sb-btn-primary`.
- **Product card:** `.sb-marketplace-card` wrapper. Title 24px Circular 400 letter-spacing -0.16px. Data chips on `#0f0f0f/70`. Footer: `sb-btn-primary` + `sb-btn-secondary`.
- **Dashboard sidebar item active:** `.sb-sidebar-item-active` — green tinted bg + green border.
- **Role pill:** `.sb-role-pill` — mono uppercase, green border, green text.
- **Filter panel:** `.sb-panel` — `rgba(23,23,23,0.92)` bg, `#2e2e2e` border, 16px radius.

---

## 12. Do's and Don'ts

### Do
- Use `.sb-dashboard-page` on every dashboard root element
- Use `.sb-marketplace-page` on the marketplace root
- Use `.sb-sidebar-item-active` for the active sidebar nav item
- Use `.sb-role-pill` for role/status indicators
- Use `.sb-btn-primary` and `.sb-btn-secondary` for all CTA buttons
- Use `.sb-panel` and `.sb-card` for all card surfaces
- Create depth via border progression: `#242424` → `#2e2e2e` → `#363636`
- Use `var(--sb-green)` (`#3ecf8e`) only for identity markers — not backgrounds
- Stick to font weight 400 for everything; 500 only for buttons/nav

### Don't
- Don't add `box-shadow` to cards — use border contrast instead
- Don't use `bg-white` or `bg-gray-*` anywhere in dashboards
- Don't use bold (700) text weight
- Don't apply green to large surfaces or backgrounds
- Don't increase hero `line-height` above 1.00
- Don't use warm colors (crimson, orange) as primary design elements
- Don't forget the `.sb-dashboard-page` / `.sb-marketplace-page` root class
