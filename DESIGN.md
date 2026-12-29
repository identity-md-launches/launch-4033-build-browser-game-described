# Night Ferry: design

## Overview

Night Ferry is one slow day on a harbour, from late afternoon to night. The player rows a small wooden
ferry between four jetties. People carried leave candles; a candle and a lily pod netted from the bay
make a lily light; lily lights bring more people down to the water. It cannot be failed. The day ends
when the last lantern is lit, 6 to 7.5 minutes after it began.

The whole look rests on one contrast: a cool blue bay against warm paper light. The picture starts
gold and even, and gets darker and warmer as lanterns are lit. Everything on screen that asks for
attention uses the lantern colour; nothing else does.

Two layers have different owners:

- **The game** (`src/game`): the 3D world, the pins and prompt drawn over it, the wording, and three
  theme colours (`src/game/index.ts:869`).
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
| watch | `#b9c8ff` | Fireworks pin and aim, the one cool mark |
| pod | `#c4e39a` | Lily pod pin |
| lily | `#ffb9c0` | The lily light aim |
| aims back | `rgba(16, 20, 38, 0.7)` | Behind the small aims (`src/game/overlay.ts:17`) |

Contrast on the label back, computed over a pure white and a pure black view:

| Colour | Over white | Over black | Needs |
| --- | --- | --- | --- |
| ink (text) | 8.2 | 15.9 | 4.5 |
| accent | 5.5 | 10.7 | 3 (icon) |
| crate | 4.6 | 9.0 | 3 (icon) |
| bell | 5.9 | 11.3 | 3 (icon) |
| lantern | 4.3 | 8.4 | 3 (icon) |
| watch | 6.0 | 11.5 | 3 (icon) |
| pod | 6.9 | 13.3 | 3 (icon) |
| chip ink on accent | 10.0 | 10.0 | 4.5 |

On the aims back: ink 5.7 and 16.1, accent 3.8 and 10.8, and the weakest mark (lantern, not used there)
3.0 and 8.5. These are computed from the values, not measured on a rendered frame.

Pins differ by drawing as well as by colour: figure, arrow, orange, bell, lantern, burst, bud,
open flower.

### The evening

The light is a list of hours in `src/game/sky.ts`, blended by time of day. Sky, sun or moon, haze,
ambient light and water all read from the same entry. `src/game/day.ts` turns seconds of play into
the hour of light and holds every event of the day.

| Seconds of play | Clock | What the place is doing | Zenith | Horizon |
| --- | --- | --- | --- | --- |
| 0 | 4:30 pm | Bright afternoon, gulls, ducks, sails beyond the bay | `#3f8fd0` | `#d9e6e4` |
| 63 | 5:10 pm | The light turns gold | `#4d86bd` | `#f2d3a4` |
| 104 to 158 | 5:40 to 6:20 pm | A light shower: umbrellas, rings on the water, more pods | clouded | clouded |
| 148 to 208 | 6:10 to 6:55 pm | A rainbow over the town | `#47699f` | `#f5ae72` |
| 190 | 6:40 pm | Sunset; town lanterns light; the keeper starts blinking at 198 | `#35427c` | `#e58468` |
| 212 to 306 | 6:55 to 8:00 pm | Mist, fireflies, ducks to the reeds, sails gone | `#1d2a5e` | `#7f638f` |
| 300 to 342 | 8:00 to 8:25 pm | Fireworks | `#0b1538` | `#2d3d6c` |
| 345 | 8:30 pm | Sky lanterns, one for everyone carried and four from the town | | |
| 366 to 430 | 8:45 to 9:30 pm | The last lantern can be lit; a neighbour lights it at 430 | `#080f2b` | `#23315c` |

Lily petals run from `#fff3dc` to `#f39aa6`. They are the only pink light in the bay.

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
| Pin label, aim counts, aims heading | System sans (game) | 13px, 600 |
| Aim names | System sans (game) | 13px, 400 |

Copy is plain and unhurried. Buttons and actions are one verb or noun: Play, Bell, Moor. Places keep
one name everywhere: Ferry Steps, Market Quay, Teahouse, Boatyard. No line tells the player off.

## Layout

The boat sits in the lower middle, so the view ahead stays clear. HUD pieces stay at the edges. The
game asks the kit which area is free and keeps pins and prompts inside it. A pin that would cover
another moves by 34px or is left out; its label is dropped before it overlaps anything
(`src/game/overlay.ts:90`). A target out of view is held at the edge with an arrow.

| Layout | When | What changes |
| --- | --- | --- |
| Wide | Default | Aims as a list with words under the objective. Counters bottom right, notices centred, field of view 50 |
| Upright phone | Portrait, 600px or narrower | Aims as a strip of marks and counts; the one that just moved on is spelled out for 4 seconds. Counters under the meter, touch buttons bottom right, field of view 62, camera further back |
| Short | Landscape, 500px or shorter | Aims as the strip. Smaller counters, panel in two columns where needed |

The title and end screens leave the boat visible beside the panel on wide views.

## Elevation & Depth

- World: one sun or moon with shadows, local lamps at the jetties, haze with distance, planar
  reflection on the water, and a glow on anything brighter than white.
- Interface: flat label backs over the view, no shadows of their own. The kit's panel is the only
  raised surface.

## Shapes

- Prompt: a 38px pill (radius 19). Pin label and key chip: 24px pills (radius 12).
- Aims: a list panel 238px wide with radius 12, or a 28px pill (radius 14).
- Pin: a 28px circle with a 1.25px ring, or 2.5px for the current goal.
- World: rounded lanterns, soft hills, a hull with a steady curve; roofs and jetties give the straight
  lines.

## Components

| Component | Source | Behaviour |
| --- | --- | --- |
| Small aims | `src/game/aims.ts`, `src/game/overlay.ts` | Always on screen. A row glows for 3 seconds when it moves on and gets a tick when met. Nothing marks one as missed |
| Pin | `src/game/overlay.ts` | Marks a waiting passenger, destination, crate, lighthouse, lantern, lily pod or the watching place. One main pin at a time |
| Pin label | `src/game/overlay.ts` | Shown for the main pin and for pins within 75 m |
| Prompt | `src/game/overlay.ts` | One line above the HUD, with the key on a chip for keyboard and controller |
| Objective | Kit | The next useful thing, never a deadline |
| Evening meter | Kit | How far the day has gone. It only rises |
| Counters | Kit | Time of day, lanterns lit of 15, pods and candles aboard |
| Notice | Kit | Three can wait. News of the day goes ahead of talk, and an answer to something just done goes first (`src/game/index.ts:141`, `:193`) |
| Touch buttons | Kit | Net, Plant, Bell and Moor, at least 76 by 56px (72 by 46px in the short layout) |
| Lily light | `src/game/lilies.ts` | Bud, then leaves, then open flower over 22 seconds, half that in rain. Moves aside for the ferry |
| Water ring | `src/game/water.ts` | `ripple(x, z, strength)`: 0.3 for a splash, 1 for the bell, which also carries light |
| Lantern group | `src/game/lanterns.ts` | Lights one lantern after another along its string |

Controls: move with W A S D or the arrow keys, the left stick or the touch stick. Look with the mouse, I J K L, the
right stick, or a drag on the right of the screen. Net is F, the left mouse button or the right trigger.
Plant is G, the right mouse button or the left trigger. Bell is Space or A. Moor is E or X; away from a
jetty it holds the ferry still. An action that cannot do its job still moves, sounds, and says why.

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

Stage 2, on the final source. Everything ran in headless Chromium with software rendering against the
production build in `dist`, served from a subpath. The harness steps the game clock itself, so times
are game time. The player in the day tests is a script that steers only by what the screen says: the
objective, the pins and the prompts.

### Scope

The one page and its screens: title, play, pause, settings, end. The brief gives `src/game` as the only
folder to change, so findings in the kit are listed and left alone. The brief asks for a morning and the
creator's description for late afternoon to night; the day follows the description, and its first
minute does the teaching.

### Commands and play checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass |
| `npm run build` | Pass. Source check clean, 22 files. Script 877 kB (248 kB gzip), styles 67 kB |
| Keyboard 14, touch 11, controller 11 | 36 of 36 pass: row, each of the four actions with and without something to act on, pod plus candle makes a lily light, it opens, bell calls someone, a held oar casts off, pause and resume |
| Played day, three runs | Ended won at 372 s, 383 s and 380 s. Aims met 5 of 5 each time; 14, 7 and 7 carried; 15, 10 and 11 lily lights |
| Played day, reduced motion | Ended won, no errors |
| Idle player, two days in a row | Ended won at 436 s both times, 0 of 5 aims, 15 of 15 lanterns lit, second day from zero |
| Progress and health, those three played and two idle days | Progress never fell; health always 1 |
| Feeding, seen in the run logs | Candle left on landing; two after the tea; "saw your lily lights" names a jetty that has one; 13 pods adrift after rain against 7 before |
| Drawing load | About 595,000 to 621,000 triangles and 155 to 247 draw calls a frame, highest in the rain. Stage 1 was up to 175 calls |
| Software frame time, High, 640 by 360 | About 0.2 s, no WebGL errors. This says nothing about a real graphics card |

The only console message is three.js saying that the shadow type the kit asks for has been removed and
that it uses another.

### Better Interface review

Screenshots viewed: title, play and end at 390 by 844, 844 by 390 and 320 by 568; title at 1280 by 720;
play at 800 by 560, 800 by 450 and 640 by 360, across the day.

| Domain | Status | Looked at |
| --- | --- | --- |
| Accessibility | Checked in part | Keyboard, touch and controller paths, target sizes, marks that differ by drawing, reduced motion |
| Layout | Checked | Overlap, clipping and wrapping at the sizes above |
| Writing | Checked | Every objective, prompt, notice, aim and result line |
| Typography | Checked | Sizes, weights, figures, wrapping |
| Colors | Checked in part | Contrast computed for every label pair. Text the kit puts straight on the view was judged by eye |
| UI | Checked | States of pins, aims, prompts and actions; ring, spark and spring feedback |

| Severity | Finding | Change |
| --- | --- | --- |
| High | Holding the oar forward while mooring left the ferry tied up | The rope lets go after a second (`src/game/index.ts:607`) |
| Medium | A lily light could not be planted from a jetty, though the objective asked for one | Smaller clear area, and spots further out (`src/game/lilies.ts`) |
| Medium | Answers to an action waited behind passengers' talk | They go first (`src/game/index.ts:193`) |
| Medium | The bell found no jetty in reach from the Ferry Steps | Wider reach, and it tries the next jetty (`src/game/index.ts`) |
| Medium | A jump of the mouse on capture tipped the view down into a moored hull | Jumps are ignored and the camera stays higher (`src/game/index.ts:656`, `:273`) |
| Low | Result lines wrapped on phones | Shorter labels and values |
| Open, kit | Phone counter labels are 9px. In the short layout Play again is part way below the fold and needs a scroll | Outside `src/game` |
| Open, platform | The root `index.html` has only the title "Game" | Head tags, favicon and share image are in the export only. The kit sets the title in play |

### Not checked

- The design probe (`taste.mjs`) did not run in this stage: it could not find Playwright, and naming one
  for it needed an approval this session did not have. Its stage 1 result was 14 of 16, with both
  failures outside `src/game`.
- Frame rate on a real graphics card or phone, and touch on a real device.
- The sound by ear. It is generated and starts without errors.
- A screen reader. The kit's screens are ordinary HTML; the view, pins and aims are drawn and have no
  text alternative beyond the objective line and notices.
- Browser zoom, browsers other than Chromium, and forced colours.

Status: complete for the stated scope, with the limits above.
