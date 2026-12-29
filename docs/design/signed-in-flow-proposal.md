# Signed-in flow: design proposal

Status: **proposal, 2026-12-27.** It covers what happens between signing in and doing work. It replaces the "type a name into a sidebar" flow on `feat/dashboard` (PR #28), which works but doesn't have the vibe.

## What I've said about the design (the brief)

- **The feeling:** "This is supposed to be an app which makes users feel warm and cozy, like an AuDHD light is being lit as they can shift modes. a janky sidebar where you have to manually type a bunch of things only for them to sit there as plain text does not have that vibe at all"
- **Arrival:** "something \"floaty\" and kind of cinematic like (think soft spotlight, wavy animations that float up, sort of like the floating lanterns we had), kind of like a \"Welcome, [Your Name]\" that floats up and off, with a \"Light a [mode]\"/\"See your [modes]\" floating centrally."
- **Scroll:** "a user scrolls (can be done on phone by finger) and the existing \"mode\" lanterns rise, with the current light mode coming into focus, but also a mode toggle option. only once you click something do you enter any kind of dashboard like space."
- **Many modes:** "one part that is a bit more decorative/animated/splash-pagey and then the \"See your [modes]\" or whatever could be like a Pinterest infinite scroll"
- **Visual first:** "we need to get that visual effect going earlier on in the user flow. this is part of what makes Pinterest so inviting. everything is visualized"
- **Skip:** "there should be some kind of skip option even for the first go"
- **Look:** "lanterns and a vibe that is a little \"fancy\"" / "it should look beautiful, not strictly realistic. if it looks like beautiful \"realistic\" animated 3D lanterns that look like a 3D anime, that's great"
- **Motion:** "slightly more complex than the basic float up for the README. for example, the light/shadows could also animate, or there could be a spotlight/wave effect over the lanterns as they float up."
- **Art pipeline:** start from a base image, then style it up for variety: "rather than straight adapting these and having four clones."
- **Already decided (2026-12-26):** full welcome on the first sign-in of the day and a short one after that; reduced-motion support; clicking a lantern lands on its re-entry note first; switching away asks for a one-line note.

**The principle in one sentence:** each mode *is* a glowing lantern, and moving between modes is a lighting ritual you can see, never a list you pick from.

## The flow, scene by scene

**Scene 1. Welcome (about 3 s full, about 1 s short).**
A deep ink-blue night. Faint warm bokeh drifts upward. "Welcome, [name]" fades in soft (blur to sharp), floats up and dissolves. "Light a lantern" and "See your lanterns" settle in the center. A small **Skip** sits bottom-right from the first frame.

**Scene 2. The lanterns rise (scroll or swipe).**
Your lanterns rise from below at three depths:
- far ones small, soft and slower
- near ones large and sharp

Each one sways and bobs gently on its own rhythm. Two light effects carry the "more than a float":
- **Spotlight:** a soft warm beam sweeps slowly across the scene. Lanterns brighten as it passes and their halos widen, and the shadows on the backdrop shift with it.
- **Light wave:** when the rise starts, a band of brightness passes through the lanterns in sequence, like one lighting the next.

The **current lantern** drifts to center, scales up and burns brightest. The others dim slightly and soften, unlit rather than gone. A small toggle switches between this scene and the grid.

**Scene 3. Light one (click or tap).**
- **Lighting:** the chosen lantern flares, its glow blooms outward, and the others gently douse. The camera eases into it, and you land on that lantern's **re-entry note** ("where you left off") before any dashboard.
- **Dousing** (switching away later): the glow fades, and one line asks "Where are you leaving off?"

**"See your lanterns": the grid.**
A Pinterest-style masonry grid of lantern cards, so every mode is visual. It handles any number of modes. "Light a lantern" (create) lives here and in Scene 1. Creating one means picking its color and motif and watching it light, not typing into a bare box.

**Reduced motion:** a composed still frame with simple crossfades. The same choices, nothing moves.

## The lanterns themselves

- **Base:** ref 10, the glowing Pontochō chochin, cut out (`everything-folder/demos/paper-lantern/lantern-art/lantern-10-cutout.png`). Credit line: James Disley, CC BY-SA 2.0 (in the refs `INDEX.md`).
- **Variety:** each mode gets its own lantern color (hue-shifted paper, with the glow kept warm). Painted motifs and stylized polish come in my Photoshop passes over time.
- **Proposal for the open question "what image does each mode show":** the mode's lantern *is* its image (its color and motif). It needs no upload, and every mode is visual from the moment it's made. An optional cover image can come later.
- **The "3D anime" feel** comes from depth, not a 3D engine: parallax layers, depth-of-field blur, bloom on the glow, and a candle-like flicker inside each lantern.

## How we get there (passes, my OK between each)

The usual process is Penpot first. For these scenes the proposal is a motion prototype in the browser instead, because Penpot can't show motion, and motion is the whole design here. Penpot stays the tool for static screens (the re-entry note page, the grid card).

1. **Hero still.** Four or five lantern color variants made from the cutout, composed into one still frame of Scene 2, to settle the look: palette, glow, depth, how fancy.
2. **Welcome motion.** Scene 1 as a clickable prototype, with Skip.
3. **Rise and light effects.** Scene 2: depth, sway, spotlight, light wave, the current one coming into focus.
4. **Lighting and dousing.** Scene 3, plus the grid toggle.
5. **Build into the app** on a feature branch, replacing the sidebar flow. The E2E data tests stay as they are.

Each prototype pass is a single HTML page in `design/prototypes/` that opens in a browser, pushed so it's visible on GitHub. Expect passes 1 to 3 to take a couple of rounds each. That's normal for motion; words only get us so close.

**Tech when building:** the Motion library (`motion`, formerly Framer Motion) plus CSS layers and blend modes for the glow. React Three Fiber stays reserved for the landing page's turning lantern.

## Projects are places, not just notes (2026-12-28)

A project should feel like a page or a little house inside its lantern, not only a spot for a re-entry note. If "Art" is a project, I might want to actually *do* something with my art there. I don't know yet what that "something" is, but it's more than noting where I left off. The re-entry note is the right first pass for a project; the design should leave room for projects to grow into richer spaces.

**The bigger direction:** something like a mix of Carrd and Notion, but more personalized, cozier, better vibes. I've always liked apps that slice off corners of the Internet and make them feel like yours. When I pull up Spotify, GitHub, my streaming sites, or step into a Twitch or YouTube stream, or Plurk, I feel like I'm in one of those Internet spaces. I want Paper Lantern to feel like that: cut off pieces of other spaces and bring them together into my own condensed space.

## Open (mine to decide)

- The on-screen word for "mode": "lantern" for now, as a placeholder. Copy and framing come after the visuals.
- Whether the mode's lantern is its image (proposal above).
