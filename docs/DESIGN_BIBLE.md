# DESIGN_BIBLE.md

# Agro-Tracker Design Bible

Version 1.0

Based on: Agro-Tracker Stitch Project

Status: Living Document

---

# Part 1 – Design Philosophy & Foundations

---

# Table of Contents

1. Introduction
2. Purpose
3. Design Philosophy
4. Brand Identity
5. Product Personality
6. Core UX Principles
7. Design Goals
8. Design Constraints
9. Information Hierarchy
10. Layout Philosophy
11. Responsive Philosophy
12. Design Principles for Future Development

---

# 1. Introduction

The Agro-Tracker Design Bible defines the visual and interaction standards for every interface within the Agro-Tracker ecosystem.

It exists to ensure every screen, component, animation, interaction, and workflow follows a unified design language regardless of who creates it.

This document should be treated as the single source of truth for all UI and UX decisions.

Whenever conflicts arise between newly created interfaces and this document, this document takes precedence unless an intentional design revision has been approved.

---

# 2. Purpose

The Design Bible exists to achieve five objectives.

## Consistency

Every page should feel like it belongs to the same application.

A user should never feel they have moved into a different product.

---

## Scalability

The design system should support future modules without requiring visual redesign.

Examples include:

- Marketplace
- Weather
- Logistics
- AI Advisor
- Mobile Applications

---

## Simplicity

Agriculture is already complex.

The interface should reduce cognitive load rather than increase it.

Users should spend their attention understanding farming data—not learning the software.

---

## Trust

Farmers will make financial decisions using Agro-Tracker.

The interface must inspire confidence through:

- predictable navigation
- clean layouts
- accurate data presentation
- clear hierarchy
- professional visual design

---

## Accessibility

Agro-Tracker should remain usable by people with varying technical ability.

The interface should prioritize clarity over novelty.

---

# 3. Design Philosophy

Agro-Tracker follows a philosophy of **Professional Simplicity**.

The interface should present sophisticated agricultural intelligence through calm, structured, and approachable design.

The platform should communicate expertise without appearing overwhelming.

Every screen should answer three questions immediately:

- Where am I?
- What information is most important?
- What action should I take next?

If a design cannot answer those questions within a few seconds, it should be simplified.

---

## Guiding Statement

> Complex agricultural data should feel simple to understand.

---

# 4. Brand Identity

Agro-Tracker represents modern agriculture.

It is not a social media platform.

It is not an entertainment product.

It is not a generic SaaS dashboard.

Instead, Agro-Tracker represents:

- knowledge
- precision
- reliability
- sustainability
- growth
- confidence
- informed decision making

Every visual decision should reinforce these values.

---

## Emotional Response

The interface should make users feel:

✓ In control

✓ Informed

✓ Confident

✓ Supported

✓ Productive

Never:

✗ Confused

✗ Overwhelmed

✗ Distracted

✗ Lost

---

# 5. Product Personality

If Agro-Tracker were a person, it would be:

Professional

Knowledgeable

Reliable

Patient

Helpful

Efficient

Calm

Trustworthy

The interface should never feel:

Flashy

Aggressive

Overly playful

Corporate

Cold

Busy

---

# 6. Core UX Principles

## 6.1 Clarity Before Beauty

Visual polish should never reduce usability.

Users should understand a screen before appreciating its aesthetics.

---

## 6.2 Data Comes First

The application exists to communicate information.

Charts.

Tables.

Statistics.

Market prices.

Forecasts.

These should always receive visual priority.

Decorative elements should remain secondary.

---

## 6.3 Every Click Has Purpose

Avoid unnecessary interactions.

Every navigation element should exist because it provides measurable value.

If removing an element improves usability, it should be removed.

---

## 6.4 Familiar Interactions

Whenever possible, use interaction patterns users already understand.

Examples include:

- sortable tables
- searchable lists
- pagination
- dropdown filters
- breadcrumbs
- cards
- modal dialogs

Avoid reinventing common UI conventions.

---

## 6.5 Progressive Disclosure

Advanced functionality should appear only when required.

New users should never be overwhelmed by expert-level tools.

Premium functionality should enhance the experience without cluttering the free experience.

---

# 7. Design Goals

Every interface should optimize for:

### Readability

Users should scan important information in seconds.

---

### Speed

Common actions should require minimal clicks.

---

### Learnability

A first-time user should understand the dashboard without training.

---

### Scalability

Future modules should fit naturally into the existing interface.

---

### Predictability

Identical actions should always produce identical results.

---

# 8. Design Constraints

Future designs should follow these constraints.

---

## Keep interfaces uncluttered.

Whitespace is a design element.

Do not fill empty space simply because it exists.

---

## Avoid unnecessary colours.

Colour communicates meaning.

Every additional colour reduces clarity.

---

## Use animation sparingly.

Motion should support interaction.

It should never become decoration.

---

## Maintain consistent spacing.

Spacing should communicate hierarchy.

Not randomness.

---

## Components should be reusable.

Whenever a new component resembles an existing one, extend the existing component instead of creating another.

---

# 9. Information Hierarchy

Users should naturally notice information in this order.

1.

Primary Metrics

Examples:

- Today's Prices
- Alerts
- Revenue
- Profit

---

2.

Visual Trends

Examples:

- Charts
- Graphs
- Heatmaps

---

3.

Supporting Information

Examples:

- Tables
- Recent Activity
- Notifications

---

4.

Secondary Actions

Examples:

- Export
- Filter
- Share

---

5.

Administrative Actions

Examples:

- Delete
- Archive
- Configuration

---

# 10. Layout Philosophy

The Stitch reference project establishes a spacious, card-based layout system.

Future interfaces should continue this approach.

Key characteristics include:

- generous whitespace
- modular cards
- strong visual grouping
- consistent margins
- predictable alignment
- minimal visual noise

Pages should feel balanced rather than crowded.

---

## Dashboard Philosophy

The dashboard is the operational centre of Agro-Tracker.

It should answer:

"What does the farmer need to know right now?"

rather than

"What data do we have?"

Priority should always be given to actionable insights.

---

# 11. Responsive Philosophy

Agro-Tracker is designed desktop-first while maintaining full mobile usability.

Desktop users require:

- deeper analytics
- larger tables
- multiple simultaneous panels

Mobile users require:

- quick decisions
- simplified navigation
- larger touch targets
- focused information

Responsive layouts should simplify content rather than merely shrinking it.

---

# 12. Design Principles for Future Development

Every future screen should satisfy the following checklist.

✓ Supports the established visual language.

✓ Uses existing components before introducing new ones.

✓ Preserves consistent spacing.

✓ Maintains visual hierarchy.

✓ Prioritises agricultural data.

✓ Supports responsive layouts.

✓ Meets accessibility requirements.

✓ Avoids unnecessary complexity.

✓ Maintains consistency with the Stitch reference project.

✓ Can be implemented using reusable frontend components.

---

# End of Part 1

The following part defines the visual language itself, including:

- Colour System
- Typography
- Spacing
- Grid System
- Elevation
- Borders
- Icons
- Design Tokens
- Responsive Breakpoints
# Part 2 – Visual Language & Design Tokens

---

# Table of Contents

1. Introduction
2. Brand Colour Philosophy
3. Colour System
4. Typography
5. Spacing System
6. Border Radius
7. Elevation & Shadows
8. Iconography
9. Grid System
10. Responsive Breakpoints
11. Motion Principles
12. Design Tokens
13. Usage Guidelines

---

# 1. Introduction

This section defines the visual language of Agro-Tracker.

Unlike the previous chapter, which establishes design philosophy, this chapter specifies the reusable visual building blocks that every interface should use.

These standards apply to:

- Stitch designs
- Frontend development
- Future design iterations
- Component creation
- Mobile layouts

Future interfaces should reuse these tokens instead of introducing new values unless the Design Bible is intentionally revised.

---

# 2. Brand Colour Philosophy

Colour in Agro-Tracker is functional before decorative.

Every colour should communicate meaning.

The interface should remain calm, professional, and trustworthy while reflecting modern agriculture.

The colour palette should evoke:

• Nature

• Growth

• Intelligence

• Stability

• Sustainability

Avoid overly saturated colours that distract from the data.

The application should never resemble a gaming interface or a marketing website.

---

# 3. Colour System

## Primary Brand Colours

Primary Green

Purpose

- Brand identity
- Primary buttons
- Navigation highlights
- Active controls
- Important actions

---

Deep Forest

Purpose

- Headers
- Sidebar
- High emphasis UI
- Premium sections

---

Earth Accent

Purpose

- Secondary highlights
- Agricultural emphasis
- Supporting actions

---

Neutral Colours

Background

Used for application background.

Surface

Cards

Dialogs

Panels

Tables

Hover surfaces

---

Text Colours

Primary Text

Highest emphasis.

Used for:

- Titles
- Numbers
- Tables
- Charts

---

Secondary Text

Supporting information.

Examples

Descriptions

Labels

Metadata

Dates

---

Muted Text

Hints

Disabled elements

Captions

Placeholder text

---

Semantic Colours

Success

Used for

✓ Completed actions

✓ Positive trends

✓ Successful operations

✓ Profit indicators

---

Warning

Used for

- Price volatility

- Weather alerts

- Pending verification

- Medium priority notifications

---

Danger

Used for

- Failed actions

- Errors

- Delete actions

- Loss indicators

---

Information

Used for

- Tips

- Guidance

- Tutorials

- Neutral alerts

---

Chart Colours

Charts should remain consistent throughout the application.

Suggested order

Series 1

Primary Green

Series 2

Earth Accent

Series 3

Blue

Series 4

Orange

Series 5

Purple

Avoid random chart colours.

The same commodity should always appear using the same colour when practical.

---

# 4. Typography

Typography should maximise readability.

The platform communicates data.

Readable text is more valuable than decorative typography.

---

Primary Typeface

Inter

Reasons

- Excellent readability
- Modern appearance
- High screen legibility
- Strong numeric rendering

---

Typography Scale

Display

Used only for:

Landing page

Major marketing headers

---

Heading 1

Primary page titles.

---

Heading 2

Section titles.

---

Heading 3

Card titles.

---

Heading 4

Subsections.

---

Body Large

Important explanatory content.

---

Body

Default paragraph text.

---

Small

Secondary information.

---

Caption

Metadata

Dates

Supporting labels

---

Button Text

Medium weight

Never all uppercase.

---

Numeric Data

Prices

Statistics

Charts

KPIs

Should use tabular numbers where supported to improve alignment.

---

# 5. Spacing System

Spacing communicates hierarchy.

Never place elements arbitrarily.

Use a consistent spacing scale throughout the application.

Base Unit

8px

Preferred spacing scale

4

8

12

16

24

32

40

48

64

80

96

Spacing should remain proportional across the application.

---

Page Padding

Desktop

Generous horizontal spacing.

Mobile

Reduced but consistent margins.

Cards should never touch screen edges.

---

Component Padding

Small

Compact controls

Medium

Forms

Cards

Large

Dashboard widgets

---

# 6. Border Radius

Corners should reinforce a friendly and modern appearance.

Suggested hierarchy

Small Radius

Inputs

Buttons

Tags

Medium Radius

Cards

Dialogs

Dropdowns

Large Radius

Hero cards

Marketing sections

Avoid mixing multiple corner styles on the same screen.

---

# 7. Elevation & Shadows

Elevation communicates interaction.

Do not use shadows for decoration.

Use them only to indicate hierarchy.

Elevation Levels

Level 0

Flat surfaces

Level 1

Cards

Level 2

Hover state

Level 3

Dropdowns

Dialogs

Level 4

Critical overlays

Keep shadows soft and subtle.

---

# 8. Iconography

Icons should improve comprehension.

Never replace labels entirely.

Preferred icon style

Simple

Rounded

Minimal

Consistent stroke width

Icons should always accompany meaningful actions.

Examples

Dashboard

Markets

Analytics

Farm

Community

Knowledge Base

Notifications

Profile

Settings

Administration

Premium

AI Insights

---

# 9. Grid System

Desktop

Use a consistent 12-column grid.

Analytics pages may expand to wider layouts where required.

Dashboard widgets should align cleanly within the grid.

---

Tablet

Maintain proportional scaling.

Avoid awkward intermediate layouts.

---

Mobile

Single-column layouts by default.

Important statistics should remain visible without horizontal scrolling.

---

# 10. Responsive Breakpoints

Layouts should adapt rather than shrink.

Desktop

Full analytics.

Tablet

Simplified dashboard.

Mobile

Prioritise:

Current prices

Notifications

Quick actions

Recent activity

Large tables should become cards on mobile where appropriate.

---

# 11. Motion Principles

Animation exists to support understanding.

Motion should communicate:

Navigation

State change

Loading

Success

Focus

Avoid decorative animations.

Animations should be:

Fast

Smooth

Predictable

Interruptible

Subtle

---

Examples

Card hover

Button feedback

Modal appearance

Page transition

Sidebar expansion

Chart loading

Notification appearance

---

# 12. Design Tokens

The following design tokens should be exported into the frontend.

Colours

Primary

Secondary

Surface

Background

Success

Warning

Danger

Info

Text

Border

Typography

Display

H1

H2

H3

Body

Caption

Spacing

4

8

12

16

24

32

40

48

64

Radius

Small

Medium

Large

Shadow

Level 0

Level 1

Level 2

Level 3

Motion

Fast

Medium

Slow

Grid

Desktop

Tablet

Mobile

These tokens should become the single source of truth for the design system.

---

# 13. Usage Guidelines

Before introducing a new colour

Ask:

Can an existing semantic colour communicate this instead?

---

Before creating a new component

Ask:

Can an existing component be extended?

---

Before creating a new layout

Ask:

Can an existing page template solve this problem?

---

Before introducing animation

Ask:

Does it improve usability?

---

Consistency should always be prioritised over novelty.

The visual language should evolve carefully to preserve the identity established by the Agro-Tracker Stitch reference project.

---

# End of Part 2

Part 3 covers:

• Navigation Architecture

• Page Templates

• Dashboard Standards

• Sidebar Behaviour

• Header Design

• Search Patterns

• Navigation Components

• Layout Templates

• Component Placement Rules
# DESIGN_BIBLE.md

# Part 3 – Navigation Architecture & Layout Standards

---

# Table of Contents

1. Navigation Philosophy
2. Information Architecture
3. Navigation Hierarchy
4. Primary Navigation
5. Secondary Navigation
6. Dashboard Layout Standards
7. Page Layout Templates
8. Global Header
9. Search Standards
10. Filtering Standards
11. Breadcrumbs
12. Footer Standards
13. Empty States
14. Loading States
15. Error States
16. Layout Rules
17. Future Expansion

---

# 1. Navigation Philosophy

Navigation is the backbone of the Agro-Tracker experience.

A farmer should always know:

- Where they are
- What they can do
- How to return
- How to reach related information

Navigation should never require guesswork.

Every screen should be reachable in as few interactions as possible while maintaining logical organization.

The Stitch reference project establishes a clean, dashboard-first navigation model that should remain consistent throughout the application.

---

# 2. Information Architecture

The application is organized around user goals rather than technical modules.

```
Dashboard
│
├── Markets
│   ├── Current Prices
│   ├── Historical Prices
│   ├── Forecasts
│
├── Farm
│   ├── Overview
│   ├── Crops
│   ├── Harvests
│   ├── Expenses
│
├── Community
│   ├── Forum
│   ├── Ask Question
│   ├── Experts
│
├── Knowledge Base
│
├── Analytics
│
├── Notifications
│
├── Billing
│
└── Settings
```

Navigation should reflect how users think, not how the backend is organized.

---

# 3. Navigation Hierarchy

Priority should always follow this order.

Level 1

Primary workspaces.

Examples

- Dashboard
- Markets
- Farm
- Community
- Analytics

---

Level 2

Work within a module.

Examples

Dashboard

↓

Price Alerts

↓

Saved Commodities

↓

Reports

---

Level 3

Actions

Examples

Edit

Delete

Export

Share

Download

---

Administrative tools should never compete visually with primary user tasks.

---

# 4. Primary Navigation

The primary navigation is persistent across authenticated pages.

Its purpose is to allow rapid switching between major areas of the application.

Recommended order:

```
Dashboard

Markets

Farm

Community

Knowledge Base

Analytics

Notifications

Billing

Settings
```

Admin users receive an additional Administration section.

Expert users receive an Expert Dashboard.

Navigation items should use:

- Icon
- Label
- Active Indicator

Icons alone should never be used.

---

## Active State

The currently selected page should clearly indicate:

- Current location
- Parent section
- Navigation context

Only one primary item should appear active.

---

## Collapsed Navigation

Desktop navigation may collapse.

Collapsed state:

✓ Icons remain visible

✓ Tooltips appear

✓ Active item remains obvious

Navigation should never become ambiguous.

---

# 5. Secondary Navigation

Modules with significant functionality should include local navigation.

Example

Markets

```
Overview

Today's Prices

Historical Prices

Forecasts

Alerts

Reports
```

Community

```
Forum

Questions

Experts

Bookmarks

My Posts
```

Secondary navigation should remain inside the module.

Users should never lose awareness of which section they are viewing.

---

# 6. Dashboard Layout Standards

The dashboard is the primary workspace.

Every dashboard should follow a predictable hierarchy.

```
Header

↓

Key Performance Indicators

↓

Charts

↓

Operational Widgets

↓

Tables

↓

Recent Activity
```

---

## KPI Section

The first visible section should contain:

- Current market overview
- Important alerts
- Revenue summary
- Saved commodities

The purpose is to communicate today's most important information immediately.

---

## Charts

Charts communicate trends.

They should appear before detailed tables.

Every chart should answer a specific question.

Examples

Price trend

Seasonal variation

Regional comparison

Revenue trend

Never include charts that do not provide actionable insight.

---

## Tables

Tables are secondary.

They support decisions already introduced by summary cards and charts.

Every table should support:

- Sorting
- Filtering
- Pagination
- Export (Premium)

---

# 7. Page Layout Templates

Pages should reuse existing layouts whenever possible.

---

## Dashboard Template

Used for

- Farmer Dashboard
- Expert Dashboard
- Admin Dashboard

Structure

```
Header

↓

KPIs

↓

Charts

↓

Widgets

↓

Tables
```

---

## List Template

Used for

Markets

Forum

Knowledge Base

Experts

Structure

```
Page Header

↓

Filters

↓

Search

↓

Results

↓

Pagination
```

---

## Detail Template

Used for

Commodity

Question

Farm

Article

Structure

```
Title

↓

Summary

↓

Primary Content

↓

Related Information

↓

Actions
```

---

## Form Template

Used for

Registration

Farm Creation

Question Submission

Profile Editing

Billing

Forms should remain narrow enough for comfortable reading.

---

# 8. Global Header

Every authenticated page should contain a consistent header.

Header components:

- Page Title
- Search
- Notifications
- Profile Menu

Optional

Breadcrumb

Context Actions

The header should remain lightweight.

It should not compete with page content.

---

# 9. Search Standards

Search is a primary interaction.

Search should support:

- Instant suggestions
- Typo tolerance
- Recent searches
- Keyboard navigation

Search should prioritize:

Exact match

↓

Relevant match

↓

Partial match

↓

Historical search

---

Search fields should clearly indicate what can be searched.

---

# 10. Filtering Standards

Filtering should never overwhelm users.

Most commonly used filters should appear first.

Examples

Commodity

County

Market

Date

Category

Advanced filters should remain collapsible.

Applied filters should always remain visible.

Users should be able to remove filters individually.

---

# 11. Breadcrumbs

Breadcrumbs help users maintain orientation.

Example

```
Dashboard

>

Markets

>

Maize

>

Historical Prices
```

Breadcrumbs should never replace page titles.

---

# 12. Footer Standards

Authenticated pages require minimal footers.

Include:

- Version
- Support
- Documentation
- Privacy
- Terms

Marketing pages may include expanded footers.

---

# 13. Empty States

Empty states should educate users.

Never display an empty table without explanation.

Example

"No price history available yet."

Provide:

- explanation
- next action
- relevant button

---

# 14. Loading States

Loading should feel intentional.

Use:

- Skeleton loaders
- Placeholder cards
- Placeholder charts

Avoid spinners for large dashboards whenever possible.

Users should understand what is loading.

---

# 15. Error States

Errors should be informative.

Good errors explain:

- what happened
- why
- what the user can do next

Example

Unable to load market prices.

Retry

Return to Dashboard

Contact Support

Never expose technical errors directly to users.

---

# 16. Layout Rules

Every page should satisfy the following checklist.

✓ Clear page title

✓ Predictable navigation

✓ Consistent spacing

✓ Responsive layout

✓ Reusable components

✓ Accessible interactions

✓ Visible primary action

✓ Clear visual hierarchy

✓ Minimal scrolling where practical

✓ No horizontal scrolling on mobile

---

# 17. Future Expansion

Future modules should integrate naturally into the existing navigation.

Potential future additions:

```
Marketplace

Weather

Inventory

Cooperatives

Logistics

Satellite Insights

AI Advisor

Financial Services
```

New modules should extend the current navigation structure rather than replacing it.

Major navigation redesigns should only occur when the existing structure can no longer support platform growth.

---

# End of Part 3

Part 4 defines the complete Component Library, including:

- Buttons
- Cards
- Tables
- Forms
- Charts
- Inputs
- Navigation Components
- Badges
- Alerts
- Dialogs
- Drawers
- Tabs
- Accordions
- Pagination
- Data Visualization Standards
# DESIGN_BIBLE.md

# Part 4 – Component Library & UI Standards

---

# Table of Contents

1. Component Philosophy
2. Button System
3. Card System
4. KPI Cards
5. Tables
6. Charts
7. Forms
8. Inputs
9. Dropdowns
10. Search Components
11. Badges
12. Alerts
13. Notifications
14. Tabs
15. Modals
16. Drawers
17. Tooltips
18. Avatars
19. Progress Indicators
20. Empty States
21. Skeleton Loaders
22. Pagination
23. Data Visualization Standards
24. Component Reuse Rules

---

# 1. Component Philosophy

Every component within Agro-Tracker must satisfy four objectives.

## Reusable

Components should be built once and reused throughout the application.

Avoid creating slightly different versions of the same component.

---

## Consistent

The same action should always look and behave the same.

Example:

Primary Button

↓

Same colour

Same animation

Same radius

Same hover

Same disabled state

---

## Predictable

Users should never need to learn a component twice.

Buttons should always behave like buttons.

Cards should always behave like cards.

Tables should always behave like tables.

---

## Accessible

Every component must support:

✓ Keyboard navigation

✓ Focus visibility

✓ Screen readers

✓ High contrast

✓ Responsive layouts

---

# 2. Button System

Buttons communicate actions.

There should be only one primary action per screen.

---

## Primary Button

Purpose

Main call-to-action.

Examples

Save

Subscribe

Login

Submit

View Forecast

---

## Secondary Button

Purpose

Supporting actions.

Examples

Cancel

Back

Export

Filter

---

## Outline Button

Purpose

Low-emphasis actions.

---

## Ghost Button

Purpose

Toolbar actions

Table actions

Icon controls

---

## Danger Button

Purpose

Delete

Remove

Deactivate

---

## Loading State

During processing

- spinner appears
- text remains visible
- button disabled

Never allow duplicate submissions.

---

## Disabled State

Disabled buttons should explain why through helper text or tooltip where appropriate.

---

# 3. Card System

Cards are the primary layout component of Agro-Tracker.

Every dashboard is composed of modular cards.

---

## Standard Card

Used for

Dashboard widgets

Reports

Statistics

Summaries

---

Structure

```
Title

↓

Optional Description

↓

Primary Content

↓

Actions
```

---

## Feature Card

Used for

Premium features

Knowledge articles

Highlighted content

---

## Interactive Card

Entire card clickable.

Examples

Commodity

Forum Question

Farm

Report

---

Hover

Subtle elevation.

Small animation.

No dramatic movement.

---

# 4. KPI Cards

KPI cards communicate critical metrics.

Examples

Today's Price

Revenue

Profit

Yield

Alerts

---

Structure

```
Title

↓

Large Metric

↓

Trend Indicator

↓

Supporting Information
```

---

Trend Indicators

Positive

▲

Negative

▼

Neutral

—

Colours should never be the sole indicator.

Icons and text should also communicate meaning.

---

# 5. Tables

Tables communicate structured information.

Required Features

✓ Sorting

✓ Filtering

✓ Search

✓ Pagination

✓ Export (Premium)

✓ Responsive behaviour

---

Columns

Headers should remain concise.

Numeric values right-aligned.

Text left-aligned.

Dates consistently formatted.

---

Mobile

Large tables convert into stacked cards.

Horizontal scrolling should be avoided where practical.

---

# 6. Charts

Charts answer questions.

Never display charts that provide no actionable insight.

---

Supported Types

Line

Bar

Area

Pie (limited use)

Scatter

Heatmap

---

Every chart should contain

Title

Legend

Axis Labels

Units

Tooltips

Export

---

Interactive Behaviour

Hover

Reveal value

Click

Reveal details

Zoom

Where applicable

---

# 7. Forms

Forms should feel lightweight.

Users should complete them quickly.

---

Structure

Section Title

↓

Description

↓

Fields

↓

Primary Action

↓

Secondary Action

---

Validation

Real-time where practical.

Never wait until submission.

---

Error Messages

Clear

Specific

Actionable

Example

Incorrect

"Invalid."

Correct

"Password must contain at least one number."

---

# 8. Inputs

Input types

Text

Email

Password

Phone

Search

Currency

Date

Number

Textarea

---

Every input requires

Label

Placeholder

Validation

Error Message

Helper Text (optional)

---

Required fields clearly indicated.

---

# 9. Dropdowns

Dropdowns reduce visual clutter.

Support

Search

Keyboard navigation

Multi-select where appropriate

Clear selection

---

# 10. Search Components

Search is a core workflow.

Features

Instant suggestions

Recent searches

Popular searches

Highlight matching text

Clear button

Keyboard shortcuts

---

# 11. Badges

Badges communicate status.

Examples

Verified Expert

Premium

Admin

New

Trending

Closed

Answered

Archived

---

Colours must follow semantic colour rules.

---

# 12. Alerts

Alert categories

Information

Success

Warning

Danger

---

Every alert includes

Icon

Message

Dismiss

Action (optional)

---

# 13. Notifications

Notification categories

Price Alert

Expert Reply

Subscription

System Update

Community Activity

---

Unread notifications clearly distinguished.

Notifications grouped by date.

---

# 14. Tabs

Used for

Dashboard Sections

Analytics

Reports

Settings

Community

---

Tabs should never scroll horizontally on desktop.

---

# 15. Modals

Use modals sparingly.

Ideal uses

Confirmation

Quick editing

Small forms

Preview

---

Large workflows deserve dedicated pages.

---

# 16. Drawers

Preferred for

Filters

Notifications

Settings

Side information

Drawers should not replace full pages.

---

# 17. Tooltips

Used only when labels are insufficient.

Tooltips supplement UI.

They never replace proper labels.

---

# 18. Avatars

Used for

Users

Experts

Administrators

Forum

Community

Fallback

Initials

Default avatar

Never empty.

---

# 19. Progress Indicators

Used for

Uploads

Subscriptions

Profile Completion

Forecast Generation

Long-running reports

Progress bars should communicate remaining progress when known.

---

# 20. Empty States

Every empty state should include

Illustration (optional)

Explanation

Primary Action

Example

No crops have been added yet.

[Add Crop]

---

# 21. Skeleton Loaders

Preferred over spinners.

Dashboard

Skeleton cards.

Tables

Skeleton rows.

Charts

Placeholder chart.

Users should immediately understand the page structure.

---

# 22. Pagination

Required for

Tables

Forum

Knowledge Base

Experts

Reports

Users should always know

Current page

Total pages

Items shown

---

# 23. Data Visualization Standards

Data should communicate stories.

Every visualization should answer one clear question.

Examples

How are maize prices changing?

Which market offers the highest price?

Which crop is most profitable?

Avoid decorative charts.

---

Colours

Consistent.

Accessible.

Meaningful.

Animations

Fast.

Subtle.

Never distracting.

---

# 24. Component Reuse Rules

Before creating a component ask:

Can an existing component be extended?

If yes

Extend.

Do not duplicate.

Every reusable component should have

Purpose

Variants

States

Accessibility

Responsive behaviour

Documentation

Implementation example

Future updates should modify shared components rather than individual pages.

---

# End of Part 4

Part 5 covers the application screen specifications, including the Dashboard, Market Intelligence, Analytics, Farm Tracker, Community, Knowledge Base, Authentication, Billing, and Administration modules, with each screen mapped directly to the corresponding Stitch reference.
# DESIGN_BIBLE.md

# Part 5 – Screen Specifications

---

# Table of Contents

1. Screen Design Philosophy
2. Landing Page
3. Authentication
4. Farmer Dashboard
5. Market Intelligence
6. Farm Management
7. Community Hub
8. Knowledge Base
9. Analytics
10. Notifications
11. Billing & Subscription
12. User Profile
13. Administration
14. Responsive Behaviour
15. Screen Acceptance Checklist

---

# 1. Screen Design Philosophy

Every screen should answer one primary user question.

A screen should never attempt to solve multiple unrelated problems.

Each screen should have:

- One primary purpose
- One primary action
- Clear hierarchy
- Minimal distractions
- Consistent navigation
- Responsive layout

Users should never feel lost while navigating between screens.

---

# 2. Landing Page

## Purpose

Introduce Agro-Tracker and convert visitors into registered users.

---

## Primary Audience

- New Farmers
- Agricultural Experts
- Organizations
- Potential Subscribers

---

## Layout

```
Navigation

↓

Hero Section

↓

Value Proposition

↓

Platform Features

↓

Statistics

↓

Testimonials

↓

Pricing Preview

↓

Frequently Asked Questions

↓

Call To Action

↓

Footer
```

---

## Primary CTA

Start Free

---

## Secondary CTA

View Pricing

---

## Design Goals

- Inspire trust
- Clearly communicate value
- Highlight pricing transparency
- Keep copy concise
- Encourage registration

---

# 3. Authentication

Includes

- Login
- Register
- Forgot Password
- Reset Password
- Email Verification

---

## Layout

```
Brand

↓

Heading

↓

Form

↓

Primary Button

↓

Alternative Actions
```

---

## Requirements

- Minimal distractions
- Large input fields
- Password visibility toggle
- Clear validation messages
- Mobile-first usability

---

## Security Indicators

Display subtle trust indicators such as:

- Secure Connection
- Privacy Assurance
- Encrypted Authentication

Avoid alarming technical language.

---

# 4. Farmer Dashboard

## Purpose

Provide farmers with an immediate overview of their business and market conditions.

---

## Layout

```
Header

↓

Quick Statistics

↓

Price Alerts

↓

Market Trends

↓

Commodity Performance

↓

Weather Summary (Future)

↓

Recent Farm Activity

↓

Quick Actions
```

---

## KPI Cards

Should display

- Today's Highest Price
- Average Market Price
- Weekly Change
- Revenue
- Active Alerts

---

## Charts

Recommended

- Commodity Trend
- Price Comparison
- Monthly Revenue
- Seasonal Trends

---

## Quick Actions

Examples

- Add Crop
- Record Sale
- View Markets
- Ask Expert
- Generate Report

---

## Sidebar

Dashboard

Markets

Farm

Analytics

Community

Knowledge Base

Notifications

Billing

Settings

---

# 5. Market Intelligence

## Purpose

Allow users to monitor agricultural prices across markets and time periods.

---

## Pages

Current Prices

Historical Prices

Commodity Details

Forecast

Saved Commodities

---

## Layout

```
Header

↓

Search

↓

Filters

↓

Commodity Table

↓

Charts

↓

Market Analysis
```

---

## Required Components

- Advanced Search
- Filters
- Interactive Charts
- Export
- Price Alerts
- Commodity Cards

---

## User Goals

- Compare prices
- Track trends
- Identify opportunities
- Set alerts
- Export reports

---

# 6. Farm Management

## Purpose

Help farmers maintain operational records.

---

## Sections

Farm Overview

Fields

Crops

Harvests

Expenses

Income

Equipment

Inventory (Future)

---

## Dashboard

```
Farm Summary

↓

Crop Cards

↓

Upcoming Tasks

↓

Expenses

↓

Revenue

↓

Activity Timeline
```

---

## Primary Actions

Add Crop

Record Harvest

Record Sale

Log Expense

Generate Report

---

# 7. Community Hub

## Purpose

Connect farmers with experts and other farmers.

---

## Sections

Forum

Questions

Experts

Categories

Bookmarks

My Posts

---

## Layout

```
Community Header

↓

Featured Questions

↓

Search

↓

Categories

↓

Question Feed

↓

Expert Spotlight
```

---

## Question Card

Contains

Title

Category

Author

Votes

Replies

Views

Solved Status

Verified Badge

---

## Ask Question

Simple editor

Attachments

Images

Tags

Category

Anonymous option (future)

---

# 8. Knowledge Base

## Purpose

Provide trusted educational resources.

---

## Categories

Crop Production

Livestock

Markets

Pests

Diseases

Finance

Technology

Best Practices

---

## Layout

```
Search

↓

Featured Articles

↓

Categories

↓

Article List
```

---

## Article Screen

Title

Author

Reading Time

Content

Downloads

Related Articles

Comments

---

# 9. Analytics

## Purpose

Provide business intelligence for farmers.

---

## Reports

Revenue

Expenses

Profit

Yield

Commodity Performance

Market Comparison

---

## Dashboard

```
Summary

↓

Charts

↓

Tables

↓

Insights

↓

Export
```

---

## Premium Features

Forecast Models

Advanced Filters

Historical Comparison

Custom Reports

---

# 10. Notifications

## Categories

Market Alerts

Expert Replies

Community Activity

Subscription

Security

System Updates

---

## Layout

```
Today

Yesterday

Earlier
```

Unread notifications should be visually distinct.

---

# 11. Billing & Subscription

## Purpose

Allow users to manage subscriptions.

---

## Pages

Current Plan

Pricing

Payment Methods

Invoices

Usage

Upgrade

---

## Premium Comparison

Present Free vs Premium in a clear comparison table.

Avoid aggressive upselling.

---

# 12. User Profile

Contains

Personal Information

Farm Information

Security

Preferences

Notification Settings

Subscription

Connected Accounts (Future)

---

# 13. Administration

Admin-only screens include

Users

Experts

Markets

Commodities

Reports

System Health

Audit Logs

Subscriptions

Content Moderation

---

## Dashboard

Should prioritise operational visibility rather than analytics.

---

# 14. Responsive Behaviour

Desktop

- Full dashboards
- Multiple columns
- Advanced tables

Tablet

- Simplified layouts
- Reduced side panels

Mobile

- Single-column interface
- Bottom navigation where appropriate
- Collapsible filters
- Simplified charts

The mobile experience should prioritise speed and readability over feature density.

---

# 15. Screen Acceptance Checklist

Every production-ready screen must satisfy the following:

✓ Matches the Stitch reference design

✓ Uses approved design tokens

✓ Uses reusable components

✓ Meets accessibility requirements

✓ Fully responsive

✓ Supports keyboard navigation

✓ Handles loading, empty, and error states

✓ Displays consistent typography

✓ Uses semantic colours correctly

✓ Integrates with the application's navigation model

---

# End of Part 5

Part 6 covers:

- Motion & Animation System
- Micro-interactions
- Accessibility Standards (WCAG 2.2 AA)
- Error Handling UX
- Empty & Loading Experiences
- Performance-Oriented UI Design
- Dark Mode Strategy
- Quality Assurance Checklist
- Stitch ↔ OpenCode implementation workflow
# DESIGN_BIBLE.md

# Part 6 – Motion, Accessibility & Implementation Standards

---

# Table of Contents

1. Motion Philosophy
2. Animation Standards
3. Micro-Interactions
4. Accessibility Standards
5. Loading Experience
6. Error Experience
7. Empty States
8. Responsive Standards
9. Performance-Oriented Design
10. Dark Mode Strategy
11. Design Quality Assurance
12. Stitch Workflow
13. OpenCode Implementation Rules
14. Future Expansion
15. Design Governance

---

# 1. Motion Philosophy

Motion exists to improve understanding.

Animations should communicate:

- State changes
- Navigation
- Focus
- Feedback
- Hierarchy

Animations should never exist simply because they look attractive.

Every animation must have a purpose.

If removing an animation does not reduce usability, it should not exist.

---

# 2. Animation Standards

Animations should feel natural.

Recommended durations

Fast

150ms

Standard

250ms

Complex

350ms

Avoid animations exceeding 500ms except for onboarding sequences.

---

## Page Transitions

Page transitions should be subtle.

Recommended:

- Fade
- Slight upward movement
- Crossfade

Avoid:

- Large zooms
- Spins
- Bounces
- Dramatic movement

---

## Hover States

Hover should communicate interactivity.

Examples

Cards

- Slight elevation
- Soft shadow increase

Buttons

- Colour adjustment
- Cursor feedback

Navigation

- Background highlight
- Active indicator

---

## Success Animations

Used sparingly.

Examples

- Form submission
- Payment success
- Profile updated
- Subscription activated

Animations should reinforce accomplishment without interrupting workflow.

---

# 3. Micro-Interactions

Micro-interactions provide immediate feedback.

Examples

Buttons

✓ Press animation

Inputs

✓ Focus highlight

Tables

✓ Row hover

Charts

✓ Tooltip on hover

Notifications

✓ Slide-in appearance

Checkboxes

✓ Smooth state transition

Dropdowns

✓ Expand and collapse animation

Micro-interactions should feel responsive and consistent across the application.

---

# 4. Accessibility Standards

Agro-Tracker targets WCAG 2.2 AA compliance.

---

## Colour Contrast

All text should meet accessibility contrast requirements.

Do not rely on colour alone to communicate meaning.

Example

Incorrect

Price increased (green only)

Correct

▲ Price increased (green + icon + text)

---

## Keyboard Navigation

Every interactive element must support keyboard interaction.

Users should be able to:

- Navigate
- Select
- Submit
- Close dialogs
- Switch tabs

without using a mouse.

---

## Focus States

Every interactive component requires a visible focus indicator.

Focus should never be removed.

---

## Screen Readers

All components should include:

- Meaningful labels
- Accessible names
- Descriptive button text
- Proper heading hierarchy
- Form labels

---

## Touch Targets

Minimum recommended size

44 × 44 px

Critical mobile actions should exceed this minimum where practical.

---

# 5. Loading Experience

Users should always understand that work is occurring.

Preferred loading indicators

Dashboard

Skeleton cards

Tables

Skeleton rows

Charts

Placeholder charts

Images

Progressive loading

Avoid blocking the interface unless absolutely necessary.

---

# 6. Error Experience

Errors should reduce frustration.

Every error should answer:

What happened?

Why?

What should I do next?

---

## Error Categories

Validation

Connection

Server

Permission

Not Found

Unexpected

---

Example

Unable to retrieve market prices.

Please check your connection or try again.

[Retry]

---

Never expose stack traces or technical messages to end users.

---

# 7. Empty States

An empty state should encourage action.

Example

No commodities are being tracked.

Track your first commodity to begin receiving market insights.

[Track Commodity]

Every empty state should include:

- Explanation
- Primary action
- Optional illustration

---

# 8. Responsive Standards

Desktop

Designed for analysis.

Supports:

- Multiple columns
- Large tables
- Rich charts

---

Tablet

Simplified analytics.

Reduced navigation complexity.

Optimised spacing.

---

Mobile

Focused workflows.

Prioritise:

- Current prices
- Alerts
- Farm summary
- Community updates

Hide secondary information behind progressive disclosure where appropriate.

---

# 9. Performance-Oriented Design

Design decisions should support fast rendering.

Avoid:

- Excessive nested containers
- Large hero images in authenticated pages
- Heavy gradients
- Excessive shadows
- Complex decorative effects

Prioritise:

- Reusable components
- Lazy loading
- Virtualised tables
- Optimised charts
- Efficient layouts

---

# 10. Dark Mode Strategy

Dark mode is planned for a future release.

Requirements

- Preserve semantic colours
- Maintain contrast ratios
- Avoid pure black backgrounds
- Reduce eye strain

The design system should support theme switching without redesigning components.

---

# 11. Design Quality Assurance

Before approving any screen, verify:

## Visual

✓ Matches Stitch reference

✓ Correct typography

✓ Correct colours

✓ Correct spacing

✓ Proper alignment

✓ Responsive layout

---

## Interaction

✓ Hover states

✓ Focus states

✓ Disabled states

✓ Loading behaviour

✓ Error behaviour

✓ Empty state

---

## Accessibility

✓ Keyboard navigation

✓ Screen reader support

✓ Contrast compliance

✓ Touch targets

✓ Semantic HTML

---

## Performance

✓ Fast rendering

✓ Optimised assets

✓ Minimal layout shifts

✓ Responsive interactions

---

# 12. Stitch Workflow

The Stitch project is the canonical visual reference.

Design changes should follow this process:

1. Update Stitch design.

2. Review for consistency with the Design Bible.

3. Update documentation if new components are introduced.

4. Obtain design approval.

5. Implement using reusable frontend components.

6. Validate against acceptance criteria.

Implementation should always follow approved designs.

---

# 13. OpenCode Implementation Rules

OpenCode should implement interfaces using the Design Bible as the primary reference.

Priority order

1. DESIGN_BIBLE.md

2. Screen Specifications

3. Stitch reference project

4. Component Library

Implementation rules

✓ Reuse components before creating new ones.

✓ Follow design tokens.

✓ Preserve spacing and hierarchy.

✓ Maintain responsive behaviour.

✓ Do not modify layouts without approval.

✓ Ensure accessibility requirements are met.

✓ Keep styling centralised through shared components and design tokens.

---

# 14. Future Expansion

Future modules should extend the existing design system.

Examples

Marketplace

Weather

Inventory

Satellite Monitoring

Financial Services

Cooperatives

AI Advisor

Drone Analytics

New modules should inherit existing navigation, components, and interaction patterns.

Avoid introducing unique visual styles unless they become part of the shared design system.

---

# 15. Design Governance

The Design Bible is the authoritative source for UI/UX decisions.

Any modification to:

- Colours
- Typography
- Components
- Layouts
- Navigation
- Motion
- Interaction patterns

must be reflected in this document.

When conflicts arise:

DESIGN_BIBLE.md takes precedence over individual screen implementations.

The objective is to maintain a unified, scalable, and trustworthy user experience as Agro-Tracker evolves.

---

# End of Design Bible

This document should be reviewed:

- Before each major release
- When introducing new modules
- After significant UX research
- Following major design revisions

Maintaining the Design Bible ensures that Agro-Tracker continues to deliver a consistent, professional, and user-focused experience across all platforms.