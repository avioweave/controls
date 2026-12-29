# Default bindings

Generated from `catalog/` by `node scripts/defaults-doc.mjs` (a test keeps it current). Each vehicle type shows what
it resolves to after inheritance: its own defaults plus everything from its parents. The "from" column names the type
that set the binding. Device classes with nothing for a type are left out.

Contents: [Any vehicle](#type-base), [Aircraft](#type-aircraft), [Fixed-wing airplane](#type-aircraft-fixed-wing), [Airliner](#type-aircraft-fixed-wing-airliner), [Fighter jet](#type-aircraft-fixed-wing-fighter-jet), [Light single (four-seat trainer)](#type-aircraft-fixed-wing-light-single), [Lighter than air](#type-aircraft-lighter-than-air), [Hot-air balloon](#type-aircraft-lighter-than-air-balloon), [Blimp](#type-aircraft-lighter-than-air-blimp), [Paraglider](#type-aircraft-paraglider), [Rotorcraft](#type-aircraft-rotorcraft), [Helicopter](#type-aircraft-rotorcraft-helicopter), [Quadcopter drone](#type-aircraft-rotorcraft-quadcopter), [Tilt-rotor (VTOL)](#type-aircraft-rotorcraft-tilt-rotor), [Holiday sleigh](#type-aircraft-sleigh), [Free view (map camera)](#type-free-view), [Ground vehicle](#type-ground), [Car](#type-ground-car), [Truck](#type-ground-truck), [Rail vehicle](#type-rail), [Locomotive](#type-rail-locomotive), [Diesel locomotive](#type-rail-locomotive-diesel), [Steam locomotive](#type-rail-locomotive-steam), [Spacecraft](#type-space), [Spaceship](#type-space-spaceship), [Watercraft](#type-water), [Boat](#type-water-boat), [Canoe](#type-water-boat-canoe), [Steamboat](#type-water-boat-steamboat), [Submarine](#type-water-submarine)

<a id="type-base"></a>

## Any vehicle

`base`. The root of the tree: camera, menus and radio for every vehicle.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |

<a id="type-aircraft"></a>

## Aircraft

`aircraft` (parent `base`). Anything that flies: stick or yoke, rudder, throttle.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Throttle (all engines) | Ctrl (-0.6), Ctrl R (-0.6), F (-0.6), Shift (+0.6), Shift R (+0.6), R (+0.6) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Flaps | button 1 (next), button 2 (prev) | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Flaps | button 7 (next), button 8 (prev) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis left | aircraft |
| Elevator trim | axis dial-f | aircraft |
| Flaps | button 24 (prev), button 26 (next) | aircraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis lever-1 | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | button FLAPS_DOWN (next), button FLAPS_UP (prev) | aircraft |
| Landing gear | select gear (map) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |
| Elevator trim | axis trim | aircraft |
| Flaps | button flaps-down (next), button flaps-up (prev) | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | select flaps (map) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |
| Landing gear | select gear (map) | aircraft |

<a id="type-aircraft-fixed-wing"></a>

## Fixed-wing airplane

`aircraft/fixed-wing` (parent `aircraft`). Airplanes with wings: flaps, gear, trim.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Throttle (all engines) | Ctrl (-0.6), Ctrl R (-0.6), F (-0.6), Shift (+0.6), Shift R (+0.6), R (+0.6) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Flaps | F7 (next), ] (next), F6 (prev), [ (prev) | aircraft/fixed-wing |
| Landing gear | G (next) | aircraft/fixed-wing |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Flaps | button 1 (next), button 2 (prev) | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Flaps | button 7 (next), button 8 (prev) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis left | aircraft |
| Elevator trim | axis dial-f | aircraft |
| Flaps | button 24 (prev), button 26 (next) | aircraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis lever-1 | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | button FLAPS_DOWN (next), button FLAPS_UP (prev) | aircraft |
| Landing gear | select gear (map) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |
| Elevator trim | axis trim | aircraft |
| Flaps | button flaps-down (next), button flaps-up (prev) | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | select flaps (map) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |
| Landing gear | select gear (map) | aircraft |

<a id="type-aircraft-fixed-wing-airliner"></a>

## Airliner

`aircraft/fixed-wing/airliner` (parent `aircraft/fixed-wing`). A twin-engine jet airliner: two throttles with reversers, spoilers, autopilot, retractable gear.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Throttle (all engines) | Ctrl (-0.6), Ctrl R (-0.6), F (-0.6), Shift (+0.6), Shift R (+0.6), R (+0.6) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Flaps | F7 (next), ] (next), F6 (prev), [ (prev) | aircraft/fixed-wing |
| Landing gear | G (next) | aircraft/fixed-wing |
| Speed brake / spoilers | B (-1), V (+1) | aircraft/fixed-wing/airliner |
| Reverse thrust | F2 | aircraft/fixed-wing/airliner |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Flaps | button 1 (next), button 2 (prev) | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Flaps | button 7 (next), button 8 (prev) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis dial-f | aircraft |
| Flaps | button 24 (prev), button 26 (next) | aircraft |
| Throttle 1 | axis left | aircraft/fixed-wing/airliner |
| Throttle 2 | axis right | aircraft/fixed-wing/airliner |
| Speed brake / spoilers | axis thumb-push (upper half) | aircraft/fixed-wing/airliner |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | button FLAPS_DOWN (next), button FLAPS_UP (prev) | aircraft |
| Landing gear | select gear (map) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |
| Throttle 1 | axis lever-1 | aircraft/fixed-wing/airliner |
| Throttle 2 | axis lever-2 | aircraft/fixed-wing/airliner |
| Speed brake / spoilers | axis lever-3 | aircraft/fixed-wing/airliner |
| Reverse thrust | button LEVER1_A, button LEVER2_A | aircraft/fixed-wing/airliner |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |
| Elevator trim | axis trim | aircraft |
| Flaps | button flaps-down (next), button flaps-up (prev) | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | select flaps (map) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Landing gear | select gear (map) | aircraft |

<a id="type-aircraft-fixed-wing-fighter-jet"></a>

## Fighter jet

`aircraft/fixed-wing/fighter-jet` (parent `aircraft/fixed-wing`). A fast jet flown from a HOTAS: one or two throttles, speed brake, afterburner, retractable gear.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Throttle (all engines) | Ctrl (-0.6), Ctrl R (-0.6), F (-0.6), Shift (+0.6), Shift R (+0.6), R (+0.6) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Flaps | F7 (next), ] (next), F6 (prev), [ (prev) | aircraft/fixed-wing |
| Landing gear | G (next) | aircraft/fixed-wing |
| Speed brake / spoilers | B (-1.5), V (+1.5) | aircraft/fixed-wing/fighter-jet |
| Afterburner | Tab | aircraft/fixed-wing/fighter-jet |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Flaps | button 1 (next), button 2 (prev) | aircraft |
| Speed brake / spoilers | button 15 (rate), button 14 (rate) | aircraft/fixed-wing/fighter-jet |
| Afterburner | button 10 | aircraft/fixed-wing/fighter-jet |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Flaps | button 7 (next), button 8 (prev) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft/fixed-wing/fighter-jet |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |
| Elevator trim | button 11 (+0.25), button 13 (-0.25) | aircraft/fixed-wing/fighter-jet |
| Aileron trim | button 12 (+0.25), button 14 (-0.25) | aircraft/fixed-wing/fighter-jet |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis dial-f | aircraft |
| Flaps | button 24 (prev), button 26 (next) | aircraft |
| Throttle 1 | axis left | aircraft/fixed-wing/fighter-jet |
| Throttle 2 | axis right | aircraft/fixed-wing/fighter-jet |
| Speed brake / spoilers | axis thumb-push (upper half) | aircraft/fixed-wing/fighter-jet |
| Afterburner | button 1 | aircraft/fixed-wing/fighter-jet |
| Landing gear | button 12 (set up), button 13 (set down) | aircraft/fixed-wing/fighter-jet |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | button FLAPS_DOWN (next), button FLAPS_UP (prev) | aircraft |
| Landing gear | select gear (map) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |
| Throttle 1 | axis lever-1 | aircraft/fixed-wing/fighter-jet |
| Throttle 2 | axis lever-2 | aircraft/fixed-wing/fighter-jet |
| Speed brake / spoilers | axis lever-3 | aircraft/fixed-wing/fighter-jet |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |
| Elevator trim | axis trim | aircraft |
| Flaps | button flaps-down (next), button flaps-up (prev) | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | select flaps (map) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Landing gear | select gear (map) | aircraft |

<a id="type-aircraft-fixed-wing-light-single"></a>

## Light single (four-seat trainer)

`aircraft/fixed-wing/light-single` (parent `aircraft/fixed-wing`). A classic single-engine trainer: throttle, propeller and mixture levers, fixed gear, key magnetos.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Throttle (all engines) | Ctrl (-0.6), Ctrl R (-0.6), F (-0.6), Shift (+0.6), Shift R (+0.6), R (+0.6) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Flaps | F7 (next), ] (next), F6 (prev), [ (prev) | aircraft/fixed-wing |
| Mixture | 3 (-0.5), 4 (+0.5) | aircraft/fixed-wing/light-single |
| Propeller | 1 (-0.5), 2 (+0.5) | aircraft/fixed-wing/light-single |
| Magnetos / ignition key | Alt+M (next) | aircraft/fixed-wing/light-single |
| Carburetor heat | Alt+H | aircraft/fixed-wing/light-single |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Flaps | button 1 (next), button 2 (prev) | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Flaps | button 7 (next), button 8 (prev) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis left | aircraft |
| Elevator trim | axis dial-f | aircraft |
| Flaps | button 24 (prev), button 26 (next) | aircraft |
| Mixture | axis rty3 | aircraft/fixed-wing/light-single |
| Propeller | axis rty4 | aircraft/fixed-wing/light-single |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis lever-1 | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | button FLAPS_DOWN (next), button FLAPS_UP (prev) | aircraft |
| Landing gear | select gear (map) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |
| Propeller | axis lever-2 | aircraft/fixed-wing/light-single |
| Mixture | axis lever-3 | aircraft/fixed-wing/light-single |
| Cowl flaps | axis lever-4 (threshold) | aircraft/fixed-wing/light-single |
| Carburetor heat | axis lever-5 (threshold) | aircraft/fixed-wing/light-single |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |
| Elevator trim | axis trim | aircraft |
| Flaps | button flaps-down (next), button flaps-up (prev) | aircraft |
| Propeller | axis prop | aircraft/fixed-wing/light-single |
| Mixture | axis mixture | aircraft/fixed-wing/light-single |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Flaps | select flaps (map) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |
| Landing gear | select gear (map) | aircraft |

<a id="type-aircraft-lighter-than-air"></a>

## Lighter than air

`aircraft/lighter-than-air` (parent `aircraft`). Airships and balloons.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Throttle (all engines) | Ctrl (-0.6), Ctrl R (-0.6), F (-0.6), Shift (+0.6), Shift R (+0.6), R (+0.6) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis left | aircraft |
| Elevator trim | axis dial-f | aircraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis lever-1 | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |
| Elevator trim | axis trim | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

<a id="type-aircraft-lighter-than-air-balloon"></a>

## Hot-air balloon

`aircraft/lighter-than-air/balloon` (parent `aircraft/lighter-than-air`). Burner up, vent down; no steering.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Throttle (all engines) | Space (push) | aircraft/lighter-than-air/balloon |
| Parking brake | . | aircraft |
| Autopilot on/off | Alt+A | aircraft |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis left | aircraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis lever-1 | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

<a id="type-aircraft-lighter-than-air-blimp"></a>

## Blimp

`aircraft/lighter-than-air/blimp` (parent `aircraft/lighter-than-air`). A powered airship.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Throttle (all engines) | Ctrl (-0.6), Ctrl R (-0.6), F (-0.6), Shift (+0.6), Shift R (+0.6), R (+0.6) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis left | aircraft |
| Elevator trim | axis dial-f | aircraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis lever-1 | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |
| Elevator trim | axis trim | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

<a id="type-aircraft-paraglider"></a>

## Paraglider

`aircraft/paraglider` (parent `aircraft`). Brake toggles steer and slow the wing.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Left brake | A (push) | aircraft/paraglider |
| Right brake | D (push) | aircraft/paraglider |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis dial-f | aircraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis trim | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |

<a id="type-aircraft-rotorcraft"></a>

## Rotorcraft

`aircraft/rotorcraft` (parent `aircraft`). Helicopters and other rotor-lift aircraft: cyclic, collective, pedals.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Collective | Ctrl (-0.4), Ctrl R (-0.4), F (-0.4), Shift (+0.4), Shift R (+0.4), R (+0.4) | aircraft/rotorcraft |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Collective | button 7 (rate), button 6 (rate) | aircraft/rotorcraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis dial-f | aircraft |
| Collective | axis left | aircraft/rotorcraft |
| Rotor throttle / power | axis right | aircraft/rotorcraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |
| Collective | axis lever-1 | aircraft/rotorcraft |
| Rotor throttle / power | axis lever-2 | aircraft/rotorcraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis trim | aircraft |
| Collective | axis throttle | aircraft/rotorcraft |
| Rotor throttle / power | axis prop | aircraft/rotorcraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

<a id="type-aircraft-rotorcraft-helicopter"></a>

## Helicopter

`aircraft/rotorcraft/helicopter` (parent `aircraft/rotorcraft`). A single-rotor helicopter.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Collective | Ctrl (-0.4), Ctrl R (-0.4), F (-0.4), Shift (+0.4), Shift R (+0.4), R (+0.4) | aircraft/rotorcraft |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Collective | button 7 (rate), button 6 (rate) | aircraft/rotorcraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis dial-f | aircraft |
| Collective | axis left | aircraft/rotorcraft |
| Rotor throttle / power | axis right | aircraft/rotorcraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |
| Collective | axis lever-1 | aircraft/rotorcraft |
| Rotor throttle / power | axis lever-2 | aircraft/rotorcraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis trim | aircraft |
| Collective | axis throttle | aircraft/rotorcraft |
| Rotor throttle / power | axis prop | aircraft/rotorcraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

<a id="type-aircraft-rotorcraft-quadcopter"></a>

## Quadcopter drone

`aircraft/rotorcraft/quadcopter` (parent `aircraft/rotorcraft`). A drone flown "mode 2": left stick = power and yaw, right stick = pitch and roll.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Rotor throttle / power | Ctrl (-0.5), Ctrl R (-0.5), F (-0.5), Shift (+0.5), Shift R (+0.5), R (+0.5) | aircraft/rotorcraft/quadcopter |
| Hover hold / altitude hold | Alt+H | aircraft/rotorcraft/quadcopter |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 3 | aircraft/rotorcraft/quadcopter |
| Roll | axis 2 | aircraft/rotorcraft/quadcopter |
| Yaw (rudder) | axis 0 | aircraft/rotorcraft/quadcopter |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Rotor throttle / power | axis 1 (inverted, rate) | aircraft/rotorcraft/quadcopter |
| Hover hold / altitude hold | button 0 | aircraft/rotorcraft/quadcopter |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis dial-f | aircraft |
| Rotor throttle / power | axis right | aircraft/rotorcraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |
| Rotor throttle / power | axis lever-2 | aircraft/rotorcraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis trim | aircraft |
| Rotor throttle / power | axis prop | aircraft/rotorcraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |

<a id="type-aircraft-rotorcraft-tilt-rotor"></a>

## Tilt-rotor (VTOL)

`aircraft/rotorcraft/tilt-rotor` (parent `aircraft/rotorcraft`). Rotors that tilt from hover to forward flight.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Brakes (both) | Space | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |
| Collective | Ctrl (-0.4), Ctrl R (-0.4), F (-0.4), Shift (+0.4), Shift R (+0.4), R (+0.4) | aircraft/rotorcraft |
| Nacelle tilt | , (-0.3), . (+0.3) | aircraft/rotorcraft/tilt-rotor |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |
| Collective | button 7 (rate), button 6 (rate) | aircraft/rotorcraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis dial-f | aircraft |
| Collective | axis left | aircraft/rotorcraft |
| Rotor throttle / power | axis right | aircraft/rotorcraft |
| Nacelle tilt | axis dial-g | aircraft/rotorcraft/tilt-rotor |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |
| Collective | axis lever-1 | aircraft/rotorcraft |
| Rotor throttle / power | axis lever-2 | aircraft/rotorcraft |
| Nacelle tilt | axis lever-3 | aircraft/rotorcraft/tilt-rotor |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | axis trim | aircraft |
| Collective | axis throttle | aircraft/rotorcraft |
| Rotor throttle / power | axis prop | aircraft/rotorcraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |
| Magnetos / ignition key | select magneto (map) | aircraft |

<a id="type-aircraft-sleigh"></a>

## Holiday sleigh

`aircraft/sleigh` (parent `aircraft`). The sim's flying sleigh and reindeer.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Pitch | W (-1), Up (-1), S (+1), Down (+1) | aircraft |
| Roll | A (-1), Left (-1), D (+1), Right (+1) | aircraft |
| Yaw (rudder) | Q (-1), E (+1) | aircraft |
| Throttle (all engines) | Ctrl (-0.6), Ctrl R (-0.6), F (-0.6), Shift (+0.6), Shift R (+0.6), R (+0.6) | aircraft |
| Brakes (both) | Space | aircraft |
| Parking brake | . | aircraft |
| Elevator trim | Home (-0.25), End (+0.25) | aircraft |
| Autopilot on/off | Alt+A | aircraft |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Pitch | axis 1 | aircraft |
| Roll | axis 0 | aircraft |
| Yaw (rudder) | button 4 (-1), button 5 (+1) | aircraft |
| Throttle (all engines) | button 7 (rate), button 6 (rate) | aircraft |
| Brakes (both) | button 0 | aircraft |
| Elevator trim | button 13 (+0.25), button 12 (-0.25) | aircraft |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Look (hat) | hat 0 | aircraft |
| Elevator trim | button 6 (+0.25), button 5 (-0.25) | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 4 | aircraft |
| Next camera (chase / cockpit) | button 2 | aircraft |
| Recenter view | button 3 | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Battery master | switch BAT (follow) | aircraft |
| Avionics bus 1 | switch BUS1 (follow) | aircraft |
| Avionics bus 2 | switch BUS2 (follow) | aircraft |
| Beacon | switch BCN (follow) | aircraft |
| Landing light | switch LAND (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Yaw (rudder) | axis rudder | aircraft |
| Left brake | axis left-brake | aircraft |
| Right brake | axis right-brake | aircraft |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Pitch | axis pitch | aircraft |
| Roll | axis roll | aircraft |
| Yaw (rudder) | axis twist | aircraft |
| Look (hat) | hat 0 | aircraft |
| Radio push-to-talk | button 1 | aircraft |
| Autopilot disconnect | button 6 | aircraft |
| Look left/right | axis thumb-x | aircraft |
| Look up/down | axis thumb-y (inverted) | aircraft |
| Recenter view | button 4 | aircraft |
| Brakes (both) | button 3 | aircraft |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis left | aircraft |
| Elevator trim | axis dial-f | aircraft |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis lever-1 | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |
| Autopilot on/off | button AUTOPILOT | aircraft |
| Battery master | switch 1 (follow) | aircraft |
| Fuel pump | switch 2 (follow) | aircraft |
| Beacon | switch 3 (follow) | aircraft |
| De-ice / anti-ice | switch 4 (follow) | aircraft |
| Parking brake | switch 5 (follow) | aircraft |
| Doors / canopy | switch 6 (follow) | aircraft |
| Annunciator light test | switch 7 (press) | aircraft |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle (all engines) | axis throttle | aircraft |
| Elevator trim | axis trim | aircraft |

**Knob**

| Action | Inputs | From |
| --- | --- | --- |
| Elevator trim | encoder inner (+0.02) | aircraft |
| Zoom in/out | encoder outer (+1) | aircraft |
| Recenter view | button push | aircraft |

**Multi panel**

| Action | Inputs | From |
| --- | --- | --- |
| Autopilot on/off | button AP | aircraft |
| Elevator trim | encoder trim (+0.02) | aircraft |

**Radio panel**

| Action | Inputs | From |
| --- | --- | --- |
| Swap active/standby frequency | button top-swap | aircraft |

**Switch panel**

| Action | Inputs | From |
| --- | --- | --- |
| Battery master | switch BAT (follow) | aircraft |
| Alternator | switch ALT (follow) | aircraft |
| Avionics bus 1 | switch AVIONICS (follow) | aircraft |
| Avionics bus 2 | switch AVIONICS (follow) | aircraft |
| Fuel pump | switch FUEL (follow) | aircraft |
| De-ice / anti-ice | switch DE_ICE (follow) | aircraft |
| Pitot heat | switch PITOT (follow) | aircraft |
| Cowl flaps | switch COWL (follow) | aircraft |
| Panel lights | switch PANEL (follow) | aircraft |
| Beacon | switch BEACON (follow) | aircraft |
| Navigation lights | switch NAV (follow) | aircraft |
| Strobe lights | switch STROBE (follow) | aircraft |
| Taxi light | switch TAXI (follow) | aircraft |
| Landing light | switch LANDING (follow) | aircraft |

<a id="type-free-view"></a>

## Free view (map camera)

`free-view` (parent `base`). Flying the camera over the map, no vehicle.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Move forward/back | S (-1), Down (-1), W (+1), Up (+1) | free-view |
| Move right/left | A (-1), Left (-1), D (+1), Right (+1) | free-view |
| Turn | Q (-1), E (+1) | free-view |
| Zoom (height) | F (-1), - (-1), Num - (-1), R (+1), = (+1), Num + (+1) | free-view |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Move forward/back | axis 1 (inverted) | free-view |
| Move right/left | axis 0 | free-view |
| Turn | button 4 (-1), button 5 (+1) | free-view |
| Zoom (height) | button 7 (push), button 6 (push) | free-view |

<a id="type-ground"></a>

## Ground vehicle

`ground` (parent `base`). Road vehicles: steering wheel, pedals, gears.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Steering | A (-1), Left (-1), D (+1), Right (+1) | ground |
| Accelerator | W (+1), Up (+1) | ground |
| Brake pedal | S (+1), Down (+1) | ground |
| Handbrake | Space | ground |
| Reverse gear | X | ground |
| Horn | Alt+B | ground |
| Headlights | Alt+L | ground |
| Snap to road | T | ground |
| Gear shift up/down | E (+1), Q (-1) | ground |
| Look back | Alt+V | ground |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Steering | axis 0 | ground |
| Accelerator | button 7 | ground |
| Brake pedal | button 6 | ground |
| Handbrake | button 0 | ground |
| Reverse gear | button 2 | ground |
| Horn | button 10 | ground |
| Gear shift up/down | button 5 (+1), button 4 (-1) | ground |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Steering | axis roll | ground |
| Accelerator | axis pitch (lower half) | ground |
| Brake pedal | axis pitch (upper half) | ground |
| Horn | button 1 | ground |
| Gear shift up/down | button 6 (+1), button 5 (-1) | ground |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis right-brake | ground |
| Brake pedal | axis left-brake | ground |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Steering | axis roll | ground |
| Horn | button 1 | ground |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis left | ground |
| Brake pedal | axis right | ground |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis lever-1 | ground |
| Brake pedal | axis lever-2 | ground |
| Reverse gear | button LEVER1_A | ground |
| Headlights | switch 3 (follow) | ground |
| Handbrake | switch 5 | ground |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis throttle | ground |
| Brake pedal | axis mixture | ground |

<a id="type-ground-car"></a>

## Car

`ground/car` (parent `ground`). A car or pickup.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Steering | A (-1), Left (-1), D (+1), Right (+1) | ground |
| Accelerator | W (+1), Up (+1) | ground |
| Brake pedal | S (+1), Down (+1) | ground |
| Handbrake | Space | ground |
| Reverse gear | X | ground |
| Horn | Alt+B | ground |
| Headlights | Alt+L | ground |
| Snap to road | T | ground |
| Gear shift up/down | E (+1), Q (-1) | ground |
| Look back | Alt+V | ground |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Steering | axis 0 | ground |
| Accelerator | button 7 | ground |
| Brake pedal | button 6 | ground |
| Handbrake | button 0 | ground |
| Reverse gear | button 2 | ground |
| Horn | button 10 | ground |
| Gear shift up/down | button 5 (+1), button 4 (-1) | ground |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Steering | axis roll | ground |
| Accelerator | axis pitch (lower half) | ground |
| Brake pedal | axis pitch (upper half) | ground |
| Horn | button 1 | ground |
| Gear shift up/down | button 6 (+1), button 5 (-1) | ground |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis right-brake | ground |
| Brake pedal | axis left-brake | ground |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Steering | axis roll | ground |
| Horn | button 1 | ground |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis left | ground |
| Brake pedal | axis right | ground |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis lever-1 | ground |
| Brake pedal | axis lever-2 | ground |
| Reverse gear | button LEVER1_A | ground |
| Headlights | switch 3 (follow) | ground |
| Handbrake | switch 5 | ground |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis throttle | ground |
| Brake pedal | axis mixture | ground |

<a id="type-ground-truck"></a>

## Truck

`ground/truck` (parent `ground`). A truck, optionally towing a trailer or RV.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Steering | A (-1), Left (-1), D (+1), Right (+1) | ground |
| Accelerator | W (+1), Up (+1) | ground |
| Brake pedal | S (+1), Down (+1) | ground |
| Handbrake | Space | ground |
| Reverse gear | X | ground |
| Horn | Alt+B, Alt+H | ground/truck |
| Headlights | Alt+L | ground |
| Snap to road | T | ground |
| Gear shift up/down | E (+1), Q (-1) | ground |
| Look back | Alt+V | ground |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Steering | axis 0 | ground |
| Accelerator | button 7 | ground |
| Brake pedal | button 6 | ground |
| Handbrake | button 0 | ground |
| Reverse gear | button 2 | ground |
| Horn | button 10 | ground |
| Gear shift up/down | button 5 (+1), button 4 (-1) | ground |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Steering | axis roll | ground |
| Accelerator | axis pitch (lower half) | ground |
| Brake pedal | axis pitch (upper half) | ground |
| Horn | button 1 | ground |
| Gear shift up/down | button 6 (+1), button 5 (-1) | ground |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis right-brake | ground |
| Brake pedal | axis left-brake | ground |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Steering | axis roll | ground |
| Horn | button 1 | ground |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis left | ground |
| Brake pedal | axis right | ground |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis lever-1 | ground |
| Brake pedal | axis lever-2 | ground |
| Reverse gear | button LEVER1_A | ground |
| Headlights | switch 3 (follow) | ground |
| Handbrake | switch 5 | ground |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Accelerator | axis throttle | ground |
| Brake pedal | axis mixture | ground |

<a id="type-rail"></a>

## Rail vehicle

`rail` (parent `base`). Trains: throttle notches, train and locomotive brakes, reverser, horn, bell.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Throttle notch | W (next), Up (next), S (prev), Down (prev) | rail |
| Automatic (train) brake | ; (-0.5), ' (+0.5) | rail |
| Independent (locomotive) brake | [ (-0.6), ] (+0.6) | rail |
| Emergency brake | Space, Backspace | rail |
| Reverser | X (next) | rail |
| Horn / whistle | V | rail |
| Bell | B | rail |
| Sander | Alt+X | rail |
| Choose switch ahead | D (+1), Right (+1), E (+1), A (-1), Left (-1), Q (-1) | rail |
| Throw selected switch | F | rail |
| Headlight | Alt+L | rail |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle notch | button 12 (next), button 13 (prev) | rail |
| Automatic (train) brake | button 6 (rate), button 4 (rate) | rail |
| Independent (locomotive) brake | button 7 (rate), button 5 (rate) | rail |
| Horn / whistle | button 0 | rail |
| Emergency brake | button 1 | rail |
| Reverser | button 2 (next) | rail |
| Choose switch ahead | button 15 (+1), button 14 (-1) | rail |
| Throw selected switch | button 10 | rail |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Horn / whistle | button 1 | rail |
| Bell | button 4 | rail |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis left (zones) | rail |
| Automatic (train) brake | axis right | rail |
| Horn / whistle | button 1 | rail |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis lever-1 (zones) | rail |
| Automatic (train) brake | axis lever-2 | rail |
| Independent (locomotive) brake | axis lever-3 | rail |
| Horn / whistle | button LEVER1_A | rail |
| Bell | switch 1 (follow) | rail |
| Headlight | switch 3 (follow) | rail |
| Reverser | select gear (map) | rail |
| Choose switch ahead | encoder knob (+1) | rail |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis throttle (zones) | rail |
| Automatic (train) brake | axis prop | rail |
| Independent (locomotive) brake | axis mixture | rail |

<a id="type-rail-locomotive"></a>

## Locomotive

`rail/locomotive` (parent `rail`). A locomotive cab.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Throttle notch | W (next), Up (next), S (prev), Down (prev) | rail |
| Automatic (train) brake | ; (-0.5), ' (+0.5) | rail |
| Independent (locomotive) brake | [ (-0.6), ] (+0.6) | rail |
| Emergency brake | Space, Backspace | rail |
| Reverser | X (next) | rail |
| Horn / whistle | V | rail |
| Bell | B | rail |
| Sander | Alt+X | rail |
| Choose switch ahead | D (+1), Right (+1), E (+1), A (-1), Left (-1), Q (-1) | rail |
| Throw selected switch | F | rail |
| Headlight | Alt+L | rail |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle notch | button 12 (next), button 13 (prev) | rail |
| Automatic (train) brake | button 6 (rate), button 4 (rate) | rail |
| Independent (locomotive) brake | button 7 (rate), button 5 (rate) | rail |
| Horn / whistle | button 0 | rail |
| Emergency brake | button 1 | rail |
| Reverser | button 2 (next) | rail |
| Choose switch ahead | button 15 (+1), button 14 (-1) | rail |
| Throw selected switch | button 10 | rail |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Horn / whistle | button 1 | rail |
| Bell | button 4 | rail |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis left (zones) | rail |
| Automatic (train) brake | axis right | rail |
| Horn / whistle | button 1 | rail |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis lever-1 (zones) | rail |
| Automatic (train) brake | axis lever-2 | rail |
| Independent (locomotive) brake | axis lever-3 | rail |
| Horn / whistle | button LEVER1_A | rail |
| Bell | switch 1 (follow) | rail |
| Headlight | switch 3 (follow) | rail |
| Reverser | select gear (map) | rail |
| Choose switch ahead | encoder knob (+1) | rail |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis throttle (zones) | rail |
| Automatic (train) brake | axis prop | rail |
| Independent (locomotive) brake | axis mixture | rail |

<a id="type-rail-locomotive-diesel"></a>

## Diesel locomotive

`rail/locomotive/diesel` (parent `rail/locomotive`). A road-switcher diesel: eight notches, dynamic brake later.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Throttle notch | W (next), Up (next), S (prev), Down (prev) | rail |
| Automatic (train) brake | ; (-0.5), ' (+0.5) | rail |
| Independent (locomotive) brake | [ (-0.6), ] (+0.6) | rail |
| Emergency brake | Space, Backspace | rail |
| Reverser | X (next) | rail |
| Horn / whistle | V | rail |
| Bell | B | rail |
| Sander | Alt+X | rail |
| Choose switch ahead | D (+1), Right (+1), E (+1), A (-1), Left (-1), Q (-1) | rail |
| Throw selected switch | F | rail |
| Headlight | Alt+L | rail |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle notch | button 12 (next), button 13 (prev) | rail |
| Automatic (train) brake | button 6 (rate), button 4 (rate) | rail |
| Independent (locomotive) brake | button 7 (rate), button 5 (rate) | rail |
| Horn / whistle | button 0 | rail |
| Emergency brake | button 1 | rail |
| Reverser | button 2 (next) | rail |
| Choose switch ahead | button 15 (+1), button 14 (-1) | rail |
| Throw selected switch | button 10 | rail |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Horn / whistle | button 1 | rail |
| Bell | button 4 | rail |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis left (zones) | rail |
| Automatic (train) brake | axis right | rail |
| Horn / whistle | button 1 | rail |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis lever-1 (zones) | rail |
| Automatic (train) brake | axis lever-2 | rail |
| Independent (locomotive) brake | axis lever-3 | rail |
| Horn / whistle | button LEVER1_A | rail |
| Bell | switch 1 (follow) | rail |
| Headlight | switch 3 (follow) | rail |
| Reverser | select gear (map) | rail |
| Choose switch ahead | encoder knob (+1) | rail |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle notch | axis throttle (zones) | rail |
| Automatic (train) brake | axis prop | rail |
| Independent (locomotive) brake | axis mixture | rail |

<a id="type-rail-locomotive-steam"></a>

## Steam locomotive

`rail/locomotive/steam` (parent `rail/locomotive`). Regulator and reverser cut-off instead of notches; whistle.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Automatic (train) brake | ; (-0.5), ' (+0.5) | rail |
| Independent (locomotive) brake | [ (-0.6), ] (+0.6) | rail |
| Emergency brake | Space, Backspace | rail |
| Reverser | X (next) | rail |
| Horn / whistle | V | rail |
| Bell | B | rail |
| Sander | Alt+X | rail |
| Choose switch ahead | D (+1), Right (+1), E (+1), A (-1), Left (-1), Q (-1) | rail |
| Throw selected switch | F | rail |
| Headlight | Alt+L | rail |
| Regulator (steam) | S (-0.4), Down (-0.4), W (+0.4), Up (+0.4) | rail/locomotive/steam |
| Reverser cut-off (steam) | , (-0.5), . (+0.5) | rail/locomotive/steam |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Automatic (train) brake | button 6 (rate), button 4 (rate) | rail |
| Independent (locomotive) brake | button 7 (rate), button 5 (rate) | rail |
| Horn / whistle | button 0 | rail |
| Emergency brake | button 1 | rail |
| Reverser | button 2 (next) | rail |
| Choose switch ahead | button 15 (+1), button 14 (-1) | rail |
| Throw selected switch | button 10 | rail |
| Regulator (steam) | axis 1 (inverted, rate) | rail/locomotive/steam |
| Reverser cut-off (steam) | axis 3 (inverted, rate) | rail/locomotive/steam |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Horn / whistle | button 1 | rail |
| Bell | button 4 | rail |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Automatic (train) brake | axis right | rail |
| Horn / whistle | button 1 | rail |
| Regulator (steam) | axis left | rail/locomotive/steam |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Automatic (train) brake | axis lever-2 | rail |
| Independent (locomotive) brake | axis lever-3 | rail |
| Horn / whistle | button LEVER1_A | rail |
| Bell | switch 1 (follow) | rail |
| Headlight | switch 3 (follow) | rail |
| Reverser | select gear (map) | rail |
| Choose switch ahead | encoder knob (+1) | rail |
| Regulator (steam) | axis lever-1 | rail/locomotive/steam |
| Reverser cut-off (steam) | axis lever-4 | rail/locomotive/steam |

**Lever box**

| Action | Inputs | From |
| --- | --- | --- |
| Automatic (train) brake | axis prop | rail |
| Independent (locomotive) brake | axis mixture | rail |
| Regulator (steam) | axis throttle | rail/locomotive/steam |

<a id="type-space"></a>

## Spacecraft

`space` (parent `base`). Six degrees of freedom.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |

<a id="type-space-spaceship"></a>

## Spaceship

`space/spaceship` (parent `space`). A small ship: rotate with the stick, translate with the thumb stick and keys.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Rotate: pitch | W (-1), Up (-1), S (+1), Down (+1) | space/spaceship |
| Rotate: roll | Q (-1), E (+1) | space/spaceship |
| Rotate: yaw | Left (-1), Right (+1) | space/spaceship |
| Translate: right/left | A (-1), D (+1) | space/spaceship |
| Translate: up/down | F (-1), R (+1) | space/spaceship |
| Translate: forward/back | Ctrl (-1), Shift (+1) | space/spaceship |
| Main engine throttle | - (-0.5), = (+0.5) | space/spaceship |
| Boost | Tab | space/spaceship |
| Flight assist (dampers) | Alt+Z | space/spaceship |
| Landing gear | G | space/spaceship |
| Dock / undock | Alt+K | space/spaceship |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Rotate: pitch | axis 1 | space/spaceship |
| Rotate: roll | axis 0 | space/spaceship |
| Translate: right/left | axis 2 | space/spaceship |
| Translate: up/down | axis 3 (inverted) | space/spaceship |
| Rotate: yaw | button 4 (-1), button 5 (+1) | space/spaceship |
| Translate: forward/back | button 7 (push), button 6 (push) | space/spaceship |
| Boost | button 0 | space/spaceship |
| Flight assist (dampers) | button 1 | space/spaceship |
| Landing gear | button 2 | space/spaceship |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Rotate: pitch | axis pitch | space/spaceship |
| Rotate: roll | axis roll | space/spaceship |
| Look (hat) | hat 0 | space/spaceship |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Rotate: yaw | axis rudder | space/spaceship |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Rotate: pitch | axis pitch | space/spaceship |
| Rotate: roll | axis roll | space/spaceship |
| Rotate: yaw | axis twist | space/spaceship |
| Translate: right/left | axis thumb-x | space/spaceship |
| Translate: up/down | axis thumb-y (inverted) | space/spaceship |
| Boost | button 1 | space/spaceship |
| Look (hat) | hat 0 | space/spaceship |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Main engine throttle | axis left | space/spaceship |
| Translate: forward/back | axis thumb-push | space/spaceship |
| Flight assist (dampers) | button 6 (toggle) | space/spaceship |
| Landing gear | button 12 (toggle) | space/spaceship |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Main engine throttle | axis lever-1 | space/spaceship |
| Translate: forward/back | axis lever-2 | space/spaceship |
| Landing gear | select gear (map) | space/spaceship |

<a id="type-water"></a>

## Watercraft

`water` (parent `base`). Boats: throttle ahead/astern and rudder.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Throttle / paddle | S (-1), Down (-1), W (+1), Up (+1) | water |
| Rudder / steer | A (-1), Left (-1), D (+1), Right (+1) | water |
| Horn / whistle | Space | water |
| Ring the bell | B | water |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle / paddle | axis 1 (inverted) | water |
| Rudder / steer | axis 0 | water |
| Horn / whistle | button 0 | water |
| Ring the bell | button 1 | water |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis roll | water |
| Throttle / paddle | axis pitch (inverted) | water |
| Horn / whistle | button 1 | water |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis rudder | water |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis twist | water |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis left | water |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis lever-1 | water |

<a id="type-water-boat"></a>

## Boat

`water/boat` (parent `water`). A boat with a rudder.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Throttle / paddle | S (-1), Down (-1), W (+1), Up (+1) | water |
| Rudder / steer | A (-1), Left (-1), D (+1), Right (+1) | water |
| Horn / whistle | Space | water |
| Ring the bell | B | water |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle / paddle | axis 1 (inverted) | water |
| Rudder / steer | axis 0 | water |
| Horn / whistle | button 0 | water |
| Ring the bell | button 1 | water |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis roll | water |
| Throttle / paddle | axis pitch (inverted) | water |
| Horn / whistle | button 1 | water |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis rudder | water |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis twist | water |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis left | water |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis lever-1 | water |

<a id="type-water-boat-canoe"></a>

## Canoe

`water/boat/canoe` (parent `water/boat`). Paddle forward/back, steer.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Throttle / paddle | S (-1), Down (-1), W (+1), Up (+1) | water |
| Rudder / steer | A (-1), Left (-1), D (+1), Right (+1) | water |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle / paddle | axis 1 (inverted) | water |
| Rudder / steer | axis 0 | water |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis roll | water |
| Throttle / paddle | axis pitch (inverted) | water |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis rudder | water |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis twist | water |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis left | water |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis lever-1 | water |

<a id="type-water-boat-steamboat"></a>

## Steamboat

`water/boat/steamboat` (parent `water/boat`). A riverboat with a landing stage, bell, whistle and calliope.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Throttle / paddle | S (-1), Down (-1), W (+1), Up (+1) | water |
| Rudder / steer | A (-1), Left (-1), D (+1), Right (+1) | water |
| Horn / whistle | Space | water |
| Ring the bell | B | water |
| Landing stage (gangway) | L | water/boat/steamboat |
| Calliope music | O | water/boat/steamboat |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Look up/down | axis 3 (inverted) | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle / paddle | axis 1 (inverted) | water |
| Rudder / steer | axis 0 | water |
| Horn / whistle | button 0 | water |
| Ring the bell | button 1 | water |
| Landing stage (gangway) | button 2 | water/boat/steamboat |
| Calliope music | button 4 | water/boat/steamboat |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis roll | water |
| Throttle / paddle | axis pitch (inverted) | water |
| Horn / whistle | button 1 | water |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis rudder | water |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis twist | water |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis left | water |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis lever-1 | water |

<a id="type-water-submarine"></a>

## Submarine

`water/submarine` (parent `water`). Dive and surface as well as steer.

**Keyboard**

| Action | Inputs | From |
| --- | --- | --- |
| Menu / close panels | Esc | base |
| Mini map | M | base |
| Hide/show the HUD | H | base |
| Night on/off | N | base |
| Next weather | K | base |
| More fog | J | base |
| Copy location | Y | base |
| Debug readout | F3, ` | base |
| Pause | Pause | base |
| Next camera (chase / cockpit) | C | base |
| Zoom in/out | = (+1), Num + (+1), - (-1), Num - (-1) | base |
| Look left/right | Num 4 (-1), Num 6 (+1) | base |
| Look up/down | Num 2 (-1), Num 8 (+1) | base |
| Recenter view | Num 5 | base |
| Radio push-to-talk | Z | base |
| Doors / canopy | O | base |
| Throttle / paddle | S (-1), Down (-1), W (+1), Up (+1) | water |
| Rudder / steer | A (-1), Left (-1), D (+1), Right (+1) | water |
| Horn / whistle | Space | water |
| Ring the bell | B | water |
| Dive / surface | F (-1), R (+1) | water/submarine |

**Mouse**

| Action | Inputs | From |
| --- | --- | --- |
| Radio push-to-talk | button 3 | base |

**Game controller**

| Action | Inputs | From |
| --- | --- | --- |
| Look left/right | axis 2 | base |
| Next camera (chase / cockpit) | button 3 | base |
| Recenter view | button 11 | base |
| Menu / close panels | button 9 | base |
| Mini map | button 8 | base |
| Throttle / paddle | axis 1 (inverted) | water |
| Rudder / steer | axis 0 | water |
| Horn / whistle | button 0 | water |
| Ring the bell | button 1 | water |
| Dive / surface | axis 3 (inverted) | water/submarine |

**Yoke**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis roll | water |
| Throttle / paddle | axis pitch (inverted) | water |
| Horn / whistle | button 1 | water |

**Rudder pedals**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis rudder | water |

**HOTAS stick**

| Action | Inputs | From |
| --- | --- | --- |
| Rudder / steer | axis twist | water |

**HOTAS throttle**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis left | water |

**Throttle quadrant**

| Action | Inputs | From |
| --- | --- | --- |
| Throttle / paddle | axis lever-1 | water |
