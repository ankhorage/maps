import { describe, expect, test } from 'bun:test';

import { toMapLibreInteractionProps } from './toMapLibreInteractionProps.js';

describe('toMapLibreInteractionProps', () => {
  test('keeps MapLibre handler defaults unless interaction is disabled', () => {
    expect(toMapLibreInteractionProps(undefined)).toEqual({});
    expect(toMapLibreInteractionProps(true)).toEqual({});
  });

  test('disables every reactive input handler and no construction-only option', () => {
    expect(toMapLibreInteractionProps(false)).toEqual({
      scrollZoom: false,
      boxZoom: false,
      dragRotate: false,
      dragPan: false,
      keyboard: false,
      doubleClickZoom: false,
      touchZoomRotate: false,
      touchPitch: false,
    });
  });

  test('toggles between passive and enabled by prop value alone', () => {
    // Omitted handler props are treated by react-map-gl as enabled, so passive -> enabled re-enables.
    expect(toMapLibreInteractionProps(true)).toEqual(toMapLibreInteractionProps(undefined));
    expect(toMapLibreInteractionProps(false)).not.toEqual(toMapLibreInteractionProps(true));
  });
});
