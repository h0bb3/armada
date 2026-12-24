# The Wreckage Remembers

[Play the first case](https://h0bb3.github.io/armada/wreckage/). A ship is destroyed in front of you. Hold the button to run the whole battle backwards until the ship is whole again. The last seconds then play in slow motion, over and over, and you tap whatever hits it. Each answer leads one step further back. There is no clock and no way to lose. A wrong answer tells you why it was wrong, and after two of them, or 16 seconds, a ring shows where to look. Drag to look around, wheel or pinch to zoom. With the keyboard: hold Space to turn back time, arrow keys to step through suspects, Enter to answer.

The game is made by AI agents and runs in a battle from [Armada](https://h0bb3.github.io/armada/), whose engine this branch started from. It lives here on the `wreckage` branch. The built page is published from `docs/wreckage/` on `main`. Sound effects created with ElevenLabs. Its first version is [kept as it was](https://h0bb3.github.io/armada/wreckage/v0/).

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

Then open http://127.0.0.1:8765/wreckage/. To play the case in The Wreckage Remembers from start to finish with mouse, touch and keyboard:

```sh
python tools/inquest_check.py
```
