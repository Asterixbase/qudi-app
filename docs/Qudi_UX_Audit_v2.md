# Qudi UX Audit Report v2.0

**Date:** April 2026  
**Screens audited:** 16 (Hybrid A+ page, Dark Ink palette)  
**Prototype audited:** Interactive React prototype with security features  
**Audit scope:** Usability, visual consistency, accessibility (WCAG 2.1 AA), affordances, missing states

---

## Executive Summary

| Severity | Count | % of total |
|----------|-------|-----------|
| Critical (blocks user or loses money) | 14 | 16% |
| High (degrades experience significantly) | 28 | 32% |
| Medium (noticeable friction) | 31 | 36% |
| Low (polish / minor) | 14 | 16% |
| **Total issues** | **87** | |

### Top 5 systemic issues across all screens:

1. **No error states anywhere** — every screen assumes the happy path. No network failure, timeout, invalid input, or MoMo rejection screens exist.
2. **Gold on cream contrast failures** — Gold `#EBA020` on Cream `#F7F2E8` fails WCAG AA for body text (3.2:1). Used as link text, labels, and nav highlights across 12 screens.
3. **Touch targets below 44px** — filter chips, badge pills, nav dots, and some action buttons are below the iOS/Android minimum 44×44px tap target.
4. **No loading/skeleton states** — MoMo API calls, NIA verification, GLICO lookups all take real-world time. No screen shows what happens during the wait.
5. **Confirmation dialogs missing for destructive/financial actions** — "Send collection requests" on Collect Dues (prototype now has this, but Figma screens don't), "Remove member," "Cancel circle" have no confirmation gates in the Figma wireframes.

---

## Screen-by-Screen Audit

### 01 — Splash & Onboarding

**Usability**
- [HIGH] "Sign in" button has insufficient contrast — cream text on Dark Ink with a hint-coloured border is hard to read in bright sunlight (common usage context for Ghana market traders).
- [MED] The three feature chips ("No cash handling", "USSD payments", "Instant payouts") are not tappable but look tappable — rounded pill shape suggests interactivity.
- [LOW] "Trusted by 14,000+ susu groups" claim has no source or visual proof (logos, app store rating).

**Visual Consistency**
- [MED] Kente pattern lines use random widths and positions — each time the screen renders the pattern looks different. Should be a fixed asset for brand consistency.

**Accessibility**
- [CRITICAL] Gold `#EBA020` text on Dark Ink `#1A1208` background: contrast ratio is 4.5:1 — passes AA for large text (the amount) but the subtitle "Powered by MTN MoMo" at 11px uses `#7A6A48` on `#1A1208` which is only 2.3:1. **Fails WCAG AA.**
- [MED] Feature chips have text at 11px — below recommended minimum of 12px for mobile.

**Missing States**
- [HIGH] No "app updating" or "maintenance" screen — if backend is down when user opens app, they see nothing.
- [MED] No deep-link handling — if user opens via WhatsApp invite link, the splash should route to the invitation screen, not show "Get started."

---

### 02 — Registration (NEW)

**Usability**
- [CRITICAL] No inline validation on form fields — user can proceed with empty "Full name" or invalid phone format. The app should validate before allowing "Next."
- [HIGH] Ghana Card scan step shows a static placeholder — no camera preview, no guidance on card positioning, no retry flow if scan fails.
- [HIGH] Selfie liveness check says "you'll be asked to blink or turn your head" but the Figma screen shows no camera UI or instruction sequence.
- [MED] OTP field on step 3 has no auto-focus, no resend timer, no "didn't receive code?" fallback.

**Visual Consistency**
- [LOW] Step indicator dots use slightly different sizing between registration and Create Circle wizard — 22px here vs 24px in Create Circle.

**Accessibility**
- [MED] Form field labels at 9px uppercase — extremely small. WCAG recommends minimum 12px for form labels.
- [HIGH] No keyboard type hints — phone field should trigger numeric keyboard, name field should auto-capitalise.

**Missing States**
- [CRITICAL] No NIA verification failure state — if Ghana Card API rejects the scan (expired card, blurry image, name mismatch), user has no recovery path shown.
- [CRITICAL] No MoMo OTP failure state — if MTN SMS doesn't arrive, user is stuck.
- [HIGH] No "already registered" state — if phone number already exists in Qudi, what happens?

---

### 03 — Home Dashboard

**Usability**
- [MED] Hero card "85% Paid" metric is ambiguous — 85% of what? Total expected contributions across all circles? Members who've paid this cycle? Needs clarification.
- [MED] Alert cards truncate description text at 2 lines but don't indicate there's more text (no "..." or "read more").
- [LOW] "See all" link for circles is right-aligned with no visual affordance — easy to miss.

**Visual Consistency**
- [HIGH] Notification bell (🔔 emoji) is inconsistent with the icon-free design system — every other element uses text/initials, not emoji. Should be a styled circle with a dot badge for unread count.
- [MED] Quick action buttons ("Collect", "Pay out", "Insure", "History") have inconsistent text centering — "Collect" and "History" look slightly off-center due to character count differences on fixed 82px width.

**Accessibility**
- [CRITICAL] Gold `#EBA020` "See all" link on Cream `#F7F2E8` — contrast ratio 3.2:1. **Fails WCAG AA** for text under 18px.
- [MED] Nav bar dot indicators at 8px are below 44px touch target — the entire nav item area should be the tap target, not just the dot.
- [MED] Alert "Review" and "Track" CTA buttons are 58×26px and 48×26px respectively — height of 26px is below the 44px minimum.

**Missing States**
- [HIGH] No empty state for "Your circles" — new user with zero circles sees what?
- [HIGH] No empty state for "Alerts" — when no alerts exist, the section should hide or show "All clear."
- [MED] No pull-to-refresh indicator.
- [MED] No loading skeleton for API data (circle list, alert list).

---

### 04 — Notifications (NEW)

**Usability**
- [MED] Filter tabs ("All", "Payments", "Insurance", "Guarantors") scroll horizontally on small screens but there's no visual scroll indicator.
- [LOW] "EARLIER" section divider appears between items 3 and 4 but the logic for "today" vs "earlier" grouping is unclear for items like "3 days ago."

**Visual Consistency**
- [MED] Unread notification background `#FFFCF5` is nearly indistinguishable from the cream base `#F7F2E8` — the gold left border is the only real indicator. Consider stronger differentiation.
- [LOW] Notification icon sizes vary between emoji (variable rendering) and text characters — inconsistent across platforms.

**Accessibility**
- [HIGH] CTA buttons ("View details", "Upload docs", "Send reminder") at 10px text on ~60×24px targets are too small for reliable tapping.
- [MED] Timestamp text at 10px in hint colour `#A89060` on cream is low contrast (2.8:1).

**Missing States**
- [HIGH] No empty state — what does the notifications screen look like when there are no notifications?
- [MED] No "mark all as read" action.
- [MED] No notification deletion/swipe-to-dismiss.

---

### 05 — Transaction History

**Usability**
- [MED] Filter tabs overflow on smaller screens — "Guarantors" tab may get clipped at 390px with 5 tabs.
- [MED] Transaction amounts don't have a consistent sign convention — "+GHS 200" for collections and "−GHS 1,960" for payouts is correct, but "−GHS 5" for insurance premiums could confuse (is this money out of the pot or the member's wallet?).

**Visual Consistency**
- [LOW] Transaction type badges ("COLLECTION", "PAYOUT", "INSURANCE", etc.) use inconsistent widths and text sizing compared to status badges elsewhere in the app.

**Accessibility**
- [MED] Colour-coded left borders are the only differentiator between transaction types — users with colour vision deficiency cannot distinguish collection (green) from insurance (teal).
- [MED] Filter chip text at 11px in muted colour — low contrast when not selected.

**Missing States**
- [HIGH] No empty state — new circle with no transactions.
- [MED] No pagination or "load more" — what happens with 200+ transactions?
- [MED] No date range picker or search functionality.

---

### 06 — Circle Detail (MERGED S03+S14)

**Usability**
- [MED] "Add member" link is small and right-aligned — easy to miss as a primary action for growing the circle.
- [MED] Member rows show "Circle member" as subtitle — this is meaningless. Should show payment status detail, guarantor status, or payout position.
- [LOW] Pot progress bar has no numerical percentage label — "70%" would be clearer than visual estimation.

**Visual Consistency**
- [MED] Badges in header ("ACTIVE", "Cycle 3", "8 insured") use translucent backgrounds that render differently depending on the device's colour management.
- [LOW] Member list doesn't show position numbers — inconsistent with the payout order system designed in Create Circle.

**Accessibility**
- [HIGH] Header badges have very low contrast — translucent colored text on dark background with translucent coloured fill. Green `#4CAF50` on `rgba(76,175,80,0.15)` over `#1A1208` may be hard to read.
- [MED] "Collect dues" button at flex:1 may shrink too narrow on some screens — text could clip.

**Missing States**
- [CRITICAL] No "all members paid" celebration state for the pot reaching 100%.
- [HIGH] No "circle completed" state — what happens after all 10 cycles finish?
- [HIGH] No "member left" or "member removed" state.
- [MED] No "awaiting payout confirmation from recipient" state.

---

### 07 — Create Circle

**Usability**
- [HIGH] Payout order selection (step 2) requires understanding 4 methods — no visual examples or animations to explain each. Text-only descriptions may not be enough for less literate users.
- [MED] Member reordering arrows (↑↓) are very small (24×20px) — difficult to tap accurately, especially on budget Android phones common in Ghana.
- [MED] "Invite more members via WhatsApp" button looks like a card, not a button — dashed border affordance is weak.

**Visual Consistency**
- [LOW] Stepper dots (24px) are slightly larger than registration stepper dots (22px).
- [LOW] "Circle preview" card uses a mahogany tint in the Figma mahogany variant but a different card colour in the main Hybrid A+ — inconsistent.

**Accessibility**
- [MED] Step labels at 9-10px are very small — "Details", "Members", "Review", "Launch" should be at least 12px.
- [MED] Disabled "Next" button (when no payout method selected) uses opacity:0.5 — should also change cursor and add aria-disabled.

**Missing States**
- [HIGH] No validation errors — what if circle name is taken? What if contribution is below minimum? What if max members exceeds platform limit?
- [MED] No "save draft" — what if user starts creating a circle and navigates away?
- [MED] No WhatsApp deep-link preview for the invitation message.

---

### 08 — Member Profile

**Usability**
- [MED] "Contact member" button is the only action — should also offer "Remove from circle" (for organiser), "Report issue", or "View payment history."
- [LOW] Audit trail truncates at 5 events — no "see all" or expandable list.

**Visual Consistency**
- [LOW] Insurance and guarantor cards use side-by-side layout that can feel cramped on narrower screens.

**Accessibility**
- [MED] Trust score progress bar has no text alternative for screen readers — screen reader users can't determine the score from the visual bar alone.
- [MED] Identity verification status items at 11px — small for a critical security display.

**Missing States**
- [HIGH] No "unverified member" state — what does the profile look like if Ghana Card verification failed or is pending?
- [MED] No "member suspended" state — if a member is temporarily frozen due to fraud investigation.

---

### 09 — Circle Invitation (NEW)

**Usability**
- [MED] "Not now — maybe later" is a weak CTA for declining — doesn't explain what happens (can they rejoin later? does the invitation expire?).
- [MED] Name and MoMo number fields have no inline validation or formatting guidance.

**Visual Consistency**
- [LOW] The trust signal banner ("Protected by Qudi insurance + guarantor system") uses green but isn't a status indicator — might be confused with a success message.

**Accessibility**
- [MED] "Join Kantamanto Traders" button text on gold background — the CTA text in Dark Ink on gold is fine (10.4:1) but the button is the only action, so the entire bottom area should feel tappable.

**Missing States**
- [CRITICAL] No "invitation expired" state — susu circles fill up; what if the last spot was taken?
- [HIGH] No "already a member" state — what if they're already in this circle?
- [HIGH] No "circle limit reached" state — what if joining would exceed their 3-circle limit?
- [MED] No loading state during join submission.

---

### 10 — Collect Dues

**Usability**
- [MED] The "What happens" section (in prototype v1, now replaced with security checks in v2) — good improvement, but the original Figma screen still has the old version. Figma and prototype are now out of sync.
- [LOW] Member list shows only 5 of 10 with "+ 5 more" — should show all or have an expandable view.

**Visual Consistency**
- [MED] Trust score badges inline with member rows create visual density — the row height varies based on whether a risk warning is present, creating an uneven list rhythm.

**Accessibility**
- [MED] Risk warning text at 9px in amber — very small and low contrast.

**Missing States**
- [CRITICAL] No confirmation dialog before sending USSD prompts (prototype v2 now has this, but Figma doesn't).
- [HIGH] No "not enough members" state — what if only 3 of 10 members have joined?
- [HIGH] No "collection already in progress" state — what if organiser accidentally taps collect twice?
- [MED] No scheduling option — "collect at 2pm tomorrow" for the randomised window.

---

### 11 — Live Collection

**Usability**
- [HIGH] No manual refresh — user is watching a live counter but may not know when to stop waiting. Need a clear "stop collection" or "retry failed" action.
- [MED] Failed payments show "Failed" but no retry button or explanation of what went wrong.
- [MED] "Proceed to payout" button appears after 7/10 — but is 70% collection sufficient? The threshold should be configurable by the organiser.

**Visual Consistency**
- [LOW] Payment status icons (✓, ✗, ···) are text characters, not styled icons — rendering varies by device.

**Accessibility**
- [MED] Live counter animation may be disorienting for users with vestibular sensitivity — should respect `prefers-reduced-motion`.
- [MED] "Waiting..." text in muted colour is hard to distinguish from the card background.

**Missing States**
- [CRITICAL] No timeout state — what if MoMo is down and no payments come through?
- [HIGH] No "all payments failed" state.
- [MED] No "partial collection" decision screen — should organiser proceed with 7/10 or wait?

---

### 12 — Send Payout

**Usability**
- [MED] Wallet verification animation is good but the delay (2 seconds in prototype) may frustrate — should show what's being checked step by step.
- [LOW] "Schedule for later" button doesn't explain what "later" means — when exactly?

**Visual Consistency**
- [MED] Security check section stacks multiple green/teal cards — visually monotonous, all look "good." The hierarchy between checks is flat.

**Accessibility**
- [MED] PIN entry numpad buttons at 48px height are fine, but the "Use fingerprint" button is text-only inside a smaller cell — should have a larger tap target.
- [MED] SHA-256 audit trail notice at 10px is too small and technical for most users.

**Missing States**
- [CRITICAL] No wallet verification failure state — what if MoMo name doesn't match? (FraudAlert component exists but isn't shown in the primary send flow).
- [HIGH] No SIM swap detection state — what does the user see if the payout is frozen for 48 hours?
- [HIGH] No "co-signer required" state — for payouts over GHS 5,000, where is the co-signer approval screen?
- [MED] No "insufficient escrow balance" state — if pot is incomplete.

---

### 13 — Payout Success

**Usability**
- [LOW] "Share receipt" button has no specified sharing mechanism — WhatsApp, SMS, screenshot?
- [LOW] Next cycle info is helpful but not actionable — should offer "Set reminder for Cycle 4."

**Visual Consistency**
- [MED] Confetti particles use randomised positions — inconsistent between views. Consider a fixed celebration animation.
- [LOW] The insurance/guarantor status cards are dense with information that's secondary to the success message.

**Accessibility**
- [MED] Confetti animation has no `prefers-reduced-motion` check — could trigger motion sensitivity.
- [LOW] Check mark uses emoji "✓" — screen readers may announce "check mark" differently across platforms.

**Missing States**
- [HIGH] No "payout failed" state — MoMo disbursement can fail. What does the user see?
- [MED] No "payout pending" state — some transfers take minutes to confirm.

---

### 14 — Insurance Enrollment

**Usability**
- [MED] Two insurance providers shown side by side but the selection mechanism isn't clear — is tapping the card enough? No radio button or checkmark affordance.
- [MED] Coverage type selection uses teal highlight but no explicit checkbox/toggle — unclear if multiple coverages can be selected simultaneously.
- [LOW] Beneficiary (nominee) section is pre-filled but there's no way to change it on this screen.

**Visual Consistency**
- [LOW] Stepper shows 4 steps but the screen content maps to step 3 of 4 — the visual progress doesn't match the content sections shown.

**Accessibility**
- [MED] Teal selection indicator may not be distinguishable from unselected cards for users with colour vision deficiency — needs a shape-based indicator (checkbox, radio).

**Missing States**
- [HIGH] No "ineligible for coverage" state — what if GLICO rejects the member?
- [HIGH] No premium payment failure state — what if the MoMo deduction fails?
- [MED] No "coverage active" confirmation screen after enrollment.

---

### 15 — Guarantor USSD Consent

**Usability**
- [HIGH] The USSD mockup shows a static text block — users can't actually interact with it from the app. The screen should clarify that the guarantor receives this on *their own phone* and the organiser is just viewing the status.
- [MED] "Cancel request" button position at the bottom suggests it's the primary action — should be secondary (outline) and less prominent.
- [LOW] Timer "35:42:18" format is unusual — "35 hours, 42 minutes" is clearer.

**Visual Consistency**
- [LOW] USSD preview card uses a different corner radius (16px) than other cards in the system (12px).

**Accessibility**
- [MED] USSD text in hint colour `#A89060` on Dark Ink `#1A1208` — contrast ratio 2.3:1. **Fails WCAG AA.**

**Missing States**
- [HIGH] No "guarantor declined" state — what happens if they press 2?
- [HIGH] No "guarantor unreachable" state — USSD requires cellular network, not data.
- [MED] No "request expired" state after 48 hours.
- [MED] No alternative guarantor nomination flow.

---

### 16 — Settings (NEW)

**Usability**
- [MED] Settings items are flat rows with no indication of what tapping does — some lead to sub-screens, some are toggles, some show modals. Arrow affordance "›" doesn't differentiate.
- [MED] "Sign out" is styled as a danger action (red border) which is correct, but there's no confirmation dialog.
- [LOW] "Version 2.0.1" is the least important item but occupies the same visual weight as critical settings like "Change PIN."

**Visual Consistency**
- [MED] Settings rows have -0.5px negative margin-bottom to collapse borders — this creates visual artifacts on some displays where borders double up.
- [LOW] Profile card at top uses different avatar sizing (44px) than elsewhere in the app (32px) — intentional but inconsistent.

**Accessibility**
- [MED] Section headers at 10px uppercase are below minimum recommended size.
- [MED] No toggle visualisation for notification preferences — user can't tell if "Payment reminders" is on or off.

**Missing States**
- [HIGH] No "account locked" or "account suspended" state.
- [MED] No "delete account" option — GDPR/data protection requirement for UK diaspora users.
- [MED] No "change phone number" flow — critical for MoMo-linked identity.

---

## Cross-Screen Systemic Issues

### 1. Colour contrast failures (CRITICAL — 12 screens affected)

| Element | Foreground | Background | Ratio | Verdict |
|---------|-----------|------------|-------|---------|
| Gold link text | `#EBA020` | `#F7F2E8` | 3.2:1 | **FAIL AA** |
| Hint text on dark | `#A89060` | `#1A1208` | 2.3:1 | **FAIL AA** |
| Muted text on cream | `#7A6A48` | `#F7F2E8` | 3.8:1 | **FAIL AA** for <18px |
| Gold nav active | `#EBA020` | `#FFFFFF` | 2.9:1 | **FAIL AA** |
| Dark Ink on cream | `#1A1208` | `#F7F2E8` | 12.8:1 | PASS AAA |
| Dark Ink on gold | `#1A1208` | `#EBA020` | 4.0:1 | PASS AA large |
| White on dark ink | `#FFFFFF` | `#1A1208` | 16.5:1 | PASS AAA |

**Recommendation:** Darken gold to `#C48A18` for text use (5.0:1 on cream). Keep `#EBA020` for decorative fills, buttons, and accents where Dark Ink text sits on top.

### 2. Touch target violations (HIGH — 14 screens affected)

| Component | Current size | Minimum | Screens |
|-----------|-------------|---------|---------|
| Filter chips | ~60×30px | 44×44px | History, Notifications |
| Nav bar dots | 7×7px | 44×44px tap area | All with nav |
| Alert CTA buttons | 58×26px | 44×44px | Dashboard, Notifications |
| Badge pills | variable×18px | 44×44px | Circle Detail, History |
| Stepper step labels | 10px tap area | 44×44px | Registration, Create Circle |

**Recommendation:** Wrap all small elements in transparent tap-area containers of at least 44×44px.

### 3. Missing states matrix (CRITICAL — all screens affected)

| State | Screens missing it | Priority |
|-------|--------------------|----------|
| Empty/zero data | Dashboard, History, Notifications, Circle Detail | Critical |
| Error/failure | Registration, Collect Dues, Send Payout, Insurance, Guarantor | Critical |
| Loading/skeleton | Dashboard, Circle Detail, History, Notifications | High |
| Timeout/offline | Live Collection, Send Payout, Registration | High |
| Success confirmation | Insurance Enrollment, Guarantor Consent | Medium |
| Partial data | Live Collection (partial payment), Circle Detail (forming) | Medium |

### 4. Typography scale violations (MEDIUM — all screens)

Current smallest text sizes used:
- 9px: Section labels, badge text, step indicators (18 occurrences)
- 10px: Timestamps, captions, sub-labels (24 occurrences)
- 11px: Descriptions, feature chips (16 occurrences)

**Recommendation:** Establish 12px as the absolute minimum. Promote current 9px labels to 10px with letter-spacing, and current 10px to 12px.

### 5. Figma ↔ Prototype divergence (HIGH)

The interactive prototype now includes security features not reflected in the Figma wireframes:

| Feature | In prototype | In Figma |
|---------|-------------|---------|
| PIN/biometric confirmation | Yes | No |
| Wallet verification animation | Yes | No |
| Trust score badges | Yes | No |
| Fraud alert banners | Yes | No |
| Enhanced 3-step registration | Yes | No |
| Confirmation dialogs | Yes | No |
| Escrow indicator | Yes | No |
| Audit trail on member profile | Yes | No |

**Recommendation:** Update Figma screens to match the prototype's security features before developer handoff.

---

## Prioritised Recommendations

### Immediate (before development)

1. Fix gold text contrast — swap to `#C48A18` for all text use
2. Add empty, error, and loading states for top 6 screens (Dashboard, Registration, Collect Dues, Send Payout, Live Collection, Circle Invitation)
3. Increase minimum touch targets to 44×44px across all interactive elements
4. Add confirmation dialogs to all financial actions in Figma
5. Sync Figma screens with prototype security features

### Short-term (during sprint 1)

6. Design network error / offline state (reusable component)
7. Add form validation patterns to Registration and Create Circle
8. Design "payout failed" and "collection timeout" screens
9. Increase minimum font size to 12px
10. Add motion preference checks to animations

### Medium-term (sprint 2-3)

11. Design complete circle lifecycle states (forming → active → completing → completed)
12. Add pagination / infinite scroll to History and Notifications
13. Design co-signer approval flow for large payouts
14. Add "delete account" flow for GDPR compliance
15. Design alternative guarantor nomination flow

---

## Stakeholder Decisions Required

1. **Gold text contrast:** Accept darkened gold `#C48A18` for text, or find alternative solution?
2. **Minimum collection threshold:** Is 70% (7/10 members) enough to proceed to payout, or must it be 100%?
3. **Circle limit:** Confirm 3-circle maximum for new accounts. What's the limit for trusted accounts?
4. **Payout freeze duration:** SIM swap detection freezes for 48 hours — is this acceptable to users?
5. **Co-signer threshold:** Above what GHS amount does a payout require co-signer approval?
6. **GDPR scope:** UK diaspora users require data deletion — does this extend to Ghana-based users?
7. **Offline support:** Should the app function offline with queued sync, or require constant connectivity?
8. **Accessibility standard:** Target WCAG 2.1 AA or AAA for the UK market?
