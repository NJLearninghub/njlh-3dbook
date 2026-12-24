# Adding a chapter

Each chapter is a folder in `chapters/<slug>/` with six small files. The shared engine in `/engine/` does everything else: renderer, stage, camera, glass UI, steps, quiz, progress, keyboard and low-fps fallback.

| File | What goes in it | Rules |
|---|---|---|
| `content.js` | slug, title, NCERT mapping, guiding question, **steps**, quiz | Only data. KaTeX `$…$` allowed in text. |
| `model.js` | the physics/maths as pure functions + `defaults` + `readouts()` | **No three.js.** Real SI numbers. `supportsReal=true` adds the Ideal/Real switch. |
| `world.js` | `build(lab)` → `{layers, shots, update, onStep, onParam, action, play}` | Use `engine/sketch.js` helpers so every chapter looks the same. |
| `console.js` | sliders, readouts, buttons, formula | Only data. |
| `index.html` | copy of the template; change `<title>` | – |
| `checks.js` | numeric checks of `model.js` | At least one NCERT worked example, two limiting cases and one conservation law. Must pass `node tools/check.mjs <slug>`. |

## Steps
```js
{id, title, question, action, expected, conclusion, ref?, math?,
 shot:'overview',     // camera shot name from world.shots
 set:{u:20},          // params applied on entering the step
 layers:['a','b'],    // which world.layers are visible (omit = all)
 mode:'real',         // only if model.supportsReal
 auto:'fire',         // world.action id run on entry
 focus:['u'],        // sliders to highlight
 predict:{q,options:[…],answer}}  // optional: student commits to a prediction; "What to expect" stays blurred until then
```
Wrong-answer pop-ups (optional, `engine/feedback.js`): add `wrong:[…]` to a `predict` or quiz item, one entry per option in the same order, `null` on the right answer. Each entry is `{idea, tempting, physics}`: the misconception in plain words, why it feels right, and the physics that rules it out, tied to what the lab shows (limits: 110, 170 and 300 characters, for phones). On a multi-select predict an entry on a right option is optional and shows when the student leaves it out (`{idea, physics}`). Once a lab has any `wrong`, `tools/check.mjs` requires it on every predict and quiz item, and `tools/smoke.mjs` opens every pop-up in a browser.
Also in `content.js`: `recap:{formulas:[latex…],points:[…],mistakes:[…],exam:[…]}` (shown after the last step, from the menu, or with R) and quiz `tag` (NCERT-type · Board-style · JEE-style · NEET-style · GUJCET-style; never claim a real past-paper year unless checked).
Aim for 5–8 steps: observe → isolate a variable → predict → measure → special case → real world.

## Console extras
- `show:(params,mode)=>bool` on a slider, readout or button hides it when it does not apply (one console for two scenes).
- A button `label` may be a function of the params, e.g. a cycling graph button.

## Live graph strip
In `world.js`: `lab.graph.set([{key,label,unit,color,range}],{title,positive})`, `lab.graph.push(t,{key:value})`, `lab.graph.show(true)`, `lab.graph.clear()`. `range` (number or function) is the value at full height, and the legend prints it, so each curve is honestly scaled. Colours: `acc`, `acc2`, `ok`, `blue`, `bad`, `ink`.

## Shots
`{pos:[x,y,z], target:[x,y,z], fov, drift?, portrait?:{pos,target,fov}}`. Design for a landscape view; the rig auto-widens for phones (or give a `portrait` override). The scene floor is y = 0 and about 20 × 12 units are on paper.

## Stages
`paper`: drafting-table paper, ink-outline objects (default for physics). `graph`: graph-paper sheet with x/y/z axes (maths: functions, vectors, 3D geometry, conics, calculus). `night`: dark ground with bloom (energy, EM waves, optics glow).

## Sketch helpers (`engine/sketch.js`)
`ink(geo,{mat,hull})`, `fill(color,glow)`, `arrow(color,{text})` (call `a.set(from,vec)`, add `a.label` to a layer), `label(text)`, `line(color,{dashed})`, `trail(color,max)`, `hatch(w,h)`, `axes({size})`, `grid()`, `plot(f,{from,to})`, `canvasTex()`.

## Publish
0. Run `node tools/check.mjs <slug>` (or open `/tools/check.html`). Nothing ships with a failing check.
1. `cp -r chapters/_template chapters/<slug>` and fill in the files.
2. Add or flip the `catalog.json` entry: `status:"live"`, `path:"chapters/<slug>/"`, `cover:"covers/<slug>.jpg"`, `steps:[…titles]`.
3. Serve locally (`python3 -m http.server`), open `/chapters/<slug>/` and check every step on a phone-size window. `window.__lab` exposes `go(i)`, `param(k,v)`, `snapshot()` for tests.
4. Make the cover: a 1280×800 screenshot saved as `covers/<slug>.jpg`.
5. Commit and push. GitHub Pages rebuilds in about a minute.

## Optional (engine v3)
- **Tap to inspect.** Return `inspect:[{obj, title, read(lab)=>[[label,value],...], note?(lab)=>string}]` from `build`. A short tap on `obj` (any mesh inside it) opens a card beside it; `read` is called 8 times a second, so values stay live. Return a placeholder row while `lab.locked` is true if the numbers would give away a prediction.
- **Your guess on the figure.** Implement `onPredict(step, picked, lab)`. It runs every time a step is shown; `picked` is the option index (−1 if skipped, undefined if not answered yet). Clear old marks first. Ch 5 reads `predict.ghost` from content (`{bar, vals[], text}` or `{height:true, vals[]}`).
- **Caption.** Each step shows “FIG. n / total” and its `caption` (falls back to `title`).
