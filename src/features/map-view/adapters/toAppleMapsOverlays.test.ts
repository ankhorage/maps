import { describe, expect, test } from 'bun:test';

import { toAppleMapsOverlays } from './toAppleMapsOverlays.js';

const coordinates = [
  { latitude: 47.3769, longitude: 8.5417 },
  { latitude: 47.377, longitude: 8.542 },
  { latitude: 47.3769, longitude: 8.5417 },
];

describe('toAppleMapsOverlays', () => {
  test('maps portable fills, outlines and drainage lines into Apple Maps overlays', () => {
    expect(
      toAppleMapsOverlays(
        [{ id: 'catchment', coordinates, fill: { color: '#b8d5ff' }, line: { color: '#2673dd' } }],
        [{ id: 'drain', coordinates, line: { color: '#0055aa', width: 3 } }],
      ),
    ).toEqual({
      polygons: [
        {
          id: 'catchment',
          coordinates,
          color: '#b8d5ff',
          lineColor: '#2673dd',
        },
      ],
      polylines: [{ id: 'drain', coordinates, color: '#0055aa', width: 3 }],
    });
  });

  test('encodes independent fill, outline and polyline opacity in the colors', () => {
    const overlays = toAppleMapsOverlays(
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
