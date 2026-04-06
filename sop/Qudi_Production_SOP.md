# Qudi UI/UX Production SOP
## Standard Operating Procedure for App Redesign with AI

**Version:** 1.0 | **Tested on:** Qudi (Susu Circle App, Ghana)
**Stack:** Figma + Claude AI + React Native/Expo
**Total production time:** ~8 hours across sessions

---

## Overview

This SOP documents the exact process used to take Qudi from 14 rough wireframes to a production-ready design system with 16 screens, interactive prototype, security features, UX audit, and developer handoff package. Follow these steps to replicate the process for any mobile fintech app.

---

## Phase 1: Intake & Audit (45 min)

### Step 1.1 — Upload everything

Upload all source files at once. Don't drip-feed. The AI needs full context to make informed decisions.

**Checklist:**
- [ ] All existing wireframes/screens (PNG/PDF)
- [ ] Brand guidelines or style notes (if any)
- [ ] Product requirements document
- [ ] User flow diagrams
- [ ] Technical architecture docs
- [ ] Competitor screenshots (if available)

**Prompt to use:**

> Here are [X] files for [App Name] — a [one-sentence description]. The files include [list types]. Please ingest all files, organize them by type, and give me a complete inventory of what you received. Don't start designing yet — just confirm what you have.

### Step 1.2 — Request the audit

Don't jump to design. Audit first. This prevents redesigning things that already work.

**Prompt to use:**

> Perform a comprehensive UX audit of all [X] screens. For each screen identify: usability issues, visual inconsistencies, accessibility failures (contrast, touch targets), unclear affordances, and missing states (empty, error, loading). Rate severity as Critical/High/Medium/Low. Output a structured report with issue counts.

### Step 1.3 — Extract the design system

Before designing new screens, extract what already exists. This ensures consistency.

**Prompt to use:**

> Extract the existing design system from these screens: colour palette with hex values, typography scale (font, sizes, weights), spacing patterns, component patterns (buttons, cards, badges, nav), and any inconsistencies between screens. Output as a structured token list.

---

## Phase 2: Design Direction (30 min)

### Step 2.1 — Generate variations

Always generate 2-3 variations. Never go with the first idea.

**Prompt to use:**

> Based on the audit, create 3 design variations for the app:
> - Variation A: Refined/familiar (evolve what exists)
> - Variation B: Modern/efficient (rethink layout)
> - Variation C: Bold/reimagined (challenge assumptions)
> For each, show a mini dashboard mockup and explain the rationale. Use the existing colour palette unless I say otherwise.

### Step 2.2 — Choose direction

Pick one or hybrid them. Be decisive.

**Prompt to use:**

> I like [A's cultural warmth] + [B's compact layout]. Create a Hybrid combining both. Show me the dashboard and one detail screen in this hybrid style.

### Step 2.3 — Colour exploration (if needed)

Only explore colours if the existing palette has issues. Don't colour-explore for fun.

**Prompt to use:**

> Show me 4 alternative colours for [specific element] that: pass WCAG AA contrast on [background colour], work for [target market], and feel [adjective]. Show each as a mini dashboard on the actual background colour. Include contrast ratios.

**Key learning from Qudi:** Colour exploration can consume hours. Set a hard limit: 2 rounds maximum. If you haven't decided after 2 rounds, stick with the original.

---

## Phase 3: Screen Production (2-3 hours)

### Step 3.1 — Define the screen map

Before building, agree on what screens exist.

**Prompt to use:**

> Based on the audit and user flows, define the complete screen map. List every screen needed, organized by section. Flag which are new (didn't exist before), which are merged, and which are removed. Use naming convention: {number}_{section}_{screen-name}.

### Step 3.2 — Build in Figma

Build screens in batches of 4-6. Don't try to build all at once — the API has execution limits.

**Prompt to use:**

> Build screens [01-06] in Figma on the Hybrid A+ page. Use the design system tokens. Each screen is 390×844px (iPhone 14). Include kente stripe, nav bar, and all content from the audit. Build them in user flow order.

**Repeat for remaining batches.**

### Step 3.3 — Build the interactive prototype

After Figma screens are done, build the React prototype for stakeholder demos.

**Prompt to use:**

> Create an interactive prototype as a React component with all [X] screens. Include: tappable navigation with history (back button works), animated transitions, live data simulation where appropriate (e.g., counters, progress), and celebration animations for success states. Make it feel like a real app.

---

## Phase 4: Security & Trust (1 hour)

### Step 4.1 — Threat modelling

For any fintech app, this is not optional.

**Prompt to use:**

> Identify every fraud vector specific to [app type] in [market]. For each: describe the attack, rate severity (Critical/High/Medium), and specify 3-4 security fixes. Then build these fixes into the prototype as interactive UI components.

### Step 4.2 — Build security UI

**Prompt to use:**

> Build the security features into the prototype: PIN/biometric confirmation gate on financial actions, trust score badges on member profiles, fraud alert banners, enhanced registration with identity verification, wallet verification before payouts, and audit trail on profiles.

### Step 4.3 — Fraud awareness T&C

**Prompt to use:**

> Write a plain-language Terms & Conditions section explaining all fraud protections to users. Write it for [target audience] literacy level. Include it as a mandatory step in the registration flow — users must read and agree before creating their account. Use concrete analogies, not legal jargon.

---

## Phase 5: Quality Assurance (45 min)

### Step 5.1 — Full UX audit (post-design)

Audit the work you just built. Fresh eyes catch what the builder missed.

**Prompt to use:**

> Perform a comprehensive UX audit of all [X] screens. Identify cross-cutting systemic issues and prioritize them as P0/P1/P2. Rate each screen for sunlight readability (0-100) considering contrast ratios, text weight, touch target size, and colour-only vs shape+colour indicators. Identify the 5 screens needing the most outdoor optimization.

### Step 5.2 — Fix critical issues

**Prompt to use:**

> Fix all P0 issues identified in the audit. Apply contrast fixes to the prototype colour tokens, add missing empty states, add confirmation dialogs to financial actions, and fix touch target violations. Show me what changed.

---

## Phase 6: Design System & Handoff (1 hour)

### Step 6.1 — Build the design system

**Prompt to use:**

> Create a complete design system with: colour tokens for all [X] variations (with light/dark modes), typography scale (9 levels minimum), spacing system (4px base grid), component specifications (buttons, cards, badges, nav), React Native / Expo TypeScript token exports, and unified navigation structure replacing the inconsistent configs.

### Step 6.2 — Build component library

**Prompt to use:**

> Build a reusable component library as React Native TypeScript components that consume the design tokens via useTheme(). Include: KenteStripe, Button (5 variants), Card (4 variants), Avatar (6 sizes), Badge, TrustBadge, FraudAlert, ProgressBar, InputField. Each component should accept theme-aware props with no hardcoded colours.

### Step 6.3 — Organize Figma for handoff

**Prompt to use:**

> Organize all screens in Figma in proper user flow order with section labels. Build the Design System page with colour swatches, typography samples, spacing grid, and component specs. Ensure the page structure is: 0-Originals, 1-Design System, 2-Screens, 3-Documentation.

---

## Phase 7: Export & Backup

### Step 7.1 — Create backup package

**Prompt to use:**

> Create a downloadable folder with: PNG exports of all screens, design system token files, component library, interactive prototype, UX audit report, SOP documentation, and all framework docs. Structure it for a GitHub repo.

### Step 7.2 — Export PNGs from Figma

Figma screens must be exported manually (Figma Plugin API can render but file download requires the desktop app):

1. Open Figma file → Hybrid A+ page
2. Select all 16 screen frames
3. Right panel → Export → 2x PNG
4. Download to `/screens-png/` folder

---

## Prompt Library — Expert UI/UX Prompts

### Discovery & Audit

**Screen inventory:**
> Ingest these [X] files. Categorize as: screens, workflows, frameworks, assets. List each with dimensions, content summary, and quality assessment.

**Accessibility audit:**
> Audit screen [X] for WCAG 2.1 AA compliance. Check: colour contrast (calculate ratios), touch targets (flag anything <44px), text sizes (flag <12px), colour-only indicators, and screen reader considerations.

**Competitor analysis:**
> Compare this app's UX patterns against [Competitor 1], [Competitor 2], [Competitor 3]. Show side-by-side where we're weaker and where we're stronger. Focus on [specific flow].

### Design Production

**Screen building (Figma):**
> Build [screen name] in Figma at 390×844px. Use design tokens from the system. Include: [list specific content]. Follow the Hybrid A+ style. Add kente stripe and nav bar.

**Flow connection:**
> Add [specific feature] to the [screen name] flow. It should include [specific requirements]. Connect it to [previous screen] and [next screen] in the navigation.

**Empty state design:**
> Design empty states for [screen list]. Each needs: an illustration concept, headline, body text, and CTA. Tone should be encouraging, not clinical. Write for [target audience].

**Error state design:**
> Design error states for [action list]. Each needs: icon, headline, explanation of what went wrong, recovery actions (retry, alternative, support). Include automatic notification logic.

### Security & Trust

**Fraud vector analysis:**
> For [app type] in [market], identify the top [X] fraud vectors. For each: describe the attack scenario, rate severity, list real-world examples from the market, and propose UI-level mitigations.

**Security UX review:**
> Review the security UX of [flow name]. Check: authentication gates, confirmation dialogs, irreversible action warnings, audit trail visibility, trust indicators, and fraud alert surfacing.

### Quality & Polish

**Sunlight readability:**
> Rate each screen 0-100 for outdoor use in bright sunlight. Consider: contrast ratios (40%), text weight/size (25%), touch target size (20%), shape vs colour indicators (15%). List the 5 worst screens with specific fixes.

**Cross-platform check:**
> Check these screens for issues on: iPhone SE (small screen), iPhone 15 Pro Max (large screen), Samsung Galaxy A14 (budget Android, common in Ghana), and older devices with lower DPI. Flag text truncation, layout breaks, and touch target issues.

**Figma cleanup:**
> Organize the Figma file: rename all layers semantically, group screens by section, add section labels, ensure consistent spacing between frames, remove unused elements, and verify the page structure.

### Handoff

**Token export:**
> Export the design system as [framework] TypeScript tokens. Include: colour themes (light/dark × [X] variations), typography presets, spacing scale, component specs, and a theme hook for runtime access.

**Developer spec:**
> For screen [X], generate a developer spec: component tree, props for each component, state management requirements, API calls needed, animation specs, and edge cases to handle.

---

## Anti-Patterns — What NOT to Do

1. **Don't colour-explore endlessly.** Set a 2-round limit. After that, commit.
2. **Don't build screens before auditing.** You'll redesign things that were fine.
3. **Don't skip security for fintech.** Fraud vectors are the #1 user complaint in African mobile money apps.
4. **Don't build all screens in one Figma API call.** Batch 4-6 at a time.
5. **Don't skip empty/error states.** They're the first thing real users see.
6. **Don't use gold text on cream.** It fails contrast. Always darken gold for text use.
7. **Don't trust the prototype as the source of truth.** Figma screens are the handoff. Keep them in sync.
8. **Don't skip the T&C.** For financial apps, fraud awareness is a legal requirement, not a nice-to-have.
9. **Don't design for perfect conditions.** Design for Kantamanto Market in bright sunlight on a cracked-screen Tecno phone.
10. **Don't skip the SOP.** Document as you go. Future-you will thank present-you.

---

## Checklist — Complete Project Delivery

### Files delivered:
- [ ] Figma file with organized screens (16 screens, 4 pages)
- [ ] Interactive React prototype (.jsx)
- [ ] Design system tokens (tokens.tsx)
- [ ] Component library (components.tsx)
- [ ] UX Audit Report v1 (pre-design)
- [ ] UX Audit Report v2 (post-design)
- [ ] Systemic Issues + Sunlight Scores
- [ ] Fraud T&C content
- [ ] SOP + Prompt Library (this document)
- [ ] PNG exports of all screens

### Quality gates passed:
- [ ] All text passes WCAG AA contrast (4.5:1 minimum)
- [ ] All touch targets ≥ 44×44px
- [ ] All financial actions have PIN/biometric confirmation
- [ ] All screens have empty, error, and loading states designed
- [ ] Figma screens match prototype features
- [ ] Design system tokens match Figma swatches
- [ ] Navigation structure is typed and consistent
- [ ] Fraud vectors documented with mitigations
- [ ] Sunlight readability scored for all screens
- [ ] SOP documented for replication

---

## Quick Reference — File Structure

```
qudi-redesign/
├── figma/
│   └── Qudi_v2.fig          (Figma source — export from Figma desktop)
├── screens-png/
│   ├── 01_onboard_splash.png
│   ├── 02_onboard_register.png
│   ├── ... (all 16 screens @2x)
│   └── 16_more_settings.png
├── design-system/
│   ├── tokens.tsx              (Colour, typography, spacing, components, nav)
│   └── components.tsx          (React Native component primitives)
├── prototype/
│   └── Qudi_Interactive_Prototype.jsx
├── docs/
│   ├── Qudi_UX_Audit_v2.md
│   ├── Qudi_Systemic_Issues_Sunlight_Fraud.md
│   └── Qudi_Fraud_TC.md
├── sop/
│   └── Qudi_Production_SOP.md (this document)
└── README.md
```
