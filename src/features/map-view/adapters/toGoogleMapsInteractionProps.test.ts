import { describe, expect, test } from 'bun:test';

import { toGoogleMapsInteractionProps } from './toGoogleMapsInteractionProps.js';

describe('toGoogleMapsInteractionProps', () => {
  test('restores Expo Maps defaults when interaction is enabled', () => {
    const defaults = {
      uiSettings: {
        scrollGesturesEnabled: true,
        scrollGesturesEnabledDuringRotateOrZoom: true,
        zoomGesturesEnabled: true,
        rotationGesturesEnabled: true,
        tiltGesturesEnabled: true,
        zoomControlsEnabled: true,
        mapToolbarEnabled: true,
        compassEnabled: true,
      },
      properties: { selectionEnabled: true },
    };

    expect(toGoogleMapsInteractionProps(undefined)).toEqual(defaults);
    expect(toGoogleMapsInteractionProps(true)).toEqual(defaults);
  });

  test('disables every user camera gesture, camera control and selection', () => {
    expect(toGoogleMapsInteractionProps(false)).toEqual({
      uiSettings: {
        scrollGesturesEnabled: false,
        scrollGesturesEnabledDuringRotateOrZoom: false,
        zoomGesturesEnabled: false,
        rotationGesturesEnabled: false,
        tiltGesturesEnabled: false,
        zoomControlsEnabled: false,
        mapToolbarEnabled: false,
        compassEnabled: false,
      },
      properties: { selectionEnabled: false },
    });
  });
});
