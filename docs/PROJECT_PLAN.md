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
**Phase 1: Backend APIs — Complete**

### Implementation Order
1. ~~**Phase 0:** Repository & Foundation~~ ✅ (Session 1-2)
2. ~~**Phase 1:** Backend APIs~~ ✅ (Session 3) — Markets, Commodities, Farms, Community
3. **Phase 2:** Frontend — Dashboard (drives design language)
4. **Phase 3:** Frontend — Auth pages
5. **Phase 4:** Frontend — Market Prices
6. **Phase 5:** Frontend — Farm Tracker
7. **Phase 6:** Frontend — Community Hub + Forum
8. **Phase 7:** Frontend — Knowledge Base + Analytics
9. **Phase 8:** Frontend — Expert Correspondence
10. **Phase 9:** M-Pesa Integration
11. **Phase 10:** Polish & Launch

### Sessions Summary
| Phase | Sessions | Status |
|-------|----------|--------|
| Phase 0: Repository & Foundation | 2 | ✅ Complete |
| Phase 1: Backend APIs | 1 | ✅ Complete |
| Phase 2: Frontend — Dashboard | TBD | Pending |
| Phase 3-8: Frontend Screens | TBD | Pending |
| Phase 9: M-Pesa Integration | TBD | Pending |
| Phase 10: Polish & Launch | TBD | Pending |
| **Total** | TBD | In Progress |

### Dependencies
- Docker environment running (PostgreSQL, Redis)
- `.env` file configured with DATABASE_URL, JWT_SECRET, JWT_REFRESH_SECRET
- Stitch design files available in `docs/HANDOFFS/`

---

## Engineering

### Technical Debt
- None currently

### Known Issues
- None

### Architecture Notes
- Monorepo structure with pnpm workspaces
- API-first design with REST endpoints at `/api/v1`
- Frontend uses Next.js App Router
- JWT access tokens expire in 15 minutes
- Refresh tokens expire in 7 days and are stored hashed in DB

### Recommended Improvements (Future)
- Add rate limiting middleware
- Implement caching strategy with Redis
- Set up background job processing with BullMQ
- Add WebSocket support for real-time notifications
- Implement complete payment integration (Stripe/M-Pesa)
- Add API documentation with Swagger/OpenAPI

---

## Progress

### Completed Sessions

1. **Phase 1, Session 1-8:** Project Foundation ✅
2. **Phase 2, Session 1-3:** Authentication ✅
3. **Phase 3, Session 1-2:** Dashboard Layout ✅
4. **Phase 4, Session 1-3:** Market Prices Module ✅
5. **Phase 5, Session 1:** Farm Tracker Module ✅
6. **Phase 6, Session 1:** Community/Forum Module ✅
7. **Phase 7, Session 1:** Knowledge Base Module ✅
8. **Phase 8, Session 1:** Analytics Module ✅
9. **Phase 9, Session 1:** Premium/Subscription Features ✅

### MVP Feature Summary

**Backend Modules:**
- Auth (JWT), Users, Markets, Commodities, Farms, Fields, Crops
- Prices, Price Alerts, Posts, Comments, Votes, Articles
- Analytics, Subscriptions, Notifications, Health

**Frontend Pages:**
- Dashboard, Market Prices, Farm Tracker
- Community (What's Hot, Forum, Expert Correspondence)
- Knowledge Base, Analytics

### Remaining Tasks
**None** - MVP Complete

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
