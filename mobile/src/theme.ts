import { Platform, type ViewStyle } from 'react-native';

export const color = {
  bg: '#f7f7f5',
  card: '#ffffff',
  ink: '#141416',
  ink2: '#2c2c31',
  body: '#45454c',
  sub: '#6e6e76',
  placeholder: '#9b9ba2',
  line: 'rgba(20,20,22,0.09)',
  glass: 'rgba(255,255,255,0.72)',
  glassLine: 'rgba(20,20,22,0.08)',
  accent: '#7c5cff',
  accentSoft: '#efeaff',
  accentInk: '#3f2ba8',
  danger: '#e5484d',
  coverBg: '#e3e2de',
  chipInk: '#3a3a40',
  badgeBg: '#eeeeec',
  badgeInk: '#45454c',
  scrim: 'rgba(20,20,22,0.3)',
} as const;

export const radius = { card: 24, mini: 18, pill: 999 } as const;

export const font = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

/** Native has no backdrop-filter, so the glass there is a slightly more opaque white. */
export const glass: ViewStyle = {
  backgroundColor: Platform.OS === 'web' ? color.glass : 'rgba(255,255,255,0.9)',
  borderWidth: 1,
  borderColor: color.glassLine,
  ...(Platform.OS === 'web' ? ({ backdropFilter: 'blur(20px) saturate(1.4)' } as ViewStyle) : null),
};

export const shadow = {
  soft: { boxShadow: '0 2px 10px rgba(20,20,22,0.05)' },
  bar: { boxShadow: '0 10px 30px rgba(20,20,22,0.10)' },
  fab: { boxShadow: '0 10px 24px rgba(124,92,255,0.35)' },
  tilt: { boxShadow: '0 22px 44px rgba(20,20,22,0.18)' },
} satisfies Record<string, ViewStyle>;
