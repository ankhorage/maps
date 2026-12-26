# Public API

## defineMapsAdapter

Kind: `function`
Module: `src/features/map-view/defineMapsAdapter.ts`
Source: `src/features/map-view/defineMapsAdapter.ts:4:1`

Define one platform implementation against the canonical Maps adapter contract.

### Signatures

- `(adapter: MapsAdapter<TElement>) => MapsAdapter<TElement>`
  - adapter: `MapsAdapter<TElement>`
  - returns: `MapsAdapter<TElement>`

## MapCamera

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bearing | property | `number` | no |  |
| center | property | `MapCoordinate` | yes |  |
| pitch | property | `number` | no |  |
| zoom | property | `number` | no |  |

## MapCameraChangeEvent

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:89:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| camera | property | `MapCamera` | yes |  |

## MapCameraTarget

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| center | property | `MapCoordinate` | yes |  |
| requestId | property | `string \| number` | yes |  |
| zoom | property | `number` | yes |  |

## MapCoordinate

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| latitude | property | `number` | yes |  |
| longitude | property | `number` | yes |  |

## MapDimension

Kind: `unknown`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:97:1`

## MapFillStyle

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:42:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `string` | yes |  |
| opacity | property | `number` | no |  |

## MapLineStyle

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:53:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `string` | yes |  |
| opacity | property | `number` | no |  |
| width | property | `number` | no |  |

## MapMarker

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| appearance | property | `MapMarkerAppearance` | no |  |
| coordinate | property | `MapCoordinate` | yes |  |
| description | property | `string` | no |  |
| id | property | `string` | yes |  |
| title | property | `string` | no |  |

## MapMarkerAnchor

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:74:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## MapMarkerAppearance

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:65:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| anchor | property | `MapMarkerAnchor` | no |  |
| imageUri | property | `string` | yes |  |
| selectedImageUri | property | `string` | yes |  |

## MapMarkerPressEvent

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:93:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| marker | property | `MapMarker` | yes |  |

## MapNativeConfiguration

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:111:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| markerImages | property | `Readonly<Record<string, SharedRefType<"image", Record<never, never>>>>` | yes |  |

## MapPolygon

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| coordinates | property | `readonly MapCoordinate[]` | yes |  |
| fill | property | `MapFillStyle` | yes |  |
| id | property | `string` | yes |  |
| line | property | `MapLineStyle` | no |  |

## MapPolyline

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:34:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| coordinates | property | `readonly MapCoordinate[]` | yes |  |
| id | property | `string` | yes |  |
| line | property | `MapLineStyle` | yes |  |

## MapsAdapter

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:152:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| MapView | property | `MapViewComponent<TElement>` | yes |  |
| platform | property | `MapsPlatform` | yes |  |

## MapsPlatform

Kind: `unknown`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:148:1`

## MapView

Kind: `function`
Module: `src/features/map-view/MapView.ts`
Source: `src/features/map-view/MapView.ts:4:1`

Reject rendering when the host did not select a browser or React Native package condition.

### Signatures

- `(_props: MapViewProps) => never`
  - _props: `MapViewProps`
  - returns: `never`

## MapViewComponent

Kind: `unknown`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:150:1`

## MapViewProps

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:121:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cameraTarget | property | `MapCameraTarget` | no |  |
| initialCamera | property | `MapCamera` | no |  |
| interactive | property | `boolean` | no |  |
| markers | property | `readonly MapMarker[]` | no |  |
| native | property | `MapNativeConfiguration` | no |  |
| onCameraChange | property | `(event: MapCameraChangeEvent) => void` | no |  |
| onMarkerPress | property | `(event: MapMarkerPressEvent) => void` | no |  |
| polygons | property | `readonly MapPolygon[]` | no |  |
| polylines | property | `readonly MapPolyline[]` | no |  |
| selectedMarkerId | property | `string` | no |  |
| style | property | `MapViewStyle` | no |  |
| web | property | `MapWebConfiguration` | no |  |

## MapViewStyle

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:99:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| flex | property | `number` | no |  |
| height | property | `MapDimension` | no |  |
| width | property | `MapDimension` | no |  |

## MapWebConfiguration

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:105:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| styleUrl | property | `string` | yes |  |
| workerUrl | property | `string` | yes |  |
