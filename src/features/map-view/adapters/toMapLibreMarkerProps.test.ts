import { describe, expect, test } from 'bun:test';

import { toMapLibreMarkerProps } from './toMapLibreMarkerProps.js';

const appearance = { imageUri: 'blue.png', selectedImageUri: 'blue-selected.png' };
const coordinate = { latitude: 1, longitude: 2 };

describe('toMapLibreMarkerProps', () => {
  test('places the anchor of the current image on the coordinate', () => {
    const result = toMapLibreMarkerProps({ id: 'a', coordinate, appearance }, 'a');

    expect(result.markerProps).toEqual({
      latitude: 1,
      longitude: 2,
      anchor: 'center',
      offset: [0, -25],
    });
    expect(result.image).toMatchObject({ src: 'blue-selected.png', width: 50, height: 50 });
  });

  test('recreates the marker when switching between default and custom presentation', () => {
    const plain = toMapLibreMarkerProps({ id: 'a', coordinate }, 'a');
    const custom = toMapLibreMarkerProps({ id: 'a', coordinate, appearance }, 'a');

    expect(plain.image).toBeUndefined();
    expect(plain.key).not.toBe(custom.key);
  });
});
