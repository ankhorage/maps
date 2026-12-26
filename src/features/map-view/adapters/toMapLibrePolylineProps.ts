import type { MapPolyline } from '../../../types/maps.js';
import { resolveOverlayOpacity } from '../domain/resolveOverlayOpacity.js';

/*** Map a portable polyline into its MapLibre source and line layer. */
export function toMapLibrePolylineProps(polyline: MapPolyline) {
  const sourceId = `polyline:${polyline.id}`;
  return {
    source: {
      id: sourceId,
      type: 'geojson' as const,
      data: {
        type: 'Feature' as const,
        properties: {},
        geometry: {
          type: 'LineString' as const,
          coordinates: polyline.coordinates.map(({ longitude, latitude }) => [longitude, latitude]),
        },
      },
    },
    lineLayer: {
      id: `${sourceId}:line`,
      type: 'line' as const,
      paint: {
        'line-color': polyline.line.color,
        ...(polyline.line.width === undefined ? {} : { 'line-width': polyline.line.width }),
        ...(polyline.line.opacity === undefined
          ? {}
          : { 'line-opacity': resolveOverlayOpacity(polyline.line.opacity) }),
      },
    },
  };
}
