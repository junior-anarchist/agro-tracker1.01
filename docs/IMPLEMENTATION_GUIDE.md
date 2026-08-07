# IMPLEMENTATION_GUIDE.md

Version: 1.0

Project: Agro-Tracker

Status: Active

---

# Table of Contents

1. Purpose
2. Development Philosophy
3. Project Goals
4. Development Principles
5. Repository Workflow
6. Development Lifecycle
7. Implementation Order
8. Module Development Process
9. Git Workflow
10. Code Review Standards
11. Documentation Requirements
12. Testing Requirements
13. Release Workflow
14. Definition of Done
15. Developer Checklist

---

# 1. Purpose

This document defines how Agro-Tracker should be implemented.

While the PRD defines what the application should do and the Architecture document defines how it is structured, this guide explains the development workflow that should be followed throughout the project's lifecycle.

This document applies to:

- Human developers
- AI coding agents (OpenCode)
- Future contributors

Every implementation decision should align with this guide.

---

# 2. Development Philosophy

Agro-Tracker should be built as a production-quality SaaS platform from the beginning.

Development priorities are:

1. Correctness
2. Security
3. Maintainability
4. Scalability
5. Performance
6. User Experience

Features should never be rushed at the expense of code quality.

Technical debt should be intentionally managed rather than accumulated accidentally.

---

# 3. Project Goals

Development should produce software that is:

- Modular
- Well documented
- Fully tested
- Easily maintainable
- Secure by default
- Highly reusable
- Responsive
- Accessible
- Ready for future expansion

Every feature should contribute toward these goals.

---

# 4. Development Principles

## Build Once, Reuse Everywhere

Whenever functionality already exists, extend it instead of creating duplicate implementations.

---

## Small Incremental Changes

Features should be implemented in manageable modules.

Avoid introducing large changes that affect multiple unrelated systems simultaneously.

---

## Documentation First

Major features should be documented before implementation begins.

If implementation differs from documentation, the documentation must be updated before the feature is considered complete.

---

## Test Before Merge

Every completed feature must include automated tests appropriate to its complexity.

---

## Maintain Design Consistency

All UI work must follow:

- DESIGN_BIBLE.md
- Screen Specifications
- Stitch reference designs

Developers should never invent new UI patterns without approval.

---

# 5. Repository Workflow

Every development session should follow this sequence:

1. Pull the latest changes.
2. Create a feature branch.
3. Review relevant documentation.
4. Implement the feature.
5. Write or update tests.
6. Update documentation.
7. Run quality checks.
8. Commit changes.
9. Open a pull request (or merge if working solo after review).
10. Deploy to the appropriate environment.

---

# 6. Development Lifecycle

Each feature progresses through the following stages:

Planning

↓

Design Review

↓

Implementation

↓

Testing

↓

Documentation Update

↓

Code Review

↓

Merge

↓

Deployment

↓

Verification

A feature should not skip any stage.

---

# 7. Implementation Order

The recommended implementation order is:

Phase 1

- Authentication
- User Management
- Role-Based Access Control

Phase 2

- Dashboard
- Markets
- Commodities

Phase 3

- Farm Management
- Expenses
- Revenue Tracking

Phase 4

- Community
- Experts
- Knowledge Base

Phase 5

- Analytics
- Reports
- Forecasting

Phase 6

- Billing
- Notifications
- Administration

Phase 7

- AI Prediction
- Weather Integration
- Marketplace
- Mobile Support

Each phase should be functionally complete before beginning the next.

---

# 8. Module Development Process

Each module should follow this workflow:

Step 1

Review:

- PRD
- Architecture
- API Specification
- Database Design
- Design Bible

Step 2

Implement database schema.

Step 3

Implement backend services.

Step 4

Implement API endpoints.

Step 5

Implement frontend.

Step 6

Connect frontend to backend.

Step 7

Write tests.

Step 8

Update documentation.

Step 9

Perform manual testing.

Step 10

Mark the module complete.

---

# 9. Git Workflow

Branch naming:

feature/<module-name>

bugfix/<issue-name>

hotfix/<issue-name>

docs/<document-name>

Examples:

feature/authentication

feature/markets

feature/community

docs/security

Commit messages should follow the Conventional Commits specification.

Examples:

feat(auth): implement JWT authentication

fix(markets): correct commodity sorting

docs(api): update endpoint specification

refactor(farm): simplify revenue calculations

---

# 10. Code Review Standards

Every change should be reviewed for:

- Correctness
- Security
- Readability
- Performance
- Documentation
- Test coverage
- Consistency

Reviewers should focus on long-term maintainability rather than personal coding preferences.

---

# 11. Documentation Requirements

When a feature changes, review whether the following documents require updates:

- README.md
- PRD.md
- DESIGN_BIBLE.md
- API_SPECIFICATION.md
- DATABASE.md
- SYSTEM_DESIGN.md
- CHANGELOG.md

Documentation should never lag behind implementation.

---

# 12. Testing Requirements

Every module must include:

- Unit tests
- Integration tests
- API tests
- Frontend component tests (where applicable)

Critical user journeys should also include end-to-end tests.

Testing should be automated through the CI pipeline.

---

# 13. Release Workflow

Before any release:

1. All tests pass.
2. Documentation is current.
3. Security review completed.
4. Performance reviewed.
5. Accessibility verified.
6. Version number updated.
7. Changelog updated.
8. Deployment completed.
9. Post-deployment verification performed.

Releases should be repeatable and reversible.

---

# 14. Definition of Done

A feature is complete only if:

✓ Requirements implemented

✓ UI matches approved design

✓ Backend completed

✓ Database migrations created

✓ API documented

✓ Tests passing

✓ Documentation updated

✓ Accessibility requirements met

✓ Security review completed

✓ Manual testing completed

✓ Ready for production deployment

---

# 15. Developer Checklist

Before marking work complete, verify:

□ Code follows coding standards.

□ No duplicated logic introduced.

□ Errors handled gracefully.

□ Logging added where appropriate.

□ Feature flags removed or documented.

□ Performance acceptable.

□ Documentation updated.

□ Tests passing.

□ CI pipeline successful.

□ Changes committed with appropriate messages.

---

# Relationship to Other Documents

This guide should be used together with:

- AGENTS.md
- PROJECT_STRUCTURE.md
- MODULE_SPECIFICATIONS.md
- CODING_STANDARDS.md
- TESTING_STRATEGY.md
- DEPLOYMENT_GUIDE.md

These documents collectively define how Agro-Tracker is planned, developed, tested, documented, and released.

---

# End of IMPLEMENTATION_GUIDE.md