# Armada listening session

All seven input files below are public HQ MP3 previews of recordings released
under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
Links go to the individual author's description and dedication on Freesound.
`recordings.py` pins the CDN identifier and SHA-256 of each preview. Use
those versions for the edit points in `cuts.py`.

| ID and local file | Recording | Use | License |
| --- | --- | --- | --- |
| demolition · `125937.mp3` | [merrimack-st-demolition.aif, alienistcog](https://freesound.org/people/alienistcog/sounds/125937/) | Controlled demolition, short rumbles and impacts | CC0 1.0 |
| dynamite · `160797.mp3` | [120527 05 Dynamite 1.WAV, Evan Cruder](https://freesound.org/people/Evan%20Cruder/sounds/160797/) | Detonation and natural mountain echo | CC0 1.0 |
| distant · `415293.mp3` | [Cannon shots.wav, Andykub](https://freesound.org/people/Andykub/sounds/415293/) | Distant airshow cannon fire | CC0 1.0 |
| thunder · `505113.mp3` | [Thunder, Close, Fission9](https://freesound.org/people/Fission9/sounds/505113/) | Thunderclap and rolling decay | CC0 1.0 |
| launch · `613617.mp3` | [Rocket Launch Rumble (Geofon recording), felix.blume](https://freesound.org/people/felix.blume/sounds/613617/) | Ground vibration from a rocket launch | CC0 1.0 |
| arrow · `388036.mp3` | [arrow whoosh.wav, saturdaysoundguy](https://freesound.org/people/saturdaysoundguy/sounds/388036/) | Arrow passing a microphone | CC0 1.0 |
| pass · `329029.mp3` | [meteor flyby, humanoide9000](https://freesound.org/people/humanoide9000/sounds/329029/) | Cardboard and brush foley | CC0 1.0 |

The edits below use separate sources for the two listening directions.
All edits are mixed down to mono and use fixed playback speeds, some in
reverse. Levels and fades are set per layer. Filtering, gentle gain control
and resampling precede the 16-bit linear PCM export at 8 kHz. The player
decodes the WAVs at 48 kHz, pans selected events, limits the mix and rolls
off the treble. It attenuates bass in the stereo difference signal. The jump
and final explosion are identical across channels for headphone checks.

| Embedded WAV files | Recording IDs | Source licenses |
| --- | --- | --- |
| `arrival`, `magazine`, `gun0`, `gun1`, `gun2` | demolition, distant, dynamite | CC0 1.0 |
| `bolt0`, `bolt1`, `rupture0`, `rupture1`, `rupture2`, `hull` | demolition, dynamite | CC0 1.0 |
| `intake` | demolition, distant | CC0 1.0 |
| `aperture`, `collapse` | launch, pass, thunder | CC0 1.0 |
| `pulse0`, `pulse1`, `pulse2` | arrow, pass, thunder | CC0 1.0 |
| `breach0`, `breach1` | launch, thunder | CC0 1.0 |
| `transit` | pass, thunder | CC0 1.0 |
| `well`, `drift` | launch, pass | CC0 1.0 |

## Reproduce the comparison

This archived comparison predates the current sound design. The ten WAVs in
[`src/audio`](../../src/audio) are the same `aperture`, `collapse`, `pulse0`,
`pulse1`, `pulse2`, `breach0`, `breach1`, `transit`, `well` and `drift`
cuts listed above. The current game build excludes these WAVs.
Regenerating the listening page does not alter the game files.

Run from the repository root with Python, NumPy, SciPy, curl and FFmpeg. Only the optional initial download uses the network.

```sh
python tools/listen/score.py --fetch
```

Open `review/t700/armada.html` directly. It embeds all audio and scores
and needs no server. For offline edits, run the same script without
`--fetch`. Sources and listening copies stay in the ignored review folder.
Each 70-second take contains a six-second jump, a minute edited from the
Arcturus timeline (12–72 s) and a separate four-second finale. These are
listening edits, so a change of scene or camera will not change the score.

To check the actual decoded stereo mixes and playback controls, install
Python Playwright and Chrome and run the following command.

```sh
python tools/listen/check.py
```

# Heavy weapons and shields

`arsenal.py` cuts twenty of the game's effects from public HQ previews on
Freesound. Each author has released the recording under
[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/),
checked on the recording's own page on 23 December 2026. The script pins the
CDN identifier and the start of the SHA-256.

| Name | Recording | Used in |
| --- | --- | --- |
| tank | [Tank Shots, qubodup](https://freesound.org/s/239135/) | driver, driverhit, shatter, shardhit, embed, rcs |
| strike | [Close lightning strike 2018 07 07, csengeri](https://freesound.org/s/434359/) | driver, driverhit, vortexhit, prismhit |
| cannon | [Cannon Shot, qubodup](https://freesound.org/s/187767/) | driver, arcbolt, vortex, prism, shard, splinter |
| crack | [Closeup Thunder Strike 01, loganzsound](https://freesound.org/s/840628/) | driver, arcbolt, archop, prismhit, shardhit, splinter |
| rolling | [Distant Thunder 4, Fission9](https://freesound.org/s/581125/) | vortex |
| tesla | [Big Tesla coil sound cut, follytowers](https://freesound.org/s/362975/) | drivercharge, arccharge, vortex, reboot, prismcharge, prism |
| discharge | [high-voltage-discharge-2, follytowers](https://freesound.org/s/415962/) | arcbolt, archop, vortexhit, prism, prismhit |
| ladder | [jacobs ladder from side, parabolix](https://freesound.org/s/449013/) | arccharge, arcbolt, vortexcharge |
| drone | [Tiny Hawk 2 short flight, Sadiquecat](https://freesound.org/s/677833/) | swarm |
| flyby | [Quadcopter Flyby (Multiple), 5deMayo](https://freesound.org/s/524331/) | swarm |
| pass | [meteor flyby, humanoide9000](https://freesound.org/s/329029/) | drivercharge, vortexcharge, vortex, vortexhit, prismcharge, shard, rcs |
| glass | [Slow Motion Glass Shatter, bevibeldesign](https://freesound.org/s/349905/) | driverhit, shatter, prismcharge, prism, prismhit, shardhit, splinter |
| ice | [Ice break, humanoide9000](https://freesound.org/s/329744/) | reboot, shard, embed |

`shatter` also contains the game's original `collapse` clip.

```sh
uv run tools/listen/arsenal.py --fetch
```

Direction A leans on thunder and cannon, B on electricity. `--only name ...`
leaves the other clips untouched. Add
`--direction b` to build the other one, or `--listen` to write listening
copies to the ignored review folder without changing the game.

# Explosions

`explosions.py` cuts 27 effects from the recordings below and eight of the
arsenal's. All are public HQ previews released under
[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/),
checked on each recording's page on 23 December 2026. The falling bass note
in every bang is synthesised. `coreburst` also contains the game's original
`reactor` clip, which stays in the bank for rebuilding.

| Name | Recording |
| --- | --- |
| big | [Big Explosion, qubodup](https://freesound.org/s/741173/) |
| huge | [Huge Explosion, qubodup](https://freesound.org/s/741174/) |
| massive | [Massive Explosion, qubodup](https://freesound.org/s/741175/) |
| illegal | [Illegal Explosion, qubodup](https://freesound.org/s/840508/) |
| punchy | [BOOMING PUNCHY EXPLOSION - close, misosound](https://freesound.org/s/251759/) |
| film | [Big Explosions Some Debris, craigsmith](https://freesound.org/s/483295/) |
| scrap | [Explosion with Metallic Debris, craigsmith](https://freesound.org/s/438522/) |
| crash | [Huge Explosion Part 3 - Long Crash, bevibeldesign](https://freesound.org/s/366086/) |
| rubble | [Explosion and Rubble/Debris, deleted_user_1887925](https://freesound.org/s/132929/) |
| volcano | [Volcano explosion with debris, craigsmith](https://freesound.org/s/675740/) |
| small | [Explosion 1, magnuswaker](https://freesound.org/s/523089/) |
| bolt | [Very close lightning strike, Simon Spiers](https://freesound.org/s/437243/) |
| deep | [Deep Explosion with Falling Debris, Robo9418](https://freesound.org/s/841831/) |
| fall | [Big falling debris (crash), xkeril](https://freesound.org/s/703247/) |
| creak | [Long Metal creaking, AyaDrevis](https://freesound.org/s/878048/) |
| plates | [Debris Falling on Tank 1, Richard27](https://freesound.org/s/530209/) |
| rocks | [Small Rockslide, craigsmith](https://freesound.org/s/438684/) |
| open | [Huge Explosion, unfa](https://freesound.org/s/259300/) |

```sh
uv run tools/listen/explosions.py --fetch
```

Takes of one pool are matched in loudness as the ear weighs it. `--listen`
writes copies to the ignored review folder without changing the game.
