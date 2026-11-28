# D-9000 for the disting NT

> **BETA, for invited testers only. Please don't share it or link to it yet.** You were invited
> on Discord: tell us there what you find, good or bad. Thank you for testing!

A drum machine with a pattern player, an 8-voice sampler and an effects chain in one plug-in for
the [Expert Sleepers disting NT](https://www.expert-sleepers.co.uk/distingNT.html), with its own
screen: select with the encoders, play with the pots.

**[Download the beta (0.9.0-beta.2)](../../releases/tag/v0.9.0-beta.2)** ·
**[Quick reference](QUICK-REFERENCE.md)** · [All releases](../../releases) ·
**[Try it in the browser](https://radio32.github.io/Performer-Drums-NT/sim/)** (D-9000, and the
coming S-9000 sampler: the plug-ins' own code, with made-up sounds; Web MIDI in Chrome and Edge)

## What it does

- **Drums:** eight voices (BD, SNR, CHH, OHH, CLP, P1, P2, CYM) from kit folders on the NT's
  card, each with Pitch, Decay, Tilt EQ, Drive, Pan, Level, choke groups and an FX send. A
  dbx 160X-style compressor and shelving EQ on the mix. Switch kits from the screen or by MIDI
  program change.
- **Patterns:** 64 pattern slots filled from a pattern library (`DRUMS.LIB`, edited with the
  [Library Manager](https://radio32.github.io/Performer-Library-manager/)), and a chain that plays
  them as a song. Runs from a clock on input 12, MIDI clock, or its own tempo; a PLAY button
  starts and stops it.
- **Sampler:** eight voices of any WAV file on the card, played chromatically from a root note,
  with key ranges for splits and layers, one shot or with an attack/release envelope.
- **FX:** a drive with four curves, a Dattorro plate reverb, a stereo delay that can follow MIDI
  clock, and a tape stage with wow, glue compression and saturation.
- **Playing it:** MIDI (drums on channel 10 with General MIDI notes, sampler on channel 9), or
  gates on inputs 1–8 with an accent input. Any slot can listen to any input, and several slots
  can share one.
- **Outputs:** drums and FX on 1+2, single drum voices on 3 or 4, sampler on 5+6. Every input
  and output can be moved to any bus.

It plays well with anything that sends MIDI, gates or a clock. It was made alongside
[Conducting Performer](https://github.com/Radio32/Conducting-Performer-docs), a fork of the
Performer sequencer firmware, whose drum tracks match its voices, notes, kits and pattern library.

## Installing

1. **Firmware:** the pattern player needs disting NT firmware **1.20** (a beta when this was
   written). On older firmware the plug-in won't load.
2. Download `D9000.o` from the [beta release](../../releases/tag/v0.9.0-beta.2) and copy it to
   `programs/plug-ins/` on the disting NT's SD card.
3. Copy kit folders into `samples/`, and a pattern library to `samples/DrumkitLib/DRUMS.LIB` (see
   below).
4. Power the NT on, and add **D-9000 BETA** from the algorithm menu. A splash shows the version;
   any control clears it. If the NT shows one parameter at a time, button 2 switches to the
   plug-in's own screen.

The [quick reference](QUICK-REFERENCE.md) has every control, page and parameter.

## Kits and patterns

Kits are not included. A kit is a folder named `NNN-Name` (for example `012-Sampling`) in
`samples/`, with up to eight WAV files. Files are given to voices by name: `KICK` or `BD`,
`SNARE` or `SD`, `CLAP` or `CP`, `HH` or `CH`, `OH`, `TOM` or `RIM`, `COW` or `SHAKER`, `CRASH` or
`RIDE`. Other files fill the free voices in alphabetical order.

Patterns come from a `DRUMS.LIB` file at `samples/DrumkitLib/DRUMS.LIB`. The
[Library Manager](https://radio32.github.io/Performer-Library-manager/) makes kit folders from your
own sounds and edits the pattern library, in the browser.

## Versions

Each [release](../../releases) lists what changed. The version also shows on the splash and in the
plug-in's description on the NT.

## Licence and credits

MIT licence, © 2026 Kolbjørn Lyslo (Radio32). See [LICENSE](LICENSE).

The reverb follows Jon Dattorro's "Effect Design Part 1" (JAES 1997), with
[el-visio/dattorro-verb](https://github.com/el-visio/dattorro-verb) as a cross-check. The delay
is in the spirit of [yonie/wetdelay](https://github.com/yonie/wetdelay). The compressor, drive and
tilt EQ are modelled on the dbx 160X, the Empirical Labs EL8 Distressor and the Tonelux Tilt; those
names belong to their owners. Built with the
[disting NT API](https://github.com/expertsleepersltd/distingNT_API) by Expert Sleepers.
