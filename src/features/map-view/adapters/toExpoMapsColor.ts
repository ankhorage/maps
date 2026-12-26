import { resolveOverlayOpacity } from '../domain/resolveOverlayOpacity.js';

/***
 * Encode overlay opacity in the color passed to Expo Maps, which has no separate opacity input.
 * Translucent `#RRGGBB` colors become `#RRGGBBAA`. Opaque colors and other notations are unchanged.
 */
export function toExpoMapsColor(color: string, opacity: number | undefined): string {
  const alpha = resolveOverlayOpacity(opacity);
  if (alpha === 1 || !/^#[\da-f]{6}$/i.test(color)) return color;
  return `${color}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0')}`;
}
