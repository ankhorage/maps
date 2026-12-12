---
'@ankhorage/maps': minor
---

Add `MapViewProps.interactive` to render non-interactive maps that suppress user camera gestures and marker interaction. The flag can change after mount on every platform without remounting the map. Apple Maps camera gestures are suppressed through React Native `pointerEvents`, which has not been verified on iOS hardware.
