# Qudi — Digital Susu Circle Platform

> /KOO-dee/ — from "kudi" (Hausa: money), spelled with Q for trademark distinction

**Qudi** is a digital rotating savings (susu) circle platform built for Ghana, West Africa, and the UK African diaspora. Members contribute regularly, and each cycle one member receives the full pot — powered by MTN MoMo, secured by escrow, and protected by identity verification.

## Figma Design File

**[Qudi v2.0 — UX Redesign](https://www.figma.com/design/nZoa7p2QT9pXSamY4zWR4O)**

| Page | Contents |
|------|----------|
| 0 · Originals | 14 original wireframe placeholders |
| 1 · Design System | Colour tokens, typography, spacing, components |
| 2 · Screens — Hybrid A+ | 16 production screens in flow order |
| 3 · Documentation | Specs and annotations |

## Repository Structure

```
qudi-app/
├── design-system/
│   ├── tokens.tsx          — Colours (3 variations × 2 modes), typography,
│   │                         spacing, component specs, nav types, theme hook
│   └── components.tsx      — 10 React Native component primitives
├── prototype/
│   └── Qudi_Interactive_Prototype.jsx — 16 tappable screens
├── docs/
│   ├── Qudi_UX_Audit_v2.md           — 87-issue audit
│   ├── Qudi_UX_Audit_Report.md       — Original v1 audit
│   └── Qudi_Systemic_Issues_Sunlight_Fraud.md — P0/P1/P2 issues
├── sop/
│   └── Qudi_Production_SOP.md        — Replication framework + prompts
├── screens-png/                       — Export from Figma (2x PNG)
└── README.md
```

## 16 Screens

| # | Screen | Section |
|---|--------|---------|
| 01 | Splash | Onboarding |
| 02 | Registration (4-step adaptive KYC) | Onboarding |
| 03 | Dashboard | Home |
| 04 | Notifications | Home |
| 05 | Transaction History | Home |
| 06 | Circle Detail | Circles |
| 07 | Create Circle (wizard + guarantor policy) | Circles |
| 08 | Member Profile | Circles |
| 09 | Circle Invitation | Circles |
| 10 | Collect Dues | Collect & Pay |
| 11 | Live Collection | Collect & Pay |
| 12 | Send Payout | Collect & Pay |
| 13 | Payout Success | Collect & Pay |
| 14 | Insurance Enrollment | Insurance |
| 15 | Guarantor USSD Consent | Guarantors |
| 16 | Settings | More |

## Design System

- **Palette:** Dark Ink #1A1208 on Cream #F7F2E8 with Gold #EBA020
- **Variations:** Dark Ink · True Mahogany #633433 · Light Charcoal #4A4A48
- **Typography:** Inter, 9 levels (Display 28px → Label 11px)
- **Spacing:** 4px grid, 11 tokens
- **Components:** 10 primitives (Button, Card, Avatar, Badge, TrustBadge, FraudAlert, etc.)

## Key Features

- **Adaptive KYC:** Ghana Card / UK Passport / Nigeria NIN — same trust, different docs
- **Security:** 8 fraud vectors, 24 fixes, PIN/biometric gates
- **Guarantor Policy:** Required / Optional / Not needed (organiser chooses)
- **Mixed Circles:** Provisioned for future (GH + UK diaspora, masked "Coming Soon")
- **Fraud T&C:** 8 sections in plain language, mandatory during registration

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Design | Figma |
| Prototype | React (JSX) |
| Production | React Native / Expo (TypeScript) |
| Payments (GH) | MTN MoMo API |
| Payments (UK) | TrueLayer / Plaid |
| Identity (GH) | NIA API |
| Identity (UK) | Onfido |
| Identity (NG) | NIMC API |
| Insurance | GLICO Life Ghana, Enterprise Life |

## Brand

**Name:** Qudi (/KOO-dee/)
**Logo:** "Q" on gold #EBA020 rounded square
**Tagline:** "Your digital susu circle"

## License

Proprietary. All rights reserved.
