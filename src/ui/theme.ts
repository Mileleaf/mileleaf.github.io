import { useColorScheme } from 'react-native';

/**
 * Mileleaf colour palette, taken from the team's Canva presentation: forest green #0E3B26 (dark
 * backgrounds, text), brand green #1F7A4D, olive #33511D / #7A9F29, lime #92BA3C, amber #E9A93A and
 * slate #576782. Text/background pairs are chosen to keep WCAG AA contrast (4.5:1 for body text).
 */
export interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  primarySoft: string;
  accent: string;
  danger: string;
  dangerSoft: string;
  warning: string;
  warningSoft: string;
  success: string;
  info: string;
  infoSoft: string;
  /** Navigation bar (tab bar / side rail) background, inactive and active item colours. */
  nav: string;
  navText: string;
  navActive: string;
}

const light: Palette = {
  bg: '#F3F6EE',
  surface: '#FFFFFF',
  surfaceAlt: '#E6EDDA',
  border: '#D3DDC4',
  text: '#0E3B26',
  textMuted: '#4E5F4B',
  primary: '#1F7A4D',
  primaryText: '#FFFFFF',
  primarySoft: '#E8F3D8',
  accent: '#7A9F29',
  danger: '#B3261E',
  dangerSoft: '#F9DEDC',
  warning: '#8A5A00',
  warningSoft: '#FBEBC8',
  success: '#1F7A4D',
  info: '#46566F',
  infoSoft: '#E2E6EE',
  nav: '#0E3B26',
  navText: '#B8CDA6',
  navActive: '#92BA3C',
};

const dark: Palette = {
  bg: '#0B1F14',
  surface: '#12291C',
  surfaceAlt: '#1A3424',
  border: '#2A4632',
  text: '#E8F0E0',
  textMuted: '#A9B9A0',
  primary: '#92BA3C',
  primaryText: '#0E3B26',
  primarySoft: '#22401F',
  accent: '#E9A93A',
  danger: '#F2B8B5',
  dangerSoft: '#4A1E1C',
  warning: '#E9A93A',
  warningSoft: '#3D2E10',
  success: '#92BA3C',
  info: '#AAB8D4',
  infoSoft: '#1F2838',
  nav: '#071A10',
  navText: '#8FA586',
  navActive: '#92BA3C',
};

export function usePalette(): Palette {
  return useColorScheme() === 'dark' ? dark : light;
}

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 8, md: 12, lg: 16, pill: 999 };
export const font = { small: 13, body: 15, title: 18, h2: 22, h1: 28, display: 40 };
/** Font family of the Mileleaf wordmark (Poppins Bold, also available in Canva). */
export const BRAND_FONT = 'Poppins_700Bold';
/** Minimum touch target (dp) per platform accessibility guidelines. */
export const MIN_TOUCH = 44;
