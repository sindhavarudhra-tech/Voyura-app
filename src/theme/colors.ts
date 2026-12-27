export type ThemeMode = 'light' | 'dark';

export const COLORS = {
  light: {
    bg: '#F6F5EE',
    surface: '#FFFFFF',
    surfaceAlt: '#E2ECEE',
    text: '#1C2841',
    textMuted: '#64748B',
    border: '#162235',
    turquoise: '#48C5C1',
    coral: '#F28B62',
    badgeBg: 'rgba(255,255,255,0.92)',
    tabBg: '#FFFFFF',
  },
  dark: {
    bg: '#121B2E',
    surface: '#1D2A42',
    surfaceAlt: '#172234',
    text: '#F4F6FA',
    textMuted: '#8FA0B8',
    border: '#090E17',
    turquoise: '#48C5C1',
    coral: '#F28B62',
    badgeBg: 'rgba(29,42,66,0.92)',
    tabBg: '#162235',
  },
};

export const HARD_SHADOW = {
  shadowColor: '#162235',
  shadowOffset: { width: 3, height: 3 },
  shadowOpacity: 1,
  shadowRadius: 0,
  elevation: 4,
};
