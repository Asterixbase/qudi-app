/**
 * Qudi Design System — Component Primitives
 * React Native / Expo TypeScript
 *
 * These are the base building blocks. Every screen composes from these.
 * Import tokens via useTheme() — no hardcoded colours.
 */

import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ViewStyle, TextStyle, ActivityIndicator,
} from 'react-native';
import { useTheme } from './tokens';
import { components, typography, spacing, radii, type ThemeColors } from './tokens';

// ─────────────────────────────────────────────
// KENTE STRIPE
// ─────────────────────────────────────────────

type StripeVariant = 'header' | 'card' | 'separator' | 'nav';

export function KenteStripe({ variant = 'header' }: { variant?: StripeVariant }) {
  const { colors } = useTheme();
  const height = components.kenteStripe[variant].height;
  return <View style={{ height, backgroundColor: colors.brand.gold, width: '100%' }} />;
}

// ─────────────────────────────────────────────
// BUTTON
// ─────────────────────────────────────────────

interface ButtonProps {
  children: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'small';
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  subtitle?: string;
  style?: ViewStyle;
}

export function Button({
  children, variant = 'primary', onPress,
  disabled = false, loading = false, subtitle, style,
}: ButtonProps) {
  const { colors } = useTheme();
  const spec = components.button[variant];

  const bgMap: Record<string, string> = {
    primary: colors.brand.gold,
    secondary: colors.brand.primary,
    outline: colors.surface.white,
    danger: 'transparent',
    small: colors.brand.gold,
  };

  const fgMap: Record<string, string> = {
    primary: colors.text.onGold,
    secondary: colors.text.onDark,
    outline: colors.text.primary,
    danger: colors.semantic.danger,
    small: colors.text.onGold,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[
        {
          height: spec.height,
          borderRadius: spec.borderRadius,
          paddingHorizontal: spec.paddingHorizontal,
          backgroundColor: bgMap[variant],
          justifyContent: 'center',
          alignItems: 'center',
          opacity: disabled ? 0.5 : 1,
          borderWidth: 'borderWidth' in spec ? spec.borderWidth : 0,
          borderColor: variant === 'outline' ? colors.surface.border
                     : variant === 'danger' ? colors.semantic.danger
                     : 'transparent',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fgMap[variant]} />
      ) : (
        <>
          <Text style={{
            ...typography.callout,
            fontWeight: '600',
            color: fgMap[variant],
          }}>
            {children}
          </Text>
          {subtitle && (
            <Text style={{
              fontSize: 10,
              color: colors.text.muted,
              marginTop: 2,
            }}>
              {subtitle}
            </Text>
          )}
        </>
      )}
    </TouchableOpacity>
  );
}

// ─────────────────────────────────────────────
// CARD
// ─────────────────────────────────────────────

interface CardProps {
  children: React.ReactNode;
  variant?: 'standard' | 'hero' | 'alert' | 'dashed';
  kenteColor?: string;
  alertBorderColor?: string;
  onPress?: () => void;
  style?: ViewStyle;
}

export function Card({
  children, variant = 'standard',
  kenteColor, alertBorderColor, onPress, style,
}: CardProps) {
  const { colors } = useTheme();
  const spec = components.card[variant];

  const bgMap: Record<string, string> = {
    standard: colors.surface.white,
    hero: colors.brand.primary,
    alert: 'transparent',
    dashed: colors.surface.white,
  };

  const padding = typeof spec.padding === 'number'
    ? spec.padding
    : undefined;

  const content = (
    <View style={[
      {
        borderRadius: spec.borderRadius,
        borderWidth: 'borderWidth' in spec ? spec.borderWidth : 0.5,
        borderColor: variant === 'dashed' ? colors.brand.gold : colors.surface.border,
        borderStyle: variant === 'dashed' ? 'dashed' : 'solid',
        borderLeftWidth: variant === 'alert' ? (spec as any).borderLeftWidth : undefined,
        borderLeftColor: variant === 'alert' ? alertBorderColor : undefined,
        backgroundColor: bgMap[variant],
        padding,
        overflow: 'hidden',
      },
      style,
    ]}>
      {kenteColor && (
        <View style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: components.kenteStripe.card.height,
          backgroundColor: kenteColor,
        }} />
      )}
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        {content}
      </TouchableOpacity>
    );
  }
  return content;
}

// ─────────────────────────────────────────────
// AVATAR
// ─────────────────────────────────────────────

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

interface AvatarProps {
  initials: string;
  size?: AvatarSize;
  bg?: string;
  color?: string;
}

export function Avatar({ initials, size = 'md', bg, color }: AvatarProps) {
  const { colors } = useTheme();
  const spec = components.avatar[size];
  return (
    <View style={{
      width: spec.size,
      height: spec.size,
      borderRadius: spec.size / 2,
      backgroundColor: bg ?? colors.brand.gold,
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <Text style={{
        fontSize: spec.fontSize,
        fontWeight: '700',
        color: color ?? colors.text.onGold,
      }}>
        {initials}
      </Text>
    </View>
  );
}

// ─────────────────────────────────────────────
// BADGE
// ─────────────────────────────────────────────

interface BadgeProps {
  text: string;
  bg: string;
  color: string;
}

export function Badge({ text, bg, color }: BadgeProps) {
  return (
    <View style={{
      height: components.badge.standard.height,
      borderRadius: components.badge.standard.borderRadius,
      paddingHorizontal: components.badge.standard.paddingHorizontal,
      backgroundColor: bg,
      justifyContent: 'center',
      marginRight: 4,
    }}>
      <Text style={{
        fontSize: typography.label.fontSize,
        fontWeight: '500',
        color,
        textTransform: 'uppercase',
      }}>
        {text}
      </Text>
    </View>
  );
}

// ─────────────────────────────────────────────
// TRUST BADGE
// ─────────────────────────────────────────────

interface TrustBadgeProps {
  score: number;
  size?: 'small' | 'large';
}

export function TrustBadge({ score, size = 'small' }: TrustBadgeProps) {
  const { colors } = useTheme();
  const thresholds = components.trustBadge.thresholds;

  const level = score >= thresholds.trusted.min
    ? { ...thresholds.trusted, color: colors.semantic.success, bg: colors.semantic.successBg }
    : score >= thresholds.verified.min
    ? { ...thresholds.verified, color: colors.semantic.info, bg: colors.semantic.infoBg }
    : score >= thresholds.building.min
    ? { ...thresholds.building, color: colors.semantic.warning, bg: colors.semantic.warningBg }
    : { ...thresholds.new, color: colors.text.muted, bg: colors.surface.card };

  if (size === 'small') {
    const spec = components.trustBadge.small;
    return (
      <View style={{
        height: spec.height,
        borderRadius: spec.borderRadius,
        paddingHorizontal: 6,
        backgroundColor: level.bg,
        justifyContent: 'center',
      }}>
        <Text style={{ fontSize: spec.fontSize, fontWeight: '500', color: level.color }}>
          {level.label} {score}%
        </Text>
      </View>
    );
  }

  const spec = components.trustBadge.large;
  return (
    <View style={{
      backgroundColor: level.bg,
      borderRadius: spec.borderRadius,
      padding: 12,
      borderWidth: 0.5,
      borderColor: level.color,
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 13, fontWeight: '600', color: level.color }}>
          Trust score: {score}%
        </Text>
        <View style={{
          paddingHorizontal: 8, paddingVertical: 2,
          borderRadius: 12, backgroundColor: level.color,
        }}>
          <Text style={{ fontSize: 10, fontWeight: '500', color: '#FFFFFF' }}>
            {level.label}
          </Text>
        </View>
      </View>
      <View style={{
        height: spec.barHeight,
        backgroundColor: colors.surface.border,
        borderRadius: spec.barRadius,
        marginTop: 8,
      }}>
        <View style={{
          width: `${score}%`,
          height: spec.barHeight,
          borderRadius: spec.barRadius,
          backgroundColor: level.color,
        }} />
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────
// FRAUD ALERT
// ─────────────────────────────────────────────

type FraudAlertType = 'simSwap' | 'multiCircle' | 'newMember' | 'guarantorSelf' | 'walletMismatch';

const alertContent: Record<FraudAlertType, { title: string; desc: string; severity: 'critical' | 'high' | 'medium' }> = {
  simSwap: { title: 'SIM change detected', desc: "Recipient's MoMo number was recently ported. Payout frozen 48h.", severity: 'critical' },
  multiCircle: { title: 'Multi-circle risk', desc: 'Member active in 4+ circles with early payout positions.', severity: 'high' },
  newMember: { title: 'New member — payout locked', desc: 'Must complete 2 contribution cycles before receiving payouts.', severity: 'medium' },
  guarantorSelf: { title: 'Guarantor check failed', desc: 'Guarantor shares device fingerprint with member.', severity: 'critical' },
  walletMismatch: { title: 'Wallet name mismatch', desc: 'MoMo account name does not match registered name.', severity: 'high' },
};

interface FraudAlertProps {
  type: FraudAlertType;
  onDismiss?: () => void;
}

export function FraudAlert({ type, onDismiss }: FraudAlertProps) {
  const { colors } = useTheme();
  const alert = alertContent[type];
  const severity = alert.severity;

  const colorMap = {
    critical: { bg: colors.semantic.dangerBg, border: colors.semantic.danger, text: colors.semantic.dangerText },
    high: { bg: colors.semantic.warningBg, border: colors.semantic.warning, text: colors.semantic.warningText },
    medium: { bg: colors.semantic.infoBg, border: colors.semantic.info, text: colors.semantic.infoText },
  };
  const c = colorMap[severity];

  return (
    <View style={{
      backgroundColor: c.bg,
      borderRadius: components.fraudAlert.borderRadius,
      padding: components.fraudAlert.padding,
      borderWidth: 0.5,
      borderColor: c.border,
      marginBottom: 8,
    }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
        <View style={{
          width: components.fraudAlert.iconSize,
          height: components.fraudAlert.iconSize,
          borderRadius: components.fraudAlert.iconSize / 2,
          backgroundColor: c.border,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#FFFFFF' }}>!</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: c.text }}>{alert.title}</Text>
          <Text style={{ fontSize: 11, color: c.text, lineHeight: 16, marginTop: 2 }}>{alert.desc}</Text>
        </View>
      </View>
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss} style={{ alignSelf: 'flex-end', marginTop: 8 }}>
          <Text style={{ fontSize: 11, fontWeight: '500', color: c.text, textDecorationLine: 'underline' }}>Dismiss</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────
// PROGRESS BAR
// ─────────────────────────────────────────────

interface ProgressBarProps {
  progress: number; // 0-100
  color?: string;
}

export function ProgressBar({ progress, color }: ProgressBarProps) {
  const { colors } = useTheme();
  const spec = components.progressBar;
  return (
    <View style={{
      height: spec.height,
      backgroundColor: colors.surface.border,
      borderRadius: spec.borderRadius,
    }}>
      <View style={{
        width: `${Math.min(100, Math.max(0, progress))}%`,
        height: spec.height,
        borderRadius: spec.borderRadius,
        backgroundColor: color ?? colors.brand.gold,
      }} />
    </View>
  );
}

// ─────────────────────────────────────────────
// INPUT FIELD
// ─────────────────────────────────────────────

interface InputFieldProps {
  label: string;
  value?: string;
  placeholder?: string;
  active?: boolean;
  error?: string;
}

export function InputField({ label, value, placeholder, active, error }: InputFieldProps) {
  const { colors } = useTheme();
  const spec = components.input;

  const borderColor = error ? colors.semantic.danger
    : active ? colors.brand.gold
    : colors.surface.border;

  return (
    <View style={{
      height: spec.height,
      borderRadius: spec.borderRadius,
      borderWidth: spec.borderWidth,
      borderColor,
      backgroundColor: colors.surface.white,
      paddingHorizontal: spec.paddingHorizontal,
      paddingTop: spec.paddingTop,
      justifyContent: 'center',
    }}>
      <Text style={{
        fontSize: spec.labelFontSize,
        fontWeight: '500',
        color: active ? colors.brand.goldText : colors.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
      }}>
        {label}
      </Text>
      <Text style={{
        fontSize: spec.valueFontSize,
        color: value ? colors.text.primary : colors.text.hint,
        marginTop: 4,
      }}>
        {value || placeholder || `Enter ${label.toLowerCase()}`}
      </Text>
      {error && (
        <Text style={{
          fontSize: 11,
          color: colors.semantic.danger,
          marginTop: 2,
          position: 'absolute',
          bottom: -16,
          left: spec.paddingHorizontal,
        }}>
          {error}
        </Text>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────
// EXPORTS INDEX
// ─────────────────────────────────────────────

export {
  KenteStripe,
  Button,
  Card,
  Avatar,
  Badge,
  TrustBadge,
  FraudAlert,
  ProgressBar,
  InputField,
};
