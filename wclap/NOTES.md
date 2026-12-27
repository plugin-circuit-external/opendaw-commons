# Glitchfest, Simple Sine and Xenon

WCLAP ports of three plugins from [openDAW Commons](https://github.com/andremichelle/opendaw-commons) by André Michelle (commit
`7ae8a94`), built from the original's sources with threads. Not official builds. Glitchfest and Xenon are MIT, Simple Sine is CC0-1.0, as their
`meta.json` say. The other folders in `wclaps/` are not part of this.

Build: `scripts/build-port.sh ../opendaw-commons glitchfest` in `circuit-forge`, likewise `simple-sine` and `xenon`.

## Sound

Compared with the author's own bundles at 44.1 and 48 kHz, 16 s each in 4 scenes: a transport that starts, stops, jumps and changes its
tempo, notes, moving parameters, blocks in all twelve rows of Glitchfest and a sample in Xenon. All output is the same to the bit, and
so are the saved states.

## What was changed

- Glitchfest and Xenon: the queue of the page's edits is atomic. The original is made for hosts with one thread; natively the
  audio has its own.
- Both tell the host the new values after loading a state, and a value in a state that is not a number becomes the parameter's minimum. A sample rate
  that is not a number is refused.
- Glitchfest takes an input sample that is not a number as silence. Before, a single one stayed in its history.
- Xenon: the editor's status could read the length of a sample that was just freed, when a new one came in. The two pointers now change in the safe order.
- Xenon's page is transparent and made for openDAW's dark device panel. In a window it has that panel's colour behind it, or its light text
  would stand on white. The panel now loads `/index.html?panel` and stays transparent.

## What to know

- Glitchfest starts with empty patterns, so it passes the sound on until a block is drawn.
- Xenon is silent until a sample is loaded. For the automatic check there is `xenon-check-state.bin`: the state of a new Xenon with half a second of a
  110 Hz sawtooth at 8 kHz as its sample, calculated by `xenon-check-state.mjs`. No recording is in it, and it isn't in the bundle.
- Simple Sine: the original has no editor and doesn't save its gain. This one has `circuit-forge`'s own editor (`docs/page.md` there), which also
  saves the gain with the project. It says it understands MIDI but only plays CLAP notes.
- A state of Xenon that ends too early is refused, but the parameters before its end are already loaded.
- A reset by the host clears Glitchfest's buffers (20 s of history, 4 s for Throw) on the audio thread: about 9 MB at 48 kHz, 37 MB at 192 kHz. The
  original does the same. How long that takes was not measured.
- Not tested: in a DAW and in openDAW.
