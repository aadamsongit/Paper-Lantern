# Ana State — Paper Lantern
Last updated: 2026-12-29

## Exceptions

<!-- One confirmed non-obvious fact per entry. Keep entries short. -->
<!-- [TYPE] Component or context: explanation -->

[NAMING] "lantern" in UI copy: placeholder word for a mode; visuals first, copy later. "Let's use lantern for now... I want to nail the visuals/vibe and mostly use placeholders now, but lantern can work for the vibe of what a \"mode\" represents for the design." — 2026-12-28
[SCOPE] Design lives outside the app: `design/prototypes/part-1-3d-lantern/index.html`, plain three.js, "ports 1:1 to R3F in the app". Next step is porting it in as an R3F component, then grid + typography passes in-app. — 2026-12-28
[LICENSE] Lantern base photo: James Disley, CC BY-SA 2.0; color variants derived, same license. Credit line is shown in the prototype. — 2026-12-28
[OPEN] Background gradient: undecided. "I don't know how I feel about a gradient" — 2026-12-28
[OPEN] Houses: looked janky; redo later, lanterns first. — 2026-12-28

## Judgment preferences

<!-- Layer 1 calibration from confirmed or rejected findings. -->
<!-- [CONFIRMED|REJECTED] <criterion>: <what Ana now knows> — <date> -->

[CONFIRMED] Dimension: truly 3D with React Three Fiber. "I think it's worth it to make it truly 3D vibes... React Three Fiber is the right choice." — 2026-12-28
[CONFIRMED] Lantern layout: large, crisp, "blown up" lanterns in a grid over a much darker night sky. "I am imagining crisp, large, blown up, visually striking designs, not a bunch of tiny and janky lanterns floating up" / "I want something darker that actually off-sets the lanterns more" — 2026-12-28
[REJECTED] Background lanterns / floaty jank: never add extra lanterns behind the grid. "I'm not sure why you keep trying to bring in other lanterns. I said I wanted a grid effect. I said to get away from the janky background lanterns stuff." — 2026-12-28
[REJECTED] Flat black backdrop: not it either; depth must work with the grid (summary, not her exact words). — 2026-12-28
[CONFIRMED] Depth principle: the object sits in a space it touches and its light touches back (ground, contact light, lit one-color backdrop, reflection). Refs: hq/screenshots/2026-12-28/ref-depth-cute-planet-cat.webp, ref-depth-isometric-room-reflection.webp. "yes, I think this is much more what we want. this is what I mean when I talk about exacting design standards." — 2026-12-28
[CONFIRMED] Reflection below the lanterns: "a reflection sounds much better"; floor light shaped by the lantern + cheap reflection blur (787a58f): "omg, this is like, quite cool" — 2026-12-28
[CONFIRMED] Inner flame light: "the light is much better" — 2026-12-28
[REJECTED] Mist: "I don't like the mist aspect" — 2026-12-28
[REJECTED] Outer glow (so far): "still looks dumb"; still open. — 2026-12-28

## Check-in history

<!-- One line per entry: <YYYY-MM-DD> [CONFIRMED|REJECTED] <short description> -->
2026-12-28 [CONFIRMED] Truly 3D, React Three Fiber
2026-12-28 [CONFIRMED] Large crisp lanterns in a grid over a darker sky
2026-12-28 [REJECTED] Background lanterns / floaty jank; houses janky (redo later)
2026-12-28 [CONFIRMED] Inner flame light
2026-12-28 [REJECTED] Mist
2026-12-28 [REJECTED] Outer glow ("still looks dumb")
2026-12-28 [CONFIRMED] Reflection below the lanterns
2026-12-28 [CONFIRMED] Depth principle from the two ref-depth refs
2026-12-28 [CONFIRMED] Floor light + reflection blur (787a58f)
2026-12-28 [CONFIRMED] "lantern" as placeholder word for mode
