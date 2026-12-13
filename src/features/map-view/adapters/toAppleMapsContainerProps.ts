import type { MapViewStyle } from '../../../types/maps.js';

const DEFAULT_NATIVE_STYLE: MapViewStyle = { flex: 1 };

/*** Build the stable Apple Maps container props. The consumer style remains on the container, preserving the existing layout contract while its child map fills that container. */
export function toAppleMapsContainerProps(
  interactive: boolean | undefined,
  style: MapViewStyle | undefined,
) {
  return {
    pointerEvents: interactive === false ? ('none' as const) : ('auto' as const),
    style: style ?? DEFAULT_NATIVE_STYLE,
  };
}
