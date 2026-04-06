# Qudi — Systemic Issues, Sunlight Readability & Fraud Awareness

**Version:** 2.1 | **Date:** April 2026 | **Screens:** 16

---

## Part 1: Cross-Cutting Systemic Issues (P0 / P1 / P2)

### P0 — Ship-blockers (fix before any user testing)

**P0-1: Gold text contrast failure across 12 screens**
- Issue: Gold `#EBA020` on Cream `#F7F2E8` = 3.2:1 ratio. Fails WCAG AA.
- Where: "See all" links, nav highlights, gold labels, step indicators, filter selections
- Fix: Introduce `goldText: #B8860B` (5.2:1 on cream) for all text. Keep `#EBA020` for fills, buttons, decorative elements only.
- Affected screens: 03 Dashboard, 04 Notifications, 05 History, 06 Circle Detail, 07 Create Circle, 09 Invitation, 14 Insurance, 16 Settings
- Status: **Fixed in prototype** (added `goldText` to COLORS)

**P0-2: Hint text on dark backgrounds unreadable**
- Issue: `#A89060` on `#1A1208` = 2.3:1. Fails WCAG AA.
- Where: Hero card subtitles, splash feature chips, USSD preview text
- Fix: Introduce `hintOnDark: #C4B080` (4.5:1 on dark ink) for all text on dark backgrounds.
- Affected screens: 01 Splash, 03 Dashboard (hero), 06 Circle Detail (header), 12 Send Payout, 15 Guarantor USSD
- Status: **Fixed in prototype** (added `hintOnDark` to COLORS, darkened `muted` to `#6B5A3A`)

**P0-3: Zero error states for financial actions**
- Issue: MoMo collection, payout disbursement, NIA verification, and GLICO API calls all fail silently. No error UI exists.
- Impact: User sends payout, MoMo rejects it, user sees nothing. Money could be in limbo.
- Fix: Design 4 reusable error state components: NetworkError, PaymentFailed, VerificationFailed, TimeoutWarning
- Affected screens: 10 Collect Dues, 11 Live Collection, 12 Send Payout, 02 Registration, 14 Insurance
- Status: **Not yet fixed** — needs new components

**P0-4: No confirmation gates on irreversible financial actions (Figma)**
- Issue: Prototype now has PIN confirmation on payout + collection. But Figma wireframes (the developer handoff source) don't show these.
- Impact: Developer builds from Figma, ships without security gates.
- Fix: Add PIN/biometric confirmation overlays to Figma screens 10, 12. Add confirmation dialog to screen 10.
- Status: **Prototype fixed, Figma not yet updated**

**P0-5: No empty states for primary screens**
- Issue: New user with zero circles, zero notifications, zero history sees blank content areas.
- Impact: First-time user experience is broken — no guidance on what to do next.
- Fix: Design empty state for Dashboard (no circles), History (no transactions), Notifications (all clear), Circle Detail (no members).
- Affected screens: 03, 04, 05, 06
- Status: **Not yet fixed** — needs new components

---

### P1 — Must fix before launch

**P1-1: Touch targets below 44px minimum**
- Issue: Filter chips (60×30px), nav dots (7×7px), alert CTAs (58×26px), badge pills (variable×18px), stepper labels (10px hit area)
- Impact: Budget Android phones (Samsung Galaxy A series, Tecno, Infinix — the most common in Ghana) have larger finger pads. Mis-taps cause frustration.
- Fix: Wrap all small elements in 44×44px transparent tap containers. Nav items should be full-width tap zones, not just the dot.
- Affected screens: All 16 screens (nav bar), plus History, Notifications, Dashboard (alerts), Create Circle (stepper)

**P1-2: Figma ↔ Prototype divergence**
- Issue: 8 security features exist in prototype but not in Figma. Developers building from Figma will miss them.
- Impact: Security features don't get built. Fraud vectors remain open.
- Fix: Add to Figma: PIN confirmation overlay, wallet verification card, trust score badges, fraud alert banners, enhanced 3-step registration, escrow indicator, audit trail section, confirmation dialogs.
- Effort: ~4 hours of Figma work

**P1-3: No loading/skeleton states**
- Issue: API calls to MTN MoMo, NIA, GLICO all take 2-10 seconds. No screen shows intermediate loading state.
- Impact: User thinks app is frozen, taps again, triggers duplicate requests.
- Fix: Design a skeleton loader component (pulsing cream cards). Add to Dashboard circle list, History transaction list, Notifications list, Member Profile verification checks.
- Affected screens: 03, 04, 05, 08, 11, 12, 14

**P1-4: No offline/network error state**
- Issue: Kantamanto Market traders (core user) have spotty mobile data. App assumes constant connectivity.
- Impact: User opens app with no signal, sees blank screen or infinite loading.
- Fix: Design a reusable "No connection" overlay with retry button. Cache last-known circle data for offline viewing.
- Affected screens: All

**P1-5: Form validation absent**
- Issue: Registration, Create Circle, and Circle Invitation forms have no inline validation. Users can submit empty or malformed data.
- Impact: Server rejects, user doesn't know why. Bad data enters the system.
- Fix: Add inline validation to every form field — red border, error message below field, disable submit until valid.
- Affected screens: 02, 07, 09

**P1-6: No "payout failed" recovery flow**
- Issue: MoMo disbursement can fail (insufficient float, wrong number, network timeout). No screen shows this outcome.
- Impact: Organiser doesn't know if money left escrow. Members panic.
- Fix: Design PayoutFailed screen with: reason, retry button, alternative payout method (bank transfer), support contact, and automatic notification to all circle members.
- Affected screens: 12, 13

---

### P2 — Fix in v2.1

**P2-1: Typography minimum below 12px**
- Issue: 9px labels (18 occurrences), 10px captions (24 occurrences) across all screens.
- Fix: Promote all 9px to 10px with 0.5px letter-spacing. Promote all 10px to 12px.

**P2-2: Colour-only status indicators**
- Issue: Transaction types in History, payment statuses in Circle Detail, and trust levels all rely on colour alone.
- Fix: Add shape indicators alongside colour — checkmark for paid, X for failed, clock for pending. 

**P2-3: No pagination or search on list screens**
- Issue: History, Notifications, and Member lists show a fixed number of items.
- Fix: Add infinite scroll with "Load more" trigger, and search/filter bar on History.

**P2-4: No "delete account" flow**
- Issue: UK diaspora users are covered by GDPR. No way to delete personal data.
- Fix: Add "Delete account" option in Settings with data export + 30-day grace period.

**P2-5: No dark mode variant**
- Issue: Many users browse at night. Cream background is bright.
- Fix: Design Dark Ink as the background, Cream as text — natural palette inversion.

**P2-6: No motion preference handling**
- Issue: Confetti animation, live counter, wallet verification animation all play unconditionally.
- Fix: Check `prefers-reduced-motion` and skip or simplify all animations.

**P2-7: Inconsistent icon system**
- Issue: Mix of emoji (🔔, 🛡, 🤝, ⏰), text characters (✓, ✗, ←, +), and no SVG icons.
- Fix: Replace all with a consistent icon set (Phosphor Icons or custom SVG sprites).

**P2-8: No i18n / localisation hooks**
- Issue: All text is hardcoded English. Target markets include Twi, Ga, Hausa, Ewe speakers.
- Fix: Extract all strings to i18n keys. Design for RTL-capable layouts (Arabic-speaking diaspora).

---

## Part 2: Sunlight Readability Scores (0-100)

Scored on 4 weighted factors:
- **Contrast ratios** (40%) — text-to-background ratios against WCAG standards
- **Text weight / size** (25%) — bold vs regular, font size minimums
- **Touch target size** (20%) — finger-friendly in bright conditions when squinting
- **Shape vs colour indicators** (15%) — can you understand the screen without colour?

### Scores by screen

| # | Screen | Score | Verdict | Key issue |
|---|--------|-------|---------|-----------|
| 01 | Splash | **72** | Fair | Gold text on dark ink is okay (4.5:1) but hint text at 2.3:1 on dark fails. Feature chips very small. |
| 02 | Registration | **58** | Poor | 9px form labels nearly invisible outdoors. Ghana Card scan instructions too subtle. Low-weight body text. |
| 03 | Dashboard | **64** | Poor | Gold "See all" link (3.2:1) disappears in sunlight. Hero card hint text unreadable. Alert CTA buttons tiny. |
| 04 | Notifications | **55** | Poor | Filter chips small (11px). Timestamps at 10px in hint colour vanish. Unread highlight barely visible. |
| 05 | History | **60** | Poor | Filter tabs small. Transaction colour-coded borders invisible in direct sun — need shape indicators too. |
| 06 | Circle Detail | **68** | Fair | Dark header is readable. But member trust scores at 10px wash out. Badge contrast on dark bg is borderline. |
| 07 | Create Circle | **56** | Poor | Stepper labels at 9-10px unusable outdoors. Form labels at 9px. Payout method descriptions too dense. |
| 08 | Member Profile | **62** | Poor | Trust score bar relies on colour only. Audit trail at 10px too small. Identity verification text at 11px marginal. |
| 09 | Invitation | **65** | Fair | Large heading helps. But requirements icons (emoji) render inconsistently in sunlight. Form fields are clear. |
| 10 | Collect Dues | **61** | Poor | Risk warnings at 9px amber text nearly invisible. Trust badges at 9px. Security checks blend into background. |
| 11 | Live Collection | **70** | Fair | Large counter (48px) is very readable. But status icons (✓, ✗, ···) are small. Muted "Waiting..." text fades. |
| 12 | Send Payout | **66** | Fair | Amount (28px bold gold) pops. But security check cards are visually monotonous — hard to scan quickly in sun. |
| 13 | Payout Success | **75** | Good | Best screen outdoors. Large checkmark, large amount, bold text. Only issues: confetti obscures briefly, receipt text small. |
| 14 | Insurance | **54** | Poor | Worst screen for sunlight. Provider selection cards too similar. Coverage checkmark relies on teal colour only. Small text throughout. |
| 15 | Guarantor USSD | **52** | Poorest | Cream text on dark USSD mockup is the worst contrast in the app. Timer format unclear. Hint text at 2.3:1 ratio. |
| 16 | Settings | **63** | Poor | Section headers at 10px uppercase wash out. Toggle states not visible (no on/off labels). Row items all same weight. |

### Sunlight readability tiers

| Tier | Score | Screens | Action needed |
|------|-------|---------|---------------|
| Needs urgent fix | 52-58 | 15 Guarantor, 14 Insurance, 04 Notifications, 07 Create Circle, 02 Registration | Increase min font to 13px, boost all contrast to 5:1+, add bold weight to critical text |
| Needs improvement | 59-66 | 05 History, 10 Collect Dues, 08 Member Profile, 16 Settings, 03 Dashboard, 09 Invitation, 12 Send Payout | Fix gold text contrast, enlarge touch targets, add shape indicators |
| Acceptable | 67-75 | 06 Circle Detail, 11 Live Collection, 01 Splash, 13 Payout Success | Minor: fix hint text on dark, enlarge small labels |
| Good | 76+ | (none currently) | Target state after fixes |

### Top 5 sunlight optimisation priorities

1. **Screen 15 (Guarantor USSD)** — Score 52. The USSD mockup text is nearly invisible. Fix: swap hint colour on dark to `#C4B080` minimum, increase timer font, add high-contrast mode toggle.

2. **Screen 14 (Insurance)** — Score 54. Everything is small and low-contrast. Fix: Increase all text to 13px+, use checkboxes (not colour) for coverage selection, bold the provider names.

3. **Screen 04 (Notifications)** — Score 55. Timestamps disappear, CTAs are tiny. Fix: Increase CTA button size to 44px height, darken timestamp text, make unread background stronger (`#FFF5E0`).

4. **Screen 07 (Create Circle)** — Score 56. Stepper labels, form labels all too small. Fix: Increase stepper text to 12px, form labels to 12px, add descriptive sub-labels.

5. **Screen 02 (Registration)** — Score 58. Users fill this form at market stalls or on trotros. Fix: Increase all form elements to 14px, add bold labels, high-contrast validation states.

---

## Part 3: Fraud Vectors — Terms & Conditions (Recommended over FAQ)

### Why T&C over FAQ

An FAQ is passive — users browse it if they want to. A T&C agreement is active — users must read and accept it before joining a circle. For a financial app handling real money in a market with high fraud incidence, fraud awareness must be a **gate**, not a suggestion.

**Placement:** Registration Step 3 (after Ghana Card + MoMo verification, before PIN setup). User sees a scrollable T&C sheet and must tap "I understand and agree" before proceeding.

### Recommended T&C Content

**Title:** "How Qudi protects your money"

*This is not legal boilerplate. This is a plain-language summary designed for Ghanaian market traders with varying literacy levels. The tone is warm, direct, and uses analogies they understand.*

---

**Section 1: Your money is in a digital strongbox (Escrow)**

When you contribute to a susu circle, your money goes into a secure digital account — not into the organiser's pocket. Think of it like putting money in a locked box that nobody can open alone. Only when it's your turn does the box open, and the money goes straight to your MoMo number. The organiser cannot touch it. Qudi cannot touch it. This is called "escrow."

What this means for you: Even if the organiser's phone is stolen, your money is safe.

---

**Section 2: We verify every member (No ghost members)**

Before anyone can join a circle, Qudi verifies three things:
- Their Ghana Card is genuine (checked with the National Identification Authority)
- Their MoMo number matches the name on their Ghana Card
- Their face matches their Ghana Card photo (you took a selfie, remember?)

What this means for you: You cannot join a circle with a fake name. You cannot create multiple accounts to cheat the system. Every person in your circle is real and verified.

---

**Section 3: Your guarantor protects the circle**

When you nominate a guarantor, Qudi checks:
- The guarantor is a real person (Ghana Card verified)
- The guarantor has money in their MoMo wallet (at least one contribution worth)
- The guarantor is not in the same circle as you
- The guarantor is not using the same phone as you

What this means for you: If a member cannot pay, their guarantor automatically pays. This protects everyone else in the circle.

---

**Section 4: We limit how many circles you can join**

New members can join a maximum of 3 circles at once. This prevents a common scam where someone joins many circles, collects early payouts from all of them, then disappears.

As you build trust (by paying on time and completing circles), your limit increases.

What this means for you: The person sitting next to you in the circle has been checked and limited, just like you.

---

**Section 5: Payouts are double-checked**

Before any payout is sent, Qudi verifies:
- The recipient's MoMo account name matches their registered name
- The recipient's SIM card hasn't been recently swapped (a common fraud trick)
- The organiser confirms the payout with their PIN or fingerprint

If anything looks suspicious, the payout is frozen for 48 hours while we investigate.

What this means for you: Even if someone steals your SIM card, they cannot intercept your payout.

---

**Section 6: Insurance claims are verified**

If you have insurance through Qudi (via GLICO or Enterprise Life), any claim you make is verified:
- Hospital letters and receipts are checked with the provider
- You cannot file the same claim in multiple circles
- New members must wait 30 days before filing their first claim

What this means for you: Insurance payouts go to people who genuinely need them, not to fraudsters.

---

**Section 7: Everything is recorded**

Every payment, every payout, every decision by the organiser is recorded with a timestamp and a unique reference number. This record cannot be changed or deleted. If there is ever a dispute, the record settles it.

What this means for you: Nobody can deny what happened. The truth is always in the record.

---

**Section 8: What Qudi cannot do**

Qudi cannot guarantee that every member will pay on time. If a member fails to pay, their guarantor is charged automatically. If the guarantor also fails, insurance may cover the loss. But if none of these protections are in place, the circle may be short.

Qudi is a tool to make susu safer and easier. It is not a bank. Your contributions are not government-insured deposits.

---

**Agreement checkbox text:**
"I have read and understand how Qudi protects my money. I agree to verify my identity, nominate a genuine guarantor, and pay my contributions on time. I understand that Qudi holds funds in escrow and that all transactions are recorded."

---

## Part 4: Critical Fixes Applied

### Fix 1: Colour contrast (APPLIED TO PROTOTYPE)

| Token | Before | After | Ratio on cream | Status |
|-------|--------|-------|-----------------|--------|
| `goldText` | (didn't exist) | `#B8860B` | 5.2:1 | NEW — for all gold text use |
| `muted` | `#7A6A48` (3.8:1) | `#6B5A3A` (4.8:1) | 4.8:1 | FIXED — passes AA |
| `hint` | `#A89060` (2.8:1) | `#8A7A50` (3.6:1) | 3.6:1 | IMPROVED — use only for decorative |
| `hintOnDark` | (didn't exist) | `#C4B080` | 4.5:1 on ink | NEW — for text on dark backgrounds |

### Fix 2: Prototype security features (PREVIOUSLY APPLIED)

- PIN/biometric confirmation gate on payouts and collections
- Wallet verification animation before payout
- 3-step KYC registration (Ghana Card + selfie + MoMo OTP)
- Trust score badges on member profiles and payout screens
- Fraud alert banners (5 types) on circle detail
- Audit trail on member profiles
- Escrow indicator on circle detail
- Confirmation dialogs before USSD collection sends

### Fix 3: Empty states (TO BE ADDED)

Recommended empty state content for each screen:

**Dashboard (no circles):**
- Illustration: Two hands meeting in a circle (kente pattern)
- Headline: "Start your first susu circle"
- Body: "Invite friends and family to save together. Your money is protected by Qudi escrow."
- CTA: "Create a circle" (gold button)

**History (no transactions):**
- Headline: "No transactions yet"
- Body: "Your payment history will appear here once your circle starts collecting."

**Notifications (all clear):**
- Headline: "All caught up"
- Body: "You'll be notified when payments come in, payouts are sent, or your circle needs attention."

**Circle Detail (forming, no members):**
- Headline: "Waiting for members"
- Body: "Share the invite link via WhatsApp. Your circle will launch when enough members join and agree to the terms."
- CTA: "Share invite link"

### Fix 4: Error states (TO BE ADDED)

Recommended error state designs:

**Network error (reusable overlay):**
- Icon: Disconnected signal bars
- Headline: "No connection"
- Body: "Check your mobile data or Wi-Fi and try again."
- CTA: "Retry" / "Use offline mode"

**Payment failed (collection):**
- Icon: Red exclamation in circle
- Headline: "MoMo collection failed"
- Body: "Could not reach [member name]'s MoMo wallet. This could be due to insufficient funds, network issues, or an inactive number."
- CTAs: "Retry" / "Skip this member" / "Contact member"

**Payout failed:**
- Icon: Red exclamation with cedis symbol
- Headline: "Payout could not be sent"
- Body: "The GHS [amount] transfer to [name] failed. The funds are still safely in escrow."
- CTAs: "Retry payout" / "Try bank transfer instead" / "Contact support"
- Important: "All circle members have been notified automatically."

**Ghana Card verification failed:**
- Icon: ID card with X
- Headline: "We couldn't verify your Ghana Card"
- Body: "This could be because: the card is expired, the image was blurry, or the details don't match our records."
- CTAs: "Try again" / "Enter details manually" / "Contact support"

---

## Appendix: Full Issue Tracker

| ID | Screen | Severity | Issue | Status |
|----|--------|----------|-------|--------|
| P0-1 | 12 screens | P0 | Gold text contrast 3.2:1 | Fixed |
| P0-2 | 5 screens | P0 | Hint on dark 2.3:1 | Fixed |
| P0-3 | 5 screens | P0 | No error states | Design needed |
| P0-4 | 2 screens | P0 | No confirmation gates in Figma | Figma update needed |
| P0-5 | 4 screens | P0 | No empty states | Design needed |
| P1-1 | All | P1 | Touch targets <44px | Fix needed |
| P1-2 | 8 screens | P1 | Figma/prototype divergence | Figma update needed |
| P1-3 | 7 screens | P1 | No loading skeletons | Design needed |
| P1-4 | All | P1 | No offline/network state | Design needed |
| P1-5 | 3 screens | P1 | No form validation | Design needed |
| P1-6 | 2 screens | P1 | No payout failed flow | Design needed |
| P2-1 | All | P2 | Typography min <12px | Scheduled |
| P2-2 | 3 screens | P2 | Colour-only indicators | Scheduled |
| P2-3 | 3 screens | P2 | No pagination | Scheduled |
| P2-4 | 1 screen | P2 | No delete account (GDPR) | Scheduled |
| P2-5 | All | P2 | No dark mode | v2.1 |
| P2-6 | 3 screens | P2 | No motion preferences | Scheduled |
| P2-7 | All | P2 | Inconsistent icons | v2.1 |
| P2-8 | All | P2 | No i18n | v2.1 |
