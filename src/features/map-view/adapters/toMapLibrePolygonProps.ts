import type { MapPolygon } from '../../../types/maps.js';
import { resolveOverlayOpacity } from '../domain/resolveOverlayOpacity.js';

/*** Map a portable polygon into its MapLibre source, fill layer and optional outline layer. */
export function toMapLibrePolygonProps(polygon: MapPolygon) {
  const sourceId = `polygon:${polygon.id}`;
  const coordinates = polygon.coordinates.map(({ longitude, latitude }) => [longitude, latitude]);
  return {
    source: {
      id: sourceId,
      type: 'geojson' as const,
      data: {
        type: 'Feature' as const,
        properties: {},
        geometry: { type: 'Polygon' as const, coordinates: [coordinates] },
      },
    },
    fillLayer: {
      id: `${sourceId}:fill`,
      type: 'fill' as const,
      paint: {
        'fill-color': polygon.fill.color,
        ...(polygon.fill.opacity === undefined
          ? {}
          : { 'fill-opacity': resolveOverlayOpacity(polygon.fill.opacity) }),
      },
    },
    lineLayer:
      polygon.line === undefined
        ? undefined
        : {
            id: `${sourceId}:line`,
            type: 'line' as const,
            paint: {
              'line-color': polygon.line.color,
              ...(polygon.line.width === undefined ? {} : { 'line-width': polygon.line.width }),
              ...(polygon.line.opacity === undefined
                ? {}
                : { 'line-opacity': resolveOverlayOpacity(polygon.line.opacity) }),
            },
          },
  };
}
