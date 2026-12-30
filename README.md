# Night Ferry

A calm 3D browser game. Row a small wooden ferry around a harbour hung with paper lanterns, from late
afternoon to night. A day lasts 6 to 7.5 minutes, ends when the last lantern is lit, and cannot be failed.

## Install, preview, rebuild

Node 20 or newer.

```bash
npm ci
npm run dev                # play from source
npm run build              # source check, then a static export in dist/
npx vite preview           # serve dist/ as it will be hosted
npx tsc --noEmit           # typecheck
```

`dist/` uses relative addresses, so any static host or subpath will serve it. `npm run build` empties
`dist/` first. It does not recreate the head tags of `dist/index.html` (title, description, favicon,
`og:` tags), `dist/favicon.svg` or `dist/og.jpg`: those were added to the export afterwards, because
the root `index.html` belongs to the platform. Restore them with
`git checkout -- dist/favicon.svg dist/og.jpg` and copy the tags across. A site that needs a full
address for the share image should make `og:image` absolute once it has a name.

## What there is to do, and how it joins up

| Do this | And this happens |
| --- | --- |
| Carry someone who waves | They leave a candle, and send up a sky lantern at the end of the day |
| Net a lily pod | With a candle it makes a lily light |
| Plant a lily light | It grows and opens. People come down to the nearest jetty that can see it, up to 40 m off |
| Take the oranges to the Teahouse | You get a pot of tea, and passengers then leave two candles |
| Ring the bell | Someone sets out for a nearby jetty where nobody is waiting |
| Ring it for the lighthouse keeper, from 6:45 pm until the fireworks are over | The great lamp comes on, every pod in the bay shines, and the nearest two are pinned however far off |
| Wait out the shower | More pods wash down from the hills, and lily lights grow faster |

Small aims, all optional: carry five people, deliver the oranges, plant four lily lights, ring for the
keeper, watch 15 seconds of fireworks.

| Action | Keyboard and mouse | Controller | Touch |
| --- | --- | --- | --- |
| Row and steer | W A S D or arrows | Left stick | Drag on the left |
| Look | Mouse or I J K L | Right stick | Drag on the right |
| Net | F or left button | Right trigger | Net |
| Plant | G or right button | Left trigger | Plant |
| Bell | Space | A | Bell |
| Moor, or hold still | E | X | Moor |

## Checked

Results, method and what was not checked are in the validation record at the end of
[DESIGN.md](DESIGN.md). In short: typecheck and build pass on the final source, each review finding was
measured or read before and checked after its fix, and an idle day ran from start to summary. The 36 action
checks and the days played on each input ran on the version before this revision and were not repeated. The
frame rate on a real graphics card was not measured, and the sound was measured but not heard.

---

The rest of this file describes the template the game is built on.

## Tokies game template

A Vite + Three.js starting point for the browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

One kit serves every kind of game. The brief of each job says which kind it is building
(an adventure, an arcade game, a joke game, a puzzle, a calm place, or whatever its
creator described) and with that how long a run is, how it ends and what it is scored on.

### Run the template

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` first reads `src/game` the way the publisher will (`scan/check.mjs`) and
stops, naming the file, the line and the reason, if the publisher would refuse the source.
`npm run check` runs that reading alone. It takes a few seconds and uses no network.

### How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `scan` is the publisher's reading of the source, for the build to run first. It is
  read-only, and the publisher runs its own copy whatever is here.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

### Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The job's brief sets the shape of a run: how long it lasts, how it ends, and what
  happens to a player who does nothing. Where a brief says nothing, the shape is the
  sample's: 3D, a goal that can be won and lost, 3 to 8 minutes, and a player who does
  nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`, no shader uniform set through
  `pass.uniforms` or `material.uniforms`, plain ASCII outside comments.
  TEMPLATE_RULES.md has the list, and `npm run build` runs the same reading.
- The game is scored for quality on the lines its brief names (for an adventure:
  world, play, feel, sound, presentation, fit) and must reach the bar on every one.
