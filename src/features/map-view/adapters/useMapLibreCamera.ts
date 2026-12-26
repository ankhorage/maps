import { useCallback, useRef, useState } from 'react';
import type { MapRef } from 'react-map-gl/maplibre';

import type { MapCamera, MapCameraTarget } from '../../../types/maps.js';
import { toMapLibreViewState } from './toMapLibreViewState.js';
import { useCameraTarget } from './useCameraTarget.js';

/*** Bind the portable initial camera and camera target to a MapLibre map. */
export function useMapLibreCamera(
  initialCamera: MapCamera | undefined,
  cameraTarget: MapCameraTarget | undefined,
) {
  const mapRef = useRef<MapRef>(null);
  const [initialViewState] = useState(() => toMapLibreViewState(cameraTarget ?? initialCamera));
  const moveCamera = useCallback((target: MapCameraTarget) => {
    if (mapRef.current === null) return false;
    mapRef.current.easeTo({
      center: [target.center.longitude, target.center.latitude],
      zoom: target.zoom,
    });
    return true;
  }, []);
  const onLoad = useCameraTarget(cameraTarget, moveCamera);

  return {
    ref: mapRef,
    onLoad,
    ...(initialViewState === undefined ? {} : { initialViewState }),
  };
}
