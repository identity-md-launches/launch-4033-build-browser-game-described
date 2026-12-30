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
  theme colours (`src/game/index.ts:939`).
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
| plate | `rgba(16, 20, 38, 0.7)` | Behind the small aims, and behind the kit's objective, meter and counters (`src/game/overlay.ts:17`) |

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

On the plate: ink 5.7 and 16.1, accent 3.8 and 10.8, and the weakest mark (lantern, not used there)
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
| 190 | 6:40 pm | Sunset; town lanterns light; the keeper blinks from 198 and waits for the bell until 356 | `#35427c` | `#e58468` |
| 212 to 306 | 6:55 to 8:00 pm | Mist, fireflies, ducks to the reeds, sails gone | `#1d2a5e` | `#7f638f` |
| 300 to 342 | 8:00 to 8:25 pm | Fireworks | `#0b1538` | `#2d3d6c` |
| 345 | 8:30 pm | Sky lanterns, one for everyone carried and four from the town | | |
| 366 to 430 | 8:45 to 9:30 pm | The last lantern can be lit; a neighbour lights it at 430 | `#080f2b` | `#23315c` |

### Surfaces

Every solid thing uses a lit material with its own roughness, a colour map and a bump map, all painted in
code (`src/game/textures.ts`).

| Surface | Roughness | Notes |
| --- | --- | --- |
| wood | 0.78 | Grain runs along the longest side of each piece, and no two pieces are cut from the same place |
| plaster, stone, tile | 0.92, 0.95, 0.82 | Stone has cut joints and is for walls only |
| rock | 0.93 | Strata and cracks, for anything not cut by hand |
| leaf, cloth | 0.9, 0.96 | Both lean with one shared wind above head height |
| brass | 0.32, metal 0.85 | Reflects the sky, and after dark a ring of lantern light |
| paper | 0.8 | Lanterns and petals; lit from inside |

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
| Aim names, at every size of view | System sans (game) | 13px, 400 |

Copy is plain and unhurried. Buttons and actions are one verb or noun: Play, Bell, Moor. Places keep
one name everywhere: Ferry Steps, Market Quay, Teahouse, Boatyard. No line tells the player off.

## Layout

The boat sits in the lower middle, so the view ahead stays clear. HUD pieces stay at the edges. The
game asks the kit which area is free and keeps pins and prompts inside it. A pin that would cover
another moves by 34px or is left out; its label is dropped before it overlaps anything
(`src/game/overlay.ts:92`). A target out of view is held at the edge with an arrow.

| Layout | When | What changes |
| --- | --- | --- |
| Wide | Default | Aims as a list with words under the objective. Counters bottom right, notices centred, field of view 50 |
| Upright phone | Portrait, 600px or narrower | The same marks, names and counts, wrapped to the width: three or four lines at 390px. Counters under the meter, touch buttons bottom right, field of view 62, camera further back |
| Short | Landscape, 500px or shorter | Aims wrapped the same way, two lines at 844px. Smaller counters, panel in two columns where needed |

The title and end screens leave the boat visible: beside the panel on wide views, below it on an upright
phone. While the ferry drifts in the middle of the bay during the fireworks, pins and prompts stand down.

## Elevation & Depth

- World: one sun or moon with shadows, local lamps at the jetties, haze with distance, planar
  reflection on the water, and a glow on anything brighter than white.
- Ground: one painted picture of the harbour from above darkens the land and the water under everything
  that stands (`src/game/shade.ts`), so far houses and buoys sit down where the shadow map does not
  reach. The water also takes the hull's own shadow and the glow of its lantern.
- Air: chimney smoke, a bank of mist at dusk (`src/game/mist.ts`), rain, fireflies, and a slight
  darkening at the corners of the picture.
- Interface: flat plates over the view, no shadows of their own. The kit's panel is the only raised
  surface.

## Sound

All of it is made in `src/game/audio.ts` and passes one limiter into the kit's output.

- Bed: water, evening air, rain when it falls, crickets and an owl after dark.
- Music: a waltz of sixteen bars in F. It starts as held chords and half a tune. Bass, broken chords, a
  second voice and a music box join as lanterns are lit and night comes on.
- Place: jetty lanterns chime when the ferry is near, steps knock on the planks, and every event is heard
  from the side it happens on.
- Events: twenty sounds, one for each thing that can happen, plus the bursts of the fireworks.

## Motion

Swell under everything afloat; wind in trees, reeds, awnings and lanterns; people walk, wave, sit and put
up umbrellas; gulls, ducks and passing sails. Reduced motion steadies the ferry, slows the wind and
smoke, thins the rain and removes the light of the fireworks on the land. With it on, the view never turns or
tilts by itself for the fireworks, the last lantern or the end screen: a pin marks the way to look instead.
Only rowing still brings the view round behind the ferry.

## Shapes

- Prompt: a 38px pill (radius 19). Pin label and key chip: 24px pills (radius 12).
- Aims: a panel of radius 12, 238px wide with 23px rows, or on a phone as wide as its words with 21px lines.
- Pin: a 28px circle with a 1.25px ring, or 2.5px for the current goal.
- World: rounded lanterns, soft hills, a hull with a steady curve; roofs and jetties give the straight
  lines.

## Components

| Component | Source | Behaviour |
| --- | --- | --- |
| Small aims | `src/game/aims.ts`, `src/game/overlay.ts` | Always on screen. A row glows for 3 seconds when it moves on and gets a tick when met. One whose moment has passed says how it went ("lamp lit", "over", "all home"), without a cross or a warning colour |
| Pin | `src/game/overlay.ts` | Marks a waiting passenger, destination, crate, lighthouse, lantern, lily pod or the watching place. One main pin at a time |
| Pin label | `src/game/overlay.ts` | Shown for the main pin and for pins within 75 m |
| Prompt | `src/game/overlay.ts` | One line above the HUD. The first says to wait for the passenger, the next where to row (`src/game/index.ts:639`), with the key on a chip for keyboard and controller |
| Objective | Kit | The next useful thing, never a deadline |
| Evening meter | Kit | How far the day has gone. It only rises |
| Counters | Kit | Time of day, lanterns lit of 15, pods and candles aboard |
| Notice | Kit | Three can wait. News of the day goes ahead of talk, and an answer to something just done goes first (`src/game/index.ts:152`, `:204`) |
| Touch buttons | Kit | Net, Plant, Bell and Moor, at least 76 by 56px (72 by 46px in the short layout) |
| Lily light | `src/game/lilies.ts` | Bud, then leaves, then open flower over 22 seconds, half that in rain. Moves aside for the ferry |
| Water ring | `src/game/water.ts` | `ripple(x, z, strength)`: 0.3 for a splash, 1 for the bell, which also carries light. A bump sends a lit one of 0.75 from where the hull touched, with a jolt of the lantern (`src/game/index.ts:675`) |
| Lantern group | `src/game/lanterns.ts` | Lights one lantern after another along its string |

Controls: move with W A S D or the arrow keys, the left stick or the touch stick. Look with the mouse, I J K L, the
right stick, or a drag on the right of the screen. Net is F, the left mouse button or the right trigger.
Plant is G, the right mouse button or the left trigger. Bell is Space or A. Moor is E or X; away from a
jetty it holds the ferry still. An action that cannot do its job still moves, sounds, and says why.

The three quality levels change the picture only. Low has no reflection, glow or sun shadows, fewer
trees, reeds and sparks, and keeps the painted dark patches. Medium has reflection and glow. High adds edge smoothing, a sharper reflection and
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

### Revision after independent review

Eight findings were checked against the source; all were fixed. Same method as below: headless Chromium,
software WebGL, a harness that steps the game's clock. The checks used a test build of this source that
exposes a few values and can skip drawing. "Before" is the source as reviewed.

| Finding | Before | After |
| --- | --- | --- |
| Aim names missing on phones | At 390 by 844: `0/5`, `0/4`, `0/15`, no names | All five names with their progress, seen at 390 by 844 and 844 by 390 (`src/game/overlay.ts:165`) |
| Reduce motion, fireworks | Yaw -6.922 to -7.892 in 8 s with no input | Yaw and pitch unchanged after 6 s; a Fireworks pin (`src/game/index.ts:735`) |
| Reduce motion, last lantern | Yaw -3.622 to -4.931 in about 4 s | Unchanged to the end screen; a Last lantern pin (`src/game/index.ts:725`) |
| No light on a collision | Bump sound only | Sound, lit ring, spray and lantern jolt in one step; ring seen by day and by night |
| Targets four times too large, DPR 2 | Canvas 780 by 1688, targets 1560 by 3376 | Both targets 780 by 1688 (`src/game/picture.ts:42`) |
| Textures kept on a quality change | 62, 73, 84, 95, and no drop on Low | 51 on Medium and High each time, 38 on Low (`src/game/picture.ts:44`) |
| First prompt sent the player off alone | "Row out and steer" with nobody aboard | "Wait for Ines to step aboard", then "Row to Market Quay". Rowing from 2 s in, she is aboard |
| Keeper errand closed in silence at 296 s | Not told, aim left open | Open until 356 s and said so at 198 s. Then a notice, "lamp lit" on the list, and an answer to a late bell |

| Check on the final source | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass |
| `npm run build` | Pass. Source check clean, 25 files. Script 892 kB (254 kB gzip) |
| Idle day, touch, 390 by 844, Reduce motion on | Ended won at 436 s, no console errors, three requests, all for its own files |
| `taste.mjs` on the export, WebGL drawing off and frames slowed | All pass but one: the border and shadow on the kit's title panel, outside `src/game` |

Better Interface, on what changed: accessibility (names beside marks, reduced motion), layout (nothing overlaps or
is cut off in the views above, seen in screenshots), writing (new prompts and notices), typography and colors (no
new sizes or colours). No finding left open in `src/game`.

Not done in this revision: the whole days played by a script and the 36 action checks below were not run again, and
only DPR 2 was measured for the target sizes. Frame rate on a real graphics card is still unmeasured.

### Stage 3 as first accepted

Everything ran in headless Chromium with software WebGL against a production build, served from
a subpath. The harness steps the game's clock itself, so times are game time. For most screenshots it also
baked the sky's reflections with fewer samples and started the clock near the hour wanted. The player in the day tests
is a script that steers only by what the screen says: the objective, the pins and the prompts.

### Scope

The one page and its screens: title, play, pause, settings, end. The brief gives `src/game` as the only
folder to change, so findings in the kit are listed and left alone.

### Commands and play checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass |
| `npm run build` | Pass. Source check clean, 25 files. Script 891 kB (254 kB gzip), styles 67 kB |
| Actions on keyboard, touch and controller | 36 of 36, on the final build: start, bell, moor when tied, row out, steer, look, net, plant, hold still, pause, resume at another quality, restart |
| Played day, keyboard, 1280 by 720 | Ended won at 388 s. 5 of 5 aims, 18 carried, 18 lily lights |
| Played day, touch, 390 by 844 | Ended won at 392 s. 5 of 5 aims, 19 carried, 17 lily lights |
| Played day, controller, 844 by 390 | Ended won at 375 s. 5 of 5 aims, 17 carried, 16 lily lights |
| Idle player, reduced motion | Ended won at 436 s, 15 of 15 lanterns lit |
| Progress and health in those four days | Progress never fell; health always 1 |
| Requests | Three, all for the export's own files |
| Drawing load at High | 686,000 to 720,000 triangles and 150 to 259 draw calls a frame, over all passes |
| Script time, full-day runs | 5 to 8 ms a frame with drawing switched off, on this four-core machine |
| Sound, rendered offline and measured | Bed and music sit at -29 to -24 dB RMS, the bell's loudest second at -18 dB. Bell, answer, burst and last lantern together peak at -4 dB, so nothing clips |

The four whole days and the design probe ran one change before the final source. That change set the opacity of the plate
colour and nothing else; the build, the typecheck and the 36 action checks ran after it.

The only message in the console is three.js saying that the shadow type the kit asks for has been removed
and that it uses another.

### Design probe

`taste.mjs` ran on the export at 320, 390 and 1440 wide, with WebGL drawing switched off so that this
machine could keep up: 15 of 16 pass. The one failure is the border and shadow on the kit's title panel,
which is outside `src/game`.

### Better Interface review

Screenshots viewed: title and end at 390 by 844; title at 1280 by 720 and 844 by 390; play at 1280 by 720,
960 by 540, 390 by 844 and 844 by 390, by day, in the rain, at dusk, at night and during the fireworks.

| Domain | Status | Looked at |
| --- | --- | --- |
| Accessibility | Checked in part | Keyboard, touch and controller paths, target sizes, marks that differ by drawing, reduced motion |
| Layout | Checked | Overlap, clipping and wrapping at the sizes above |
| Writing | Checked | Title, tagline, briefing, objectives, prompts, notices, result lines |
| Typography | Checked | Sizes, weights, figures, wrapping |
| Colors | Checked in part | Contrast computed for every label pair, not measured on a frame |
| UI | Checked | States of pins, aims, prompts and actions; feedback of each action |

| Severity | Finding | Change |
| --- | --- | --- |
| High | The kit's clock and counters were lost over bright lanterns and pale sky | A plate behind them, at least 5.7 to 1 for its text (`src/game/overlay.ts:108`) |
| High | The first view hid the ferry behind the arch, worst on an upright phone | The day opens from astern: ferry, passenger and town in view (`src/game/index.ts:772`) |
| High | Loading baked seven copies of the sky for reflections | Three, without a needless blur. Loading in software fell from 49 s to 24 s with three; dropping the blur then took each one from 6.6 s to 4.6 s (`src/game/sky.ts:205`) |
| Medium | Ringing the bell over and over washed the water white | The water takes only so much of it (`src/game/water.ts:83`) |
| Medium | On an upright phone the menu covered the ferry, and bursts fell outside the view | The view is raised behind menus, and shells go up closer together |
| Medium | Pins and prompts crowded the fireworks | They stand down while the ferry drifts in the middle (`src/game/index.ts:589`) |
| Medium | Posts looked like bamboo, and rocks like brickwork | Grain along the timber, and a surface of their own for rocks |
| Open, kit | Phone counter labels are 9px. The end screen needs a scroll at 960 by 540 | Outside `src/game` |
| Open, platform | The root `index.html` has only the title "Game" | Head tags, favicon and share image are in the export only. The kit sets the title in play |

### Not checked

- Frame rate on a real graphics card or phone. The target of 30 a second at 1280 by 720 has not been
  measured; the figures above are the load, not the rate. The kit lowers the resolution if it falls behind.
- The sound by ear. Levels were measured, not listened to.
- Touch and controller on real devices: both were simulated.
- In whole days run without letting the browser show any frame, the overlay canvas sometimes read back as
  not empty at the end. The same browser also did so straight after a full clear, and a 632 frame run to
  the end screen was clean, so this is put down to the test browser. The game resets that canvas as the
  day ends. It is worth a glance on a real screen.
- A screen reader. The kit's screens are ordinary HTML; the view, pins and aims are drawn and have no
  text alternative beyond the objective line and notices.
- Browser zoom, browsers other than Chromium, and forced colours.

Status: complete for the stated scope, with the limits above.
