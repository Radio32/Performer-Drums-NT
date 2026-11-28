# D-9000: quick reference

Version 0.9.0-beta.2. A drum machine with a pattern player, an 8-voice sampler and an FX chain in
one disting NT algorithm.

> **BETA, for invited testers only. Please don't share it yet.** Tell us what you find on the
> Discord thread you were invited to.

## Getting started

1. Copy `D9000.o` to `programs/plug-ins/` on the NT's card, and kit folders (e.g.
   `001-Zippy/`) into `samples/`.
2. Add **D-9000 BETA** to a preset (a splash shows the version for a moment; any control clears
   it). If the NT shows one parameter at a time, press
   **button 2** to switch to the plug-in's own screen.
3. Play MIDI on **channel 10** (drums) and **channel 9** (sampler), or patch gates into
   **inputs 1–8** (below).

## Outputs and inputs

| What | Where |
|---|---|
| Drum mix | outputs **1+2** |
| A single drum voice | output **3** or **4** (OUT on the voice's ROUTE bank) |
| Sampler | outputs **5+6** |
| FX (everything sent to it) | outputs **1+2**, mixed with the drums (OUTPUT on the FX lane: 1/2, 3/4, 5/6 or 7/8) |
| Drum triggers | inputs **1–8**: BD 1, SNR 2, CHH 3, OHH 4, CLP 5, P1 6, P2 7, CYM 8 |
| Accent (one for all voices) | none until you set **Accent input** (standard view, MIDI/CV page) |
| External input to the FX | input **11** (mono; R can be set to another input) |
| Clock for the pattern player | input **12** (4 PPQN by default) |

Every input and output is a parameter in the standard view, so any of them can be moved to
another bus. The NT's inputs are shared by all algorithms: if another algorithm uses input 1–8
for something else, set the voice's Trigger input to none, or Input to MIDI (MIDI bank).

## Reading the screen

| Row | Shows |
|---|---|
| Top line | The page (DRUMS, SAMPLER, or FX in the FX view), then: the kit, COMP (threshold or OFF), OUT on DRUMS; MIDI (channel), OUT on SAMPLER; IN, OUT in the FX. In the middle, **CPU**: this algorithm's share of the NT's processor (LOADING while a sound loads). Bright, with a line under COMP … OUT, when MASTER is selected |
| Second line | Tiny: the slot and its details (choke group, key range, Source). Large: its sound or what it is. On the right: the bank tabs, the one on the pots underlined. `SHIFT: …` while Shift is held or locked |
| Slots | 8 drums (a choke letter; a small mark when on output 3 or 4), 8 sampler voices (dim without a sound), or the 4 FX stages. The selected one is framed; a hit flashes it. While a pattern plays, a short line under the drum slots runs along with the 1/16s of the bar, bright on the beats |
| Bottom | Each pot's setting: a tiny name (`^` with Shift) over its value. Dimmed when it does nothing (AR times in One shot) |

## The controls

| Control | Does |
|---|---|
| **Encoder L** turn | Selects. On DRUMS: KIT, PATTERN, MASTER, then the drum slots. On SAMPLER: MASTER, then S1–S8. In the FX: FX MASTER, then the stages |
| **Encoder R** turn | Next or previous bank (the tabs on the right). On **KIT**: changes the kit |
| **Encoder L** push | Next bank, round and round. On the **PLAY** tab: play and stop the pattern |
| **Pots L, C, R** | The bank's first three settings, named above each pot |
| **Shift + pots** | The bank's other three (names marked `^`) |
| **Pot push** | Resets that setting |
| **Shift + encoder L** turn | Switches page: DRUMS ↔ SAMPLER |
| **Shift + encoder L** push | Opens the list: sounds for a slot, kits on KIT or DRUMS MASTER |
| **PLAY** | The button under Shift (button 3): play / stop the pattern player, on any page. Shift + PLAY: REC (to come) |
| **Shift** | Button 4. Hold it, or **double-tap to lock** it (`SHIFT LOCK` on screen); the next press unlocks. Shift + turn twice in a row doesn't lock it |

**In a list:** turn browses (each sound plays as you go), push loads, Shift + push cancels,
Shift + turn jumps 10 (a folder on the sampler).

**The FX** live on DRUMS MASTER's **FX** tab (MAIN · COMP · FX · MIDI). Turn encoder R onto it
and the drum slots become DRIVE, REVERB, DELAY, TAPE: encoder L picks one, encoder R its banks.
To leave, go back to FX MASTER (encoder L left) and turn encoder R on to COMP or MIDI.

## The banks

Pots | with Shift. Encoder R or encoder L's push moves between the banks of a slot.

**DRUMS**

| Slot | Bank | Pots | With Shift |
|---|---|---|---|
| KIT | | encoder R changes the kit | |
| PATTERN | PATTERNS | Pattern (slot P1–P64), Tempo, Swing | Run in |
| | CHAIN | Follow | |
| MASTER | MAIN | Out, Low (shelf), High (shelf) | Comp mix, Low freq, High freq |
| | COMP | Comp (threshold, clockwise to OFF), Ratio, Attack | Gain, Knee, Auto (make-up) |
| | FX | FX In (input 11), FX Out, Output (1/2, 3/4, 5/6, 7/8) | |
| | MIDI | MIDI channel, Input, Velocity | CV velocity, Accent (threshold), Program change |
| BD … CYM | VOICE | Drive, Pan, Level | Pitch, Decay, Tilt |
| | ROUTE | Send, Out (MIX, 3, 4), Choke (A, B) | Velocity depth, MIDI note, Trig in |

**SAMPLER**

| Slot | Bank | Pots | With Shift |
|---|---|---|---|
| MASTER | MAIN | Out, MIDI channel | |
| S1 … S8 | VOICE | Attack, Release, Pitch | Drive, Pan, Level |
| | KEYS | Root, Low, High | Mode (One shot, AR), Tilt, Send |

**FX** (DRUMS MASTER's FX tab)

| Slot | Bank | Pots | With Shift |
|---|---|---|---|
| FX MASTER | FX | FX In (input 11), FX Out, Output (1/2, 3/4, 5/6, 7/8) | |
| DRIVE | DRIVE | Amount, Colour, Tone | Curve (Sine, Soft, Square, Hard), Hi cut, Mix |
| REVERB | MAIN | Source, Input, Mix | Size, Decay, Tilt |
| | MORE | Spin, Predelay, Damp | |
| DELAY | MAIN | Source, Input, Mix | Time, Feedback, Stereo |
| | MORE | Sync (free, MIDI clock), Offset, Tone | Wobble, Dirt |
| TAPE | TAPE | Comp, Speed, Tape | Colour (7.5, 15, 30 ips), Wow, Mix |

## The FX chain

1. The voices' sends and inputs 11+12 go into **DRIVE**.
2. **REVERB** and **DELAY** each take a blend of the dry sends and the Drive's output.
3. **DRIVE**, **REVERB** and **DELAY** each go into **TAPE**, at their own Mix.
4. **TAPE** comes out on outputs 1+2 with the drums (OUTPUT on the FX lane picks another pair).

- **Send** (a voice's ROUTE or KEYS bank) is how much of it goes to the FX, after level and pan.
- **Source** on Reverb and Delay blends the dry sends (DRY) with the Drive's output (DRIVE).
- **Mix** on Drive, Reverb and Delay is each stage's level into Tape. Mix on Tape is dry
  against processed.
- **To hear it:** raise a voice's Send: the FX play on **outputs 1+2** with the drums. Out of the box Reverb
  and Delay are at full Mix and read from the Drive (Source = DRIVE), whose Amount starts at 0,
  so the sends reach them nearly clean. Drive's own Mix into Tape starts at 0.
- **Delay Sync** on MIDI clock turns Time into note values (1/32 to 1/1, dotted, triplets).

## Playing it

**MIDI drums** (channel 10, General MIDI notes; MIDI note on the ROUTE bank changes them):

| BD | SNR | CLP | CHH | OHH | P1 | P2 | CYM |
|---|---|---|---|---|---|---|---|
| 36 | 38 | 39 | 42 | 46 | 37 | 45 | 49 |

**CV:** gates on **inputs 1–8** play the voices out of the box (Input is MIDI+CV by default;
a hit that arrives by MIDI and CV at once plays once). A gate fires above 1 V. Each voice's
**Trigger input** (TRIG IN, Shift + pot R on the ROUTE bank) can be any input, another
algorithm's output or an aux bus, or OFF; several slots can share one input and play together. For accents, set **Accent input** (one input for all
voices): without accent a hit plays at Velocity (default 90); at or above the Accent threshold
(default 0.5 V) it plays at 127. CV velocity set to Gate V uses the gate's voltage instead
(5 V = 127).

**Program change** N selects kit `NNN-…` (on by default; Program change on the MIDI bank).

**Sampler:** see below.

## The pattern player

Plays drum patterns: 64 **pattern slots** of D-9000's own, and a **chain** that plays them in an
order, for so many bars each, like the Conducting Performer's DRUM CHAIN. The slots are filled
from a `DRUMS.LIB` file (the Conducting Performer's pattern library, made and edited with the
[Library Manager](https://radio32.github.io/Performer-Library-manager/)) at
**`/samples/DrumkitLib/DRUMS.LIB`** on the NT's card. It needs disting NT firmware 1.20 or later
(beta when written), for its filesystem API.

**PATTERN** on DRUMS, the second stop of encoder L (KIT, PATTERN, MASTER, the drums): "PATTERN"
on the left, what plays above it, and two tabs on the right, **PATTERNS** and **CHAIN**, picked with
**encoder R** like MASTER's. The pots are the tab's: on PATTERNS, Pattern (the slot, P1–P64; it
plays when the playing one ends), Tempo (`PATTERN`: the pattern's own BPM, or 40–300), Swing
(`PATTERN`: its own, or 50–75 %) | Run in; on CHAIN, Follow. Play and stop: the PLAY button.
**Push encoder R: into the tab's page**:

**PATTERNS** (what's in the 64 slots): 16 slots at a time (1–16, 17–32, 33–48, 49–64, following the
selected one), each with its library number under it (numbered from 000, as on the Performer and in
the Library Manager).
- **Encoder L** selects a slot, and cues it: it plays when the playing pattern ends.
- **Pot L, LIBRARY:** the slot's library pattern; turn to put another in (while it plays, from the
  next bar). **Pot C, STYLE:** jumps to the first pattern of each style in the library.
  **Pot R, CLEAR:** turned all the way right, empties the slot.
- **Push:** the library as a list, by name, each with its first bar as `X`, `x` and `.`; push
  loads, Shift + push cancels.

**CHAIN** (the song): MASTER at the left, then the chain's entries, four on the screen, each with its
slot, its bars, its first bar's hits and how far it has played. **When there's a chain, it plays;**
without one, the Pattern slot does.
- **Push encoder L: add an entry**, after the selected one (a copy of it, and on to it); on
  MASTER, at the end (the Pattern slot, one bar). Turn, push, turn, push: a song.
- **On MASTER:** pot FOLLOW (the page follows the entry playing).
- **On an entry:** pots PATTERN (its slot), BARS (1–64), and ACTION: turn it to DELETE,
  DUPLICATE, INSERT or CLEAR CHAIN, **push pot R to do it**.
- An entry plays its slot for its bars: a shorter pattern repeats, a longer one is cut off. After
  the last entry the chain starts again.

**Both pages:** encoder R switches between them; **push encoder R to go back** to DRUMS. The top
line shows the tempo (or MIDI CLK) and what's playing (`> P3`, `> 2/5` in the chain, or STOP).

- **The clock input** (input 12 by default, Clock rate 4 PPQN: a pulse a 1/16): pulses arriving
  start the player from step 1; when they stop (half a second, or three pulses), it stops. Rates:
  1, 2, 4, 8, 24, 48 PPQN; at 1 or 2 the steps between pulses are spaced from the pulses' rate.
- **Play and stop** also with MIDI Start / Continue / Stop, or a gate on Run input (from step 1).
- **Clock:** the clock input's pulses first, else MIDI clock when one is coming in (6 clocks a
  1/16, the first after Start is step 1), else the tempo.
- **Swing** works as on the Performer: every second 1/16 is late, up to 75 % of the pair.
- **Hits** play like MIDI ones: an accented step at velocity 127, the others at Velocity (MIDI
  bank). Only the drum voices the algorithm has (Drum voices) play.
- **Presets** keep the 64 slots and the chain (up to 64 entries) in full: they don't need the library to play.
- **The first time** a library is found, it fills P1–P16 with its first 16 patterns; P17–P64 start empty.
- **The file** is read when the card is found and when you go into the PLAY section. Version 6
  only, up to 64 KB (about 400 patterns). The NT only reads it, never writes.
- **If it isn't there**, PATTERN says so: `NOT FOUND`, `ISN'T VERSION 6`, `IS OVER 64 KB`,
  `HAS NO PATTERNS` or `IS DAMAGED`.

## Kits

- A kit is a folder `NNN-Name` in `samples/` (nested folders are fine), e.g. `012-Sampling`.
- Files go to voices by name: `KICK`/`BD`/`KIK`, `SNARE`/`SD`/`SNR`, `CLAP`/`CP`/`CLP`,
  `HH`/`CH`/`CHH`, `OH`/`OHH`, `TOM`/`RIM`/`P1`, `COW`/`SHAKER`/`P2`, `CRASH`/`RIDE`/`CYM`. Other
  files fill the free voices in alphabetical order.
- Velocity layers and round robins (`_V1`, `_RR1`) aren't played yet: only the first file
  per voice, alphabetically.
- The [Library Manager](https://radio32.github.io/Performer-Library-manager/) makes kit folders
  from your own sounds.
- Any voice can have its own sound: Shift + push on the slot opens the list.

## The sampler

Eight voices (S1–S8) of musical sounds from the SD card, played from MIDI on **channel 9**, out on
**outputs 5+6**.

**It can:**
- **Play any WAV file on the card:** Shift + push on a slot lists every file (Shift + turn jumps
  a folder, each sound plays as you browse, push loads it). Mono or stereo, any sample rate.
- **Play chromatically:** each voice answers the notes between **Low** and **High**,
  transposed from **Root**, plus **Pitch** (±24 semitones). A sound with a note in its name
  (`Piano_C3.wav`) sets Root when chosen.
- **Layer and split:** voices with overlapping ranges play together; side by side they make a
  keyboard split.
- **Play up to 4 notes per voice** (a fifth takes over the oldest).
- **Shape each note:** **One shot** plays the whole sample; **AR** fades in over Attack (0 to
  10 s) while the key is held and out over Release (1 ms to 10 s) when it's let go.
- **Mix:** per voice Drive, Tilt, Pan, Level and Send (to the FX); Out on SAMPLER MASTER.
  Velocity sets the level.

**It can't (yet):** record (inputs 11+12 go only to the FX), loop, set start and end points,
play velocity layers, filter, or be played from CV. Sounds are chosen on the screen, not by MIDI.

**Memory:** the eight voices share **Sampler memory MB** (2 MB by default, about 21 s of mono or
10 s of stereo at 48 kHz). A sound that doesn't fit is cut short. Raise it when adding the
algorithm if the NT has room.

## The standard view (the NT's parameter pages)

Button 2 switches between the plug-in's screen and the NT's standard view, which lists every
parameter, page by page. Everything here can be mapped to CV, MIDI or I2C in the NT's usual way.

| Page | Parameters (default) |
|---|---|
| Kit | Kit (the first kit folder) |
| MIDI/CV | MIDI channel (10), Input (MIDI+CV), Normal velocity (90), CV velocity (Accent), Accent input (none) |
| BD, SNR, CHH, OHH, CLP, P1, P2, CYM | Pitch (0), Decay (100 %), Tilt (0 dB), Drive (0 %), Pan (C), Level (0 dB), Send (0 %), Velocity depth (100 %), Choke group (CHH and OHH: A, others Off), MIDI note (GM), Trigger input (1–8), Own output (none: the mix) |
| Master | Master volume (0 dB), Low shelf (0 dB), Low shelf freq (80 Hz), High shelf (0 dB), High shelf freq (10 kHz) |
| Compressor | Compressor (Off), Threshold dBu (0), Ratio (4:1), Attack (15 ms), Mix (100 %), Comp gain (0 dB) |
| Routing | Output L (output 1), Output R (output 2; none: mono on L), Output mode (add) |
| Pattern | Pattern (the slot playing, P1), Pattern tempo (Pattern), Pattern swing (Pattern), Run input (none), Clock input (input 12), Clock rate (4 PPQN) |
| Sampler | Sampler MIDI channel (9), Sampler level (0 dB), Sampler out L (output 5), Sampler out R (output 6) |
| S1 … S8 | Pitch (0), Mode (One shot), Attack (0), Release (100 ms), Tilt (0 dB), Drive (0 %), Pan (C), Level (0 dB), Send (0 %) |
| FX drive | FX drive (0 %), colour (0), tone (0), curve (Soft), hi cut (Off), Drive mix (0 %) |
| FX reverb | Reverb source (Drive), input (100 %), mix (100 %), size (50 %), decay (60 %), tilt (0 dB), spin (30 %), predelay (10 ms), damping (30 %) |
| FX delay | Delay source (Drive), input (100 %), mix (100 %), time (375 ms), feedback (35 %), stereo (mono), sync (Free), division (1/8.), offset (0 ms), tone (60 %), wobble (20 %), dirt (0 %) |
| FX tape & out | Tape comp (0 %), comp speed (50 %), drive (0 %), colour (15 ips), wow (0 %), mix (100 %), FX in L (input 11), FX in R (none: mono on L; input 12 is the clock), FX input level (0 dB), FX level (0 dB), FX out L (output 1), FX out R (output 2) |

**On the screen only** (saved in presets, not parameters, so they can't be mapped): the 16
pattern slots and the chain; each slot's
sound, the sampler voices' Root, Low and High, Knee and Auto make-up (COMP bank), Accent threshold
and Program change (MIDI bank). The NT takes about 240 parameters per algorithm; this one uses 231.

## Specifications (when adding it)

| Specification | Range | Default |
|---|---|---|
| Drum voices | 1–8 | 8 |
| Drum memory MB | 1–32 | 2 |
| Sampler memory MB | 1–32 | 2 |

With the defaults the algorithm needs about 5.3 MB of DRAM.

## Presets

Presets save the kit and every chosen sound by name, so adding folders to the card changes
nothing. Every setting is saved by name too, so presets from earlier versions load. With the
NT's Settings → "Load last preset" on, the last preset's kit comes back at power-on.
