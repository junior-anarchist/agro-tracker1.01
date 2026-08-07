# Session 19: M-Pesa Architecture

**Date:** 2026-08-08
**Status:** Architecture Complete (Pending Credentials)

---

## Overview
Designed M-Pesa Daraja API integration architecture for Agro-Tracker. Credentials not yet available.

## Work Completed

### Backend Module (apps/api/src/modules/mpesa/)
Created M-Pesa integration module with the following structure:

```
mpesa/
├── mpesa.module.ts        - NestJS module
├── mpesa.controller.ts   - REST endpoints
├── mpesa.service.ts      - Business logic + M-Pesa API calls
├── dto/
│   └── mpesa.dto.ts       - Validation DTOs
└── interfaces/
    └── mpesa.interface.ts  - TypeScript interfaces
```

### Key Features
- **STK Push** - Customer-initiated payments (lipa na M-Pesa)
- **STK Query** - Check payment status
- **B2C Payment** - Business-to-customer disbursements
- **Callback Handler** - Process M-Pesa responses
- **Mock Mode** - Works without credentials for development

### Prisma Schema
Added `MpesaTransaction` model to track all M-Pesa transactions:
- Transaction type (STK_PUSH, C2B, B2C, REVERSAL)
- Status tracking (PENDING, COMPLETED, FAILED, CANCELLED)
- M-Pesa metadata (merchant request ID, checkout request ID)
- User association

### Frontend (apps/web/src/lib/)
Created `mpesa.ts` with:
- `useMpesaPayment()` hook with React Query mutations
- Phone number normalization and validation
- Amount limit helpers

### Documentation
- Updated `docs/ENVIRONMENT.md` with M-Pesa environment variables
- Setup instructions for Safaricom Developer Portal

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/mpesa/stk-push | Initiate STK payment |
| POST | /api/mpesa/stk-query | Query payment status |
| POST | /api/mpesa/b2c | Send disbursement |
| POST | /api/mpesa/callback | M-Pesa callback URL |
| GET | /api/mpesa/transaction/:id | Get transaction status |

---

## Environment Variables Required

```env
MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_SHORTCODE=
MPESA_PASSKEY=
MPESA_INITIATOR_NAME=
MPESA_SECURITY_CREDENTIAL=
MPESA_CALLBACK_URL=
MPESA_BASE_URL=                    # sandbox or production
```

---

## Next Steps

1. Obtain M-Pesa credentials from [Safaricom Developer Portal](https://developer.safaricom.co.ke)
2. Run Prisma migration: `cd apps/api && npx prisma migrate dev --name add_mpesa_transactions`
3. Generate Prisma client: `cd apps/api && npx prisma generate`
4. Configure callback URL in Safaricom portal
5. Test with sandbox before production

---

## Files Created/Modified

### New Files
```
apps/api/src/modules/mpesa/mpesa.module.ts
apps/api/src/modules/mpesa/mpesa.controller.ts
apps/api/src/modules/mpesa/mpesa.service.ts
apps/api/src/modules/mpesa/dto/mpesa.dto.ts
apps/api/src/modules/mpesa/interfaces/mpesa.interface.ts
apps/web/src/lib/mpesa.ts
```

### Modified Files
```
apps/api/src/app.module.ts                    - Added MpesaModule
apps/api/prisma/schema.prisma                 - Added MpesaTransaction model
docs/ENVIRONMENT.md                          - Added M-Pesa variables
```

---

## Known Issues

- Prisma CLI has WASM validation issue on Windows - schema is correct but CLI fails
- Need to run migrations on non-Windows environment or fix Prisma CLI
- M-Pesa credentials required before testing
