<a href="https://avioweave.github.io/"><img src="https://avioweave.github.io/brand/avioweave-icon-rounded.svg" width="32" height="32" alt="AvioWeave" align="left"></a>

# AvioWeave Controls

<img src="icon.svg" width="72" height="72" alt="icon" align="right">


![AvioWeave Controls: Bindings for every vehicle. A flight yoke, a joystick, a keyboard and a game controller on a dark desk lit in blue.](docs/social-preview-640.jpg)

Set up every controller you fly with, once, for every kind of vehicle: USB yokes, rudder pedals, throttle
quadrants, HOTAS, lever boxes, knobs, autopilot/radio/switch panels, game controllers, any other joystick, and the
keyboard and mouse. Pick a vehicle type (light single, fighter jet, helicopter, car, diesel locomotive, steamboat,
spaceship...), see what every key, button and axis does, change it by pressing the control you want, and take your
setup with you as a file.

**Open it:** https://avioweave.github.io/controls/ (Chrome or Edge on a computer for USB devices; the keyboard and
game controllers work in any modern browser). Add `?mock=1` to try it with pretend devices.

The [AvioWeave Sim](https://avioweave.github.io/sim/) (v0.3.2 and later) reads the same saved setup, so whatever you
bind here is what the sim uses. Part of the AvioWeave family.

**See the family together:** [AvioWeave Sim](https://github.com/avioweave/sim) is a browser sim where you drive
and fly a real county (Warren County, Virginia). Live demo: https://avioweave.github.io/sim/

All AvioWeave libraries: https://github.com/avioweave

## What you can do

![The Bindings tab for the light single: pitch, roll, yaw, throttle, mixture, propeller, flaps and trim, each with its keyboard and game controller inputs as chips, a Bind button per action, and the devices list on the left.](docs/screenshot-bindings.jpg)

- **Bindings per vehicle type.** Every vehicle type starts with a set of defaults that make sense for it (W/S pitch in
  a plane, accelerate/brake in a car, throttle notches in a locomotive), for the keyboard, a game controller, a yoke
  with pedals and a throttle quadrant, and a HOTAS. Change any of it for one vehicle type, or for a whole family
  ("All: Aircraft") so every airplane and helicopter gets it. Children inherit from their parents.
- **Press to bind.** Click *+ bind*, then press a key, push a button or move an axis. Axes bind the way you moved them
  (moved the minus way = inverted); a pair of buttons binds as next/previous.
- **Two identical devices.** Each device is known by its USB vendor and product id plus which one it is (1, 2...), so
  two yokes can do different things. Bindings saved "for every yoke" apply to all of them; bindings for "Yoke 2" only
  to that one.
- **Calibration.** A wizard per axis: let go, move to one end, then the other; it moves on by itself. Then tune dead
  zone, curve, saturation and invert while you watch the live value.
- **Conflicts.** One key doing two things in the same vehicle is listed in plain words with a button to fix it.
- **Live monitor.** Every device's raw inputs and every action's value as you move things.
- **Import and export.** Everything, one vehicle type, one controller, or every controller of one kind, as a JSON file:
  download, copy, *Save to folder* (a USB stick, where the browser allows it), or a share link. Import shows what
  will change before anything does. Your setup is also saved in the browser automatically.
- **Cockpit view.** Import a cockpit config from the
  [cockpit designer](https://avioweave.github.io/cockpit-designer/) (*Export* > *Pilot view*): it says where the pilot's
  eyes are, where they look and how far the head turns. Controls shows which on-screen switch is worked by which of
  your controls, and the sim uses it for the cockpit camera of that vehicle.

## Vehicle types

Each type is one JSON file in [catalog/vehicles/](catalog/vehicles/); adding a vehicle type means adding one file
that names its parent (see [docs/DESIGN.md](docs/DESIGN.md)).

```
Any vehicle (base)                        camera, menus, radio, doors
  Free view (map camera)
  Aircraft                                flight controls, engine, electrical and lights
    Fixed-wing airplane
      Light single (four-seat trainer)    the sim's plane
      Fighter jet                         two throttles, afterburner, gear, speed brake
      Airliner                            four throttles, reversers, gear, speed brake
    Rotorcraft                            collective
      Helicopter, Quadcopter drone, Tilt-rotor (VTOL)
    Lighter than air: Hot-air balloon, Blimp
    Paraglider
    Holiday sleigh                        the sim's sleigh
  Ground vehicle: Car (the sim's car), Truck
  Rail vehicle
    Locomotive: Diesel (the sim's train), Steam (regulator and cut-off)
  Watercraft
    Boat: Canoe, Steamboat (the sim's boats)
    Submarine
  Spacecraft: Spaceship (six degrees of freedom)
```

## Actions

113 actions in 13 groups ([catalog/actions/](catalog/actions/)): flight (pitch, roll, yaw, throttle and throttles
1-4, mixture, prop, flaps, gear, trims, toe brakes, parking brake, speed brake, reversers, autopilot), engine
(magnetos, starter, fuel pump, carb heat, afterburner), systems (battery, alternator, avionics, lights, pitot heat,
de-ice), rotor (collective, nacelles), ground (steer, accelerate, brake, handbrake, gear shift, reverse, horn,
headlights), rail (throttle notches, regulator, cut-off, train and locomotive brakes, emergency brake, reverser,
horn, bell, sander, switch select and throw), water (throttle, rudder, whistle, bell, landing stage, calliope, dive),
space (rotate and translate on three axes, throttle, boost, flight assist, dock), camera (look, zoom, next camera,
recenter, look behind), free view, radio (push-to-talk, swap frequency) and menus.

## Default keys (short version)

The full table for every vehicle type and device is [docs/DEFAULTS.md](docs/DEFAULTS.md).

| Vehicle | Keyboard |
| --- | --- |
| Every vehicle | C next camera, Esc menu, M map, H hide HUD, N night, K weather, J fog, Y copy location, F3 debug, numpad look around (5 recenter), = / - zoom, Z push-to-talk, O doors |
| Light single | W/S or arrows pitch (W = nose down), A/D roll, Q/E rudder, Shift/Ctrl or R/F throttle, Space brakes, F6/F7 or [ ] flaps, Home/End trim, 1/2 prop, 3/4 mixture, Alt+A autopilot |
| Fighter jet | as the light single, plus G gear, B/V speed brake, Tab afterburner |
| Helicopter | as above, Shift/Ctrl collective |
| Car | W accelerate, S brake, A/D steer, Space handbrake, X reverse, Q/E gear down/up, T snap to road |
| Diesel locomotive | W/S throttle notch up/down, ; ' train brake, [ ] locomotive brake, Space emergency brake, X reverser, V horn, B bell, A/D (or Q/E) pick the way at the next switch, F throw it |
| Steamboat | W/S telegraph, A/D rudder, Space whistle, B bell, L landing stage, O calliope |
| Spaceship | W/S pitch, Q/E roll, arrows yaw, A/D slide, R/F up/down, Shift/Ctrl forward/back, Tab boost |

Game controllers (standard mapping): left stick flies or steers, triggers are throttle (or accelerate/brake),
bumpers rudder or gear shift, A brakes or horn. Yokes, pedals, quadrants, HOTAS and panels get the obvious mapping
(yoke BAT switch = battery, quadrant lever 1/2/3 = throttle/prop/mixture, pedals = rudder and toe brakes...).

## Devices

Each USB family is read by its own AvioWeave library, vendored here as a pinned, unchanged copy in `vendor/`
(see `vendor/*/VERSION.md`); Controls never parses USB reports itself.

| Device | Library |
| --- | --- |
| Yoke (with its switch panel and magneto key) | [avioweave/yoke](https://github.com/avioweave/yoke) |
| Rudder pedals | [avioweave/rudder-pedals](https://github.com/avioweave/rudder-pedals) |
| HOTAS stick and throttle | [avioweave/hotas](https://github.com/avioweave/hotas) |
| Throttle quadrant | [avioweave/throttle-quadrant](https://github.com/avioweave/throttle-quadrant) |
| Lever box (power levers) | [avioweave/power-levers](https://github.com/avioweave/power-levers) |
| Knob | [avioweave/knob](https://github.com/avioweave/knob) |
| Multi (autopilot) panel, radio panel, switch panel | [multi-panel](https://github.com/avioweave/multi-panel), [radio-panel](https://github.com/avioweave/radio-panel), [switch-panel](https://github.com/avioweave/switch-panel) |
| Instrument panel | [avioweave/instrument-panel](https://github.com/avioweave/instrument-panel) |
| Any other joystick or game controller | [avioweave/usb-tester](https://github.com/avioweave/usb-tester) helpers (raw HID axes and buttons, Gamepad API) |
| Keyboard, mouse | built in |

Panel lights and displays (gear lights, autopilot readouts) are sent back to the devices through the same libraries.

## For sims: the library

Plain ES modules, no build step, no three.js. Copy `src/` and `vendor/` (keep them side by side) and:

```js
import { createControls } from './vendor/avioweave-controls/src/index.js';

const controls = await createControls();              // loads the saved setup, starts reading devices
controls.setVehicle('aircraft/fixed-wing/light-single'); // or { kind: 'plane' } with the sim's vehicle names

function frame(dt) {
  const { values, events } = controls.poll(dt);       // values: { 'flight.pitch': -0.3, 'flight.flaps': 10, ... }
  if (controls.pressed('camera.toggle-view')) nextCamera();
  const view = controls.cockpitCamera(dt);           // eye offset, look angles, FOV from the cockpit config, or null
  controls.setOutputs({ 'gear.lights': { left: 'green', nose: 'green', right: 'green' } });
}
```

The saved setup lives in the browser (IndexedDB, falling back to localStorage) under the site's origin, so every
AvioWeave page on avioweave.github.io shares it. Details: [docs/DESIGN.md](docs/DESIGN.md).

## File formats

- **Controls file** (`*.controls.json`, format `avioweave-controls`, version 1): bindings that differ from the
  defaults, per vehicle type and per device or device kind, plus calibration, cockpit configs and settings.
  Older versions are migrated on import. [docs/FORMAT.md](docs/FORMAT.md)
- **Vehicle cockpit config** (`*.cockpit.json`, format `avioweave-vehicle-cockpit`, version 1): written by the cockpit
  designer, read by Controls and the sim. [docs/COCKPIT-CONFIG.md](docs/COCKPIT-CONFIG.md), JSON Schema at
  https://avioweave.github.io/controls/schema/vehicle-cockpit.v1.schema.json, example in
  [docs/examples/](docs/examples/light-single.cockpit.json).
- **Vehicle type** and **action group** files: [docs/DESIGN.md](docs/DESIGN.md).

## Tests

```
npm test                 # unit tests: catalog, inheritance, curves, conflicts, engine, formats and migration,
                         # every device family through its library's pretend device, cockpit config
npm run test:browser     # headless Chrome (needs Playwright and a local server on port 6177): keyboard and a fake
                         # game controller, bind, export, re-import, switch vehicle types, all USB families via mocks
```

Real hardware can't be tested headless: every family has only been exercised through its library's pretend device.
[docs/HARDWARE-CHECKLIST.md](docs/HARDWARE-CHECKLIST.md) lists what to try with real units.

## Changing the catalog

Edit or add JSON in `catalog/`, then `npm run catalog` (bundles it into `src/generated/catalog-data.js` so browsers and
Node load it the same way) and `npm run defaults-doc`. The tests fail if either is stale.

## License

Code: MIT, see [LICENSE](LICENSE). The AvioWeave name and icon are covered by the logo terms in
[avioweave/brand-kit TRADEMARKS.md](https://github.com/avioweave/brand-kit/blob/main/TRADEMARKS.md), and so is the
social preview banner (`docs/social-preview*.jpg`).
