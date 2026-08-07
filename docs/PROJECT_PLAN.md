# PROJECT_PLAN.md

## Repository Information
- **Repository Name:** agro-tracker
- **Default Branch:** main
- **Repository URL:** https://github.com/junior-anarchist/agro-tracker.git
- **Current Version:** 0.1.0
- **Status:** In Development — Backend APIs Complete, Frontend Pending

---

## Technology Inventory

### Frontend
- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS (with Stitch design system)
- **UI Components:** shadcn/ui (planned)
- **State Management:** TanStack Query (planned)
- **Forms:** React Hook Form + Zod (planned)

### Backend
- **Framework:** NestJS 11
- **Language:** TypeScript
- **ORM:** Prisma 6.5
- **Database:** PostgreSQL 16
- **Cache:** Redis 7

### Infrastructure
- **Containerization:** Docker Compose
- **CI/CD:** GitHub Actions
- **Monorepo Tool:** Turbo

### Authentication
- **Method:** JWT (access + refresh tokens)
- **Password Hashing:** Argon2

---

## Design System

### Stitch Design Handoff
Design files located at `docs/HANDOFFS/stitch_project_initiation/`

**Design Systems:**
1. `agro_tracker_2.0/` - Primary design system (Bento Box grid, Minimalism with Tonal Depth)
2. `agro_tracker_modern_saas/` - Alternative corporate design system

**Available Screen Designs:**

| Screen | Desktop | Mobile | Status |
|--------|---------|--------|--------|
| Dashboard | ✅ | ✅ | ✅ Complete |
| Market Prices | ✅ | ✅ | ✅ Complete |
| Farm Tracker | ✅ | ✅ | ✅ Complete |
| Community Hub | ✅ | - | ✅ Complete |
| Public Forum | ✅ | ✅ | ✅ Complete |
| Knowledge Base | ✅ | ✅ | ✅ Complete |
| Analytics | ✅ | ✅ | ✅ Complete |
| Expert Correspondence | ✅ | - | ✅ Complete |

**Design System Specs:**
- **Typography:** Inter font family
- **Primary Color:** Forest Green (#01261f / #00160c)
- **Secondary:** Slate Gray (#545f72)
- **Accent/Premium:** Gold (#D4AF37 / #D97706)
- **Layout:** Bento Box Grid (12-col desktop, 8-col tablet, 4-col mobile)
- **Spacing:** 4px base unit, 16px standard padding
- **Border Radius:** 8px (buttons), 16px (cards), 24px (modals)

---

## Dependency Inventory

### Workspace Packages
- `@agro-tracker/web` - Next.js frontend app
- `@agro-tracker/api` - NestJS backend API
- `@agro-tracker/ui` - Shared UI components
- `@agro-tracker/types` - Shared TypeScript types
- `@agro-tracker/config` - Shared configuration
- `@agro-tracker/eslint-config` - ESLint configuration
- `@agro-tracker/typescript-config` - TypeScript configuration

### External Dependencies
- `@nestjs/jwt` - JWT module for NestJS
- `@nestjs/passport` - Passport integration
- `passport-jwt` - JWT passport strategy
- `argon2` - Password hashing
- `class-validator` - DTO validation
- `class-transformer` - DTO transformation

### External Services (Future)
- M-Pesa Daraja API (Payments) — Primary
- Stripe (Payments) — Deferred
- Cloudflare R2 (Storage) — Deferred

---

## Planning

### Current Milestone
**Phase 3: Qwen AI Integration — Complete**

### Implementation Order
1. ~~**Phase 0:** Repository & Foundation~~ ✅ (Sessions 1-2)
2. ~~**Phase 1:** Backend APIs~~ ✅ (Session 3) — Markets, Commodities, Farms, Community
3. ~~**Phase 2:** Frontend Screens~~ ✅ (Sessions 4-11) — All 8 screens with API integration
4. ~~**Phase 3:** Qwen AI Integration~~ ✅ (Sessions 12-18) — Analytics, Market Prices, Farm Tracker AI
5. **Phase 4:** M-Pesa Integration (pending — requires Safaricom credentials)
6. **Phase 5:** Polish & Launch

### Sessions Summary
| Phase | Sessions | Status |
|-------|----------|--------|
| Phase 0: Repository & Foundation | 2 | ✅ Complete |
| Phase 1: Backend APIs | 1 | ✅ Complete |
| Phase 2: Frontend Screens | 8 | ✅ Complete |
| Phase 3: Qwen AI Integration | 7 | ✅ Complete |
| Phase 4: M-Pesa Integration | TBD | Pending |
| Phase 5: Polish & Launch | TBD | Pending |
| **Total** | 18+ | In Progress |

### Dependencies
- Docker environment running (PostgreSQL, Redis)
- `.env` file configured with DATABASE_URL, JWT_SECRET, JWT_REFRESH_SECRET
- Stitch design files available in `docs/HANDOFFS/`

---

## Engineering

### Technical Debt
- None currently

### Known Issues
- Qwen API key not yet obtained (using fallback data)
- M-Pesa credentials required before Phase 4
- TypeScript errors in qwen.ts (missing openai types) - build warning only
- pnpm install has build script restrictions on Windows

### Architecture Notes
- Monorepo structure with pnpm workspaces
- API-first design with REST endpoints at `/api/v1`
- Frontend uses Next.js App Router
- JWT access tokens expire in 15 minutes
- Refresh tokens expire in 7 days and are stored hashed in DB

### Recommended Improvements (Future)
- Add rate limiting middleware (partially done in API route)
- Implement caching strategy with Redis
- Set up background job processing with BullMQ
- Add WebSocket support for real-time notifications
- Implement M-Pesa payment integration
- Add API documentation with Swagger/OpenAPI
- Obtain Qwen API key for live AI responses

---

## Progress

### Completed Sessions

| Session | Work |
|---------|------|
| 1-2 | Phase 0: Repository & Foundation |
| 3 | Phase 1: Backend APIs |
| 4-11 | Phase 2: Frontend Screens (8 screens with API integration) |
| 12-18 | Phase 3: Qwen AI Integration |
| 19+ | Phase 4: M-Pesa Integration (pending) |

### MVP Feature Summary

**Backend Modules:**
- Auth (JWT), Users, Markets, Commodities, Farms, Fields, Crops
- Prices, Price Alerts, Posts, Comments, Votes, Articles
- Analytics, Subscriptions, Notifications, Health

**Frontend Pages (All 8 Complete):**
- Landing, Login/Register, Dashboard
- Market Prices (AI-enhanced), Farm Tracker (AI-enhanced)
- Community (Forum, Expert Correspondence)
- Knowledge Base, Analytics (AI-enhanced)

**AI Features (Phase 3):**
- AI Chat Widget, AI Insights Summary, Price Forecast
- AI Alert Generator, Crop Health Diagnostic, Input Optimizer
- All features have static fallback data when QWEN_API_KEY not configured

### Remaining Tasks
- Phase 4: M-Pesa Integration (requires Safaricom credentials)
- Obtain Qwen API key for live AI responses

### Estimated Completion
**MVP Ready for Testing and Deployment**

---

## Testing & Deployment

### Prerequisites
1. `docker compose -f docker/docker-compose.yml up -d`
2. `cd apps/api && npx prisma generate && npx prisma db push`
3. `cd apps/api && npx ts-node prisma/seed.ts` (optional)
4. `pnpm dev`

### Endpoints
- Web: http://localhost:3000
- API: http://localhost:3001/api/v1

---

## Team
- **Developer:** Junior Anarchist
- **AI Assistant:** OpenCode (anomalyco)
