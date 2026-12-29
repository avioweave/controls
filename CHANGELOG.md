# Changelog

## 0.1.1

- Rail: A/D and the arrow keys also pick the way at the next switch (as in the AvioWeave Sim), beside Q/E.

## 0.1.0

First release.

- Web app: vehicle type picker, bindings per vehicle type and per device or device kind, press-to-bind capture,
  conflicts with plain-language fixes, live monitor, calibration wizard, cockpit tab, import/export (everything, one
  vehicle type, one controller, one kind of controller; download, copy, save to folder, share link), autosave,
  `?mock=1` pretend devices.
- Catalog: 113 actions in 13 groups, 31 vehicle types in a tree with defaults for keyboard, mouse, game controller,
  yoke, rudder pedals, HOTAS, throttle quadrant, lever box, knob and panels.
- Devices: every AvioWeave device library (vendored, pinned), unknown joysticks through the USB tester helpers,
  standard game controllers, keyboard, mouse; outputs back to panels.
- Library for sims: `createControls()`, `setVehicle()`, `poll()`, `pressed()`, `cockpitCamera()`, `setOutputs()`.
- Formats: `avioweave-controls` version 1 (with migration from the draft shape), `avioweave-vehicle-cockpit`
  version 1 with a JSON Schema.
