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

  test('maps opacity into line paint without passing through invalid numbers', () => {
    const paint = (opacity: number) =>
      toMapLibrePolylineProps({ id: 'drain', coordinates: [], line: { color: '#0055aa', opacity } })
        .lineLayer.paint;

    expect(paint(0.25)).toEqual({ 'line-color': '#0055aa', 'line-opacity': 0.25 });
    expect(paint(Number.NaN)).toEqual({ 'line-color': '#0055aa', 'line-opacity': 1 });
  });
});
