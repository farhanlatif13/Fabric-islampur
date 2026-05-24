# Fabricloop BD — International-Grade SaaS Product Requirements Document

> **Version:** 2.0 · **Status:** Active · **Last Updated:** April 2026
> **North Star Metric:** Verified B2B GMV (Gross Merchandise Value)

---

## 1. Executive Summary

Fabricloop is a B2B SaaS marketplace digitizing Islampur's leftover (deadstock) fabric trade—the largest concentration of surplus textile in South Asia. The platform connects local fabric sellers with domestic and international buyers through AI-powered inventory cataloging, visual search, and a sustainability-focused supply chain.

This document upgrades the original product specification to international SaaS standards, adding market sizing, competitive analysis, detailed personas, a prioritized feature matrix, monetization strategy, integration roadmap, compliance targets, and a phased go-to-market plan.

---

## 2. Market Sizing

| Metric | Value | Rationale |
|--------|-------|-----------|
| **TAM** (Total Addressable Market) | **$12.4B** | Global textile deadstock & surplus market (Ellen MacArthur Foundation, 2024) |
| **SAM** (Serviceable Available Market) | **$1.8B** | South Asian B2B deadstock trade (Bangladesh, India, Pakistan, Sri Lanka) |
| **SOM** (Serviceable Obtainable Market) | **$42M** | Islampur hub + adjacent Bangladeshi textile clusters within 3 years |

### Deadstock Opportunity Framing

- **~15%** of all fabric produced globally becomes deadstock (McKinsey, State of Fashion 2024)
- Islampur alone handles an estimated **$200M+/year** in surplus fabric trade, largely offline
- The platform captures value by reducing information asymmetry, enabling price discovery, and providing sustainability credentials for international buyers seeking verified circular-sourcing

---

## 3. Strategic Positioning

### 3.1 Competitive Moat Analysis

| Moat Type | Description | Defensibility |
|-----------|-------------|---------------|
| **Data Network Effect** | Every product listing adds to the AI visual-search index; more listings → better search → more buyers → more listings | High — compounding advantage over time |
| **Switching Cost** | Sellers build catalogs, trade history, verified badges, and buyer relationships on-platform | Medium-High — data lock-in grows with usage |
| **Sustainability Credential** | Platform-issued sustainability reports (HIGG Index-compatible) give buyers auditable proof of circular sourcing | High — regulatory moat as EU CSRD enforcement increases |
| **Local Trust Infrastructure** | On-ground verification, NID-linked seller identity, and Islampur-specific knowledge | Very High — impossible to replicate remotely |

### 3.2 Competitive Landscape

| Competitor | Geography | Model | Gap Fabricloop Fills |
|------------|-----------|-------|----------------------|
| Alibaba / 1688 | China-centric | General B2B | No deadstock focus, no sustainability proof |
| Textiledeal | EU | Deadstock marketplace | No South Asian supply chain |
| Queen of Raw | US | Deadstock marketplace | Premium pricing, no local ops in Bangladesh |
| Local brokers (Islampur) | Islampur | Offline / WhatsApp | No price transparency, no AI search, no audit trail |

**Fabricloop's unique position:** Only platform combining **local on-ground trust** + **AI cataloging** + **sustainability credentials** for the world's largest deadstock source.

---

## 4. User Personas

### Persona 1: Rahim the Fabric Seller 🧵

| Attribute | Detail |
|-----------|--------|
| **Role** | Small-to-medium fabric shop owner in Islampur |
| **Age** | 35–55 |
| **Tech Comfort** | Basic smartphone, WhatsApp fluent, limited English |
| **Jobs-to-be-Done** | List surplus fabric → Get discovered by new buyers → Receive payments digitally → Track sales |
| **Pain Points** | Relies on brokers (10–15% commission), no pricing data, no buyer reach beyond local market |
| **Success Metric** | 20%+ increase in buyer inquiries within 60 days of listing |

### Persona 2: Nasreen the Domestic Buyer 👗

| Attribute | Detail |
|-----------|--------|
| **Role** | Garment factory sourcing manager (Dhaka/Chittagong) |
| **Age** | 28–45 |
| **Tech Comfort** | Comfortable with desktop/mobile apps, some ERP experience |
| **Jobs-to-be-Done** | Find specific fabric specs fast → Compare prices → Place bulk orders → Get deliveries tracked |
| **Pain Points** | Drives to Islampur physically to inspect fabric, no price benchmarking, unreliable quality info |
| **Success Metric** | 30% reduction in sourcing time + verified quality before purchase |

### Persona 3: Kamal the Partner/Aggregator 🤝

| Attribute | Detail |
|-----------|--------|
| **Role** | Large textile aggregator or cooperative leader managing 20+ sellers |
| **Age** | 40–60 |
| **Tech Comfort** | Moderate — uses assistants for digital tasks |
| **Jobs-to-be-Done** | Onboard sellers in his network → Manage multi-seller catalog → Receive commission → White-label the marketplace |
| **Pain Points** | Coordination happens via phone calls, no unified catalog, no commission tracking |
| **Success Metric** | Manage 50+ sellers on platform with automated commission splits |

### Persona 4: Sophie the International Buyer 🌍 *(Future Phase)*

| Attribute | Detail |
|-----------|--------|
| **Role** | Sustainability-focused sourcing manager at EU fashion brand |
| **Age** | 30–45 |
| **Tech Comfort** | Expert — uses Slack, ERP, PLM tools daily |
| **Jobs-to-be-Done** | Source verified deadstock with sustainability certs → Audit supply chain → Place cross-border orders |
| **Pain Points** | Cannot verify Bangladesh suppliers remotely, needs HIGG-compatible reports, wants $ pricing |
| **Success Metric** | Complete first cross-border order within 30 days of onboarding |

---

## 5. Feature Matrix

### Priority Legend
- **P1** — Must-have for launch / monetizable immediately
- **P2** — Important for growth / competitive advantage
- **P3** — Nice-to-have / future differentiation

### 5.1 Seller Features

| Feature | Priority | Status | Acceptance Criteria |
|---------|----------|--------|---------------------|
| Inventory listing (manual) | P1 | ✅ Live | Seller can add fabric with all required fields; item appears in marketplace within 5s |
| Bulk CSV upload | P1 | ✅ Live | Upload 100+ items via CSV; validation errors shown inline; ≤30s processing |
| AI image cataloging | P1 | ✅ Live | Upload photo → auto-detect fabric type, color, pattern with ≥80% accuracy |
| Pricing suggestions (by GSM) | P1 | ✅ Live | Show market-average price for given GSM ± 10% range |
| **Offline POS** | **P2** | 🔜 Planned | Record walk-in sales offline; sync to cloud within 60s of reconnection |
| **Staff accounts** | **P2** | 🔜 Planned | Seller can invite up to 5 staff with role-based permissions (view-only, edit, manage) |
| Subscription management | P1 | ✅ Live | Seller can subscribe, upgrade, downgrade, cancel; prorated billing |
| Dashboard analytics | P1 | ✅ Live | View total listings, views, inquiries, revenue for last 30/90 days |

### 5.2 Buyer Features

| Feature | Priority | Status | Acceptance Criteria |
|---------|----------|--------|---------------------|
| Marketplace browse | P1 | ✅ Live | Paginated listing with filters (fabric type, GSM, color, price range) |
| AI visual search | P1 | ✅ Live | Upload image → return top 10 similar fabrics with ≥75% relevance score |
| Watchlist | P1 | ✅ Live | Buyer can save items; receive notification on price change |
| RFQ (Request for Quote) | P1 | ✅ Live | Submit custom requirements; matched to ≥3 sellers within 24h |
| Order placement | P1 | ✅ Live | Place order with bKash/Nagad payment; receive confirmation within 10s |
| **International buyer portal** | **P3** | 🔜 Planned | $ pricing, English-only UI, HIGG sustainability cert download, cross-border logistics |

### 5.3 Partner Features

| Feature | Priority | Status | Acceptance Criteria |
|---------|----------|--------|---------------------|
| Multi-seller management | P1 | ✅ Live | Partner can onboard sellers, view their inventory, track commissions |
| White-label marketplace | P2 | ✅ Live | Custom domain, branded UI, filtered product catalog |
| Commission tracking | P1 | ✅ Live | Real-time commission dashboard with CSV export |

### 5.4 Admin / Platform Features

| Feature | Priority | Status | Acceptance Criteria |
|---------|----------|--------|---------------------|
| User management (CRUD) | P1 | ✅ Live | Admin can view, suspend, block, delete users; instant token revocation |
| Transaction audit trail | P1 | ✅ Live | Immutable log of all payments with filtering, search, CSV export |
| Subscription analytics (MRR) | P1 | ✅ Live | Real-time dashboard: total subs, MRR, churn rate, ARPU |
| Marketplace approvals | P1 | ✅ Live | Admin reviews new listings before they go live |
| **Fraud detection** | **P2** | 🔜 Planned | Flag suspicious listings (duplicate images, price anomalies) with ML scoring |
| **Content moderation** | **P2** | 🔜 Planned | Auto-flag inappropriate images/descriptions; admin review queue |
| Platform-wide notifications | P2 | ✅ Live | Push announcements to all users or filtered segments |

---

## 6. Monetization Model

### 6.1 Tiered Subscription Pricing

| Tier | Name | Price (BDT/mo) | Target |
|------|------|----------------|--------|
| Free | **Starter** | **BDT 0** | New sellers — 5 listings, 3 AI searches/mo |
| Growth | **Growth** | **BDT 1,499** | Active sellers — 200 listings, 50 AI searches, priority listing, bulk upload, RFQ access, POS |
| Enterprise | **Enterprise** | **Custom** | Partners/aggregators — unlimited everything, white-label, dedicated support, SLA |

### 6.2 Additional Revenue Streams

| Stream | Rate | Description |
|--------|------|-------------|
| **GMV Commission** | 2–3% | Percentage of every completed marketplace transaction |
| **Featured Listings** | BDT 99/listing/week | Boost listing to top of search results and homepage |
| **Verified Seller Badge** | BDT 2,999/year | On-ground verification + NID linkage + trust badge on profile |
| **Sustainability Reports** | $49/report | HIGG Index-compatible sourcing report for international buyers |
| **International Buyer Leads** | $199/qualified lead | Verified international buyer introductions for Growth+ sellers |

---

## 7. Integrations Ecosystem

| Integration | Category | Priority | Purpose |
|-------------|----------|----------|---------|
| **bKash API** | Payment | P1 (Live) | Primary payment gateway for Bangladeshi users |
| **Nagad API** | Payment | P1 (Live) | Secondary mobile payment |
| **Pathao Courier** | Logistics | P2 | Domestic delivery tracking, auto-booking |
| **Steadfast** | Logistics | P2 | Alternative logistics for Dhaka metro |
| **WhatsApp Business API** | Notification | P2 | Order confirmations, delivery updates, marketing broadcasts |
| **NID Verification** | Identity | P2 | Seller identity verification for Verified Badge |
| **HIGG Index API** | Sustainability | P3 | Generate sustainability certificates for fabric sourcing |
| **Accounting Export** | Finance | P2 | CSV/PDF export compatible with Tally, QuickBooks, Xero |

---

## 8. Architecture Principles

| Principle | Implementation |
|-----------|----------------|
| **API-First** | All features exposed via versioned REST APIs (`/api/v1/`); frontend is a pure consumer |
| **Multi-Tenancy** | Data isolated by `sellerId` / `partnerId` at the query layer; Firebase Security Rules enforce tenant boundaries |
| **Offline-First POS** | IndexedDB for local transaction storage; background sync via Service Worker; conflict resolution: last-write-wins with server timestamp |
| **Event-Driven Design** | Critical operations (order placed, payment received, listing approved) emit events for async processing (AI indexing, notifications, analytics) |
| **Observability Stack** | Structured logging (Pino), error tracking, health endpoints (`/healthz`), uptime monitoring |

---

## 9. Compliance & SLA Targets

### 9.1 Compliance

| Standard | Status | Target Date |
|----------|--------|-------------|
| **GDPR-Compatible** | 🔜 In Progress | Phase 2 — data export/delete APIs, consent management |
| **SOC 2 Type I** | 📋 Planned | Phase 3 — access controls, audit logging, encryption at rest |
| **ISO 27001** | 📋 Planned | Phase 3+ — information security management system |
| **Bangladesh ICT Act** | ✅ Compliant | — |

### 9.2 Service Level Agreements (by Tier)

| Metric | Free | Growth | Enterprise |
|--------|------|--------|------------|
| **Uptime SLA** | Best-effort | 99.5% | 99.9% |
| **RTO** (Recovery Time Objective) | 24h | 4h | 1h |
| **RPO** (Recovery Point Objective) | 24h | 1h | 15min |
| **Support Response** | Community forum | Email (24h) | Dedicated Slack (1h) |

---

## 10. Phased Roadmap

### Phase 1: Foundation & Monetization (Q2 2026)

**Timeline:** 8 weeks · **Goal:** Monetize existing user base

| Deliverable | Success Gate |
|-------------|-------------|
| Launch tiered pricing (Free / Growth / Enterprise) | ≥50 paid subscribers |
| Transaction audit trail in Admin Dashboard | 100% of payments tracked |
| AI visual search improvements (≥80% accuracy) | User satisfaction ≥4/5 |
| Mobile-responsive seller dashboard | ≥70% mobile usage |

### Phase 2: Growth & Integrations (Q3–Q4 2026)

**Timeline:** 16 weeks · **Goal:** 10x active sellers, integrate logistics

| Deliverable | Success Gate |
|-------------|-------------|
| Offline POS for walk-in sales | ≥20 sellers actively using POS |
| Staff accounts with RBAC | ≥30% of Growth sellers using staff accounts |
| WhatsApp Business integration | ≥60% notification delivery rate |
| Logistics integration (Pathao/Steadfast) | ≥100 orders/month with tracked delivery |
| Fraud detection v1 (rule-based) | ≥90% of flagged listings reviewed within 24h |
| GDPR-compatible data export/delete | Passing internal audit |

### Phase 3: International Expansion (2027)

**Timeline:** 6 months · **Goal:** First international GMV

| Deliverable | Success Gate |
|-------------|-------------|
| International buyer portal ($ pricing, English UI) | ≥10 qualified international buyers |
| HIGG Index sustainability reports | ≥5 reports sold |
| Cross-border logistics (DHL/FedEx integration) | ≥5 cross-border orders completed |
| SOC 2 Type I certification | Certification received |
| NID-verified seller base ≥500 | ≥500 sellers with Verified Badge |

---

## 11. KPIs & North Star Metric

### North Star: **Verified B2B GMV** (Gross Merchandise Value from verified sellers)

### Phase-Specific KPIs

| KPI | Phase 1 Target | Phase 2 Target | Phase 3 Target |
|-----|----------------|----------------|----------------|
| Active sellers | 100 | 1,000 | 2,500 |
| Monthly GMV (BDT) | 5L | 50L | 2Cr |
| Paid subscribers | 50 | 300 | 500 |
| MRR (BDT) | 75K | 450K | 1M+ |
| AI search accuracy | 80% | 88% | 92% |
| Buyer retention (60-day) | 30% | 45% | 55% |
| International GMV ($) | — | — | $50K |

---

## 12. Risk Register

| # | Risk | Severity | Likelihood | Mitigation |
|---|------|----------|------------|------------|
| R1 | **Low seller adoption** — sellers resist digital tools | High | Medium | On-ground training team in Islampur; Bengali-first UI; WhatsApp onboarding flow |
| R2 | **Payment fraud** — fake bKash transactions or chargebacks | High | Medium | Server-side payment verification; transaction velocity limits; Verified Badge requirement for high-value orders |
| R3 | **AI accuracy degradation** — poor image quality from sellers | Medium | High | Image quality scoring at upload; guided camera UX; fallback to manual cataloging |
| R4 | **Regulatory change** — Bangladesh digital commerce regulations | Medium | Low | Legal counsel retained; modular compliance architecture; keep data within Bangladesh (Firestore `asia-south1`) |
| R5 | **Competitor entry** — large platform (Alibaba, Daraz) enters deadstock space | High | Low | Deepen local moat (NID verification, on-ground ops, sustainability certs); move fast on international portal |
| R6 | **Infrastructure costs** — Firebase/GCP costs scale faster than revenue | Medium | Medium | Usage-based plan limits enforced server-side; CDN caching on public endpoints; cold-start optimization for Cloud Functions |

---

## Appendix A: Glossary

| Term | Definition |
|------|-----------|
| **Deadstock** | Surplus fabric remaining after a production run, typically sold at 30–70% discount |
| **GSM** | Grams per Square Meter — standard measure of fabric weight |
| **MOQ** | Minimum Order Quantity |
| **RFQ** | Request for Quote — buyer submits requirements, matched to sellers |
| **HIGG Index** | Industry-standard sustainability measurement framework (Sustainable Apparel Coalition) |
| **NID** | National Identity Document (Bangladesh) |
| **GMV** | Gross Merchandise Value — total value of goods sold through the platform |
| **MRR** | Monthly Recurring Revenue from subscriptions |
| **ARPU** | Average Revenue Per User |
| **POS** | Point of Sale — system for recording walk-in retail transactions |

---

*This document is maintained as the single source of truth for Fabricloop's product strategy. All feature development should reference priorities and acceptance criteria defined here.*
