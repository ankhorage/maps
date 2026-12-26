import type { GoogleMaps } from 'expo-maps';

import type { MapPolygon, MapPolyline } from '../../../types/maps.js';
import { toExpoMapsColor } from './toExpoMapsColor.js';

/*** Map portable polygon and polyline overlays into Google Maps overlay props. */
export function toGoogleMapsOverlays(
  polygons: readonly MapPolygon[],
  polylines: readonly MapPolyline[],
): Pick<GoogleMaps.MapProps, 'polygons' | 'polylines'> {
  return {
    polygons: polygons.map(({ id, coordinates, fill, line }) => ({
      id,
      coordinates: coordinates.map((coordinate) => ({ ...coordinate })),
      color: toExpoMapsColor(fill.color, fill.opacity),
      ...(line === undefined
        ? {}
        : {
            lineColor: toExpoMapsColor(line.color, line.opacity),
            ...(line.width === undefined ? {} : { lineWidth: line.width }),
          }),
    })),
    polylines: polylines.map(({ id, coordinates, line }) => ({
      id,
      coordinates: coordinates.map((coordinate) => ({ ...coordinate })),
      color: toExpoMapsColor(line.color, line.opacity),
      ...(line.width === undefined ? {} : { width: line.width }),
    })),
  };
}
