import type { GoogleMaps } from 'expo-maps';

import type { MapMarker, MapNativeConfiguration } from '../../../types/maps.js';
import { resolveMarkerArtwork } from '../domain/resolveMarkerArtwork.js';

/*** Map portable markers, including custom artwork, into Google Maps markers. */
export function toGoogleMapsMarkers(
  markers: readonly MapMarker[],
  selectedMarkerId: string | undefined,
  native: MapNativeConfiguration | undefined,
): GoogleMaps.Marker[] {
  return markers.flatMap((marker) => {
    const { id, coordinate, title, description } = marker;
    const base = {
      id,
      coordinates: coordinate,
      ...(title === undefined ? {} : { title }),
      ...(description === undefined ? {} : { snippet: description }),
    };
    const artwork = resolveMarkerArtwork(marker, selectedMarkerId);
    if (artwork === undefined) return [base];
    if (native === undefined) {
      throw new Error('@ankhorage/maps custom marker appearances require native.markerImages.');
    }

    const icon = native.markerImages[artwork.imageUri];
    return icon === undefined ? [] : [{ ...base, icon, anchor: artwork.anchor }];
  });
}
