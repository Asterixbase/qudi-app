/**
 * Qudi Design System — Token Exports
 * React Native / Expo TypeScript
 * Version: 2.1 | April 2026
 *
 * Usage:
 *   import { colors, typography, spacing, radii } from '@qudi/tokens';
 *   import { useTheme } from '@qudi/tokens';
 *
 * Three color variations supported:
 *   - 'darkInk'   (default) — Dark Ink #1A1208 on Cream
 *   - 'mahogany'  — True Mahogany #633433 on Cream
 *   - 'charcoal'  — Light Charcoal #4A4A48 on Cream
 *
 * Each variation has light + dark mode.
 */

// ─────────────────────────────────────────────
// 1. COLOR TOKENS
// ─────────────────────────────────────────────

export type ColorVariation = 'darkInk' | 'mahogany' | 'charcoal';
export type ColorMode = 'light' | 'dark';

interface BrandColors {
  /** Primary brand accent — Gold kente stripe */
  gold: string;
  /** Accessible gold for text use (5.2:1 on cream) */
  goldText: string;
  /** Primary dark tone — replaces text, headers, hero cards */
  primary: string;
  /** Mid-tone of primary — muted text, subtitles */
  primaryMid: string;
  /** Light tone of primary — hints, placeholders */
  primaryLight: string;
  /** Tint of primary — subtle backgrounds */
  primaryTint: string;
  /** Kente Forest green */
  forest: string;
  /** Kente Crimson red */
  crimson: string;
}

interface SurfaceColors {
  /** Page background */
  base: string;
  /** Card / elevated surface */
  card: string;
  /** Surface border */
  border: string;
  /** Pure white surface */
  white: string;
  /** Overlay background (rgba) */
  overlay: string;
}

interface TextColors {
  /** Primary text */
  primary: string;
  /** Secondary / muted text (4.8:1 on cream) */
  muted: string;
  /** Hint / placeholder (decorative only) */
  hint: string;
  /** Text on dark backgrounds */
  onDark: string;
  /** Text hint on dark backgrounds (4.5:1) */
  hintOnDark: string;
  /** Inverse text (on gold buttons) */
  onGold: string;
}

interface SemanticColors {
  success: string;
  successBg: string;
  successText: string;
  danger: string;
  dangerBg: string;
  dangerText: string;
  warning: string;
  warningBg: string;
  warningText: string;
  info: string;
  infoBg: string;
  infoText: string;
}

interface KenteStripeColors {
  k1: string; // Gold
  k2: string; // Primary (varies by variation)
  k3: string; // Forest
  k4: string; // Crimson
}

export interface ThemeColors {
  brand: BrandColors;
  surface: SurfaceColors;
  text: TextColors;
  semantic: SemanticColors;
  kente: KenteStripeColors;
}

// ── Dark Ink Variation ──

const darkInkLight: ThemeColors = {
  brand: {
    gold: '#EBA020',
    goldText: '#B8860B',
    primary: '#1A1208',
    primaryMid: '#6B5A3A',
    primaryLight: '#8A7A50',
    primaryTint: '#F0E8D8',
    forest: '#2D6A2D',
    crimson: '#8B1A1A',
  },
  surface: {
    base: '#F7F2E8',
    card: '#EDE6D6',
    border: '#E0DBC4',
    white: '#FFFFFF',
    overlay: 'rgba(26, 18, 8, 0.6)',
  },
  text: {
    primary: '#1A1208',
    muted: '#6B5A3A',
    hint: '#8A7A50',
    onDark: '#F7F2E8',
    hintOnDark: '#C4B080',
    onGold: '#1A1208',
  },
  semantic: {
    success: '#1B7A3A', successBg: '#D4EDDA', successText: '#155724',
    danger: '#C0392B', dangerBg: '#FCE4E4', dangerText: '#721C24',
    warning: '#EBA020', warningBg: '#FFF8E1', warningText: '#856404',
    info: '#008B94', infoBg: '#D1ECF1', infoText: '#0C5460',
  },
  kente: { k1: '#EBA020', k2: '#1A1208', k3: '#2D6A2D', k4: '#8B1A1A' },
};

const darkInkDark: ThemeColors = {
  brand: {
    gold: '#EBA020',
    goldText: '#EBA020',
    primary: '#F7F2E8',
    primaryMid: '#C4B89A',
    primaryLight: '#8A7A50',
    primaryTint: '#2A2418',
    forest: '#4CAF50',
    crimson: '#E57373',
  },
  surface: {
    base: '#121008',
    card: '#1E1A10',
    border: '#3A3428',
    white: '#252014',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
  text: {
    primary: '#F7F2E8',
    muted: '#C4B89A',
    hint: '#8A7A50',
    onDark: '#F7F2E8',
    hintOnDark: '#C4B080',
    onGold: '#1A1208',
  },
  semantic: {
    success: '#4CAF50', successBg: '#1B3A1B', successText: '#81C784',
    danger: '#E57373', dangerBg: '#3A1B1B', dangerText: '#EF9A9A',
    warning: '#EBA020', warningBg: '#3A2E10', warningText: '#FFD54F',
    info: '#4DD0E1', infoBg: '#1B3A3A', infoText: '#80DEEA',
  },
  kente: { k1: '#EBA020', k2: '#F7F2E8', k3: '#4CAF50', k4: '#E57373' },
};

// ── Mahogany Variation ──

const mahoganyLight: ThemeColors = {
  ...darkInkLight,
  brand: {
    ...darkInkLight.brand,
    primary: '#633433',
    primaryMid: '#8B6065',
    primaryLight: '#C09898',
    primaryTint: '#F0E0E0',
  },
  text: {
    ...darkInkLight.text,
    primary: '#633433',
    muted: '#8B6065',
    hint: '#C09898',
    onGold: '#633433',
  },
  kente: { k1: '#EBA020', k2: '#633433', k3: '#2D6A2D', k4: '#8B1A1A' },
};

const mahoganyDark: ThemeColors = {
  ...darkInkDark,
  brand: {
    ...darkInkDark.brand,
    primary: '#F0E0E0',
    primaryMid: '#C09898',
    primaryLight: '#8B6065',
    primaryTint: '#2E1A1A',
  },
  text: {
    ...darkInkDark.text,
    primary: '#F0E0E0',
    muted: '#C09898',
    hint: '#8B6065',
  },
  surface: {
    base: '#1A0E0E',
    card: '#2E1A1A',
    border: '#4A3030',
    white: '#321E1E',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
  kente: { k1: '#EBA020', k2: '#F0E0E0', k3: '#4CAF50', k4: '#E57373' },
};

// ── Charcoal Variation ──

const charcoalLight: ThemeColors = {
  ...darkInkLight,
  brand: {
    ...darkInkLight.brand,
    primary: '#4A4A48',
    primaryMid: '#7A7A76',
    primaryLight: '#9A9A96',
    primaryTint: '#E8E8E4',
  },
  text: {
    ...darkInkLight.text,
    primary: '#4A4A48',
    muted: '#7A7A76',
    hint: '#9A9A96',
    onGold: '#4A4A48',
  },
  kente: { k1: '#EBA020', k2: '#4A4A48', k3: '#2D6A2D', k4: '#8B1A1A' },
};

const charcoalDark: ThemeColors = {
  ...darkInkDark,
  brand: {
    ...darkInkDark.brand,
    primary: '#E8E8E4',
    primaryMid: '#9A9A96',
    primaryLight: '#7A7A76',
    primaryTint: '#2A2A28',
  },
  text: {
    ...darkInkDark.text,
    primary: '#E8E8E4',
    muted: '#9A9A96',
    hint: '#7A7A76',
  },
  surface: {
    base: '#141414',
    card: '#1E1E1C',
    border: '#3A3A38',
    white: '#262624',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
  kente: { k1: '#EBA020', k2: '#E8E8E4', k3: '#4CAF50', k4: '#E57373' },
};

/** All theme variations mapped */
export const themes: Record<ColorVariation, Record<ColorMode, ThemeColors>> = {
  darkInk: { light: darkInkLight, dark: darkInkDark },
  mahogany: { light: mahoganyLight, dark: mahoganyDark },
  charcoal: { light: charcoalLight, dark: charcoalDark },
};

// ─────────────────────────────────────────────
// 2. TYPOGRAPHY
// ─────────────────────────────────────────────

export interface TypeStyle {
  fontSize: number;
  lineHeight: number;
  fontWeight: '400' | '500' | '600' | '700';
  letterSpacing?: number;
  textTransform?: 'uppercase' | 'none';
}

/**
 * 9-level typography scale
 * Base: 14px, ratio: ~1.25 (major third)
 * All sizes tested for sunlight readability at arm's length
 */
export const typography = {
  /** 28px — Splash title, hero amounts */
  display: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700' as const,
  },

  /** 22px — Page titles, payout amounts */
  title1: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700' as const,
  },

  /** 18px — Section headers, member names in detail */
  title2: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600' as const,
  },

  /** 15px — Section labels ("Your circles", "Alerts") */
  headline: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600' as const,
  },

  /** 14px — Body text, card content, descriptions */
  body: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
  },

  /** 14px bold — Card titles, member names in lists */
  bodyBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600' as const,
  },

  /** 13px — Secondary body, button text, sub-descriptions */
  callout: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500' as const,
  },

  /** 12px — Timestamps, metadata, form helper text */
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as const,
  },

  /** 11px — Labels, badge text, section dividers (MINIMUM for production) */
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '500' as const,
    letterSpacing: 0.3,
    textTransform: 'uppercase' as const,
  },

  /** Mono 12px — Transaction refs, audit hashes */
  mono: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as const,
    // fontFamily: 'SpaceMono' or 'JetBrainsMono'
  },
} as const satisfies Record<string, TypeStyle>;

export type TypographyKey = keyof typeof typography;

/** Font family configuration for Expo */
export const fontFamilies = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  mono: 'SpaceMono_400Regular',
} as const;

// ─────────────────────────────────────────────
// 3. SPACING (4px base grid)
// ─────────────────────────────────────────────

export const spacing = {
  /** 2px — Tight internal spacing */
  '0.5': 2,
  /** 4px — Icon-to-text gap, badge padding-y */
  '1': 4,
  /** 8px — Element internal gap, chip padding-x */
  '2': 8,
  /** 12px — Card internal padding, list item gap */
  '3': 12,
  /** 16px — Screen horizontal padding, section gap */
  '4': 16,
  /** 20px — Section vertical spacing */
  '5': 20,
  /** 24px — Card padding, major section gap */
  '6': 24,
  /** 32px — Screen section breaks */
  '8': 32,
  /** 40px — Hero card padding */
  '10': 40,
  /** 48px — Bottom sheet top padding */
  '12': 48,
  /** 64px — Large vertical breaks (splash logo margin) */
  '16': 64,
} as const;

export type SpacingKey = keyof typeof spacing;

// ─────────────────────────────────────────────
// 4. BORDER RADII
// ─────────────────────────────────────────────

export const radii = {
  /** 0px — No radius */
  none: 0,
  /** 4px — Badge pills, small chips */
  sm: 4,
  /** 8px — Buttons, input fields, small cards */
  md: 8,
  /** 10px — Notification rows, member cards */
  base: 10,
  /** 12px — Cards, modals, action sheets */
  lg: 12,
  /** 14px — Hero card, primary cards */
  xl: 14,
  /** 16px — Bottom sheet top corners */
  '2xl': 16,
  /** 20px — Phone frame corners */
  '3xl': 20,
  /** 9999px — Full round (avatar, dots) */
  full: 9999,
} as const;

// ─────────────────────────────────────────────
// 5. SHADOWS (minimal — flat design)
// ─────────────────────────────────────────────

export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  /** Subtle lift for cards on scroll */
  sm: {
    shadowColor: '#1A1208',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  /** Modal / bottom sheet shadow */
  lg: {
    shadowColor: '#1A1208',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// ─────────────────────────────────────────────
// 6. ANIMATION DURATIONS
// ─────────────────────────────────────────────

export const durations = {
  /** 150ms — Micro interactions (toggle, checkbox) */
  fast: 150,
  /** 250ms — Standard transitions (screen push) */
  normal: 250,
  /** 400ms — Emphasis animations (confetti, check bounce) */
  slow: 400,
  /** 600ms — Complex entrance animations */
  slower: 600,
} as const;

export const easings = {
  /** Standard ease-out for entrances */
  out: [0.0, 0.0, 0.2, 1.0] as const,
  /** Bounce-back for success animations */
  bounce: [0.175, 0.885, 0.32, 1.275] as const,
  /** Linear for progress bars */
  linear: [0, 0, 1, 1] as const,
} as const;

// ─────────────────────────────────────────────
// 7. COMPONENT SPECIFICATIONS
// ─────────────────────────────────────────────

export const components = {
  /** Kente stripe — top of every screen */
  kenteStripe: {
    header: { height: 4 },
    card: { height: 3 },
    separator: { height: 2 },
    nav: { height: 3 },
  },

  /** Touch targets — WCAG/Apple/Google minimums */
  touchTarget: {
    minimum: 44,
    comfortable: 48,
    large: 56,
  },

  /** Buttons */
  button: {
    primary: {
      height: 52,
      borderRadius: radii.lg,
      paddingHorizontal: spacing['6'],
      // bg: theme.brand.gold, text: theme.text.onGold
    },
    secondary: {
      height: 52,
      borderRadius: radii.lg,
      paddingHorizontal: spacing['6'],
      // bg: theme.brand.primary, text: theme.text.onDark
    },
    outline: {
      height: 52,
      borderRadius: radii.lg,
      paddingHorizontal: spacing['6'],
      borderWidth: 0.5,
      // bg: theme.surface.white, border: theme.surface.border
    },
    small: {
      height: 36,
      borderRadius: radii.md,
      paddingHorizontal: spacing['3'],
    },
    quickAction: {
      height: 44,
      borderRadius: radii.base,
      paddingHorizontal: spacing['2'],
      minWidth: 80,
    },
    danger: {
      height: 52,
      borderRadius: radii.lg,
      paddingHorizontal: spacing['6'],
      borderWidth: 0.5,
      // bg: transparent, border: theme.semantic.danger
    },
  },

  /** Cards */
  card: {
    standard: {
      borderRadius: radii.lg,
      borderWidth: 0.5,
      padding: spacing['3'],
      // bg: theme.surface.white, border: theme.surface.border
    },
    hero: {
      borderRadius: radii.xl,
      padding: { top: spacing['4'], bottom: spacing['4'], horizontal: spacing['5'] },
      // bg: theme.brand.primary
    },
    alert: {
      borderRadius: radii.base,
      borderLeftWidth: 3,
      padding: { vertical: spacing['2'], horizontal: spacing['3'] },
    },
    dashed: {
      borderRadius: radii.lg,
      borderWidth: 1,
      borderStyle: 'dashed' as const,
      padding: spacing['3'],
      // border: theme.brand.gold
    },
  },

  /** Badges */
  badge: {
    standard: {
      height: 20,
      borderRadius: radii.sm,
      paddingHorizontal: spacing['2'],
      // fontSize: typography.label.fontSize
    },
    trustScore: {
      height: 18,
      borderRadius: radii.sm,
      paddingHorizontal: 6,
      // fontSize: 9
    },
  },

  /** Avatar */
  avatar: {
    xs: { size: 24, fontSize: 9 },
    sm: { size: 28, fontSize: 10 },
    md: { size: 32, fontSize: 11 },
    lg: { size: 44, fontSize: 15 },
    xl: { size: 56, fontSize: 20 },
    xxl: { size: 64, fontSize: 22 },
  },

  /** Input fields */
  input: {
    height: 56,
    borderRadius: radii.base,
    borderWidth: 0.5,
    paddingHorizontal: spacing['3'],
    paddingTop: spacing['2'],
    labelFontSize: typography.label.fontSize,
    valueFontSize: typography.body.fontSize,
    // Active border: theme.brand.gold
    // Inactive border: theme.surface.border
    // Error border: theme.semantic.danger
  },

  /** Nav bar */
  navBar: {
    height: 70,
    dotSize: 7,
    labelFontSize: 10,
    kenteStripeHeight: 3,
    itemMinHeight: 44, // Touch target compliance
    items: ['Home', 'Circles', 'Insurance', 'Guarantors', 'More'],
  },

  /** Step indicator */
  stepper: {
    dotSize: 24,
    labelFontSize: 11,
    connectorHeight: 2,
    connectorGap: 4,
  },

  /** Bottom sheet (PIN confirm, modals) */
  bottomSheet: {
    borderTopRadius: radii['2xl'],
    handleWidth: 40,
    handleHeight: 4,
    handleRadius: 2,
    paddingHorizontal: spacing['6'],
    paddingTop: spacing['5'],
    paddingBottom: spacing['8'],
  },

  /** Progress bar */
  progressBar: {
    height: 4,
    borderRadius: 2,
    // Track: theme.surface.border
    // Fill: theme.brand.gold (or semantic colour)
  },

  /** Notification row */
  notificationRow: {
    borderRadius: radii.base,
    borderWidth: 0.5,
    iconSize: 30,
    iconRadius: radii.md,
    unreadIndicatorWidth: 3,
    ctaHeight: 24,
    ctaRadius: 6,
    minHeight: 68,
  },

  /** Transaction row */
  transactionRow: {
    borderRadius: radii.base,
    borderLeftWidth: 3,
    avatarSize: 34,
    minHeight: 64,
  },

  /** Member row */
  memberRow: {
    borderRadius: radii.md,
    borderWidth: 0.5,
    avatarSize: 32,
    minHeight: 52,
    verifiedBadgeSize: 14,
  },

  /** Fraud alert banner */
  fraudAlert: {
    borderRadius: radii.lg,
    iconSize: 28,
    padding: spacing['3'],
    borderWidth: 0.5,
  },

  /** Trust score badge */
  trustBadge: {
    small: { height: 18, fontSize: 9, borderRadius: radii.sm },
    large: {
      borderRadius: radii.base,
      padding: { vertical: spacing['2'], horizontal: spacing['3'] },
      barHeight: 4,
      barRadius: 2,
    },
    thresholds: {
      trusted: { min: 90, label: 'Trusted' },
      verified: { min: 70, label: 'Verified' },
      building: { min: 40, label: 'Building trust' },
      new: { min: 0, label: 'New member' },
    },
  },

  /** PIN confirmation overlay */
  pinConfirm: {
    dotSize: 14,
    dotGap: 12,
    keySize: 48,
    keyGap: 8,
    keyRadius: radii.lg,
    gridMaxWidth: 240,
  },

  /** Confetti animation */
  confetti: {
    particleCount: 40,
    colors: ['#EBA020', '#2D6A2D', '#8B1A1A', '#1A1208'],
    minSize: 6,
    maxSize: 14,
    fallDuration: { min: 1800, max: 3300 },
    spawnDuration: 800,
    totalDuration: 4000,
  },
} as const;

// ─────────────────────────────────────────────
// 8. NAVIGATION STRUCTURE
// ─────────────────────────────────────────────

export type RootStackParamList = {
  // Onboarding (no nav bar)
  Splash: undefined;
  Register: { step?: number; country?: MemberRegion };

  // Main tabs (with nav bar)
  MainTabs: undefined;

  // Modal stack (presented over tabs)
  PinConfirm: {
    title: string;
    amount?: string;
    recipient?: string;
    onConfirm: () => void;
  };
  FraudTerms: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  CirclesTab: undefined;
  InsuranceTab: undefined;
  GuarantorsTab: undefined;
  MoreTab: undefined;
};

export type HomeStackParamList = {
  Dashboard: undefined;
  Notifications: undefined;
  History: { filter?: 'all' | 'collections' | 'payouts' | 'insurance' | 'guarantors' };
};

export type CirclesStackParamList = {
  CirclesList: undefined;
  CircleDetail: { circleId: string };
  CreateCircle: { step?: number; circleType?: CircleType };
  MemberProfile: { memberId: string; circleId: string };
  CircleInvitation: { inviteCode: string };
  CollectDues: { circleId: string; cycleNumber: number };
  LiveCollection: { circleId: string; cycleNumber: number };
  SendPayout: { circleId: string; cycleNumber: number; recipientId: string };
  PayoutSuccess: { circleId: string; amount: number; recipientName: string; reference: string };

  // ── PROVISIONED: Mixed Circles (future upgrade) ──
  // These screens exist in the type system but are not routed yet.
  // Enable by adding to navigationConfig.tabs when cross-border is ready.
  // MixedCircleDetail: { circleId: string; baseCurrency: Currency; memberCurrencies: Currency[] };
  // CurrencyConversion: { circleId: string; fromCurrency: Currency; toCurrency: Currency; amount: number };
  // CrossBorderPayout: { circleId: string; recipientId: string; recipientRegion: MemberRegion };
};

/** Circle type — single-market or mixed (future) */
export type CircleType = 'local' | 'mixed';

/** Supported user regions */
export type MemberRegion = 'GH' | 'UK' | 'NG' | 'SN' | 'CI';

/** Supported currencies */
export type Currency = 'GHS' | 'GBP' | 'NGN' | 'XOF' | 'USD';

/** ID document types by region */
export type IDDocumentType =
  | { region: 'GH'; type: 'ghanaCard' | 'votersId' | 'nhisCard' }
  | { region: 'UK'; type: 'passport' | 'drivingLicence' | 'brp' | 'ghanaCard' }
  | { region: 'NG'; type: 'nin' | 'bvn' };

/** Payment rail by region */
export type PaymentRail =
  | { region: 'GH'; method: 'mtnMoMo' | 'vodafoneCash' | 'airtelTigoMoney' }
  | { region: 'UK'; method: 'openBanking' | 'card' | 'bankTransfer' }
  | { region: 'NG'; method: 'mtnMoMo' | 'opay' | 'bankTransfer' };

/** KYC verification provider by region */
export const kycProviders: Record<MemberRegion, { primary: string; api: string }> = {
  GH: { primary: 'NIA (National Identification Authority)', api: 'nia.gov.gh' },
  UK: { primary: 'Onfido / Jumio', api: 'onfido.com' },
  NG: { primary: 'NIMC (National Identity Management)', api: 'nimc.gov.ng' },
  SN: { primary: 'CEDEAO biometric ID', api: 'manual' },
  CI: { primary: 'CNI (Carte Nationale)', api: 'manual' },
};

export type InsuranceStackParamList = {
  InsuranceOverview: undefined;
  InsuranceEnroll: { circleId: string; memberId: string };
  InsuranceClaim: { policyId: string };
};

export type GuarantorsStackParamList = {
  GuarantorOverview: undefined;
  GuarantorConsent: { guaranteeId: string };
};

export type MoreStackParamList = {
  Settings: undefined;
  EditProfile: undefined;
  ChangePin: undefined;
  DeviceManagement: undefined;
  HelpSupport: undefined;
  TermsOfService: undefined;
};

/**
 * Unified navigation config
 * Replaces the inconsistent screen-name-based routing in the prototype
 */
export const navigationConfig = {
  initialRouteName: 'Splash' as const,

  tabs: [
    { name: 'HomeTab', label: 'Home', initialScreen: 'Dashboard' },
    { name: 'CirclesTab', label: 'Circles', initialScreen: 'CirclesList' },
    { name: 'InsuranceTab', label: 'Insurance', initialScreen: 'InsuranceOverview' },
    { name: 'GuarantorsTab', label: 'Guarantors', initialScreen: 'GuarantorOverview' },
    { name: 'MoreTab', label: 'More', initialScreen: 'Settings' },
  ] as const,

  /** Screens that should NOT show the tab bar */
  hideTabBarScreens: [
    'CollectDues', 'LiveCollection', 'SendPayout', 'PayoutSuccess',
    'CreateCircle', 'CircleInvitation', 'MemberProfile',
    'InsuranceEnroll', 'InsuranceClaim',
    'GuarantorConsent',
    'EditProfile', 'ChangePin', 'DeviceManagement',
  ] as const,

  /** Screens requiring PIN/biometric before navigation */
  securedScreens: [
    'CollectDues',  // Before sending USSD collection prompts
    'SendPayout',   // Before disbursing funds
    'ChangePin',    // Before changing security settings
  ] as const,

  /** Deep link mapping (for WhatsApp invitation URLs) */
  deepLinks: {
    'invite/:inviteCode': 'CircleInvitation',
    'circle/:circleId': 'CircleDetail',
    'payout/:circleId/:reference': 'PayoutSuccess',
  } as const,
} as const;

// ─────────────────────────────────────────────
// 9. THEME HOOK (React Native)
// ─────────────────────────────────────────────

/**
 * Usage:
 *
 * import { ThemeProvider, useTheme } from '@qudi/tokens';
 *
 * // In App.tsx:
 * <ThemeProvider variation="darkInk" mode="light">
 *   <App />
 * </ThemeProvider>
 *
 * // In any component:
 * const { colors, t, s, r } = useTheme();
 * <Text style={[t.body, { color: colors.text.primary }]}>Hello</Text>
 * <View style={{ padding: s[4], borderRadius: r.lg }} />
 */

import React, { createContext, useContext, useMemo } from 'react';
import { TextStyle, useColorScheme } from 'react-native';

interface ThemeContextValue {
  colors: ThemeColors;
  variation: ColorVariation;
  mode: ColorMode;
  /** Typography presets as React Native TextStyle objects */
  t: Record<TypographyKey, TextStyle>;
  /** Spacing shortcuts */
  s: typeof spacing;
  /** Radii shortcuts */
  r: typeof radii;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  variation?: ColorVariation;
  mode?: ColorMode;
  children: React.ReactNode;
}

export function ThemeProvider({
  variation = 'darkInk',
  mode: modeProp,
  children,
}: ThemeProviderProps) {
  const systemMode = useColorScheme() ?? 'light';
  const mode = modeProp ?? systemMode;

  const value = useMemo<ThemeContextValue>(() => {
    const colors = themes[variation][mode as ColorMode];

    const t = Object.fromEntries(
      Object.entries(typography).map(([key, style]) => [
        key,
        {
          fontSize: style.fontSize,
          lineHeight: style.lineHeight,
          fontWeight: style.fontWeight,
          ...(style.letterSpacing ? { letterSpacing: style.letterSpacing } : {}),
          ...(style.textTransform ? { textTransform: style.textTransform } : {}),
        } as TextStyle,
      ])
    ) as Record<TypographyKey, TextStyle>;

    return { colors, variation, mode: mode as ColorMode, t, s: spacing, r: radii };
  }, [variation, mode]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
