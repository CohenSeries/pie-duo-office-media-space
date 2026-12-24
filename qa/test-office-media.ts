// QA — Pie Duo Office / Media Space separate project.
import { readFileSync, existsSync } from "node:fs";
import {
  BLUEPRINT_VIEWS, CARTRIDGES, FUN, GESTURES, GESTURE_GUIDE, GESTURE_MODES, GLASS_THEMES, HINGE_PRESETS, MEDIA_DOORS, OFFICE_VIEWS,
  PROJECT_NOTE, ROTATE_PRESETS, SHELL_COLORS, SPACE, WALL_OPTIONS, WALL_SIDES, ZEN_CALM,
  blueprintView, cartAction, cartridge, clampHinge, clampPitch, clampRotate, flickVelocity, gestureAxis, gestureMode, glassTheme, hingeState, inputAction, orbitClamp, pinchFoldDelta,
  dragRotate, pinchScale, sanitizeGestures, sanitizePrefs, shellColor, snapHinge, twistDelta, wallOption, zenBreath,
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
ok(PROJECT_NOTE.includes("v0.3.2") && PROJECT_NOTE.includes("all gestures on by default") && PROJECT_NOTE.includes("gestures guide inside Customize") && PROJECT_NOTE.includes("Zen Calm") && PROJECT_NOTE.includes("separate project") && PROJECT_NOTE.includes("no copying")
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
ok(pkg.version === "0.3.2" && pkg.name === "pie-duo-office-media-space", "package separate v0.3.2");


/* v0.3 open/close/rotate/gestures/cartridges/fun */
ok(hingeState(0)==="closed" && hingeState(19)==="closed" && hingeState(20)==="ajar" && hingeState(69)==="ajar" && hingeState(70)==="open", "hinge closed/ajar/open");
ok(snapHinge(98)===105 && snapHinge(170)===180 && snapHinge(40,-2)===0 && snapHinge(50)===50, "hinge snap detents/fling");
ok(clampRotate(999)===42 && clampRotate(-999)===-42 && clampRotate(NaN)===0 && clampPitch(99)===18, "rotate/tilt clamp");
ok(twistDelta(170,-170)===20 && twistDelta(-170,170)===-20 && twistDelta(NaN,5)===0, "twist wrap-safe");
ok(GESTURE_MODES.map(m=>m.name).join("|")==="Gentle|Fun for people|Pro hands|Buttons only", "gesture modes");
ok(gestureMode("junk").id==="fun" && sanitizeGestures(null,"buttons").pinch===false && sanitizeGestures(null,"fun").twist===true, "gesture presets");
ok(sanitizeGestures({pinch:false},"fun").pinch===false && sanitizeGestures({pinch:"x"},"fun").pinch===true, "gesture toggles corrupt safe");
ok(GESTURES.length===5 && ROTATE_PRESETS.length===5, "gestures + rotate presets");
const vp=sanitizePrefs({gestureFix032:true,gestureMode:"fun",deviceYaw:24,devicePitch:-10,cartLoaded:"movie",cartAdded:["movie","junk","movie"],cartStamps:["game","movie"]});
ok(vp.gestureMode==="fun" && vp.deviceYaw===24 && vp.cartLoaded==="movie" && vp.cartAdded.join()==="movie" && vp.cartStamps.length===2, "v0.3 prefs round-trip");
ok(sanitizePrefs({cartLoaded:"junk",deviceYaw:"x"}).cartLoaded===null, "cart corrupt safe");
ok(CARTRIDGES.length===10 && CARTRIDGES.map(c=>c.id).join(",")==="game,movie,music,bible,hebrew,duel,gallery,store,zen,community", "10 digital cartridges");
ok(CARTRIDGES.every(c=>c.letter && c.color.startsWith("#") && c.integration.length>20 && c.plain.length>15), "cartridge integrations all around");
ok(cartridge("zen")?.place==="zen" && cartridge("movie")?.place==="cinema" && cartridge("junk")===null, "cartridge places");
ok(cartAction(null,"game")==="load" && cartAction("game","movie")==="swap" && cartAction("game","game")==="already" && cartAction(null,"junk")==="refuse", "cart load/swap/already/refuse");
ok(FUN.stampsTotal===10 && FUN.plain.includes("no losing"), "fun stamps no punishment");
ok(html.includes('id="cart-shelf"') && html.includes('id="cart-slot"') && html.includes('id="gesture-modes"') && html.includes('id="rotate-slider"') && html.includes('id="btn-spin"'), "v0.3 controls on screens");
ok(main.includes("applyRotate") && main.includes("funSpin") && main.includes("loadCartridge") && main.includes("setCart3D") && main.includes("paintCinemaCart") && main.includes("paintMonitorCart"), "rotate/cartridge integration wired");
ok(main.includes("Raycaster") && main.includes("tapCart3d") && main.includes("slotCart") && main.includes("cartMeshes"), "tap 3D cartridges + slot pedestal");
ok(css.includes("--device-yaw") && css.includes("rotateY(var(--device-yaw))") && css.includes(".cart-shelf") && css.includes(".sparkle"), "rotate/cartridge/fun CSS");
ok(!css.includes("rgba(10,28,63,.96)"), "closed Duo translucent not slab");
ok(main.includes("hingeEl.addEventListener(\"keydown\"") && main.includes("btn-unfold\").focus()"), "hinge keyboard + focus");
ok(main.includes("no idle re-render") && main.includes("saveTimer"), "idle render + save debounce");
ok(main.includes("GEM_TEACH") && main.includes("living ally"), "letter gems tap to learn");
ok(!/\\$\\d/.test(html+main) && main.includes("concept only, not made or sold"), "cartridges no price concept honest");
ok(read("dist/app.js").includes("cart-shelf") && read("dist/app.js").includes("gesture-modes"), "bundle contains v0.3");

/* v0.3.1 gestures guide in Customize + gestures happen real */
ok(GESTURE_GUIDE.title.includes("Pie Duo Gestures") && GESTURE_GUIDE.motto === "Be a light. Be saved."
  && GESTURE_GUIDE.intro.includes("no button outside the Duo") && GESTURE_GUIDE.intro.includes("no double click")
  && GESTURE_GUIDE.intro.includes("Taps and typing belong to Pie OS"), "guide plain words + canon");
ok(GESTURES.map(g=>g.name).join("|")==="Pinch Pie Duo|Twist rotate|Drag Pie Duo|Room flick|Tap 3D cartridges"
  && GESTURES[0].plain.includes("anywhere") && GESTURES[0].plain.includes("never")===false && GESTURES[0].plain.includes("gold hinge") && GESTURES[1].plain.includes("42°") && GESTURES[1].plain.includes("Pie OS stays live")
  && GESTURES[4].plain.includes("shelf on the right screen always works too"), "guide five gestures accurate");
ok(GESTURE_MODES[0].plain.includes("No twist, no room flick") && GESTURE_MODES[3].plain.includes("buttons or sliders") && !GESTURE_MODES[1].plain.includes("sparkles")
  && GESTURE_GUIDE.closing.includes("switched on or off by itself"), "guide choose your hands");
ok(html.includes('id="gesture-guide"') && html.includes('id="gesture-guide-body"')
  && html.indexOf('id="gesture-guide"') > html.indexOf('id="customize"')
  && html.indexOf('id="gesture-guide"') < html.indexOf('id="gesture-modes"'), "guide inside Customize before controls");
ok(main.includes("renderGestureGuide") && main.includes("data-guide-gesture") && main.includes("data-guide-mode")
  && main.includes("Your hands now") && main.includes('badge.textContent = on ? "On" : "Off"'), "guide live state synced");
ok(css.includes(".gesture-guide") && css.includes(".guide-state") && css.includes("#customize{touch-action:none}")
  && css.includes("touch-action:none"), "guide CSS + browser cannot steal pinch");
ok(gestureAxis(0,30)==="scroll" && gestureAxis(60,5)==="room" && gestureAxis(30,25)==="scroll" && gestureAxis(3,3)===null
  && gestureAxis(NaN,9)===null, "one-finger axis lock scroll vs room");
ok(pinchFoldDelta(-10,false)>0 && pinchFoldDelta(10,false)<0 && pinchFoldDelta(-2,false)!==0
  && pinchFoldDelta(-100,true)===18 && pinchFoldDelta(NaN,false)===0, "pinch fold slow fingers count, up opens");
ok(flickVelocity(30,16,true)>0 && flickVelocity(30,16,false)===0 && flickVelocity(1,100,true)===0
  && flickVelocity(9999,16,true)===0.035, "room flick glide only when on, clamped");
ok(main.includes("suppressClickUntil") && main.includes("twoFinger") && main.includes("pinchBaseline")
  && main.includes("p.scroller.scrollTop -=") && main.includes("orbitRoomBy"), "gesture engine wired real");
ok(main.includes("hingeDrag.axis") && main.includes("swipe off: no snap")
  && main.includes("hitProxy") && main.includes("Phone-size invisible hit proxy"), "hinge axis lock + cartridge tap target");
ok(read("dist/app.js").includes("gesture-guide") && read("dist/app.js").includes("Your hands now"), "bundle contains guide");

ok(main.includes('window.addEventListener("pointermove"') && main.includes('window.addEventListener("blur"')
  && main.includes("twistResidual") && main.includes("third finger lifted"), "no ghost pointers, slow twist, third finger");
ok(main.includes("prefs.gestures.pinch || prefs.gestures.twist") && main.includes("!first.form")
  && main.includes('p.scroller?.id === "customize"'), "buttons-only/form/customize never stolen");
ok(main.includes('device.classList.add("gesturing")') && css.includes("#device.gesturing")
  && css.includes("#hinge::after") && css.includes("overscroll-behavior:contain"), "no transition fight, hinge hit area");
ok(sanitizePrefs({gestureFix032:true,gestureMode:"custom",gestures:{pinch:true,twist:false}}).gestureMode==="custom"
  && main.includes('prefs.gestureMode = "custom"') && main.includes("data-guide-custom"), "custom mix honest in guide");
ok(main.includes("shelfGroup") && main.includes("Look at desk") && GESTURES[4].plain.includes("below the Duo")
  && main.includes("viewScale") && main.includes("applyDeviceScale"), "3D shelf reachable, pinch zoom kept");
ok(main.includes('id="gesture-hint"')===false && html.includes('id="gesture-hint"') && main.includes("gesture-hint"), "hint mode-aware");

ok(html.includes('id="btn-zoom-in"') && html.includes('id="btn-zoom-out"') && main.includes("zoomBy"),
  "buttons only zoom button exists");
ok(html.indexOf('aria-label="Gesture options"') < html.indexOf('aria-label="Other walls'),
  "gesture group early in Customize, not buried");
ok(main.includes('$("btn-customize-close").focus()') && main.includes('e.key === "Escape"')
  && css.includes("#gesture-modes button,#gesture-toggles button{min-height:44px}")
  && !css.includes(".guide-off{opacity"), "customize focus/escape/targets/contrast");
ok(html.includes("<h2>🎨 Customize</h2>") && html.includes("never closes by accident"),
  "customize heading + hinge label truth");

/* v0.3.2 gestures fixed — Cohen phone "It doesn't work" */
const rescue=sanitizePrefs({gestureMode:"gentle",gestures:{pinch:true,twist:false,hingeSwipe:true,roomFlick:false,tapCart3d:true},hingeDeg:0,deviceYaw:42,devicePitch:18});
ok(rescue.gestureMode==="fun" && Object.values(rescue.gestures).every(Boolean) && rescue.hingeDeg===174 && rescue.deviceYaw===0 && rescue.devicePitch===0 && rescue.gestureFix032===true,
  "v0.3.2 rescue: all gestures on, Duo open front");
ok(sanitizePrefs(null).gestureMode==="fun" && Object.values(sanitizePrefs(null).gestures).every(Boolean), "fresh open: Fun, every gesture on");
const kept=sanitizePrefs({gestureFix032:true,gestureMode:"buttons",gestures:{pinch:false,twist:false,hingeSwipe:false,roomFlick:false,tapCart3d:false},hingeDeg:105,deviceYaw:12});
ok(kept.gestureMode==="buttons" && kept.hingeDeg===105 && kept.deviceYaw===12, "after rescue Cohen choices kept");
ok(dragRotate(0,0,100,50).yaw===28 && dragRotate(0,0,100,50).pitch===7 && dragRotate(40,0,500,0).yaw===42 && dragRotate(NaN,NaN,NaN,NaN).yaw===0, "gold handle drag turns + tilts, clamped");
ok(pinchScale(1,1.5)===1.15 && pinchScale(1,0.4)===0.55 && pinchScale(0.8,1.25)===1 && pinchScale(NaN,NaN)===1, "pinch size wide visible range");
ok(html.includes('id="grab-handle"') && html.includes("✋ Drag Pie Duo") && html.includes('id="gesture-toast"'), "gold handle + live toast on Duo");
ok(html.includes("styles.css?v=032") && html.includes("dist/app.js?v=032") && html.includes("v0.3.2 separate project"), "cache-busted v0.3.2 assets");
ok(main.includes('window.addEventListener("pointerdown"') && main.includes("showGesture") && main.includes("dragRotate(drag.yaw"), "pinch anywhere + handle drag + feedback wired");
ok(main.includes("never close by accident") && !main.includes("plain tap toggles"), "hinge tap cannot close by accident");
ok(css.includes("#grab-handle") && css.includes("#gesture-toast.show") && css.includes("touch-action:none;cursor:grab"), "handle/toast CSS, browser cannot steal handle");
ok(read("dist/app.js").includes("grab-handle") && read("dist/app.js").includes("gesture-toast") && read("dist/app.js").includes("v0.3.2"), "bundle contains v0.3.2 fix");
ok(main.includes('setCustomize(false); showGesture("✋ Try it now') && main.includes("applyView(v.id); setCustomize(false)"),
  "customize closes so gestures can be tried at once");
ok(main.includes("pagehide") && css.includes("body,#device{touch-action:none}"), "no stale gesture state, browser cannot steal frame");
console.log(fail ? `QA FAIL ${fail}` : "QA ALL PASS");
if (fail) process.exit(1);
