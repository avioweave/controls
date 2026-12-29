# AvioWeave Controls: design

Controls is one place to set up every input device (USB flight hardware, game controllers, keyboard, mouse) for
every kind of vehicle an AvioWeave sim offers. It is a web app for people and a small library for sims.

## Pieces

| Piece | File | What it does |
| --- | --- | --- |
| Action registry | `catalog/actions/<domain>.json` | Everything a vehicle can be told to do (pitch, flaps, horn, translate-z), grouped by domain, each with a type and a default dead zone and curve. |
| Vehicle-type tree | `catalog/vehicles/<id>.json` | One JSON file per type. Each names its parent, adds or removes actions, and gives primary default bindings per device class. |
| Device hub | `src/devices/` | Turns every connected device into a list of named controls and a frame of current values. Reuses the AvioWeave device libraries (vendored) for their devices; unknown devices go through the USB tester's helpers. |
| Bindings | `src/bindings.js` | Resolves which inputs drive which actions for a device and a vehicle type (inheritance + the user's overrides), and finds conflicts. |
| Engine | `src/engine.js` | Each poll: frames + bindings -> action values and events. |
| Store | `src/store.js` | The user's overrides, calibrations, cockpit configs and settings; autosaves to IndexedDB. Shared by every AvioWeave page on the site. |
| File format | `src/format.js` | Versioned JSON export/import of everything, one vehicle type, or one controller; migration; share links. |
| Cockpit config | `src/cockpit-config.js` | The shared per-vehicle cockpit file from the dashboard builder: eye point, field of view, head limits, panel, which on-screen controls map to which actions. |
| App | `index.html`, `app/` | Bind by pressing, live input monitor, calibration wizard, vehicle picker, conflicts, reset, import/export. |

No three.js, no build step. Plain ES modules; the catalog JSON is bundled into `src/generated/catalog-data.js` by
`npm run catalog` (a test fails when the bundle is stale) so the library loads the same data in browsers and Node.

## Actions

An action id is `domain.name` (`flight.pitch`, `rail.reverser`). Types:

| Type | Value | Typical inputs |
| --- | --- | --- |
| `axis` | -1 .. 1 | stick, yoke, twist, keys pushing to -1 / +1 |
| `half-axis` | 0 .. 1 | throttle lever, toe brake, trigger, keys raising/lowering at a rate |
| `button` | true while held | button, key, hat direction, an axis past a threshold |
| `toggle` | true / false, flips | press to flip, or a two-position switch it follows |
| `momentary` | an event per press | "next camera", "copy location" |
| `step` | a count per poll (+1 / -1) | zoom in/out keys with auto-repeat, encoder clicks |
| `switch` | one of `positions` | flaps detents, gear up/down, reverser, throttle notches: next/prev, set, a selector, or zones of a lever |
| `hat` | eight directions or center | a hat switch |

Axis and half-axis actions spring back to rest unless `"spring": false` (throttle, trim, train brakes hold their
value). Held actions follow the last moved input, so a keyboard nudge and a lever both work. Spring actions take the
input with the biggest deflection.

Domains: flight, rotor, engine, systems (electrical and lights), ground, rail, water, space, camera, freeview, comms,
common, ui. A new domain is a new file in `catalog/actions/`.

## Vehicle types

```
base                                    camera, ui, comms, common
├── free-view                           the sim's map camera
├── aircraft                            flight, engine, systems
│   ├── fixed-wing                      + flaps keys, gear
│   │   ├── light-single                classic four-seat trainer (sim: plane)
│   │   ├── fighter-jet                 two throttles, speed brake, afterburner
│   │   └── airliner                    two throttles, reversers, spoilers
│   ├── rotorcraft                      + rotor: collective
│   │   ├── helicopter
│   │   ├── tilt-rotor                  + nacelle tilt
│   │   └── quadcopter                  gamepad "mode 2"
│   ├── lighter-than-air
│   │   ├── blimp
│   │   └── balloon
│   ├── paraglider
│   └── sleigh                          the sim's holiday sleigh (sim: santa)
├── ground                              steer, pedals, shift, horn
│   ├── car                             (sim: car)
│   └── truck
├── rail                                notches, train + locomotive brakes, reverser, horn, bell, switches
│   └── locomotive
│       ├── diesel                      (sim: train)
│       └── steam                       regulator and cut-off instead of notches
├── water                               throttle ahead/astern, rudder
│   ├── boat
│   │   ├── canoe                       (sim: canoe)
│   │   └── steamboat                   stage, calliope, bell (sim: steamboat)
│   └── submarine                       + dive
└── space
    └── spaceship                       six degrees of freedom
```

Each type file lists `domains` it adds, `exclude` / `include` to remove or bring back single actions, and
`bindings`: `{ deviceClass: { actionId: [inputs] | null } }`. `null` unbinds an inherited default (the light single
has fixed gear, so `G` is free). Types also say which sim vehicles (`sim.kinds`, `sim.modes`) and which cockpit
designer presets (`cockpit.designerPresets`) they cover.

**Adding a vehicle type = adding one JSON file** under `catalog/vehicles/` whose path is its id, then
`npm run catalog`. It inherits everything from its parent and only says what differs. Apps can also register types
at run time (`createCatalog({ extraVehicles })`).

### Primary defaults ("what makes sense")

Defaults are per device class, so whatever is plugged in gets sensible bindings at once and combinations just work:
keyboard only, a game controller, yoke + pedals + throttle quadrant (or the lever box), a HOTAS, panels. The tests
check that no default in any of the 30 types conflicts on any of the 15 device classes, and that every sim vehicle
can be driven from the keyboard alone. The keyboard defaults copy the sim's existing keys, so nothing changes for
someone who never opens Controls. The README lists the defaults per vehicle type.

## Devices

A device is `{ id, class, name, vendorId, productId, serial?, instance, controls, read() }`.

- **id** = `class/vvvv:pppp/instance-or-serial`, e.g. `yoke/294b:1900/2`. WebHID gives no serial numbers, so two
  identical devices are numbered in the order they open (the libraries' own rule); each library's Identify (lights,
  panel digits) tells them apart. A device with a serial (the instrument panel) keeps it.
- **classes** with defaults: keyboard, mouse, gamepad (standard mapping), yoke, rudder-pedals, hotas-stick,
  hotas-throttle, throttle-quadrant, power-levers, knob, multi-panel, radio-panel, switch-panel, instrument-panel,
  generic-hid.
- **controls** are `kind:name`: `key:KeyW`, `axis:roll`, `button:3`, `hat:0` (or `hat:0:up` as a button),
  `switch:BAT`, `select:magneto`, `encoder:inner`, `wheel:up`. Axes are `centered` (-1..1) or `unit` (0..1).
- **Reuse, not reimplementation.** Each AvioWeave device library is vendored unchanged in `vendor/` (pinned by
  `npm run sync-vendor`, commit in each `VERSION.md`). Adapters in `src/devices/families.js` only call the finder
  class (`connect`, `reconnect`, events) and read each device's `state` / `values` / events. Outputs go back through
  the same libraries (`setGear`, `setLights`, `setGearLights`, `setDisplay`, `setWindows`).
- **Unknown devices**: game controllers through the Gamepad API (standard mapping -> class `gamepad`, others ->
  `generic-hid` with numbered axes/buttons and a hat read from a hat-style axis), and any HID joystick through WebHID
  read from its own description with the USB tester's `reportLayouts` / `decodeReport`. Devices a family library
  already opened over WebHID are skipped on the Gamepad path, so nothing counts twice.
- The private gamepad library (wireless pads with an X/D switch) is not vendored yet: it has no public release. Until
  it does, those pads work as standard game controllers through the Gamepad API.
- **Shared site rule**: every AvioWeave demo shares one origin, so the browser hands each page the devices allowed on
  any of them. Each library already opens only its own devices; the generic HID adapter reopens only devices picked
  in Controls and skips ids the families handle.

### Calibration

Per device and control: `{ min, max, center, deadzone, curve, invert, saturation }` in normalized units, applied in
that order (rescale each side of center, invert, dead zone, saturation, curve). The libraries already calibrate raw
counts; this layer fixes the rest (a lever that stops at 92 %, a stick that rests off center, a softer center).
Actions carry a default dead zone and curve, used when the user hasn't tuned that control. The wizard records rest,
both ends and the jitter at rest, like the device libraries' own wizards.

## Bindings and inheritance

An input: `{ control, mode?, value?, invert?, range?, modifiers?, positions?, threshold?, wrap?, share? }`. The mode
is inferred when left out (key on a spring axis -> `push`, key on a held axis -> `rate`, switch on a toggle ->
`follow`, selector on a switch action -> `map`, lever on a switch action -> `zones` ...). `src/bindings.js` lists
which modes each control kind may use per action type.

Resolution for one device and vehicle type, later layers win per action:

1. defaults of each type from `base` down to the vehicle type;
2. the user's overrides of each type from `base` down (so a choice made for "all aircraft" beats every aircraft
   default, and a choice for "light single" beats it), class-wide first, then for that one device id.

**Modifiers / shift layers**: `modifiers: ['key:AltLeft']` on the same device, or `keyboard/key:AltLeft` from
another device. On each control only the inputs with the most held modifiers count, so `Alt+A` (autopilot) never
also rolls left.

**Conflicts** (shown in the app, also `controls.conflicts()`):
- warning: one control (same modifiers) drives two actions. Halves of one axis (`range: upper` / `lower`), different
  hat directions and different selector positions don't clash; `share: true` on both marks a deliberate split (one
  AVIONICS switch for both buses).
- error: an input that can't drive its action (a hat on an axis, `zones` on a key, `set` without a position).
- info: a modifier key that also does something by itself.

## Runtime API

```js
import { createControls } from './vendor/avioweave-controls/src/index.js';
const controls = await createControls();                  // saved profile + every device family
controls.setVehicle({ kind: 'plane' });                   // or 'rail/locomotive/diesel'
const { values, events } = controls.poll();               // once per frame
values['flight.pitch'];  controls.pressed('camera.toggle-view');
controls.on('action', ({ action, type, value }) => {});
controls.setOutputs({ 'gear.lights': { left: 'green', nose: 'green', right: 'green' },
  annunciators: { 'LOW VOLTS': true }, 'autopilot.display': { top: 3500, bottom: -500 },
  'radio.display': { topActive: '118.00', topStandby: '121.50' } });
const cam = controls.cockpitCamera(dt);                    // from the vehicle's cockpit config, or null
```

Outputs (each device takes what it understands): `gear.lights` (throttle quadrant, switch panel),
`annunciators` (throttle quadrant light names), `autopilot.display` and `autopilot.leds` (multi panel),
`radio.display` (radio panel).

## Cockpit view

See [COCKPIT-CONFIG.md](COCKPIT-CONFIG.md). The cockpit designer exports a vehicle cockpit config; Controls imports
it into the store (per vehicle type), shows which on-screen controls map to which bindings, and the sim reads it for
the first-person camera of the current vehicle, falling back to its own camera when there is none.

## Storage and sharing

The whole profile autosaves to IndexedDB (`avioweave-controls` / `profiles` / `default`), falling back to
localStorage. Export/import: everything, one vehicle type, or one controller, as a versioned file (download, upload,
copy/paste, "save to folder" with the File System Access API so a USB stick works, with a download fallback), or a
share link (`#preset=` + deflated base64url). See [FORMAT.md](FORMAT.md).

## Limits (v0.1.0)

- Only Chromium has WebHID/WebUSB. Firefox and Safari get keyboard, mouse and game controllers.
- The family libraries' Gamepad API fallbacks aren't used: over the Gamepad API those devices appear as generic
  controllers.
- Held axes on two devices at once start from whichever device is listed first, then follow the last one moved.
- No force feedback (none of the devices can do it).
