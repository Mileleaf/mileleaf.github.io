import { Text, useColorScheme, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { LOGO_COLORS, LOGO_PARTS, LOGO_VIEWBOX, PRODUCT_NAME } from './logoGeometry';
import { BRAND_FONT } from './theme';

/** Colours of the mark on a dark background (the navigation bar and dark theme). */
const ON_DARK = { sole: '#92BA3C', vein: '#0E3B26', toe: '#E8F3D8', wordmark: '#FFFFFF' } as const;

/**
 * The Mileleaf logo: footprint-leaf mark, optionally with the wordmark (Poppins Bold).
 * `height` is the mark's height in px; the wordmark is sized from it.
 */
export function Logo({ height = 40, wordmark = true, onDark }: { height?: number; wordmark?: boolean; onDark?: boolean }) {
  // Follows the colour scheme unless the caller knows the background.
  const dark = useColorScheme() === 'dark';
  const colors = (onDark ?? dark) ? ON_DARK : LOGO_COLORS;
  const width = (height * LOGO_VIEWBOX.width) / LOGO_VIEWBOX.height;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={PRODUCT_NAME} style={{ flexDirection: 'row', alignItems: 'center', gap: height * 0.18 }}>
      <Svg width={width} height={height} viewBox={`0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}`}>
        {LOGO_PARTS.map((p) => (
          <Path key={p.id} d={p.d} fill={colors[p.fill]} />
        ))}
      </Svg>
      {wordmark ? (
        <Text style={{ fontFamily: BRAND_FONT, fontSize: height * 0.62, lineHeight: height * 0.8, color: colors.wordmark, letterSpacing: -0.5 }} accessibilityElementsHidden importantForAccessibility="no">
          {PRODUCT_NAME}
        </Text>
      ) : null}
    </View>
  );
}
