# Armada

[Watch a battle](https://h0bb3.github.io/armada/) · [Return to Rhea Prime](https://h0bb3.github.io/armada/?seed=rhea)

A self-playing, real-time fleet battle in WebGL 2. Two opposing carriers, 48 escorts and 400 fighters meet above a ringed planet. After about three minutes the surviving fleet takes the field and the next system loads. No accounts, tracking, server simulation, model downloads, music files or external runtime dependencies.

Every link contains a seed. Copy it with the link beside the system name to replay the same encounter from the start. The timeline allows scrubbing, even while paused. The score starts with the sound button. Controls fade while watching and return on a tap or mouse movement.

| Input | Action |
| --- | --- |
| Drag | Look around and enter free flight |
| W A S D | Fly and strafe |
| Q / E | Ascend / descend |
| Shift | Boost |
| F | Switch between director and free flight |
| Space | Pause or resume |
| M | Sound on or off |
| H | Hide or reveal the controls |
| N | New battle |
| ? | Controls and separate music and effects levels |

On touch devices, use the left stick for movement, drag the view to turn and use the right buttons for altitude. Drag past the stick rim to boost. On compatible WebXR devices an experimental VR button starts a stationary viewpoint with head tracking. Fly with the left thumbstick and change altitude with the right. Headset performance and comfort require testing on physical hardware.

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
