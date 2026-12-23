// QA — Pie Duo Office / Media Space separate project.
import { readFileSync, existsSync } from "node:fs";
import {
  BLUEPRINT_VIEWS, GLASS_THEMES, HINGE_PRESETS, MEDIA_DOORS, OFFICE_VIEWS,
  PROJECT_NOTE, SHELL_COLORS, SPACE, blueprintView, clampHinge, glassTheme,
  inputAction, orbitClamp, sanitizePrefs, shellColor,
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
const p = sanitizePrefs({ glass: "amber-neon", shell: "ember-red", labels: false, sound: true, hingeDeg: 105 });
ok(p.glass === "amber-neon" && p.shell === "ember-red" && !p.labels && p.sound && p.hingeDeg === 105, "prefs round-trip");
ok(sanitizePrefs("junk").hingeDeg === 174 && sanitizePrefs(null).labels === true, "prefs corrupt safe");
ok(HINGE_PRESETS.map((h) => h.deg).join(",") === "0,105,135,180", "hinge presets Claude");

// Media doors + views + blueprint.
ok(MEDIA_DOORS.map((d) => d.label).join(",") === "Game,Movies,Music,Cartridges"
  && MEDIA_DOORS.every((d) => d.live), "media wall doors live");
ok(OFFICE_VIEWS.map((v) => v.label).join("|") === "Look at screen|Look at desk|Home view", "Claude views");
ok(BLUEPRINT_VIEWS.length === 3 && blueprintView("top").label === "Top" && blueprintView("x").id === "front", "blueprint views");
ok(inputAction("screen") === "pie-os" && inputAction("hinge") === "fold" && inputAction("desk") === "orbit", "input separation");
ok(orbitClamp(9, -0.32, 0.32) === 0.32 && orbitClamp(NaN, -1, 1) === 0, "orbit clamp");

// Honest merge credit + canon.
ok(PROJECT_NOTE.includes("separate project") && PROJECT_NOTE.includes("no copying")
  && PROJECT_NOTE.includes("Gemini preview blank"), "note honest separate/no-copy");
ok(SPACE.credit.includes("no code or assets copied") && SPACE.motto === "Be a light. Be saved.", "credit + motto");
ok(SPACE.office.includes("monitor") && SPACE.office.includes("chair") && SPACE.office.includes("rug")
  && SPACE.office.includes("floor lamp"), "Claude furnished office");
ok(SPACE.media.some((m) => m.includes("media wall")) && SPACE.glass.some((g) => g.includes("blueprint")), "media + glass named");

// Wiring: separate project, OS on screens, room behind.
const html = read("index.html"), css = read("styles.css"), main = read("src/main.ts"), logic = read("src/logic.ts");
ok(html.includes("Office / Media Space") && html.includes('id="device"') && html.includes("screen-left")
  && html.includes("screen-right") && html.includes('id="hinge"'), "device + both screens + hinge");
ok(html.includes("Holy water capsule") && html.includes("Shores of Sharon"), "holy water, no sand");
ok(!html.includes("shalom-town-3d-website") && !main.includes("shalom-town-3d-website")
  && !logic.includes("shalom-town-3d-website"), "separate — no import from v4.8 app");
ok(main.includes("mediaTex") && main.includes("monitor") && main.includes("floorLamp")
  && main.includes("rug") && main.includes("chair back"), "3D office/media room built");
ok(main.includes("applyView") && main.includes("lookView") && main.includes("Look at desk"), "look views wired");
ok(main.includes("pinch") || main.includes("pointers.size !== 2"), "pinch on screens");
ok(main.includes("webglcontextlost") && main.includes("Pie OS on the screens still works"), "crash guard honest");
ok(css.includes("backdrop-filter") && css.includes("--glass-bg") && css.includes("prefers-reduced-transparency"), "Gemini glass CSS");
ok(css.includes("rotateY(var(--fold))"), "fold crease visual");
ok(!main.includes("dblclick") && !html.includes("dblclick"), "no double click");

// Banned symbols everywhere in project source.
const all = html + css + main + logic;
ok(!all.includes("✡") && !all.includes("🕎") && !all.includes("👁"), "no Star/menorah/eye symbols");
ok(!/jerusalem sand/i.test(all.replace(/never Jerusalem sand/g, "")), "no Jerusalem sand except canon correction");

// Package shape.
ok(existsSync("dist/app.js") && read("dist/app.js").length > 100000, "dist bundle built");
const pkg = JSON.parse(read("package.json"));
ok(pkg.version === "0.1.0" && pkg.name === "pie-duo-office-media-space", "package separate v0.1");

console.log(fail ? `QA FAIL ${fail}` : "QA ALL PASS");
if (fail) process.exit(1);
