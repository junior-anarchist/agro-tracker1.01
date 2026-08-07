# SYSTEM_DESIGN.md

# Agro-Tracker System Design Document (SDD)

Version: 1.0

Status: Draft

---

# Table of Contents

1. Introduction
2. Purpose
3. Design Principles
4. High-Level System Design
5. Core Services Overview
6. Module Interaction
7. Data Flow
8. Event Flow
9. Technology Mapping
10. Design Constraints

---

# 1. Introduction

This document defines the internal design of Agro-Tracker.

While the Architecture Document describes the overall structure of the platform, this System Design Document explains how each subsystem functions, how modules communicate, and how data flows throughout the application.

The goal is to ensure that every service remains modular, maintainable, and scalable.

---

# 2. Purpose

The objectives of this document are to:

- Define each backend module.
- Describe service responsibilities.
- Standardize communication between modules.
- Reduce coupling.
- Improve maintainability.
- Guide implementation.
- Support future scaling.

This document serves as the technical blueprint for backend development.

---

# 3. Design Principles

The Agro-Tracker backend follows these principles:

### Modular Design

Each feature is implemented as an independent module.

Modules expose well-defined interfaces and should not directly access each other's internal implementation.

---

### Separation of Concerns

Controllers

↓

Services

↓

Repositories

↓

Database

Business logic belongs only inside services.

Controllers should remain thin.

---

### Single Responsibility

Every module should have one clearly defined responsibility.

Example

Auth Module

Responsible only for authentication and authorization.

It should never contain commodity management logic.

---

### API-First

All business functionality should be accessible through documented APIs.

This ensures future compatibility with:

- Mobile applications
- Third-party integrations
- Internal services

---

### Scalability

Modules should be designed so they can later be extracted into independent microservices if required, without significant redesign.

---

# 4. High-Level System Design

```
                Client
                  │
         Next.js Frontend
                  │
           REST API (NestJS)
                  │
 ┌─────────────────────────────────┐
 │ Authentication Module           │
 │ User Module                     │
 │ Market Module                   │
 │ Farm Module                     │
 │ Community Module                │
 │ Analytics Module                │
 │ Billing Module                  │
 │ Notification Module             │
 │ Administration Module           │
 └─────────────────────────────────┘
                  │
        PostgreSQL + Redis + R2
```

Each module is isolated and communicates through service interfaces.

---

# 5. Core Services Overview

## Authentication Service

Responsibilities

- User registration
- Login
- Logout
- Password reset
- Email verification
- JWT issuance
- Refresh token management
- Role validation

Dependencies

- User Service
- Email Service

---

## User Service

Responsibilities

- User profiles
- Preferences
- Subscription status
- Account settings

Dependencies

- Authentication
- Billing

---

## Market Service

Responsibilities

- Commodity catalogue
- Market prices
- Historical pricing
- Trend calculations
- Alerts

Dependencies

- Analytics
- Notification

---

## Farm Service

Responsibilities

- Farm profiles
- Crop management
- Harvest records
- Expenses
- Sales
- Revenue calculations

Dependencies

- Analytics

---

## Community Service

Responsibilities

- Questions
- Answers
- Voting
- Comments
- Moderation

Dependencies

- Expert Service
- Notification Service

---

## Expert Service

Responsibilities

- Expert verification
- Expert profiles
- Expert responses
- Reputation

Dependencies

- Community

---

## Analytics Service

Responsibilities

- Dashboards
- Reports
- Charts
- Forecast preparation
- KPI calculations

Consumes data from:

- Markets
- Farms
- Billing

---

## Billing Service

Responsibilities

- Subscription plans
- Payments
- Invoices
- Usage tracking

Dependencies

- Stripe
- User Service

---

## Notification Service

Responsibilities

- Email notifications
- In-app notifications
- Price alerts
- Expert replies
- Subscription reminders

---

## Administration Service

Responsibilities

- User management
- Market management
- Reports
- Audit logs
- Moderation
- Platform configuration

---

# 6. Module Interaction

Example workflow:

```
User logs in
        │
Authentication Service
        │
User Service
        │
Dashboard Request
        │
Market Service
Farm Service
Analytics Service
        │
Dashboard Response
```

Modules should communicate through service interfaces rather than directly querying each other's internal data.

---

# 7. Data Flow

Example: Price Alert

```
Market prices updated
        │
Market Service
        │
Alert Engine
        │
Notification Service
        │
Email / In-App Notification
        │
User
```

Data should flow in one direction wherever possible to simplify debugging and testing.

---

# 8. Event Flow

Examples of domain events:

- UserRegistered
- EmailVerified
- CommodityPriceUpdated
- FarmCreated
- HarvestRecorded
- QuestionPosted
- ExpertVerified
- SubscriptionActivated
- PaymentSucceeded

Future versions may use an event bus for asynchronous processing.

---

# 9. Technology Mapping

| Module | Primary Technology |
|---------|--------------------|
| Frontend | Next.js |
| API | NestJS |
| ORM | Prisma |
| Database | PostgreSQL |
| Cache | Redis |
| Storage | Cloudflare R2 |
| Payments | Stripe |
| Authentication | JWT + Refresh Tokens |

---

# 10. Design Constraints

To maintain consistency across the codebase:

- No business logic inside controllers.
- No direct database access outside repositories/ORM.
- All endpoints require validation.
- Shared functionality belongs in reusable services.
- Cross-module dependencies should be minimized.
- Every module must include unit and integration tests.
- Every module should expose only the interfaces required by other modules.

---

# End of Part 1

Part 2 will cover the Authentication, User, and Role Management modules in detail, including:

- Internal class responsibilities
- Authentication sequence diagrams
- Registration workflow
- Login workflow
- Password reset flow
- RBAC implementation
- Session management
- Token lifecycle
- Security considerations