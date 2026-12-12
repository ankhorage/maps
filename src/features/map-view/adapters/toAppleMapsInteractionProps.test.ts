import { describe, expect, test } from 'bun:test';

import { toAppleMapsInteractionProps } from './toAppleMapsInteractionProps.js';

describe('toAppleMapsInteractionProps', () => {
  test('leaves provider defaults untouched unless interaction is disabled', () => {
    expect(toAppleMapsInteractionProps(undefined)).toEqual({});
    expect(toAppleMapsInteractionProps(true)).toEqual({});
  });

  test('disables pitch toggling and selection', () => {
    expect(toAppleMapsInteractionProps(false)).toEqual({
      uiSettings: { togglePitchEnabled: false },
      properties: { selectionEnabled: false },
    });
  });
});
