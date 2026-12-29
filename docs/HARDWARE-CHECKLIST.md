# Hardware checklist for Lewis

The headless tests drive every device family through **its own library's pretend device** (the same mocks each
library tests with) and a fake Gamepad API controller. None of that proves real hardware. Please try these with
the real units in Chrome on the Mac, at https://avioweave.github.io/controls/ (Cmd+Shift+R first; the Help tab and
the status line say "AvioWeave Controls 0.1.1 ready" or later).

Exercised in tests through library fakes (not real hardware yet): yoke (two at once), rudder pedals, HOTAS stick and
throttle, throttle quadrant, lever box (power levers), knob (WebUSB), multi panel, radio panel, switch panel,
instrument panel, an unknown HID joystick (USB tester mock), a standard game controller (fake Gamepad API), keyboard.

## 1. Yoke
- [ ] Add device > Yoke, pick it. The card "Yoke 1" appears and its little bars move when you turn and push.
- [ ] Vehicle "Light single": Bindings shows Pitch = "Yoke 1: axis pitch". Live tab: pull back -> Pitch goes to +1.00;
      turn right -> Roll +1.00.
- [ ] Flip BAT, NAV, BCN on the yoke's switch panel: Live shows Battery master / Navigation lights / Beacon "on".
- [ ] Turn the key through R, L, BOTH: "Magnetos / ignition key" follows.
- [ ] Left rocker up/down changes Elevator trim; right rocker down/up steps Flaps 0 -> 10 -> 20 -> 30 and back.
- [ ] Calibrate (on the yoke card) > Roll > Start: let go, turn fully left, fully right. It moves on by itself and
      says Done. Save. Is the calibrated bar centered when you let go?

## 2. Rudder pedals
- [ ] Add device > Rudder pedals. Push the right pedal: Yaw goes positive. Each toe brake: Left/Right brake 0 -> 1.
- [ ] Vehicle "Car": right toe brake = Accelerator, left = Brake pedal (Live tab).

## 3. Throttle quadrant
- [ ] Add device > Throttle quadrant. Light single: lever 1 = Throttle, lever 2 = Propeller, lever 3 = Mixture.
- [ ] Flaps paddle down/up steps Flaps; gear lever up/down -> "Landing gear" on the Airliner type (the light single
      has fixed gear).
- [ ] Trim wheel clicks move Elevator trim a little per click.
- [ ] Vehicle "Diesel locomotive": lever 1 picks throttle notches 0-8 as you push it; lever 2 = train brake.
- [ ] Identify on the card lights the quadrant (so two identical units can be told apart).

## 4. HOTAS
- [ ] Add device > HOTAS twice (stick, then throttle). Fighter jet: twist = Yaw, left/right levers = Throttle 1/2,
      button 1 on the throttle = Afterburner, POV hat = Look (hat).
- [ ] Spaceship: thumb stick on the stick translates left/right/up/down.

## 5. Panels and knob
- [ ] Switch panel: flip each switch, the Live tab follows (BAT, ALT, AVIONICS, lights); gear lever = Landing gear.
- [ ] Multi panel: AP button toggles Autopilot; flaps lever steps Flaps; trim wheel moves Elevator trim.
- [ ] Radio panel: top swap button = Swap active/standby frequency.
- [ ] Knob: outer knob = Zoom in/out, inner knob = Elevator trim, push = Recenter view.
- [ ] Instrument panel: connects and lists its buttons and knobs (no default bindings yet).

## 6. Binding, import/export
- [ ] Bind any action by pressing a button on a device, then Export > One controller > Download file. Reset that
      device, Import the file: the binding is back.
- [ ] Export > Save to folder: pick the USB stick; the file lands there.
- [ ] Cockpit tab: import a cockpit config from the cockpit designer (Export > Pilot view > Download cockpit config).

## 7. In the sim
- [ ] Open https://avioweave.github.io/sim/ in the same browser after setting bindings here: the plane flies with the
      yoke/pedals/quadrant without touching the sim's settings; press C for the cockpit view: with a cockpit config
      imported, the view looks 8 degrees down and the hat looks around.

Report anything that doesn't match with the Copy report text from the device's own demo page if a device misbehaves.
