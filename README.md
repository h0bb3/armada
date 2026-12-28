# Armada

[Watch a battle](https://h0bb3.github.io/armada/) · [Return to Cygnus IV](https://h0bb3.github.io/armada/?seed=arcturus)

[Armada Fleet](https://h0bb3.github.io/armada/fleet/) is a card game on the same engine: build a fleet, send it into battle, win new cards. It has [a branch of its own](https://github.com/h0bb3/armada/tree/fleet).

[The Wreckage Remembers](https://h0bb3.github.io/armada/wreckage/) is a separate small game told from one of these battles, made by AI agents. It has [a branch of its own](https://github.com/h0bb3/armada/tree/wreckage).

A self-playing, real-time fleet battle in WebGL 2. Two carriers and 48 escorts emerge from hyperspace in orbit and launch 400 fighters in waves. After about three minutes the surviving fleet takes the field and the next system loads. No accounts, tracking, server simulation, model downloads, music files or external runtime dependencies.

Tap **1×** beside the clock to speed up to **2×**. Tap again for **0.5×** and once more to return to normal. You can change speed while paused or playing, in Director or Free flight. The next battle keeps your choice. Shared links open at normal speed.

Choose **Loop** (or press **Shift+L**) to repeat an **A–B** highlight around the current moment (`±4 s`), or press **A** (in Director or Follow) and **B** to mark custom endpoints on the timeline. Use the **A**, **B** and **×** buttons beside the badge to fine-tune or clear the loop on touch or desktop. Looping works with **0.5× / 1× / 2×**, Director, Free flight and Follow ship, and active loops travel with **Copy link to this moment** (`?seed=arcturus&a=36&b=44` starts playing from `a`).

The timeline marks system hits with blue diamonds, black holes with violet rings and ship losses with amber triangles. A ring below the line marks a ship lost to a core collapse. Hover or tab to a marker to see its time and name. Click, tap or press Enter to jump there in Director mode. Selecting a loss keeps the camera on that ship as it breaks apart. A playing battle keeps running, and a paused one stays paused.

With a marker in focus, use the left and right arrows to browse events, Enter to jump and Space to play or pause. Drag along the line to scrub freely and return to the usual camera sequence.

Use the link beside the system name to replay the same battle from the start. To share a particular moment, pause, scrub the timeline and choose **Copy link to this moment** beside the clock, or **Save PNG** to download a clean screenshot without controls. On small screens, tap the link or camera icon there. The link opens paused in Director mode, as in [Cygnus IV at 0:22.4](https://h0bb3.github.io/armada/?seed=arcturus&t=22.4). Controls fade while watching and return on a tap or mouse movement.

To return to the battle you just left, use the button beside **Next battle**, press **P** or go back in the browser. It opens paused where you left it, ready to share.

Open **Battles** beside **Ships** to pick a featured battle by system and seed. **Fleet matchup** starts a random battle with the two styles you choose, or **Any** for a surprise. To play a particular seed, enter it under **Custom seed** and press **Launch**. **Recent** lists the last three distinct battles in this tab, including the current one. Choosing one replays it from the start.

Open **Ships** to follow any ship in either fleet. Choose an active ship to orbit it, or a lost one to jump back three seconds before it broke apart. A paused battle stays paused. Try **Nadir → Cruiser 02** in [Cygnus IV at 1:46.2](https://h0bb3.github.io/armada/?seed=arcturus&t=106.2) and press **Play**. Drag to orbit, use the wheel or pinch to zoom, and choose **Director** to return. While following a ship, a compact live card shows its fleet, class, shield state and systems as you play or scrub, with **Prev**, **Next** and **Director** buttons to step through the fleet without reopening the list.

Filter the list with **All**, **Active**, **Damaged** or **Lost**. The counts follow the battle as it plays. **Damaged** shows active ships with at least one system hit. On a phone the counts are for the fleet you have chosen.

Open **History** on the ship card to see its whole battle. Check marks show what has happened and circles mark upcoming events. Try **Ships → Nadir → Flagship** [just after two hits on its systems](https://h0bb3.github.io/armada/?seed=arcturus&t=62). Each row shows the event time. Tap a row or press Enter to replay it from one second before the event, or three seconds before the ship is lost. You keep your camera angle, zoom and playback state. Use ↑ and ↓ to browse, or Home and End to reach the first and last events.

Choose **Radar** or press **R** for a tactical map. Each grid square spans one kilometre. The white dot and cone show your camera and its view. Crosses mark wrecks and pulsing rings mark active black holes. Hover for a ship's name or slide a finger between ships to preview them. Click or lift your finger to follow the highlighted ship. White brackets mark the ship you're following. Try [two black holes in Hesperus IX](https://h0bb3.github.io/armada/?seed=5-0001&t=67).

Choose **Log** or press **L** for a live combat log. Major system hits, gravity torpedoes, core collapses and lost capital ships roll in as they happen, with timestamps, fleet emblems and filters for **All**, **Losses**, **Wells** and **Hits**. Click or press Enter on any entry to jump to that moment in Director mode, or use its target icon to follow the ship immediately. The log stays synced when scrubbing forward or backward, hides with **H** and in VR, and stays off saved PNGs.

**Ships → Battle stats** charts how many ships or squadrons each fleet has left from start to finish, with black holes and lost flagships marked. Click or drag on the chart to go to that moment, or use the arrow keys to step through the battle with the chart open. The table below compares every class: what is active now and what is lost by the end. **Top ships** lists the five ships that did the most, so far or in the full battle. Choose one to follow it, or its time to see its heaviest blow. **Losses by weapon** shows what took the ships and systems of each fleet, and **Copy summary** copies a short report with a link to the battle.

On a phone, tap a fleet name to switch lists. With a ship focused, use ↑ and ↓ to browse, ← and → to switch fleets, Home and End to jump to either end of the list, and Enter to follow. Escape closes the list without changing the view.

Pause and open **?** to see how many ships and fighters each fleet has left. In [Cygnus IV at 0:39.4](https://h0bb3.github.io/armada/?seed=arcturus&t=39.4), both fleets have 174 units. Pavo has two more ships and Nadir has two more fighters.

To find a strike on a ship’s systems, pause in Director mode, open **?** and choose **Next hit** beside the crosshair. The battle stays paused one second before impact. Try the first jump in [Kepler](https://h0bb3.github.io/armada/?seed=kepler&t=0) to see the shield generator. Open **?** again to skip to the next strike. The list below the button shows every marked strike in the battle, so you can also go back to one you have seen. A link shared at a jump also continues to the following strike when you choose **Next hit**.

If the director is following another event, **Meanwhile** identifies the target and shows the damage below the Armada logo. Try [Kepler at 1:31.9](https://h0bb3.github.io/armada/?seed=kepler&t=91.9) and press **Play**. When the camera returns to the flagship, the ring marks the point of impact. Scrubbing the timeline clears the selection.

After you start playback from **Play** and the controls fade, press Space or Enter to pause again, or Tab to continue to the timeline.

Click the sound button or press M to hear the battle. Fighter engines flare on launch. Guns alternate barrels across the deck and an electric beam sweeps from the moving muzzle across its target. A deflected shot rings off the shield, while a torpedo can tear through the hull. The sound of a collapsing reactor tightens into a brief hush before the pressure wave returns. The gravity torpedo has its own longer pull and release. Nearby ships and rounds rush past with a Doppler shift. Each effect follows a live event and the camera controls its direction, level and distance filtering. Explosions are dealt from pools of takes so the same bang never comes twice in a row. All effects are bundled with the viewer. Wide stereo blasts carry a centred low end. Turning sound on or scrubbing takes you straight to the action on screen.

| Input | Action |
| --- | --- |
| Drag, either mouse button | Look around and enter free flight |
| W A S D or arrow keys | Fly and strafe |
| E / Q | Up / down |
| Shift | Boost |
| Wheel | Move closer or further away |
| Wheel while dragging | Set the flying speed |
| F or double-click a ship | Follow it: drag to orbit, wheel to zoom, Esc to let go |
| C | Switch between director and free flight |
| G | Return to the battle in free flight |
| R | Toggle the tactical map |
| L | Toggle the combat log |
| Space | Pause or resume |
| M | Sound on or off |
| H | Hide or reveal the controls |
| N | New battle |
| ? | Controls and volume |

On touch devices, use the left stick for movement, drag the view to turn and use the right buttons for altitude. Drag past the stick rim to boost, pinch to move closer and double-tap a ship to follow it. Tap the return button if you leave the battle behind.

A gamepad works at once. The sticks fly and look, the triggers change altitude and the shoulder buttons boost. A follows a ship, X starts the next battle, Y switches between director and free flight and Start pauses.

On compatible WebXR devices a VR button starts a guided tour of nine to eleven stops, each with the action straight ahead. The view drifts slowly along with its subject and never turns by itself, so you are free to look anywhere. It fades to black between stops. Pull the trigger for the next stop. Push the left stick to fly where you look, turn in steps with the right stick, and press B to rejoin the tour or A to pause. Headset performance and comfort still need testing on physical hardware.

## The encounter

The star sets the colour of the key light. A planet casts more reflected light as it fills more of the sky, and the nebula tints the shadows. Look along the deck in [vega at 0:18](https://h0bb3.github.io/armada/?seed=vega) or under the hull in [kepler at 1:01](https://h0bb3.github.io/armada/?seed=kepler). On mobile, in VR and at reduced resolution, the diffuse light remains while the planet's reflection on polished surfaces switches off.

Three fleet styles meet in changing pairs: armoured kinetic hulls, organic energy ships and dark glass ships grown around a burning core. Each class within a fleet has its own silhouette. Steering jets fire where a ship needs them to turn, dodge or brake: rocket bells, lipped mouths or crowns of stone, always on thick plating and clear of every gun. Six independently mounted turrets train on their targets. The barrels elevate and recoil separately from the rotating base. Each turret checks both bores against its own hull and the swept volume of neighbouring guns before firing. A ray through the plating determines where a shot lands. An ammunition rack can set off a succession of secondary blasts, an engine vents plasma and a failing warp core can collapse into a short-lived gravity well. Each large hull is partitioned into 20 zones. A blast can peel away one bank of engines, shear off the bridge or scatter several decks while the keel stays intact. The pressure front tears loose light plating first. Secondary blasts and venting gases can throw tumbling fragments off course. Fragments keep drifting until the battle ends or a well swallows them.

In [Cygnus IV](https://h0bb3.github.io/armada/?seed=arcturus), watch the turret salvo at 0:18 and a rail round glance off the carrier's shield at 0:22. Each fleet has its own kind of field, and it only lights up when struck. The grey ships stand behind a shell of armoured glass plates. A slug drives the nearest plates in and makes them ring. Energy soaks in and spreads from rim to rim in the attacker's colour. As the charge drains, the plates burn red, crack and drop out. Sustained fire breaks the plates around the breach, the rest of the shell goes dark, and the armour is exposed until the generator lays the plates down again. The organic ships wear a living membrane: nerves light up around the wound, starved skin opens in pores, and a collapse tears it away from the breach until it grows back. The glass ships sit inside a harp of light. A hit plucks its hoops, two pulses race round each one and meet on the far side, and a collapse snaps them open. Torpedoes penetrate the field.

At 0:55 a gravity torpedo tears guns off the deck and cuts through the barrels of neighbouring mounts. Watch the bow drift away as the lens fades. A drive collapses around 1:48 and the carrier's magazine detonates at 2:37. In [Vesper](https://h0bb3.github.io/armada/?seed=vesper), a glancing strike at 0:51 exposes a curved wall of molten decks and venting gas. The director slows down for major losses. VR uses a physical sphere and glow for the gravity well. Screen views also get gravitational lensing, depth-aware lens flares and a five-level bloom pass.

Metal and paint reflect the sky and the planet, plating keeps its real size on small and large ships, and hulls shade themselves. An earlier, more colourful look is still there: compare [4-0005 as it is](https://h0bb3.github.io/armada/?seed=4-0005) with [`look=classic`](https://h0bb3.github.io/armada/?seed=4-0005&look=classic). In battles whose seed starts with `4-`, as all new ones do, large sections of wreckage also collide. They bounce, tumble and drain the shields or tear the plating of ships in their way. At 1:14 in that battle, half a wreck strikes a battleship, breaks its shield and bounces off. Older links play out exactly as before.

A wreck comes apart where its plating really ends. The game works out which plates touch, so two shells that only shared a section now tumble on their own. In [4-0003](https://h0bb3.github.io/armada/?seed=4-0003), a reactor collapses at 0:53, and at 1:34 a black hole bites through a carrier whose severed claw drifts off. [`look=classic`](https://h0bb3.github.io/armada/?seed=4-0003&look=classic) shows both as they were.

The largest ships are too large to pop. The hull swells, the sections let go one after the other from the blast outwards, gather way slowly and stay bent. See [a metal ship](https://h0bb3.github.io/armada/?seed=5-0011&t=149), [a grown one](https://h0bb3.github.io/armada/?seed=5-0003&t=155) and [one of glass](https://h0bb3.github.io/armada/?seed=5-0005&t=147). Ships half as long go the same way, only faster, as [this one](https://h0bb3.github.io/armada/?seed=6-0014&t=121). The method comes from [Deform Lab](https://h0bb3.github.io/deform-lab/).

Bands of plating hold on across each break until the gap is too wide, then snap and curl back on one side. Gas and torn plates blow out of the cuts, and the edges glow only where the hull burned and are dark after about three seconds. Watch [this flagship](https://h0bb3.github.io/armada/?seed=5-0011&t=152) for all of it (`src/tatters.js`).

Each fleet also brings one or two heavy weapons to suit its hulls. Their mix, timing and targets come from the seed.

| Weapon | Fleet | Look for |
| --- | --- | --- |
| Mass driver | Kinetic | Hoops race along the hull for 1.7 seconds before a slug goes straight through the target |
| Drone swarm | Kinetic | 36 drones circle a ship, strafe it and dive in packs |
| Arc | Energy | Lightning jumps between up to five ships |
| Plasma ring | Energy | A slow, rolling ring grows on its way and folds around the hull |
| Prism | Glass | Hovering crystals split a beam into six strands that meet on the target |
| Shards | Glass | Twelve needles hang over a ship, dig in and blow one after another |

In new battles ships steer around each other and around wreckage, and give a dying ship room. A ship beside an exploding hull loses shield charge, is pushed aside and can go up as well. Now and then a crippled ship loses its helm, trails fire and rams another hull. Links shared before this change still show the battle they always did.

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

The full run takes several minutes. `--only` runs named parts, so that several can run side by side:

```sh
python tools/check.py --only stats,ships
```

To check when the director marks the targeted subsystem during ordinary playback, run the same 32 battles at 1440 × 900 and 390 × 844. The report in `review/hit-check.json` distinguishes a target outside the frame from one in view during a different shot. It checks the jump, the impact and 1.5 seconds later, then samples at 0.1-second intervals if needed to find a marker anywhere in the sequence. The browser checks in `tools/check.py` cover the **Meanwhile** label after a jump and the English interface with both Swedish and English browser settings.

```sh
python tools/hit_check.py
```

The battle benchmark covers all three fleet pairs at 1280 × 720 and in
Chrome touch emulation at 390 × 844. It samples 344 fixed times per encounter
at full render scale, with sound off. This measures rendering throughput for
the same scenes across builds. The JSON in `review/battle-bench.json` includes
frame intervals, draws, triangles, dynamic WebGL buffer uploads, and Chrome
heap and backing storage before and after garbage collection. These memory
figures exclude GPU memory.

The viewer starts planning the next battle in a local worker with 12 seconds
left. A switch uses a completed plan only if its seed and simulation version
match. Otherwise the tab runs its own simulation immediately.
Add `--prepare` to the benchmark to request the next seed ahead of time. Compare
`changeMs` with and without that flag. In `load`, `phases` breaks down main-thread
time in milliseconds, `workerMs` covers the separate simulation and `peakBytes`
is the largest Chrome heap reading at a phase boundary. Sampling misses short
peaks and excludes the worker's own heap. The audio index is built only with
sound enabled.

```sh
python tools/battle_bench.py
```

For normal playback with sound, adaptive resolution, and live audio node
counts, add `--live`. Compare the scale alongside fps and use the same GPU
and system load. Emulation uses the host GPU. To time a single full battle
in the mobile viewport, run

```sh
python tools/battle_bench.py --live --profiles mobile --seeds 3-0000 --out review/mobile-live.json
```

The WebGL soak test runs four rounds of Arcturus, Vesper and Rhea in one
Chrome tab. In `?test` mode it draws each battle at 2, 60 and 170 seconds
and reads the geometry and texture counts from `renderer.info.memory`.
It saves all 36 samples and the script revision to `review/webgl-soak.json`.
The first round warms up shared resources. For each seed and time, the test
fails if either count exceeds its round 2 value in both rounds 3 and 4.
It also fails on WebGL context loss, page errors or console errors.

```sh
python tools/webgl_soak.py
```

Add `--prepare` to check the same counts after each switch with precomputed
flight paths. To alternate all three fleet pairs, run

```sh
python tools/webgl_soak.py --fleets
```

After a change to an effect shader, look for black blocks over whole battles on a desktop screen. It needs NumPy and Pillow.

```sh
python tools/black_check.py
```

The lighting check renders warm and cool scenes at two widths with planetary light on, off and back on. It measures the colour change after bloom and tone mapping.

```sh
python tools/light_check.py
```

The audio check isolates a reactor in Chrome and measures the rupture, gravity well, implosion and return to silence.

```sh
python tools/sound_check.py
```

Record a minute of stereo combat in four scenes in Arcturus for listening. The output is saved to `review/transients.wav`. Both capture tools use NumPy.

```sh
python tools/sound_transients.py
```

Capture 14 isolated effects in `review/spectrum/` and check that the final stereo mix follows the camera. The optional `--eclipse` flag on either recording tool reproduces the tone and treble checks for the [archived listening session](tools/listen/SOURCES.md).

```sh
python tools/sound_spectrum.py
```

The sync check plays a battle in Chrome and jumps forward and back in two
encounters. It checks each visible event against the attack of its voice
after gain, filter and pan. The first audio block reaching 20% of the peak RMS
in the first 120 ms counts as the attack. It fails on missing or unexpected
starts, silence or more than 50 ms of skew from the visual frame. This measures
the browser mix before any audio device or Bluetooth latency.

The report lists mixer decisions with the active voice count at the start
of the frame, at the decision and at the end of the frame. At 88 voices the
mixer reserves the last eight slots for higher priorities. The check counts
a skipped background shot, shield contact or non-explosive hit as `prioritized`
only if the mixer reported that decision for the same event in the same frame.
Unexplained omissions, lost arrivals,
explosions and late attacks still fail. For fighter launches, `beforeGainMs`
measures the filtered attack before distance gain and `mixedMs` measures it
after panning. Only the latter determines the 50 ms verdict. Compare the
scheduled gain targets `targetStart` and `targetMax` and their camera views
to see how a camera cut changes the level. Use `--window 15,17.7` for three
passes over the Arcturus launch or `--seed 3-0010 --window 55.2,59.5` for
the collision. Add `--speed 0.5` or `--speed 2` to test the other playback
speeds. All three passes run before the check reports any failure.

```sh
python tools/sound_sync.py
```

The audio soak test seeks into a gravity well at all three speeds and
runs 12 accelerated battles in Chrome, cycling speeds between battles. It checks the
live output near each finale, late opt-in, battle transitions, pause, mute
and recovery from an interrupted audio clock. An extra burst after each
battle exercises the 96-voice limit and node cleanup.

```sh
python tools/sound_soak.py
```

The live audio endurance test plays 3 minutes of real-time combat in Chrome
(crossing the battle rollover) and checks that the audio clock tracks real
time, output stays audible and finite, parameter automation stays bounded and
the watchdog recovers from an unexpected suspend.

```sh
python tools/sound_live.py
```

The headset smoke test emulates a visitor with two eyes and two controllers through the guided tour and free flight, using the actual WebGL renderer. The flight test does the same for mouse, keys, gamepad and touch.

```sh
python tools/xr_check.py
python tools/flight_check.py
```

Make a contact sheet of every hull in a battle

```sh
uv run --with playwright --with pillow python tools/shipyard.py yard.png 2-0003 9
```

For a reproducible clip, specify the first second and duration separately.

```sh
python tools/capture.py --seed rhea --times 10.5 --video 10
```

## Credits

The sound design combines original synthesis with [ElevenLabs Sound Effects](https://elevenlabs.io/sound-effects). The resulting edits are embedded in Armada for use within the game. [ElevenLabs terms, Exhibit 4](https://elevenlabs.io/creative-terms) cover the generated material.

The renderer bundles [Three.js](https://threejs.org/) with its [MIT notice](docs/three-license.txt). The generation approach draws inspiration from the mirrored shapes and modular construction of [Michael Davies’ SpaceshipGenerator](https://github.com/a1studmuffin/SpaceshipGenerator). Its [license](https://github.com/a1studmuffin/SpaceshipGenerator/blob/master/LICENSE) distinguishes MIT for the software from CC BY 3.0 for its output. Armada has an independent JavaScript geometry generator and uses no code, models or textures from that project.
