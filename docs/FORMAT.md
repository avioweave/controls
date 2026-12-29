# AvioWeave Controls file formats

All files are JSON (UTF-8). Every file says what it is (`format`) and which version of it (`version`).

## The controls file (`avioweave-controls`, version 1)

What the app exports and imports, and what the store saves.

```json
{
  "format": "avioweave-controls",
  "version": 1,
  "kind": "all",
  "app": "avioweave-controls",
  "exported": "2026-12-29T12:00:00.000Z",
  "devices": {
    "yoke/294b:1900/1": { "class": "yoke", "name": "Yoke 1", "vendorId": 10571, "productId": 6400, "instance": 1,
      "label": "Left seat", "calibration": { "axis:roll": { "center": 0.02, "deadzone": 0.04, "curve": 0.2 } } }
  },
  "overrides": {
    "aircraft/fixed-wing/light-single": {
      "keyboard": { "flight.pitch": [{ "control": "key:KeyI", "value": -1 }, { "control": "key:KeyK", "value": 1 }] },
      "yoke": { "flight.flaps": null },
      "yoke/294b:1900/2": { "camera.toggle-view": [{ "control": "button:9" }] }
    }
  },
  "cockpits": { "aircraft/fixed-wing/light-single": { "format": "avioweave-vehicle-cockpit", "version": 1, "...": "..." } },
  "settings": { "vehicle": "aircraft/fixed-wing/light-single" }
}
```

- `kind`: `all` (everything), `vehicle` (one vehicle type: `scope.vehicle`; its overrides for every device and its
  cockpit config), `device` (one controller: `scope.device` = a device id or a class, `scope.class`; its overrides
  in every vehicle type, the class-wide ones too when it is a device id, and its calibration).
- `overrides[vehicleType][deviceKey][actionId]` = a list of inputs, `[]` for "nothing", or `null` for "unbind the
  inherited default". A device key without `/` is a device class (applies to every device of that class); with `/`
  it is one device id. Only what the user changed is stored; everything else comes from the catalog defaults, so
  improved defaults reach everyone who didn't change that action.
- `devices[id]`: what the app last knew about a device, its label and its calibration per control.

Importing: `merge` (default) puts the file's entries over the same entries (per action, per calibrated control);
`replace` clears the file's scope first (everything, that vehicle type, or that device) and then fills it.
A device file can be applied to another unit (`targetDevice`), e.g. a second identical yoke.

### Inputs

| Field | Meaning |
| --- | --- |
| `control` | `key:KeyW`, `axis:roll`, `button:3`, `hat:0`, `hat:0:up`, `switch:BAT`, `select:magneto`, `encoder:inner`, `wheel:up` |
| `mode` | optional; see the table in DESIGN.md (`push`, `rate`, `toggle`, `follow`, `next`, `prev`, `set`, `map`, `zones`, `threshold`, ...) |
| `value` | `push`: where a key pushes the axis (-1 / +1). `rate`: units per second (or per encoder click). `step`: count per press. `set`: the position. `select` + `hold`: which position counts as pressed. |
| `invert` | flip the control first |
| `range` | `full` (default), `upper`, `lower`: use half of an axis (one stick for gas and brake) |
| `modifiers` | controls that must be held: `["key:AltLeft"]`, or `["keyboard/key:ShiftLeft"]` from another device |
| `positions` | `map` mode: selector position -> action position (`{"OFF": "off", "BOTH": "both"}`), or `next` / `prev` |
| `threshold` | `threshold` mode: where an axis counts as pressed (default 0.5) |
| `wrap` | `next` / `prev` go round from the last position to the first |
| `repeat` | `false` stops the auto-repeat of a held step key |
| `share` | `true` on every input of a control that deliberately drives several actions (no conflict warning) |

### Calibration

`{ "min", "max", "center", "deadzone", "curve", "invert", "saturation" }`, normalized units: centered controls
-1..1, unit controls 0..1. `curve` -0.95..0.95 (positive = gentler near rest), `saturation` 0.1..1 (full output
already at that much travel), `deadzone` 0..0.9.

### Versions and migration

`version` goes up only for changes old readers can't understand. Readers upgrade older files one step at a time
(`MIGRATIONS` in `src/format.js`) and refuse newer ones with "update the app". Version 0 was the pre-release draft
(`bindings: [{ vehicle, device, action, inputs }]`, `calibration: { deviceId: {...} }`); it upgrades to 1.

### Share links

`https://avioweave.github.io/controls/#preset=<text>`: `z` + base64url of the deflate-raw compressed file (or `j` +
plain base64url where the browser has no CompressionStream). Opening one shows what it would change before
anything is applied.

## Actions file (`avioweave-controls-actions`, version 1)

`catalog/actions/<domain>.json`:

```json
{ "format": "avioweave-controls-actions", "version": 1, "domain": "flight", "label": "Flight controls", "help": "...",
  "actions": [
    { "id": "flight.pitch", "type": "axis", "label": "Pitch", "help": "Pull back = nose up (+1).", "deadzone": 0.03, "curve": 0.2 },
    { "id": "flight.throttle", "type": "half-axis", "label": "Throttle", "spring": false },
    { "id": "flight.flaps", "type": "switch", "label": "Flaps", "positions": [0, 10, 20, 30] }
  ] }
```

Fields: `id`, `type`, `label`, `help`, `spring` (axes; default true), `initial`, `positions` (switch), `deadzone`,
`curve`.

## Vehicle type file (`avioweave-vehicle-type`, version 1)

`catalog/vehicles/<id>.json`, the path is the id:

```json
{
  "format": "avioweave-vehicle-type", "version": 1,
  "id": "aircraft/fixed-wing/light-single", "parent": "aircraft/fixed-wing",
  "name": "Light single (four-seat trainer)", "description": "...",
  "domains": [], "exclude": [], "include": [],
  "sim": { "kinds": ["plane"] },
  "cockpit": { "designerPresets": ["classic-trainer", "glass-trainer"] },
  "bindings": {
    "keyboard": { "flight.gear": null, "flight.mixture": [{ "control": "key:Digit3", "value": -0.5 }, { "control": "key:Digit4", "value": 0.5 }] },
    "throttle-quadrant": { "flight.prop": [{ "control": "axis:lever-2" }], "flight.mixture": [{ "control": "axis:lever-3" }] }
  }
}
```

## Vehicle cockpit config (`avioweave-vehicle-cockpit`, version 1)

Shared with the cockpit designer and the sim: [COCKPIT-CONFIG.md](COCKPIT-CONFIG.md), JSON Schema
`schema/vehicle-cockpit.v1.schema.json` (https://avioweave.github.io/controls/schema/vehicle-cockpit.v1.schema.json).
