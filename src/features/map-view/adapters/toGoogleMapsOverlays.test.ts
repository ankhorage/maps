import { describe, expect, test } from 'bun:test';

import { toGoogleMapsOverlays } from './toGoogleMapsOverlays.js';

const coordinates = [
  { latitude: 47.3769, longitude: 8.5417 },
  { latitude: 47.377, longitude: 8.542 },
  { latitude: 47.3769, longitude: 8.5417 },
];

describe('toGoogleMapsOverlays', () => {
  test('maps portable fills, outlines and drainage lines into Google Maps overlays', () => {
    expect(
      toGoogleMapsOverlays(
        [
          {
            id: 'catchment',
            coordinates,
            fill: { color: '#b8d5ff' },
            line: { color: '#2673dd', width: 2 },
          },
        ],
        [{ id: 'drain', coordinates, line: { color: '#0055aa' } }],
      ),
    ).toEqual({
      polygons: [
        {
          id: 'catchment',
          coordinates,
          color: '#b8d5ff',
          lineColor: '#2673dd',
          lineWidth: 2,
        },
      ],
      polylines: [{ id: 'drain', coordinates, color: '#0055aa' }],
    });
  });

  test('encodes independent fill, outline and polyline opacity in the colors', () => {
    const overlays = toGoogleMapsOverlays(
      [
        {
          id: 'catchment',
          coordinates,
          fill: { color: '#b8d5ff', opacity: 0.5 },
          line: { color: '#2673dd', opacity: 0 },
        },
      ],
      [{ id: 'drain', coordinates, line: { color: '#0055aa', opacity: 0.25 } }],
    );

    expect(overlays.polygons?.[0]).toMatchObject({ color: '#b8d5ff80', lineColor: '#2673dd00' });
    expect(overlays.polylines?.[0]).toMatchObject({ color: '#0055aa40' });
  });
});
