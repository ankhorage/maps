import { describe, expect, test } from 'bun:test';
import type { SharedRefType } from 'expo';

import { toAppleMapsMarkerProps } from './toAppleMapsMarkerProps.js';

const appearance = { imageUri: 'blue.png', selectedImageUri: 'blue-selected.png' };
const coordinate = { latitude: 1, longitude: 2 };
const blue = { nativeRefType: 'image' } as SharedRefType<'image'>;
const selected = { nativeRefType: 'image' } as SharedRefType<'image'>;
const native = { markerImages: { 'blue.png': blue, 'blue-selected.png': selected } };

describe('toAppleMapsMarkerProps', () => {
  test('renders custom artwork as annotations and other markers as default markers', () => {
    const result = toAppleMapsMarkerProps(
      [
        { id: 'custom', coordinate, title: 'Custom', appearance },
        { id: 'plain', coordinate },
      ],
      'custom',
      native,
    );

    expect(result.markers).toEqual([{ id: 'plain', coordinates: coordinate }]);
    expect(result.annotations).toEqual([
      {
        id: 'custom',
        coordinates: coordinate,
        title: 'Custom',
        icon: selected,
        anchor: { x: 0.5, y: 1 },
      },
    ]);
  });

  test('never substitutes a default pin for artwork that is not available', () => {
    const markers = [{ id: 'custom', coordinate, appearance }];

    expect(toAppleMapsMarkerProps(markers, undefined, { markerImages: {} })).toEqual({
      markers: [],
      annotations: [],
    });
    expect(() => toAppleMapsMarkerProps(markers, undefined, undefined)).toThrow(
      'native.markerImages',
    );
  });
});
