import type { MapMarker, MapMarkerAnchor } from '../../../types/maps.js';

const DEFAULT_ANCHOR: MapMarkerAnchor = { x: 0.5, y: 1 };

/*** Select the image and anchor a marker currently presents, or `undefined` for a default pin. */
export function resolveMarkerArtwork(
  marker: MapMarker,
  selectedMarkerId: string | undefined,
): { readonly imageUri: string; readonly anchor: MapMarkerAnchor } | undefined {
  const { appearance } = marker;
  if (appearance === undefined) return undefined;

  return {
    imageUri: marker.id === selectedMarkerId ? appearance.selectedImageUri : appearance.imageUri,
    anchor: appearance.anchor ?? DEFAULT_ANCHOR,
  };
}
