import { describe, expect, test } from 'bun:test';

import { toGoogleMapsInteractionProps } from './toGoogleMapsInteractionProps.js';

describe('toGoogleMapsInteractionProps', () => {
  test('leaves provider defaults untouched unless interaction is disabled', () => {
    expect(toGoogleMapsInteractionProps(undefined)).toEqual({});
    expect(toGoogleMapsInteractionProps(true)).toEqual({});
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
