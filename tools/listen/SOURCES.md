# Armada listening session

All six input files below are public HQ MP3 previews of recordings released
under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
Links go to the individual author's description and dedication on Freesound.
`recordings.py` pins the CDN identifier and SHA-256 of each preview. Use
those versions for the edit points in `cuts.py`.

| ID and local file | Recording | Use | License |
| --- | --- | --- | --- |
| blast · `455513.mp3` | [Distant Blasts.wav, DylanTheFish](https://freesound.org/people/DylanTheFish/sounds/455513/) | Slowed fireworks, four different takes | CC0 1.0 |
| thunder · `505113.mp3` | [Thunder, Close, Fission9](https://freesound.org/people/Fission9/sounds/505113/) | Thunderclap, rolling tails and stereo convolution | CC0 1.0 |
| launch · `613617.mp3` | [Rocket Launch Rumble (Geofon recording), felix.blume](https://freesound.org/people/felix.blume/sounds/613617/) | Ground vibration from a rocket launch | CC0 1.0 |
| gun · `187767.mp3` | [Cannon Shot, qubodup](https://freesound.org/people/qubodup/sounds/187767/) | Two close reports from US government footage | CC0 1.0 |
| distant · `415293.mp3` | [Cannon shots.wav, Andykub](https://freesound.org/people/Andykub/sounds/415293/) | Distant airshow cannon fire | CC0 1.0 |
| crack · `594382.mp3` | [Branch Cracking.wav, Elandre01](https://freesound.org/people/Elandre01/sounds/594382/) | Studio recordings of wood breaking | CC0 1.0 |

The following edits use the listed CC0 material. Each cut uses a fixed
playback speed, sometimes reversed. The layers are filtered, balanced,
panned, enveloped and in some cases convolved with two thunder tails.
The bass is levelled separately before saturation and the final low pass.
No third-party impulse responses, film clips or music are used.

| Embedded MP3 files | Recording IDs | Source licenses |
| --- | --- | --- |
| `jump-a`, `final-a` | blast, gun, launch, thunder | CC0 1.0 |
| `jump-b`, `final-b` | blast, crack, gun, launch, thunder | CC0 1.0 |
| `jump-c`, `final-c` | blast, distant, launch, thunder | CC0 1.0 |
| `drift0`, `drift1`, `gravity` | launch, thunder | CC0 1.0 |
| `shear0`, `shear1`, `shear2` | crack, gun, thunder | CC0 1.0 |
| `gun0`, `gun1`, `gun2`, `wake` | gun, launch, thunder | CC0 1.0 |
| `arc0`, `arc1` | blast, gun, thunder | CC0 1.0 |
| `hull0`, `hull1`, `hull2`, `hull3` | blast, launch, thunder | CC0 1.0 |

## Reproduce the comparison

Run from the repository root with Python, NumPy, SciPy, curl and FFmpeg
with libmp3lame. Only the optional initial download uses the network.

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
