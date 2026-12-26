import { describe, expect, test } from 'bun:test';

import type { MapCameraTarget } from '../../../types/maps.js';
import { applyCameraTarget } from './applyCameraTarget.js';

const target: MapCameraTarget = { requestId: 1, center: { latitude: 1, longitude: 2 }, zoom: 12 };

describe('applyCameraTarget', () => {
  test('moves once per request id so user camera changes are not overridden', () => {
    const moves: MapCameraTarget[] = [];
    const apply = (next: MapCameraTarget) => moves.push(next) > 0;

    const first = applyCameraTarget(target, undefined, apply);
    const rerender = applyCameraTarget({ ...target }, first, apply);
    applyCameraTarget({ ...target, requestId: 2 }, rerender, apply);

    expect(moves.map(({ requestId }) => requestId)).toEqual([1, 2]);
  });

  test('keeps a target pending while the map cannot move', () => {
    expect(applyCameraTarget(target, 0, () => false)).toBe(0);
    expect(applyCameraTarget(undefined, 0, () => true)).toBe(0);
  });
});
