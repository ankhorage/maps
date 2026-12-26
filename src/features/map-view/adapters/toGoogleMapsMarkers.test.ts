import { describe, expect, test } from 'bun:test';
import type { SharedRefType } from 'expo';

import { toGoogleMapsMarkers } from './toGoogleMapsMarkers.js';

const appearance = { imageUri: 'blue.png', selectedImageUri: 'blue-selected.png' };
const coordinate = { latitude: 1, longitude: 2 };
const blue = { nativeRefType: 'image' } as SharedRefType<'image'>;
const selected = { nativeRefType: 'image' } as SharedRefType<'image'>;
const native = { markerImages: { 'blue.png': blue, 'blue-selected.png': selected } };

describe('toGoogleMapsMarkers', () => {
  test('maps normal, selected and default markers', () => {
    const markers = [
      { id: 'a', coordinate, description: 'Details', appearance },
      { id: 'b', coordinate, appearance },
      { id: 'plain', coordinate },
    ];

    expect(toGoogleMapsMarkers(markers, 'b', native)).toEqual([
      {
        id: 'a',
        coordinates: coordinate,
        snippet: 'Details',
        icon: blue,
        anchor: { x: 0.5, y: 1 },
      },
      { id: 'b', coordinates: coordinate, icon: selected, anchor: { x: 0.5, y: 1 } },
      { id: 'plain', coordinates: coordinate },
    ]);
  });

  test('never substitutes a default pin for artwork that is not available', () => {
    const markers = [{ id: 'a', coordinate, appearance }];

    expect(toGoogleMapsMarkers(markers, undefined, { markerImages: {} })).toEqual([]);
    expect(() => toGoogleMapsMarkers(markers, undefined, undefined)).toThrow('native.markerImages');
  });
});
