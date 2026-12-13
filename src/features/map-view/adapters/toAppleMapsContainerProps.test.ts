import { describe, expect, test } from 'bun:test';

import { toAppleMapsContainerProps } from './toAppleMapsContainerProps.js';

describe('toAppleMapsContainerProps', () => {
  test('preserves the caller layout style on the stable wrapper', () => {
    const style = { width: '80%' as const, height: 240, flex: 1 };

    expect(toAppleMapsContainerProps(undefined, style)).toEqual({ pointerEvents: 'auto', style });
  });

  test('withholds touches without changing the wrapper layout', () => {
    expect(toAppleMapsContainerProps(false, undefined)).toEqual({
      pointerEvents: 'none',
      style: { flex: 1 },
    });
  });
});
