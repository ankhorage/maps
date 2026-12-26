import { describe, expect, test } from 'bun:test';

import { resolveOverlayOpacity } from './resolveOverlayOpacity.js';

describe('resolveOverlayOpacity', () => {
  test('keeps values within the range, including fully transparent', () => {
    expect([0, 0.25, 1].map(resolveOverlayOpacity)).toEqual([0, 0.25, 1]);
  });

  test('clamps finite values and treats unset or non-finite values as opaque', () => {
    expect(
      [-1, 2, undefined, Number.NaN, Number.POSITIVE_INFINITY].map(resolveOverlayOpacity),
    ).toEqual([0, 1, 1, 1, 1]);
  });
});
