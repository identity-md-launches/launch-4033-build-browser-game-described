# Night Ferry: design

## Overview

Night Ferry is one slow evening on a harbour, from late afternoon to night. The player rows a small
wooden ferry between four jetties, carries whoever waves, lights paper lanterns by passing close to
them, delivers a crate of oranges, rings the bell for the lighthouse keeper and stops for the
fireworks. It cannot be failed. The day ends when the last lantern is lit.

The whole look rests on one contrast: a cool blue bay against warm paper light. The picture starts
gold and even, and gets darker and warmer as lanterns are lit. Everything on screen that asks for
attention uses the lantern colour; nothing else does.

Two layers have different owners:

- **The game** (`src/game`): the 3D world, the pins and prompt drawn over it, the wording, and three
  theme colours (`src/game/index.ts:629`).
- **The kit** (`src/platform`, not changed): title, pause, settings, controls and end screens, the
  objective line, meters, counters, notices and touch buttons.

## Colors

### Interface tokens set by the game

| Token | Value | Used for |
| --- | --- | --- |
| accent | `#ffb35c` | Objective bar, evening meter, destination pin, key chip |
| ink | `#f6ead2` | HUD text, pin labels, the ring on a waiting passenger |
| surface | `#141a33` | Tint behind the kit's screens |
| label back | `rgba(16, 20, 38, 0.8)` | Behind every pin, pin label and prompt |
| chip ink | `#1a1626` | The key letter on an accent chip |
| crate | `#ff9a3c` | Crate pin |
| bell | `#f0c25a` | Lighthouse pin |
| lantern | `#ff8f52` | Unlit lantern pin |
| watch | `#b9c8ff` | Fireworks pin, the one cool pin |

Contrast on the label back, computed over a pure white and a pure black view:

| Colour | Over white | Over black | Needs |
| --- | --- | --- | --- |
| ink (text) | 8.2 | 15.9 | 4.5 |
| accent | 5.5 | 10.7 | 3 (icon) |
| crate | 4.6 | 9.0 | 3 (icon) |
| bell | 5.9 | 11.3 | 3 (icon) |
| lantern | 4.3 | 8.4 | 3 (icon) |
| watch | 6.0 | 11.5 | 3 (icon) |
| chip ink on accent | 10.0 | 10.0 | 4.5 |

Pins differ by drawing as well as by colour: figure, arrow, orange, bell, lantern, burst.

### The evening

The light is a list of hours in `src/game/sky.ts`, blended by time of day. Sky, sun or moon, haze,
ambient light and water all read from the same entry.

| Hour (seconds of play) | Zenith | Horizon | Deep water |
| --- | --- | --- | --- |
| 0, late afternoon | `#4d86bd` | `#f2d3a4` | `#1c5a66` |
| 80, low sun | `#47699f` | `#f5ae72` | `#1d4a5e` |
| 125, sunset | `#35427c` | `#e58468` | `#1b3453` |
| 162, dusk | `#1d2a5e` | `#7f638f` | `#12213f` |
| 205, nightfall | `#0b1538` | `#2d3d6c` | `#0a1630` |
| 330, night | `#080f2b` | `#23315c` | `#081229` |

Lantern paper: `#ffa24a`, `#ff7a3a`, `#ffc873`, `#f2543a`, `#ffb15c`, `#f98f7d`.

## Typography

| Role | Face | Size and weight |
| --- | --- | --- |
| Game title | Rubik (kit) | clamp(34px, 5.4vw, 58px), 800 |
| Screen heading | Rubik (kit) | clamp(26px, 3.4vw, 34px), 800 |
| Body and buttons | Rubik (kit) | 15px, 500 to 600 |
| Objective, notices | System sans (kit) | 15px |
| Counter value | System sans (kit) | 26px wide, 18px on phones, tabular figures |
| Meter and counter label | System sans (kit) | 11px wide, 9px on phones |
| Prompt | System sans (game) | 15px, 600 |
| Pin label | System sans (game) | 13px, 600 |

Copy is plain and unhurried. Buttons and actions are one verb or noun: Play, Bell, Moor. Places keep
one name everywhere: Ferry Steps, Market Quay, Teahouse, Boatyard. No line tells the player off.

## Layout

The boat sits in the lower middle, so the view ahead stays clear. HUD pieces stay at the edges. The
game asks the kit which area is free and keeps pins and prompts inside it. A pin that would cover
another moves by 34px or is left out; its label is dropped before it overlaps anything
(`src/game/overlay.ts:73`). A target out of view is held at the edge with an arrow.

| Layout | When | What changes |
| --- | --- | --- |
| Wide | Default | Counters bottom right, notices centred, field of view 50 |
| Upright phone | Portrait, 600px or narrower | Counters under the meter, touch buttons bottom right, field of view 62, camera further back |
| Short | Landscape, 500px or shorter | Smaller counters, panel in two columns where needed |

The title and end screens leave the boat visible beside the panel on wide views.

## Elevation & Depth

- World: one sun or moon with shadows, local lamps at the jetties, haze with distance, planar
  reflection on the water, and a glow on anything brighter than white.
- Interface: flat label backs over the view, no shadows of their own. The kit's panel is the only
  raised surface.

## Shapes

- Prompt: a 38px pill (radius 19). Pin label and key chip: 24px pills (radius 12).
- Pin: a 28px circle with a 1.25px ring, or 2.5px for the current goal.
- World: rounded lanterns, soft hills, a hull with a steady curve; roofs and jetties give the straight
  lines.

## Components

| Component | Source | Behaviour |
| --- | --- | --- |
| Pin | `src/game/overlay.ts` | Marks a waiting passenger, destination, crate, lighthouse, lantern or the watching place. One main pin at a time |
| Pin label | `src/game/overlay.ts` | Shown for the main pin and for pins within 75 m |
| Prompt | `src/game/overlay.ts` | One line above the HUD, with the key on a chip for keyboard and controller |
| Objective | Kit | The next useful thing, never a deadline |
| Evening meter | Kit | How far the day has gone. It only rises |
| Counters | Kit | Lanterns lit of 15, passengers carried |
| Notice | Kit | What passengers and neighbours say. Three can wait; the last line of the evening is final |
| Touch buttons | Kit | Bell and Moor, 76 by 56px |
| Lantern group | `src/game/lanterns.ts` | Lights one lantern after another along its string |

Controls: move with W A S D or the arrow keys, the left stick or the touch stick. Look with the mouse, I J K L, the
right stick, or a drag on the right of the screen. Bell is Space or A. Moor is E or X.

The three quality levels change the picture only. Low has no reflection or glow, fewer trees and
fewer sparks. Medium has reflection and glow. High adds edge smoothing, a sharper reflection and
sharper shadows.

## Do's and Don'ts

- Do keep the accent for things the player can act on.
- Do let the light tell the time. The meter only supports it.
- Do build new surfaces with `surfaceMaterial` or `glowMaterial`. A plain bump-mapped material can
  give a pixel that is not a number, which the water turns into a white blot
  (`src/game/builder.ts:19`).
- Don't add a timer, a warning colour or a way to lose.
- Don't put text on the view without the label back.
- Don't put a lamp inside or right beside lantern paper. It burns out to white.

## Validation record

All checks used headless Chromium with software rendering, on the production build in `dist`.
The harness steps the game clock itself, so times are game time.

### Commands and play checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass |
| `npm run build` | Pass. Source check clean, 16 files. Script 842 kB (235 kB gzip), styles 67 kB |
| Keyboard, controller and touch, 19 checks | All pass: start, row, steer, look, bell, pause, three quality levels, quit, second day from zero, stays afloat at the shore |
| Idle player, whole day | Ends won at 5:24, progress never fell, health always 1, 15 of 15 lanterns lit, Play again starts from zero |
| Steered day, 960 by 540 | Ends won at 4:32, score 920, 7 carried, oranges delivered, keeper answered, 32 s of fireworks |
| Bad pixel scan, Medium, 12 moments from 1:54 to 4:28 | Clean. Three moments failed before the fix below |
| Drawing load | About 550,000 to 570,000 triangles and 125 to 175 draw calls a frame at the sampled moments |

The only console message is three.js saying that the shadow type the
kit asks for has been removed and that it uses another.

### Better Interface review

Screens reviewed: title, play at four hours, pause, end, at 960 by 540, 390 by 844, 844 by 390 and
320 by 568.

| Domain | Looked at | Findings |
| --- | --- | --- |
| Accessibility | Keyboard, controller and touch paths, target size, colour-only meaning | No open finding in the game layer. Pins differ by drawing |
| Layout | Overlap and clipping at four sizes | Fixed: the title panel hid the boat on wide views (`src/game/index.ts:611`). At 960 by 540 the end panel scrolls, and Play again starts below the fold |
| Writing | Every objective, prompt, notice and result line | Fixed: "the Market Quay" is now "Market Quay"; the last line of the evening can no longer be replaced (`src/game/index.ts:112`) |
| Typography | Sizes, weights, figures | Phone counter labels are 9px. This is the kit's style and is still open |
| Colors | Contrast of every label pair, day and night | No pair under its limit. HUD text straight on the view relies on the kit's text shadow and was judged by eye |
| UI | States, pins, prompts, picture faults | Fixed: a white blot on the water (`src/game/builder.ts:19`, `src/game/water.ts:70`) and a washed-out end screen (`src/game/picture.ts:16`) |

The design probe passed 14 of 16 checks. It ran before the white blot fix, which changed shaders
only. The two failures are in files this work may not change:

- `chrome`: the kit's panel has both a border and a shadow.
- `share`: `index.html` has no favicon, description, `og:title` or `og:image`.

### Not checked

- Frame rate on a real graphics card or a real phone.
- The sound by ear. It is generated and starts without errors.
- A screen reader. The kit's screens are ordinary HTML; the 3D view and its pins are drawn and have no
  text alternative beyond the objective line and notices.
- Browser zoom, and browsers other than Chromium.
