import { describe, expect, test } from 'bun:test';

import { resolveMarkerArtwork } from './resolveMarkerArtwork.js';

const marker = {
  id: 'a',
  coordinate: { latitude: 1, longitude: 2 },
  appearance: { imageUri: 'blue.png', selectedImageUri: 'blue-selected.png' },
};

describe('resolveMarkerArtwork', () => {
  test('switches to the selected image for the selected marker only', () => {
    expect(resolveMarkerArtwork(marker, undefined)?.imageUri).toBe('blue.png');
    expect(resolveMarkerArtwork(marker, 'b')?.imageUri).toBe('blue.png');
    expect(resolveMarkerArtwork(marker, 'a')?.imageUri).toBe('blue-selected.png');
  });

  test('anchors at the bottom center unless specified', () => {
    expect(resolveMarkerArtwork(marker, undefined)?.anchor).toEqual({ x: 0.5, y: 1 });
    const centered = { ...marker, appearance: { ...marker.appearance, anchor: { x: 0, y: 0 } } };
    expect(resolveMarkerArtwork(centered, undefined)?.anchor).toEqual({ x: 0, y: 0 });
  });

  test('leaves markers without an appearance on the provider default', () => {
    expect(resolveMarkerArtwork({ id: 'a', coordinate: marker.coordinate }, 'a')).toBeUndefined();
  });
});
