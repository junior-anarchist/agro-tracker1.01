# ENVIRONMENT.md

# Agro-Tracker Environment Configuration

Version: 1.0

---

# Purpose

This document defines every environment variable required to run Agro-Tracker in development, staging, and production.

No secrets should ever be committed to the repository.

---

# Development Environment

Required Software

- Node.js 22 LTS
- pnpm
- Docker Desktop
- PostgreSQL 16
- Redis 7
- Git

---

# Environment Variables

## Application

APP_NAME=Agro-Tracker
NODE_ENV=development
PORT=3000
API_PORT=4000

---

## Database

DATABASE_URL=

POSTGRES_USER=

POSTGRES_PASSWORD=

POSTGRES_DB=

---

## Redis

REDIS_URL=

---

## Authentication

JWT_SECRET=

JWT_REFRESH_SECRET=

JWT_ACCESS_EXPIRES=15m

JWT_REFRESH_EXPIRES=30d

---

## Stripe

STRIPE_SECRET_KEY=

STRIPE_WEBHOOK_SECRET=

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

---

## Email

SMTP_HOST=

SMTP_PORT=

SMTP_USERNAME=

SMTP_PASSWORD=

EMAIL_FROM=

---

## Cloudflare R2

R2_ACCOUNT_ID=

R2_ACCESS_KEY_ID=

R2_SECRET_ACCESS_KEY=

R2_BUCKET=

---

## AI Services (Future)

QWEN_API_KEY=

OPENAI_API_KEY=

---

## Logging

LOG_LEVEL=info

---

## Security

CORS_ORIGIN=

COOKIE_SECRET=

RATE_LIMIT_WINDOW=60

RATE_LIMIT_MAX=100

---

# Environment Files

.env.local

.env.development

.env.staging

.env.production

Only `.env.example` should be committed.

---

# Deployment Notes

- Secrets managed outside Git.
- Rotate secrets periodically.
- Never expose server-side keys to the client.