# Fabricloop BD — B2B Fabric Marketplace

> Digitizing Islampur's deadstock fabric trade — the largest concentration of surplus textile in South Asia.

## Architecture

```
Fabric_islampur/
├── frontend/          # React + Vite + TypeScript + Tailwind
├── backend/           # Express + TypeScript + Firebase Functions
├── ai-service/        # FastAPI (Python) — visual search & cataloging
├── docker-compose.yml # Local dev environment
├── firebase.json      # Firebase hosting + functions config
├── firestore.rules    # Firestore security rules
└── firestore.indexes.json
```

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+
- Python 3.12+ (for ai-service)

### Install Dependencies

```bash
npm run install:all
```

### Development

```bash
# Run frontend + backend concurrently
npm run dev

# Or run individually:
npm run dev:frontend   # http://localhost:5173
npm run dev:backend    # http://localhost:4000
```

### Docker

```bash
docker-compose up
```

Services:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:4000
- **AI Service:** http://localhost:8000

### Build

```bash
npm run build
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 6, TypeScript, Tailwind CSS 3 |
| Backend | Express.js, TypeScript, Firebase Admin SDK |
| AI Service | FastAPI, Python 3.12 |
| Database | Firestore |
| Auth | Firebase Auth + JWT |
| Hosting | Firebase Hosting + Cloud Functions |
| Payments | bKash, Nagad |

## Design System

See [design.md](./design.md) for the full dark-mode Supabase-inspired design system.

## Product Specification

See [SaaS_UPGRADE.md](./SaaS_UPGRADE.md) for the complete PRD with feature matrix, monetization, and roadmap.

## Environment Variables

### Backend (`backend/.env`)
```
NODE_ENV=development
PORT=4000
JWT_SECRET=your-secret
GOOGLE_APPLICATION_CREDENTIALS=./firebase-service-account.json
```

### Frontend
Firebase config is loaded from Vite env vars (`VITE_FIREBASE_*`).

## API Routes

| Prefix | Module | Auth |
|--------|--------|------|
| `/api/v1/auth` | Authentication | Public |
| `/api/v1/inventory` | Inventory CRUD | Protected |
| `/api/v1/orders` | Order management | Protected |
| `/api/v1/rfqs` | RFQ + bids | Protected |
| `/api/v1/clients` | CRM | Seller only |
| `/api/v1/ai` | AI search & catalog | Protected |
| `/api/v1/subscriptions` | Plans & billing | Protected |
| `/api/v1/payments` | bKash/Nagad payments | Protected |
| `/api/v1/admin` | Platform admin | Admin only |
| `/api/v1/partners` | Partner applications | Public |
| `/api/v1/watchlist` | Buyer watchlist | Protected |
| `/api/v1/expenses` | Seller expenses | Seller only |
| `/api/v1/purchases` | Seller purchases | Seller only |
| `/api/v1/upload` | File uploads | Protected |

## License

ISC
