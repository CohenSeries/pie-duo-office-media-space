# Pie Duo — Crystal Architecture / Office & Cinema Environment


## v2.2 work-in-progress — translucent Bible scroll reader

The latest source adds a scroll-style Bible reading surface in place of the former two-page spread. It presents the available Hebrew and Greek sample passages with a parallel KJV reading layer, adjustable reading text, transliteration, preliminary study glosses, contextual KJV phrases, passage-specific notes, and bookmarks. The current sample set is limited to Genesis 1:1 and John 1:1; this is **not** a complete Bible corpus or a certified word-for-word interlinear edition. Hebrew/Greek source alignment, transliteration, and glosses require independent scholarly review. Verified lexicon/Strong's data and complete book coverage remain release gates.

Regression assertions for the scroll reader have been added to `qa/test-office-media.ts`. These source-level checks are not evidence that the current branch has passed a fresh build, browser run, or phone test. Run `bun run typecheck`, `bun run build`, and `bun run qa` and record the exact commit and results before calling this release verified. Real-device readability, scroll behavior, orientation, and performance remain manual acceptance items.

Supporting Pie Duo Office/Cinema workbench — a visual and interaction prototype. The canonical interactive 3D Device Lab and Shalom Town experiences are maintained in `CohenSeries/shalom-town-3d`.

**v2.1 — Crystal Architecture design system**

Deployment rule: `dist/` is generated from `src/` on each feature/main push and committed by CI; the GitHub Pages site serves this verified browser bundle rather than an out-of-date checked-in build.

The default Crystal Gold glass theme now uses a luminous opal surface with champagne-gold trim and teal light. Electric Cobalt, Magenta Sunset, Emerald Abyss and Amber Neon remain selectable; their contrast adapts with the theme. The four-slot cartridge magazine from v2.0 is preserved: up to four cartridges can be inserted, selected independently and ejected individually. Product hierarchy is explicit: Pie Duo is the digital platform, Pie OS is its operating system, and Cohen Laban Universe, learning, games and cartridges run inside it. Typecheck, browser build and regression QA are automated in GitHub Actions. The workflow rebuilds the browser bundle from a clean dist folder and commits the generated bundle on feature/main pushes so GitHub Pages serves the tested code; phone-specific interaction and performance still require real-device verification.

Cohen, 2026-12-23: "Take their codes to make a Pie Duo/ office/ media
space" — then "New project separate", then "Office space on one side
and IMAX type on the other with options for the other walls", then
"Pie Duo 3D Zen calm".

**v2.0** — Better cohesive merge
(Cohen 2026-12-25: "Make it better cohesive", after supplying
Claude's exact Pie Duo desk prototype code in chat — the first
time the exact code was captured; earlier builds applied
lessons from inspecting the artifact only). Its mechanics are
merged here in original project code as one Pie OS, not bolted
on: Lock view in the gold dock and Customize freezes fold,
turn, room orbit, flip and zoom while screen taps, apps and
cartridges stay live, persisted with a clear 🔒 Locked state;
Haptics on/off in Customize → Options owns every buzz
(cartridge insert/eject, collect, jump, fold snap), still
silent under Reduced Motion; Handheld (🎮 Pad in the dock, or
twist two fingers far sideways) turns the Duo sideways —
Shalom Town ride on the top wide screen, translucent gamepad
(d-pad, two sticks, A/B/X/Y knobs) on the bottom screen, hold
to ride, jump, collect letter coins for Pure Shekels, Exit
handheld restores the exact prior posture, app and view;
clear cartridges drag from the shelf into the glowing bay
(near-slot highlight, snap-in) and drag out of the bay to
eject, tap unchanged, canon and Space cartridges kept; pick
up / set on dock in the gold dock (in hands fills the screen,
on dock the room shows around the Duo), persisted; holy-water
layer with rising bubbles inside the translucent shell for
every canon colour, strongest in Crystal Clear. Canon kept
over the prototype: translucent colour-coded shell, never
opaque navy; wide screens filling the user's screen; real
apps, no "isn't built yet"; Cohen's cartridge set; cross
only; motto "Be a light. Be saved." Save version 20, v18
saves migrate with progress, cartridge and Space preview
kept. QA executed in qa/test-office-media.ts (lock table,
haptic patterns, Handheld played hold-collect-jump-land,
cart-drag outcomes, twist/pickup, bubbles counted, migration).
Cohen phone proof pending: lock feel, Handheld pad hold and
jump in portrait, drag cartridge to bay, twist sideways,
dock/pick-up, bubbles in the shell, fps and heat.

**v1.8** — Ren first Pie Duo bench
(Cohen supplied Claude code in chat 2026-12-24: Three.js
scene/camera/renderer, lights, two halves, fold slider,
drag spin, challenges — change body colour, gold hinge
CylinderGeometry, button snap fold to 105). Design Studio
gains a First Pie Duo bench first in the tab row: five plain
steps, a mini translucent Duo that folds with the slider
and drag-spins, and the three challenges done for real on
the actual Duo — colour dresses the translucent shell,
gold hinge lights the spine, Snap 105 folds to Laptop.
Challenge progress kept on this device, cinematic brief
shot list in the bench (direction only, no film claimed),
audit fixes for bench input ownership, slider sync,
search landing and real Laptop snap. Save version 18,
progress untouched. Earlier Claude desk artifact code
still not captured; this snippet is credited as supplied
in chat, not claimed as an artifact download. Cohen phone
proof pending: mini Duo drag-spin feel, fold slider,
challenge taps in portrait Fill.

**v1.7** — Holographic glitter + better interactive 3D
(Cohen 2026-12-24: "Get this code" Claude desk prototype,
"applying it for better interactive 3D Pie Duo", then
"Holographic glitter"). Claude code still not captured, so
lessons only in original code, nothing copied or claimed.
Holographic glitter: rainbow sheen + sparkle over the
translucent shell shifting as Pie Duo turns/folds, toggle
in Customize → Options, still under Reduced Motion, cross
only. Audit-agent P0 fixes applied: slow sideways swipe
waits then looks around (no dead scroll lock), pinch in
Fill never clips the gold dock and Space peek counter-
scales the deck so taps stay real, Customize pose is
view-only and never destroys saved rotate, gold outer
edges get a 28px hit area and open Pie Duo from closed,
hinge snap nearest-detent so Book/Laptop land by hand,
phone check counts net change only and proof never
travels in an exported/imported save. Save version 17,
progress untouched. Cohen phone proof pending: glitter
feel, slow swipe, edge-open from closed, dock in peek.

**v1.6** — Crew complete + edge fold + phone check
(Cohen 2026-12-24: "Gemini Ren GPT Claude", "Do this with
co-pilot and Claude", "Intellectual persistent mode").
Copilot finally answered after human verification passed,
but looked for a market device called Pie Duo — Pie Duo is
Cohen's own digital device, so nothing from that answer is
adopted; GPT likewise misread Pie Duo (literal pies) and
nothing from GPT is used. Crew bench now honestly lists
Ren (builder), Claude (desk lessons applied, code not
captured/copied), Gemini (glass consulted, preview blank),
GPT and Copilot (answered, misread, not adopted), with an
improved Copilot prompt packet that says Pie Duo is not a
product to look up. Outer-edge fold is now real: drag
either gold outer edge inward to fold, outward to open;
tap only teaches, vertical scroll can never close it.
Phone check records which gestures actually happened on
this device — hinge drag, edge fold, drag turn, pinch,
twist, flip — counts only, on-device, shown in Customize
and the Crew bench, so Cohen's phone proof is seen, not
guessed. Save version 16, progress untouched. Cohen phone
proof pending: edge fold feel, phone check ticks.

**v1.5** — Claude desk lessons + Copilot blocked
(Cohen 2026-12-24: "Update with co-pilot and Claude").
Claude's Pie Duo desk prototype was inspected: gold dual
screens on a pedestal, sunset skyline, left menu, right
Universe tiles, Psalms Quest + Scholar Academy book props,
drag-hinge fold / drag-device turn / pinch zoom, Closed /
Laptop / Flat / Reset to Book 135°. Lessons applied here in
original code — desk book props on the Duo deck opening real
apps (3D Books / Academy), Crew bench in Design Studio,
Reset view to Book 135° front, posture row, plain drag
instructions, and narrow framing fixed so the scene fills,
props stay inside, controls keep safe-area room, and no
striped gap sits below. Claude code was not captured or
copied. Copilot remains blocked by human verification — no
Copilot answer or code was received, so Copilot is not
claimed as integrated; a copyable Copilot prompt packet is
kept in the Crew bench for when verification passes. Save
version 15, progress untouched. Cohen phone proof pending:
deck props fit in portrait Fill, Reset view feel, Crew bench
readability.

**v1.4** — Complete target build
(Cohen 2026-12-24: "Target: Complete Pie Duo × Cohen Laban
Universe 3D build (persistent mode)" + Claude/GPT/Gemini/
Copilot/agents). Modular architecture named and owned in
Design Studio CAD: deviceRig (hinge 0/105/135/180, orbit,
flip, fullscreen), cartridgeManager (desk dock + bay swap),
pieOS (left rail + right viewport), universeEngine (Shalom
Town hoverboard slice), persistenceStore (localStorage save
version 14), assetPipeline. mm-proportioned digital concept
model: flat 350×118×8 mm, panels 168×118×8 mm, screens
154×104 mm, hinge Ø14 mm, cartridge 62×88×6 mm in a 66 mm
bay — concept model proportions only, not manufacturing
specs, no hardware made/sold/priced. Hardware closed/open/
flat reference postures tap to move the Duo. Asset manifest
hooks for shell PBR, office HDRI, stone desk, hardware
closed/open/flat, cartridge inlays, scholar turnaround and
bracer: same-origin `assets/manifest.json` only, sanitized
slots, dynamic KTX2/GLB/HDRI/image loaders in split chunks,
procedural fallback always. Honest: no Gemini/Claude/GPT/
Copilot assets or code were captured here, so none are
claimed as integrated; 4K PBR and HDRI are asset-pack
targets, not files in this package. Scholar turnaround
(front/side/back) and bracer sheets are original here.
WebGPU: real WGSL Duo preview where the browser gives an
adapter, canvas fallback otherwise; the office room stays
Three.js WebGL and is labelled so. Hard rules kept: zero
idle auto-spin (idle float/glow only, no rotation), strict
UI-versus-camera input separation via a declared routing
table. Cohen phone proof pending: WebGPU probe on his
browser, Design Studio fit in portrait Fill, asset-pack
swap if a pack is ever placed beside the site.

**v1.3** — Unified persistent upgrade
(brief 2026-12-24). Cohen Laban Universe runs natively inside
Pie Duo on both screens — left Shalom Town map/HUD/hoverboard
controls, right waterfront world canvas, Split or Span both,
glyph allies, objectives, score and loops saved; Alef-Bet Dual
Cluster War below. Persistent mode (save version 13) keeps last
app, cartridge inside, hinge, orientation, camera view, device
scale, layout rotate, fullscreen preference, screen-focus and
Universe place/progress across reloads; fullscreen itself needs
one tap each browser session and falls back honestly to
screen-focus. Orientations Closed 0° / Fill Wide / Laptop 105° /
Book 135° / Flat 180° plus Auto/Landscape/Portrait layout reflow
(screens always side by side). Swappable clear cartridges:
Cohen Laban Universe, Alef-Bet Dual Cluster War, Cohen Academy
Translucent Bible insert inside, light the room, update screens
and save. Cleaner architectural office: matte walnut + veined
stone desk, cartridge tray, charging ring, glass depth, Pie Duo
hero; translucent shell colours with constant gold trim/hinge
seam, port and speaker-grille details. Original procedural code
and assets here — external visual/code assists are not claimed
as integrated; digital concept only, no hardware made/sold/priced.
Cohen phone proof pending: Universe controls/readability in
portrait Fill, fullscreen fallback, layout rotate, office peek.

**v1.2** — Meta Muse Space cartridges
(Cohen 2026-12-24: "What if a pie Duo could have cartridges
for meta Muse spaces" — "Space cartridges"). Six clear Space
cartridges, one for each of Cohen's Muse Spaces (Cohen Series,
Biblical Hebrew, Biblical Hearts RPG, Shalom Town 3D,
COHEN LABAN YouTube Study, Manufacturing Study), slide inside
the Pie Duo bay like every cartridge — stamps, cinema/monitor/
room light and the 3D shelf (Space row behind the Pie row)
answer — and open a Muse Spaces preview on the screens with
the exact Space name and a copy button. Honest: this static
page cannot load, embed or sign into a Meta Muse Space and no
Space link is invented — preview and place kept here, open the
real Space in Muse. Digital cartridges here, physical concept
only not made or sold, no price. Search spaces / muse / meta
finds it first. Save version 12, progress untouched; Eleven
Stamps kept, Full Shelf is now all 17 stamps. Cohen phone
proof pending: Space shelf fit in portrait Fill, 3D back-row
tap targets.

**v1.1** — Design Studio: CAD · graphic · gaming · flat-pack room
(Cohen 2026-12-24: "CAD design graphic designer gaming design
ikia type stuff ect"; GPT assist was tried and GPT misread Pie
Duo as literal pies, so nothing from GPT is used or claimed —
original code, translucent colour options are Cohen canon).
One Design Studio app (search cad / design / graphic / gaming /
flat-pack, Home + Settings shortcuts), four benches: CAD
blueprint (front/side/top/exploded, parts list, concept sizes in
Pie units — digital concept sketch, not for making hardware,
no hardware made/sold/priced; translucent shell colour picker
dresses the actual 3D Pie Duo live); Graphic poster bench
(5 Cohen Series palettes, 4 layouts, letter-ally card with
Cohen 5, motto "Be a light. Be saved.", cross/logo only);
Gaming bench (4 setups with room-fit check + tap-paint 8×6
level sketch — path/wall/letter gem/start/Tav gate/green
bad-bot start, pure path validator, bad bots sent home
righteous, letters never attacked); Flat-pack Room planner
(8 original Cohen Series concept pieces, footprint m²,
assembly steps, built check-off — flat-pack inspiration only,
no copied store branding, nothing sold or priced). Choices
kept on this device (save version 11, progress untouched).
Cohen phone proof pending: studio fit in portrait Fill, level
grid tap targets, shell colour feel.

**v1.0** — AR glasses specs + AR Pie Duo 3D
(Cohen 2026-12-24: "Specs" — "Glasses AR" — "Pie Duo 3D" —
"Both"). AR Glasses app (search ar / glasses / specs, Home and
Settings shortcuts, Customize button): concept target specs —
dual micro-OLED 1920×1200 per eye, 52–58° FOV, 90–120 Hz,
1,000+ nits perceived, 6DoF target with 3DoF fallback, under
90 g glasses-only (excludes cable/phone), phone/USB-C compute,
open-ear audio, IPD/prescription fit, privacy off-by-default,
translucent shell with gold cross. Concept target — not made,
not sold, not measured, no price, no preorder; targets to
explore, not simultaneously achieved. AR Pie Duo 3D modes
Anchor / Follow / Cinema / Study with distance + size kept
(save version 10, progress untouched). Camera view floats Pie
Duo over your room (not anchored tracking) only after tap +
browser permission: rear camera capped 720p, no microphone,
nothing recorded/saved/uploaded, always-visible Stop, auto-stop
on tab hide/pagehide/navigation. Tilt parallax small and still
under Reduced Motion. WebXR immersive-ar tried only where
browser/headset support it (optional features, session-end
restore) with a true translucent 3D Pie Duo model — gold hinge,
cross, simple Pie OS picture on its screens; full Pie OS stays
live on phone screens. Honest fallback where unsupported
(incl. iPhone Safari: camera view only). Safety copy: sit down,
clear space, grown-up nearby for children, not tested on
children, stop if dizzy. Cohen phone/headset proof pending:
camera permission + Stop, tilt feel, WebXR on ARCore/headset.

**v0.9** — Christmas Eve Nun observance card in collection
(Cohen 2026-12-24: "Observance card for collection" — "Add card
to collection"). The card Cohen received — Merry Christmas Eve,
Nun נ, נֵר ner, lamp, "Thy word is a lamp unto my feet, and a
light unto my path." Psalm 119:105, "Be a light. Be saved." —
now lives in the collection: full glass card (cross only, Cohen 5:
letter, sound, meaning, number 50, picture-word) in 🏆
Achievements — Collection, with a shortcut on the Library shelf, searchable
as christmas / nun / observance / collection (a gift kept,
not earned progress, so no trophy is claimed for it). Pre-v0.9 saves receive it on first open (save
version 9); an imported v0.9 list is honoured and one tap re-adds
it; reset keeps the observance card and says so. Kept on this
device, progress untouched. Cohen phone proof pending: card fit
in portrait Fill.

**v0.8** — agents assist test play upgrade
(Cohen 2026-12-24: "Get agents to assist test play upgrade").
Two audit agents test-played v0.7 in code (play paths +
state/QA/perf/accessibility); findings applied: book Home +
Contents bar with shelf below the spread, Gallery Pie opens
Gallery (was Movies), cartridge bay/deck inert under
closed/flipped/Customize, Home refills after Space peek and
Zen peek restores, ranked token search ("community" no longer
opens Books), quiz practice repeats cannot farm shekels, gem
tap navigates for real, import validated/size-capped with one
shared import/reset apply, music list survives navigation,
Customize normalizes pose, cartridge slide token lock,
charity paid-once in its own pref (no "kind:pray" leak),
notices capped, save version 8, gamepad never steals typing,
pointercancel never taps, WebGL sway/breath rests behind
Fill screens, button backdrop-blur removed for phone fps,
reduced-motion panel autoplay off, portrait tap targets
bigger, text-size option. QA pins added. Cohen phone proof
pending: book spread feel, Fill smoothness/fps, tap targets.

**v0.7** — book cartridge, digital 3D book, Storehouse first
(Cohen 2026-12-24: "Cartridge for books it reads like a digital
3D book on the Pie Duo. Games, learning, community, gallery, ect.
- place it in store house first. Make everything perfect smooth
and easy and glass and Cohen Series 😍"). Book Pie — Samekh ס,
sefer book/scroll — is placed in the Storehouse first as the
featured glass enquiry card (enquiries only, no price, no fake
checkout; digital here, physical concept only not made or sold),
then the clear cartridge slides inside the Pie Duo bay like
every cartridge (eleventh stamp) and opens a glass digital 3D
book: two pages side by side, never stacked, smooth leaf page
turn (still under Reduced Motion), contents shelf for Learning,
Games, Community, Gallery, Bible study and Storehouse books,
bookmarks and reading place kept on this device, bigger-text
choice, First Pages achievement. Original Cohen Series pages;
the Bible book is study references/themes only, no verse text
generated, full interlinear reader in Pie Duo. Glass/smooth:
transform/opacity page turn, no heavy blur on pages. Audit
agents vetted book/Storehouse design and state/QA; findings
applied. Cohen phone proof pending: page-turn feel, two-page
readability in portrait Fill, Storehouse featured card fit.

**v0.6** — wide fill screen, OS fixed, cartridges inside
(Cohen 2026-12-24: "Wide and fill the user's screen. Fix the OS
on the Pie Duo. Pie Duo OS have digital 3D cartridges the user
places inside of the Pie Duo like futuristic Gameboy" — original
Pie design, no copied branding in the UI). Fill is the new
default: both wide screens fill the user's screen edge to edge
in portrait and landscape (one-time migration, reversible in
Customize; explicit size kept after). Office / cinema / Zen
space is one View away — the Duo eases smaller so the room
shows, Home fills again. Orientation utility options in
Customize: Fill Wide / Laptop / Book / Flat, derived from
hinge + size, no drift pref. Cartridge bay inside the Pie Duo
body at the top spine: tap a clear cartridge on the shelf (or
in the 3D space) and it slides inside the Duo with a click,
top peeking out; tap the bay to open, Eject slides it back
out, swap ejects first then inserts, rapid taps locked,
Reduced Motion instant, never auto-opened on reload, stamp
and progress kept. Digital cartridges here; physical concept
only, not made or sold, no price. OS fixes from audit agents:
search expansion resets, resize/visualViewport layout sync,
import/reset re-apply cartridge 3D and stop music, load/eject
sync profile + achievements without wiping the open app,
ejecting the open cartridge returns Home, inside cartridge
unioned into placed/stamps, save versioned, eye emoji removed.
Cohen phone proof pending: fill fit with notch/safe areas,
bay slide feel, portrait tile targets, space peek scale.

**v0.5.1** — wide screens, clean flip, laptop mode
(Cohen 2026-12-24: "Wide screens match similar specs" +
"Flip clean smooth laptop mode"). Wide is the new default:
two wide screens in a reference-like band (about 8:3 together,
each about 1.3:1) on an attached deck carrying the gold dock,
slim blue-lit hinge, short labels in portrait Wide. Similar
look/shape only — not hardware specs, no claimed resolution,
inches, refresh rate or battery. Opening an app, Customize or
search smoothly expands the same Duo taller so taps stay real;
Home returns Wide; turn phone sideways for widest screens
(dismissible hint, never locked). One-time migration moves
auto-default Large to Wide; explicit Cozy/Max kept, and after
that explicit Large is kept too. Flip clean smooth: back
always rendered, no blank swap or mirrored screens, one
no-overshoot easing, screens inert while turning, session-only.
Laptop mode (Customize or Laptop hinge preset): hinge 105°,
wide screens tilted up on the deck, both Pie OS screens live —
a laptop angle pose, no fake keyboard. Agents audited layout
and state/QA; findings applied. Cohen phone proof pending:
wide band fit, tile width in portrait (under 44px wide at
360-390px, disclosed), flip smoothness, laptop feel.

**v0.5** — larger screens, idle, colours, flip, OS fixed
(Cohen 2026-12-24: "Larger screens and make the Pie Duo better.
3D digital idle with color options. Open close rotate flip etc."
+ "Graphics 1000x aim" + "Fix OS too"). Screen size Cozy /
Large (default) / Max in Customize; gentle idle Float or Glow
when untouched (stops on touch, still under Reduced Motion,
shell colour lights the glow); colour options easier to reach
(8 translucent shell colours + 5 glass themes, named); real 3D
flip to the translucent back with cross emblem from the gold
dock (Open Close Drag Rotate Flip, always on the Duo, reopen
lands on screens); sharper honest web graphics (antialias,
capped sharper rendering, crisp textures, depth fog, rim/fill
light, richer reflections — aim is ambition, not a claim, not
a console, not Unreal; GPT/Copilot/Unreal/Fable asked for but
not available here and did not build this, original code only).
Pie OS fixes: quiz answers once (no farming), duel/movie timers
never hijack another app, charity shekel once per kind act,
import/reset re-apply everything, current app marked, panel
scrolls inside its screen only, profile name cannot inject
markup, gamepad focus works under transforms. Agents audited
layout/motion, state/QA/copy and Pie OS; findings applied.
Cohen phone proof pending.

**v0.4.1** — totally fix open close rotate (Cohen 2026-12-24:
"Totally fix everything"). Always-visible gold dock ON the Duo —
◐ Open/Close · ✋ Drag Pie Duo · ⟳ Rotate — in every state,
even closed or Customize; real perspective rotate (was flat
squash); stronger visible fold (laptop/book/ajar truly differ);
wider gold-hinge hit area; faster hinge swipe; sliders with no
transition lag; one-time rescue reset (Fun, every gesture on,
Duo open and front) so stale switches from earlier versions
cannot block gestures. Cohen phone proof pending.

**v0.4** — fully functional reference home (Cohen 2026-12-24:
"Fully functional 3D Pie Duo better than PlayStation", "Better
iPhone Duo aim", reference image). Aim is ambition, not a claim;
original design, no console/phone branding copied. Reference
home: gold cross-and-book emblem, Earth and stone city, menu
Home / Cohen Laban Universe / Academy / Gallery / Store /
Settings, tiles Bible / Hebrew Learning / Games / Movies /
Achievements / Community / Cloud Sync / Charity, motto bar,
dock, lit pedestal, chrome-gold frame. Every tile opens a real
app on the screens with an honesty badge before the tap:
playable Cluster Dual (Alef vs Tav draw replays, Pure Shekels
in-game only), Hebrew quiz with Ren (22 letters), Bible study
references + journal (no verse text generated; interlinear
reader in Pie Duo), movie/gallery panel players, music from
your files with pause/stop, achievements/XP/level, library +
favourites + recents + quick resume, local profile, save
export/import (Cloud Sync honestly: no account cloud yet),
store/charity enquiries only (no fake checkout or donation),
pass-and-play scoreboard, global search with Enter, gamepad +
keyboard focus control, real battery where the browser offers
it. v0.3.2 gesture fixes kept. Agents audited function and
reference; findings applied. Cohen phone proof pending.

**v0.3.2** — gestures fixed (Cohen phone 2026-12-24: "It
doesn't work"). Root causes: Gentle default silently had twist +
room flick OFF while the hint promised them; pinch zoom range was
too small to see; two fingers had to land on the Duo; feedback was
a tiny status line; a hinge tap could close the Duo by accident.
Fix: first v0.3.2 open rescues to Fun for people with every
gesture ON, Duo open and front (choices kept after that); big
gold ✋ Drag Pie Duo handle — hold and move to turn/tilt, tap to
turn a step; pinch/twist work anywhere on Duo or space with a
wide visible size range; room drag is bigger with space visible
around the Duo; big live toast shows every gesture happening;
hinge tap never closes by accident; scroll wins diagonal drags;
assets cache-busted (?v=032) so phones cannot mix old/new files.

**v0.3.1** — gestures guide + gestures happen real (Cohen
2026-12-24: "Put the gestures guide in v0.3 Customize", then
"Make gestures happen real."): plain-words Pie Duo Gestures guide
inside Customize → Gesture options, rendered from the same data
as the controls with live On/Off and "Your hands now" state.
Gesture engine fixed for real phones: screens no longer let the
browser steal pinch/twist for page zoom, one-finger vertical
scrolls Pie OS, horizontal flicks the room, two fingers pinch
zoom/fold + twist rotate, drags never fire tile clicks, hinge
axis-locks fold vs rotate, room flick glides only when on, 3D
cartridges have phone-size tap targets. Buttons only still needs
no gestures.

**v0.3** — agents upgrade (Cohen 2026-12-23: "Send to agents for
upgrade. Open close and rotate and options for gestures for the
Pie Duo. Space too. Fun for people. And actual digital 3D Pie Duo
cartridges intellectual integrations all around."): real
open/ajar/close with detent snap, rotate/tilt/fun-spin Pie Duo in
your hands, gesture options (Gentle / Fun for people / Pro hands /
Buttons only + per-gesture toggles), and 10 actual digital 3D
cartridges integrated all around. Office one side, IMAX-type
giant Pie Cinema Wall the other (original, not IMAX), other-wall
options and 3D Zen Calm kept.

This repository is the supporting **Office/Cinema workbench**, not a second canonical Pie Duo build. The canonical interactive 3D Device Lab and Shalom Town experience live in the [Pie Duo Device Lab](https://cohenseries.github.io/shalom-town-3d/duo-lab/). Keep device geometry, display modes, and cartridge behavior authoritative in `CohenSeries/shalom-town-3d`; port reviewed Office/Cinema and Pie OS improvements into that project through its integration pull requests. This workbench has a separate GitHub Pages workflow, but its browser route and real-device behavior are not independently verified by this README.

## Merge, honest

- **Claude** Pie Duo desk prototype: Cohen supplied the exact code
  in chat 2026-12-24/25; v2.0 merges its mechanics (Lock view,
  haptics, Handheld gamepad, drag cartridge, twist sideways,
  pick up/dock, holy-water bubbles) in original project code.
- **Gemini** Pie Duo Textures Canvas: translucent glass, live colour
  themes, starfield, SVG views — preview rendered blank, unproven.
- Gemini downloads could not be captured and its preview was blank,
  so no Gemini code or assets are claimed. Original Cohen code and
  geometry take Claude's mechanics and Gemini's glass material
  ideas into one space, canon first.

## What's inside

- **Office side (left):** marble desk, monitor, desk lamp, books,
  plant, skyline window, chair, rug, floor lamp, clear cartridges.
- **Cinema side (right):** giant Pie Cinema Wall
  (original, not IMAX) — curtains, speakers, cinema seats,
  projector beam. Game / Movies / Music doors on the screens.
- **Other walls — your choice:** north wall (behind Pie Duo) and
  entry wall (behind you), each Library, Gallery, Academy Board,
  Storehouse Shelf, Garden Window, Starfield Glass, Quiet Plain
  or Zen Calm. Views → Other walls turns you around.
- **🌿 3D Zen Calm:** quiet garden around Pie Duo — bamboo, stone
  lanterns, still pond, raked gravel rings, smooth stones, soft mist,
  slow breathing gold light (still under Reduced Motion), softer
  screens. Toggle in Customize → Options, or Views → Zen Calm.
  Drag the room to look around.
- Visible Pie Duo centre, Pie OS live on both screens: menu, clock,
  search, tiles, media doors, letter gems, holy-water capsule.
- Open / ajar / close: gold hinge drag with detent snap, presets
  0/105/135/180, slider, keyboard arrows, translucent closed shell.
- Rotate Pie Duo: Rotate button, presets, sliders, two-finger
  twist, hinge swipe left/right, fun spin — OS stays on screens.
- Wide screens (Fill default / Wide / Cozy / Large / Max), gentle 3D idle Float or
  Glow when untouched (stops on touch, still under Reduced
  Motion), colour options named with shell glow following your
  colour, real 3D flip to the translucent cross-emblem back —
  gold dock Close, Drag, Turn, Space, Full, Flip, Lock, Pad
  (Handheld) and Dock/Pick up always on the Duo.
- Gesture options in Customize: plain-words gestures guide
  (five gestures + choose your hands, live On/Off), Gentle / Fun
  for people / Pro hands / Buttons only, toggles for pinch,
  twist, hinge swipe, room flick, tap 3D cartridges. Screen taps
  always Pie OS; one finger scrolls, horizontal flicks the room,
  two fingers pinch/twist.
- Digital 3D cartridges (canon set + Book Pie + Space cartridges):
  insert up to four cartridges simultaneously into independent
  sockets; inserting one never ejects another. Select any inserted
  cartridge as active, open it, or eject any one independently.
  The bay and cartridge rack show all inserted pieces; each has
  its own eject control. Old single-cartridge saves migrate safely;
  collection, stamps, and progress remain. Four slots are a current
  prototype limit, not a hardware specification.
  Physical cartridges concept only, not made/sold, no price.
- Fun for people: sparkles, stamps, tap letter gems to learn,
  pass and play, no losing.
- Customize inside the screens: Views (screen / desk / office side /
  cinema side / other walls / Zen Calm / Home), north + entry wall
  options,
  screen size, idle style, colour options — glass themes (Crystal Gold, Electric Cobalt, Magenta Sunset,
  Emerald Abyss, Amber Neon), 8 translucent shell colours, labels /
  sound / starfield / Zen Calm / glitter / haptics / lock view /
  handheld options, SVG blueprint views front/side/top.
- Music door picks your own files, played on-device, nothing uploaded.
- Prefs kept on this device only (`pie-duo-office-media-v01`).

Canon: Pie Duo parent and visible, Pie OS from its screens, one
unity, no outside button, no double click, translucent shell,
cross/logo only, no menorah, no Star of David, no eye button, holy
water (Shores of Sharon & Jordan) never Jerusalem sand, letters are
allies, Bible opened and studied never a weapon. Physical cartridges
are a concept only — not made, not sold, no price.

Motto: Be a light. Be saved.

## Run / build / QA

```sh
bun install   # three only
bun run build # dist/app.js
bun run qa
bun run serve # http://localhost:8091
```

Static files: `index.html`, `styles.css`, `dist/app.js`.
Cohen phone proof pending — not claimed verified.


## v2.0 cartridge magazine QA

- Four independent cartridge slots; insertion never swaps out an existing cartridge.
- Any inserted cartridge can be selected as active and opened.
- Each inserted cartridge has its own eject control; ejection preserves the collection and progress.
- Legacy v1.9 single-cartridge saves migrate into the new inserted-cartridge list.
- The current prototype limits simultaneous insertion to four; this is a software prototype limit, not a physical hardware specification.


## v2.1.1 orientation consistency fix

The display-orientation control now changes the screen geometry, not only the outer device frame:
- **Portrait:** the two live Pie OS panels stack vertically with the hinge as a horizontal divider.
- **Landscape:** the two panels remain side by side with the hinge as a vertical divider.
- **Auto:** follows the browser viewport orientation and reflows when the viewport changes.
- The orientation status text describes the selected layout accurately. The app remains a browser prototype; real-device touch, rotation, and performance still require device testing.


## Cohen Series Bible cartridge — honest MVP scope

The Pie OS Bible app now opens a two-passage reader (Genesis 1:1 in Biblical Hebrew and John 1:1 in Koine Greek) with parallel KJV pages and token-level study cards. The cards show source text, transliteration, a preliminary gloss, and a contextual KJV phrase. A KJV phrase is not assumed to be a one-to-one translation of a source token. The Hebrew/Greek transliterations and glosses are preliminary and require independent language-scholar review before publication. This is not a complete Bible text pack or a certified interlinear edition. Complete book coverage, verified lexicon/Strong's data, and scholarly review remain release gates.
