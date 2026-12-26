import type { MapCamera } from '../../../types/maps.js';

/*** Normalize an Expo Maps camera event into the portable map camera contract. */
export function fromExpoCamera(event: {
  readonly coordinates: {
    readonly latitude?: number;
    readonly longitude?: number;
  };
  readonly zoom: number;
  readonly bearing: number;
  readonly tilt: number;
}): MapCamera {
  return {
    center: {
      latitude: event.coordinates.latitude ?? 0,
      longitude: event.coordinates.longitude ?? 0,
    },
    zoom: event.zoom,
    bearing: event.bearing,
    pitch: event.tilt,
  };
}
