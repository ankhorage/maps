import type { ReactElement } from 'react';
import { Platform } from 'react-native';

import type { MapViewProps } from '../../../types/maps.js';
import { AppleMapView } from './AppleMapView.js';
import { GoogleMapView } from './GoogleMapView.js';

/*** Render the portable map contract through Expo Maps on iOS and Android. */
export function MapView(props: MapViewProps): ReactElement {
  if (Platform.OS === 'ios') return <AppleMapView {...props} />;
  if (Platform.OS === 'android') return <GoogleMapView {...props} />;

  throw new Error('@ankhorage/maps native MapView supports only iOS and Android.');
}
