# Qudi v2.0 — UX Audit & Design Variation Report

**Date:** April 2026  
**Prepared for:** Qudi Stakeholders  
**Scope:** 14 wireframe screens, 5 framework documents, 8 workflow diagrams  
**Target markets:** Ghana, West Africa (sub-regional expansion), UK African diaspora

---

## Executive summary

Qudi v2.0 is a digital susu circle platform integrating MoMo collections, GLICO/Enterprise Life insurance, and a USSD-based guarantor system. The wireframe kit demonstrates strong domain understanding — the core flows (create → collect → payout) are well-sequenced, and the integration of insurance, guarantor, and MoMo payment systems is thoughtfully structured.

However, the audit identified **72 issues** across 14 screens: **23 critical**, **31 medium**, and **18 minor**. The most impactful gaps are in accessibility (contrast failures, undersized touch targets), error handling (no validation states, no network failure recovery), and confirmation patterns (irreversible financial actions lack confirmation dialogs).

Three design variations were produced. **Variation A (Refined/Familiar) is recommended** for its balance of cultural identity, trust-building aesthetics, and practical usability improvements — with a dark-mode option derived from Variation C available post-launch.

---

## 1. Audit findings

### 1.1 Critical issues (must fix before development)

**Accessibility — colour contrast**  
Gold text (#EBA020) on cream surfaces (#F7F2E8) fails WCAG AA across S02 (dashboard hero), S06 (payout amount), and S14 (pot balance). The contrast ratio is approximately 3.2–3.8:1 against the required 4.5:1. This is especially critical for outdoor use in bright West African sunlight and for the older demographic common in susu circles. Fix: place gold text exclusively on dark ink (#1A1208) backgrounds, achieving a 7.2:1 ratio.

**Accessibility — touch targets**  
Bottom navigation icons (S02, S09, S10, S12, S14) appear to be 24–30px circles, well below the 44×44px minimum for reliable touch interaction. Status badges (PAID, FAILED, PENDING) across member list screens are similarly undersized. This creates mis-tap issues, particularly on older Android devices with lower touch accuracy common in the Ghanaian market.

**Usability — missing confirmation dialogs**  
S04 "Send collection requests" triggers 10 MoMo USSD prompts with a single tap. S06 "Send GHS 1,960 to Yaw Darko" initiates an irreversible MoMo disbursement. Both actions have significant financial consequences and zero confirmation steps. Industry standard for financial apps requires at minimum a confirmation bottom sheet with amount summary, and ideally PIN or biometric verification.

**Usability — no error states**  
S08 (Create Circle) shows no form validation — empty fields, zero-value contributions, and invalid phone numbers are unhandled. S05 (Live Collection) shows no recovery path for failed payments. S12 (Guarantor USSD) doesn't explain what happens if the timer expires.

**Usability — no empty/first-run states**  
No screens address what new users see when they have zero circles, zero history, or when a circle has no members yet. The splash screen (S01) jumps directly to dashboard with no registration or onboarding flow defined.

### 1.2 Medium issues

**Visual inconsistencies**: Quick action buttons on S02 use mixed filled/outline styles. Alert cards lack CTAs. The roadmap screen (S13) uses a dark theme inconsistent with the rest of the app. Circle detail (S03) and Complete circle view (S14) are near-duplicates that should be consolidated.

**Information hierarchy**: Transaction history (S09) uses oversized display typography for amounts, creating visual dominance over transaction type which is more important for scanning. Member phone numbers are truncated, hiding the network prefix that Ghanaian users rely on.

**Component gaps**: No loading/skeleton states. No toast/snackbar for transient feedback. No modal/bottom sheet component. No offline connectivity indicator despite the architecture supporting offline-first sync. Icon set uses placeholder circles.

### 1.3 Missing screens (recommended additions)

| Screen | Rationale | Priority |
|--------|-----------|----------|
| Registration/onboarding (3 steps) | MoMo number verification, profile creation, first circle | Critical |
| Notifications | Payment reminders, guarantor alerts, claim updates | Critical |
| Settings/profile | MoMo number, language, currency (GHS/GBP), dark mode | High |
| Circle invitation (member view) | WhatsApp deep link landing, join confirmation | High |
| Offline sync indicator | Queue status, pending actions, last sync time | Medium |
| Multi-currency selector | GBP support for UK diaspora, conversion display | Medium |
| Circle completion/archive | Final report, restart option, member ratings | Low |
| Admin/organiser dashboard | Multi-circle management, aggregate reporting | Low |

---

## 2. Design system extraction

### 2.1 Colour tokens

**Brand (Kente-derived)**
- Gold k1: `#EBA020` — primary, wealth, royalty, sunlight (20px kente segment)
- Dark ink k2: `#1A1208` — separator, contrast, depth (6px kente segment)
- Forest k3: `#2D6A2D` — growth, prosperity, community (16px kente segment)
- Crimson k4: `#8B1A1A` — protection, blood, sacrifice, strength (20px kente segment)

**Surfaces**
- Cream base: `#F7F2E8` — page background
- Cream card: `#EDE6D6` — card backgrounds
- Cream border: `#E0DBC4` — borders, dividers
- White pure: `#FDFAF7` — elevated surfaces

**Semantic**
- Green success: `#1B7A3A` — paid, active, completed
- Red error: `#C0392B` — failed, overdue, destructive
- Amber warning: `#8A5C00` — pending, triggered, attention
- Teal info: `#008B94` — insured, guaranteed, informational

**Text**
- Ink primary: `#1A1208` — headings, body text
- Muted secondary: `#7A6A48` — captions, metadata
- Muted tertiary: `#A89060` — hints, placeholders

### 2.2 Typography scale

| Role | Size | Weight | Sample |
|------|------|--------|--------|
| Display / Hero | 28px | 700 | GHS 2,400.00 |
| Title / Screen | 20px | 600 | My Circles |
| Section header | 16px | 600 | Kantamanto Traders |
| Body / Primary | 14px | 400 | All 10 members have paid. |
| Caption / Sub | 12px | 400 | 0244567890 · MTN MoMo |
| Mono / Data | 12px mono | 400 | CLM-A3F8B2D1 · GLICO |
| Label / Tag | 10px | 500 | CONTRIBUTION PROTECTION |

### 2.3 Spacing scale

4px base grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64

### 2.4 Border radius

0 (sharp), 4 (xs), 8 (sm), 10 (md), 12 (lg), 16 (xl), 24 (2xl), full (pill)

### 2.5 Elevation / Shadow

- shadow-sm: blur 6px, offset 1px — cards, rows
- shadow: blur 16px, offset 3px — content cards, nav
- shadow-lg: blur 36px, offset 6px — modals, floating elements
- shadow-xl: blur 60px, offset 10px — phone frame, toasts

### 2.6 Component library

9 status badges, 4 button variants, 3 form input types, 4 member row variants, 2 circle card variants, 4 alert severity types, 5-item tab bar, 3 kente stripe variants, payout hero card, 4-step stepper wizard.

---

## 3. Three design variations

### Variation A — Refined / Familiar ⭐ Recommended

**Design rationale:** Preserves the warmth and cultural identity of the original wireframes while fixing critical accessibility and usability issues. The kente stripe motif is retained as a refined accent, serif typography (Georgia) reinforces trust and tradition, and the cream/gold palette honours the susu heritage. Alert cards now have actionable CTAs, status badges are properly spaced, and the hero card achieves AA contrast by placing gold text on dark ink backgrounds.

**Pros:**
- Culturally resonant — builds trust instantly with Ghanaian users
- Familiar banking app patterns reduce onboarding friction
- Kente identity is distinctive without being gimmicky
- AA-compliant contrast throughout
- Actionable alerts improve task completion rates

**Cons:**
- Serif typography may feel dated to younger diaspora users
- Dense layout may feel cluttered on smaller Android screens
- Traditional aesthetic limits premium/fintech positioning
- Less visual differentiation from existing Ghanaian banking apps

**Microinteraction descriptions:**
- Hero card: parallax scroll effect, stats counter animation on load
- Circle cards: tap to expand with spring animation revealing member preview
- Alert cards: swipe right to dismiss, swipe left for quick action
- Kente stripe: subtle shimmer animation on first load (CSS only)
- Collection progress: live counter increments with pulse animation

### Variation B — Modern / Efficient

**Design rationale:** Strips the interface to maximum efficiency. Sans-serif typography, minimal colour, and a condensed layout prioritise speed for power organisers managing multiple circles daily. Borrows from modern fintech apps (Chipper Cash, Paystack) familiar to the diaspora audience. The FAB button provides quick access to primary actions, and the 4-tab navigation consolidates Insurance and Guarantors into 'More'.

**Pros:**
- Fast to scan and act — optimised for power users
- Clean modern aesthetic appeals to diaspora and younger users
- Consolidated 4-tab navigation reduces cognitive load
- FAB creates clear primary action entry point
- High information density without clutter

**Cons:**
- Lacks cultural distinctiveness — generic fintech appearance
- Kente identity completely removed
- May feel cold/impersonal for community-driven product
- Hides Insurance and Guarantors behind 'More' tab
- Compact layout less accessible for older users

### Variation C — Bold / Reimagined

**Design rationale:** Dark-mode-first interface with a distinctive circular ring visualization replacing the standard hero card. The ring centres the total pot as focal point — a visual metaphor for the susu circle itself. Dark background with gold accents creates a premium feel while retaining the kente stripe as a subtle cultural anchor. Targets younger, tech-savvy users familiar with Monzo/Revolut.

**Pros:**
- Visually striking — instant brand recognition and differentiation
- Ring visualization is a unique product differentiator
- Dark mode reduces eye strain for evening/night use
- Premium feel elevates trust perception for financial product
- Kente + dark mode is fresh and original

**Cons:**
- Dark-first design is less readable in bright Ghanaian sunlight
- Ring visualisation less scannable than numeric cards for quick checks
- Higher design complexity increases development cost
- May feel intimidating for first-time susu users
- Monochromatic dark palette can feel monotonous

---

## 4. Recommendation

**Move forward with Variation A (Refined/Familiar)** as the primary design direction, with these specific incorporations from the other variations:

1. **From Variation B:** Adopt the compact circle card list format for the "all circles" screen (not the dashboard). Add the FAB button as an optional progressive enhancement.

2. **From Variation C:** Develop the dark-mode palette as an optional theme toggle in Settings. The ring visualization can be offered as an alternative dashboard widget for power users.

3. **For all variations:** Implement the missing screens (onboarding, notifications, settings), add confirmation dialogs to all financial actions, and build error/empty states for every screen.

**Why Variation A?**
The primary user persona — a Ghanaian market trader organising their community's susu — needs trust, clarity, and cultural familiarity above visual novelty. The kente motif, warm colour palette, and serif typography signal "this is ours" in a way that generic fintech aesthetics cannot. For the UK diaspora audience, the cultural specificity is actually a feature, not a limitation — it reinforces community connection.

---

## 5. Next steps

### Immediate (Week 1–2)
- [ ] Stakeholder review of three variations — select direction
- [ ] Finalise colour tokens with dark mode palette
- [ ] Design missing critical screens: onboarding, notifications, settings
- [ ] Build component library with all states (default, hover, active, disabled, error, loading)

### Short-term (Week 3–4)
- [ ] Design responsive layouts for tablet (iPad, Galaxy Tab)
- [ ] Create interactive Figma prototype for core flow: Create circle → Invite → Collect → Payout
- [ ] Accessibility audit with automated tools (axe, Lighthouse)
- [ ] Usability testing with 5 representative users (Ghana + UK)

### Medium-term (Week 5–8)
- [ ] Developer handoff with annotated specs and design tokens (JSON export)
- [ ] Dark mode variant design
- [ ] Animation/motion design specification
- [ ] Design QA during development sprints

---

## 6. Decisions requiring stakeholder input

| Decision | Options | Impact |
|----------|---------|--------|
| Primary design direction | A (recommended), B, or C | Sets entire visual identity |
| Navigation structure | 5 tabs (current) vs 4 tabs (B's approach) | Affects feature discoverability |
| Dark mode priority | Post-launch feature vs day-one support | Development scope, brand positioning |
| Multi-currency | GBP support at launch vs Phase 2 | Diaspora user acquisition |
| Roadmap screen (S13) | Keep in app vs move to admin panel | App scope, user expectations |
| Registration flow | MoMo-first vs email-first | Onboarding conversion, security model |
| Kente usage | Header + cards (A) vs header only vs none (B) | Brand identity strength |
| Confirmation method | Bottom sheet vs PIN entry vs biometric | Security vs friction balance |

---

*Report generated from analysis of Qudi Wireframe Kit v2.0 (14 screens, 390×844px logical, 1170×2532px @3x retina). All screen files organised per naming convention: `{number}_{section}_{screen-name}.png`.*
