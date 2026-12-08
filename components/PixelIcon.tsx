import React, { memo } from 'react';
import { I18nManager } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { ICON_PATHS, ICON_VIEWBOX } from './icons.generated';

export type PixelIconName = keyof typeof ICON_PATHS;

/** Allowed icon sizes (px). 24 is crisp 1:1 and the default; 48 is 2x. 16/20 only for inline stats. */
export type PixelIconSize = 16 | 20 | 24 | 48;

export interface PixelIconProps {
  name: PixelIconName;
  size?: PixelIconSize;
  color?: string;
  accessibilityLabel?: string;
}

/** Icons that point in a reading direction. Hebrew fork: mirrored when the layout is right-to-left. */
const DIRECTIONAL = new Set<string>(['back', 'forward', 'chevron-right', 'undo']);

const crisp = { shapeRendering: 'crispEdges' } as object;

/**
 * Unrestricted-size renderer behind <PixelIcon/>.
 */
const PixelGlyph = memo(function PixelGlyph({
  name,
  size,
  color,
  accessibilityLabel,
}: {
  name: PixelIconName;
  size: number;
  color?: string;
  accessibilityLabel?: string;
}) {
  const { colors } = useTheme();
  const fill = color ?? colors.accentText;
  return (
    <Svg
      width={size}
      height={size}
      viewBox={`0 0 ${ICON_VIEWBOX} ${ICON_VIEWBOX}`}
      {...(accessibilityLabel ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel } : null)}
      style={I18nManager.isRTL && DIRECTIONAL.has(name) ? { transform: [{ scaleX: -1 }] } : undefined}
      {...crisp}
    >
      <Path d={ICON_PATHS[name]} fill={fill} {...crisp} />
    </Svg>
  );
});

/** The one icon family for Maglev: pixelarticons, 24x24 grid, filled paths. */
export function PixelIcon({ name, size = 24, color, accessibilityLabel }: PixelIconProps) {
  return <PixelGlyph name={name} size={size} color={color} accessibilityLabel={accessibilityLabel} />;
}

export default PixelIcon;
