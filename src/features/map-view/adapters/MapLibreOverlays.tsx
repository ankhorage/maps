import type { ReactElement } from 'react';
import { Layer, Source } from 'react-map-gl/maplibre';

import type { MapPolygon, MapPolyline } from '../../../types/maps.js';
import { toMapLibrePolygonProps } from './toMapLibrePolygonProps.js';
import { toMapLibrePolylineProps } from './toMapLibrePolylineProps.js';

/*** Render portable polygon and polyline overlays through MapLibre GeoJSON sources and layers. */
export function MapLibreOverlays({
  polygons,
  polylines,
}: {
  readonly polygons: readonly MapPolygon[] | undefined;
  readonly polylines: readonly MapPolyline[] | undefined;
}): ReactElement[] {
  const polygonOverlays = polygons ?? [];
  const polylineOverlays = polylines ?? [];
  return [
    ...polygonOverlays.map((polygon) => {
      const { source, fillLayer, lineLayer } = toMapLibrePolygonProps(polygon);
      return (
        <Source key={source.id} {...source}>
          <Layer {...fillLayer} />
          {lineLayer === undefined ? null : <Layer {...lineLayer} />}
        </Source>
      );
    }),
    ...polylineOverlays.map((polyline) => {
      const { source, lineLayer } = toMapLibrePolylineProps(polyline);
      return (
        <Source key={source.id} {...source}>
          <Layer {...lineLayer} />
        </Source>
      );
    }),
  ];
}
