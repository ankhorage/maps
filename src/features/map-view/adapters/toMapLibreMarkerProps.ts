import type { MapMarker } from '../../../types/maps.js';
import { MARKER_IMAGE_SIZE } from '../constants/markers.js';
import { resolveMarkerArtwork } from '../domain/resolveMarkerArtwork.js';

/*** Map a portable marker into MapLibre marker placement and optional image artwork. The key changes between default and custom markers because MapLibre fixes the element and anchor at construction. */
export function toMapLibreMarkerProps(marker: MapMarker, selectedMarkerId: string | undefined) {
  const position = {
    longitude: marker.coordinate.longitude,
    latitude: marker.coordinate.latitude,
  };
  const artwork = resolveMarkerArtwork(marker, selectedMarkerId);
  if (artwork === undefined) {
    return {
      key: `pin:${marker.id}`,
      markerProps: { ...position, anchor: 'bottom' as const },
    };
  }

  const offset: [number, number] = [
    (0.5 - artwork.anchor.x) * MARKER_IMAGE_SIZE,
    (0.5 - artwork.anchor.y) * MARKER_IMAGE_SIZE,
  ];
  return {
    key: `image:${marker.id}`,
    markerProps: { ...position, anchor: 'center' as const, offset },
    image: {
      src: artwork.imageUri,
      alt: marker.title ?? '',
      width: MARKER_IMAGE_SIZE,
      height: MARKER_IMAGE_SIZE,
      draggable: false,
    },
  };
}
