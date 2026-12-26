import { describe, expect, test } from 'bun:test';

import { toMapLibrePolylineProps } from './toMapLibrePolylineProps.js';

describe('toMapLibrePolylineProps', () => {
  test('maps a portable drainage line into a styled GeoJSON line layer', () => {
    expect(
      toMapLibrePolylineProps({
        id: 'drain',
        coordinates: [
          { latitude: 47.3769, longitude: 8.5417 },
          { latitude: 47.377, longitude: 8.542 },
        ],
        line: { color: '#0055aa', width: 3 },
      }),
    ).toEqual({
      source: {
        id: 'polyline:drain',
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: [
              [8.5417, 47.3769],
              [8.542, 47.377],
            ],
          },
        },
      },
      lineLayer: {
        id: 'polyline:drain:line',
        type: 'line',
        paint: { 'line-color': '#0055aa', 'line-width': 3 },
      },
    });
  });
});
