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
Source: `src/types/maps.ts:53:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| camera | property | `MapCamera` | yes |  |

## MapCameraTarget

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:47:1`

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
Source: `src/types/maps.ts:61:1`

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
Source: `src/types/maps.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## MapMarkerAppearance

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| anchor | property | `MapMarkerAnchor` | no |  |
| imageUri | property | `string` | yes |  |
| selectedImageUri | property | `string` | yes |  |

## MapMarkerPressEvent

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:57:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| marker | property | `MapMarker` | yes |  |

## MapNativeConfiguration

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:75:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| markerImages | property | `Readonly<Record<string, SharedRefType<"image", Record<never, never>>>>` | yes |  |

## MapsAdapter

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:114:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| MapView | property | `MapViewComponent<TElement>` | yes |  |
| platform | property | `MapsPlatform` | yes |  |

## MapsPlatform

Kind: `unknown`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:110:1`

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
Source: `src/types/maps.ts:112:1`

## MapViewProps

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:85:1`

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
| selectedMarkerId | property | `string` | no |  |
| style | property | `MapViewStyle` | no |  |
| web | property | `MapWebConfiguration` | no |  |

## MapViewStyle

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:63:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| flex | property | `number` | no |  |
| height | property | `MapDimension` | no |  |
| width | property | `MapDimension` | no |  |

## MapWebConfiguration

Kind: `type`
Module: `src/types/maps.ts`
Source: `src/types/maps.ts:69:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| styleUrl | property | `string` | yes |  |
| workerUrl | property | `string` | yes |  |
