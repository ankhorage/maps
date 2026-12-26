import type { MapCameraTarget } from '../../../types/maps.js';

/*** Apply a camera target that has not been applied yet and return the id of the last applied one. `apply` returns `false` while the map cannot move, which leaves the target pending. */
export function applyCameraTarget(
  target: MapCameraTarget | undefined,
  appliedRequestId: MapCameraTarget['requestId'] | undefined,
  apply: (target: MapCameraTarget) => boolean,
): MapCameraTarget['requestId'] | undefined {
  if (target === undefined || target.requestId === appliedRequestId) return appliedRequestId;
  return apply(target) ? target.requestId : appliedRequestId;
}
