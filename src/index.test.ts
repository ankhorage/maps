import { describe, expect, test } from 'bun:test';

import {
  defineMapsAdapter,
  type MapPolygon,
  type MapPolyline,
  type MapsAdapter,
  type MapViewProps,
} from './index.js';

describe('defineMapsAdapter', () => {
  test('preserves a platform implementation while enforcing the shared contract', () => {
    const MapView = (_props: MapViewProps): string => 'map';
    const adapter: MapsAdapter<string> = {
      platform: 'web',
      MapView,
    };

    expect(defineMapsAdapter(adapter)).toBe(adapter);
    expect(defineMapsAdapter(adapter).MapView({})).toBe('map');
  });
});

describe('map overlay contract', () => {
  test('exposes polygons and polylines through the package entrypoint', () => {
    const polygon: MapPolygon = {
      id: 'catchment',
      coordinates: [],
      fill: { color: '#b8d5ff' },
    };
    const polyline: MapPolyline = {
      id: 'drain',
      coordinates: [],
      line: { color: '#0055aa' },
    };
    const props: MapViewProps = { polygons: [polygon], polylines: [polyline] };

    expect(props.polygons).toEqual([polygon]);
    expect(props.polylines).toEqual([polyline]);
  });
});
