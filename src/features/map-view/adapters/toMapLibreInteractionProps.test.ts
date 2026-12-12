import { describe, expect, test } from 'bun:test';

import { toMapLibreInteractionProps } from './toMapLibreInteractionProps.js';

describe('toMapLibreInteractionProps', () => {
  test('keeps MapLibre interactive by default', () => {
    expect(toMapLibreInteractionProps(undefined)).toEqual({});
    expect(toMapLibreInteractionProps(true)).toEqual({});
  });

  test('turns off all MapLibre input handlers when disabled', () => {
    expect(toMapLibreInteractionProps(false)).toEqual({ interactive: false });
  });
});
