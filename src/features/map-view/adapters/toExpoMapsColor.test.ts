import { describe, expect, test } from 'bun:test';

import { toExpoMapsColor } from './toExpoMapsColor.js';

describe('toExpoMapsColor', () => {
  test('appends the alpha channel for zero and fractional opacity', () => {
    expect(toExpoMapsColor('#2673dd', 0)).toBe('#2673dd00');
    expect(toExpoMapsColor('#2673dd', 0.01)).toBe('#2673dd03');
    expect(toExpoMapsColor('#2673DD', 0.5)).toBe('#2673DD80');
  });

  test('leaves opaque colors unchanged', () => {
    for (const opacity of [undefined, 1, 2, Number.NaN]) {
      expect(toExpoMapsColor('#2673dd', opacity)).toBe('#2673dd');
    }
  });

  test('does not rewrite colors outside the #RRGGBB contract', () => {
    expect(toExpoMapsColor('#2673dd80', 0.5)).toBe('#2673dd80');
    expect(toExpoMapsColor('red', 0.5)).toBe('red');
  });
});
