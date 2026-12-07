/**
 * Mileleaf logo mark: a footprint whose sole is a leaf (pointed heel = leaf tip, white midrib and
 * side veins) with five toe dots. Plain data, shared by the app's <Logo/> component, the PWA icon
 * generator (scripts/gen-pwa-icons.mjs) and the Canva slide (separate, editable shapes).
 * Coordinates are in a 140 × 250 box. Colours come from the team's Canva presentation.
 */
export const LOGO_VIEWBOX = { width: 140, height: 250 } as const;

export const LOGO_COLORS = {
  sole: '#1F7A4D',
  vein: '#FFFFFF',
  toe: '#92BA3C',
  wordmark: '#0E3B26',
} as const;

const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;

export interface LogoPart {
  id: string;
  name: string;
  d: string;
  fill: keyof typeof LOGO_COLORS;
}

export const LOGO_PARTS: LogoPart[] = [
  { id: 'sole', name: 'Leaf sole', fill: 'sole', d: 'M56 236 C30 214 18 186 22 154 C25 128 16 108 20 86 C26 56 52 44 76 48 C102 53 116 76 112 104 C108 128 100 146 96 168 C91 196 78 220 56 236 Z' },
  { id: 'midrib', name: 'Leaf midrib', fill: 'vein', d: 'M57 222 C64 186 68 150 68 116 C68 96 66 80 62 66 C68 80 72 96 72 116 C72 152 67 188 57 222 Z' },
  { id: 'vein-left', name: 'Leaf vein (left)', fill: 'vein', d: 'M67 152 C55 142 45 132 37 120 C47 130 57 138 69 144 Z' },
  { id: 'vein-right', name: 'Leaf vein (right)', fill: 'vein', d: 'M69 124 C78 114 88 106 100 100 C90 108 81 116 71 129 Z' },
  { id: 'toe-1', name: 'Toe 1', fill: 'toe', d: circle(32, 34, 13) },
  { id: 'toe-2', name: 'Toe 2', fill: 'toe', d: circle(57, 22, 10.5) },
  { id: 'toe-3', name: 'Toe 3', fill: 'toe', d: circle(79, 22, 9) },
  { id: 'toe-4', name: 'Toe 4', fill: 'toe', d: circle(98, 30, 8) },
  { id: 'toe-5', name: 'Toe 5', fill: 'toe', d: circle(112, 44, 7) },
];

export const PRODUCT_NAME = 'Mileleaf';
