import type { AppleMaps } from 'expo-maps';

import type { MapMarker, MapNativeConfiguration } from '../../../types/maps.js';
import { resolveMarkerArtwork } from '../domain/resolveMarkerArtwork.js';

/*** Split portable markers into Apple Maps default markers and custom-artwork annotations. */
export function toAppleMapsMarkerProps(
  markers: readonly MapMarker[],
  selectedMarkerId: string | undefined,
  native: MapNativeConfiguration | undefined,
): {
  readonly markers: AppleMaps.Marker[];
  readonly annotations: AppleMaps.Annotation[];
} {
  return {
    markers: markers
      .filter(({ appearance }) => appearance === undefined)
      .map(({ id, coordinate, title }) => ({
        id,
        coordinates: coordinate,
        ...(title === undefined ? {} : { title }),
      })),
    annotations: markers.flatMap((marker) => {
      const artwork = resolveMarkerArtwork(marker, selectedMarkerId);
      if (artwork === undefined) return [];
      if (native === undefined) {
        throw new Error('@ankhorage/maps custom marker appearances require native.markerImages.');
      }

      const icon = native.markerImages[artwork.imageUri];
      if (icon === undefined) return [];

      const { id, coordinate, title } = marker;
      return [
        {
          id,
          coordinates: coordinate,
          icon,
          anchor: artwork.anchor,
          ...(title === undefined ? {} : { title }),
        },
      ];
    }),
  };
}
