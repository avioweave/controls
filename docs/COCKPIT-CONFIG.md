# Vehicle cockpit config

One file per vehicle (type) that says how the pilot sees it from the seat: where the eyes are, where they look,
how far the head may turn, what the dashboard looks like, and which on-screen controls do what. The
[cockpit designer](https://github.com/avioweave/cockpit-designer) (the dashboard builder) writes it; AvioWeave
Controls imports it, keeps it per vehicle type and shows which on-screen controls map to which bindings; the
[sim](https://github.com/avioweave/sim) uses it for the first-person view of the current vehicle.

- Format: `avioweave-vehicle-cockpit`, version 1
- JSON Schema: [`schema/vehicle-cockpit.v1.schema.json`](../schema/vehicle-cockpit.v1.schema.json), published at
  https://avioweave.github.io/controls/schema/vehicle-cockpit.v1.schema.json
- Code: `src/cockpit-config.js` (validate, defaults, binding rows, camera math). No three.js.
- Example: [`examples/light-single.cockpit.json`](examples/light-single.cockpit.json) (exported by the designer)

## Fields

```json
{
  "$schema": "https://avioweave.github.io/controls/schema/vehicle-cockpit.v1.schema.json",
  "format": "avioweave-vehicle-cockpit",
  "version": 1,
  "vehicleType": "aircraft/fixed-wing/light-single",
  "name": "Classic trainer",
  "source": { "app": "AvioWeave Cockpit Designer 0.4.2", "preset": "classic-trainer", "exported": "2026-12-29T12:00:00Z" },
  "eye": {
    "reference": "vehicle-default",
    "position": [0, 0.03, 0.05],
    "look": { "yaw": 0, "pitch": -8 },
    "fov": 60,
    "limits": { "yaw": [-150, 150], "pitch": [-60, 70], "lean": { "x": [-0.15, 0.15], "y": [-0.05, 0.1], "z": [-0.2, 0.15] } }
  },
  "panel": { "width": 812.8, "height": 254, "distance": 700, "eyeAbove": 180, "tilt": 0, "units": "in" },
  "instruments": [
    { "id": "g7", "type": "switches", "title": "Switches", "rect": { "x": 10, "y": 180, "w": 300, "h": 60 },
      "reads": ["master", "beacon"],
      "controls": [{ "id": "master", "label": "MASTER switch", "kind": "switch", "field": "master", "action": "electrical.battery" }] }
  ],
  "devices": [{ "id": "d1", "device": "yoke", "deviceClass": "yoke", "rect": { "x": 300, "y": 120, "w": 230, "h": 120 } }],
  "layout": { "format": "avioweave-cockpit-layout", "version": 3, "...": "the designer's own layout" }
}
```

### Frame and units

- Meters and degrees for the eye; millimeters for the panel (whatever `units` the designer displayed).
- Vehicle frame: **x = pilot's right, y = up, z = toward the tail** (forward is -z), the same as three.js and the
  AvioWeave cockpit 3D parts.
- `eye.reference`:
  - `vehicle-default` (what the designer writes): `position` is an offset from the sim's own pilot eye point for
    that vehicle. `[0, 0, 0]` = exactly where the sim already puts the camera; `[0, 0.05, 0.1]` = 5 cm higher and
    10 cm further back. This keeps one config usable across 3D models.
  - `model-origin`: `position` is measured from the vehicle model's origin (with `eye.model` naming the model), for
    tools that know the 3D model.
- `look`: the resting view direction. `yaw` + = right, `pitch` + = up (a trainer looks ~8 degrees down to see the
  panel and the nose).
- `fov`: vertical field of view in degrees (20..120).
- `limits`: how far the head may turn (`yaw`, `pitch`, absolute degrees including `look`) and lean (`lean.x/y/z`
  meters from `position`).

### Panel, instruments and devices

- `panel`: the dashboard as built, so a sim or preview can size it: `width`, `height`, eye `distance` to the panel
  face, eye height above the panel center (`eyeAbove`), backward `tilt`.
- `instruments[]`: each gauge with its rectangle (mm from the panel's top-left), the state fields it `reads`, and its
  on-screen `controls` (knobs, buttons, switches) with the cockpit state `field` they change and the Controls
  `action` that does the same job (`null` = panel only, e.g. a heading bug knob). The designer fills `action` from
  the table below; Controls also falls back to that table when `action` is missing.
- `devices[]`: USB hardware placed on the panel (designer "device" items) with the Controls device class.
- `layout`: the designer's own layout, so the panel can be redrawn exactly.

### Field -> action table

`FIELD_ACTIONS` in `src/cockpit-config.js` (the designer carries the same table): `master` -> electrical.battery,
`alternator` -> electrical.alternator, `avionics1/2` -> electrical.avionics-1/-2, `beacon`, `navLights`, `strobe`,
`taxiLight`, `landingLight` -> lights.*, `fuelPump` -> engine.fuel-pump, `pitotHeat` -> systems.pitot-heat,
`magnetos` -> engine.magnetos, `gearHandle` -> flight.gear, `flaps` -> flight.flaps, `elevatorTrim` ->
flight.trim-pitch, `apOn` -> flight.autopilot, `annunciatorTest` -> systems.light-test, and more. Gauge controls
without a field use `<gauge type>.<control id>` (`gear-lights.handle` -> flight.gear, `autopilot.ap` ->
flight.autopilot).

## How the sim uses it

1. Controls (or the sim) reads the store's `cockpits[vehicleType]`, walking up the type tree (a config saved for
   `aircraft/fixed-wing` also covers the light single).
2. Each frame: `controls.cockpitCamera(dt)` applies the look actions (`camera.look-x/y`, the `camera.look` hat,
   `camera.recenter`) within `limits` and returns `{ reference, position, yaw, pitch, fov }`.
3. The sim places its cockpit camera at its own eye point + `position` (for `vehicle-default`), turns it by
   `yaw`/`pitch` from the vehicle's forward, and sets the field of view.
4. No config: the sim keeps its built-in cockpit camera, unchanged.

## Compatibility

Readers ignore fields they don't know. A change that old readers would misread bumps `version`; Controls then
upgrades older files when it reads them.
