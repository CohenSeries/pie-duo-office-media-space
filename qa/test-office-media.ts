// QA — Pie Duo Office / Media Space separate project.
import { readFileSync, existsSync } from "node:fs";
import {
  BLUEPRINT_VIEWS, GLASS_THEMES, HINGE_PRESETS, MEDIA_DOORS, OFFICE_VIEWS,
  PROJECT_NOTE, SHELL_COLORS, SPACE, WALL_OPTIONS, WALL_SIDES, ZEN_CALM,
  blueprintView, clampHinge, glassTheme, inputAction, orbitClamp,
  sanitizePrefs, shellColor, wallOption, zenBreath,
} from "../src/logic";
let fail = 0; const ok = (c: boolean, m: string) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fail++; };
const read = (f: string) => readFileSync(f, "utf8");

// Glass themes: Gemini four + Crystal Gold default.
ok(GLASS_THEMES.length === 5 && GLASS_THEMES[0].id === "crystal-gold"
  && GLASS_THEMES.map((t) => t.name).join("|") ===
  "Crystal Gold|Electric Cobalt|Magenta Sunset|Emerald Abyss|Amber Neon", "glass themes Gemini + Cohen");
ok(glassTheme("emerald-abyss").accent === "#2dd4bf" && glassTheme("junk").id === "crystal-gold", "glass sanitize");
ok(GLASS_THEMES.every((t) => t.glassBg.includes("rgba") && t.glassBorder.includes("rgba")), "glass vars rgba");

// Shell canon 8 translucent colours.
ok(SHELL_COLORS.length === 8 && SHELL_COLORS[0].name === "Crystal Clear"
  && SHELL_COLORS[7].name === "Crown Amethyst Violet", "8 shell colours canon");
ok(SHELL_COLORS.every((c) => c.opacity > 0 && c.opacity < 0.6), "shell translucent never opaque");
ok(shellColor("sky-blue").hex === "#38bdf8" && shellColor(null).id === "crystal-clear", "shell sanitize");

// Prefs / hinge.
ok(clampHinge(999) === 180 && clampHinge(-5) === 0 && clampHinge(NaN) === 174, "hinge clamp");
const p = sanitizePrefs({ glass: "amber-neon", shell: "ember-red", labels: false, sound: true, hingeDeg: 105, wallNorth: "zen-calm", wallEntry: "academy", zenCalm: true });
ok(p.glass === "amber-neon" && p.shell === "ember-red" && !p.labels && p.sound && p.hingeDeg === 105, "prefs round-trip");
ok(p.wallNorth === "zen-calm" && p.wallEntry === "academy" && p.zenCalm === true, "wall + zen prefs round-trip");
ok(sanitizePrefs("junk").hingeDeg === 174 && sanitizePrefs(null).labels === true, "prefs corrupt safe");
const junk = sanitizePrefs({ wallNorth: "junk", wallEntry: 42, zenCalm: "yes" });
ok(junk.wallNorth === "library" && junk.wallEntry === "gallery" && junk.zenCalm === false, "wall/zen corrupt safe defaults");
ok(HINGE_PRESETS.map((h) => h.deg).join(",") === "0,105,135,180", "hinge presets Claude");

// Media doors + views + blueprint.
ok(MEDIA_DOORS.map((d) => d.label).join(",") === "Game,Movies,Music,Cartridges"
  && MEDIA_DOORS.filter((d) => d.live).map((d) => d.id).join() === "music",
  "media doors honest — only Music live here, rest info");
ok(OFFICE_VIEWS.map((v) => v.label).join("|") ===
  "Look at screen|Look at desk|Office side|Cinema side|Other walls|Zen Calm|Home view", "views office/cinema/walls/zen");

/* v0.2: office one side, IMAX-type cinema other, other-wall options. */
ok(WALL_SIDES.map((w) => w.id).join(",") === "office,cinema,north,entry", "four sides named");
ok(WALL_SIDES[1].plain.includes("IMAX-type") && WALL_SIDES[1].plain.includes("not IMAX"), "cinema honest not IMAX");
ok(WALL_OPTIONS.map((w) => w.name).join("|") ===
  "Library|Gallery|Academy Board|Storehouse Shelf|Garden Window|Starfield Glass|Quiet Plain|Zen Calm", "other wall options");
ok(wallOption("zen-calm").pattern === "zen" && wallOption("junk").id === "library", "wall sanitize");
ok(SPACE.cinema.some((c) => c.includes("not IMAX")) && SPACE.walls.includes("Zen Calm"), "space cinema + walls");

/* 3D Zen Calm. */
ok(ZEN_CALM.name === "Zen Calm" && ZEN_CALM.garden.includes("bamboo")
  && ZEN_CALM.garden.includes("stone lanterns") && ZEN_CALM.plain.includes("Be a light. Be saved."), "zen calm named + motto");
ok(zenBreath(0, false) === 0.5 && zenBreath(2000, false) > 0.99 && zenBreath(6000, false) < 0.01, "zen breath slow cycle");
ok(zenBreath(2000, true) === 0.5 && zenBreath(NaN, false) === 0.5, "zen breath reduced-motion still");
ok(SPACE.zen.includes("3D Zen Calm quiet garden"), "space zen named");
ok(BLUEPRINT_VIEWS.length === 3 && blueprintView("top").label === "Top" && blueprintView("x").id === "front", "blueprint views");
ok(inputAction("screen") === "pie-os" && inputAction("hinge") === "fold" && inputAction("desk") === "orbit", "input separation");
ok(orbitClamp(9, -0.32, 0.32) === 0.32 && orbitClamp(NaN, -1, 1) === 0, "orbit clamp");

// Honest merge credit + canon.
ok(PROJECT_NOTE.includes("v0.2") && PROJECT_NOTE.includes("Zen Calm") && PROJECT_NOTE.includes("separate project") && PROJECT_NOTE.includes("no copying")
  && PROJECT_NOTE.includes("Gemini preview blank"), "note honest separate/no-copy");
ok(SPACE.credit.includes("no code or assets copied") && SPACE.motto === "Be a light. Be saved.", "credit + motto");
ok(SPACE.office.includes("monitor") && SPACE.office.includes("chair") && SPACE.office.includes("rug")
  && SPACE.office.includes("floor lamp"), "Claude furnished office");
ok(SPACE.media.some((m) => m.includes("Movies")) && SPACE.glass.some((g) => g.includes("blueprint")), "media + glass named");

// Wiring: separate project, OS on screens, room behind.
const html = read("index.html"), css = read("styles.css"), main = read("src/main.ts"), logic = read("src/logic.ts");
ok(html.includes("Office / Cinema Space") && html.includes('id="device"') && html.includes("screen-left")
  && html.includes("screen-right") && html.includes('id="hinge"'), "device + both screens + hinge");
ok(html.includes("Holy water capsule") && html.includes("Shores of Sharon"), "holy water, no sand");
ok(!html.includes("shalom-town-3d-website") && !main.includes("shalom-town-3d-website")
  && !logic.includes("shalom-town-3d-website"), "separate — no import from v4.8 app");
ok(main.includes("cinemaTex") && main.includes("Giant Pie Cinema") && main.includes("projector")
  && main.includes("monitor") && main.includes("floorLamp") && main.includes("rug")
  && main.includes("office chair back"), "3D office side + cinema side built");
ok(main.includes("northWall") && main.includes("entryWall") && main.includes("paintWallNorth")
  && main.includes("applyWall") && html.includes('id="wall-north"') && html.includes('id="wall-entry"'),
  "other walls choosers wired");
ok(main.includes("zenGroup") && main.includes("bamboo") && main.includes("stone lanterns")
  && main.includes("applyZen") && main.includes("zenBreath(now, reduced)")
  && html.includes('id="opt-zen"') && css.includes("body.zen-calm"), "3D Zen Calm wired");
ok(main.includes("VIEW_YAW") && main.includes("targetBaseYaw") && main.includes("Math.PI"), "camera turns to sides/walls");
ok(main.includes("applyView") && main.includes("lookView") && main.includes("Look at desk"), "look views wired");
ok(main.includes("pinch") || main.includes("pointers.size !== 2"), "pinch on screens");
ok(main.includes("webglcontextlost") && main.includes("Pie OS on the screens still works"), "crash guard honest");
ok(css.includes("backdrop-filter") && css.includes("--glass-bg") && css.includes("prefers-reduced-transparency"), "Gemini glass CSS");
ok(css.includes("rotateY(var(--fold))"), "fold crease visual");
ok(!main.includes("dblclick") && !html.includes("dblclick"), "no double click");

// Banned symbols everywhere in project source.
const all = html + css + main + logic;
ok(!all.includes("✡") && !all.includes("🕎") && !all.includes("👁") && !all.includes("◎"), "no Star/menorah/eye symbols");
ok(!/jerusalem sand/i.test(all.replace(/never Jerusalem sand/g, "")), "no Jerusalem sand except canon correction");
ok(!/\bsand\b/i.test(all.replace(/never Jerusalem sand/g, "")), "no sand word — gravel garden only");
ok(main.indexOf("let setZen3D") < main.indexOf("function applyView")
  && main.indexOf("let paintWallNorth") < main.indexOf("function applyWall")
  && main.indexOf("let shellMatRef") < main.indexOf("function applyShell"), "registrars before use (no TDZ)");
ok(main.includes("dimMats") && main.includes("beam.visible = !on")
  && css.includes("body.zen-calm #starfield"), "zen dims competitors, rests beam/stars");
ok(main.includes("camDist") && main.includes("Shortest turn"), "camera eases distance, shortest turn");
ok(read("dist/app.js").includes("zen-calm") && read("dist/app.js").includes("opt-zen"), "bundle contains Zen Calm");
ok(main.includes("aspectDist") && main.includes("camera.fov"), "portrait aspect framing");
ok(main.includes("markRoomDirty") && main.includes("setStar3D"), "glass/shell/star repaint room");
ok(!main.includes("130-second") && !main.includes("Command Duel"), "no stale trailer/duel claims");
ok(main.includes("syncOverlayInert") && main.includes("webglcontextrestored"), "overlay inert + context restore");

// Package shape.
ok(existsSync("dist/app.js") && read("dist/app.js").length > 100000, "dist bundle built");
const pkg = JSON.parse(read("package.json"));
ok(pkg.version === "0.2.0" && pkg.name === "pie-duo-office-media-space", "package separate v0.2");

console.log(fail ? `QA FAIL ${fail}` : "QA ALL PASS");
if (fail) process.exit(1);
