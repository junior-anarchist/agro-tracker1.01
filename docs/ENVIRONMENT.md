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

## M-Pesa (Safaricom Daraja API)

### Setup Instructions
1. Create account at [Safaricom Developer Portal](https://developer.safaricom.co.ke)
2. Create an app and get Consumer Key/Secret
3. Configure sandbox for testing, production for live

MPESA_CONSUMER_KEY=        # From Safaricom Developer Portal
MPESA_CONSUMER_SECRET=     # From Safaricom Developer Portal
MPESA_SHORTCODE=            # Your M-Pesa shortcode (e.g., 174379 for sandbox)
MPESA_PASSKEY=              # From Safaricom Developer Portal
MPESA_INITIATOR_NAME=       # Security credential name
MPESA_SECURITY_CREDENTIAL=  # Encrypted security credential
MPESA_CALLBACK_URL=        # Your callback URL (e.g., https://yourdomain.com/api/mpesa/callback)
MPESA_BASE_URL=            # https://sandbox.safaricom.co.ke (sandbox) or https://api.safaricom.co.ke (production)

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

## AI Services

### Qwen AI (Alibaba Cloud) - Market Analytics & Predictions
Get API key at: https://platform.qianwenai.com

QWEN_API_KEY=sk-                    # Token plan key (sk-sp-xxxxx) or Pay-as-you-go (sk-ws-xxxxx)
QWEN_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1  # OpenAI-compatible endpoint
QWEN_MODEL=qwen3.7-plus            # Model: qwen3.7-plus (recommended), qwen3.7-flash, or qwen3.8-max

### OpenAI (Fallback/Comparison)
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