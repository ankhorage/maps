import { describe, expect, test } from 'bun:test';

import { toAppleMapsInteractionProps } from './toAppleMapsInteractionProps.js';

describe('toAppleMapsInteractionProps', () => {
  test('restores Expo Maps defaults when interaction is enabled', () => {
    const defaults = {
      uiSettings: { togglePitchEnabled: true },
      properties: { selectionEnabled: true },
    };

    expect(toAppleMapsInteractionProps(undefined)).toEqual(defaults);
    expect(toAppleMapsInteractionProps(true)).toEqual(defaults);
  });

  test('disables pitch toggling and selection', () => {
    expect(toAppleMapsInteractionProps(false)).toEqual({
      uiSettings: { togglePitchEnabled: false },
      properties: { selectionEnabled: false },
    });
  });
});
