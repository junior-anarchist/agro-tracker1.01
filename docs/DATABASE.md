# DATABASE.md (v1.1)

**Project:** Agro-Tracker
**Version:** 1.1
**Database:** PostgreSQL 16+
**ORM:** Prisma ORM

---

# 1. Overview

Agro-Tracker uses PostgreSQL with Prisma ORM. The database is designed for a secure, scalable SaaS platform supporting:

- Authentication & RBAC
- Farm management
- Commodity pricing & analytics
- Community forum
- Expert verification
- Subscriptions & payments
- Notifications
- AI forecasting

Design principles:

- UUID primary keys
- 3NF normalization
- Foreign keys on all relationships
- Soft deletes where appropriate
- Immutable historical pricing
- Audit logging
- UTC timestamps (`TIMESTAMPTZ`)

---

# 2. Core Entity Groups

## Identity

- users
- roles
- permissions
- user_roles
- role_permissions
- refresh_tokens

## Billing

- subscription_plans
- subscriptions
- payments

## Market Intelligence

- regions
- counties
- markets
- commodities
- commodity_prices
- price_history
- price_forecasts

## Farm Management

- farm_profiles
- fields
- farm_records
- harvests
- expenses
- sales

## Community

- forum_categories
- forum_questions
- forum_answers
- comments
- votes
- tags
- question_tags

## Expert System

- expert_profiles
- expert_applications
- knowledge_articles

## Platform

- notifications
- notification_preferences
- media
- audit_logs
- api_keys
- system_settings

---

# 3. Key Relationships

```text
User
 ├── Farm Profile (1:1)
 ├── Subscription (1:1)
 ├── Payments (1:N)
 ├── Questions (1:N)
 ├── Answers (1:N)
 ├── Notifications (1:N)
 └── Audit Logs (1:N)

Commodity
 ├── Current Prices (1:N)
 ├── Price History (1:N)
 └── Forecasts (1:N)

Market
 └── Commodity Prices (1:N)

Question
 ├── Answers (1:N)
 ├── Comments (1:N)
 └── Tags (N:M)
```

---

# 4. Table Summary

| Table | Purpose |
|--------|---------|
| users | User accounts |
| roles | System roles |
| permissions | RBAC permissions |
| subscriptions | Active subscriptions |
| payments | Billing history |
| commodities | Crops/products |
| markets | Market locations |
| commodity_prices | Latest prices |
| price_history | Historical price records |
| price_forecasts | AI predictions |
| farm_profiles | Farmer information |
| fields | Farm plots |
| farm_records | Crop lifecycle tracking |
| harvests | Harvest records |
| sales | Produce sales |
| forum_questions | Community questions |
| forum_answers | Community answers |
| expert_profiles | Verified experts |
| notifications | User notifications |
| audit_logs | Security & activity logs |

---

# 5. Security Rules

- Passwords stored using Argon2id hashes.
- Refresh tokens stored as hashes only.
- Never store payment card data.
- Email addresses are unique (`CITEXT`).
- Apply RBAC to all protected endpoints.
- Record security-sensitive actions in `audit_logs`.
- Encrypt secrets outside the database.

---

# 6. Indexing Strategy

Create indexes on:

- email
- user_id
- commodity_id
- market_id
- question_id
- subscription_id
- created_at

Composite indexes:

- (commodity_id, market_id)
- (commodity_id, recorded_at)
- (user_id, created_at)

---

# 7. Enums

### UserStatus

- PENDING_VERIFICATION
- ACTIVE
- SUSPENDED
- BANNED
- DELETED

### SubscriptionStatus

- TRIAL
- ACTIVE
- PAST_DUE
- CANCELLED
- EXPIRED

### PaymentStatus

- PENDING
- PROCESSING
- COMPLETED
- FAILED
- REFUNDED

### PaymentProvider

- MPESA
- STRIPE
- PAYPAL

---

# 8. Business Rules

- One user account per email.
- One active subscription per user.
- Historical prices are append-only.
- Expert profiles require approval.
- Soft delete user-generated content where recovery is desirable.
- Payments are immutable after completion.
- Every notification belongs to exactly one user.
- All timestamps use UTC.

---

# 9. Future Expansion

Planned additions:

- Marketplace
- Buyer accounts
- Logistics
- Warehousing
- Cooperatives
- Weather integration
- Satellite imagery
- IoT sensors
- Offline sync
- AI recommendations

---

# 10. Definition of Done

The database is considered complete when:

- All Prisma models are implemented.
- Migrations apply successfully.
- Foreign keys are enforced.
- Seed data exists for roles, permissions, plans, and commodity categories.
- Indexes are created.
- Constraints validate successfully.
- CRUD operations pass integration tests.
- Backup and restore procedures are verified.

---

# Conclusion

This document defines the logical structure of the Agro-Tracker database and serves as the implementation reference for developers and AI coding agents. Detailed schema definitions and migrations should be maintained in the Prisma schema and version-controlled migrations.