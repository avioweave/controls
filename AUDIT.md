# Cross-audit: Controls binding system vs. avioweave/sim's real consumption

Scope: verified the live Controls demo end to end in a real browser, and — separately from trusting this
repo's own README claim — cloned `avioweave/sim` fresh and read its actual import/usage of this library to
confirm the binding system is genuinely consumed as documented, not just claimed.

## Live demo (verified, not just unit tests)

`NODE_PATH=<dir with playwright-core> node test/browser-app.mjs https://avioweave.github.io/controls/ <shots>`
against the deployed Pages site: **57/57 checks pass, 0 page errors**. Covers defaults per vehicle type
(keyboard + a fake standard gamepad), binding by press (key, pad button pair, pad axis-with-invert),
conflict detection/resolution, export/import/share-link round-trips, switching vehicle types (car, diesel
locomotive, spaceship, back to light single) with inheritance ("All: Aircraft" reaching the helicopter but
not the car), every vendored USB family connecting through its library's `?mock=1` pretend device (yoke,
pedals, quadrant, HOTAS, power-levers, multi/radio/switch panel, knob, instrument-panel), the calibration
wizard, cockpit-config rows and cockpit camera, and a 390px-wide layout check. `npm test` (local, 50 tests)
also passes clean. GitHub Pages is live and the last two deploy workflow runs both show `success`.

## Sim's real consumption (checked the actual import, not the README)

Cloned `avioweave/sim` fresh (public, `main` @ `681bcfc`) and read `web/js/controls-bridge.js` directly:

- It imports the real exported API — `import { createControls, defaultAdapters } from
  '../vendor/avioweave-controls/src/index.js'` — and calls genuine methods this repo's `src/index.js`
  actually exports: `createControls()`, `c.setVehicle()`, `c.catalog.actionsOf()`, `c.set()`, `c.value()`,
  `c.poll(dt)` (destructuring `{ values, events }`), `c.cockpit()`, `c.cockpitCamera(dt)`. Nothing here is a
  guessed or stale API shape.
- The vendored copy at `web/vendor/avioweave-controls/VERSION.md` is pinned to tag **v0.1.1** (commit
  `a01ffdc`). Diffed `a01ffdc..HEAD` on this repo: the only changes since are README prose, a social-preview
  banner, a screenshot, a favicon and `icon.svg` — **zero functional code changed**, so the pin is still
  exactly current with this repo's real behavior, not stale.
- Ran sim's own `node --test tests/js/controls-bridge.test.mjs`: **5/5 pass**, including "a rebinding saved
  in Controls moves the key in the sim" — i.e. sim's test suite itself proves the binding round-trip, not
  just that the import resolves.
- Sim's own `AUDIT.md` (from a prior pass on that repo) additionally recorded a *live* end-to-end check:
  `tests/browser/controls.js` run against the deployed `https://avioweave.github.io/sim/` — a rebinding made
  in the live Controls app (W→I for pitch) actually moved the key in the live sim and the old key stopped,
  a pretend gamepad rolled the plane, and a cockpit config drove the cockpit camera's FOV/look direction.
  That is independent, already-existing proof this isn't just unit-test-deep.

**Conclusion: genuinely, not superficially, wired.** No action needed here.

## Mirror-maze-equivalent check for this repo: none applicable

This repo has no reflection/rendering logic (out of scope per the cross-audit brief — that part applies to
`avioweave/mazes`, audited separately in that repo's own `AUDIT.md`).

## Needs Lewis's decision (not guessed)

1. **No real hardware has exercised any of the 11 vendored USB device families yet** (yoke, pedals, HOTAS,
   quadrant, power-levers, multi/radio/switch panel, knob, instrument-panel, generic/usb-tester). Everything
   above — including the sim's live rebinding and device-family tests — runs against each library's own
   `?mock=1` pretend device, never a real USB yoke/pedal/etc. plugged in over WebHID/WebUSB. This was already
   flagged in `docs/HARDWARE-CHECKLIST.md` before this audit; re-surfacing it here since it's the one gap no
   amount of browser automation can close — it needs Lewis to actually run the checklist with his own
   hardware, not a decision an agent can make or fake evidence for.
2. **Panel outputs from Controls are not wired into the sim yet** (the sim keeps its own multi-panel and
   instrument-panel code, explicitly skipped in the bridge via `adapters: defaultAdapters({ skip:
   ['multi-panel', 'instrument-panel'] })`). This is a known, intentional scope boundary (see this repo's
   own `avioweave-controls` skill notes), not a bug — flagging so it isn't mistaken for an oversight, but
   whether/when to unify the two panel-output paths is Lewis's call, not a guess to make here.

No code changes were needed in this repo as a result of this audit — the binding system and its real
consumption by sim both held up under direct verification.
