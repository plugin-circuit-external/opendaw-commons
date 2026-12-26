// Makes xenon-check-state.bin: node xenon-check-state.mjs <file with the state of a new Xenon> <output>
// The state of a new Xenon ends with an empty sample (name length, rate, frames). This puts in half a second of a 110 Hz sawtooth.
import {readFileSync, writeFileSync} from "fs"

const [, , input, output] = process.argv
const state = readFileSync(input), name = Buffer.from("saw"), rate = 8000, frames = 4000
const sample = Buffer.alloc(16 + name.length + frames * 2)
sample.writeUInt32LE(name.length, 0)
name.copy(sample, 4)
sample.writeDoubleLE(rate, 4 + name.length)
sample.writeUInt32LE(frames, 12 + name.length)
for (let i = 0; i < frames; i++) sample.writeInt16LE(Math.round((i * 110 / rate % 1 * 2 - 1) * 16000), 16 + name.length + i * 2)
writeFileSync(output, Buffer.concat([state.subarray(0, state.length - 16), sample]))
