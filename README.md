# Armada

[Watch a battle](https://h0bb3.github.io/armada/) · [Return to Cygnus IV](https://h0bb3.github.io/armada/?seed=arcturus)

A self-playing, real-time fleet battle in WebGL 2. Two carriers and 48 escorts emerge from hyperspace in orbit and launch 400 fighters in waves. After about three minutes the surviving fleet takes the field and the next system loads. No accounts, tracking, server simulation, model downloads, music files or external runtime dependencies.

Every link contains a seed. Copy it with the link beside the system name to replay the same encounter from the start. The timeline allows scrubbing, even while paused. Controls fade while watching and return on a tap or mouse movement.

Click the sound button or press M to hear **Förmörkelse**. The first jump draws breath, falls silent and hits with a deep pressure wave. Energy pulses cross the field between short hull blasts. A collapsing reactor pulls the battle into a hush before the bass returns. Every shot, shield contact, impact and failure comes from the live simulation. Nearby ships and rounds rush past with a slight Doppler shift. Distant sounds get quieter and lose high frequencies as you move away. Turning sound on or scrubbing takes you straight to the action at that point in the battle. Ten recordings edited from [CC0 sources](tools/listen/SOURCES.md) travel with the game, so enabling sound needs no extra downloads.

| Input | Action |
| --- | --- |
| Drag | Look around and enter free flight |
| W A S D | Fly and strafe |
| Q / E | Ascend / descend |
| Shift | Boost |
| F | Switch between director and free flight |
| G | Return to the battle in free flight |
| Space | Pause or resume |
| M | Sound on or off |
| H | Hide or reveal the controls |
| N | New battle |
| ? | Controls and volume |

On touch devices, use the left stick for movement, drag the view to turn and use the right buttons for altitude. Drag past the stick rim to boost. Tap the return button if you leave the battle behind. On compatible WebXR devices an experimental VR button starts a stationary viewpoint with head tracking. Fly with the left thumbstick and change altitude with the right. Headset performance and comfort require testing on physical hardware.

## The encounter

The star sets the colour of the key light. A planet casts more reflected light as it fills more of the sky, and the nebula tints the shadows. Look along the deck in [vega at 0:18](https://h0bb3.github.io/armada/?seed=vega) or under the hull in [kepler at 1:01](https://h0bb3.github.io/armada/?seed=kepler). On mobile, in VR and at reduced resolution, the diffuse light remains while the planet's reflection on polished surfaces switches off.

The fleets use different hull construction, armour, gun mounts and weapons. Six independently mounted turrets train on their targets. The barrels elevate and recoil separately from the rotating base. Each turret checks both bores against its own hull and the swept volume of neighbouring guns before firing. A ray through the plating determines where a shot lands. An ammunition rack can set off a succession of secondary blasts, an engine vents plasma and a failing warp core can collapse into a short-lived gravity well. Each large hull is partitioned into 20 zones. A blast can peel away one bank of engines, shear off the bridge or scatter several decks while the keel stays intact. The pressure front tears loose light plating first. Secondary blasts and venting gases can throw tumbling fragments off course. Fragments keep drifting until the battle ends or a well swallows them.

In [Cygnus IV](https://h0bb3.github.io/armada/?seed=arcturus), watch the turret salvo at 0:18 and a rail round glance off the carrier's shield at 0:22. The field only lights up when struck. Sustained fire can collapse it, leaving the armour exposed until the generator recovers. Torpedoes penetrate the field.

At 0:55 a gravity torpedo tears guns off the deck and cuts through the barrels of neighbouring mounts. Watch the bow drift away as the lens fades. A drive collapses around 1:48 and the carrier's magazine detonates at 2:37. In [Vesper](https://h0bb3.github.io/armada/?seed=vesper), a glancing strike at 0:51 exposes a curved wall of molten decks and venting gas. The director slows down for major losses. VR uses a physical sphere and glow for the gravity well. Screen views also get gravitational lensing, depth-aware lens flares and a five-level bloom pass.

Cruisers lead pairs of destroyers around the flanks. Fighters screen the carriers or pursue enemy escorts. Ship sections concentrate fire while their command links hold. Battleships and carriers turn broadside, dodge incoming torpedoes and withdraw after critical damage.

The director briefly marks a targeted subsystem and its remaining integrity. Watch for the shield generator at 0:38, the gun battery at 0:46, the drifting battleship at 1:05 and the loss of flagship communications at 1:24. A broken generator prevents recharging. A severed command link breaks up coordinated fire and formations. Press H for a clean view. Free flight and VR stay clear of tactical overlays.

## Development

Use a current Node.js release with npm. GitHub Pages serves the committed `docs/` directory on `main`.

```sh
npm ci
```

```sh
npm test
```

```sh
npm run build
```

```sh
python tools/preview.py
```

Open [the local viewer](http://127.0.0.1:8765/). Browser checks use Python Playwright and installed Chrome. Video capture also requires FFmpeg. Stills, recordings and test results stay in the ignored `review/` folder.

```sh
python tools/check.py
```

The lighting check renders warm and cool scenes at two widths with planetary light on, off and back on. It measures the colour change after bloom and tone mapping.

```sh
python tools/light_check.py
```

The audio check isolates a reactor in Chrome and measures the intake, bass swell and decay at the output of the mixer.

```sh
python tools/sound_check.py
```

The transient check needs NumPy. It records a minute of stereo audio from four
scenes in Arcturus and saves it to `review/transients.wav`. It lists short
35–180 Hz bass accents for listening. Those can be part of a heavy explosion.
It flags clusters of fast broadband cracks that may sound like repeated snare
hits. Check those passages by ear. The energy limits above 6 and 8 kHz apply
per channel, both across each scene and in short windows.

```sh
python tools/sound_transients.py
```

The spectrum check records 14 isolated events at close range in Chrome. It
applies the same treble limits and checks the noise floor at 700–3000 Hz
where filtered noise can still sizzle. It also checks the bass content of
fracturing hull edges and failing drives. The arrival check measures the intake,
pause, centred bass impact and decay. The WAV files are in `review/spectrum/`.

```sh
python tools/sound_spectrum.py
```

Both checks follow pitch sweeps and narrow resonances in each channel. Run
the detector on reference signals alone, or append paths to continuous
16-bit PCM WAV recordings at 16 kHz or higher.

```sh
python tools/sound_tonality.py
```

The sync check plays a battle in Chrome and jumps forward and back in two
encounters. It checks each visible event against the first non-silent samples
after the voice's gain, filter and pan. It fails on missing or unexpected
starts, silence or more than 50 ms of skew from the visual frame. This measures
the browser mix before any audio device or Bluetooth latency.

```sh
python tools/sound_sync.py
```

The audio soak test runs 12 accelerated battles in Chrome. It checks the
live output near each finale, late opt-in, battle transitions, pause, mute
and recovery from an interrupted audio clock. An extra burst after each
battle exercises the 96-voice limit and node cleanup.

```sh
python tools/sound_soak.py
```

The headset smoke test emulates two eye transforms and a thumbstick, using the actual WebGL renderer.

```sh
python tools/xr_check.py
```

For a reproducible clip, specify the first second and duration separately.

```sh
python tools/capture.py --seed rhea --times 10.5 --video 10
```

## Credits

The renderer bundles [Three.js](https://threejs.org/) with its [MIT notice](docs/three-license.txt). The generation approach draws inspiration from the mirrored shapes and modular construction of [Michael Davies’ SpaceshipGenerator](https://github.com/a1studmuffin/SpaceshipGenerator). Its [license](https://github.com/a1studmuffin/SpaceshipGenerator/blob/master/LICENSE) distinguishes MIT for the software from CC BY 3.0 for its output. Armada has an independent JavaScript geometry generator and uses no code, models or textures from that project.
