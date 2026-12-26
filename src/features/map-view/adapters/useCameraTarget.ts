import { useCallback, useEffect, useRef } from 'react';

import type { MapCameraTarget } from '../../../types/maps.js';
import { applyCameraTarget } from '../domain/applyCameraTarget.js';

/*** Move a mounted map once per new camera target. A target present at mount is expected to be part of the initial camera. The returned function retries a pending target. */
export function useCameraTarget(
  target: MapCameraTarget | undefined,
  apply: (target: MapCameraTarget) => boolean,
): () => void {
  const appliedRequestId = useRef(target?.requestId);
  const flush = useCallback(() => {
    appliedRequestId.current = applyCameraTarget(target, appliedRequestId.current, apply);
  }, [target, apply]);

  useEffect(flush, [flush]);
  return flush;
}
