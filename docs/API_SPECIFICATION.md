# API_SPECIFICATION.md

# Agro-Tracker REST API Specification

Version: 1.0

Status: Draft

API Version: v1

Protocol: HTTPS

Architecture: REST

Authentication: JWT + Refresh Tokens

---

# Table of Contents

1. API Overview
2. Design Standards
3. Authentication
4. Response Standards
5. Error Handling
6. Pagination
7. Filtering & Sorting
8. Rate Limiting
9. API Modules
10. Versioning

---

# 1. API Overview

Agro-Tracker exposes a RESTful API that serves the web application and future mobile applications.

Design goals:

- Predictable
- Consistent
- Secure
- Versioned
- Well documented
- Backward compatible where practical

Base URL

```
https://api.agrotracker.com/api/v1
```

All endpoints return JSON unless otherwise specified.

---

# 2. Design Standards

## Naming

Use plural nouns.

Examples

```
/users

/markets

/commodities

/questions

/notifications
```

Avoid verbs in endpoint names.

Good

```
POST /questions
```

Bad

```
POST /createQuestion
```

---

## HTTP Methods

GET

Retrieve resources.

POST

Create resources.

PUT

Replace an entire resource.

PATCH

Update part of a resource.

DELETE

Remove a resource.

---

# 3. Authentication

Protected endpoints require:

```
Authorization: Bearer <JWT_TOKEN>
```

Public endpoints include:

- Login
- Register
- Forgot Password
- Public commodity prices (limited)
- Landing page statistics

Admin endpoints require the `Admin` role.

Expert endpoints require the `Expert` role.

---

# 4. Standard Response Format

## Success

```json
{
  "success": true,
  "message": "Commodity retrieved successfully.",
  "data": {}
}
```

---

## Error

```json
{
  "success": false,
  "message": "Commodity not found.",
  "errorCode": "COMMODITY_NOT_FOUND"
}
```

---

## Validation Error

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address."
    }
  ]
}
```

---

# 5. Error Codes

Common status codes:

| Code | Meaning |
|------|---------|
|200|Success|
|201|Created|
|204|No Content|
|400|Bad Request|
|401|Unauthorized|
|403|Forbidden|
|404|Not Found|
|409|Conflict|
|422|Validation Error|
|429|Too Many Requests|
|500|Internal Server Error|

---

# 6. Pagination

Endpoints returning collections should support:

```
?page=1

&limit=20

&sort=price

&order=asc
```

Example response

```json
{
  "page":1,
  "limit":20,
  "total":527,
  "totalPages":27,
  "data":[]
}
```

---

# 7. Filtering

Supported where applicable.

Example

```
GET /markets

?county=Nakuru

&commodity=maize

&date=2026-07-30
```

---

# 8. Rate Limiting

Default limits

| Endpoint | Limit |
|----------|------|
|Login|5/minute|
|Register|5/hour|
|Forgot Password|3/hour|
|Public Prices|60/minute|
|Authenticated API|120/minute|

Limits should be configurable.

---

# 9. API Modules

The API is organised into the following modules:

```
Authentication

Users

Markets

Commodities

Farms

Analytics

Community

Experts

Notifications

Billing

Administration
```

Each module has its own endpoint group and documentation.

---

# 10. API Versioning

The API uses URL versioning.

Example

```
/api/v1/markets
```

Future breaking changes will be released under:

```
/api/v2
```

---

# Module 1 – Authentication API

Base Path

```
/auth
```

---

## Register User

### Endpoint

```
POST /auth/register
```

Authentication

None

Purpose

Create a new farmer account.

Request

```json
{
  "name":"John Doe",
  "email":"john@example.com",
  "password":"********",
  "phone":"+254700000000"
}
```

Success

201 Created

```json
{
  "success":true,
  "message":"Registration successful. Please verify your email."
}
```

Validation

- Email must be unique
- Password minimum 12 characters
- Password must include upper, lower, number, and symbol
- Phone number must be valid

Rate Limit

5 registrations per hour per IP.

---

## Login

### Endpoint

```
POST /auth/login
```

Request

```json
{
  "email":"john@example.com",
  "password":"********"
}
```

Success

```json
{
  "success":true,
  "data":{
    "accessToken":"...",
    "refreshToken":"...",
    "expiresIn":900
  }
}
```

Errors

- Invalid credentials
- Email not verified
- Account suspended

Rate Limit

5 attempts per minute.

---

## Refresh Token

### Endpoint

```
POST /auth/refresh
```

Purpose

Issue a new access token using a valid refresh token.

---

## Logout

### Endpoint

```
POST /auth/logout
```

Purpose

Invalidate the current refresh token.

---

## Forgot Password

```
POST /auth/forgot-password
```

---

## Reset Password

```
POST /auth/reset-password
```

---

## Verify Email

```
POST /auth/verify-email
```

---

# Module 2 – User API (Overview)

Base Path

```
/users
```

Endpoints

```
GET /me

PATCH /me

PATCH /me/password

DELETE /me

GET /subscription

PATCH /preferences
```

Detailed request and response schemas will be defined in the User API section.

---

# Module 3 – Markets API (Overview)

Base Path

```
/markets
```

Endpoints

```
GET /markets

GET /markets/{id}

GET /markets/prices

GET /markets/history

GET /markets/forecast

POST /markets/alerts
```

---

# Module 4 – Community API (Overview)

Base Path

```
/community
```

Endpoints

```
GET /questions

POST /questions

GET /questions/{id}

POST /questions/{id}/answers

POST /questions/{id}/vote

POST /questions/{id}/bookmark
```

---

# Module 5 – Billing API (Overview)

Base Path

```
/billing
```

Endpoints

```
GET /plans

POST /subscribe

GET /invoices

POST /webhook/stripe

DELETE /subscription
```

---

# End of Part 1

Subsequent parts of this document will define every endpoint in detail, including:

- Request and response schemas
- Authentication requirements
- Validation rules
- Business logic
- Permission matrix
- Error responses
- Example payloads
- Swagger/OpenAPI annotations
- Acceptance criteria