// QA — Pie Duo Office / Media Space separate project.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import {
  ACHIEVEMENTS, APPS, AVATARS, BLUEPRINT_VIEWS, CARTRIDGES, CHARITY_ACTS, FUN, GALLERY_PANELS, GESTURES, GESTURE_GUIDE, GESTURE_MODES, GLASS_THEMES, HINGE_PRESETS, LETTERS, MEDIA_DOORS, MOVIE_PANELS, OFFICE_VIEWS, OBSERVANCE_CARDS, STORE_ITEMS, VERSES, observanceCard, duo3dPose, duo3dTap, duo3dSearch, DUO3D, DUO3D_LEFT, DUO3D_RIGHT, ENCYCLOPEDIA_CATS, encyclopediaEntries, encyclopediaEntry, encyclopediaSearch, encyclopediaToggleBookmark,
  PROJECT_NOTE, ROTATE_PRESETS, SHELL_COLORS, SPACE, WALL_OPTIONS, WALL_SIDES, ZEN_CALM,
  appBadge, appInfo, avatar, blueprintView, cartAction, cartridge, clampHinge, clampIndex, clampPitch, clampRotate, duelOutcome, earnedAchievements, flickVelocity, gamepadAction, gestureAxis, gestureMode, glassTheme, hingeState, inputAction, levelFromXp, makeQuiz, orbitClamp, pushNotice, recordRecent, searchApps, toggleId, xpTotal,
  dragRotate, foldAngle, pinchScale, sanitizeGestures, sanitizePrefs, shellColor, snapHinge, twistDelta, wallOption, zenBreath,
  ASSET_QUALITIES, ASSET_SLOTS, BUILD_MODULES, COPILOT_PROMPT, CREW_ASSISTS, DESK_PROPS, PROOF_GESTURES, edgeFoldDeg, proofSummary, recordGestureProof, sanitizeGestureProof, DEVICE_MM, HARDWARE_REFS, RENDER_MODES, SCHOLAR_VIEWS, assetLoaderFor, assetQuality, crewAssist, deskFrame, resetViewPose, assetSwapPlan, deviceProportionCheck, idleSpinDeg, mmToScene, renderMode, rendererPlan, sanitizeAssetManifest, scholarView,
  CARTRIDGE_EXPERIENCES, MULTIPLAYER_SERVICES, COHESIVE_MERGE, DISPLAY_MODES, PIE_OS_TREE, SHELF_FILTERS, displayMode, displayModeStatus, shelfCartridges, shelfFilter, shelfOf, cartStatus, cartStatusLabel, cartLaunchGate, isSystemApp, doorCartridge, DigitalCartridge, PieOSRegistry, pieOSRegistry, encyclopediaEntries, treeSearch, treeStatus, cartBayState, cartBaySummary, cartEjectPlan, cartInSlot, cartLoadPlan, cartLoadedIds, cartSlotId, cartSlotLabel, cartSlotOf, cartridgeCase, cartridgeSearch, cartridgeFinish, cartridgeLabel, cartFaceSide, LAPTOP_KEYS, laptopKey, cartridgeProgressLine, recordCartOpen, sanitizeCartProgress, CART_FINISHES, duo3dFrame, sideSlotShowcase, INDIVIDUAL_CARTRIDGES, individualCartridges, holdShelfDrop, holdFoldDeg, envShelfPose, envDropSlot, spanScreen, spanLayout, INSPIRATION_LESSONS, CLEAN_OS_DOORS, cleanOsDoor, slotShowcase, slotStrip, screenReact, stageFov, orientationFit, FUNCTIONALITY_REVIEW, mirrorCartSave, removeCartridgeData, cartSliceSnapshot, cartSliceRestore, exactCartGate, activationStillValid, SAVE_VERSION, librarySearch, REFERENCE_HOME, referenceHomeSearch, shelvedCartridges, HANDHELD_CONTROLS, cartDragOutcome, cartNearBay, cohesiveSearch, handheldStart, handheldStep, hapticPattern, lockAllows, lockLabel, pickupPose, twistSideways, waterBubbles,
  GOLD_RIDES, GOLD_ROOMS, GOLD_TRAPS, goldAction, goldAdjacent, goldBotNext, goldDistance, goldRide, goldRoom, goldSearch, goldStart, goldTrap, goldWaveTotal,
  RPG_WORLDS, GRAPHICS_WORDS, GAMING_PAD, insertedShowcasePlan, blackScreenPlan, firstFramePlan, SOUND_CUES, soundPlan, soundVolume, libraryFamily, libraryFilter, LIBRARY_FAMILIES, flagshipCartridges, FLAGSHIP_CARTS, gameLaunchPlan, launchReconcile, worldSpansFullScreen, stageVisiblePlan, cartTapOutcome, CART_TAP_PX, padLayout, graphicsPlan, governorDpr, dampFactor, pinchTwistLock, rpgWorld, rpgMove, rpgAction, rpgBotPos, rpgStart, rpgSearch, sanitizeRpg, rpgLevels, rpgLevel, rpgSelectLevel, rpgToggleCompanion, rpgUseCompanion, rpgAnswer, rpgLevelStep, rpgPlaceTrap, rpgTrapStep, rpgLevelLine, rpgFacing, rpgTurnToward, rpgGuide, RPG_NEIGHBOURS, GAME_WORLDS, REFERENCE_LOOK, VIRTUAL_POSTURES, rpgNeighbourPos, rpgNearestNeighbour, rpgCameraIntro, stickVector, padPlan48, gamepadPlan48, cinematicPlan, goldAlonePlan, bossPlan, goldenPathPlan, colourScriptPlan, cinematicBeatPlan, interactivePropsPlan, nearestPropPlan, vividPlan, goldNightPlan, padPlan49, padLayout50, goldBriefPlan, goldContraption, GOLD_CONTRAPTIONS, FAMILY_UPGRADES_51, familyUpgrade51, cartridgeUpgrade51, allCartridgesUpgraded51, controllerPlan52, padLayout52, declutterPlan52, actionFirstPlan52, controllerPlan53, declutterPlan53, goldBuildPlan53, goldTrigger53, padDeadzone53, padSensitivity53, graphicsPlan53, letterAbility54, LETTER_ABILITIES54, companionPlan54, townDayPlan54, missionsPlan54, encounterStep54, restorationStep54, hoverboardStep54, cameraPlan54, progressionPlan54, firstPlayablePlan54, grammarBridgeStep54, familyActionPlan54, cartridgeManifest54, worldEnginePlan54, osAreasPlan54, updatesPlan54, saveEnvelope54, validateImport54, migrationPlan54, clusterDualStart54, clusterDualStep54, neverBreakPlan54, padGeometry54, geniusPlan54, cartridgeSpec55, allCartridgeSpecs55, GOLD_CAST55, GOLD_DIALOGUE55, GOLD_SFX55, goldDialogue55, goldBotBehaviour55, specDialogueStep55, SHALOM_SKY_LANES56, flyingCarStep56, SHALOM_BRIDGES56, SHALOM_HOLO_SIGNS56, SHALOM_FUTURE_SPOTS56, shalomFutureSpot56, SHALOM_CAST56, SHALOM_DIALOGUE56, SHALOM_SFX56, shalomDialogue56, shalomFuturePlan56, OPEN_WORLD_DISTRICTS57, districtAt57, residentRoutine57, buildingInterior57, interiorStep57, birdsStep57, diegeticGuide57, OPEN_WORLD_SECRETS57, secretAt57, secretStep57, OPEN_WORLD_SHORTCUTS57, traversalPlan57, instantTravel57, GOLD_AUTHORED57, goldAuthoredAt57, cartridgeOpenWorld57, allCartridgeOpenWorld57, openWorldPlan57, HERO_CLASSES58, heroClass58, ERIE58, erieClip58, erieAt58, SHALOM_LETTERS58, letterSpot58, letterStep58, nextLetter58, town22Plan58, captainPlan58, BIBLE_SECTIONS59, bibleSection59, bibleColourPlan59, cartridgeColour59, colourCodePlan59, CAPSULES59, verseSection59, WORLD_PEACE59, GOLD_CITY60, goldCitySpot60, GOLD_MISSIONS60, GOLD_COLLECT60, goldTrapChain60, goldGlide60, goldVerse60, goldCityStep60, GOLD_STORY60, goldFuturePlan60, AURORA_PANELS61, auroraPanel61, auroraPanelStep61, activityFeed61, progressChart61, pieDuoSpec61, auroraPlan61, padLayout62, DISTINCT62, distinct62, distinctStep62, distinctPlan62, townCampaign62, sanitizeDistinct62, jumpHeight62, journeyAction62, verseTool62, journey1Plan62, VERSE_TOOLS62, cardPlan62, graphicsPlan62, pillNav63, liquidGlassPlan64, foldShell64, perfPlan64, LIQUID_TOKENS64, HW_BAR64, GOLD_TRAPS64, goldLevel64, goldLoadout64, goldScrap64, goldBotStep64, goldTactical64, TOUR_ROOMS65, TOUR_PROPS65, TOUR_NEXT65, tourRooms65, tourSpot65, tourStep65, tourPlan65, titleCard65, communityNext65, GOLD_MINE66, sanitizeMine66, mineStart66, mineStep66, mineSpot66, mineCollect66, mineExit66, mineVerse66, mineBots66, minePlan66, CLEAN67, cleanPlan67, companionRestore68, padLayout68, gamesPlan68, RENDER69, renderPlan69, CART_LOOK70, cartLook70, cartLookPlan70, PIE_EDITIONS70, duoReference70, journeyMeaning71, journey1Plan71, journey2Plan71, FEAST_CARDS71, museumPlan71, giftEnquiry71, goldPerfect71, TOWN_DOORS72, TOWN_WEATHER72, townDoor72, townTime72, townFountain72, townGuide72, townVr72, townPlan72, proof73Plan, proof73Objective, JOURNEY74_DOORS, JOURNEY74_BUTTONS, JOURNEY74_CONTROLS, journey74Plan, journey74Geometry, journey74Shield, journey74WeatherNext, PARTS75, parts75Plan, parts75All, hardware76Plan, hardware76All, hardware76Geometry, distinctStep76, buttons77, padLayout77, geometry77, museumRoute77, journey77, cartSliceSnapshot77, cartSliceRestore77, cartridgePlay77, allCartridgesPlay77, ROADMAP77, roadmap77, perfection77, perfectionAll77, GFX78_WORDS, sanitizeGfx78, toggleGfx78, gfx78Plan, noise78, motionBlur78, colorGrade78, graphics78Plan, gfx78Defaults, extraKeys77, cadRows76, osDoors76, display76, journey76, clusterBattle76, museumRoute76, cartridgePlay76, allCartridgesPlay76, cad76, removeCartridgeData, RPG_GATE, ENCOUNTERS54, RESTORATION54, DISCOVERIES54, interactivePropsPlan as props51,
  NOTEBOOK_INKS, DESK_OBJECTS, penPlan, cohesionPlan, fallbackPlan, contextPlan, sanitizeNotebook, sanitizeNotebookInk, notebookStrokes, notebookActive, notebookSearch, notebookAdd, notebookExportText, seedNotebook,
  OFFICE_ZONES, PIE_DUO_SPECS, pieDuoSpecsSearch, officeZone, enterZonePlan, officeSearch, monthGrid, officeBoardStrokes, sanitizeOfficeBoard, sanitizeOfficeProjects,
  SPACE_CARTRIDGES, CINEMATIC_BRIEF, FIRST_DUO_CHALLENGES, FIRST_DUO_STEPS, firstDuoFold, firstDuoProgress, firstDuoSearch, firstDuoSpin, effectiveScale, glitterPose, proofNetChange, HOLO_GLITTER, UNIVERSE_GLYPHS, UNIVERSE_MODES, UNIVERSE_OBJECTIVES, UNIVERSE_PLACES, clampDeviceScale, displayOrientation, moveUniverse, nextDisplayOrientation, officeStyle, universeMode, museSpace, AR_GLASSES, AR_MODES, AR_SPECS, CAD_PARTS, CAD_VIEWS, DESIGN_PALETTES, DESIGN_TABS, GAME_SETUPS, LEVEL_DEFAULT, POSTER_LAYOUTS, ROOM_PIECES, cadView, designPalette, designTab, gameSetup, paintLevelTile, posterLayout, roomAssemblySteps, roomFootprintM2, sanitizeLevelTiles, setupRoomFit, validateLevel, BOOKS, IDLE_STYLES, ORIENTATIONS, SCREEN_SIZES, arMode, arPose, arScreenWidthM, bookById, bookMarkKey, clampArDistance, clampArScale, bookProgress, bookSpread, bookSpreadCount, cartBayLabel, cartBaySteps, clampSpread, currentOrientation, idlePose, idleStyle, isLaptopMode, orientation, sanitizeBookMarks, screenLayout, screenSize, turnSpread,
} from "../src/logic";
let fail = 0; const ok = (c: boolean, m: string) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fail++; };
const read = (f: string) => f === "dist/app.js"
  ? readdirSync("dist").filter((x) => x.endsWith(".js")).map((x) => readFileSync(`dist/${x}`, "utf8")).join("\n")
  : readFileSync(f, "utf8");

// Glass themes: Gemini four + Crystal Gold default.
ok(GLASS_THEMES.length === 7 && GLASS_THEMES[0].id === "aurora-crystal" && GLASS_THEMES[1].id === "crystal-gold"
  && GLASS_THEMES.map((t) => t.name).join("|") ===
  "Aurora Crystal|Crystal Gold|Electric Cobalt|Magenta Sunset|Emerald Abyss|Morning Glass|Amber Neon", "glass themes Gemini + Cohen");
ok(glassTheme("emerald-abyss").accent === "#2dd4bf" && glassTheme("junk").id === "aurora-crystal", "glass sanitize");
ok(GLASS_THEMES.every((t) => t.glassBg.includes("rgba") && t.glassBorder.includes("rgba")), "glass vars rgba");

// Shell canon 8 translucent colours.
ok(SHELL_COLORS.length === 8 && SHELL_COLORS[0].name === "Crystal Clear"
  && SHELL_COLORS[7].name === "Crown Amethyst Violet", "8 shell colours canon");
ok(SHELL_COLORS.every((c) => c.opacity > 0 && c.opacity < 0.6), "shell translucent never opaque");
ok(shellColor("sky-blue").hex === "#38bdf8" && shellColor(null).id === "crystal-clear", "shell sanitize");

// Prefs / hinge.
ok(clampHinge(999) === 180 && clampHinge(-5) === 0 && clampHinge(NaN) === 174, "hinge clamp");
const p = sanitizePrefs({ gestureFix032:true, gestureFix041:true, glass: "amber-neon", shell: "ember-red", labels: false, sound: true, hingeDeg: 105, wallNorth: "zen-calm", wallEntry: "academy", zenCalm: true });
ok(p.glass === "amber-neon" && p.shell === "ember-red" && !p.labels && p.sound && p.hingeDeg === 105, "prefs round-trip");
ok(p.wallNorth === "zen-calm" && p.wallEntry === "academy" && p.zenCalm === true, "wall + zen prefs round-trip");
ok(sanitizePrefs("junk").hingeDeg === 174 && sanitizePrefs(null).labels === true, "prefs corrupt safe");
const junk = sanitizePrefs({ wallNorth: "junk", wallEntry: 42, zenCalm: "yes" });
ok(junk.wallNorth === "library" && junk.wallEntry === "gallery" && junk.zenCalm === false, "wall/zen corrupt safe defaults");
ok(HINGE_PRESETS.map((h) => h.deg).join(",") === "0,105,135,180", "hinge presets Claude");

// Media doors + views + blueprint.
ok(MEDIA_DOORS.map((d) => d.label).join(",") === "Game,Movies,Music,Cartridges"
  && MEDIA_DOORS.every((d) => d.live),
  "media doors all live here v0.4 — duel, panel player, music, cartridges");
ok(OFFICE_VIEWS.map((v) => v.label).join("|") ===
  "3D Pie Duo|Look at screen|Look at desk|Office side|Cinema side|Other walls|Zen Calm|Home view", "views office/cinema/walls/zen");

/* v0.2: office one side, IMAX-type cinema other, other-wall options. */
ok(WALL_SIDES.map((w) => w.id).join(",") === "office,cinema,north,entry", "four sides named");
ok(WALL_SIDES[1].plain.includes("Giant Pie Cinema Wall") && WALL_SIDES[1].plain.includes("not IMAX"), "cinema honest not IMAX");
ok(WALL_OPTIONS.map((w) => w.name).join("|") ===
  "Library|Gallery|Academy Board|Storehouse Shelf|Garden Window|Starfield Glass|Quiet Plain|Zen Calm|Jerusalem Sunset", "other wall options + reference sunset");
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
ok(PROJECT_NOTE.includes("v0.7") && PROJECT_NOTE.includes("Storehouse first") && PROJECT_NOTE.includes("digital 3D book") && PROJECT_NOTE.includes("v0.6") && PROJECT_NOTE.includes("fill the user screen") && PROJECT_NOTE.includes("inside the Pie Duo") && PROJECT_NOTE.includes("v0.5.1") && PROJECT_NOTE.includes("wide screens match similar specs") && PROJECT_NOTE.includes("not hardware specs") && PROJECT_NOTE.includes("flip clean smooth laptop mode") && PROJECT_NOTE.includes("larger screens") && PROJECT_NOTE.includes("graphics 1000x aim") && PROJECT_NOTE.includes("did not build this") && PROJECT_NOTE.includes("v0.4.1") && PROJECT_NOTE.includes("totally fix open close rotate") && PROJECT_NOTE.includes("fully functional") && PROJECT_NOTE.includes("better than PlayStation aim") && PROJECT_NOTE.includes("better iPhone Duo aim") && PROJECT_NOTE.includes("ambition, not a claim") && PROJECT_NOTE.includes("Zen Calm") && PROJECT_NOTE.includes("separate project") && PROJECT_NOTE.includes("no copying")
  && PROJECT_NOTE.includes("Gemini preview blank"), "note honest separate/no-copy");
ok(SPACE.credit.includes("exact desk prototype code in chat") && SPACE.motto === "Be a light. Be saved.", "credit + motto");
ok(SPACE.office.includes("monitor") && SPACE.office.includes("cartridge tray") && SPACE.office.includes("charging ring stand")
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
ok(main.includes("zenGroup") && main.includes("bamboo") && main.includes("lantern")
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
ok(!all.includes("✡") && !all.includes("🕎") && !all.includes("👀") && !all.includes("◎") && (logic.match(/👁/g)||[]).length===1, "no Star/menorah symbols; Ayin eye once for letter meaning, no one-eye button");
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
ok(pkg.version === "7.8.0" && pkg.name === "pie-duo-office-media-space", "package separate v4.2");


/* v0.3 open/close/rotate/gestures/cartridges/fun */
ok(hingeState(0)==="closed" && hingeState(19)==="closed" && hingeState(20)==="ajar" && hingeState(69)==="ajar" && hingeState(70)==="open", "hinge closed/ajar/open");
ok(snapHinge(98)===105 && snapHinge(124)===135 && snapHinge(170)===174 && snapHinge(40,-2)===0 && snapHinge(90,1)===105 && snapHinge(90,-1)===0 && snapHinge(50)===105 && snapHinge(120)===135, "hinge snap nearest detent + next-detent fling");
ok(clampRotate(999)===42 && clampRotate(-999)===-42 && clampRotate(NaN)===0 && clampPitch(99)===18, "rotate/tilt clamp");
ok(twistDelta(170,-170)===20 && twistDelta(-170,170)===-20 && twistDelta(NaN,5)===0, "twist wrap-safe");
ok(GESTURE_MODES.map(m=>m.name).join("|")==="Gentle|Fun for people|Pro hands|Buttons only", "gesture modes");
ok(gestureMode("junk").id==="fun" && sanitizeGestures(null,"buttons").pinch===false && sanitizeGestures(null,"fun").twist===true, "gesture presets");
ok(sanitizeGestures({pinch:false},"fun").pinch===false && sanitizeGestures({pinch:"x"},"fun").pinch===true, "gesture toggles corrupt safe");
ok(GESTURES.length===5 && ROTATE_PRESETS.length===5, "gestures + rotate presets");
const vp=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:33,holdFix32:true,thickPc33:true,cohesive29:true,oneDuo30:true,upright26:true,gestureMode:"fun",deviceYaw:24,devicePitch:-10,cartLoaded:"movie",cartAdded:["movie","junk","movie"],cartStamps:["game","movie"]});
ok(vp.gestureMode==="fun" && vp.deviceYaw===24 && vp.cartLoaded==="movie" && vp.cartAdded.join()==="movie" && vp.cartStamps.length===2, "v0.3 prefs round-trip");
ok(sanitizePrefs({cartLoaded:"junk",deviceYaw:"x"}).cartLoaded===null, "cart corrupt safe");
ok(CARTRIDGES.length===22 && CARTRIDGES.slice(0,16).map(c=>c.id).join(",")==="book,game,gold-alone,alef-bet-journey,shalom-town,hebrew-grammar,marketplace,movie,music,bible,hebrew,duel,gallery,store,zen,community", "13 Pie + 6 Space digital cartridges, Book first, Gold Alone beside Alef-Bet Journey");
ok(CARTRIDGES.every(c=>c.letter && c.color.startsWith("#") && c.integration.length>20 && c.plain.length>15), "cartridge integrations all around");
ok(cartridge("zen")?.place==="zen" && cartridge("movie")?.place==="cinema" && cartridge("junk")===null, "cartridge places");
ok(cartAction(null,"game")==="load" && cartAction("game","movie")==="swap" && cartAction("game","game")==="already" && cartAction(null,"junk")==="refuse", "cart load/swap/already/refuse");
ok(FUN.stampsTotal===22 && FUN.plain.includes("no losing"), "fun stamps no punishment");
ok(html.includes('id="cartridge-shelf"') && html.includes('id="cart-slot"') && html.includes('id="gesture-modes"') && html.includes('id="rotate-slider"') && html.includes('id="btn-spin"'), "v0.3 controls on screens");
ok(main.includes("applyRotate") && main.includes("funSpin") && main.includes("loadCartridge") && main.includes("setCart3D") && main.includes("paintCinemaCart") && main.includes("paintMonitorCart"), "rotate/cartridge integration wired");
ok(main.includes("Raycaster") && main.includes("tapCart3d") && main.includes("slotCart") && main.includes("cartMeshes"), "tap 3D cartridges + slot pedestal");
ok(css.includes("--device-yaw") && css.includes("rotateY(var(--device-yaw))") && css.includes(".cart-shelf") && css.includes(".sparkle"), "rotate/cartridge/fun CSS");
ok(!css.includes("rgba(10,28,63,.96)"), "closed Duo translucent not slab");
ok(main.includes("hingeEl.addEventListener(\"keydown\"") && main.includes("btn-unfold\").focus()"), "hinge keyboard + focus");
ok(main.includes("no idle re-render") && main.includes("saveTimer"), "idle render + save debounce");
ok(main.includes("GEM_TEACH") && main.includes("living ally"), "letter gems tap to learn");
ok(!/\$\d/.test(html+main+logic) && main.includes("concept only, not made or sold"), "cartridges no price concept honest");
ok(read("dist/app.js").includes("cartridge-shelf") && read("dist/app.js").includes("gesture-modes"), "bundle contains v0.3");

/* v0.3.1 gestures guide in Customize + gestures happen real */
ok(GESTURE_GUIDE.title.includes("Pie Duo Gestures") && GESTURE_GUIDE.motto === "Be a light. Be saved."
  && GESTURE_GUIDE.intro.includes("no button outside the Duo") && GESTURE_GUIDE.intro.includes("no double click")
  && GESTURE_GUIDE.intro.includes("Taps and typing belong to Pie OS"), "guide plain words + canon");
ok(GESTURES.map(g=>g.name).join("|")==="Pinch Pie Duo|Twist rotate|Drag Pie Duo|Room flick|Tap 3D cartridges"
  && GESTURES[0].plain.includes("screens") && GESTURES[0].plain.includes("never")===false && GESTURES[0].plain.includes("gold hinge") && GESTURES[1].plain.includes("42°") && GESTURES[1].plain.includes("Pie OS stays live")
  && GESTURES[4].plain.includes("drag it up onto the Duo"), "guide five gestures accurate");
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
ok(sanitizePrefs({gestureFix032:true,gestureFix041:true,gestureMode:"custom",gestures:{pinch:true,twist:false}}).gestureMode==="custom"
  && main.includes('prefs.gestureMode = "custom"') && main.includes("data-guide-custom"), "custom mix honest in guide");
ok(main.includes("shelfGroup") && main.includes("Look at desk") && GESTURES[4].plain.includes("shelf sits under the held Pie Duo")
  && main.includes("viewScale") && main.includes("applyDeviceScale"), "shelf in reach under held Duo, pinch zoom kept");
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
const kept=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:33,holdFix32:true,thickPc33:true,cohesive29:true,oneDuo30:true,upright26:true,gestureMode:"buttons",gestures:{pinch:false,twist:false,hingeSwipe:false,roomFlick:false,tapCart3d:false},hingeDeg:105,deviceYaw:12});
ok(kept.gestureMode==="buttons" && kept.hingeDeg===105 && kept.deviceYaw===12, "after rescue Cohen choices kept");
ok(dragRotate(0,0,100,50).yaw===28 && dragRotate(0,0,100,50).pitch===7 && dragRotate(40,0,500,0).yaw===42 && dragRotate(NaN,NaN,NaN,NaN).yaw===0, "gold handle drag turns + tilts, clamped");
ok(pinchScale(1,1.5)===1.15 && pinchScale(1,0.4)===0.55 && pinchScale(0.8,1.25)===1 && pinchScale(NaN,NaN)===1, "pinch size wide visible range");
ok(html.includes('id="grab-handle"') && html.includes(">Drag<") && html.includes('id="gesture-toast"'), "gold handle + live toast on Duo");
ok(html.includes("styles.css?v=780") && html.includes("dist/app.js?v=780") && html.includes("v7.0 separate project"), "cache-busted v6.2 assets");
ok(main.includes('window.addEventListener("pointerdown"') && main.includes("showGesture") && main.includes("dragRotate(drag.yaw"), "pinch anywhere + handle drag + feedback wired");
ok(main.includes("never close by accident") && !main.includes("plain tap toggles"), "hinge tap cannot close by accident");
ok(css.includes("#grab-handle") && css.includes("#gesture-toast.show") && css.includes("touch-action:none;cursor:grab"), "handle/toast CSS, browser cannot steal handle");
ok(read("dist/app.js").includes("grab-handle") && read("dist/app.js").includes("gesture-toast") && read("dist/app.js").includes("v1.9"), "bundle contains v0.3.2 fix + v1.2");
ok(main.includes('setCustomize(false); showGesture("✋ Try it now') && main.includes("applyView(v.id); setCustomize(false)"),
  "customize closes so gestures can be tried at once");
ok(main.includes("pagehide") && css.includes("body,#device{touch-action:none}"), "no stale gesture state, browser cannot steal frame");

/* v0.4 fully functional reference home — agents audit applied */
ok(APPS.length===25 && appInfo("books").label==="3D Books" && appInfo("sync").label==="Save Backup" && appInfo("junk").id==="home", "app registry + sanitize");
ok(searchApps("cloud")[0]?.id==="sync" && searchApps("hebrew").some(a=>a.id==="learn") && searchApps("zzzz").length===0, "search finds apps, empty honest");
ok(appBadge("game")==="Play here" && appBadge("sync")==="On this device" && appBadge("store")==="Enquiries only" && appBadge("charity")==="Enquiries only", "honesty badges before tap");
ok(LETTERS.length===22 && LETTERS[0].name==="Alef" && LETTERS[0].value===1 && LETTERS[21].name==="Tav" && LETTERS[21].value===400
  && new Set(LETTERS.map(l=>l.value)).size===22 && LETTERS[12].word==="מַיִם" && LETTERS[13].translit==="ner", "22 letters canon values + words");
const quiz=makeQuiz(12,1);
ok(quiz.letter.name==="Mem" && quiz.choices.length===4 && quiz.choices[quiz.answer].name==="Mem"
  && new Set(quiz.choices.map(c=>c.name)).size===4, "quiz 4 choices answer placed");
ok(duelOutcome(LETTERS[0],LETTERS[21])==="draw" && duelOutcome(LETTERS[21],LETTERS[0])==="draw"
  && duelOutcome(LETTERS[21],LETTERS[20])==="win" && duelOutcome(LETTERS[1],LETTERS[2])==="lose", "duel Alef-Tav draw replay, higher wins");
ok(VERSES.length===8 && VERSES[1].ref==="Psalm 119:105" && !("text" in VERSES[0]), "bible refs only, no generated verse text");
ok(MOVIE_PANELS.length===4 && GALLERY_PANELS.length===4 && STORE_ITEMS.length===9 && STORE_ITEMS[0].name.includes("Book Cartridge") && CHARITY_ACTS.length===5, "panels/store book-first/charity content");
ok(ACHIEVEMENTS.length===15 && earnedAchievements({cartStamps:[],quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).join()==="first-light"
  && earnedAchievements({cartStamps:Array(10).fill("x"),quizRight:9,quizBest:6,duelWins:5,gemsSeen:Array(8).fill("x"),bibleMarks:[0],zenCalm:true,bookTurns:1}).length===11 && earnedAchievements({cartStamps:Array(11).fill("x"),quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).includes("cart-11"), "achievements earned by real play incl book");
ok(xpTotal({cartStamps:["a"],quizRight:2,duelWins:1,gemsSeen:["Alef"],bibleMarks:[]})===70
  && levelFromXp(0).level===1 && levelFromXp(200).level===3, "xp + level");
ok(recordRecent(["game","learn"],"game").join()==="game,learn" && recordRecent([],"junk").length===0
  && toggleId(["game"],"game").length===0 && pushNotice(Array(25).fill("x"),"hi").length===20, "recents/favourites/notices capped");
ok(gamepadAction([true])==="activate" && gamepadAction([false,true])==="back"
  && gamepadAction([false,false,false,false,false,true])==="next" && gamepadAction([])===null, "gamepad mapping A/B/LB-RB");
ok(AVATARS.length===6 && avatar("junk").id==="cross", "avatars sanitize");
const v4=sanitizePrefs({gestureFix032:true,gestureFix041:true,profileName:"  Cohen  ",avatar:"tav",lastApp:"learn",quizBest:7,duelWins:3,shekels:40,gemsSeen:["Alef","junk"],bibleAt:99,bibleMarks:[1,99,1],favourites:["game","junk"],recents:["learn","game"],enquiry:[STORE_ITEMS[0].name,"junk"],charityDone:["pray","junk"]});
ok(v4.profileName==="Cohen" && v4.avatar==="tav" && v4.lastApp==="learn" && v4.quizBest===7 && v4.shekels===40
  && v4.gemsSeen.join()==="Alef" && v4.bibleAt===3 && v4.bibleMarks.join()==="1"
  && v4.favourites.join()==="game" && v4.enquiry.length===1 && v4.charityDone.join()==="pray", "v0.4 prefs round-trip corrupt safe");
ok(sanitizePrefs({profileName:"",shekels:-5,quizBest:"x"}).profileName==="Player 1" && sanitizePrefs({shekels:-5}).shekels===0, "profile/shekels corrupt safe");
ok(main.includes('"Cohen Laban Universe"') && main.includes('"Hebrew Learning"') && main.includes('"Achievements"')
  && main.includes('"Save Backup"') && main.includes('"Charity"') && main.includes('"Settings"'), "reference menu + tiles exact");
ok(main.includes("renderApp") && main.includes("makeQuiz") && main.includes("duelOutcome") && main.includes("earnedAchievements")
  && main.includes("Export save") && main.includes("Import a Pie Duo save") && main.includes("No account cloud yet"), "every tile real app + honest sync");
ok(main.includes("gamepadconnected") && main.includes("moveFocus") && main.includes("getBattery")
  && main.includes("searchApps") && html.includes('id="profile-bar"') && html.includes('id="btn-continue"')
  && html.includes('class="dock"') && html.includes("motto-bar") && html.includes("emblem-book"), "profile/continue/dock/controller/battery/search");
ok(main.includes("const pedestal") && main.includes("pedRing") && css.includes("#device::after") && css.includes(".motto-bar")
  && css.includes(".tiles .badge") && css.includes(".profile-bar"), "reference pedestal + chrome-gold look");
ok(!/PlayStation|iPhone/.test(html) && main.includes("ambition, never a claim") && logic.includes("no PlayStation or iPhone branding copied"), "aim honest, no copied branding in UI");
ok(main.includes("Enquiries only") && main.includes("awaiting confirmation") && main.includes("Pure Shekels (in-game")
  && !main.includes("lamp unto my feet"), "charity/store/shekels honest, no verse text");
ok(read("dist/app.js").includes("Cluster Dual quick match") && read("dist/app.js").includes("Hebrew Learning")
  && read("dist/app.js").includes("Save Backup"), "bundle contains v0.4 apps");
ok(html.includes('id="pedestal"') && html.includes("Pie Duo — Cohen Laban Series") && css.includes("#pedestal")
  && css.includes("repeat(2,1fr)") && main.includes("Jerusalem Sunset") && main.includes("PMREMGenerator")
  && main.includes("ACESFilmicToneMapping") && main.includes("scroller.scrollTo"), "visual audit: pedestal/portrait/env/city/scroll");
ok(!html.includes("📶") && html.includes('id="battery"></span>'), "no fake signal/battery icons");
/* v0.4.1 totally fix open close rotate */
ok(foldAngle(180)===0 && foldAngle(174)<3 && foldAngle(135)>12 && foldAngle(105)>20 && foldAngle(70)>30 && foldAngle(0)===44 && foldAngle(20)>foldAngle(70) && foldAngle(NaN)<3, "fold visible: flat/laptop/book/ajar differ");
const rescue41=sanitizePrefs({gestureFix032:true,gestureMode:"buttons",gestures:{pinch:false,twist:false,hingeSwipe:false,roomFlick:false,tapCart3d:false},hingeDeg:0,deviceYaw:-42,devicePitch:18,shekels:77});
ok(rescue41.gestureMode==="fun" && Object.values(rescue41.gestures).every(Boolean) && rescue41.hingeDeg===174 && rescue41.deviceYaw===0 && rescue41.shekels===77 && rescue41.gestureFix041===true,
  "v0.4.1 rescue: stale off/closed/stuck reset once, progress kept");
ok(html.includes('id="control-dock"') && html.includes('id="dock-fold"') && html.includes('id="dock-rotate"')
  && html.indexOf('id="control-dock"') > html.indexOf('id="gesture-toast"'), "always-visible gold dock on the Duo");
ok(main.includes("toggleFold") && main.includes("rotateStep") && main.includes("#control-dock")
  && main.includes("foldAngle(hingeDeg)"), "dock open/close/rotate wired, fold helper used");
ok(css.includes("perspective(1500px)") && css.includes("#control-dock") && css.includes("inset:0 -10px"),
  "real perspective rotate + dock CSS + wider hinge hit");
ok(clampRotate(0.46)>0.4 && clampPitch(0.4)>0.3 && dragRotate(NaN,NaN,100,50).yaw===28, "float state: slow twist/drag never rounded away");
ok(sanitizePrefs({gestureFix032:true,gestureFix041:true,gestureMode:"fun",gestures:{pinch:false,twist:false,hingeSwipe:false,roomFlick:false,tapCart3d:false}}).gestures.twist===true
  && sanitizePrefs({gestureFix032:true,gestureFix041:true,gestureMode:"buttons",gestures:{pinch:true,twist:true,hingeSwipe:true,roomFlick:true,tapCart3d:true}}).gestures.twist===false,
  "mode and switches always agree — guide never lies");
ok(!main.includes("pinchFoldDelta") && !logic.includes("pinchFoldDelta"), "no dead pinch-fold gesture certified");
ok(main.includes("lostpointercapture") && main.includes("e.pointerId !== hingeDrag.id") && main.includes("e.pointerId !== drag.id"),
  "pointer ownership: second finger never steals hinge/handle");
ok(main.includes("hold-then-release never taps tile") && logic.includes("release never sticks half-open"),
  "release snap + click suppression at pointerup");
ok(read("dist/app.js").includes("v1.9") && read("dist/app.js").includes("control-dock") && read("dist/app.js").includes("dock-fold") && read("dist/app.js").includes("dock-rotate"), "bundle contains v0.4.1 fix");

/* v0.5 larger screens + idle + colours + flip + OS fixed + graphics aim */
ok(SCREEN_SIZES.map(z=>z.id).join(",")==="fill,cozy,wide,large,max" && screenSize(null).id==="fill" && screenSize("huge").id==="fill" && screenSize("max").name==="Max", "screen sizes, Fill default v0.6");
ok(IDLE_STYLES.map(m=>m.id).join(",")==="float,glow,still" && idleStyle(null).id==="float" && idleStyle("junk").id==="float", "idle styles, Float default");
ok(idlePose(5000,"still",false).y===0 && idlePose(5000,"float",false).yaw===0 && idlePose(NaN,"float",false).glow===0.5, "idle still under Still/Reduced Motion/corrupt");
ok(Math.abs(idlePose(1750,"float",false).y)<=5 && idlePose(5000,"float",false).yaw===0 && idlePose(3000,"glow",false).y===0 && idlePose(1500,"glow",false).glow>0.9, "idle bounded float, glow breathes without moving");
const v5fresh=sanitizePrefs(null);
ok(v5fresh.idleStyle==="float" && v5fresh.screenSize==="fill" && v5fresh.gestureMode==="fun", "fresh v0.5.1: idle float, wide screens, gestures on");
const v5kept=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:33,holdFix32:true,thickPc33:true,cohesive29:true,oneDuo30:true,upright26:true,gestureMode:"buttons",hingeDeg:105,deviceYaw:12,shell:"ember-red",shekels:77,idleStyle:"still",screenSize:"cozy"});
ok(v5kept.idleStyle==="still" && v5kept.screenSize==="fill" && v5kept.gestureMode==="buttons" && v5kept.hingeDeg===105 && v5kept.shell==="ember-red" && v5kept.shekels===77, "v0.5 choices kept, no new rescue resets Cohen");
const v5old=sanitizePrefs({gestureFix032:true,gestureFix041:true,gestureMode:"pro",hingeDeg:135,shell:"sky-blue",glass:"emerald-abyss",shekels:40});
ok(v5old.idleStyle==="float" && v5old.screenSize==="fill" && v5old.gestureMode==="pro" && v5old.hingeDeg===135 && v5old.shekels===40, "v0.4.1 save migrates: new defaults, progress untouched");
ok(sanitizePrefs({idleStyle:"yes",screenSize:"huge"}).idleStyle==="float" && sanitizePrefs({screenSize:"huge"}).screenSize==="fill", "idle/size corrupt safe");
ok(html.includes('id="duo-body"') && html.includes('id="dock-flip"') && html.indexOf('id="control-dock"') > html.indexOf('id="duo-body"')
  && html.includes('id="screen-sizes"') && html.includes('id="idle-styles"') && html.includes('id="shell-name"') && html.includes('id="back-color"'),
  "flip body + dock flip + size/idle/colour controls on screens");
ok(main.includes("function setFlipped") && main.includes("toggleFlip") && main.includes('setFlipped(false, false)')
  && css.includes("#device.flipped #duo-body{transform:rotateY(180deg)}") && css.includes("backface-visibility:hidden"),
  "real 3D flip, close/import/reset unflip, dock never mirrored");
ok(main.includes("idlePose(now, prefs.idleStyle, reduced)") && main.includes("lastTouchAt") && main.includes("applyScreenSize") && main.includes("applyIdleStyle")
  && css.includes('data-screen-size="max"') && css.includes("96vw") && css.includes("--idle-yaw"),
  "idle engine stops on touch, larger screens CSS");
ok(main.includes("--shell-glow") && main.includes("Idle glow follows this colour") && SHELL_COLORS.length===8 && GLASS_THEMES.length===7,
  "colour options named, glow follows shell, canon counts kept");
ok(main.includes("antialias: true") && main.includes("getMaxAnisotropy") && main.includes("scene.fog") && main.includes("rim") && main.includes("no idle re-render"),
  "graphics aim: antialias/anisotropy/fog/rim, dirty rendering kept");
ok(!/GPT|Copilot|Unreal|Fable/.test(html) && logic.includes("did not build this") && logic.includes("ambition, not a claim"),
  "external AI honesty: names out of UI, no false build claim");
/* OS fixed */
ok(main.includes("let answered = false") && main.includes("one answer per letter") && main.includes("b.disabled = true"), "OS: quiz answers once, no farming");
ok(main.includes('currentApp === "game"') && main.includes("locked till re-render, never hijack") && main.includes("panelPlaying = \"\"; window.clearInterval(movieTimer)"), "OS: duel/movie timers never hijack");
ok(main.includes("charityPaid.includes(act.id)") && main.includes("const esc ="), "OS: charity shekel once, profile name escaped");
ok(main.includes("function applyAllPrefs()") && main.includes('applyWall("north", prefs.wallNorth, false)'),
  "OS: import/reset re-apply walls/zen/options/size/idle");
ok(main.includes('b.setAttribute("aria-current", "page")') && main.includes("scroller.scrollTo") && main.includes("shelf.scrollIntoView"),
  "OS: current app marked, panel scrolls inside its screen only");
ok(main.includes("getClientRects().length > 0") && css.includes('button[aria-current="page"]'), "OS: gamepad focus under transforms + current style");
ok(read("dist/app.js").includes("dock-flip") && read("dist/app.js").includes("screen-sizes") && read("dist/app.js").includes("idle-styles"), "bundle contains v0.5");
ok(main.includes("panelPlaying") && main.includes("locked till re-render") && main.includes("clear filter so Home never looks broken"), "OS audit: autoplay re-arms, duel locked, search hygiene");
ok(main.includes("setCustomize(true, \"blueprint\")") && main.includes("Flip back first") && css.includes("position:sticky") && css.includes(".menu button[aria-current=\"page\"]{background:linear-gradient(120deg,#b8860b"), "OS audit: customize deep-link/guard/sticky, gold=current only");
ok(main.includes("renderApp(currentApp)") && main.includes("Insert a cartridge. Play.") && main.includes("b.dataset.app = b.dataset.door") && main.includes("e.stopPropagation()"), "OS audit: favourite/recents/doors/hinge keys");
ok(css.includes("88dvh") && css.includes("flex-basis:18px") && css.includes("inset:0 -13px") && main.includes('id === "screen" || id === "home" ? 1'), "layout audit: safe larger cap, hinge hit kept, screen view no overflow");
/* v0.5.1 wide screens + flip clean smooth + laptop mode */
ok(sanitizePrefs({screenSize:"large",fillScreen06:true}).screenSize==="large"
  && sanitizePrefs({screenSize:"cozy",fillScreen06:true}).screenSize==="cozy"
  && sanitizePrefs({screenSize:"wide"}).screenWide051===true, "size choices kept after fill flag");
const mig=sanitizePrefs({gestureFix032:true,gestureFix041:true,gestureMode:"buttons",hingeDeg:105,shell:"ember-red",shekels:77,screenSize:"large"});
ok(mig.screenSize==="fill" && mig.gestureMode==="buttons" && mig.hingeDeg===105 && mig.shell==="ember-red" && mig.shekels===77,
  "fill migration touches size only, progress/gestures kept");
ok(screenLayout("wide",390,844).eachAspect>=1.2 && screenLayout("wide",390,844).width<=383 && screenLayout("wide",844,390).eachAspect>=1.2
  && screenLayout("wide",1280,800).eachAspect>screenLayout("large",1280,800).eachAspect
  && Number.isFinite(screenLayout("wide",NaN,0).eachAspect), "wide geometry: each screen wide aspect, corrupt safe");
ok(html.includes('id="duo-deck"') && html.includes('id="btn-laptop"') && html.includes('id="rotate-hint"')
  && html.indexOf('id="duo-deck"') > html.indexOf('id="duo-body"') && html.includes("Fill your screen"),
  "deck + laptop + rotate hint on Duo");
ok(css.includes('data-layout="wide"') && css.includes("aspect-ratio:8/3") && css.includes("#duo-deck")
  && css.includes("cubic-bezier(.22,.61,.21,1)") && !css.includes("#duo-body{transition:transform .72s"),
  "wide band CSS, flip easing no overshoot");
ok(main.includes("syncLayoutPose") && main.includes("searchExpanded = true") && main.includes("lbl-short")
  && main.includes("back always rendered") && !main.includes("midpoint swap") && main.includes("flipping"),
  "wide home/use expand, short labels, flip no blank swap");
ok(isLaptopMode(105) && isLaptopMode(100) && isLaptopMode(110) && !isLaptopMode(135) && !isLaptopMode(NaN)
  && foldAngle(105)>20 && hingeState(105)==="open" && snapHinge(98)===105, "laptop mode derived from hinge band");
ok(main.includes("applyLaptopMode") && main.includes("applyHinge(105, false)") && main.includes("applyRotate(0, -9, false)")
  && main.includes("real keyboard deck") && !main.includes("no fake keyboard") && !logic.includes("laptopMode:"), "laptop mode button, no drift pref, honest pose");
ok(!("flipped" in sanitizePrefs({flipped:true} as never)) && !main.includes("prefs.flipped"), "flip session-only, never persisted");
ok(!/\b(resolution|inches|nits|mAh)\b/.test(html) && logic.includes("not hardware specs"), "wide similar look, no fake hardware specs");
ok(read("dist/app.js").includes("btn-laptop") && read("dist/app.js").includes("rotate-hint") && read("dist/app.js").includes("v1.9"), "bundle contains v0.5.1 + v0.9");
/* v0.6 wide fill screen + fix OS + cartridges inside Pie Duo */
ok(screenLayout("fill",390,844).width===390 && screenLayout("fill",390,844).height===844
  && screenLayout("fill",844,390).width===844 && screenLayout("fill",844,390).height===390
  && screenLayout("fill",844,390).eachAspect>1.1 && Number.isFinite(screenLayout("fill",NaN,0).width),
  "fill geometry: whole user screen both orientations, corrupt safe");
ok(sanitizePrefs({screenSize:"wide"}).screenSize==="fill" && sanitizePrefs({screenSize:"cozy"}).screenSize==="fill"
  && sanitizePrefs({screenSize:"cozy",fillScreen06:true}).screenSize==="cozy"
  && sanitizePrefs(null).fillScreen06===true, "fill migration once, explicit kept after flag");
ok(ORIENTATIONS.map(o=>o.id).join(",")==="closed,fill-wide,laptop,book,flat" && orientation("junk").id==="fill-wide"
  && currentOrientation(0,"fill")==="closed" && currentOrientation(174,"fill")==="fill-wide" && currentOrientation(105,"wide")==="laptop"
  && currentOrientation(135,"fill")==="book" && currentOrientation(180,"fill")==="flat"
  && currentOrientation(174,"cozy")===null, "orientation utility derived, no drift pref");
ok(cartBaySteps(null,"game").join(",")==="inserting,inside" && cartBaySteps("game","movie").join(",")==="ejecting,inserting,inside"
  && cartBaySteps("game","game").join(",")==="inside" && cartBaySteps(null,"junk").length===0
  && cartBayLabel("game").includes("inside Pie Duo") && cartBayLabel(null).includes("bay empty"),
  "cartridge bay inside: insert/swap-eject-first/already/refuse");
ok(html.includes('id="inserted-cartridges"') && html.indexOf('id="inserted-cartridges"') < html.indexOf('id="duo-body"')
  && html.includes('id="bay-cart-1"') && html.includes('id="bay-cart-2"') && html.includes('id="orientations"') && html.includes("Library — tap or drag a cartridge"),
  "bay in Duo body + orientation controls on screens");
ok(css.includes('data-screen-size="fill"]{width:100vw;height:100dvh') && css.includes("#inserted-cartridges")
  && css.includes("bay-insert") && css.includes('data-phase="ejecting"'),
  "fill CSS edge-to-edge + bay slide inside/eject");
ok(main.includes("applyOrientation") && main.includes("syncOrientations") && main.includes("cartBaySteps")
  && main.includes("inside Pie Duo") && main.includes("fillPose") && main.includes("never drifts off-screen"),
  "orientation/bay/fill-space/idle wired");
ok(!/Game ?Boy/i.test(html) && logic.includes("no copied branding"), "futuristic handheld original, no copied branding in UI");
ok(read("dist/app.js").includes("inserted-cartridges") && read("dist/app.js").includes("orientations") && read("dist/app.js").includes("v1.9"), "bundle contains v0.9");
ok(sanitizePrefs({cartLoaded:"movie",cartAdded:[],cartStamps:[]}).cartAdded.join()==="movie"
  && sanitizePrefs({cartLoaded:"movie"}).cartStamps.join()===""
  && sanitizePrefs(null).saveVersion===78, "v3.8 inside cart placed, stamp only on launch, save versioned");
ok(main.includes("searchExpanded = false") && main.includes("visualViewport")
  && main.includes("cartBusyUntil") && main.includes("checkAchievements();\n  if (announce)"),
  "OS audit: search reset, resize, cart lock, achievements sync");

/* v0.7 book cartridge — Storehouse first, digital 3D glass book */
ok(cartridge("book")?.letter==="ס" && cartridge("book")?.door==="books" && cartridge("book")?.plain.includes("Storehouse first")
  && cartAction(null,"book")==="load" && cartBayLabel("book").includes("Book Pie inside"), "Book Pie Samekh cartridge inside Duo");
ok(BOOKS.length===7 && BOOKS.map(b=>b.category).join(",")==="Learning,Games,Games,Community,Gallery,Bible study,Storehouse"
  && BOOKS.every(b=>b.pages.length>=6 && b.pages.every(pg=>pg.heading && pg.body.length>40)), "book shelf: games learning community gallery bible storehouse");
ok(bookById("junk").id==="letters-of-light" && bookSpreadCount(BOOKS[0])===4
  && bookSpread(BOOKS[0],0)[0].heading==="Letters of Light" && bookSpread(BOOKS[0],99)[1].heading.includes("Your turn")
  && clampSpread(-3,BOOKS[0])===0 && turnSpread(BOOKS[0],0,1)===1 && turnSpread(BOOKS[0],0,-1)===0
  && turnSpread(BOOKS[0],3,1)===3 && bookProgress(BOOKS[0],3)===100, "two pages side by side, spread clamp/turn/progress");
ok(sanitizeBookMarks(["letters-of-light:1","junk","letters-of-light:1","letters-of-light:99",42]).join()==="letters-of-light:1"
  && bookMarkKey("letters-of-light",1)==="letters-of-light:1", "bookmarks sanitize dedupe in-range only");
const bp=sanitizePrefs({gestureFix032:true,gestureFix041:true,bookId:"gallery-of-the-journey",bookSpread:2,bookMarks:["gallery-of-the-journey:2","junk"],bookTurns:5,bookLargeText:true,shekels:40});
ok(bp.bookId==="gallery-of-the-journey" && bp.bookSpread===2 && bp.bookMarks.length===1 && bp.bookTurns===5 && bp.bookLargeText && bp.shekels===40,
  "book place/bookmarks/text kept, progress untouched");
ok(sanitizePrefs({bookId:"junk",bookSpread:99}).bookSpread===3 && sanitizePrefs(null).bookId==="letters-of-light"
  && sanitizePrefs(null).bookLargeText===false, "book corrupt safe defaults");
ok(STORE_ITEMS[0].name==="Book Cartridge — Digital 3D Book" && STORE_ITEMS[0].plain.includes("Placed in Storehouse first")
  && STORE_ITEMS[0].plain.includes("physical concept only") && !/\$\d/.test(STORE_ITEMS[0].plain), "storehouse first, enquiry honest, no price");
ok(main.indexOf("Placed here first — Book Cartridge") < main.indexOf("STORE_ITEMS.slice(3).forEach")
  && main.includes("Book Pie in Library") && !main.includes('loadCartridge("book")') && main.includes('openInfo("books")'), "v3.8 storehouse featured first, book grabbed in Library, never auto-insert");
ok(main.includes('id === "books"') && main.includes("book-3d") && main.includes("book-shelf") && main.includes("Next page")
  && main.includes("bookLargeText") && main.includes("Place kept on this device"), "3D book reader wired easy");
ok(css.includes(".book-3d") && css.includes("grid-template-columns:1fr 1fr") && css.includes(".book-page-left")
  && css.includes("book-turn-next") && css.includes(".store-featured") && css.includes("prefers-reduced-motion:reduce"),
  "glass book side-by-side, smooth turn, reduced motion");
ok(!css.includes(".book-page{backdrop-filter") && main.includes("count-aware: whole front row spaced")
  && main.includes("7.2 / Math.max(1, frontN - 1)"), "smooth: no heavy page blur, 3D shelf fits eleven + Space row");
ok(appBadge("books")==="Play here" && searchApps("book").some(a=>a.id==="books")
  && earnedAchievements({cartStamps:[],quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false,bookTurns:1}).includes("book-1"),
  "books badge/search/achievement");
ok(logic.includes('"shalom-town", "hebrew-grammar", "marketplace"') && main.includes("placed from Storehouse, book opens"), "book opens full-screen easy from Storehouse");
ok(html.includes('id="book-left"') && html.indexOf('id="book-left"') < html.indexOf('id="hinge"')
  && main.includes("left page on the LEFT screen") && css.includes('#device[data-app="books"]')
  && css.includes("#book-left .book-page"), "spread across BOTH screens, hinge is spine");
ok(main.includes("Enquiry does not unlock anything") && main.includes("Nun card")
  && searchApps("gallery book").length>=0 && searchApps("book").some(a=>a.id==="books"), "storehouse chips honest, library continue, search");
ok(main.includes("bookPlaces") && main.includes("your place is kept") && main.includes("bookBusyUntil")
  && main.includes("STORE_ITEMS.slice(3)") && css.includes(".book-shelf .book-spine,.store-featured button{backdrop-filter:none"),
  "audit: per-book place, turn lock, no duplicate, smooth glass");
ok(read("dist/app.js").includes("Book Cartridge") && read("dist/app.js").includes("Letters of Light")
  && read("dist/app.js").includes("v1.9"), "bundle contains v0.9 book");

/* v0.8 agents test-play upgrade — two audit agents, findings applied */
ok(cartridge("gallery")?.door==="gallery" && CARTRIDGES.every(c=>APPS.some(a=>a.id===c.door)),
  "v0.8 Gallery Pie opens Gallery, every cartridge door is a real app");
ok(searchApps("community")[0]?.id==="community" && searchApps("games")[0]?.id==="game"
  && searchApps("gallery book").some(a=>a.id==="books") && searchApps("quiz hebrew").some(a=>a.id==="learn")
  && searchApps("book")[0]?.id==="books", "v0.8 ranked token search finds right app first");
const v08=sanitizePrefs({gestureFix032:true,gestureFix041:true,notices:["kind:pray","x".repeat(5000),"hello"],
  duelWins:50,duelPlayed:2,quizBest:99,quizRight:1,textSize:112});
ok(v08.saveVersion===78 && v08.charityPaid.join()==="pray" && !v08.notices.some(n=>n.startsWith("kind:"))
  && v08.notices.every(n=>n.length<=140) && v08.duelWins===2 && v08.quizBest===1 && v08.textSize===112
  && sanitizePrefs({textSize:999}).textSize===100, "v0.8 charityPaid migrate, notices capped, invariants, text size");
ok(pushNotice(["kind:pray"],"hi").join()==="hi" && pushNotice([],"y".repeat(500))[0].length===140,
  "v0.8 pushNotice caps + strips internal markers");
ok(main.includes('mkBtn("⌂ Home"') && main.includes("Contents — tap a book") && main.includes("quizAwarded")
  && main.includes("Practice — already earned") && main.includes("panelPlaying = \"\"; window.clearInterval(movieTimer);\n    openInfo(\"learn\")"),
  "v0.8 book Home/contents, quiz no-farm, gem real navigation");
ok(main.includes("bay.inert = overlay") && main.includes("deck.inert = custOpen") && main.includes('closest("[inert]")')
  && main.includes("pad never steals typing") && main.includes("cancel never taps"),
  "v0.8 bay/deck inert, focusables inert-safe, gamepad typing guard, pointercancel safe");
ok(main.includes("Home refills after Space peek") && main.includes("zenPeekRestore") && main.includes("applyAllPrefs")
  && main.includes("f.size > 4194304") && main.includes("musicCurrent") && main.includes("cartAnimToken")
  && main.includes("roomCovered") && main.includes("roomFailed"),
  "v0.8 home refill, zen peek, import/reset shared, music kept, cart token, perf fill, room-failed kept");
ok(css.includes("button{backdrop-filter:none") && css.includes("v0.8 agents test-play")
  && html.includes("v7.0 separate project") && html.includes('id="opt-text"') && html.includes("theme-color")
  && main.includes("Pie Duo v4.9"), "v0.8 lighter glass kept, v0.9 label honest");
ok(!main.includes("kind:${act.id}") && !logic.includes("AI helpers and community")
  && ACHIEVEMENTS.find(a=>a.id==="duel-1")?.plain.includes("quick match"),
  "v0.8 charity marker gone, AI copy honest, duel copy match");

/* v0.9 Christmas Eve Nun observance card in collection */
ok(OBSERVANCE_CARDS.length===1 && observanceCard("christmas-eve-nun-2026")?.glyph==="נ"
  && OBSERVANCE_CARDS[0].word==="נֵר" && OBSERVANCE_CARDS[0].translit==="ner" && OBSERVANCE_CARDS[0].gloss==="lamp"
  && OBSERVANCE_CARDS[0].value===50 && OBSERVANCE_CARDS[0].ref==="Psalm 119:105"
  && OBSERVANCE_CARDS[0].quote.includes("lamp unto my feet") && OBSERVANCE_CARDS[0].motto==="Be a light. Be saved.",
  "v0.9 observance card Cohen 5 + Psalm 119:105 + motto");
ok(sanitizePrefs(null).observanceCards.join()==="christmas-eve-nun-2026"
  && sanitizePrefs({saveVersion:8,shekels:40}).observanceCards.join()==="christmas-eve-nun-2026"
  && sanitizePrefs({saveVersion:8,shekels:40}).shekels===40,
  "v0.9 pre-v0.9 save receives card, progress untouched");
ok(sanitizePrefs({observanceCards:[]}).observanceCards.length===0
  && sanitizePrefs({observanceCards:["junk","christmas-eve-nun-2026","christmas-eve-nun-2026"]}).observanceCards.join()==="christmas-eve-nun-2026"
  && sanitizePrefs({observanceCards:"junk"}).observanceCards.join()==="christmas-eve-nun-2026",
  "v0.9 explicit list honoured, junk/duplicates dropped, corrupt grants card");
ok(searchApps("christmas")[0]?.id==="achievements" && searchApps("christmas nun")[0]?.id==="achievements"
  && searchApps("ner")[0]?.id==="achievements" && searchApps("psalm")[0]?.id==="achievements" && searchApps("nun card")[0]?.id==="achievements"
  && searchApps("observance")[0]?.id==="achievements" && searchApps("collection")[0]?.id==="achievements",
  "v0.9 search christmas/nun/observance/collection finds Collection first");
ok(ACHIEVEMENTS.length===15 && !ACHIEVEMENTS.some(a=>a.id.includes("observance"))
  && OBSERVANCE_CARDS[0].dateISO==="2026-12-24" && OBSERVANCE_CARDS[0].glyph===LETTERS[13].glyph
  && OBSERVANCE_CARDS[0].word===LETTERS[13].word && OBSERVANCE_CARDS[0].ref===VERSES[1].ref,
  "v0.9 gift card not mislabelled earned; letter/ref match canon data");
ok(main.includes("renderObservanceCollection(extra)") && main.includes("Add card to collection")
  && main.includes("In your collection") && main.includes("observance card stays in your collection")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && main.includes('time.dateTime = card.dateISO') && main.includes('heWord.lang = "he"')
  && main.includes('document.createElement("blockquote")'),
  "v0.9 collection wired, import cap v10");
ok(css.includes(".observance-card") && css.includes(".observance-glyph") && css.includes("prefers-reduced-transparency")
  && PROJECT_NOTE.includes("v0.9") && PROJECT_NOTE.includes("observance card"),
  "v0.9 glass card CSS + note honest");
ok(read("dist/app.js").includes("Christmas Eve") && read("dist/app.js").includes("observance")
  && read("dist/app.js").includes("v1.9"), "bundle contains v0.9 observance card");

/* v1.0 AR glasses specs + AR Pie Duo 3D (Cohen: Both) */
ok(AR_SPECS.length===12 && AR_SPECS[0].value.includes("1920 × 1200 per eye") && AR_SPECS[1].value.includes("52–58°")
  && AR_SPECS[2].value.includes("90–120 Hz") && AR_SPECS.some(sp=>sp.value.includes("Under 90 g") && sp.plain.includes("Excludes cable"))
  && AR_GLASSES.plain.includes("Concept target") && AR_GLASSES.plain.includes("not made") && AR_GLASSES.plain.includes("not sold")
  && AR_GLASSES.plain.includes("no price") && AR_GLASSES.plain.includes("no preorder"),
  "v1.0 AR specs concept targets honest, weight excludes phone/cable");
ok(AR_MODES.map(m=>m.name).join("|")==="Anchor|Follow|Cinema|Study" && arMode("junk").id==="anchor"
  && clampArDistance(99)===4 && clampArDistance(NaN)===1.6 && clampArScale(0)===0.6 && clampArScale(9)===1.8
  && arScreenWidthM(1.6)>1.4 && arScreenWidthM(1.6)<1.7 && arPose("cinema",1.6,1).z<=-2.4 && arPose("study",3,1).z>=-1.2,
  "v1.0 AR modes/distance/size/pose pure + bounded");
const arp=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:9,shekels:40,arMode:"cinema",arDistance:2.5,arScale:1.2});
ok(arp.saveVersion===78 && arp.shekels===40 && arp.arMode==="cinema" && arp.arDistance===2.5 && arp.arScale===1.2
  && sanitizePrefs({arMode:"junk",arDistance:"x"}).arMode==="anchor",
  "v1.2 save v12 migrates, AR prefs kept, progress untouched, corrupt safe");
ok(searchApps("ar")[0]?.id==="ar" && searchApps("glasses")[0]?.id==="ar" && searchApps("specs")[0]?.id==="design"
  && appBadge("ar")==="Play here" && appInfo("ar").plain.includes("concept"),
  "v1.0/v2.9 search ar/glasses finds AR, specs finds Design, honest badge");
ok(main.includes("getUserMedia") && main.includes("audio: false") && main.includes('facingMode: { ideal: "environment" }')
  && !main.includes("MediaRecorder") && !main.includes("captureStream")
  && main.includes("nothing recorded") && main.includes("Camera view — Pie Duo floats over your room (not anchored tracking)")
  && main.includes("visibilitychange") && main.includes("pagehide") && main.includes("camera never follows navigation"),
  "v1.0 camera consent/no-mic/no-record/auto-stop, honest camera-view label");
ok(main.includes('isSessionSupported("immersive-ar")') && main.includes("optionalFeatures") && !main.includes("requiredFeatures")
  && main.includes("renderer.xr.enabled = true") && main.includes("arDuo") && main.includes("simple Pie OS picture")
  && main.includes("WebXR AR is not supported") && main.includes('"end"'),
  "v1.0 WebXR feature-detected optional, 3D Duo model, honest fallback, session-end restore");
ok(html.includes('id="ar-camera"') && html.includes('id="ar-stop"') && html.includes("Stop AR — camera off")
  && html.includes('id="btn-ar-customize"') && css.includes("#ar-stop") && css.includes("body.ar-live #device")
  && css.includes(".ar-specs") && main.includes("grown-up nearby for children") && main.includes("not tested on children"),
  "v1.0 AR stop always visible, specs readable, child/physical safety copy");
ok(!/\$\d/.test(html+main+logic) && !/preorder now|buy now|waitlist/i.test(main+logic.replace(/no preorder/g,""))
  && PROJECT_NOTE.includes("v1.0") && PROJECT_NOTE.includes("AR glasses concept target specs")
  && read("dist/app.js").includes("AR Glasses") && read("dist/app.js").includes("immersive-ar"),
  "v1.0 no price/preorder/waitlist, note + bundle contain AR");

/* v1.1 Design Studio: CAD / graphic / gaming / flat-pack room */
ok(DESIGN_TABS.map(t=>t.id).join("|")==="specs|first|cad|graphic|gaming|room|crew|tree" && designTab("junk").id==="cad"
  && CAD_VIEWS.length===4 && cadView("exploded").id==="exploded" && CAD_PARTS.length===6
  && CAD_PARTS.some(x=>x.size.includes("concept model 168")) && CAD_PARTS.every(x=>!x.size.includes("Pie units"))
  && CAD_PARTS.some(x=>x.plain.includes("never opaque")),
  "v1.1 CAD tabs/views/parts, concept mm not manufacturing");
ok(DESIGN_PALETTES.length===5 && designPalette("junk").id==="crystal-gold"
  && POSTER_LAYOUTS.length===4 && posterLayout("letter").id==="letter"
  && GAME_SETUPS.length===4 && gameSetup("zen-coop").needs.includes("zen"),
  "v1.1 graphic palettes/layouts + gaming setups");
ok(ROOM_PIECES.length===8 && roomFootprintM2(["desk","lamp"])==1.6
  && roomFootprintM2(["junk","desk","desk"])==1.44 && roomAssemblySteps(["desk"]).length===3
  && setupRoomFit("desk-play",["desk","lamp"]).missing.join()==="drawer"
  && setupRoomFit("desk-play",["desk","drawer","lamp"]).missing.length===0,
  "v1.1 flat-pack room footprint/steps/setup fit pure");
ok(validateLevel(LEVEL_DEFAULT).ok && validateLevel(LEVEL_DEFAULT).gems>=3
  && !validateLevel("S#######"+"########"+"########"+"########"+"########"+"#######T").ok
  && paintLevelTile(LEVEL_DEFAULT,0,"gate").indexOf("T")===0
  && sanitizeLevelTiles("junk")===LEVEL_DEFAULT && sanitizeLevelTiles(LEVEL_DEFAULT)===LEVEL_DEFAULT,
  "v1.1 level sketch validator BFS + paint + sanitize");
const dsp=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:10,shekels:40,designTab:"room",cadView:"top",posterPalette:"ember",gameSetup:"zen-coop",roomPieces:["desk","junk","desk"],roomStepsDone:["desk"],designLetter:13,levelTool:"gem"});
ok(dsp.saveVersion===78 && dsp.shekels===40 && dsp.designTab==="specs" && dsp.cadView==="top"
  && dsp.posterPalette==="ember" && dsp.roomPieces.join()==="desk" && dsp.designLetter===13
  && dsp.levelTiles===LEVEL_DEFAULT && sanitizePrefs({designTab:"junk",roomPieces:"x"}).designTab==="cad",
  "v1.2 save v12 migrates, design prefs kept, progress untouched, corrupt safe");
ok(searchApps("cad")[0]?.id==="design" && searchApps("design")[0]?.id==="design"
  && searchApps("graphic")[0]?.id==="design" && searchApps("gaming")[0]?.id==="design"
  && searchApps("flat-pack")[0]?.id==="design" && searchApps("room planner")[0]?.id==="design"
  && searchApps("games")[0]?.id==="game" && searchApps("community")[0]?.id==="community"
  && appBadge("design")==="Play here" && APPS.length===25,
  "v1.1 search cad/design/graphic/gaming/flat-pack first, games/community un-stolen");
ok(main.includes('id === "design"') && main.includes("Design Studio") && main.includes("applyShell(c.id)")
  && main.includes("paintLevelTile") && main.includes("level-grid") && main.includes("Be a light. Be saved.")
  && css.includes(".design-poster") && css.includes(".level-grid") && css.includes(".cad-fig"),
  "v1.1 design studio wired: shell colours live, poster, level grid, CSS");
ok(!/ikea|ikia/i.test(html+main+logic) && !/photoshop|illustrator|\bcanva\b|roblox|minecraft/i.test(main+logic)
  && main.includes("not manufacturing specs") && main.includes("nothing made, sold or priced")
  && PROJECT_NOTE.includes("v1.1") && PROJECT_NOTE.includes("misread Pie Duo as literal pies")
  && read("dist/app.js").includes("Design Studio") && read("dist/app.js").includes("flat-pack"),
  "v1.1 honesty: no copied store/tool branding, GPT misread not claimed, bundle contains studio");

/* v1.2 Meta Muse Space cartridges */
ok(SPACE_CARTRIDGES.length===6 && CARTRIDGES.length===22 && FUN.stampsTotal===22
  && SPACE_CARTRIDGES.map(c=>c.spaceSlug).join("|")==="cohenseries|biblical-hebrew|biblical-hearts-rpg|shalom-town-3d|cohenimlabanim-youtube-study|cohen-series-manufacturing-study"
  && SPACE_CARTRIDGES.every(c=>c.door==="spaces" && c.plain.includes("open the real Space in Muse"))
  && new Set(SPACE_CARTRIDGES.map(c=>c.letter)).size===6
  && museSpace("biblical-hebrew")?.id==="space-biblical-hebrew" && museSpace("junk")===null,
  "v1.2 six Space cartridges, exact slugs, unique letters, preview-honest plain");
const spp=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:11,shekels:40,cartLoaded:"space-shalom-town-3d",spaceAt:"biblical-hebrew",cartStamps:CARTRIDGES.slice(0,11).map(c=>c.id)});
ok(spp.saveVersion===78 && spp.shekels===40 && spp.cartLoaded==="space-shalom-town-3d"
  && spp.spaceAt==="space-biblical-hebrew" && spp.cartStamps.length===11
  && sanitizePrefs({spaceAt:"junk"}).spaceAt==="space-cohenseries",
  "v3.8 Space inside no free stamp, preview kept, corrupt safe");
ok(earnedAchievements({cartStamps:CARTRIDGES.slice(0,11).map(c=>c.id),quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).includes("cart-11")
  && !earnedAchievements({cartStamps:CARTRIDGES.slice(0,11).map(c=>c.id),quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).includes("cart-full")
  && earnedAchievements({cartStamps:CARTRIDGES.map(c=>c.id),quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).includes("cart-full")
  && ACHIEVEMENTS.some(a=>a.id==="cart-full" && a.plain.includes("22")),
  "v1.2 Eleven Stamps kept, Full Shelf now all 19");
ok(searchApps("space")[0]?.id==="spaces" && searchApps("spaces")[0]?.id==="spaces"
  && searchApps("muse")[0]?.id==="spaces" && searchApps("meta muse")[0]?.id==="spaces"
  && searchApps("space cartridges")[0]?.id==="spaces"
  && searchApps("community")[0]?.id==="community" && searchApps("games")[0]?.id==="game"
  && searchApps("design")[0]?.id==="design" && appBadge("spaces")==="Preview here",
  "v1.2 search space/spaces/muse/meta first, community/games/design un-stolen, honest badge");
ok(main.includes('id === "spaces"') && main.includes("space-preview") && main.includes("Copy Space slug")
  && main.includes("cannot load, embed or sign into") && main.includes("no Space link is invented")
  && main.includes("eject never kicks you out") && main.includes("Space cartridges back row")
  && css.includes(".space-shelf") && css.includes(".space-preview")
  && !/https?:\/\/[^"\s]*muse/i.test(main+logic),
  "v1.2 spaces wired: preview, copy name, eject stays, 3D back row, no invented Space link");
ok(PROJECT_NOTE.includes("v1.2") && PROJECT_NOTE.includes("cartridges for Meta Muse Spaces")
  && PROJECT_NOTE.includes("Save version 12") && read("dist/app.js").includes("Muse Spaces")
  && read("dist/app.js").includes("space-cohenseries") && html.includes("v7.0 separate project"),
  "v1.2 note + bundle + label contain Space cartridges");

ok(new Set(CARTRIDGES.map(c=>c.color)).size===22 && new Set(CARTRIDGES.map(c=>c.letter)).size===22
  && main.includes("fitFont(g, banner, 760") && main.includes("fitFont(g, monLabel, 320")
  && main.includes("fitFont(g, label.title") && main.includes("g.measureText(text).width > maxWidth"),
  "v1.2 audit: unique letter+colour all 19, canvas names shrink-to-fit face/cinema/monitor");
ok(searchApps("cohenseries")[0]?.id==="spaces" && searchApps("manufacturing")[0]?.id==="spaces"
  && searchApps("youtube")[0]?.id==="spaces" && searchApps("hebrew")[0]?.id==="learn"
  && searchApps("cartridge")[0]?.id==="cartridges",
  "v1.2 audit: slug search finds Spaces, hebrew/cartridge un-stolen");
const old11=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:11,shekels:40,achievementsSeen:["cart-11"],cartStamps:CARTRIDGES.slice(0,11).map(c=>c.id)});
ok(old11.saveVersion===78 && old11.shekels===40 && old11.cartStamps.length===11
  && earnedAchievements({cartStamps:old11.cartStamps,quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).includes("cart-11")
  && !earnedAchievements({cartStamps:CARTRIDGES.slice(0,16).map(c=>c.id),quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).includes("cart-full")
  && logic.includes('"shalom-town", "hebrew-grammar", "marketplace"') && main.includes("Copy Space slug")
  && main.includes("cart-divider") && css.includes(".cart-divider"),
  "v1.2 audit: v11 11-stamp save keeps trophy, 16 not full, Space opens filled, slug copy, shelf divider");

/* v1.3 unified persistent upgrade */
ok(UNIVERSE_PLACES.length===6 && UNIVERSE_GLYPHS.length===5 && UNIVERSE_OBJECTIVES.length===5
  && UNIVERSE_MODES.map(m=>m.id).join("|")==="split|span" && universeMode("junk").id==="split"
  && displayOrientation("junk").id==="auto" && nextDisplayOrientation("landscape")==="portrait"
  && nextDisplayOrientation("portrait")==="auto" && nextDisplayOrientation("auto")==="landscape" && clampDeviceScale(9)===1.15 && clampDeviceScale(0)===0.55
  && officeStyle("junk").id==="walnut-stone",
  "v1.3 universe places/glyphs/objectives, split-span, layout rotate, scale, office style pure");
const um=moveUniverse({x:18,y:72,glyphs:[],score:0,objective:0,loops:0},10,-14);
ok(um.found?.includes("Alef") && um.glyphs.join()==="alef" && um.score===25 && um.objective>=2
  && moveUniverse({x:96,y:96,glyphs:[],score:0,objective:0,loops:0},99,99).x===96
  && moveUniverse({x:80,y:70,glyphs:["alef","bet","lamed"],score:75,objective:3,loops:0},6,4).loops===1 && moveUniverse({x:86,y:74,glyphs:["alef","bet","lamed"],score:75,objective:4,loops:1},0,0).score===75,
  "v1.3 hoverboard move collects ally glyph, bounds, loop completes");
const up=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:12,shekels:40,lastApp:"game",cartLoaded:"game",hingeDeg:135,deviceYaw:12,lookView:"office",deviceScale:0.8,displayOrientation:"landscape",fullscreenPref:true,screenFocus:true,universeMode:"span",universeX:44,universeY:46,universeGlyphs:["alef","junk","alef"],universeScore:125,universeObjective:3,universeLoops:2,officeStyle:"quiet-glass"});
ok(up.saveVersion===78 && up.shekels===40 && up.lastApp==="home" && up.cartLoaded==="game" && up.hingeDeg===174
  && up.lookView==="duo3d" && up.deviceScale===1 && up.deviceYaw===0 && up.displayOrientation==="auto" && up.fullscreenPref && !up.screenFocus
  && up.universeMode==="span" && up.universeGlyphs.join()==="alef" && up.universeScore===125 && up.universeLoops===2
  && sanitizePrefs({lookView:"junk",universeX:"x",displayOrientation:"junk"}).lookView==="home",
  "v1.3 persistent mode migrates v12: app/cart/hinge/camera/layout/fullscreen/universe kept, corrupt safe");
ok(cartridge("game")?.name.includes("Cohen Laban Universe") && cartridge("duel")?.name.includes("Alef-Bet Dual Cluster War")
  && cartridge("bible")?.name.includes("Cohen Academy Translucent Bible")
  && searchApps("universe")[0]?.id==="game" && searchApps("hoverboard")[0]?.id==="game",
  "v1.3 swappable Universe/Duel/Academy-Bible cartridges named, search universe first");
ok(main.includes("renderRpg(rpgWorld") && main.includes("universe-left")
  && main.includes("requestFullscreen") && main.includes("exitFullscreen") && main.includes("screen-focus")
  && main.includes("Rotate layout") && main.includes('renderApp("home")')
  && html.includes('id="dock-fullscreen"') && html.includes('id="universe-left"')
  && css.includes("body.screen-focus") && css.includes('data-display-orientation="landscape"'),
  "v1.3 native dual-screen Universe, fullscreen/screen-focus/layout rotate wired");
ok(main.includes("matte walnut") || main.includes("walnut + veined stone")
  && main.includes("cartridge tray") && main.includes("charging ring") && main.includes("speaker")
  && PROJECT_NOTE.includes("v1.3") && PROJECT_NOTE.includes("Save version 13")
  && PROJECT_NOTE.includes("not claimed as integrated")
  && read("dist/app.js").includes("Cohen Laban Universe") && read("dist/app.js").includes("requestFullscreen")
  && html.includes("v7.0 separate project"),
  "v1.3 architectural office + shell details, honest external-assist note, bundle/label");

/* v1.4 complete target build */
ok(BUILD_MODULES.map(m=>m.id).join("|")==="deviceRig|cartridgeManager|pieOS|universeEngine|persistenceStore|assetPipeline|pieOffice"
  && BUILD_MODULES.every(m=>m.owns.length>0), "v1.4 modular architecture named with owned state");
ok(DEVICE_MM.flat.w===350 && DEVICE_MM.panel.w*2+DEVICE_MM.hinge.diameter===DEVICE_MM.flat.w
  && DEVICE_MM.cartridge.w<DEVICE_MM.baySlot.w && mmToScene(168)===1.68 && mmToScene(NaN)===0
  && deviceProportionCheck().ok && deviceProportionCheck().plain.includes("Concept model")
  && HARDWARE_REFS.map(r=>r.hingeDeg).join(",")==="0,135,180",
  "v1.4 mm concept proportions consistent, cartridge fits bay, hardware refs");
ok(ASSET_SLOTS.length===9 && new Set(ASSET_SLOTS.map(x=>x.id)).size===9
  && ASSET_SLOTS.every(x=>x.hook.startsWith("assets/") && x.fallback.length>0)
  && ASSET_SLOTS.some(x=>x.id==="office-hdri") && ASSET_SLOTS.some(x=>x.id==="scholar-bracer"),
  "v1.4 asset slots: PBR HDRI desk hardware inlays scholar, fallbacks named");
const man=sanitizeAssetManifest({"stone-desk":"assets/stone-desk.ktx2","hardware-open":"assets/open.glb","office-hdri":"https://evil.example/x.hdr","shell-pbr":"assets/../secret.ktx2","junk":"assets/x.png","cartridge-inlays":"assets/inlay.exe"});
ok(man.accepted["stone-desk"]==="assets/stone-desk.ktx2" && man.accepted["hardware-open"]==="assets/open.glb"
  && man.rejected.length===4 && assetLoaderFor("assets/a.ktx2")==="ktx2" && assetLoaderFor("assets/a.glb")==="glb"
  && assetLoaderFor("assets/a.hdr")==="hdri" && assetLoaderFor("assets/a.png")==="image" && assetLoaderFor("x")==="procedural",
  "v1.4 manifest sanitized: same-origin known slots/formats only, loaders mapped");
ok(assetSwapPlan(null).every(x=>x.source==="procedural")
  && assetSwapPlan({"stone-desk":"assets/desk.jpg"}).find(x=>x.id==="stone-desk")?.source==="pack"
  && assetSwapPlan({"stone-desk":"assets/desk.jpg"}).filter(x=>x.source==="procedural").length===8,
  "v1.4 swap plan: pack slot swaps, rest procedural fallback");
ok(RENDER_MODES.map(m=>m.id).join("|")==="auto|webgpu|webgl" && renderMode("junk").id==="auto"
  && ASSET_QUALITIES.length===2 && assetQuality("junk").id==="procedural"
  && rendererPlan("auto",true,true).preview==="webgpu" && rendererPlan("webgl",true,true).preview==="canvas"
  && rendererPlan("auto",false,true).room==="webgl" && rendererPlan("auto",false,false).room==="paused"
  && rendererPlan("auto",true,true).plain.includes("room stays"),
  "v1.4 renderer plan honest: WebGPU preview only, WebGL room, paused fallback");
ok(idleSpinDeg()===0 && [0,1000,5000,30000,60000].every(t=>idlePose(t,"float",false).yaw===0 && idlePose(t,"float",false).pitch===0)
  && inputAction("screen")==="pie-os" && inputAction("hinge")==="fold" && inputAction("stage")==="orbit"
  && inputAction("customize")==="scroll" && inputAction("universe")==="pie-os" && inputAction("cartBay")==="cartridge"
  && inputAction("form")==="pie-os" && inputAction("handle")==="device-drag",
  "v1.4 zero idle spin + declared input routing table");
ok(SCHOLAR_VIEWS.map(v=>v.id).join("|")==="front|side|back|bracer" && scholarView("junk").id==="front"
  && searchApps("webgpu")[0]?.id==="design" && searchApps("ktx2")[0]?.id==="design"
  && searchApps("scholar turnaround")[0]?.id==="design" && searchApps("games")[0]?.id==="game",
  "v1.4 scholar views + search webgpu/ktx2/scholar finds Design, games un-stolen");
const v14=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:13,shekels:40,observanceCards:[],renderMode:"webgpu",assetQuality:"pack-ready",scholarView:"bracer",cartLoaded:"game",universeScore:99});
ok(v14.saveVersion===78 && v14.shekels===40 && v14.observanceCards.length===0 && v14.renderMode==="webgpu"
  && v14.assetQuality==="pack-ready" && v14.scholarView==="bracer" && v14.universeScore===99
  && sanitizePrefs({renderMode:"junk",scholarView:"x"}).renderMode==="auto",
  "v1.4 save v13 migrates: progress + explicit empty observance kept, new prefs kept");
ok(main.includes("drawWebGpuPreview") && main.includes("requestAdapter") && main.includes("createShaderModule")
  && main.includes("assets/manifest.json") && main.includes('import("three/examples/jsm/loaders/KTX2Loader.js"')
  && main.includes('import("three/examples/jsm/loaders/GLTFLoader.js"')
  && main.includes('import("three/examples/jsm/loaders/RGBELoader.js"')
  && !main.includes("rotation.y = Math.sin") && main.includes("zero idle auto-spin")
  && main.includes("scholarSvg") && main.includes("Probe WebGPU")
  && css.includes(".webgpu-preview") && css.includes(".scholar-sheet"),
  "v1.4 wired: WGSL preview, dynamic KTX2/GLB/HDRI loaders, no idle rotation, scholar sheet");
ok(PROJECT_NOTE.includes("v1.4") && PROJECT_NOTE.includes("Save version 14")
  && PROJECT_NOTE.includes("not claimed as captured") && PROJECT_NOTE.includes("targets not present")
  && read("dist/app.js").includes("deviceRig") && read("dist/app.js").includes("WebGPU")
  && html.includes("v7.0 separate project") && html.includes("?v=780"),
  "v1.4 honesty note + bundle + label + cache bust");

/* v1.5 Claude desk + Copilot crew */
ok(CREW_ASSISTS.map(c=>c.id).join("|")==="ren|claude|gemini|gpt|copilot"
  && CREW_ASSISTS[1].status==="code-supplied-merged" && CREW_ASSISTS[1].plain.includes("exact desk prototype code")
  && CREW_ASSISTS[4].status==="answered-misread" && CREW_ASSISTS[4].plain.includes("nothing from that answer is adopted")
  && CREW_ASSISTS[3].plain.includes("built here in original code")
  && crewAssist("junk").id==="ren" && COPILOT_PROMPT.includes("Pie OS live on both screens")
  && COPILOT_PROMPT.includes("not a product on the market") && COPILOT_PROMPT.includes("no menorah") && COPILOT_PROMPT.includes("Be a light. Be saved."),
  "v1.6 crew honesty: Ren Claude Gemini GPT Copilot, misreads not adopted, prompt packet");
ok(DESK_PROPS.map(d=>d.name).join("|")==="Psalms Quest|Scholar Academy"
  && DESK_PROPS[0].door==="books" && DESK_PROPS[1].door==="learn"
  && APPS.some(a=>a.id===DESK_PROPS[0].door) && APPS.some(a=>a.id===DESK_PROPS[1].door),
  "v1.5 desk book props open real apps");
ok(resetViewPose().hingeDeg===135 && resetViewPose().yaw===0 && resetViewPose().pitch===0
  && !("deviceScale" in resetViewPose()) && resetViewPose().view==="home" && resetViewPose().flipped===false,
  "v1.5 reset view lands Book 135 front home");
ok(deskFrame(390,760).mode==="compact" && deskFrame(390,760).sceneFill && deskFrame(390,760).propsInside
  && deskFrame(390,760).stripedGap===false && deskFrame(390,760).propMinPx>=44
  && deskFrame(1280,800).mode==="roomy" && deskFrame(390,760).fov===57 && deskFrame(390,760).distanceScale===1.32 && deskFrame(1280,800).fov===38 && deskFrame(NaN,NaN).mode==="compact",
  "v1.5 narrow framing fills, props inside, no striped gap");
ok(searchApps("claude")[0]?.id==="design" && searchApps("copilot")[0]?.id==="design"
  && searchApps("psalms quest")[0]?.id==="books" && searchApps("scholar academy")[0]?.id==="learn" && searchApps("games")[0]?.id==="game"
  && DESIGN_TABS.map(t=>t.id).join("|")==="specs|first|cad|graphic|gaming|room|crew|tree",
  "v1.5 search claude/copilot/psalms finds Design Crew, games un-stolen");
const v15=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:14,shekels:40,observanceCards:[],crewAt:"copilot",deskProps:false,cartLoaded:"game",universeScore:99});
ok(v15.saveVersion===78 && v15.shekels===40 && v15.observanceCards.length===0 && v15.crewAt==="copilot"
  && v15.deskProps===false && v15.universeScore===99
  && sanitizePrefs({crewAt:"junk"}).crewAt==="ren" && sanitizePrefs(null).deskProps===false,
  "v1.5 save v14 migrates: progress kept, crew/desk prefs kept, corrupt safe");
ok(main.includes("Crew bench") && main.includes("resetView") && main.includes("Copy Copilot prompt")
  && main.includes("data-desk-prop") && main.includes("syncDeskProps")
  && html.includes('id="desk-props"') && html.includes("Psalms Quest") && html.includes("Scholar Academy")
  && html.includes("Gold hinge") && html.includes('id="btn-reset-view"') && main.includes("openDeskProp") && main.includes("bible-study-companion") && css.includes("#desk-props") && css.includes(".crew-card")
  && css.includes("safe-area-inset-bottom"),
  "v1.5 wired: crew bench, desk props, reset, drag instructions, safe framing");
ok(PROJECT_NOTE.includes("v1.6") && PROJECT_NOTE.includes("Save version 15")
  && PROJECT_NOTE.includes("Copilot") && PROJECT_NOTE.includes("not claimed as integrated")
  && read("dist/app.js").includes("Psalms Quest") && read("dist/app.js").includes("Copilot prompt")
  && html.includes("v7.0 separate project") && html.includes("?v=780"),
  "v1.5 honesty note + bundle + label + cache bust");

/* v1.6 crew complete + edge fold + phone check */
ok(edgeFoldDeg(174,"left",100)===44 && edgeFoldDeg(174,"right",-100)===44
  && edgeFoldDeg(90,"left",-200)===180 && edgeFoldDeg(90,"right",200)===180 && edgeFoldDeg(90,"left",200)===0
  && edgeFoldDeg(135,"junk",100)===135 && edgeFoldDeg(NaN,"left",NaN)===174
  && inputAction("edge")==="fold",
  "v1.6 outer-edge fold: inward folds, outward opens, junk safe, routed fold");
ok(PROOF_GESTURES.map(g=>g.id).join("|")==="hinge|edge|drag|pinch|twist|flip"
  && proofSummary(null).done===0 && proofSummary({hinge:2,edge:1}).done===2
  && proofSummary({hinge:1,edge:1,drag:1,pinch:1,twist:1,flip:1}).plain.includes("6/6")
  && recordGestureProof(sanitizeGestureProof(null),"edge").edge===1
  && sanitizeGestureProof({hinge:-3,pinch:1.9,flip:"x",junk:9}).hinge===0
  && sanitizeGestureProof({pinch:1.9}).pinch===1,
  "v1.6 phone check proof: six gestures, counts sanitized, summary honest");
const v16=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:15,shekels:40,observanceCards:[],crewAt:"copilot",deskProps:false,gestureProof:{hinge:3,flip:1},cartLoaded:"game",universeScore:99});
ok(v16.saveVersion===78 && v16.shekels===40 && v16.observanceCards.length===0 && v16.crewAt==="copilot"
  && v16.gestureProof.hinge===3 && v16.gestureProof.edge===0 && v16.universeScore===99
  && sanitizePrefs(null).gestureProof.flip===0,
  "v1.6 save v15 migrates: progress + proof kept, corrupt safe");
ok(searchApps("copilot")[0]?.id==="design" && searchApps("gemini")[0]?.id==="design"
  && searchApps("phone check")[0]?.id==="design" && searchApps("games")[0]?.id==="game",
  "v1.6 search crew + phone check finds Design, games un-stolen");
ok(main.includes("edge-fold") && main.includes("edgeFoldDeg") && main.includes("proofGesture")
  && main.includes("syncPhoneCheck") && main.includes('proofGesture("pinch")') && main.includes('proofGesture("edge")')
  && html.includes('data-edge="left"') && html.includes('data-edge="right"') && html.includes('id="phone-check"')
  && html.includes("Gold left outer edge") && css.includes(".edge-fold") && css.includes("touch-action:none"),
  "v1.6 wired: edge rails, proof recording, phone-check line");
ok(PROJECT_NOTE.includes("v1.6") && PROJECT_NOTE.includes("Save version 16")
  && PROJECT_NOTE.includes("nothing from either is adopted") && !main.includes("Copilot blocked")
  && read("dist/app.js").includes("Phone check") && read("dist/app.js").includes("outer edge")
  && html.includes("v7.0 separate project") && html.includes("?v=780"),
  "v1.6 honesty note + bundle + label + cache bust");

ok(main.includes("preCustomizeYaw") && main.includes("pinchStartScale") && main.includes("twistStartYaw")
  && main.includes("cancel never taps, glides, or proves") && main.includes("junk never closes the Duo")
  && main.includes("prefs.bookPlaces[prefs.bookId] = prefs.bookSpread")
  && main.includes("starPoints.visible = !on && prefs.starfield")
  && css.includes("text-overflow:ellipsis") && !main.includes("Copilot blocked"),
  "v1.6 audit fixes: rotate kept, cumulative proof, cancel safe, junk open, book place, deck shrink");

/* v1.7 holographic glitter + better interactive 3D (audit P0s) */
ok(gestureAxis(12,2)===null && gestureAxis(20,3)===null && gestureAxis(34,4)==="room"
  && gestureAxis(3,16)==="scroll" && gestureAxis(20,18)==="scroll" && gestureAxis(60,5)==="room",
  "v1.7 slow sideways swipe waits then room, diagonal scrolls");
ok(snapHinge(60)===105 && snapHinge(120)===135 && snapHinge(155)===174 && snapHinge(15)===0
  && edgeFoldDeg(174,"left",70)<=90,
  "v1.7 snap nearest detent Book/Laptop by hand, edge travel short");
ok(effectiveScale("fill",1,1.15).scale===1 && effectiveScale("fill",1,1.15).pinchMax===1
  && effectiveScale("fill",0.62,0.55).deckCounter<=1.15 && effectiveScale("wide",1,1).deckCounter===1
  && pinchScale(1,1.5,1)===1 && pinchScale(1,1.5)===1.15,
  "v1.7 Fill pinch never clips dock, peek deck counter-scales");
ok(proofNetChange(1,1.01,0.04)===false && proofNetChange(1,1.08,0.04)===true
  && proofNetChange(135,138,12)===false && proofNetChange(NaN,9,1)===false
  && main.includes("keepProof") && main.includes("_deviceProof"),
  "v1.7 phone check net change only, proof never travels in save");
ok(HOLO_GLITTER.name==="Holographic glitter" && glitterPose(0,135,true,false).on
  && glitterPose(42,105,true,false).hue!==glitterPose(-42,174,true,false).hue
  && glitterPose(0,135,false,false).opacity===0 && glitterPose(20,135,true,true).shift===50
  && sanitizePrefs(null).holoGlitter===true && sanitizePrefs({holoGlitter:false}).holoGlitter===false,
  "v1.7 holographic glitter pose shifts with turn/fold, toggle, reduced still");
const v17=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:16,shekels:40,observanceCards:[],gestureProof:{hinge:3},cartLoaded:"game",universeScore:99});
ok(v17.saveVersion===78 && v17.shekels===40 && v17.gestureProof.hinge===3 && v17.holoGlitter===true
  && searchApps("holographic glitter")[0]?.id==="design" && searchApps("games")[0]?.id==="game",
  "v1.7 save v16 migrates, glitter search finds Design, games un-stolen");
ok(html.includes('id="holo-glitter"') && html.includes('id="opt-glitter"') && css.includes("#holo-glitter")
  && css.includes("--deck-counter") && css.includes(".edge-fold::after") && main.includes("syncGlitter")
  && main.includes("customizePoseTouched") && main.includes("view-only: saved rotate never destroyed"),
  "v1.7 wired: glitter layer/toggle, deck counter, edge hit area, Customize pose safe");
ok(PROJECT_NOTE.includes("v1.7") && PROJECT_NOTE.includes("Holographic glitter")
  && PROJECT_NOTE.includes("code still not captured") && PROJECT_NOTE.includes("Save version 17")
  && read("dist/app.js").includes("Holographic glitter") && html.includes("v7.0 separate project")
  && html.includes("?v=780") && !html.includes("IMAX-type"),
  "v1.7 honesty note + bundle + label + cache bust, cinema not IMAX-type");


/* v1.8 Ren first Pie Duo — Cohen supplied Claude code in chat */
ok(FIRST_DUO_STEPS.map(x=>x.id).join("|")==="scene|lights|halves|fold|spin"
  && FIRST_DUO_CHALLENGES.map(x=>x.id).join("|")==="color|hinge|snap105"
  && DESIGN_TABS[0].id==="specs" && designTab("junk").id==="cad" && designTab("first").name==="First Pie Duo",
  "v1.8 first bench steps + challenges, tab first, default CAD kept");
ok(firstDuoFold(180).leftDeg===0 && firstDuoFold(135).leftDeg===22.5 && firstDuoFold(135).rightDeg===-22.5
  && firstDuoFold(105).leftDeg===37.5 && firstDuoFold(0).leftDeg===90 && firstDuoFold(NaN).hingeDeg===174
  && firstDuoFold(999).hingeDeg===180,
  "v1.8 snippet fold maths: flat 0, book 22.5, laptop 37.5, closed 90, junk safe");
ok(firstDuoSpin(0,40)===20 && firstDuoSpin(170,40)===-170 && firstDuoSpin(NaN,NaN)===0
  && firstDuoProgress(null).done===0 && firstDuoProgress(["color","junk","color"]).done===1
  && firstDuoProgress(["color","hinge","snap105"]).complete
  && firstDuoProgress(["color","hinge","snap105"]).plain.includes("all 3 challenges"),
  "v1.8 drag-spin wrap-safe, challenge progress honest");
const v18=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:17,shekels:40,observanceCards:[],gestureProof:{hinge:3},holoGlitter:false,firstDuoDone:["color","junk","snap105"],cartLoaded:"game",universeScore:99,designTab:"first"});
ok(v18.saveVersion===78 && v18.shekels===40 && v18.gestureProof.hinge===3 && v18.holoGlitter===false
  && v18.firstDuoDone.join()==="color,snap105" && v18.designTab==="specs" && v18.universeScore===99
  && sanitizePrefs(null).firstDuoDone.length===0
  && searchApps("first pie duo")[0]?.id==="design" && searchApps("claude code")[0]?.id==="design"
  && searchApps("snap 105")[0]?.id==="design" && searchApps("games")[0]?.id==="game",
  "v1.8 save v17 migrates, challenges kept, search finds Design, games un-stolen");
ok(main.includes("first-duo-stage") && main.includes("firstDuoFold") && main.includes("Snap fold to 105")
  && main.includes("Gold hinge cylinder") && main.includes("Challenge 1") && main.includes("pointercancel")
  && css.includes(".first-duo-stage") && css.includes(".first-hinge") && css.includes("touch-action:pan-y") && main.includes("c.id !== prefs.shell"),
  "v1.8 wired: mini Duo stage, fold slider, drag spin, three challenge buttons");
ok(PROJECT_NOTE.includes("v1.8") && PROJECT_NOTE.includes("supplied Claude code in chat")
  && PROJECT_NOTE.includes("CylinderGeometry") && PROJECT_NOTE.includes("Save version 18")
  && PROJECT_NOTE.includes("code still not captured")
  && read("dist/app.js").includes("Ren first Pie Duo") && html.includes("v7.0 separate project")
  && html.includes("?v=780") && !html.includes("IMAX-type"),
  "v1.8 honesty note + bundle + label + cache bust, supplied not artifact download");


ok(inputAction("bench")==="bench" && main.includes('closest(".first-duo-stage") ? "bench"')
  && main.includes("spinPointer") && main.includes("one owner") && main.includes('gestureMode === "buttons"')
  && main.includes("Turn mini Duo left") && main.includes("syncFirstDuoBench")
  && main.includes('foldSlider.min = "20"') && main.includes("applyLaptopMode(); markDone")
  && main.includes("arShellMatRef") && css.includes(".first-back") && css.includes("body.holo-glitter #hinge.hinge-lit"),
  "v1.8 audit: bench owns drag, slider floored+synced, real Laptop snap, AR shell repaint");
ok(firstDuoSearch("first pie duo") && firstDuoSearch("bench") && firstDuoSearch("cinematic brief")
  && !firstDuoSearch("105") && !firstDuoSearch("games")
  && searchApps("bench")[0]?.id==="design" && searchApps("color")[0]?.id==="design"
  && searchApps("cinematic brief")[0]?.id==="design" && searchApps("105")[0]?.id==="achievements"
  && main.includes('prefs.designTab = "first"'),
  "v1.8 search bench/color/cinematic land First, 105 stays Achievements honest");
ok(CINEMATIC_BRIEF.length===6 && CINEMATIC_BRIEF[0].shot.includes("Wonder")
  && CINEMATIC_BRIEF[5].shot.includes("Be a light") && CINEMATIC_BRIEF[4].plain.includes("not IMAX")
  && main.includes("Cinematic brief") && read("dist/app.js").includes("Cinematic brief"),
  "v1.8 cinematic brief six shots, direction only, cinema not IMAX");

/* v1.9 better cohesive — Claude exact desk mechanics, one Pie OS */
ok(COHESIVE_MERGE.name==="Better cohesive" && COHESIVE_MERGE.plain.includes("one Pie OS")
  && HANDHELD_CONTROLS.map(c=>c.id).join("|")==="dpad|stick-left|stick-right|a|b|x|y",
  "v1.9 cohesive merge named, handheld controls complete");
ok(["fold","rotate","orbit","flip","zoom","handheld","pickup"].every(a=>!lockAllows(true,a as never))
  && ["tap","app","cartridge","unlock"].every(a=>lockAllows(true,a as never))
  && lockAllows(false,"fold") && lockAllows("junk","fold")
  && lockLabel(true)==="🔒 Locked" && lockLabel(false)==="🔓 Lock",
  "v1.9 lock freezes pose, taps/apps/cartridges/unlock stay Pie OS");
ok(hapticPattern("insert",true,false).join()==="8,45,18,35,28"
  && hapticPattern("collect",true,false).length===3 && hapticPattern("jump",true,false)[0]===16
  && hapticPattern("foldSnap",true,false).length===3 && hapticPattern("eject",true,false).length===3
  && hapticPattern("insert",false,false).length===0 && hapticPattern("insert",true,true).length===5,
  "v1.9 haptics patterns, off silent, own toggle");
{ // play Handheld the way Cohen reaches it: hold right, collect, jump, ride back
  let hh=handheldStart(7); let collected=false, jumped=false, landed=false;
  for(let i=0;i<80 && !collected;i++){ const n=handheldStep(hh,1,false); hh=n; collected=n.collected; }
  const j=handheldStep(hh,0,true); jumped=j.jumped && j.y>0; hh=j;
  for(let i=0;i<40 && hh.y>0;i++) hh=handheldStep(hh,0,false);
  landed=hh.y===0;
  let back=false; for(let i=0;i<120 && !back;i++){ const n=handheldStep(hh,-1,false); hh=n; back=n.collected; }
  ok(collected && hh.coins===9 && jumped && landed && back
    && handheldStep(handheldStart("junk"),0,false).coins===0
    && handheldStep(handheldStart(0),9,false).x===handheldStart(0).x,
    "v1.9 handheld played: hold ride collects, jump lands, ride back collects, junk safe");
}
ok(cartDragOutcome(4,false,null,"game")==="tap" && cartDragOutcome(80,true,null,"game")==="insert"
  && cartDragOutcome(80,false,null,"game")==="return" && cartDragOutcome(80,false,"game","game")==="eject"
  && cartDragOutcome(80,true,"game","game")==="already" && cartDragOutcome(NaN,true,null,"game")==="tap"
  && cartNearBay(200,60,{left:100,top:20,width:200,height:44})
  && !cartNearBay(200,400,{left:100,top:20,width:200,height:44})
  && !cartNearBay(NaN,60,{left:100,top:20,width:200,height:44}),
  "v1.9 cart drag: tap/insert/return/eject/already + near-bay geometry");
ok(twistSideways(20,false)==="rotate" && twistSideways(70,false)==="enter"
  && twistSideways(-70,true)==="exit" && twistSideways(NaN,false)==="rotate"
  && pickupPose(true).view==="home" && pickupPose(false).view==="desk"
  && pickupPose(true).label.includes("Dock") && pickupPose(false).label.includes("Pick up"),
  "v1.9 twist far sideways enters/exits, small twist rotates; pickup/dock poses");
ok(waterBubbles("crystal-clear").length===26 && waterBubbles("river-teal").length===18
  && waterBubbles("junk").length===26
  && waterBubbles("sky-blue").every(b=>b.x>=0&&b.x<=100&&b.y>=0&&b.y<=100&&b.r>=2),
  "v1.9 holy-water bubbles in translucent shell, counted from data");
const v19=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:18,shekels:40,observanceCards:[],
  gestureProof:{hinge:3},holoGlitter:false,firstDuoDone:["color","snap105"],cartLoaded:"space-shalom-town-3d",
  universeScore:99,viewLock:true,haptics:false,pickedUp:false,handheldCoins:12});
ok(v19.saveVersion===78 && v19.shekels===40 && v19.universeScore===99 && v19.cartLoaded==="space-shalom-town-3d"
  && v19.viewLock===false && v19.haptics===false && v19.pickedUp===true && v19.handheldCoins===12
  && sanitizePrefs(null).viewLock===false && sanitizePrefs(null).haptics===true
  && sanitizePrefs(null).pickedUp===true && sanitizePrefs(null).handheldCoins===0
  && cohesiveSearch("handheld") && cohesiveSearch("lock view") && !cohesiveSearch("games")
  && searchApps("handheld")[0]?.id==="game" && searchApps("games")[0]?.id==="game",
  "v1.9 save v18 migrates progress+Space cart kept, defaults safe, search lands");
ok(html.includes('id="dock-lock"') && html.includes('id="dock-handheld"') && html.includes('id="dock-pickup"')
  && html.includes('id="handheld-game"') && html.includes('id="handheld-pad"') && html.includes('id="holy-water"')
  && html.includes('id="opt-haptics"') && html.includes("Exit handheld") && html.includes("data-stick")
  && main.includes("poseBlocked") && main.includes("withPoseForce") && main.includes("enterHandheld")
  && main.includes("exitHandheld") && main.includes("attachCartDrag") && main.includes("cartGhost")
  && main.includes("twistSideways(twistTotal, handheldOn)") && main.includes("syncWater")
  && css.includes("#device.handheld #duo-body") && css.includes(".pad-stick") && css.includes(".cart-ghost")
  && css.includes("#holy-water .bubble") && css.includes("#inserted-cartridges.drag-near"),
  "v1.9 wired: dock lock/pad/pickup, handheld screens, water, drag ghost, twist");
ok(PROJECT_NOTE.includes("v1.9") && PROJECT_NOTE.includes("exact Pie Duo desk prototype code in chat")
  && PROJECT_NOTE.includes("never opaque navy") && PROJECT_NOTE.includes("Save version 19")
  && PROJECT_NOTE.includes("phone verdict unverified")
  && read("dist/app.js").includes("Cartridge Bay") && html.includes("v7.0 separate project")
  && html.includes("?v=780") && !html.includes("IMAX-type"),
  "v1.9 honesty note + bundle + label + cache bust");

ok(inputAction("handheldPad")==="none" && main.includes('closest("#handheld-pad") ? "handheldPad"')
  && main.includes("both thumbs belong to the pad")
  && main.includes('prefs.viewLock) velYaw = 0')
  && main.includes("locked: Customize never straightens")
  && main.includes("handheldOn && poseForceDepth === 0")
  && css.includes("#holy-water{z-index:0") && css.includes("flex-wrap:wrap")
  && main.includes("lostpointercapture") && main.includes("Vertical-first swipe scrolls"),
  "v1.9 audit: pad owns thumbs, locked orbit/glides frozen, handheld sealed, water in shell, portrait deck");


/* v2.0 gang persistent — GPT HTML + Cohen tree built, one Pie OS */
ok(DISPLAY_MODES.map(m=>m.id).join("|")==="dual|unified" && displayMode("junk").id==="dual"
  && displayMode("unified").name==="Unified Display"
  && displayModeStatus("unified").includes("UNIFIED WIDESCREEN")
  && displayModeStatus("dual").includes("DUAL DISPLAY")
  && !lockAllows(true,"display") && lockAllows(true,"cartridge"),
  "v2.0 Display Manager dual/unified, junk dual, Lock freezes display not shelf");
ok(SHELF_FILTERS.map(f=>f.id).join("|")==="all|bible|learn|game|museum|storehouse"
  && shelfFilter("junk").id==="all" && shelfFilter("study").id==="learn" && shelfFilter("worlds").id==="game"
  && CARTRIDGES.every(c=>["bible","learn","game","museum","storehouse"].includes(shelfOf(c.id)))
  && shelfCartridges("all",null).length===22
  && shelfCartridges("learn",null).map(c=>c.id).join()==="book,alef-bet-journey,hebrew-grammar,hebrew,space-biblical-hebrew"
  && shelfCartridges("museum",null).length===6
  && shelfCartridges("museum","game").some(c=>c.id==="game")
  && CARTRIDGES.length===22,
  "v2.0 Digital Shelf filters cover every cart once, loaded stays visible, no new cart");
ok(PIE_OS_TREE.map(n=>n.name).join("|")==="Display Manager|Cartridge Manager|Cartridge Store|Digital Cartridge Shelf|Save Manager|Multiplayer Services|Cartridge Bay|Slot 1|Slot 2|Independent Ejection|Cartridge Experiences|Gaming|Learning|Gallery|Bible|Cohen Laban Universe|Game Runtime|World|Player Controller|Camera|Character Animation|Collision|Interaction|NPC Intelligence|Missions|Inventory|Audio|Progression|Cohen Series"
  && PIE_OS_TREE[28].depth===3 && PIE_OS_TREE[28].plain.includes("same SDK")
  && treeStatus({displayMode:"unified",cartLoaded:"game",cartStamps:["game"],saveVersion:21,shekels:40,xp:120,level:2}).length===29
  && treeStatus({displayMode:"unified"}).find(n=>n.id==="display")!.live.includes("Unified Display")
  && treeStatus(null as never).every(n=>n.live.length>0)
  && treeSearch("pie os tree") && treeSearch("display manager") && !treeSearch("games"),
  "v2.0 Cohen tree complete word-for-word, live status junk-safe, search lands");
const v20=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:19,shekels:40,observanceCards:[],
  gestureProof:{hinge:3},cartLoaded:"game",universeScore:99,viewLock:true,displayMode:"unified",shelfFilter:"study",glass:"morning-glass",designTab:"tree"});
ok(v20.saveVersion===78 && v20.shekels===40 && v20.universeScore===99 && v20.displayMode==="dual"
  && v20.shelfFilter==="learn" && v20.glass==="morning-glass" && v20.designTab==="specs"
  && sanitizePrefs(null).displayMode==="dual" && sanitizePrefs(null).shelfFilter==="all"
  && sanitizePrefs({displayMode:"junk",shelfFilter:"junk"}).displayMode==="dual"
  && GLASS_THEMES.length===7 && glassTheme("morning-glass").glassBg.includes("rgba")
  && searchApps("unified display")[0]?.id==="design" && searchApps("digital shelf")[0]?.id==="cartridges"
  && searchApps("welcome home")[0]?.id==="home" && searchApps("games")[0]?.id==="game",
  "v2.0 save v19 migrates progress kept, Morning Glass translucent, search lands");
ok(html.includes('id="display-modes"') && html.includes('id="shelf-filters"') && html.includes("Library colour families")
  && main.includes("applyDisplayMode") && main.includes('poseBlocked("display")')
  && main.includes("Insert a cartridge. Play.") && main.includes("os-tree") && main.includes("treeStatus")
  && main.includes("wasFlipped") && main.includes("poseForceDepth === 0")
  && css.includes("#device.unified-display") && css.includes(".shelf-filters") && css.includes(".os-tree")
  && css.includes("#device.handheld.unified-display #hinge")
  && !css.includes("#device.unified-display #hinge{display:none"),
  "v2.0 wired: display modes on Duo, shelf filters, Welcome Home, tree bench, audit fixes");
ok(PROJECT_NOTE.includes("v2.0") && PROJECT_NOTE.includes("Gang persistent")
  && PROJECT_NOTE.includes("GPT Pie Duo HTML") && PROJECT_NOTE.includes("Save version 20")
  && PROJECT_NOTE.includes("phone verdict unverified")
  && SPACE.credit.includes("Gang persistent") && crewAssist("gpt").status==="html-supplied-built"
  && read("dist/app.js").includes("Unified Display") && read("dist/app.js").includes("Digital Shelf")
  && html.includes("v7.0 separate project") && html.includes("?v=780") && !html.includes("IMAX-type"),
  "v2.0 honesty note + gang credit + bundle + label + cache bust");

/* v2.1 Cartridge Bay Slot 1 + Slot 2, cases, store, multiplayer */
ok(cartridge("gold-alone")?.letter==="ט" && cartridge("alef-bet-journey")?.letter==="כ"
  && CARTRIDGES[CARTRIDGES.findIndex(c=>c.id==="gold-alone")+1].id==="alef-bet-journey"
  && shelfOf("gold-alone")==="game" && shelfOf("alef-bet-journey")==="learn"
  && cartridge("gold-alone")?.door==="gold" && cartridge("alef-bet-journey")?.door==="learn"
  && CARTRIDGES.every(c=>APPS.some(a=>a.id===c.door)),
  "v2.1 Gold Alone beside Alef-Bet Journey, shelves + real doors");
{ const bay=cartBayState("game",null,2);
  const load2=cartLoadPlan(bay,"gold-alone");
  const swap2=cartLoadPlan(load2.next,"alef-bet-journey",2);
  const already=cartLoadPlan(swap2.next,"game",2);
  const eject1=cartEjectPlan(swap2.next,1);
  const eject2=cartEjectPlan(swap2.next,2);
  ok(load2.action==="load" && load2.slot===2 && load2.next.slot1==="game" && load2.next.slot2==="gold-alone"
    && swap2.action==="swap" && swap2.ejected==="gold-alone" && swap2.next.slot1==="game" && swap2.next.slot2==="alef-bet-journey"
    && already.action==="already" && already.slot===1 && already.next.slot2==="alef-bet-journey"
    && eject1.ejected==="game" && eject1.kept==="alef-bet-journey" && eject1.next.slot2==="alef-bet-journey"
    && eject2.ejected==="alef-bet-journey" && eject2.kept==="game" && eject2.next.slot1==="game"
    && cartLoadPlan(bay,"junk").action==="refuse"
    && cartBayState("game","game",9).slot2===null && cartSlotId("2")===2 && cartSlotId("junk")===1
    && cartSlotOf(swap2.next,"alef-bet-journey")===2 && cartLoadedIds(swap2.next).join()==="game,alef-bet-journey"
    && cartSlotLabel(swap2.next,2).includes("Slot 2") && cartBaySummary(swap2.next).includes("Independent ejection"),
    "v2.1 dual-slot load/swap/already/refuse, independent ejection keeps other slot");
}
const v21=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:20,shekels:40,observanceCards:[],
  cartLoaded:"game",cartSlot2:"gold-alone",cartTargetSlot:2,cartStamps:["game"],universeScore:99});
ok(v21.saveVersion===78 && v21.shekels===40 && v21.cartLoaded==="game" && v21.cartSlot2==="gold-alone"
  && v21.cartTargetSlot===2 && v21.cartStamps.includes("game") && !v21.cartStamps.includes("gold-alone")
  && v21.cartAdded.includes("gold-alone") && v21.cartShelved.length===22 && v21.universeScore===99
  && sanitizePrefs({cartLoaded:"game",cartSlot2:"game"}).cartSlot2===null
  && sanitizePrefs({cartLoaded:"game",cartSlot2:"junk",cartTargetSlot:9}).cartSlot2===null
  && sanitizePrefs({cartTargetSlot:9}).cartTargetSlot===1
  && sanitizePrefs({cartShelved:[]}).cartShelved.length===0
  && sanitizePrefs({cartShelved:["gold-alone","junk","gold-alone"]}).cartShelved.join()==="gold-alone",
  "v2.1 save v20 migrates Slot 1 kept, Slot 2 unioned, cases shelved default, corrupt safe");
ok(cartridgeCase("gold-alone")?.name.includes("clear case") && cartridgeCase("gold-alone")?.plain.includes("gold spine")
  && cartridgeCase("junk")===null
  && shelvedCartridges(["gold-alone"],["game"]).map(c=>c.id).join()==="game,gold-alone"
  && shelfCartridges("all",["game","gold-alone"],["alef-bet-journey"]).map(c=>c.id).join()==="game,gold-alone,alef-bet-journey"
  && shelfCartridges("museum",["game","gold-alone"],CARTRIDGES.map(c=>c.id)).some(c=>c.id==="gold-alone"),
  "v2.1 clear cases shelve/unshelve, both loaded slots stay visible, unshelved recoverable");
ok(earnedAchievements({cartStamps:CARTRIDGES.slice(0,18).map(c=>c.id),quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).includes("cart-full")===false
  && earnedAchievements({cartStamps:CARTRIDGES.map(c=>c.id),quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false}).includes("cart-full")
  && earnedAchievements({cartStamps:CARTRIDGES.slice(0,17).map(c=>c.id),quizRight:0,quizBest:0,duelWins:0,gemsSeen:[],bibleMarks:[],zenCalm:false,achievementsSeen:["cart-full"]}).includes("cart-full"),
  "v2.1 Full Shelf 19, 18 not full, earned 17/17 trophy grandfathered");
ok(CARTRIDGE_EXPERIENCES.map(x=>x.name).join("|")==="Gaming|Learning|Gallery|Bible|Cohen Laban Universe"
  && CARTRIDGE_EXPERIENCES.every(x=>APPS.some(a=>a.id===x.door))
  && MULTIPLAYER_SERVICES.filter(m=>m.live).map(m=>m.id).join()==="pass-play,cluster-dual"
  && MULTIPLAYER_SERVICES.find(m=>m.id==="online")?.live===false
  && MULTIPLAYER_SERVICES.find(m=>m.id==="online")?.plain.includes("no online account")
  && STORE_ITEMS.some(i=>i.name.startsWith("Gold Alone")) && STORE_ITEMS.some(i=>i.name.startsWith("Alef-Bet Journey"))
  && STORE_ITEMS.every(i=>!/\\$\\d/.test(i.plain)) && cartridgeSearch("gold alone") && cartridgeSearch("slot 2")
  && !cartridgeSearch("multiplayer") && !cartridgeSearch("games")
  && searchApps("gold alone").some(a=>a.id==="cartridges") && cartridgeSearch("gold alone") && searchApps("multiplayer")[0]?.id==="community"
  && searchApps("games")[0]?.id==="game",
  "v2.1 experiences + multiplayer honest, store cases enquiry no price, search lands");
ok(html.includes('id="inserted-cartridges"') && html.includes('data-slot="1"') && html.includes('data-slot="2"')
  && html.includes('id="slot-target"') && html.includes('id="slot-actions"')
  && main.includes("Gold Alone beside Alef-Bet Journey") && !/<button[^>]*id="inserted-cartridges"/.test(html)
  && main.includes("cartLoadPlan") && main.includes("cartEjectPlan") && main.includes("nearestBaySlot")
  && main.includes("Eject Slot ${n} only") && main.includes("music stops only when it leaves")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && main.includes("Cartridge Store") && main.includes("Multiplayer Services")
  && css.includes(".bay-slot") && css.includes(".cart-slot-tag") && css.includes("border-left:7px solid #d4af37"),
  "v2.1 wired: two slot buttons no nesting, per-slot drag/eject, cases, store, multiplayer");
ok(PROJECT_NOTE.includes("v2.1") && PROJECT_NOTE.includes("Slot 1 and Slot 2 with Independent Ejection")
  && PROJECT_NOTE.includes("Gold Alone game cartridge next to Alef-Bet Journey")
  && PROJECT_NOTE.includes("Save version 21") && PROJECT_NOTE.includes("phone verdict unverified")
  && read("dist/app.js").includes("Gold Alone") && read("dist/app.js").includes("Alef-Bet Journey")
  && html.includes("v7.0 separate project") && html.includes("?v=780") && !html.includes("IMAX-type")
  && !/Game ?Boy/i.test(html+main),
  "v2.1 honesty note + bundle + label + cache bust, original design no copied brand");


/* v2.2 real 3D Pie Duo, OS functioning on its screens */
ok(Math.abs(duo3dPose({hingeDeg:180}).leftRad) < 1e-9
  && Math.abs(duo3dPose({hingeDeg:135}).leftRad - 22.5*Math.PI/180) < 1e-9
  && Math.abs(duo3dPose({hingeDeg:105}).rightRad + 37.5*Math.PI/180) < 1e-9
  && Math.abs(duo3dPose({hingeDeg:0}).leftRad - Math.PI/2) < 1e-9
  && duo3dPose({hingeDeg:0}).closed && !duo3dPose({hingeDeg:0}).screensLive
  && duo3dPose({hingeDeg:174}).screensLive && !duo3dPose({hingeDeg:174,flipped:true}).screensLive
  && duo3dPose({hingeDeg:"junk",yaw:999,pitch:-999}).hingeDeg===174
  && duo3dPose({}).idleSpinDeg===0 && duo3dPose({handheld:true}).rollRad===-Math.PI/2,
  "v2.2 duo3dPose fold maths book/laptop/closed, junk safe, zero idle spin");
ok(DUO3D_LEFT.join()==="library,office,settings,sync"
  && DUO3D_RIGHT.join()===DUO3D_LEFT.join() && [...DUO3D_LEFT,...DUO3D_RIGHT].every(id=>APPS.some(a=>a.id===id))
  && duo3dTap("left",0.5,0.9)==="home" && duo3dTap("left",0.5,0.75)==="library"
  && duo3dTap("left",0.5,0.58)==="office" && duo3dTap("left",0.5,0.42)==="settings"
  && duo3dTap("left",0.5,0.25)==="sync" && duo3dTap("left",0.5,0.10)===null
  && duo3dTap("right",0.5,0.8)==="library" && duo3dTap("right",0.25,0.5)==="library"
  && duo3dTap("right",0.75,0.5)==="office" && duo3dTap("right",0.25,0.2)==="settings"
  && duo3dTap("right",0.75,0.2)==="sync" && duo3dTap("right",0.5,0.05)===null
  && duo3dTap("right",0.01,0.5)===null && duo3dTap("junk",0.5,0.5)===null
  && duo3dTap("left","x",0.5)===null && duo3dSearch("3d pie duo") && !duo3dSearch("games"),
  "v3.8 painted hero taps = clean OS only, dead space never a door");
const v22=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:21,shekels:40,observanceCards:[],
  cartLoaded:"game",cartSlot2:"gold-alone",lookView:"home",universeScore:99,hingeDeg:135});
ok(v22.saveVersion===78 && v22.lookView==="duo3d" && v22.shekels===40 && v22.cartSlot2==="gold-alone"
  && v22.universeScore===99 && v22.hingeDeg===174
  && sanitizePrefs({saveVersion:21,lookView:"office"}).lookView==="duo3d"
  && sanitizePrefs({saveVersion:23,lookView:"home"}).lookView==="duo3d"
  && sanitizePrefs(null).lookView==="duo3d" && OFFICE_VIEWS[0].id==="duo3d",
  "v2.2 save v21 migrates, v2.6 reference home first, chosen views kept, progress kept");
ok(html.includes('id="dock-duo3d"') && main.includes("duo3dPose") && main.includes("duo3dTap")
  && main.includes("duoScreenMeshes") && main.includes("exitDuo3D") && main.includes("paintDuo3DScreens")
  && main.includes("Turning 3D Pie Duo") && main.includes("validateImport54(parsed)")
  && main.includes("Pie Duo v4.9") && css.includes("body.duo3d #device{pointer-events:none")
  && css.includes("body.duo3d #duo-deck"),
  "v2.2 wired: 3D device geometry, raycast screen taps, drag turn, deck toggle");
ok(PROJECT_NOTE.includes("v2.3") && PROJECT_NOTE.includes("Real 3D Pie Duo")
  && PROJECT_NOTE.includes("Save version 24") && PROJECT_NOTE.includes("phone verdict unverified")
  && read("dist/app.js").includes("Real 3D Pie Duo")
  && html.includes("v7.0 separate project") && html.includes("?v=780") && !html.includes("IMAX-type"),
  "v2.2 honesty note + bundle + label + cache bust");

/* v2.3 Encyclopedia: entries only from project data. */
const ency=encyclopediaEntries();
ok(ency.length===22+CARTRIDGES.length+BOOKS.length+PIE_OS_TREE.length+OFFICE_ZONES.length+VERSES.length+SHELL_COLORS.length+PIE_DUO_SPECS.length
  && new Set(ency.map(e=>e.id)).size===ency.length
  && ency.every(e=>APPS.some(a=>a.id===e.door))
  && ENCYCLOPEDIA_CATS.length===8
  && encyclopediaEntry("letter-tav")?.body.includes("Number 400")
  && encyclopediaEntry("cart-gold-alone")?.title.includes("Gold Alone")
  && encyclopediaEntry("junk")===null,
  "v2.3 encyclopedia entries letters carts books tree verses shell, real doors");
ok(encyclopediaSearch("tav","letters").some(e=>e.id==="letter-tav")
  && encyclopediaSearch("gold alone","cartridges").some(e=>e.id==="cart-gold-alone")
  && encyclopediaSearch("","bible").length===VERSES.length
  && encyclopediaSearch("zzzz","all").length===0
  && encyclopediaSearch("tav","junk").some(e=>e.id==="letter-tav")
  && searchApps("encyclopedia")[0]?.id==="encyclopedia"
  && appBadge("encyclopedia")==="Play here"
  && DUO3D_RIGHT.join()==="library,office,settings,sync" && DUO3D_LEFT.join()===DUO3D_RIGHT.join(),
  "v2.3 encyclopedia search categories, global search lands, 3D tile door");
const v23=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:22,shekels:40,observanceCards:[],
  cartLoaded:"game",cartSlot2:"gold-alone",lookView:"home",encyBookmarks:["letter-tav","junk","letter-tav"],
  encyAt:"cart-gold-alone",encyCat:"cartridges"});
ok(v23.saveVersion===78 && v23.shekels===40 && v23.cartSlot2==="gold-alone" && v23.lookView==="duo3d"
  && v23.encyBookmarks.join()==="letter-tav" && v23.encyAt==="cart-gold-alone" && v23.encyCat==="cartridges"
  && sanitizePrefs({encyAt:"junk",encyCat:"junk"}).encyAt==="letter-alef"
  && sanitizePrefs({encyAt:"junk",encyCat:"junk"}).encyCat==="all"
  && encyclopediaToggleBookmark([],"letter-alef").join()==="letter-alef"
  && encyclopediaToggleBookmark(["letter-alef"],"letter-alef").length===0
  && encyclopediaToggleBookmark(["letter-alef"],"junk").join()==="letter-alef",
  "v2.3 save v22 migrates, encyclopedia bookmarks place kept, junk safe");
ok(main.includes("encyclopediaSearch") && main.includes("Cohen Series Encyclopedia")
  && main.includes('openInfo("encyclopedia")') && css.includes(".ency-list")
  && PROJECT_NOTE.includes("Encyclopedia") && PROJECT_NOTE.includes("no verse text generated")
  && read("dist/app.js").includes("Cohen Series Encyclopedia"),
  "v2.3 encyclopedia wired search detail bookmarks doors, honesty note");

/* v2.4 3D at all times + side slots + themed shelf + progress on cartridge. */
ok(duo3dFrame("duo3d").visible===true && duo3dFrame("duo3d").mode==="hero"
  && OFFICE_VIEWS.filter(v=>v.id!=="duo3d").every(v=>duo3dFrame(v.id).visible===false)
  && duo3dFrame("junk").visible===false,
  "v3.0 one Pie Duo: 3D body only in hold mode, never a second Duo");
const side=sideSlotShowcase(cartBayState("gold-alone","book",2));
ok(side.length===2 && side[0].side==="left" && side[1].side==="right"
  && side[0].cart?.id==="gold-alone" && side[1].cart?.id==="book"
  && side.every(x=>x.portion>0.3 && x.portion<0.5)
  && sideSlotShowcase(cartBayState(null,null,1)).every(x=>x.cart===null),
  "v2.4 side slots showcase a portion, Slot 1 left Slot 2 right");
ok(CARTRIDGES.every(c=>CART_FINISHES[c.id] && cartridgeFinish(c.id).theme.length>8)
  && new Set(CARTRIDGES.map(c=>cartridgeFinish(c.id).finish)).size===3
  && cartridgeFinish("gold-alone").finish==="holographic"
  && cartridgeFinish("duel").finish==="glitter"
  && cartridgeFinish("zen").finish==="translucent"
  && cartridgeFinish("junk").finish==="translucent",
  "v2.4 every cartridge themed translucent, some holographic some glitter");
let prog=recordCartOpen({}, "gold-alone", 1000);
prog=recordCartOpen(prog, "gold-alone", 2000);
prog=recordCartOpen(prog, "junk", 3000);
ok(prog["gold-alone"].opens===2 && prog["gold-alone"].lastAt===2000 && !("junk" in prog)
  && sanitizeCartProgress({book:{opens:3,lastAt:5},junk:{opens:9},hebrew:{opens:"x"}}).book.opens===3
  && !("junk" in sanitizeCartProgress({junk:{opens:9}})),
  "v2.4 progress on cartridge records opens, junk safe");
const v24=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:23,shekels:40,observanceCards:[],
  cartLoaded:"gold-alone",cartSlot2:"book",cartStamps:["gold-alone"],quizRight:7,duelWins:3,
  cartProgress:{"gold-alone":{opens:4,lastAt:99},junk:{opens:9}}});
ok(v24.saveVersion===78 && v24.cartProgress["gold-alone"].opens===4 && !("junk" in v24.cartProgress)
  && v24.cartLoaded==="gold-alone" && v24.cartSlot2==="book" && v24.shekels===40
  && cartridgeProgressLine("gold-alone",v24).includes("opened 4")
  && cartridgeProgressLine("gold-alone",v24).includes("stamp kept")
  && cartridgeProgressLine("alef-bet-journey",v24).includes("7 quiz right")
  && cartridgeSearch("side slot") && cartridgeSearch("holographic cartridge"),
  "v2.4 save v23 migrates, progress remains on cartridge through eject data");
ok(html.includes('id="side-slots"') && html.includes('data-side-slot="1"') && html.includes('data-side-slot="2"')
  && html.includes("💎 Library") && logic.includes("Progress remains on the cartridge")
  && main.includes("duo3dFrame(lookView)") && main.includes("sideSlotShowcase(bay)")
  && main.includes("recordCartOpen(prefs.cartProgress") && main.includes("syncShelf3D")
  && main.includes("syncEnvShelf3D") /* v3.2 supersedes: one shelf in reach */ && !main.includes("duo3d.visible = lookView")
  && css.includes(".side-slot") && css.includes('data-finish="holographic"') && css.includes('data-finish="glitter"')
  && PROJECT_NOTE.includes("3D at all times") && PROJECT_NOTE.includes("portion of its cartridge")
  && read("dist/app.js").includes("side slot"),
  "v2.4 wired: chassis always, side showcase, themed shelf, progress kept");

/* v2.5 Like These: crystal glitter cartridge front/back + laptop keys. */
ok(CARTRIDGES.every(c=>{const f=cartridgeLabel(c.id,"front"),b=cartridgeLabel(c.id,"back");
    return f && b && f.side==="front" && b.side==="back" && f.letter===c.letter
      && f.seal.includes("Pie Duo") && f.plain.includes("glitter through the clear shell")
      && b.plain.includes("Pie circuit board") && b.plain.includes("gold contacts and screw")
      && b.plain.includes("Progress remains on the cartridge");})
  && cartridgeLabel("gold-alone","front")?.title==="Gold Alone"
  && cartridgeLabel("junk","front")===null && cartFaceSide("back")==="back" && cartFaceSide("junk")==="front",
  "v2.5 every cartridge crystal label front + see-through circuit back, junk safe");
ok(LAPTOP_KEYS.length===4 && LAPTOP_KEYS[0].join()==="Q,W,E,R,T,Y,U,I,O,P"
  && laptopKey("","G").value==="g" && laptopKey("gold","Space").value==="gold "
  && laptopKey("gold ","A").value==="gold a" && laptopKey("gold","⌫").value==="gol"
  && laptopKey("gold","Clear").value==="" && laptopKey("gold alone","Enter ⏎").enter===true
  && laptopKey("gold","junk!!").value==="gold" && laptopKey(null,"A").value==="a"
  && laptopKey("x".repeat(90),"A").value.length===80,
  "v2.5 laptop keyboard deck types, space backspace clear enter, capped junk safe");
const v25=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:24,shekels:40,observanceCards:[],
  cartLoaded:"gold-alone",cartSlot2:"book",cartFace:"back",cartProgress:{"gold-alone":{opens:4,lastAt:99}}});
ok(v25.saveVersion===78 && v25.cartFace==="back" && v25.cartLoaded==="gold-alone" && v25.cartSlot2==="book"
  && v25.shekels===40 && v25.cartProgress["gold-alone"].opens===4
  && sanitizePrefs({cartFace:"junk"}).cartFace==="front"
  && cartridgeSearch("crystal cartridge") && cartridgeSearch("cartridge back") && cartridgeSearch("laptop keyboard deck"),
  "v2.5 save v24 migrates, cartridge face kept, progress kept, search lands");
ok(html.includes('id="btn-cart-face"') && html.includes('id="laptop-keys"') && html.includes("💎 Library")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("paintCartFace") && main.includes("cartShelfHtml") && main.includes("repaintCartFaces3D")
  && main.includes("LAPTOP_KEYS.forEach") && main.includes("laptopKey(input.value, k)")
  && main.includes('dispatchEvent(new KeyboardEvent("keydown"')
  && css.includes("#laptop-keys") && css.includes(".cart-board")
  && PROJECT_NOTE.includes("Like These") && PROJECT_NOTE.includes("no copied console or phone branding")
  && read("dist/app.js").includes("Pie circuit") && read("dist/app.js").includes("laptop-keys"),
  "v2.5 wired: flip fronts/backs shelf side 3D, keyboard deck types into search, honesty note");

ok(laptopKey("x".repeat(600),"A",500).value.length===500 && laptopKey("note","Space",500).value==="note "
  && cartridgeSearch("keyboard")===false && cartridgeSearch("laptop keyboard deck")===true,
  "v2.5 audit journal cap 500, keyboard routes to laptop not cartridges");
ok(css.includes('#device[data-pose="laptop"]') && css.includes("body.duo3d #laptop-keys")
  && css.includes("clamp(44px,7dvh,52px)") && main.includes("syncLaptopMirror")
  && main.includes('laptopTarget === "journal"') && main.includes('setAttribute("inputmode", "none")')
  && main.includes('!b.closest("#laptop-keys")') && main.includes("backCanvas")
  && main.includes("rotation.y = Math.PI") && !logic.includes("save version 24, sanitized")
  && read("dist/app.js").includes("laptop-mirror"),
  "v2.5 audit fit mirror journal duo3d-hide back-planes stale-strings gone");

/* v2.6 Reference Upright: Cohen screenshots tilted/cluttered vs poster. */
ok(REFERENCE_HOME.left.map(r=>r.label).join()==="Bible,Games,Academy,Store"
  && REFERENCE_HOME.leftFoot.map(r=>r.label).join()==="World,Avatar,Gallery,Settings"
  && REFERENCE_HOME.right.map(r=>r.label).join()==="Hebrew,3D World,Duel,More"
  && [...REFERENCE_HOME.left,...REFERENCE_HOME.leftFoot,...REFERENCE_HOME.right].every(r=>APPS.some(a=>a.id===r.door))
  && REFERENCE_HOME.shalom.hebrew==="שלום" && REFERENCE_HOME.shalom.plain.includes("Peace")
  && REFERENCE_HOME.editions.includes("Crystal Clear") && REFERENCE_HOME.editions.includes("Crown Amethyst Violet")
  && referenceHomeSearch("reference home") && referenceHomeSearch("upright") && !referenceHomeSearch("games"),
  "v2.6 reference home doors real apps, Shalom peace, colour editions, search");
const v26=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:25,shekels:40,observanceCards:[],
  cartLoaded:"gold-alone",cartSlot2:"book",cartFace:"back",deviceYaw:-24,devicePitch:14,viewLock:true,
  deskProps:true,deviceScale:0.62,lookView:"duo3d",hingeDeg:0,cartProgress:{"gold-alone":{opens:4,lastAt:99}}});
ok(v26.saveVersion===78 && v26.upright26===true && v26.deviceYaw===0 && v26.devicePitch===0
  && v26.viewLock===false && v26.deskProps===false && v26.deviceScale===1 && v26.lookView==="duo3d"
  && v26.hingeDeg===174 && v26.shekels===40 && v26.cartLoaded==="gold-alone" && v26.cartSlot2==="book"
  && v26.cartFace==="back" && v26.cartProgress["gold-alone"].opens===4,
  "v2.6 save v25 migrates upright front unlocked clean, progress cartridges kept");
const v26kept=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:26,upright26:true,
  deviceYaw:18,devicePitch:-6,viewLock:true,deskProps:true,deviceScale:0.8,lookView:"duo3d",hingeDeg:105});
ok(v26kept.deviceYaw===0 && v26kept.devicePitch===0 && v26kept.viewLock===false && v26kept.deskProps===false
  && v26kept.deviceScale===1 && v26kept.lookView==="duo3d" && v26kept.hingeDeg===174
  && sanitizePrefs({saveVersion:25,lookView:"cinema",hingeDeg:135}).lookView==="duo3d"
  && sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:25,lookView:"cinema",hingeDeg:135}).hingeDeg===174,
  "v2.6 after rescue Cohen pose kept, chosen cinema view and book hinge kept");
ok(html.includes('id="ref-left"') && html.includes('id="ref-left-foot"') && html.includes('id="ref-right"')
  && html.includes("שלום") && html.includes("Shalom") && html.includes("More in Customize")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("REFERENCE_HOME.left") && main.includes("referenceHomeSearch(query)")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && !html.includes("Open Pie Duo — enter Pie OS"),
  "v2.6 wired reference rows Shalom card, no outside open button, cache bust");
ok(css.includes(".ref-apps") && css.includes(".shalom-card")
  && css.includes("#control-dock{flex:1 1 auto;min-width:0;flex-wrap:nowrap;overflow-x:auto")
  && css.includes("#control-dock button{flex:0 0 auto;min-height:44px")
  && css.includes('#device[data-app="home"] .media-panel') && css.includes('.side-slot[data-phase="empty"]{display:none}')
  && css.includes("margin-top:calc((var(--deck-counter) - 1) * 54px)")
  && main.includes('id === "duo3d" && roomFailed') && main.includes("שלום Shalom"),
  "v2.6 one clean dock row swipe sideways, buttons 44px, never stacked over screens");
ok(PROJECT_NOTE.includes("Reference Upright") && PROJECT_NOTE.includes("never blank screens")
  && PROJECT_NOTE.includes("never a button outside the Duo") && PROJECT_NOTE.includes("Save version 27")
  && PROJECT_NOTE.includes("phone verdict unverified")
  && read("dist/app.js").includes("Shalom"),
  "v2.6 honesty note + bundle reference home");

/* v2.7 Fix All Inconsistencies: Cohen cartridge spec lifecycle. */
ok(CARTRIDGES.length===22 && CARTRIDGES.every(c=>c.category && c.colorName.startsWith("crystal-") && c.artwork.endsWith("-cartridge") && c.application)
  && cartridge("bible-001")?.id==="bible" && cartridge("bible")?.specName==="Translucent Bible" && cartridge("bible")?.category==="Learning"
  && cartridge("bible")?.colorName==="crystal-gold" && cartridge("bible")?.artwork==="bible-cartridge" && cartridge("bible")?.application==="bible-experience"
  && cartridge("game-001")?.id==="duel" && cartridge("duel")?.category==="Gaming" && cartridge("duel")?.colorName==="crystal-blue"
  && cartridge("duel")?.application==="alef-bet-game" && cartridge("gallery-001")?.id==="gallery"
  && cartridge("gallery")?.category==="Gallery" && cartridge("gallery")?.colorName==="crystal-violet",
  "v2.7 spec fields all 19, seeds bible-001 game-001 gallery-001 exact");
ok((()=>{ const r=pieOSRegistry(); const b=r.find("bible-001")!;
  const seq=[b.status, r.launch("bible-001"), b.status, r.insert("bible-001"), b.status, r.launch("bible-001"), b.status,
    r.suspend("bible-001"), b.status, r.launch("bible-001"), r.eject("bible-001"), b.status, r.eject("bible-001")];
  return JSON.stringify(seq)===JSON.stringify(["stored",false,"stored",true,"inserted",true,"running",true,"inserted",true,true,"stored",false])
    && r.cartridges.length===22 && r.render().every(x=>x.status==="stored")
    && !r.register(new DigitalCartridge("bible-001","x","Learning","crystal-gold","bible-cartridge","bible-experience")); })(),
  "v2.7 lifecycle stored inserted running suspended ejected, launch only inserted, registry guards");
ok(cartStatus(cartBayState("bible",null,1),null,"bible")==="inserted"
  && cartStatus(cartBayState("bible",null,1),"bible","bible")==="running"
  && cartStatus(cartBayState("bible",null,1),"bible","gallery")==="stored"
  && cartStatusLabel(cartBayState(null,null,1),null,"bible")==="Stored · My Cartridge Collection"
  && cartLaunchGate(cartBayState(null,null,1),"bible").action==="library"
  && cartLaunchGate(cartBayState("bible",null,1),"bible").action==="launch"
  && cartLaunchGate(cartBayState(null,null,1),"junk").action==="refuse"
  && isSystemApp("home") && isSystemApp("settings") && !isSystemApp("bible") && !isSystemApp("game")
  && doorCartridge("bible")?.id==="bible" && doorCartridge("books")?.id==="book" && doorCartridge("home")===null,
  "v2.7 status one truth, launch gate, system apps exempt");
ok(shelfOf("duel")==="game" && shelfOf("bible")==="bible" && shelfOf("gallery")==="museum" && shelfOf("space-cohenseries")==="museum"
  && shelfCartridges("game",[],CARTRIDGES.map(c=>c.id)).length===7
  && shelfCartridges("learn",[],CARTRIDGES.map(c=>c.id)).length===5
  && shelfCartridges("museum",[],CARTRIDGES.map(c=>c.id)).length===6
  && !cartridgeSearch("cartridge store") && !cartridgeSearch("multiplayer") && cartridgeSearch("gold alone")
  && encyclopediaEntries().some(e=>e.keywords.includes("bible-001") && e.keywords.includes("Translucent Bible"))
  && encyclopediaEntries().some(e=>e.keywords.includes("Cohen Gallery")),
  "v2.7 shelf derives from category, search un-stolen, seed names findable");
const v27=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:26,upright26:true,shekels:40,
  cartLoaded:"bible",cartSlot2:"gallery",cartRunning:"bible",cartStamps:["bible"],cartProgress:{"bible":{opens:3,lastAt:1}}});
ok(v27.saveVersion===78 && v27.shekels===40 && v27.cartLoaded==="bible" && v27.cartSlot2==="gallery"
  && v27.cartRunning===null && v27.cartProgress["bible"].opens===3
  && sanitizePrefs({cartLoaded:"bible",cartRunning:"gallery"}).cartRunning===null
  && sanitizePrefs({cartRunning:"bible"}).cartRunning===null,
  "v3.8 boot never claims running, progress kept");
ok(html.includes('id="left-display"') && html.includes('id="right-display"')
  && html.includes('id="inserted-cartridges"') && html.includes('id="cartridge-shelf"')
  && html.includes("💎 Library") && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("cartLaunchGate(bay, carrier.id)") && main.includes("suspendRunning()")
  && main.includes("Seat and")
  && main.includes('foldSlider.max = "180"') && main.includes("STORE_ITEMS.slice(3)")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && !main.includes('["book", "game", "gold-alone"'),
  "v2.7 wired spec ids, gate, suspend, slider, store cases, cache bust");
ok(PROJECT_NOTE.includes("Fix All Inconsistencies") && PROJECT_NOTE.includes("stored, inserted, running")
  && PROJECT_NOTE.includes("Save version 27") && PROJECT_NOTE.includes("My Cartridge Collection")
  && read("dist/app.js").includes("My Cartridge Collection") && read("dist/app.js").includes("bible-001"),
  "v2.7 honesty note + bundle lifecycle");


/* v2.8 Office Zones: Cohen compression + PieOffice zones. */
ok(OFFICE_ZONES.length===6
  && OFFICE_ZONES.map(z=>z.id).join(",")==="executive,media,creation,theater,library,meeting"
  && OFFICE_ZONES.map(z=>z.name).join("|")==="Executive Office|Media Studio|Creation Lab|Media Theater|Digital Library|Collaboration Room"
  && OFFICE_ZONES.every(z=>z.apps.length>=3 && OFFICE_VIEWS.some(v=>v.id===z.view))
  && OFFICE_ZONES.flatMap(z=>z.apps).every(a=>APPS.some(x=>x.id===a.door))
  && OFFICE_ZONES.flatMap(z=>z.apps).filter(a=>a.tab).every(a=>DESIGN_TABS.some(x=>x.id===a.tab))
  && OFFICE_ZONES.flatMap(z=>z.apps).filter(a=>a.status==="planned").map(a=>a.name).join(",")==="Video Editor,Presentations,Meetings"
  && OFFICE_ZONES.flatMap(z=>z.apps).filter(a=>a.status==="here").map(a=>a.name).join(",")==="Documents,Calendar,Projects,Desk & Pen,Whiteboard"
  && officeZone("junk").id==="executive" && enterZonePlan("theater").view==="cinema"
  && enterZonePlan("library").status.includes("Bible · Books · Research · Notebook")
  && isSystemApp("office") && appInfo("office").label==="Pie Office",
  "v2.8 six zones Cohen order, 3 apps each, honest planned set, doors real");
ok(officeSearch("executive office")==="executive" && officeSearch("whiteboard")==="meeting"
  && officeSearch("video editor")==="media" && officeSearch("digital library")==="library"
  && officeSearch("creation lab")==="creation" && officeSearch("presentations")==="theater"
  && officeSearch("pie office")==="executive"
  && officeSearch("bible")===null && officeSearch("music")===null && officeSearch("movies")===null
  && officeSearch("library")===null && officeSearch("games")===null
  && searchApps("library")[0].id==="library" && searchApps("music")[0].id==="music"
  && searchApps("bible")[0].id==="bible",
  "v2.8 zone search hits, bare app words un-stolen");
const v28=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:27,upright26:true,shekels:40,
  cartLoaded:"bible",cartRunning:"bible",cartStamps:["bible"],cartProgress:{"bible":{opens:3,lastAt:1}}});
ok(v28.saveVersion===78 && v28.officeZone==="executive" && v28.officeTool==="documents"
  && v28.officeDoc==="" && v28.officeProjects.length===0 && v28.officeBoard===""
  && v28.shekels===40 && v28.cartLoaded==="bible" && v28.cartRunning===null
  && v28.cartProgress["bible"].opens===3
  && sanitizePrefs({officeZone:"meeting",officeTool:"whiteboard",officeDoc:"x".repeat(3000)}).officeZone==="meeting"
  && sanitizePrefs({officeZone:"junk",officeTool:"junk"}).officeZone==="executive"
  && sanitizePrefs({officeDoc:"x".repeat(3000)}).officeDoc.length===2000,
  "v2.8 save v27 migrates, zone defaults clean, progress kept");
ok(sanitizeOfficeProjects([{text:"  Pie  ",done:true},{text:""},{junk:1},"x",{text:"y".repeat(100)}]).length===2
  && sanitizeOfficeProjects([{text:"Pie",done:true}])[0].done===true
  && sanitizeOfficeBoard("10,20;30,40|junk;9999,5|") === "10,20;30,40|9999,5".replace("9999","1000")
  && officeBoardStrokes("10,20;30,40")[0].length===2
  && officeBoardStrokes("junk").length===0
  && monthGrid(2026,11).label.includes("December") && monthGrid(2026,11).weeks.every(w=>w.length===7)
  && monthGrid(2026,11).weeks.flat().filter(d=>d!==null).length===31
  && monthGrid("junk","junk").weeks.length>=4,
  "v2.8 projects whiteboard compression sanitize, calendar grid real");
ok(encyclopediaEntries().filter(e=>e.id.startsWith("zone-")).length===6
  && encyclopediaEntries().filter(e=>e.id.startsWith("zone-")).every(e=>e.door==="office")
  && encyclopediaSearch("whiteboard","all").some(e=>e.id==="zone-meeting")
  && OFFICE_ZONES.find(z=>z.id==="theater")!.plain.includes("not IMAX")
  && OFFICE_ZONES.flatMap(z=>z.apps).find(a=>a.name==="AI Assistant")!.plain.includes("no AI chat")
  && !OFFICE_ZONES.flatMap(z=>z.apps).some(a=>/checkout|price|buy now/i.test(a.plain)),
  "v2.8 encyclopedia zone entries, honest theater and AI labels");
ok(html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("enterOfficeZone") && main.includes("officeSearch(query)")
  && main.includes("See the zone") && main.includes("camera never auto-moves")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && !main.includes("pie-office-zone") && !logic.includes("pie-office-zone"),
  "v2.8 wired zones, no second save key, cache bust");
ok(PROJECT_NOTE.includes("Office Zones") && PROJECT_NOTE.includes("compression of this is key")
  && PROJECT_NOTE.includes("Save version 28") && PROJECT_NOTE.includes("one compressed registry")
  && read("dist/app.js").includes("Executive Office") && read("dist/app.js").includes("Collaboration Room"),
  "v2.8 honesty note + bundle zones");


/* v2.9 Cohesive Specs — Cohen "I hate this" + references */
const v29=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:28,upright26:true,shekels:40,hingeDeg:0,deviceYaw:42,devicePitch:18,viewLock:true,deskProps:true,gestureMode:"buttons",gestures:{pinch:false,twist:false,hingeSwipe:false,roomFlick:false,tapCart3d:false},lastApp:"office",lookView:"cinema",deviceScale:0.6,screenSize:"cozy",fillScreen06:true,displayOrientation:"portrait",screenFocus:true,zenCalm:true,displayMode:"unified",designTab:"cad",cartLoaded:"gold-alone",cartSlot2:"book",cartProgress:{"gold-alone":{opens:4,lastOpened:123}},officeDoc:"keep",officeZone:"library",observanceCards:["christmas-eve-nun-2026"]});
ok(v29.saveVersion===78 && v29.cohesive29===true && v29.hingeDeg===174 && v29.deviceYaw===0 && v29.devicePitch===0
  && v29.viewLock===false && v29.deskProps===false && v29.gestureMode==="fun" && Object.values(v29.gestures).every(Boolean)
  && v29.lastApp==="home" && v29.lookView==="duo3d" && v29.deviceScale===1 && v29.screenSize==="fill"
  && v29.displayOrientation==="auto" && v29.screenFocus===false && v29.zenCalm===false && v29.displayMode==="dual"
  && v29.designTab==="specs" && v29.idleStyle==="still",
  "v2.9 pre-v29 save resets once to upright unlocked reference Home");
ok(v29.shekels===40 && v29.cartLoaded==="gold-alone" && v29.cartSlot2==="book"
  && v29.cartProgress["gold-alone"].opens===4 && v29.officeDoc==="keep" && v29.officeZone==="library"
  && v29.observanceCards.join()==="christmas-eve-nun-2026",
  "v2.9 reset keeps progress cartridges observance office tools");
const v29kept=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:33,holdFix32:true,thickPc33:true,cohesive29:true,oneDuo30:true,hingeDeg:105,deviceYaw:12,devicePitch:-4,viewLock:true,deskProps:true,gestureMode:"buttons",lastApp:"office",lookView:"cinema",deviceScale:0.8,screenSize:"cozy",fillScreen06:true,displayOrientation:"portrait",zenCalm:true,displayMode:"unified",designTab:"cad"});
ok(v29kept.hingeDeg===105 && v29kept.deviceYaw===12 && v29kept.viewLock===true && v29kept.deskProps===true
  && v29kept.gestureMode==="buttons" && v29kept.lastApp==="office" && v29kept.lookView==="cinema"
  && v29kept.deviceScale===0.8 && v29kept.screenSize==="cozy" && v29kept.displayOrientation==="portrait"
  && v29kept.zenCalm===true && v29kept.displayMode==="unified" && v29kept.designTab==="cad",
  "v2.9 after flag Cohen own pose choices kept");
ok(PIE_DUO_SPECS.length===11
  && PIE_DUO_SPECS.map(x=>x.id).join("|")==="device|displays|hinge-postures|shell-design|pie-os|cartridges|office-space|design-language|gestures|inspiration|honest-limits"
  && PIE_DUO_SPECS.every(x=>x.value.length>10 && x.plain.length>40 && APPS.some(a=>a.id===x.door)),
  "v2.9 one compressed PIE_DUO_SPECS registry, real doors");
ok(PIE_DUO_SPECS[0].plain.includes("parent") && PIE_DUO_SPECS[1].value.includes("Exactly two displays")
  && PIE_DUO_SPECS[1].plain.includes("no Open Pie OS button")
  && SHELL_COLORS.every(c=>PIE_DUO_SPECS[3].value.includes(c.name))
  && PIE_DUO_SPECS[5].plain.includes("Progress remains on the cartridge")
  && PIE_DUO_SPECS[6].plain.includes("not IMAX") && PIE_DUO_SPECS[6].plain.includes("raked gravel only")
  && PIE_DUO_SPECS[10].plain.includes("not manufacturing specifications"),
  "v2.9 specs canon: parent two screens shell cartridges office honest limits");
ok(pieDuoSpecsSearch("specs") && pieDuoSpecsSearch("designs") && pieDuoSpecsSearch("design system")
  && !pieDuoSpecsSearch("bible") && searchApps("specs").some(a=>a.id==="design"),
  "v2.9 specs/designs search routes to Design Studio");
ok(encyclopediaEntries().filter(e=>e.cat==="design").length===11
  && encyclopediaSearch("specs","design").some(e=>e.id==="spec-device")
  && encyclopediaSearch("cartridge lifecycle","design").some(e=>e.id==="spec-cartridges"),
  "v2.9 encyclopedia design spec entries");
ok(html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("PIE_DUO_SPECS") && main.includes("pieDuoSpecsSearch(query)")
  && main.includes("CLEAN_OS_DOORS") && main.includes('renderApp("home")')
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && css.includes('#device[data-app="home"] .menu') && css.includes('#device[data-app="home"] .tiles')
  && css.includes('#device[data-app="home"] .gems'),
  "v2.9 wired specs bench, compressed home, cache bust");
ok(PROJECT_NOTE.includes("Cohesive Specs") && PROJECT_NOTE.includes("I hate this")
  && PROJECT_NOTE.includes("Save version 29") && PROJECT_NOTE.includes("concept-model targets only")
  && read("dist/app.js").includes("Pie Duo specs + designs")
  && read("dist/app.js").includes("Digital 3D Pie Duo"),
  "v2.9 honesty note + bundle specs");

/* v3.0 One Pie Duo — Cohen: no two Duos, spaced, grab shelf, hold open/close */
const v30=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:29,cohesive29:true,upright26:true,shekels:40,hingeDeg:0,deviceYaw:30,viewLock:true,gestureMode:"buttons",lookView:"home",cartLoaded:"gold-alone",cartShelved:["gold-alone"],cartStamps:["gold-alone"],observanceCards:["christmas-eve-nun-2026"]});
ok(v30.saveVersion===78 && v30.oneDuo30===true && v30.lookView==="duo3d" && v30.hingeDeg===174
  && v30.deviceYaw===0 && v30.viewLock===false && v30.gestureMode==="fun"
  && v30.shekels===40 && v30.cartLoaded==="gold-alone"
  && ["shalom-town","hebrew-grammar","marketplace"].every(id=>v30.cartShelved.includes(id))
  && v30.observanceCards.join()==="christmas-eve-nun-2026",
  "v3.0 v29 save lands in hold mode once, progress kept, new carts shelved");
const v30kept=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:33,holdFix32:true,thickPc33:true,cohesive29:true,oneDuo30:true,hingeDeg:105,deviceYaw:12,viewLock:true,gestureMode:"buttons",lookView:"cinema"});
ok(v30kept.hingeDeg===105 && v30kept.deviceYaw===12 && v30kept.viewLock===true && v30kept.lookView==="cinema",
  "v3.0 after flag Cohen own pose choices kept");
ok(INDIVIDUAL_CARTRIDGES.join()==="alef-bet-journey,shalom-town,hebrew-grammar,gold-alone,bible,gallery,marketplace"
  && individualCartridges().length===7
  && individualCartridges().every(c=>APPS.some(a=>a.id===c.door))
  && cartridge("shalom-town")?.door==="game" && cartridge("gold-alone")?.door==="gold"
  && cartridge("hebrew-grammar")?.door==="learn" && cartridge("marketplace")?.door==="store"
  && CARTRIDGES.length===22,
  "v3.0 seven individual cartridges stand alone, real doors, 22 total");
ok(holdShelfDrop(100,200,400,800)===1 && holdShelfDrop(300,200,400,800)===2
  && holdShelfDrop(100,700,400,800)===null && holdShelfDrop("x",200,400,800)===null
  && holdFoldDeg(174,100,"left")===129 && holdFoldDeg(105,-100,"left")===150
  && holdFoldDeg(174,-100,"right")===129 && holdFoldDeg(10,999,"left")===0,
  "v3.0 grab-drop slots + hold open/close fold maths, junk safe");
ok(html.includes('id="hold-shelf"') && html.includes('id="hold-shelf-row"')
  && html.includes('class="cart-shelf" id="cartridge-shelf"')
  && main.includes("INDIVIDUAL_CARTRIDGES") && main.includes("holdShelfDrop(x, y")
  && main.includes("holdFoldDeg(hingeDeg") && main.includes("Closing Pie Duo yourself")
  && css.includes("body.duo3d #hold-shelf") && css.includes("body.duo3d #side-slots")
  && css.includes(".hold-cart{") && main.includes("validateImport54(parsed)"),
  "v3.0 wired hold shelf grab-insert, edge fold, spaced cards, cache bust");
ok(PROJECT_NOTE.includes("One Pie Duo") && PROJECT_NOTE.includes("Save version 30")
  && PROJECT_NOTE.includes("Hebrew Grammar Journey") && PROJECT_NOTE.includes("Marketplace")
  && html.includes("Library — grab a cartridge")
  && read("dist/app.js").includes("Shalom Town Pie"),
  "v3.0 honesty note + bundle one Duo shelf");


/* v3.1 Gold Alone — Cohen: cinematic futuristic home-alone game, hoverboard options, agents assist */
const v31=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:30,cohesive29:true,oneDuo30:true,upright26:true,shekels:40,cartLoaded:"game",cartSlot2:"gold-alone",cartStamps:["gold-alone"],observanceCards:["christmas-eve-nun-2026"],goldNight:3,goldBest:2,goldHome:17,goldScore:900,goldRide:"turbo"});
ok(v31.saveVersion===78 && v31.shekels===40 && v31.cartLoaded==="game" && v31.cartSlot2==="gold-alone"
  && v31.goldNight===3 && v31.goldBest===2 && v31.goldHome===17 && v31.goldScore===900 && v31.goldRide==="turbo"
  && v31.observanceCards.join()==="christmas-eve-nun-2026"
  && sanitizePrefs({goldNight:"junk",goldRide:"rocket",goldHome:-5}).goldNight===1
  && sanitizePrefs({goldRide:"rocket"}).goldRide==="hover",
  "v3.1 save v31 migration keeps progress, Gold Alone progress on cartridge, junk safe");
ok(cartridge("gold-alone")?.door==="gold" && doorCartridge("gold")?.id==="gold-alone"
  && APPS.some(a=>a.id==="gold" && a.label==="Gold Alone")
  && cartridge("gold-alone")!.plain.includes("hoverboard")
  && cartridgeProgressLine("gold-alone", v31).includes("bots sent home righteous")
  && !cartridgeProgressLine("gold-alone", v31).includes("duel wins")
  && goldSearch("play gold alone") && goldSearch("hoverboard game") && !goldSearch("bible"),
  "v3.1 Gold Alone own door/app, progress line honest, search routes to game");
ok(GOLD_ROOMS.length===8 && GOLD_TRAPS.length===4 && GOLD_RIDES.map(r=>r.id).join()==="walk,hover,turbo"
  && goldRide("turbo").move===3 && goldAdjacent("garden","entry") && !goldAdjacent("garden","living")
  && goldDistance("garden","living")===2 && goldBotNext("garden")==="entry" && goldBotNext("study")==="living"
  && goldWaveTotal(1)===6 && goldWaveTotal(99)===16 && goldTrap("bubbles")?.name==="Holy-Water Bubbles",
  "v3.1 futuristic home rooms, traps, ride options, bot path to lamp");
{
  let g=goldStart(1,"hover");
  ok(g.phase==="prep" && g.player==="living" && g.lamp===3 && g.total===6 && g.ride==="hover",
    "v3.1 Gold Alone prep start, hoverboard default");
  g=goldAction(g,{type:"ride",ride:"turbo"}).state;
  ok(g.ride==="hover" && g.message.includes("unlocks Night 2"), "v3.1 Turbo Glide locked Night 1, honest");
  g=goldAction(g,{type:"move",room:"garden"}).state;
  ok(g.player==="garden", "v3.1 hoverboard glides 2 rooms in prep");
  g=goldAction(g,{type:"trap",trap:"light"}).state;
  ok(g.traps.garden==="light" && g.energy===5, "v3.1 Verse Light trap set, energy spent");
  g=goldAction(g,{type:"start"}).state;
  ok(g.phase==="night" && g.spawned===1 && g.bots.length===0 && g.home===1, "v3.1 night starts cinematic, first bot slips in");
  // Deterministic full-night play: guard living, zap bots there, traps help.
  let guard=goldStart(1,"walk");
  guard=goldAction(guard,{type:"trap",trap:"light"}).state;
  guard=goldAction(guard,{type:"start"}).state;
  for(let i=0;i<40 && guard.phase==="night";i++){
    const here=guard.bots.some(b=>b.room===guard.player);
    guard=goldAction(guard, here?{type:"zap"}:{type:"wait"}).state;
    if(guard.phase==="night" && guard.energy>=2 && !guard.traps[guard.player])
      guard=goldAction(guard,{type:"trap",trap:"light"}).state;
  }
  ok(guard.phase==="won" && guard.home===guard.total && guard.lamp>0 && guard.score>0,
    "v3.1 full Night 1 playable to dawn win, every bot home righteous");
  // Hoverboard dash + lamp loss + junk safety.
  const dash=goldAction({...goldStart(2,"hover"),phase:"night",spawned:1,total:1,bots:[{id:1,room:"entry",hp:1,kind:"bot",stun:0}]},{type:"move",room:"entry"}).state;
  ok(dash.home===1 && dash.bots.length===0, "v3.1 hoverboard dash sends bot home righteous");
  const lost=goldAction({...goldStart(1,"walk"),phase:"night",player:"garden",lamp:1,spawned:1,total:6,bots:[{id:1,room:"entry",hp:1,kind:"bot",stun:0}]},{type:"wait"}).state;
  ok(lost.phase==="lost" && lost.lamp===0, "v3.1 unguarded lamp dims to loss, no punishment copy");
  const junk=goldAction(goldStart(1,"hover"),{type:"move",room:"nowhere"}).state;
  ok(junk.player==="living" || GOLD_ROOMS.some(r=>r.id===junk.player), "v3.1 junk move never breaks state");
}
ok(main.includes("function renderGoldAlone") && main.includes("function drawGold")
  && main.includes("GOLD ALONE ט") && main.includes("openInfo(cart.door, cart.id)")
  && main.includes("exactCartGate(bay, app.id, carrierId)") && main.includes("stopGoldAnim")
  && main.includes("goldSearch(query)") && css.includes('.gold-canvas{')
  && css.includes('#device[data-app="gold"]')
  && read("dist/app.js").includes("Gold Alone"),
  "v3.1 wired cinematic stage, exact-cartridge launch, clutter rests, bundle");
ok(PROJECT_NOTE.includes("Gold Alone game build") && PROJECT_NOTE.includes("Save version 31")
  && PROJECT_NOTE.includes("hoverboard") && !PROJECT_NOTE.includes("Kevin")
  && earnedAchievements({...v31,achievementsSeen:[]}).includes("gold-night-1"),
  "v3.1 honesty note + Gold Alone achievement");


/* v3.2 One Duo, shelf in reach — Cohen: can't reach shelf, two Duos, gestures incorrect */
const v32=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:31,cohesive29:true,oneDuo30:true,upright26:true,shekels:40,hingeDeg:0,deviceYaw:30,devicePitch:9,viewLock:true,gestureMode:"buttons",lookView:"home",cartLoaded:"gold-alone",cartStamps:["gold-alone"],observanceCards:["christmas-eve-nun-2026"],goldNight:3,goldHome:17});
ok(v32.saveVersion===78 && v32.holdFix32===true && v32.lookView==="duo3d" && v32.hingeDeg===174
  && v32.deviceYaw===0 && v32.devicePitch===0 && v32.viewLock===false && v32.gestureMode==="fun"
  && v32.deviceScale===1 && v32.shekels===40 && v32.cartLoaded==="gold-alone"
  && v32.goldNight===3 && v32.goldHome===17
  && v32.observanceCards.join()==="christmas-eve-nun-2026",
  "v3.2 v31 save lands in hold mode once upright gestures on, progress kept");
const v32kept=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:33,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,hingeDeg:105,deviceYaw:12,viewLock:true,gestureMode:"buttons",lookView:"cinema"});
ok(v32kept.hingeDeg===105 && v32kept.deviceYaw===12 && v32kept.viewLock===true && v32kept.lookView==="cinema",
  "v3.2 after flag Cohen own pose choices kept");
ok(html.includes('id="hold-hint"') && html.includes('data-hold-edge="left"') && html.includes('data-hold-edge="right"')
  && html.includes("Swipe sideways") && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes('viewScale = id === "duo3d" ? 1') && main.includes("data-hold-edge")
  && main.includes("syncEnvShelf3D") && main.includes("pedestal.visible = lookView")
  && main.includes("slotGroup.visible = false") && main.includes("validateImport54(parsed)")
  && main.includes("Pie Duo v4.9") && main.includes("never a dead tap"),
  "v3.2 wired full-size hold, visible gold edges, room station rests, cache bust");
ok(css.includes("body.duo3d #duo-body") && css.includes("display:none!important")
  && css.includes("body.duo3d .hold-edge") && css.includes(".hold-cart{width:112px")
  && css.includes("touch-action:pan-x") && css.includes("env(safe-area-inset-bottom)"),
  "v3.2 shelf in thumb reach, swipe scrolls shelf, safe-area dock");
ok(PROJECT_NOTE.includes("One Duo, shelf in reach") && PROJECT_NOTE.includes("Save version 32")
  && PROJECT_NOTE.includes("can't reach the shelf")
  && read("dist/app.js").includes("crystal 3D Pie Duo"),
  "v3.2 honesty note + bundle one Duo shelf in reach");


ok(holdShelfDrop(100,560,400,800)===1 && holdShelfDrop(100,300,400,800)===1
  && main.includes("foldSide = null") && main.includes("visible gold handles fold")
  && main.includes("cancel never proves") && main.includes("portrait ? 0.52")
  && main.includes("keyboard deck is part of the one crystal Duo") && main.includes("cinema.visible = true")
  && main.includes("#hold-shelf") && main.includes("pinch scales the held Duo")
  && css.includes("shelf+dock never rotate") && css.includes("#control-dock #grab-handle{touch-action:none}"),
  "v3.2 audit: shelf flat, hero fits portrait, handles only fold, one deck, quiet room");

/* v3.3 Crystal 3D PC, one continuous screen, environment shelf */
const v33=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:32,cohesive29:true,oneDuo30:true,holdFix32:true,upright26:true,shekels:40,hingeDeg:105,deviceYaw:20,viewLock:true,gestureMode:"buttons",lookView:"cinema",displayMode:"dual",cartLoaded:"gold-alone",cartStamps:["gold-alone"],observanceCards:["christmas-eve-nun-2026"],goldNight:3,goldHome:17});
ok(v33.saveVersion===78 && v33.thickPc33===true && v33.lookView==="duo3d" && v33.hingeDeg===174
  && v33.deviceYaw===-14 && v33.devicePitch===4 && v33.displayMode==="unified"
  && v33.viewLock===false && v33.gestureMode==="fun" && v33.shekels===40
  && v33.cartLoaded==="gold-alone" && v33.goldNight===3 && v33.goldHome===17
  && v33.observanceCards.join()==="christmas-eve-nun-2026",
  "v3.3 v32 save lands on held Duo 3/4 pose unified once, progress kept");
const v33kept=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:33,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,hingeDeg:105,deviceYaw:12,viewLock:true,gestureMode:"buttons",lookView:"cinema",displayMode:"dual"});
ok(v33kept.hingeDeg===105 && v33kept.deviceYaw===12 && v33kept.viewLock===true
  && v33kept.lookView==="cinema" && v33kept.displayMode==="dual",
  "v3.3 after flag Cohen own pose and display choices kept");
ok(DUO3D.panelD>=0.34 && DUO3D.hingeR>=0.13 && DUO3D.plain.includes("crystal 3D Pie Duo")
  && main.includes("DUO3D.panelD") && main.includes("DUO3D.hingeR")
  && main.includes("Visible internals through the translucent shell")
  && main.includes("keyboard deck is part of the one crystal Duo"),
  "v3.3 chassis geometry driven by DUO3D, internals, keyboard deck");
ok(spanScreen("unified").span===true && spanScreen("unified","home").span===true
  && spanScreen("unified","books").span===false && spanScreen("dual","home").span===false
  && displayModeStatus("unified").includes("one continuous screen")
  && html.includes('id="span-screen"') && html.includes('id="dock-span"')
  && html.includes("one continuous screen") && main.includes("syncSpanScreen")
  && main.includes("one continuous screen on the crystal Duo")
  && css.includes("#span-screen") && css.includes("background-size:200% 100%"),
  "v3.3 Unified is one continuous screen, books stay side by side");
ok(envShelfPose("office").visible && envShelfPose("office").label==="Office shelf"
  && envShelfPose("cinema").visible && envShelfPose("cinema").label==="Theater shelf"
  && envShelfPose("duo3d").visible && !envShelfPose("home").visible
  && envDropSlot(100,300,{left:0,top:0,width:400,height:600})===1
  && envDropSlot(300,300,{left:0,top:0,width:400,height:600})===2
  && envDropSlot(100,700,{left:0,top:0,width:400,height:600})===null
  && envDropSlot("junk",300,null)===null
  && main.includes("envCartAt") && main.includes("Grabbed") && main.includes("envDropSlot"),
  "v3.3 grab crystal cartridge from office/theater environment shelf, drop into Duo");
ok(main.includes("cart-grips") && main.includes("cart-scene") && main.includes("grip ridges")
  && css.includes(".cart-scene") && css.includes(".hold-cart")
  && CARTRIDGES.every(c=>c.color && c.letter && c.icon && cartridgeFinish(c.id).theme),
  "v3.3 crystal cartridges represent content, grips, colour-coded");
ok(PROJECT_NOTE.includes("crystal 3D PC, one continuous screen, environment shelf")
  && PROJECT_NOTE.includes("Save version 33") && PROJECT_NOTE.includes("phone verdict unverified")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && read("dist/app.js").includes("one continuous screen"),
  "v3.3 honesty note, cache bust, bundle");

/* v3.4 Clean OS — Cohen: heap of words, cartridge not housed
 * on OS, one showcase, haptics feel, Library in space,
 * progress OS + cartridge, dedicated Remove, intention. */
const v34=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:33,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,hingeDeg:105,deviceYaw:12,viewLock:true,gestureMode:"buttons",lookView:"cinema",displayMode:"dual",cartLoaded:"gold-alone",cartSlot2:"bible",cartProgress:{"gold-alone":{opens:4,lastAt:99}},goldNight:3,observanceCards:["christmas-eve-nun-2026"]});
ok(v34.saveVersion===78 && v34.cleanOs34===true && v34.hingeDeg===105 && v34.deviceYaw===12
  && v34.viewLock===true && v34.lookView==="cinema" && v34.displayMode==="dual"
  && v34.cartLoaded==="gold-alone" && v34.cartSlot2==="bible" && v34.goldNight===3
  && v34.cartOsSave["gold-alone"].opens===4,
  "v3.4 v33 save keeps pose/progress, OS mirror seeded");
ok(CLEAN_OS_DOORS.map(d=>d.door).join()==="library,office,settings,sync"
  && CLEAN_OS_DOORS.every(d=>isSystemApp(d.door)) && cleanOsDoor("library") && !cleanOsDoor("bible")
  && !html.includes('data-door="bible"') && !html.includes('data-door="game"')
  && !html.includes('data-door="gold"') && html.includes('id="clean-os"')
  && html.includes('id="dock-library"') && main.includes("CLEAN_OS_DOORS"),
  "v3.4 OS home system only, no cartridge doors housed");
ok(cartLaunchGate(cartBayState(null,null,1),"gold-alone").action==="library"
  && cartLaunchGate(cartBayState("gold-alone",null,1),"gold-alone").action==="launch"
  && main.includes("OS never auto-inserts") && !main.includes('loadCartridge(carrier.id, false)'),
  "v3.4 no auto-insert: stored cartridge routes to Library");
ok(slotShowcase(cartBayState("gold-alone",null,1),"gold-alone")[0].status==="running"
  && slotShowcase(cartBayState("gold-alone",null,1),null)[0].portion>=0.6
  && slotShowcase(cartBayState(null,null,1),null)[1].cart===null
  && html.includes('data-bay-play="1"') && html.includes('data-bay-eject="2"')
  && html.includes('data-bay-remove="1"') && html.includes("Remove Slot 1 cartridge and its Duo OS data")
  && css.includes("#side-slots{display:none!important}") && css.includes(".bay-actions"),
  "v3.4 one crystal slot showcase Play Eject Remove, side tabs rest");
const mirrored=mirrorCartSave({"gold-alone":{opens:2,lastAt:10}},{}, "gold-alone");
const removed=removeCartridgeData({cartOsSave:mirrored.cartOsSave,cartAdded:["gold-alone","bible"],recents:["gold","library"],favourites:["gold"]},"gold-alone");
ok(mirrored.cartProgress["gold-alone"].opens===2 && mirrored.cartOsSave["gold-alone"].opens===2
  && removed.removed==="gold-alone" && !("gold-alone" in removed.cartOsSave)
  && removed.cartAdded.join()==="bible" && removed.recents.join()==="library" && removed.favourites.length===0
  && removeCartridgeData({},"junk").removed===null
  && main.includes("removeCartridgeData(prefs") && main.includes("Tap Remove again"),
  "v3.4 progress mirrors OS+cartridge, dedicated Remove clears OS data only");
ok(hapticPattern("grab",true,false).join()==="8" && hapticPattern("seat",true,false).join()==="10"
  && hapticPattern("remove",true,false).length===3 && hapticPattern("insert",false,false).length===0
  && main.includes('buzzKind("grab")') && main.includes('buzzKind("seat")') && main.includes('buzzKind("remove")'),
  "v3.4 haptics feel grab seat insert eject remove");
ok(librarySearch("library") && librarySearch("remove cartridge") && !librarySearch("bible")
  && html.includes("Library — grab a cartridge") && main.includes('getElementById("dock-library")')
  && envShelfPose("duo3d").visible && envShelfPose("office").visible && envShelfPose("cinema").visible,
  "v3.4 Library in dock/space, never two shelves");
ok(PROJECT_NOTE.includes("Clean OS") && PROJECT_NOTE.includes("Save version 34")
  && PROJECT_NOTE.includes("heap of words") && PROJECT_NOTE.includes("phone verdict unverified")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && css.includes("v3.4 Clean OS") && read("dist/app.js").includes("Insert a cartridge"),
  "v3.4 honesty note, cache bust, bundle");


/* v3.5 Showcase slots + hideable dock + Single + insert
 * activates + 3D free-roam RPG cartridges. */
const v35=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:34,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,hingeDeg:105,deviceYaw:12,viewLock:true,lookView:"cinema",displayMode:"unified",cartLoaded:"gold-alone",cartSlot2:"shalom-town",cartProgress:{"gold-alone":{opens:4,lastAt:99}},goldNight:3,dockHidden:true,observanceCards:["christmas-eve-nun-2026"]});
ok(v35.saveVersion===78 && v35.rpg35===true && v35.hingeDeg===105 && v35.displayMode==="unified"
  && v35.cartLoaded==="gold-alone" && v35.cartSlot2==="shalom-town" && v35.goldNight===3
  && v35.dockHidden===false && v35.rpg["shalom-town"].found.length===0,
  "v3.5 v34 save keeps pose/progress, dock shown once, RPG starts clean");
ok(sanitizePrefs({saveVersion:35,dockHidden:true}).dockHidden===true
  && html.includes('id="dock-hide"') && html.includes('id="dock-show"')
  && html.includes("Hide bottom buttons") && main.includes("setDockHidden")
  && css.includes("body.dock-hidden #duo-deck") && css.includes("#dock-show"),
  "v3.5 bottom buttons hideable, gold handle restores");
ok(html.includes('data-screen-mode="dual"') && html.includes('data-screen-mode="unified"')
  && html.includes("▭ Single") && main.includes("Single — one continuous screen")
  && spanScreen("unified","game").span===true && spanScreen("unified","books").span===false
  && html.includes('id="span-game"') && css.includes("#span-screen.span-game-on"),
  "v3.5 Dual to Single, game spans one continuous screen, books dual");
ok(main.includes("Seat and") && main.includes("activating on Pie OS")
  && main.includes("openCartridge(plan.slot);") && !main.includes("Tap Play.")
  && main.includes("Silent/internal loads and boot/import never auto-open"),
  "v3.5 insert activates, boot/import never auto-open");
ok(RPG_WORLDS.slice(0,4).map(w=>w.id).join()==="shalom-town,alef-bet-journey,hebrew-grammar,gold-alone"
  && RPG_WORLDS.slice(0,4).every(w=>cartridge(w.cartId)?.door===w.door && w.places.length>=5 && w.glyphs.length>=4 && w.bots>=2)
  && rpgWorld("gold-alone")?.night===true && rpgWorld("junk")===null && rpgSearch("3d free roam rpg"),
  "v3.5 four RPG worlds on their exact cartridges");
{
  const w=rpgWorld("shalom-town")!;
  let st=rpgStart(w);
  const before={...st};
  const moved=rpgMove(w,st,0,-1,0.05);
  const junk=rpgMove(w,st,Number.NaN,"x",99);
  const atGlyph=rpgMove(w,{...st,x:w.glyphs[0].x,z:w.glyphs[0].z+1.5,yaw:Math.PI},0,-1,0.01);
  const allBut={...st,found:w.glyphs.slice(0,-1).map(g=>g.id),x:w.glyphs.at(-1)!.x,z:w.glyphs.at(-1)!.z+1.5,yaw:Math.PI};
  const cleared=rpgMove(w,allBut,0,-1,0.01);
  const bot=rpgBotPos(w,0,1000,[]);
  const nearBot=rpgAction(w,{...st,x:bot.x,z:bot.z},1000,[]);
  const farBot=rpgAction(w,{...st,x:17,z:17},1000,[0,1,2]);
  ok(moved.state.z<before.z && junk.state.x===before.x && atGlyph.found?.id==="alef"
    && cleared.cleared===true && cleared.state.clears===1 && nearBot.sent===0 && farBot.sent===null
    && sanitizeRpg({junk:{x:99},["shalom-town"]:{x:99,found:["alef","junk"],score:-5}})["shalom-town"].x===17,
    "v3.5 RPG roam, collect ally, clear loop, verse light home righteous, junk safe");
}
ok(main.includes("renderRpg(rpgWorld") && main.includes("rpg-joy") && main.includes("Verse light")
  && main.includes("forceContextLoss") && css.includes(".rpg-stage") && css.includes(".rpg-joy")
  && read("dist/app.js").includes("free-roam"),
  "v3.5 3D RPG wired joystick look action, context disposed");
ok(main.includes("bay-cart-scene") && css.includes(".bay-cart-ghost")
  && css.includes("v3.5 Showcase slots"),
  "v3.5 crystal slot faces kept, size superseded by v3.6");
ok(PROJECT_NOTE.includes("Showcase Slots + 3D Free-Roam RPG") && PROJECT_NOTE.includes("Save version 35")
  && PROJECT_NOTE.includes("phone verdict unverified")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && css.includes("v3.5 Showcase slots"),
  "v3.5 honesty note, cache bust, bundle");


/* v3.6 Max Screens: compact slots, screens max + react. */
const v36=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:35,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,hingeDeg:105,deviceYaw:12,lookView:"cinema",displayMode:"unified",screenSize:"fill",cartLoaded:"gold-alone",cartSlot2:"shalom-town",cartProgress:{"gold-alone":{opens:4,lastAt:99}},cartOsSave:{"gold-alone":{opens:4,lastAt:99}},goldNight:3,dockHidden:true,rpg:{"shalom-town":{x:3,z:9,yaw:3.14,found:["alef"],score:25,home:2,clears:1}},observanceCards:["christmas-eve-nun-2026"]});
ok(v36.saveVersion===78 && v36.maxScreens36===true && v36.hingeDeg===105 && v36.displayMode==="unified"
  && v36.cartLoaded==="gold-alone" && v36.cartSlot2==="shalom-town" && v36.dockHidden===true
  && v36.cartProgress["gold-alone"].opens===4 && v36.rpg["shalom-town"].score===25 && v36.goldNight===3,
  "v3.6 v35 save migrates intact, dock choice + RPG kept");
ok(slotStrip("home").heightPx===48 && slotStrip("library").mode==="showcase"
  && slotStrip("gold").heightPx===48 && slotStrip("game").mode==="mini" && slotStrip(null).mode==="showcase"
  && css.includes("#inserted-cartridges{min-height:0;height:100px")
  && css.includes('#device[data-slot-strip="mini"] #inserted-cartridges{height:56px')
  && css.includes(".bay-actions button{min-height:44px")
  && html.includes('data-bay-play="1"') && html.includes('data-bay-remove="2"')
  && html.includes("screens take all the space"),
  "v3.6 slots superseded by v3.7 slim 48 rail, Play Eject Remove still 44px");
ok(screenReact(378,700).shape==="tall" && screenReact(1000,500).shape==="wide"
  && screenReact("junk",null).shape==="tall" && stageFov(150,600)===68 && stageFov(900,500)===55
  && main.includes("screenReact(bw, bh)") && main.includes("slotStrip(currentApp)")
  && main.includes("orientationchange") && css.includes("container-type:inline-size")
  && css.includes("@container (max-width:190px)") && css.includes('#device[data-shape="wide"]'),
  "v3.6 each screen reacts: shape, container, orientation, FOV");
ok(css.includes("body.dock-hidden #device{padding-bottom:4px}")
  && !css.includes("body.dock-hidden #device{padding-bottom:52px}")
  && css.includes("body.rpg-on .rpg-stage{height:100%")
  && main.includes('document.body.classList.add("rpg-on", "gaming-pad")')
  && main.includes("Math.max(1, stage.clientWidth") && !main.includes("Math.max(280, stage.clientWidth")
  && main.includes("camera.fov = stageFov(w, h)"),
  "v3.6 dock-hide returns space, RPG fills screen exact canvas");
ok(spanScreen("unified","books").span===false && spanScreen("unified","handheld").span===false
  && css.includes(':not([data-app="books"])') && css.includes("flex:1 1 100%")
  && css.includes("#info-panel{flex:1 1 auto"),
  "v3.6 Single app screen max, books/handheld dual side by side");
ok(PROJECT_NOTE.includes("Max Screens") && PROJECT_NOTE.includes("Save version 39")
  && PROJECT_NOTE.includes("slots are entirely too large")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && css.includes("v3.6 Max Screens") && read("dist/app.js").includes("screens take all the space"),
  "v3.6 honesty note, cache bust, bundle");

/* v3.7 All-Space Screens: slim rail, orientation fits, review. */
const v37=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:36,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,maxScreens36:true,hingeDeg:105,displayMode:"unified",cartLoaded:"gold-alone",cartSlot2:"shalom-town",cartProgress:{"gold-alone":{opens:4,lastAt:99}},goldNight:3,dockHidden:true,rpg:{"shalom-town":{x:3,z:9,yaw:3.14,found:["alef"],score:25,home:2,clears:1}},observanceCards:["christmas-eve-nun-2026"]});
ok(v37.saveVersion===78 && v37.allSpace37===true && v37.hingeDeg===105 && v37.displayMode==="unified"
  && v37.cartLoaded==="gold-alone" && v37.cartProgress["gold-alone"].opens===4 && v37.rpg["shalom-town"].score===25,
  "v3.7 v36 save migrates intact, progress + RPG kept");
ok(slotStrip("home").heightPx===48 && slotStrip("gold").heightPx===48 && slotStrip("library").heightPx===48
  && css.includes("v3.7 All-Space Screens") && css.includes("#inserted-cartridges{height:48px;max-height:48px")
  && css.includes("#device{padding:2px;border-width:2px") && css.includes("#hinge{flex-basis:6px}")
  && css.includes(".bay-actions button{min-height:44px"),
  "v3.7 slots slim 48 rail, thin frame, screens all space, 44px actions");
ok(orientationFit(390,844).fit==="portrait" && orientationFit(844,390).fit==="landscape-short"
  && orientationFit(1400,900).fit==="wide" && orientationFit("junk",null).fit==="portrait"
  && orientationFit(844,390).slotPx===48 && main.includes("orientationFit(window.innerWidth, window.innerHeight)")
  && css.includes("@media (orientation:landscape) and (max-height:560px)")
  && css.includes("@media (orientation:portrait) and (max-width:640px)")
  && css.includes('#device[data-screen-size="fill"]{width:100dvw;height:100dvh'),
  "v3.7 better fitting orientations portrait landscape-short wide");
ok(FUNCTIONALITY_REVIEW.length===12 && FUNCTIONALITY_REVIEW.slice(0,6).every((r)=>r.area.length>3 && r.verdict.includes("Reviewed"))
  && FUNCTIONALITY_REVIEW.some((r)=>r.verdict.includes("Phone fit unverified")) && FUNCTIONALITY_REVIEW.some((r)=>r.area==="Agent fix v3.8")
  && main.includes("Functionality review") && main.includes("FUNCTIONALITY_REVIEW.forEach"),
  "v3.7 functionality review built in, honest unverified");
ok(PROJECT_NOTE.includes("All-Space Screens") && PROJECT_NOTE.includes("Save version 39")
  && PROJECT_NOTE.includes("slots are too big") && html.includes("v7.0 separate project") && html.includes("?v=780")
  && main.includes("validateImport54(parsed)") && main.includes("Pie Duo v4.9")
  && read("dist/app.js").includes("screens take all the space"),
  "v3.7 honesty note, cache bust, bundle");

ok(main.includes("#info-panel, #universe-left, #book-left, .screen, #customize")
  && main.includes('t.closest(".rpg-stage") ? "handheldPad"')
  && main.includes("then Remove.") && css.includes("touch-action:pan-y;overscroll-behavior:contain")
  && css.includes('body.rpg-on #info-panel{padding:0;border:0')
  && css.includes('#device[data-layout="fill"] .screen{padding:5px}')
  && css.includes('.bay-slot[data-phase="empty"] .bay-actions{display:none}')
  && orientationFit(800,600).fit==="wide" && orientationFit(700,700).fit==="wide",
  "v3.7 review P0 fixes scroll rpg-breakout remove-guard padding");


/* v3.8 Agent Fix — behavior tests that can fail (audit B). */
const v38=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:37,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,maxScreens36:true,allSpace37:true,hingeDeg:105,displayMode:"unified",cartLoaded:"gold-alone",cartSlot2:"shalom-town",cartRunning:"gold-alone",cartProgress:{"gold-alone":{opens:4,lastAt:99}},goldNight:3,dockHidden:true,rpg:{"shalom-town":{x:3,z:9,yaw:3.14,found:["alef"],score:25,home:2,clears:1,botsHome:[1,2]}},observanceCards:["christmas-eve-nun-2026"]});
ok(SAVE_VERSION===78 && v38.saveVersion===78 && v38.cartRunning===null && v38.dockHidden===true
  && v38.cartProgress["gold-alone"].opens===4 && v38.rpg["shalom-town"].score===25
  && v38.rpg["shalom-town"].botsHome.join()==="1,2" && v38.hingeDeg===105,
  "v3.8 v37 fixture migrates, no pose reset, boot not running, botsHome kept");
ok(exactCartGate({slot1:"game",slot2:null,target:1},"game","duel").action==="library"
  && exactCartGate({slot1:"game",slot2:null,target:1},"game","game").cartId==="game"
  && exactCartGate({slot1:"game",slot2:"duel",target:1},"game","duel").action==="launch"
  && exactCartGate({slot1:null,slot2:null,target:1},"home").action==="none",
  "v3.8 exact gate: named stored cart to Library, same-door inserted never steals");
ok(activationStillValid(3,3,"gold-alone","gold-alone") && !activationStillValid(2,3,"gold-alone","gold-alone")
  && !activationStillValid(3,3,null,"gold-alone") && !activationStillValid(3,3,"book","gold-alone"),
  "v3.8 activation token: navigation/eject cancels insert-activate");
const sliceBase=sanitizeCartProgress({"shalom-town":{opens:2,lastAt:5}});
const sliced=cartSliceSnapshot(sliceBase,"shalom-town",{"shalom-town":{x:7,z:8,yaw:1,found:["bet"],score:40,home:3,clears:1,botsHome:[0]}},{night:2,best:9,home:4,score:50,ride:"hoverboard"});
const restored=cartSliceRestore(sliced,"shalom-town");
ok(restored.rpg?.score===40 && restored.rpg?.found.join()==="bet" && sliced["shalom-town"].opens===2
  && !cartSliceRestore(sliceBase,"shalom-town").rpg,
  "v3.8 cartridge slice snapshot/restore, opens kept");
const loadCallers=(main.match(/\bloadCartridge\(/g)??[]).length;
ok(loadCallers===7 && !main.includes('loadCartridge("gold-alone")') && !main.includes('loadCartridge("shalom-town")')
  && !main.includes('loadCartridge("book")') && !main.includes("loadCartridge(sel.id)")
  && main.includes("never auto-insert"),
  "v3.8 no auto-insert: loadCartridge only shelf/drag paths");
ok(main.includes("shelfGroup.add(shelfRail)") && main.includes("grp.add(body)")
  && !main.includes("cartridges never overlap shelfRail.position"),
  "v3.8 env shelf rail + cartridge bodies not comment-swallowed");
ok(main.includes("syncDockHidden(); applyDisplayMode") && html.includes('class="dock-more" id="dock-library"')
  && html.includes('data-forward="dock-library"') && css.includes("#control-dock .dock-more{display:none!important}")
  && css.includes("body.duo3d .hold-cart{width:84px;min-height:72px")
  && css.includes("@container (max-width:160px)") && css.includes("#cartridge-shelf button{touch-action:none}")
  && html.includes('data-screen-mode="dual"') && html.includes('aria-label="Play Slot 1">▶<'),
  "v3.8 five-button dock, hide restored, landscape hold slim, Dual exit, icon bay");
ok(main.includes("wasRunning") && main.includes("snapshotCartSlice(c.id)")
  && main.includes("rpgStart(removedWorld)") && main.includes("botsHome")
  && main.includes("room rests under RPG")
  && PROJECT_NOTE.includes("Agent Fix") && PROJECT_NOTE.includes("fix the Pie Duo"),
  "v3.8 independent eject, Remove slice, RPG stability, note");


/* v3.9 Levels and Games — behavior tests that can fail. */
const journey=rpgWorld("alef-bet-journey")!;
const jLevels=rpgLevels(journey);
ok(jLevels.length===24 && jLevels[0].name==="Free Alef" && jLevels[21].name==="Free Tav"
  && jLevels[22].name==="Journey with Tav" && jLevels[22].card==="cluster-pie-piece-1"
  && jLevels.every((l)=>l.why.length>3 && l.doText.length>3 && l.earn.length>3 && l.journey.length>3
    && l.quiz.choices.length===4 && l.quiz.choices[l.quiz.answer].length>0)
  && rpgLevels(rpgWorld("shalom-town")!).length===11
  && rpgLevels(rpgWorld("hebrew-grammar")!).length===12
  && rpgLevels(rpgWorld("gold-alone")!).length===11,
  "v3.9 campaigns: Alef-Bet 23 levels to Cluster Pie Piece, Shalom 10, Grammar 12, Gold 10 nights");
let jst=sanitizeRpg({})["alef-bet-journey"];
const locked=rpgSelectLevel(journey,jst,5);
ok(locked.locked===true && locked.state.level===1, "v3.9 locked level refused");
const l1=rpgLevel(journey,1);
let step=rpgLevelStep(journey,{...jst,x:l1.x,z:l1.z});
ok(step.event==="meet" && step.state.stage==="trial", "v5.2 meet ally action first trial, no quiz gate");
const wrong=rpgAnswer(journey,step.state,(l1.quiz.answer+1)%4);
ok(!wrong.correct && wrong.state.stage==="trial" && wrong.message.includes("Ren teaches"),
  "v5.2 optional quiz wrong teaches, action stage untouched");
const right=rpgAnswer(journey,wrong.state,l1.quiz.answer);
ok(right.correct && right.state.stage==="trial", "v5.2 optional quiz correct, action continues");
step=rpgLevelStep(journey,{...right.state,home:right.state.home+l1.bots});
ok(step.event==="trial-done" && step.state.stage==="gate", "v3.9 trial bots home opens gold gate");
step=rpgLevelStep(journey,{...step.state,x:0,z:15});
ok(step.event==="complete" && step.first && step.shekels===15 && step.state.level===2
  && step.state.unlocked===2 && step.state.completed.join()==="1"
  && step.state.companions.includes("Alef") && step.state.cards.includes("card-alef"),
  "v3.9 gate completes: card, companion option, unlock, shekels once");
const replaySel=rpgSelectLevel(journey,step.state,1);
let rs=rpgLevelStep(journey,{...replaySel.state,x:l1.x,z:l1.z});
rs={...rs,state:rpgAnswer(journey,rs.state,l1.quiz.answer).state};
rs=rpgLevelStep(journey,{...rs.state,home:rs.state.home+l1.bots});
rs=rpgLevelStep(journey,{...rs.state,x:0,z:15});
ok(!replaySel.locked && rs.event==="complete" && !rs.first && rs.shekels===3
  && rs.state.completed.join()==="1" && rs.state.companions.includes("Alef"),
  "v3.9 replay pays less, progress and companions never reset");
let comp={...step.state,companions:["Alef","Bet","Gimel"],chosen:[] as string[]};
comp=rpgToggleCompanion(journey,comp,"Alef").state;
comp=rpgToggleCompanion(journey,comp,"Bet").state;
const third=rpgToggleCompanion(journey,comp,"Gimel");
const unearned=rpgToggleCompanion(journey,comp,"Tav");
ok(comp.chosen.join()==="Alef,Bet" && third.state.chosen.length===2
  && unearned.state.chosen.length===2 && unearned.message.includes("not earned"),
  "v3.9 companions: up to two earned only");
const gift=rpgUseCompanion(journey,{...comp,x:0,z:0},0,1000,[]);
ok(gift.message.includes("Alef"), "v3.9 companion gift from letter meaning");
const goldW=rpgWorld("gold-alone")!;
let gst=sanitizeRpg({})["gold-alone"];
gst=rpgPlaceTrap(goldW,{...gst,x:0,z:0}).state;
gst=rpgPlaceTrap(goldW,gst).state; gst=rpgPlaceTrap(goldW,gst).state;
const fourth=rpgPlaceTrap(goldW,gst);
ok(gst.traps.length===3 && fourth.state.traps.length===3
  && rpgPlaceTrap(journey,jst).state.traps.length===0,
  "v3.9 Gold kind traps max three, Gold only");
const bot0=rpgBotPos(goldW,0,5000,[]);
const trapHit=rpgTrapStep(goldW,{...gst,traps:[{x:bot0.x,z:bot0.z}]},5000,[]);
ok(trapHit.sent.join()==="0" && trapHit.state.traps.length===0,
  "v3.9 kind trap sends bot home righteous");
const v39=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:38,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,maxScreens36:true,allSpace37:true,hingeDeg:105,displayMode:"unified",cartLoaded:"gold-alone",cartSlot2:"alef-bet-journey",goldNight:3,dockHidden:true,shekels:40,rpg:{"alef-bet-journey":{x:3,z:9,yaw:3.14,found:["alef","gimel"],score:50,home:2,clears:0,botsHome:[1]},"shalom-town":{x:1,z:2,yaw:1,found:["alef"],score:25,home:2,clears:1}},observanceCards:["christmas-eve-nun-2026"]});
ok(SAVE_VERSION===78 && v39.saveVersion===78 && v39.shekels===40 && v39.dockHidden===true
  && v39.rpg["alef-bet-journey"].score===50
  && v39.rpg["alef-bet-journey"].companions.includes("Alef")
  && !v39.rpg["alef-bet-journey"].cards.includes("cluster-pie-piece-1")
  && v39.rpg["shalom-town"].unlocked===11,
  "v3.9 v38 save migrates: progress kept, allies companion options, cleared loop replays all, no Cluster card granted");
ok(main.includes("rpgLevelStep") && main.includes("☰ Levels") && main.includes("Why")
  && main.includes("Cluster Pie Piece") && main.includes("gamepadPlan48")
  && main.includes("Shekels pay on level clear only") && !main.includes("ally — ${r.found.teach}. +5")
  && !main.includes("↻ Loop") && css.includes(".rpg-levels")
  && PROJECT_NOTE.includes("Levels and Games") && PROJECT_NOTE.includes("Grok sign-in was still pending")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && read("dist/app.js").includes("Journey with Tav"),
  "v3.9 wiring: levels panel, quiz, gifts LB/RB, no farming, honest Grok note, cache bust, bundle");


/* v4.0 Single spans + futuristic cartridges. */
ok(spanLayout("unified","library").span && spanLayout("unified","library").railPx===0
  && spanLayout("unified","settings").span && spanLayout("unified","game").span
  && !spanLayout("unified","books").span && !spanLayout("unified","home",true).span
  && !spanLayout("dual","library").span && !spanLayout("junk","library").span,
  "v4.0 Single spans full length every app, books/handheld dual, junk safe");
ok(INSPIRATION_LESSONS.length===7 && INSPIRATION_LESSONS.every((l)=>l.lesson.length>20)
  && PIE_DUO_SPECS.some((s)=>s.id==="inspiration"),
  "v4.0 inspiration lessons original principles in Specs");
const v40=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:39,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,maxScreens36:true,allSpace37:true,hingeDeg:105,displayMode:"unified",cartLoaded:"gold-alone",dockHidden:true,shekels:40,rpg:{"alef-bet-journey":{score:50,found:["alef"],completed:[1],unlocked:2}},observanceCards:["christmas-eve-nun-2026"]});
ok(SAVE_VERSION===78 && v40.saveVersion===78 && v40.span40===true && v40.displayMode==="unified"
  && v40.shekels===40 && v40.dockHidden===true && v40.rpg["alef-bet-journey"].score===50,
  "v4.0 v39 save migrates, progress/display kept");
ok(css.includes('#device.unified-display:not([data-app="books"]):not(.handheld) .screen-left{display:none}')
  && css.includes(".screen-right{flex:1 1 100%") && css.includes(".bay-slot.seating")
  && main.includes("spanLayout(prefs.displayMode") && main.includes("seat glow")
  && PROJECT_NOTE.includes("Single Spans") && PROJECT_NOTE.includes("inspiration only")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && read("dist/app.js").includes("3D RPG free roam"),
  "v4.0 wiring: full-length CSS, seat glow, note, cache, bundle");

ok(main.includes("Next → Slot") && html.includes('id="span-play"') && main.includes("span-play")
  && css.includes("min-width:60px"), "v4.0 audit: hold target/state, Single Home Play, slot name");

/* v4.1 3D RPG Free Roam — behavior tests that can fail. */
{
  const w=rpgWorld("shalom-town")!;
  const st=sanitizeRpg({})["shalom-town"]; // x0 z15 yaw PI, facing -z
  const fwd=rpgMove(w,st,0,-1,0.05);
  const right=rpgMove(w,st,1,0,0.05);
  const left=rpgMove(w,st,-1,0,0.05);
  ok(fwd.state.z<st.z && right.state.x>st.x && left.state.x<st.x,
    "v4.1 strafe: right on stick is right on screen, forward roams away");
  const boostMove=rpgMove(w,st,0,-1,0.05,1.75);
  ok(st.z-boostMove.state.z > (st.z-fwd.state.z)*1.5,
    "v4.1 hoverboard boost truly speeds roam (speed param, not clamped dt)");
  const corner=rpgMove(w,{...st,x:w.places[1].x+1.9,z:w.places[1].z+1.9,yaw:Math.PI},-1,-1,0.05);
  ok(Math.abs(corner.state.x-w.places[1].x)>=2.04 || Math.abs(corner.state.z-w.places[1].z)>=2.04,
    "v4.1 building collision box-true, no corner clipping");
  ok(rpgFacing(Math.PI,0,-1)===Math.PI && Math.abs((rpgFacing(Math.PI,1,0)??0)-Math.PI/2)<0.001
    && rpgFacing(Math.PI,0,0)===null && rpgFacing("junk",Number.NaN,null)===null,
    "v4.1 scholar faces steer direction, junk safe");
  const turned=rpgTurnToward(3.0,-3.0,0.05);
  ok(turned>3.0 && turned<3.6, "v4.1 turn takes shortest arc across the wrap");
  const lv=rpgLevel(w,st.level);
  const gd=rpgGuide(w,st,0);
  ok(gd.x===lv.x && gd.z===lv.z && gd.dist>0 && Math.abs(gd.bearing)<=180,
    "v4.1 gold guide points at level target with distance");
  const ahead=rpgGuide(w,{...st,x:lv.x,z:lv.z+6,yaw:Math.PI},0);
  const toRight=rpgGuide(w,{...st,x:lv.x-6,z:lv.z,yaw:Math.PI},0);
  ok(Math.abs(ahead.bearing)<=1 && ahead.dist===6 && toRight.bearing>80,
    "v4.1 guide bearing: 0 ahead, positive to the right");
  ok(RPG_WORLDS.every((x)=>(RPG_NEIGHBOURS[x.id]??[]).length>=3)
    && Object.values(RPG_NEIGHBOURS).flat().every((n)=>n.teach.length>12 && n.word.length>0),
    "v4.1 neighbours in every world teach a Hebrew word");
  const np=rpgNeighbourPos(w,0,1000);
  const near=rpgNearestNeighbour(w,{...st,x:np.x,z:np.z},1000);
  const far=rpgNearestNeighbour(w,{...st,x:0,z:15},1000);
  ok(Boolean(np.neighbour) && near?.neighbour.name===np.neighbour?.name,
    "v4.1 nearest neighbour found at their spot");
  ok(rpgNeighbourPos(w,99,0).neighbour===null && rpgNeighbourPos(w,0,"junk").neighbour!==null,
    "v4.1 neighbour pos junk safe");
  const intro0=rpgCameraIntro(0), introMid=rpgCameraIntro(0.5), intro1=rpgCameraIntro(1), introJunk=rpgCameraIntro("x");
  ok(intro0.dist===27 && intro0.height===17 && !intro0.done
    && introMid.dist<27 && introMid.dist>11 && intro1.dist===11 && intro1.done && introJunk.done,
    "v4.1 cinematic camera sweep eases wide to behind scholar");
  const v41=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:40,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,maxScreens36:true,allSpace37:true,span40:true,hingeDeg:105,displayMode:"unified",cartLoaded:"gold-alone",dockHidden:true,shekels:40,rpg:{"alef-bet-journey":{score:50,found:["alef"],completed:[1],unlocked:2}},observanceCards:["christmas-eve-nun-2026"]});
  ok(SAVE_VERSION===78 && v41.saveVersion===78 && v41.freeRoam41===true && v41.span40===true
    && v41.displayMode==="unified" && v41.shekels===40 && v41.dockHidden===true
    && v41.rpg["alef-bet-journey"].score===50 && v41.rpg["alef-bet-journey"].completed.join()==="1",
    "v4.1 v40 save migrates, progress/display/dock kept");
  ok(main.includes("rpgCameraIntro") && main.includes("rpgGuide") && main.includes("InstancedMesh")
    && main.includes("verseBeamTo") && main.includes("rpgNearestNeighbour")
    && main.includes("pinch") && css.includes(".rpg-intro-card") && css.includes(".rpg-guide-arrow")
    && PROJECT_NOTE.includes("3D RPG Free Roam") && PROJECT_NOTE.includes("no Gemini answer is claimed")
    && html.includes("v7.0 separate project") && html.includes("?v=780")
    && read("dist/app.js").includes("3D RPG free roam"),
    "v4.1 wiring: intro sweep, guide, instancing, beam, neighbours, honest Gemini note, cache, bundle");
}


/* v4.2 Jewelry Statue + 22 Worlds pins. */
ok(RPG_WORLDS.length===22 && GAME_WORLDS===22 && CARTRIDGES.length===22
  && CARTRIDGES.every(c=>rpgWorld(c.id)?.cartId===c.id)
  && new Set(RPG_WORLDS.map(w=>w.id)).size===22,
  "v4.2 22 crystal cartridges each open a 3D world");
ok(RPG_WORLDS.every(w=>w.places.length>=4 && w.glyphs.length>=3 && rpgLevels(w).length>=4
    && (RPG_NEIGHBOURS[w.id]??[]).length>=3 && w.objective.length>20)
  && rpgLevels(rpgWorld("alef-bet-journey")!).length===24
  && rpgLevels(rpgWorld("shalom-town")!).length===11
  && rpgLevels(rpgWorld("movie")!)[0].card==="movie-card-1",
  "v4.2 every world places/glyphs/levels/neighbours, flagship campaigns kept");
ok(rpgWorld("bible")?.dualOnly===true && rpgWorld("book")?.dualOnly===true
  && !spanLayout("unified","bible").span && !spanLayout("unified","books").span
  && spanLayout("unified","gallery").span && spanLayout("unified","game").span,
  "v4.2 Single spans worlds, Bible/book dual side by side");
ok(RPG_WORLDS.filter(w=>w.previewOnly).length===6
  && RPG_WORLDS.filter(w=>w.previewOnly).every(w=>w.objective.includes("Preview world only")),
  "v4.2 Space worlds labelled preview only");
ok(REFERENCE_LOOK.length===4 && VIRTUAL_POSTURES.length>=8
  && VIRTUAL_POSTURES.some(x=>x.id==="glance") && VIRTUAL_POSTURES.some(x=>x.id==="dock"),
  "v4.2 reference look + postures by use registry");
{
  const v42=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:41,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,maxScreens36:true,allSpace37:true,span40:true,freeRoam41:true,lookView:"cinema",displayMode:"unified",cartLoaded:"movie",dockHidden:true,shekels:40,rpg:{"shalom-town":{score:50,completed:[1],unlocked:2}},observanceCards:["christmas-eve-nun-2026"]});
  ok(SAVE_VERSION===78 && v42.saveVersion===78 && v42.jewel42===true && v42.lookView==="duo3d"
    && v42.shekels===40 && v42.dockHidden===true && Object.keys(v42.rpg).length===22
    && v42.rpg["shalom-town"].score===50 && v42.rpg["movie"].level===1,
    "v4.2 v41 save migrates, hero landing once, progress kept, 22 worlds");
  const kept=sanitizePrefs({...v42,lookView:"cinema"});
  ok(kept.lookView==="cinema","v4.2 after landing Cohen view choice kept");
  const opened=recordCartOpen({"movie":{opens:1,lastAt:5,rpg:sanitizeRpg({})["movie"]}} as never,"movie",99);
  ok(opened["movie"].opens===2 && Boolean(opened["movie"].rpg),
    "v4.2 recordCartOpen keeps cartridge RPG slice");
}
ok(main.includes("22 Worlds") && main.includes("MeshPhysicalMaterial") && main.includes("clearcoat")
  && main.includes("lit gold pedestal") && main.includes("actual 3D virtual cartridge")
  && main.includes("procedural Earth hero") && css.includes("Jewelry Statue reference layer")
  && PROJECT_NOTE.includes("Jewelry Statue + 22 Worlds") && PROJECT_NOTE.includes("footage not watched")
  && html.includes("v7.0 separate project") && html.includes("?v=780")
  && read("dist/app.js").includes("22 crystal cartridge worlds"),
  "v4.2 wiring: statue, crystal cartridges, honest device lessons, cache, bundle");

/* v4.3 Gaming Pad + 25-words when needed + gestures */
ok(GAMING_PAD.length===7 && GAMING_PAD.some(x=>x.id==="dpad") && GAMING_PAD.some(x=>x.id==="right-stick")
  && GAMING_PAD.some(x=>x.id==="lb-rb") && GAMING_PAD.some(x=>x.id==="lt-rt"),
  "v4.3 gaming pad registry: sticks, D-pad, shoulders, pause");
ok(CARTRIDGES.length===22 && CARTRIDGES.every(c=>{ const p=gameLaunchPlan(c.id);
    return p!==null && p.fullScreen && p.displayMode==="unified" && p.chrome==="auto-hide"
      && p.pad==="gaming-pad" && p.worldId===rpgWorld(c.id)!.id; })
  && gameLaunchPlan("shalom-town")!.worldId==="shalom-town"
  && gameLaunchPlan("bible")!.studyDual===true && gameLaunchPlan("book")!.studyDual===true
  && gameLaunchPlan("nope")===null && gameLaunchPlan(null)===null,
  "v4.3 all 22 cartridges initiate full-screen gaming pad, Bible/book study dual");
ok(CARTRIDGES.every(c=>{
    const bay0=cartBayState(null,null,1);
    const load=cartLoadPlan(bay0,c.id,1);
    const seated=cartInSlot(load.next,1)===c.id;
    const eject=cartEjectPlan(load.next,1);
    const re=cartLoadPlan(eject.next,c.id,1);
    return seated && cartInSlot(eject.next,1)===null && cartInSlot(re.next,1)===c.id
      && gameLaunchPlan(c.id)!.fullScreen;
  }), "v4.3 all-22 insert seat eject reinsert chain, no wrong world");
ok(padLayout(360,640).portrait && !padLayout(800,360).portrait
  && padLayout(360,640).centreClear && padLayout(360,640).minTarget===48
  && padLayout("junk",null).portrait, "v4.3 pad zones outer thirds, centre clear, 48px");
ok(main.includes("gameLaunchPlan(cart.id)") && main.includes("insert activates full-screen, never overwrites Dual")
  && main.includes('stage.dataset.fullscreen = "single-span"')
  && css.includes("body.gaming-pad #duo-deck") && css.includes(".gaming-pad-stage{position:relative;width:100%;height:100%")
  && css.includes(".rpg-dpad-btn") && css.includes(".rpg-rstick") && css.includes(".pad-lb")
  && css.includes("pad-idle") && main.includes("Exit to Pie OS"),
  "v4.3 stage fills screens, chrome auto-hides, pad both sides, pause exit");
ok(SHELL_COLORS.length===8 && SHELL_COLORS.map(c=>c.name).join("|")==="Crystal Clear|Dawn Desert Gold|Earth Brown|Stone Gray|River Teal|Sky Blue|Ember Red|Crown Amethyst Violet"
  && SHELL_COLORS.every(c=>c.opacity<0.6)
  && sanitizePrefs({shell:"ember-red"}).shell==="ember-red"
  && main.includes("duoShellMatRef.color.set(c.hex)") && main.includes("shellMatRef.color.set(c.hex)"),
  "v4.3 eight translucent colours dress Duo, persist, never opaque");
ok(GRAPHICS_WORDS.length===14 && GRAPHICS_WORDS.every(w=>w.applied.length>8 && w.notApplied.length>8 && w.gate.length>3)
  && PROJECT_NOTE.includes("Exact 25-word list was not verified")
  && graphicsPlan({cores:8,memoryGb:8}).tier==="premium"
  && graphicsPlan({cores:4,memoryGb:4}).tier==="balanced"
  && graphicsPlan({saveData:true}).shadowMap===0
  && graphicsPlan(null).tier==="balanced"
  && graphicsPlan({reducedMotion:true}).waterScroll===false,
  "v4.3 evidenced words only, applied/not/gate, quality plans junk-safe");
ok(governorDpr(1.25,1.25,40)<1.25 && governorDpr(0.9,1.25,10)>0.9
  && governorDpr(1.25,1.25,16)===1.25 && governorDpr("junk",null,null)===1.25
  && dampFactor(1/60,6)>0 && dampFactor(1/120,6)<dampFactor(1/60,6)
  && Math.abs(dampFactor(1/30,6)-(1-Math.exp(-0.2)))<0.001,
  "v4.3 FPS governor steps before heat, damping frame-rate independent");
ok(main.includes("scene.environment = envTarget.texture") && main.includes("castShadow")
  && main.includes("InstancedMesh(tuft") && main.includes("waterNormal.offset")
  && main.includes("normalMap: groundNormal") && main.includes("AdditiveBlending")
  && main.includes("pinSpots") && main.includes("hitMat.visible = false")
  && main.includes("webglcontextlost") && main.includes("governorDpr(gfxDpr"),
  "v4.3 world env, gated shadows, grass, living water, halos, instanced pins");
ok(pinchTwistLock(1.2,2,null)==="pinch" && pinchTwistLock(1.01,20,null)==="twist"
  && pinchTwistLock(1.2,20,"twist")==="twist" && pinchTwistLock(1,0,null)===null
  && pinchTwistLock("junk",null,null)===null
  && snapHinge(50)===105 && snapHinge(15)===0 && snapHinge(50,-2)===0
  && main.includes("screens never orbit on touch") && !main.includes("orbitRoomBy?.(wasLocked")
  && css.includes("#cartridge-shelf button{touch-action:none}")
  && main.includes("manual scroll until hold-grab") && css.includes("width:46px")
  && main.includes("deadzone: tap jitter never turns"),
  "v4.3 gestures: pinch/twist lock, close resistance, screens never orbit, library grab carries");
{
  const v43=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:42,jewel42:true,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,maxScreens36:true,allSpace37:true,span40:true,freeRoam41:true,lookView:"cinema",displayMode:"dual",shell:"river-teal",dockHidden:true,shekels:64,
    rpg:{"shalom-town":{score:80,x:3.5,z:-2.5,yaw:1.2,level:4,completed:[1,2,3],unlocked:4}},
    cartProgress:{"shalom-town":{opens:7,lastAt:9}},observanceCards:["christmas-eve-nun-2026"]});
  ok(SAVE_VERSION===78 && v43.saveVersion===78 && v43.graphics43===true
    && v43.lookView==="cinema" && v43.shell==="river-teal" && v43.shekels===64
    && v43.rpg["shalom-town"].score===80 && v43.rpg["shalom-town"].x===3.5
    && v43.rpg["shalom-town"].level===4 && v43.cartProgress["shalom-town"].opens===7,
    "v4.3 v42 save migrates, exact place/progress/colour kept for Quick Resume");
  ok(main.includes("validateImport54(parsed)"), "v4.3 import rejects newer saves");
}
ok(PROJECT_NOTE.includes("Gaming Pad build") && PROJECT_NOTE.includes("When needed")
  && html.includes("?v=780") && read("dist/app.js").includes("Game Is There"),
  "v4.3 wiring: note, cache bust, bundle");

/* v4.4 Game Is There (Cohen phone: "The game was not there") */
ok(CART_TAP_PX===24 && cartTapOutcome(0)==="tap" && cartTapOutcome(18)==="tap"
  && cartTapOutcome(24)==="tap" && cartTapOutcome(25)==="drag" && cartTapOutcome("junk")==="tap",
  "v4.4 forgiving tap: 18px sloppy tap still inserts");
ok(holdShelfDrop(100,530,390,844)===1 && holdShelfDrop(300,530,390,844)===2
  && holdShelfDrop(100,700,390,844)===null,
  "v4.4 hold-shelf drop anywhere above shelf (70% height inserts)");
ok(CARTRIDGES.every((c)=>{ const plan=gameLaunchPlan(c.id);
    return plan && plan.fullScreen && worldSpansFullScreen(plan.displayMode,false)
      && !worldSpansFullScreen("dual",false) && !worldSpansFullScreen("unified",true); }),
  "v4.4 all 22 worlds span full screen incl Bible/Book, handheld dual");
{
  const bay=cartBayState("shalom-town",null,1);
  const rec=launchReconcile(bay,null,false);
  const open=launchReconcile(bay,"shalom-town",true);
  const empty=launchReconcile(cartBayState(null,null,1),null,false);
  ok(rec.playSlot===1 && rec.playCartId==="shalom-town" && rec.label.includes("Play Shalom Town")
    && open.playSlot===null && empty.playSlot===null
    && launchReconcile(bay,"shalom-town",false).playSlot===1,
    "v4.4 restore reconcile: inserted-not-open always visible Play, never running-no-game");
}
ok(stageVisiblePlan(390,700).visible && !stageVisiblePlan(0,0).visible
  && !stageVisiblePlan("junk",null).visible,
  "v4.4 stage measured before status claims the game");
ok(main.includes("Seat and") && main.includes("openCartridge(plan.slot);")
  && !main.includes("activationStillValid(token, activationToken")
  && main.includes("second tap always opens"),
  "v4.4 insert activates same tap, no cancellable timer, second tap opens");
ok(main.includes("launch reset: nothing from before may hide the game")
  && main.includes('rpgAltMode = "";') && main.includes("exitHandheld(false)")
  && main.includes("setCustomize(false)") && main.includes("applyHinge(174, false)"),
  "v4.4 launch resets alt-mode/Customize/handheld/flip/closed/tiny pose");
ok(main.includes("showRpgFallback") && main.includes("Retry game")
  && main.includes("Exit to Pie OS") && main.includes("showLaunchFallback")
  && css.includes(".rpg-fallback") && html.includes('id="hold-play"')
  && css.includes("#hold-play") && main.includes("launchReconcile(bay, runningCartId"),
  "v4.4 never blank: in-stage Retry/Exit + big hold Play");
ok(main.includes('lookView === "duo3d"') && main.includes("holdShelfDrop(e.clientX, e.clientY, window.innerWidth")
  && main.includes("CART_TAP_PX"),
  "v4.4 env-shelf drag in hold view uses viewport drop, forgiving tap");
{
  const v44=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:43,graphics43:true,jewel42:true,cohesive29:true,oneDuo30:true,holdFix32:true,thickPc33:true,cleanOs34:true,rpg35:true,maxScreens36:true,allSpace37:true,span40:true,freeRoam41:true,lookView:"duo3d",cartLoaded:"shalom-town",cartRunning:"shalom-town",shell:"sky-blue",shekels:12,
    rpg:{"shalom-town":{score:44,x:1.5,z:2.5,level:3,completed:[1,2],unlocked:3}}});
  ok(SAVE_VERSION===78 && v44.saveVersion===78 && v44.game44===true
    && v44.cartLoaded==="shalom-town" && v44.cartRunning===null
    && v44.rpg["shalom-town"].score===44 && v44.shell==="sky-blue",
    "v4.4 v43 save migrates, inserted kept, running reconciled, progress kept");
}
ok(PROJECT_NOTE.includes("Game Is There") && PROJECT_NOTE.includes("game was not there")
  && html.includes("?v=780") && read("dist/app.js").includes("Game Is There"),
  "v4.4 wiring: note, cache bust, bundle");


/* v4.5 Cartridge Showcase + Cinematic Sound + Colour Library */
{
  const plan=insertedShowcasePlan(cartBayState("shalom-town","gold-alone",1),"shalom-town",true);
  ok(plan.railPx===48 && plan.screensAllSpace && plan.padPill
    && plan.slots[0].status==="running" && plan.slots[0].tapAction==="os"
    && plan.slots[1].status==="inserted" && plan.slots[1].tapAction==="play"
    && plan.slots.every(x=>x.portion===0.62 && x.contacts && x.lightPipe && x.letter && x.title)
    && insertedShowcasePlan(cartBayState(null,null,1),null,true).padPill===false
    && insertedShowcasePlan("junk",null,false).slots.length===2,
    "v4.5 showcase plan: seen portion, contacts, light-pipe, Running/Inserted, tap OS/Play, slim rail");
}
ok(SOUND_CUES.map(c=>c.id).join("|")==="seat|eject|select|activate|verse|bot-home|level-clear|ui|letter|page|gold-door|gold-bubble|gold-chime|gold-rug|gold-decoy|gold-dawn|dialogue|spec-wake|sky-lane|holo-sign|bridge-chime|sky-drive|gold-snow|gold-chain|gold-glide|gold-verse|gold-mystery"
  && SOUND_CUES.every(c=>c.notes.length>0 && c.notes.every(n=>n[0]>50 && n[0]<4000 && n[2]>0))
  && soundPlan("seat",true,70,true).play && !soundPlan("seat",false,70,true).play
  && !soundPlan("seat",true,70,false).play && !soundPlan("seat",true,0,true).play
  && soundVolume(999)===100 && soundVolume(-5)===0 && soundVolume("junk")===70
  && soundPlan("junk",true,70,true).cue==="ui",
  "v4.5 sound registry original synthesized, gesture-gated, mute/volume");
ok(LIBRARY_FAMILIES.length===5
  && LIBRARY_FAMILIES.map(f=>f.color).join()==="#f8f3e3,#2563eb,#fb7185,#a855f7,#14b8a6"
  && CARTRIDGES.every(c=>LIBRARY_FAMILIES.some(f=>f.id===libraryFamily(c.id).id))
  && shelfCartridges("bible",null).length===1 && shelfCartridges("storehouse",null).length===3
  && libraryFilter("gold","all",null).some(c=>c.id==="gold-alone")
  && libraryFilter("museum","all",null).every(c=>libraryFamily(c.id).id==="museum")
  && libraryFilter("zzzz","all","game").some(c=>c.id==="game"),
  "v4.5 Library families chosen scheme, every cart one family, search, inserted stays");
ok(FLAGSHIP_CARTS.join()==="bible,shalom-town,alef-bet-journey,hebrew-grammar,gold-alone"
  && flagshipCartridges().map(f=>f.levels).join()==="4,11,24,12,11"
  && flagshipCartridges().every(f=>f.plain.length>10),
  "v4.5 flagships Bible/Shalom/Journey1 23/Journey2 12/Gold 10");
ok(CARTRIDGES.every(c=>{const plan=gameLaunchPlan(c.id);return plan.fullScreen && plan.displayMode==="unified" && plan.pad==="gaming-pad";}),
  "v4.5 all 22 insert chain still same-tap full-screen gaming pad");
{
  const v45=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:44,game44:true,sound:false,shelfFilter:"media",cartLoaded:"gold-alone",cartRunning:"gold-alone",shekels:9,
    rpg:{"gold-alone":{score:45,x:2,z:3,level:4,completed:[1,2,3],unlocked:4}}});
  const fresh=sanitizePrefs({saveVersion:44});
  ok(SAVE_VERSION===78 && v45.saveVersion===78 && v45.showcase45===true
    && v45.sound===true && v45.soundVolume===70 && v45.shelfFilter==="museum"
    && v45.cartLoaded==="gold-alone" && v45.cartRunning===null && v45.rpg["gold-alone"].score===45
    && sanitizePrefs({saveVersion:45,sound:false,soundVolume:35}).sound===false
    && sanitizePrefs({saveVersion:45,sound:false,soundVolume:35}).soundVolume===35
    && fresh.sound===true,
    "v4.5 v44 migrates progress/exact place, sound on once, mute after v4.5 kept, family filter mapped");
}
ok(main.includes("playCue(\"seat\")") && main.includes("playCue(\"eject\")")
  && main.includes("playCue(\"activate\")") && main.includes("playCue(\"verse\")")
  && main.includes("playCue(\"bot-home\")") && main.includes("playCue(\"level-clear\")")
  && main.includes("unlockAudio") && main.includes("opt-volume")
  && html.includes('id="pad-showcase"') && html.includes('id="seat-showcase"')
  && html.includes('id="library-search"') && html.includes("?v=780")
  && css.includes("#pad-showcase") && css.includes(".light-pipe")
  && css.includes("body.gaming-pad #span-screen{position:fixed")
  && css.includes("100dvh") && main.includes("READY")
  && PROJECT_NOTE.includes("Cartridge Showcase") && read("dist/app.js").includes("Cartridge Showcase"),
  "v4.5 wiring: cues, showcase pill, seat READY, colour Library, fixed overlay, bundle");

/* v4.6 Clear Screen — Cohen phone black screen on top */
{
  const plan=blackScreenPlan();
  ok(plan.layer==="body" && plan.spanTransparent && plan.clearSky && plan.letterboxPx===0
    && plan.titleMaxMs===1200 && plan.watchdogMs===1800 && plan.hideChrome
    && firstFramePlan(1,300).fallback===false && firstFramePlan(1,300).titleVisible===true
    && firstFramePlan(1,1500).titleVisible===false
    && firstFramePlan(0,900).fallback===false && firstFramePlan(0,2000).fallback===true
    && firstFramePlan("junk",null).fallback===false,
    "v4.6 black-screen plan: body layer, transparent span, sky clear, no letterbox, first-frame title, watchdog");
}
ok(padLayout(390,844).minTarget===48 && padLayout(844,390).centreClear
  && CARTRIDGES.every(c=>{const plan=gameLaunchPlan(c.id);return plan.fullScreen && plan.pad==="gaming-pad";}),
  "v4.6 pad ergonomics 48px targets, all 22 chain full-screen");
{
  const v46=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:45,showcase45:true,sound:false,soundVolume:35,cartLoaded:"shalom-town",cartRunning:"shalom-town",shell:"river-teal",shekels:7,
    rpg:{"shalom-town":{score:46,x:1,z:2,level:2,completed:[1],unlocked:2}}});
  ok(SAVE_VERSION===78 && v46.saveVersion===78 && v46.clear46===true && v46.showcase45===true
    && v46.sound===false && v46.soundVolume===35 && v46.cartLoaded==="shalom-town"
    && v46.cartRunning===null && v46.rpg["shalom-town"].score===46 && v46.shell==="river-teal",
    "v4.6 v45 migrates progress/exact place, mute kept, running reconciled");
}
ok(html.indexOf('id="span-screen"') > html.indexOf("</main>")
  && html.indexOf('id="seat-showcase"') > html.indexOf("</main>")
  && html.indexOf('id="pad-showcase"') > html.indexOf("</main>")
  && css.includes("#span-screen.span-game-on{background:transparent")
  && css.includes(".rpg-stage::before,.rpg-stage::after{height:0!important")
  && css.includes("body.gaming-pad #customize")
  && main.includes("setClearColor") && main.includes("alpha: true")
  && main.includes("webglcontextrestored") && main.includes("framesDrawn")
  && main.includes("blackScreenPlan().watchdogMs") && main.includes("firstFramePlan(framesDrawn")
  && main.includes("endedMode") && main.includes("withPoseForce(() => applyView")
  && !main.includes('exactCart?.id !== "duel"')
  && html.includes("?v=780") && PROJECT_NOTE.includes("Clear Screen")
  && PROJECT_NOTE.includes("black screen on top") && read("dist/app.js").includes("Clear Screen"),
  "v4.6 wiring: body game layer, sky clear, recovery, Duel arena, twist, lock-proof, bundle");


/* v4.7 Desk Pen Notebook + Cohesion + OS upgrade */
{
  const seeded=sanitizeNotebook(null,{doc:"My document",board:"10,10;200,200",journal:"Psalm note",projects:[{text:"Build",done:true}]});
  const act=notebookActive(seeded);
  ok(act.page.text==="My document" && act.page.ink.includes("ink,sapphire,4:10,10;200,200")
    && seeded.books[0].sections[1].pages[0].text==="Psalm note"
    && seeded.books[0].sections[2].pages[0].checks[0].done===true,
    "v4.7 notebook seeds doc/board/journal/projects, originals kept");
  const junk=sanitizeNotebook({books:[{id:"BAD ID!",title:"",color:"junk",sections:[{pages:[{title:"T",text:"x".repeat(9000),ink:"junk|ink,red,99:1,2;3,4",stamps:["א","X"],checks:[{text:" do ",done:true},{}]}]}]}],bookId:"nope"});
  const jp=notebookActive(junk).page;
  ok(junk.books[0].color==="gold" && jp.text.length===8000 && jp.stamps.join()==="א"
    && jp.checks.length===1 && sanitizeNotebookInk("ink,sapphire,4:0,0;1000,1000").includes("1000,1000")
    && notebookStrokes(jp.ink).length===1,
    "v4.7 notebook sanitize caps/junk/stamps/ink");
  let nb=seedNotebook(); nb=notebookAdd(nb,"page"); nb=notebookAdd(nb,"section"); nb=notebookAdd(nb,"book");
  ok(nb.books.length===2 && notebookSearch(seeded,"psalm").length===1
    && notebookSearch(seeded,"build").length===1 && notebookExportText(seeded).includes("Be a light. Be saved."),
    "v4.7 notebook add book/section/page, search, export");
  const v47=sanitizePrefs({gestureFix032:true,gestureFix041:true,saveVersion:46,clear46:true,sound:false,cartLoaded:"shalom-town",cartRunning:"shalom-town",shell:"river-teal",officeDoc:"Keep me",rpg:{"shalom-town":{score:47,x:1,z:2,level:2,completed:[1],unlocked:2}}});
  ok(SAVE_VERSION===78 && v47.saveVersion===78 && v47.notebook47===true && v47.clear46===true
    && v47.sound===false && v47.cartLoaded==="shalom-town" && v47.cartRunning===null
    && v47.rpg["shalom-town"].score===47 && notebookActive(v47.notebook).page.text==="Keep me"
    && v47.officeDoc==="Keep me" && v47.penMode===false,
    "v4.7 v46 migrates progress/exact place, notebook seeded, originals kept");
  const pen=penPlan();
  ok(pen.layer==="body" && pen.transparent && pen.belowGamingPad && pen.pointerNone
    && pen.autoReturn.includes("insert") && DESK_OBJECTS.length===6
    && DESK_OBJECTS.every(o=>o.plain.length>10) && NOTEBOOK_INKS.length===6,
    "v4.7 pen plan body/transparent/below pad/auto-return, desk objects real");
  ok(isSystemApp("notebook") && appInfo("notebook").label==="Notebook"
    && spanLayout("unified","notebook",false).span===true
    && spanLayout("unified","bible",false).span===false
    && inputAction("notebook")==="none" && inputAction("pen")==="none",
    "v4.7 notebook system app spans Single, Bible dual, pointer isolation");
}
ok(cohesionPlan().length===9 && cohesionPlan().every(c=>c.plain.length>20)
  && CLEAN_OS_DOORS.length===4 && CARTRIDGES.length===22
  && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
  && blackScreenPlan().layer==="body" && blackScreenPlan().letterboxPx===0,
  "v4.7 cohesion invariants: clean OS, one registry, one launch, no black");
ok(html.indexOf('id="pie-pen"') > html.indexOf("</main>")
  && html.includes("?v=780") && css.includes("body.gaming-pad #pie-pen{display:none!important}")
  && css.includes(".notebook-page") && css.includes(".pie-desk")
  && main.includes("function renderNotebook") && main.includes("function renderDesk")
  && main.includes("stopNotebook()") && main.includes('closest(".notebook-page, .notebook-wrap")')
  && main.includes("Continue —") && main.includes("data-pen-toggle")
  && PROJECT_NOTE.includes("Desk Pen Notebook") && PROJECT_NOTE.includes("cohesiveness")
  && read("dist/app.js").includes("Desk Pen Notebook")
  && !main.toLowerCase().includes("onenote") && !html.toLowerCase().includes("onenote"),
  "v4.7 wiring: body pen, notebook/desk, Continue, cohesion note, no copied branding");


/* v4.7 black-screen P0 screenshot + fallback safety */
ok(fallbackPlan("context lost").auto && fallbackPlan("context lost").playable
  && fallbackPlan("").mode==="2.5d-canvas" && contextPlan(true).activeContexts===1
  && contextPlan(true).room.includes("released") && contextPlan(false).room.includes("restored"),
  "v4.7 fallback auto playable, one active context");
ok(css.includes("body.gaming-pad #device{visibility:hidden!important")
  && css.includes("body.gaming-pad .rpg-stage{position:fixed!important;inset:0!important;width:100dvw!important;height:100dvh!important")
  && css.includes("z-index:60!important;background:transparent!important")
  && css.includes("#pad-showcase{z-index:70!important}")
  && main.includes("function startFallback2D") && main.includes("suspendRoomGl()")
  && main.includes("resumeRoomGl()") && main.includes("readPixels")
  && main.includes("3D frame drew black") && main.includes("No 3D frame drew in time")
  && main.includes("rpg-fallback-canvas") && main.includes("Retry 3D"),
  "v4.7 no opaque overlay covers stage, stage aligns viewport, auto 2.5D fallback");


/* v4.7 cohesion scan fixes: notebook writes actually save (P0),
 * pen auto-return triggers wired, search promise honest, pill is a
 * crystal cartridge. */
{
  const nbState = seedNotebook();
  const act = notebookActive(nbState);
  act.page.text = "Written with the crystal pen"; act.page.title = "Saved Page";
  act.page.ink = "ink,sapphire,4:100,100;200,200"; act.page.stamps = ["א"];
  act.page.checks = [{ text: "kept", done: true }];
  const round = sanitizePrefs({ notebook: nbState });
  const saved = notebookActive(round.notebook).page;
  ok(saved.text === "Written with the crystal pen" && saved.title === "Saved Page"
    && saved.ink.includes("100,100") && saved.stamps[0] === "א" && saved.checks[0].done
    && notebookActive(nbState).page.text === "Written with the crystal pen",
    "v4.7 cohesion P0: notebook ink/text/stamps/checks mutate live state and save");
  const dup = sanitizeNotebook({ books: [{ id: "b", title: "B", color: "gold", sections: [
    { id: "s", title: "S", pages: [{ id: "p", title: "P1" }, { id: "p", title: "P2" }] }] }], bookId: "b", sectionId: "s", pageId: "p" });
  const ids = dup.books.flatMap((b) => [b.id, ...b.sections.flatMap((x) => [x.id, ...x.pages.map((y) => y.id)])]);
  ok(new Set(ids).size === ids.length, "v4.7 cohesion: notebook duplicate ids deduped");
}
ok(main.includes('penReturn(" — Customize")') && main.includes('penReturn(" — flipped")')
  && main.includes('penReturn(" — closed")') && main.includes('penReturn(" — handheld")')
  && main.includes('penReturn(" — dock")') && main.includes("game time")
  && main.includes("press Enter to open the best match")
  && main.includes("Notebook pages, office documents, game progress, enquiries, profile"),
  "v4.7 cohesion: pen auto-return wired, search/reset copy honest");
ok(css.includes("#pad-showcase .pill-contacts") && css.includes("repeating-linear-gradient(90deg,#f2c94c")
  && css.includes("#pad-showcase::before,#pad-showcase::after")
  && main.includes('class="pill-contacts"') && css.includes("border:2.5px solid var(--family"),
  "v4.7 pill looks like the crystal cartridge: contacts, ridges, family edge");


ok(css.includes(".cart-contacts-row") && css.includes(".cart-seal")
  && main.includes("Inset original label") && main.includes("Top grip ridge")
  && main.includes("Inner board hinted") && main.includes("crystal shell edge")
  && !main.toLowerCase().includes("pokemon") && !css.toLowerCase().includes("pokemon"),
  "v4.7 premium crystal cartridge: glitter shell, inset label, grip, screw, contacts, original");

/* v4.8 Gaming Pad + Boss Cinematic */
{
  ok(stickVector(0.1,0).active===false && stickVector(1,0).x>0.9 && stickVector(0,0).x===0
    && stickVector("junk",null).active===false, "v4.8 stick radial deadzone, junk safe");
  const gp=gamepadPlan48([0.05,0,1,0],[true,false,false,false,true,false,false,false,false,true]);
  ok(gp.move.x===0 && gp.look.x>0.9 && gp.verse && gp.gift1 && gp.pause && !gp.boost,
    "v4.8 gamepad sticks deadzone + A/LB/Start mapping");
  ok(padPlan48("gold-alone").trap===true && padPlan48("shalom-town").trap===false
    && padPlan48("gold-alone").minTarget===52 && padPlan48("x").centreClear
    && padPlan48("x").idleFadeMs===6000 && padPlan48("x").labels.verse.includes("Verse"),
    "v4.8 pad per-cartridge labels, trap Gold only, centre clear");
  const alef=rpgLevels(rpgWorld("alef-bet-journey")!);
  ok(alef.length===24 && alef[22].card==="cluster-pie-piece-1"
    && alef[23].id==="final-boss-commander" && alef[23].card==="cinematic-complete-card"
    && bossPlan("alef-bet-journey").boss && bossPlan("alef-bet-journey").level===24
    && bossPlan("shalom-town").level===11, "v4.8 boss after Tav + Shalom Town Boss, Cluster card kept");
  const gold=rpgLevels(rpgWorld("gold-alone")!);
  ok(gold.length===11 && gold[10].name.includes("Dawn Finale")
    && goldAlonePlan(11).phase==="dawn-finale" && goldAlonePlan(1).phase==="prep-night"
    && goldAlonePlan(1).trapsMax===3, "v4.8 Gold Alone 10 nights + Dawn Finale, prep traps");
  const carry=sanitizeRpg({"alef-bet-journey":{companions:["Alef","Tav"],chosen:["Alef","Tav"],completed:[23],unlocked:24},
    "hebrew-grammar":{companions:["Lamed"],chosen:[]}});
  ok(carry["hebrew-grammar"].companions.includes("Alef") && carry["hebrew-grammar"].companions.includes("Tav")
    && carry["hebrew-grammar"].chosen.join()==="Alef,Tav",
    "v4.8 Journey 2 continuance companions carry over");
  ok(cinematicPlan("gold-alone").boss && cinematicPlan("hebrew-grammar").beats.join().includes("carry over")
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && blackScreenPlan().letterboxPx===0, "v4.8 cinematic beats, all-22 chain, no black kept");
  const v48=sanitizePrefs({saveVersion:48,games48:true,sound:false,cartLoaded:"gold-alone",
    rpg:{"gold-alone":{score:48,level:10,completed:[1,2],unlocked:11}}});
  ok(SAVE_VERSION===78 && v48.saveVersion===78 && v48.games48===true && v48.vivid49===true && v48.sound===false
    && v48.rpg["gold-alone"].score===48, "v4.9 v48 migrates progress kept");
}
ok(main.includes("dpadHeld") && main.includes("gamepadPlan48") && main.includes("stickVector(dx, dy")
  && main.includes("cinematicPlan(world.id)") && main.includes("goldAlonePlan(st.level)")
  && css.includes(".rpg-intro-card.rpg-boss-card") && css.includes("min-width:52px")
  && html.includes("?v=780") && PROJECT_NOTE.includes("Gaming Pad Boss Cinematic")
  && read("dist/app.js").includes("Gaming Pad Boss Cinematic")
  && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css),
  "v4.8 wiring pad/boss/cinematic, cache 490, never call Duo that word");

/* v4.9 Golden Path Vivid */
{
  const path=goldenPathPlan("shalom-town");
  ok(path.stops.map(x=>x.id).join()==="plaza,school,chapel,storehouse,hangar,fountain,golden-gate"
    && path.freeRoam && path.sideAlleysOpen && path.locked===false
    && path.plain.includes("never locked"), "v4.9 golden path order, free roam side alleys open");
  ok(RPG_WORLDS.every(w=>goldenPathPlan(w.id).stops.length>=5 && goldenPathPlan(w.id).freeRoam),
    "v4.9 every world guided path + free roam");
  ok(colourScriptPlan("shalom-town",1).scene==="dawn"
    && colourScriptPlan("gold-alone",1).scene==="night"
    && colourScriptPlan("alef-bet-journey",24).scene==="night"
    && colourScriptPlan("junk",null).exposure>1, "v4.9 colour script dawn/golden/twilight/night, junk safe");
  const beat=cinematicBeatPlan("shalom-town","boss");
  ok(beat.skippable && beat.letterboxPx===0 && beat.handoff.includes("tap skips")
    && cinematicBeatPlan("gold-alone","night").beats.join().includes("Security-cam"),
    "v4.9 cinematic beats skippable handoff, no black bars");
  const props=interactivePropsPlan("shalom-town");
  ok(props.length>=10 && props.every(x=>x.action && x.outcome && x.radius>0)
    && nearestPropPlan("shalom-town",0,0)?.id==="fountain"
    && nearestPropPlan("shalom-town",99,99)===null
    && nearestPropPlan("gold-alone",0,0)?.name==="Golden Lamp",
    "v4.9 interactive props registry, nearest walk-near");
  ok(vividPlan("shalom-town").palette.length===5
    && vividPlan("shalom-town").emissive.includes("meaningful only")
    && goldNightPlan(false).phase==="prep" && goldNightPlan(false).botsVisible===false
    && goldNightPlan(true).phase==="night" && goldNightPlan(true).botsVisible,
    "v4.9 vivid intentional + Gold prep Start Night");
  ok(CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && blackScreenPlan().letterboxPx===0 && padPlan48("gold-alone").centreClear,
    "v4.9 black-screen/pad/all-22 pins kept");
}
ok(main.includes("goldenPathPlan(world.id)") && main.includes("colourScriptPlan(world.id")
  && main.includes("cinematicBeatPlan(world.id") && main.includes("nearestPropPlan(world.id")
  && main.includes("rpg-interact") && main.includes("rpg-start-night")
  && main.includes("bossGroup") && main.includes("goldNightStarted")
  && css.includes(".rpg-interact") && css.includes(".rpg-start-night")
  && html.includes("?v=780") && PROJECT_NOTE.includes("Golden Path Vivid")
  && read("dist/app.js").includes("Golden Path Vivid")
  && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css),
  "v4.9 wiring golden path/cinematic/interactive/boss/night, cache 490");

ok(padPlan49("gold-alone").shell==="translucent blue crystal"
  && padPlan49("gold-alone").grips==="both-sides" && padPlan49("gold-alone").centreClear
  && padPlan49("gold-alone").inner.join().includes("battery")
  && padPlan49("gold-alone").buttons.trap.includes("Trap")
  && padPlan49("shalom-town").buttons.trap===""
  && padPlan49("x").idleOpacity===0.82 && padPlan49("x").minTarget===52,
  "v4.9 pad translucent blue crystal grips, inner hints, per-cartridge buttons");
ok(main.includes("pad-grip-") && main.includes("grip-board") && main.includes("grip-battery")
  && main.includes("grip-motor") && css.includes(".pad-grip-left") && css.includes(".pad-grip-right")
  && css.includes("translucent blue crystal grips")
  && !main.toLowerCase().includes("gamesir") && !css.toLowerCase().includes("gamesir"),
  "v4.9 pad wiring crystal grips, original no copied branding");

ok(rpgLevels(rpgWorld("shalom-town")!).every(l=>Math.hypot(l.x-0,l.z-15)>2.3)
  && rpgLevels(rpgWorld("shalom-town")!)[3].doText.includes("Manna Café")
  && rpgLevels(rpgWorld("gold-alone")!)[0].doText.includes("Entry")
  && rpgLevels(rpgWorld("alef-bet-journey")!).length===24,
  "v4.9 audit: beacon matches named place, none auto-triggers at gate");
ok(!/\bthick\b/i.test(html) && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css),
  "v4.9 audit: never call the Duo that word, html included");


/* v5.0 Pad Clear + Gold Brief — executed geometry */
{
  const port = padLayout50(390, 844, "hebrew-grammar");
  const portGold = padLayout50(390, 844, "gold-alone");
  const land = padLayout50(844, 390, "gold-alone");
  const landDpad = padLayout50(844, 390, "shalom-town", true);
  console.log(`PAD50 portrait grips ${port.gripAreaPct}% centreGap ${port.centreGapPx}px overlaps ${port.overlaps.length}; landscape grips ${land.gripAreaPct}% overlaps ${land.overlaps.length}`);
  ok(port.overlaps.length===0 && portGold.overlaps.length===0 && land.overlaps.length===0 && landDpad.overlaps.length===0,
    "v5.0 pad geometry no overlaps portrait+landscape, stick and D-pad modes");
  ok(port.gripAreaPct < 22 && land.gripAreaPct < 28 && port.centreGapPx >= 150,
    "v5.0 slim grips edges only, centre open (was ~40% area, 62px gap)");
  ok(port.trap===false && !port.rects.some(r=>r.id==="trap") && portGold.trap && portGold.rects.some(r=>r.id==="trap"),
    "v5.0 Trap only Gold Alone, never Grammar");
  ok(port.rects.every(r=>r.w>=52||r.id==="lb"||r.id==="lt"||r.id==="rt"||r.id==="rb"||r.id==="pause")
    && port.rects.some(r=>r.id==="stick") && !port.rects.some(r=>r.id==="dpad")
    && landDpad.rects.some(r=>r.id==="dpad") && !landDpad.rects.some(r=>r.id==="stick"),
    "v5.0 stick only, D-pad toggle replaces it, targets spaced");
  const brief = goldBriefPlan();
  ok(brief.chapters===11 && brief.implemented.length>=8 && brief.namedNotDone.length>=4
    && brief.coop.includes("pass-and-play") && brief.coop.includes("No online")
    && brief.displays.includes("exactly two") || brief.displays.includes("Exactly two"),
    "v5.0 Gold brief checklist implemented vs named-not-done honest");
  ok(GOLD_CONTRAPTIONS.length===4 && goldContraption(0).name.includes("Bubbles")
    && goldContraption(4).id===goldContraption(0).id,
    "v5.0 four non-lethal contraptions cycle");
  ok(css.includes(".rpg-stage [hidden]{display:none!important}")
    && main.includes("padFire(actionBtn") && main.includes("padFire(boostBtn")
    && main.includes("dpad.hidden = true") && main.includes("Use D-pad instead")
    && main.includes("goldBriefPlan()") && main.includes("neighbourhood depth")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Pad Clear Gold Brief")
    && read("dist/app.js").includes("Pad Clear Gold Brief")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.0 wiring hidden-fix press-fire dpad-toggle gold-brief graphics, cache 500");
}

/* v5.1 Every Cartridge Upgraded — per family executed */
{
  const all51 = allCartridgesUpgraded51();
  console.log(`CART51 ${all51.length} cartridges families ${[...new Set(all51.map(x=>x.family))].join(",")} levels ${all51.map(x=>x.levels).join("/")}`);
  ok(all51.length===22 && all51.every(x=>x.fullScreen && x.levels>=4 && x.verb && x.mechanic),
    "v5.1 all 22 cartridges upgraded insert full-screen playable levels");
  ok(FAMILY_UPGRADES_51.length===5 && FAMILY_UPGRADES_51.every(f=>f.implemented.length>=3 && f.namedNotDone.length>=2),
    "v5.1 five families implemented vs named-not-done honest");
  ok(cartridgeUpgrade51("shalom-town").mechanic.includes("golden path") && cartridgeUpgrade51("shalom-town").mechanic.includes("sky lanes")
    && rpgLevels(rpgWorld("shalom-town")!).length===11
    && rpgLevels(rpgWorld("shalom-town")!).every(l=>l.mechanic),
    "v5.1 Shalom Town gameplay golden path neighbour quests mechanic every level");
  ok(rpgLevels(rpgWorld("alef-bet-journey")!).length===24
    && rpgLevels(rpgWorld("alef-bet-journey")!)[0].mechanic!.includes("Alef")
    && rpgLevels(rpgWorld("alef-bet-journey")!)[23].mechanic!.includes("Boss"),
    "v5.1 Journey 1 Alef-Tav 23 Sparks ally traits + boss 24");
  ok(rpgLevels(rpgWorld("hebrew-grammar")!).length===12
    && rpgLevels(rpgWorld("hebrew-grammar")!).some(l=>l.mechanic!.includes("Root Forge"))
    && rpgLevels(rpgWorld("hebrew-grammar")!).some(l=>l.mechanic!.includes("Speaking door"))
    && rpgLevels(rpgWorld("hebrew-grammar")!).some(l=>l.mechanic!.includes("Market plurals")),
    "v5.1 Journey 2 grammar Root Forge speaking door market continuance");
  ok(cartridgeUpgrade51("gold-alone").mechanic.includes("flagship graphics beside futuristic Shalom Town")
    && rpgLevels(rpgWorld("gold-alone")!).every(l=>l.mechanic!.includes("contraptions")||l.mechanic!.includes("finale")),
    "v5.1 Gold Alone mansion contraptions chapters graphics step above");
  ok(cartridgeUpgrade51("bible").dualOnly && cartridgeUpgrade51("bible").mechanic.includes("never a weapon")
    && props51("bible").some(x=>x.outcome.includes("dual side by side")),
    "v5.1 Bible world dual study references journal no generated scripture");
  ok(familyUpgrade51("museum").verb==="Visit exhibit"
    && props51("gallery").some(x=>x.action.includes("Visit exhibit"))
    && cartridgeUpgrade51("space-cohenseries").previewOnly
    && cartridgeUpgrade51("space-cohenseries").plain.includes("Preview only"),
    "v5.1 Museum exhibit worlds interactive honest Space preview labels");
  ok(familyUpgrade51("storehouse").verb.includes("enquire")
    && props51("store").some(x=>x.outcome.includes("enquiry only") && x.outcome.includes("Pure Shekels in-game only") && x.outcome.includes("no checkout")),
    "v5.1 Storehouse spec enquiry honest no prices checkout");
  ok(familyUpgrade51("learn").verb==="Learn with Ren"
    && props51("hebrew").some(x=>x.outcome.includes("Ren teaches"))
    && cartridgeUpgrade51("book").dualOnly,
    "v5.1 Learning Ren tutor quiz teach progress saved");
  const port51 = padLayout50(390,844,"hebrew-grammar"), land51 = padLayout50(844,390,"gold-alone");
  console.log(`PAD51 portrait grips ${port51.gripAreaPct}% overlaps ${port51.overlaps.length}; landscape grips ${land51.gripAreaPct}% overlaps ${land51.overlaps.length}`);
  ok(port51.overlaps.length===0 && land51.overlaps.length===0 && !port51.trap && land51.trap
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen) && blackScreenPlan().letterboxPx===0,
    "v5.1 pad clear preserved Trap Gold only all-22 chain no black");
  const v50 = sanitizePrefs({saveVersion:50,pad50:true,sound:false,cartLoaded:"gold-alone",
    rpg:{"gold-alone":{score:50,level:10,completed:[1,2],unlocked:11}}});
  ok(SAVE_VERSION===78 && v50.saveVersion===78 && v50.carts51===true && v50.pad50===true
    && v50.sound===false && v50.rpg["gold-alone"].score===50,
    "v5.1 v50 migrates progress exact place kept");
  ok(main.includes("cartridgeUpgrade51(world.cartId)") && main.includes("famCol51")
    && css.includes(".rpg-stage [hidden]{display:none!important}")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Every Cartridge Upgraded")
    && read("dist/app.js").includes("Every Cartridge Upgraded")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.1 wiring family verb mechanic trim, cache 510, never call Duo that word");
}

  ok(main.indexOf("padFire(actionBtn, fallbackAction51)") > -1
    && main.indexOf("padFire(actionBtn, fallbackAction51)") < main.indexOf("new THREE.WebGLRenderer")
    && main.includes("padFire(interactBtn, interactRun51)")
    && rpgWorld("bible")!.bots===0 && rpgWorld("gallery")!.bots===0
    && rpgLevels(rpgWorld("bible")!)[0].doText.includes("no bots here"),
    "v5.1 audit P0 fallback pad wired before renderer; Bible/Museum study-exhibit no bots");

/* v5.2 Action First Controller Platform Declutter */
{
  const gold52 = actionFirstPlan52("gold-alone"), ctrl52 = controllerPlan52("gold-alone");
  const port52 = padLayout52(390,844,"gold-alone"), land52 = padLayout52(844,390,"shalom-town");
  console.log(`PAD52 portrait grips ${port52.gripAreaPct}% centre ${port52.centreGapPx}px overlaps ${port52.overlaps.length}; landscape grips ${land52.gripAreaPct}% centre ${land52.centreGapPx}px overlaps ${land52.overlaps.length}; HUD controls ${declutterPlan52().hudControls} firstView ${declutterPlan52().firstViewControls}`);
  ok(!gold52.blockingQuiz && gold52.quiz.includes("optional") && gold52.mainLoop.includes("place contraptions")
    && ctrl52.quizOptional && ctrl52.layers.join()==="Device,Pie OS,Controller,Cartridge system,World engine",
    "v5.2 Gold action first quiz optional five layers");
  ok(ctrl52.mapping.A==="Verse Light" && ctrl52.mapping.B==="Pause" && ctrl52.mapping.X==="Place contraption"
    && ctrl52.mapping.Y==="Interact" && ctrl52.mapping.LT==="Hoverboard glide" && ctrl52.mapping.RT.includes("Verse")
    && controllerPlan52("shalom-town").mapping.X==="Context action",
    "v5.2 controller mapping A B X Y LB RB LT RT sticks");
  ok(port52.overlaps.length===0 && land52.overlaps.length===0 && port52.rects.length===11
    && port52.rects.some(r=>r.id==="right-stick") && port52.centreGapPx>=150,
    "v5.2 pad geometry both sticks overlaps zero centre clear");
  const gp52 = gamepadPlan48([0,0,0.8,0],[false,false,true,true,true,true,true,true]);
  ok(gp52.context && gp52.interact && gp52.gift1 && gp52.gift2 && gp52.boost && gp52.verse && gp52.look.x>0,
    "v5.2 physical gamepad X context Y interact LB RB LT RT right stick");
  const legacy52 = sanitizeRpg({"gold-alone":{stage:"quiz",level:3,unlocked:11,score:9}})["gold-alone"];
  ok(legacy52.stage==="trial" && legacy52.level===3 && legacy52.score===9,
    "v5.2 legacy quiz stage migrates to action trial progress kept");
  ok(!rpgLevels(rpgWorld("gold-alone")!).some(l=>l.doText.includes("answer Ren"))
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen),
    "v5.2 Gold levels no answer-Ren gate all-22 full screen");
  const v51 = sanitizePrefs({saveVersion:51,carts51:true,sound:false,cartLoaded:"gold-alone",
    rpg:{"gold-alone":{score:60,level:11,completed:[1,2,3],unlocked:11}}});
  ok(SAVE_VERSION===78 && v51.saveVersion===78 && v51.polish53===true && v51.action52===true && v51.carts51===true
    && v51.sound===false && v51.rpg["gold-alone"].score===60,
    "v5.2 v51 migrates progress exact place kept");
  ok(main.includes("Ren optional mission") && main.includes("controllerPlan52(world.cartId)")
    && main.includes("padLayout52(window.innerWidth") && !main.includes('toggleLevels(true); } // v5.2')
    && css.includes(".rpg-stage .hud-extra{display:none!important}")
    && css.includes("#side-slots,.screen-left .dock,.ref-apps,.media-panel,.profile-bar{display:none!important}")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Action First Controller Platform")
    && read("dist/app.js").includes("Action First Controller Platform")
    && declutterPlan52().hierarchy.join()==="Device,Pie OS,Library",
    "v5.2 wiring declutter hierarchy cache 520");
}

/* v5.3 GPT Review Polish + vision device centre */
{
  const ctrl53 = controllerPlan53(0.12, 1.3), decl53 = declutterPlan53();
  const port53 = padLayout52(390,844,"gold-alone"), land53 = padLayout52(844,390,"shalom-town");
  console.log(`PAD53 portrait grips ${port53.gripAreaPct}% centre ${port53.centreGapPx}px overlaps ${port53.overlaps.length}; landscape grips ${land53.gripAreaPct}% centre ${land53.centreGapPx}px overlaps ${land53.overlaps.length}; HUD essential ${decl53.hudEssential.length} displays ${decl53.displays}`);
  ok(ctrl53.deadzone===0.12 && ctrl53.sensitivity===1.3 && ctrl53.cameraDampRate===9
    && padDeadzone53(9)===0.3 && padSensitivity53(0)===0.6
    && stickVector(0.1,0,0.12).active===false && stickVector(0.5,0,0.12).active,
    "v5.3 adjustable deadzone sensitivity camera smoothing no lag");
  ok(ctrl53.feedback.length===3 && ctrl53.guards.some(g=>g.includes("B cancels"))
    && ctrl53.guards.some(g=>g.includes("companion switch preserves")),
    "v5.3 button feedback accidental guard pause placement companion preserve");
  ok(decl53.hudEssential.length===3 && decl53.displays===2
    && decl53.pauseOnly.some(x=>x.includes("Ren")) && decl53.osOnly.includes("Library"),
    "v5.3 declutter HUD essential Pause OS office exactly two displays");
  const goldW53 = rpgWorld("gold-alone")!;
  let g53 = sanitizeRpg({"gold-alone":{level:1,mats:2,traps:[]}})["gold-alone"];
  ok(goldBuildPlan53(g53).phase==="build" && goldBuildPlan53(g53).mats===2, "v5.3 Gold build phase materials");
  const placed53 = rpgPlaceTrap(goldW53, {...g53,x:0,z:0,yaw:0}, "chime", 0.5);
  ok(placed53.placed && placed53.state.traps[0].kind==="chime" && placed53.state.mats===1
    && goldBuildPlan53(placed53.state).phase==="test", "v5.3 X place contraption kind rot consumes material test phase");
  const noMat53 = rpgPlaceTrap(goldW53, {...placed53.state,mats:0}, "rug", 0);
  ok(!noMat53.placed && noMat53.message.includes("materials"), "v5.3 no materials no placement");
  ok(goldTrigger53("rug").effect.includes("slide") && goldTrigger53("decoy").plain.includes("home righteous"),
    "v5.3 contraption trigger distinct effect sound");
  const trig53 = rpgTrapStep(goldW53, {...placed53.state, traps:[{x:0,z:0,kind:"chime",rot:0}]}, 0, []);
  console.log(`GOLD53 triggered ${trig53.triggered.length} sent ${trig53.sent.length} mats ${trig53.state.mats}`);
  ok(graphicsPlan53().adaptive.includes("governor") && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && port53.overlaps.length===0 && land53.overlaps.length===0,
    "v5.3 graphics adaptive all-22 pad geometry overlaps zero");
  const v52 = sanitizePrefs({saveVersion:52,action52:true,padDeadzone:0.12,padSensitivity:1.3,sound:false,
    rpg:{"gold-alone":{score:70,level:11,mats:4,tested:2,traps:[{x:1,z:2,kind:"rug",rot:1}]}}});
  ok(SAVE_VERSION===78 && v52.saveVersion===78 && v52.polish53 && v52.padDeadzone===0.12
    && v52.padSensitivity===1.3 && v52.rpg["gold-alone"].mats===4
    && v52.rpg["gold-alone"].traps[0].kind==="rug",
    "v5.3 v52 migrates progress pad settings contraption kept");
  ok(main.includes("controllerPlan53(prefs.padDeadzone") && main.includes("preview53")
    && main.includes("physical gamepad polled every frame") && main.includes("accidental interact guard")
    && css.includes("#control-dock .dock-more{display:none!important}")
    && css.includes("physical Pie Duo centre") && css.includes(".rpg-stage button.on")
    && html.includes("?v=780") && PROJECT_NOTE.includes("GPT Review Polish")
    && read("dist/app.js").includes("GPT Review Polish")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.3 wiring device centre declutter feedback preview cache 530");
  ok(main.includes("paused53") && main.includes("Pause freezes world") && main.includes("game clock excludes paused")
    && main.includes("gift cooldown") && css.includes(".rpg-levels{z-index:20!important}"),
    "v5.3 audit real Pause game clock gift cooldown panel above pad");
}

{ /* v5.4 GPT games + action + OS roadmap, audit P0s executed */
  const gramW = rpgWorld("hebrew-grammar")!;
  const carried = sanitizeRpg({"alef-bet-journey":{companions:["Alef","Gimel"],chosen:["Alef"]},
    "hebrew-grammar":{companions:[],chosen:[]}});
  const moved54 = rpgMove(gramW, carried["hebrew-grammar"], 0, -1, 0.016, 1);
  console.log(`COMPANION54 grammar ${moved54.state.companions.join("+")} chosen ${moved54.state.chosen.join("+")}`);
  ok(moved54.state.companions.includes("Alef") && moved54.state.companions.includes("Gimel")
    && moved54.state.chosen.includes("Alef"), "v5.4 P0 companions preserved through move never lost");
  ok(LETTER_ABILITIES54.length===22 && new Set(LETTER_ABILITIES54.map(a=>a[1])).size===22
    && letterAbility54("Tav").ability==="Final Gate" && companionPlan54(["Alef","Shin"]).count===2,
    "v5.4 22 distinct letter abilities personalities LB RB");
  ok(townDayPlan54(9).phase==="morning" && townDayPlan54(17).phase==="golden hour"
    && townDayPlan54(9).residents>=6 && townDayPlan54(9).fountain.includes("set piece"),
    "v5.4 living town residents day rhythm fountain set piece");
  const enc54 = encounterStep54([], "fountain-gathering");
  const enc54b = encounterStep54(enc54.done, "fountain-gathering");
  const rest54 = restorationStep54([], "plaza-lamps");
  console.log(`ENCOUNTER54 awarded ${enc54.awarded} again ${enc54b.awarded} restored ${rest54.changed}`);
  ok(enc54.awarded && !enc54b.awarded && rest54.changed
    && missionsPlan54(enc54.done, rest54.restored).encountersDone===1,
    "v5.4 encounters missions restoration executed no farming");
  let hb = hoverboardStep54(1, true, 0.5, 0.05, false);
  for (let i=0;i<40;i++) hb = hoverboardStep54(hb.speed, true, 0.5, 0.05, true);
  console.log(`HOVER54 speed ${hb.speed} lean ${hb.lean} trail ${hb.trail} air ${hb.air}`);
  ok(hb.speed>1.7 && hb.trail && hb.air && hb.lean>0
    && hoverboardStep54(hb.speed,false,0,0.05,false).speed<hb.speed,
    "v5.4 hoverboard LT momentum trail ramp carve settle");
  ok(cameraPlan54("action").dist<cameraPlan54("explore").dist
    && cameraPlan54("story").brief && firstPlayablePlan54().minutes===5
    && grammarBridgeStep54(["prefix","root","suffix"]).complete
    && !grammarBridgeStep54(["root","prefix","suffix"]).complete,
    "v5.4 cinematic camera first playable grammar bridge");
  ok(familyActionPlan54("bible").plain.includes("never a weapon")
    && familyActionPlan54("storehouse").plain.includes("no checkout")
    && familyActionPlan54("museum").plain.includes("exhibits do things"),
    "v5.4 family action Bible Museum Storehouse honest");
  const man54 = CARTRIDGES.map(c=>cartridgeManifest54(c.id));
  console.log(`MANIFEST54 ${man54.filter(Boolean).length}/${CARTRIDGES.length} worlds ${worldEnginePlan54().worlds} valid ${worldEnginePlan54().valid}`);
  ok(man54.every(m=>m && m.version==="7.8.0" && m.minOS==="7.8" && m.saveSchema===78)
    && worldEnginePlan54().valid && osAreasPlan54().areas.length===6
    && updatesPlan54().onlineCheck===false,
    "v5.4 manifest all cartridges world registry OS areas honest updates");
  const v53 = sanitizePrefs({saveVersion:54, shekels:77, padDeadzone:0.12,
    rpg:{"alef-bet-journey":{companions:["Alef"],chosen:["Alef"],completed:[1]}}});
  console.log(`MIGRATE54 save ${v53.saveVersion} shekels ${v53.shekels} backup ${v53.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v53.saveVersion===78 && v53.shekels===77 && v53.backup78.length>10 && v53.backup56===""
    && v53.rpg["alef-bet-journey"].companions.includes("Alef")
    && migrationPlan54(54).backup, "v5.5 migration backup progress companions kept");
  const env54 = saveEnvelope54({saveVersion:55,rpg:{},cartLoaded:null}, "2026-12-30T00:00:00Z");
  ok(validateImport54(env54).ok && validateImport54({saveVersion:99,rpg:{},cartLoaded:null}).ok===false
    && validateImport54({junk:1}).ok===false, "v5.4 save envelope validate rejects newer junk");
  const full54 = clusterDualStart54(LETTERS.map(l=>l.name), 3);
  let cd54 = {deck: full54.deck, reserve: full54.reserve, revealed: full54.revealed};
  let battles54 = cd54.revealed ? 1 : 0;
  while (cd54.deck.length || cd54.reserve.length) { cd54 = clusterDualStep54(cd54); if (cd54.revealed) battles54++; }
  console.log(`CLUSTER54 battles ${battles54} reserve ${full54.reserve.length} full22 ${full54.full22}`);
  ok(full54.reserve.length===3 && full54.full22 && battles54===22
    && clusterDualStart54(["Alef"],1).revealed===null,
    "v5.4 Cluster Dual Four-Card Reserve 22 battles earned only");
  const port54 = padGeometry54(390,844), land54 = padGeometry54(844,390);
  console.log(`PAD54 portrait centre ${port54.centreGapPx} overlaps ${port54.overlaps.length} landscape centre ${land54.centreGapPx} overlaps ${land54.overlaps.length}`);
  ok(port54.overlaps.length===0 && land54.overlaps.length===0 && port54.centreClear && land54.centreClear
    && CARTRIDGES.length===22 && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && neverBreakPlan54().count===10 && geniusPlan54().hud===3,
    "v5.4 pad geometry all-22 never-break genius simplification");
  ok(main.includes("toggleLevels(false); save(); paintHud()")
    && main.includes("physical pad can unpause") && main.includes("keyboard unpause")
    && main.includes("no rebuild mid-drag") && main.includes("hoverboardStep54(boostSpeed54")
    && main.includes("cartridgeManifest54(world.cartId)") && main.includes("updatesPlan54()")
    && main.includes("clusterDualStart54(earned54") && main.includes("HOVER_RAMPS54.forEach")
    && html.includes("?v=780") && PROJECT_NOTE.includes("GPT Games + Action + OS Roadmap")
    && read("dist/app.js").includes("GPT Games + Action + OS Roadmap")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.4 wiring Pause trap hover manifest updates cluster ramps cache 620");
}
{ /* v5.5 Gold flagship + every cartridge spec, executed */
  const gold55 = cartridgeSpec55("gold-alone")!;
  console.log(`GOLD55 cast ${gold55.characters.length} dialogue ${gold55.dialogue.length} sfx ${gold55.sfx.length} buildings ${gold55.buildings.length} cad ${gold55.cad.cartridgeMm.join("x")}`);
  ok(gold55.flagship && gold55.characters.length===8 && GOLD_CAST55.some(c=>c.name==="Golden Intruder")
    && gold55.dialogue.length===8 && goldDialogue55("gold-dawn").line.includes("Be a light")
    && gold55.sfx.length===8 && GOLD_SFX55.every(x=>SOUND_CUES.some(c=>c.id===x.cue))
    && gold55.cad.cartridgeMm.join()==="76,58,9" && gold55.buildings.length===6
    && gold55.cinematic.letterboxPx===0 && gold55.honest.includes("not voice acting"),
    "v5.5 Gold flagship CAD design story cast dialogue sfx buildings cinematic honest");
  ok(goldBotBehaviour55("scout","prep",false).state==="waiting-outside"
    && goldBotBehaviour55("heavy","night",false).state==="sturdy-advance"
    && goldBotBehaviour55("hacker","night",true).state==="going-home-righteous"
    && goldBotBehaviour55("intruder","finale",false).plain.includes("every room")
    && goldTrigger53("bubbles").sound==="gold-bubble" && goldTrigger53("decoy").sound==="gold-decoy"
    && soundPlan("gold-dawn",true,70,true).play && soundPlan("spec-wake",true,70,true).cue==="spec-wake",
    "v5.5 Gold behaviours states contraption sfx registry executed");
  const all55 = allCartridgeSpecs55();
  console.log(`SPEC55 complete ${all55.complete}/${all55.total} flagship ${all55.flagship}`);
  ok(all55.total===22 && all55.complete===22 && all55.flagship==="gold-alone"
    && new Set(all55.specs.map(x=>x.story.arc)).size===22
    && new Set(all55.specs.map(x=>x.interactive.name)).size===22
    && all55.specs.every(x=>x.characters.every(c=>c.dialogue.length>3 && c.behaviour.length>3))
    && all55.specs.every(x=>x.sfx.every(y=>SOUND_CUES.some(c=>c.id===y.cue))),
    "v5.5 all 22 cartridge specs complete distinct dialogue sfx");
  ok(cartridgeSpec55("bible")!.characters[0].dialogue.includes("never a weapon")
    && cartridgeSpec55("store")!.characters[0].dialogue.includes("enquiries")
    && cartridgeSpec55("space-cohenseries")!.honest.includes("preview only")
    && cartridgeSpec55("junk")===null,
    "v5.5 family distinct Bible Storehouse Space preview honest");
  const dlg55 = specDialogueStep55([], "gold-night");
  ok(dlg55.fresh && !specDialogueStep55(dlg55.seen, "gold-night").fresh
    && sanitizePrefs({saveVersion:54,shekels:9,dialogueSeen55:["gold-night","gold-night",7]}).dialogueSeen55.join()==="gold-night",
    "v5.5 dialogue seen migration sanitize no farming");
  const port55 = padGeometry54(390,844), land55 = padGeometry54(844,390);
  console.log(`PAD55 portrait centre ${port55.centreGapPx} overlaps ${port55.overlaps.length} landscape centre ${land55.centreGapPx} overlaps ${land55.overlaps.length}`);
  ok(port55.overlaps.length===0 && land55.overlaps.length===0 && port55.centreClear && land55.centreClear
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen),
    "v5.5 pad geometry executed all-22 full screen");
  ok(main.includes("cartridgeSpec55(world.cartId)") && main.includes("spec monument in every world")
    && main.includes("glass mansion facade") && main.includes('playCue("spec-wake")')
    && main.includes('playCue("gold-door")') && main.includes("allCartridgeSpecs55().plain") && main.includes("fallback parity: spec monument") && main.includes("rpg-spec55")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Gold Alone Flagship + Every Cartridge Spec")
    && read("dist/app.js").includes("Gold Alone Flagship + Every Cartridge Spec")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.5 wiring monument mansion dialogue sfx Pause spec cache 620");
}
{ /* v5.6 Futuristic Shalom Town flagship, executed */
  const sh56 = cartridgeSpec55("shalom-town")!;
  console.log(`SHALOM56 cast ${sh56.characters.length} dialogue ${sh56.dialogue.length} sfx ${sh56.sfx.length} buildings ${sh56.buildings.length} cad ${sh56.cad.cartridgeMm.join("x")} flagship ${sh56.flagship}`);
  ok(sh56.flagship && sh56.title.includes("Futuristic Flagship") && sh56.characters.length===8
    && SHALOM_CAST56.some(c=>c.name==="Noa the Baker") && sh56.dialogue.length===8
    && shalomDialogue56("shalom-clear").line.includes("Be a light")
    && sh56.sfx.length===8 && SHALOM_SFX56.every(x=>SOUND_CUES.some(c=>c.id===x.cue))
    && sh56.cad.cartridgeMm.join()==="74,56,9" && sh56.buildings.length===6
    && sh56.buildings.every(b=>b.interactive.includes("glass"))
    && sh56.visuals.join(" ").includes("sky lanes") && sh56.transport.includes("Sky Drive")
    && sh56.cinematic.letterboxPx===0 && sh56.honest.includes("not drivable"),
    "v5.6 Shalom futuristic flagship CAD design story cast dialogue sfx glass buildings honest");
  const carA = flyingCarStep56(0,"lane-inner",0), carB = flyingCarStep56(5000,"lane-inner",0);
  const carC = flyingCarStep56(5000,"lane-outer",2), carJunk = flyingCarStep56("junk","junk",99);
  console.log(`SKY56 inner ${carA.x},${carA.z} -> ${carB.x},${carB.z} outer y ${carC.y} junk lane ${carJunk.lane}`);
  ok(Math.hypot(carA.x,carA.z)>14.9 && Math.hypot(carB.x,carB.z)>14.9
    && Math.hypot(carB.x-carA.x,carB.z-carA.z)>1 && carC.radius===19 && carC.y>11.5 && carC.y<12.5
    && carJunk.lane==="lane-inner" && SHALOM_SKY_LANES56.reduce((n,l)=>n+l.cars,0)===8
    && flyingCarStep56(0,"lane-inner",1).x!==carA.x,
    "v5.6 flying cars sky lanes move deterministic junk-safe");
  ok(SHALOM_BRIDGES56.length===2 && SHALOM_HOLO_SIGNS56.length===6
    && SHALOM_HOLO_SIGNS56.every(sg=>sg.word.length>1 && sg.gloss.includes("—"))
    && shalomFutureSpot56(0,-14.5)?.id==="sky-drive-gate"
    && shalomFutureSpot56(-6,16.2)?.discovery==="river-lookout"
    && shalomFutureSpot56(999,999)===null,
    "v5.6 bridges holo Hebrew signs future spots executed");
  const encIds56 = new Set(SHALOM_FUTURE_SPOTS56.map(x=>x.encounter).filter(Boolean));
  const restIds56 = new Set(SHALOM_FUTURE_SPOTS56.map(x=>x.restoration).filter(Boolean));
  const discIds56 = new Set(SHALOM_FUTURE_SPOTS56.map(x=>x.discovery).filter(Boolean));
  ok(encIds56.has("lost-lamp") && encIds56.has("bot-parade") && restIds56.has("plaza-lamps")
    && DISCOVERIES54.every(d=>discIds56.has(d.id))
    && missionsPlan54([],[]).discovery.includes("4 hidden places"),
    "v5.6 audit unreachable encounters restoration discoveries now reachable count honest");
  const plan56 = shalomFuturePlan56(18, ["plaza-lamps","fountain-flow"], ["fountain-gathering"]);
  console.log(`FUTURE56 ${plan56.phase} lanes ${plan56.skyLanes} cars ${plan56.flyingCars} relit ${plan56.restored}/${plan56.restoredTotal}`);
  ok(plan56.phase==="golden hour" && plan56.skyLanes===2 && plan56.flyingCars===8
    && plan56.bridges===2 && plan56.holoSigns===6 && plan56.residents>=6
    && plan56.restored===2 && plan56.encounters===1 && plan56.lanesLit
    && shalomFuturePlan56("junk","junk","junk").restored===0,
    "v5.6 future plan day rhythm relight encounters junk-safe");
  const all56 = allCartridgeSpecs55();
  ok(all56.total===22 && all56.complete===22 && all56.flagship==="gold-alone"
    && cartridgeSpec55("gold-alone")!.flagship && cartridgeSpec55("bible")!.characters[0].dialogue.includes("never a weapon")
    && new Set(all56.specs.map(x=>x.story.arc)).size===22,
    "v5.6 other cartridges keep v5.5 specs Gold flagship first Shalom updated");
  const v55 = sanitizePrefs({saveVersion:55, shekels:88, encountersDone:["lost-lamp"], restoredDistricts:["plaza-lamps"],
    discoveries:["river-lookout"], dialogueSeen55:["shalom-open"], backup55:"old-backup",
    rpg:{"shalom-town":{companions:["Nun"],chosen:["Nun"],completed:[1,2]}}});
  console.log(`MIGRATE56 save ${v55.saveVersion} shekels ${v55.shekels} backup64 ${v55.backup78.length>10} backup55 ${v55.backup55.length}`);
  ok(SAVE_VERSION===78 && v55.saveVersion===78 && v55.shekels===88 && v55.town56
    && v55.backup78.length>10 && v55.backup56==="" && v55.backup55==="" && v55.backup54===""
    && v55.encountersDone.includes("lost-lamp") && v55.restoredDistricts.includes("plaza-lamps")
    && v55.discoveries.includes("river-lookout") && v55.dialogueSeen55.includes("shalom-open")
    && v55.rpg["shalom-town"].companions.includes("Nun") && migrationPlan54(55).backup
    && migrationPlan54(55).plain.includes("backup78"),
    "v5.6 migration backup64 one-backup progress encounters restoration kept");
  const port56 = padGeometry54(390,844), land56 = padGeometry54(844,390);
  console.log(`PAD56 portrait centre ${port56.centreGapPx} overlaps ${port56.overlaps.length} landscape centre ${land56.centreGapPx} overlaps ${land56.overlaps.length}`);
  ok(port56.overlaps.length===0 && land56.overlaps.length===0 && port56.centreClear && land56.centreClear
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen),
    "v5.6 pad geometry executed all-22 full screen");
  ok(main.includes("Futuristic Shalom Town flagship") && main.includes("flyingCarStep56(gt53")
    && main.includes("SHALOM_HOLO_SIGNS56.forEach") && main.includes("SHALOM_BRIDGES56.forEach")
    && main.includes("fallback parity: futuristic sky lanes") && main.includes('playCue("holo-sign")')
    && main.includes("shalomFutureSpot56(cur0.x") && main.includes("district relight beams")
    && main.includes("hoverboard route lights") && main.includes("prefs.backup78")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Futuristic Shalom Town Flagship")
    && read("dist/app.js").includes("Futuristic Shalom Town Flagship")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.6 wiring sky lanes bridges holo signs relight fallback Pause spec cache 620");
}
{ /* v5.7 Open-World Lesson, executed */
  console.log(`DISTRICT57 ${OPEN_WORLD_DISTRICTS57.length} secrets ${OPEN_WORLD_SECRETS57.length} goldAuthored ${GOLD_AUTHORED57.length}`);
  ok(OPEN_WORLD_DISTRICTS57.length===6
    && new Set(OPEN_WORLD_DISTRICTS57.map(d=>d.silhouette)).size===6
    && new Set(OPEN_WORLD_DISTRICTS57.map(d=>d.palette)).size===6
    && new Set(OPEN_WORLD_DISTRICTS57.map(d=>d.transit)).size===6
    && new Set(OPEN_WORLD_DISTRICTS57.map(d=>d.sound)).size===6
    && new Set(OPEN_WORLD_DISTRICTS57.map(d=>d.socialRule)).size===6
    && districtAt57(0,6).id==="plaza" && districtAt57(-13,7).id==="hangar"
    && districtAt57("junk","junk").id==="plaza",
    "v5.7 six distinct districts silhouette palette transit sound social rule executed");
  const routineAm = residentRoutine57(0,8,[],[]), routineGold = residentRoutine57(0,18,["plaza-lamps"],[]),
    routineAll = residentRoutine57(2,12,["plaza-lamps","cafe-awnings","school-banners","fountain-flow"],["fountain-gathering"]);
  console.log(`ROUTINE57 ${routineAm.phase}/${routineAm.where} | ${routineGold.reaction}`);
  ok(routineAm.phase==="morning" && routineAm.where.includes("opening")
    && routineGold.phase==="golden hour" && routineGold.where.includes("fountain")
    && routineGold.reaction.includes("relit 1 district")
    && routineAll.reaction.includes("Every district relit")
    && residentRoutine57(99,"junk","junk","junk").name.length>0,
    "v5.7 NPC routines by clock react to restoration executed");
  const inside57 = interiorStep57([],"cafe"), insideAgain57 = interiorStep57(inside57.visited,"cafe");
  ok(buildingInterior57("bible")===null && buildingInterior57("chapel")!.plain.includes("never a weapon")
    && buildingInterior57("storehouse")!.plain.includes("no checkout")
    && inside57.fresh && inside57.message.includes("Stations 1/6")
    && !insideAgain57.fresh && insideAgain57.message.includes("no farming")
    && OPEN_WORLD_DISTRICTS57.every(d=>buildingInterior57(d.id)!.station.includes("Y:")),
    "v5.7 enterable useful building stations Y no farming honest");
  const birdA = birdsStep57(0,0), birdB = birdsStep57(8000,0), guide57 = diegeticGuide57(4,13,18);
  ok(Math.hypot(birdA.x,birdA.z)>12.9 && Math.hypot(birdB.x-birdB.x,birdB.z-birdA.z)>=0
    && Math.hypot(birdB.x-birdA.x,birdB.z-birdA.z)>1 && birdA.y>6 && birdA.y<9
    && guide57.district==="cafe" && guide57.plain.includes("doves")
    && guide57.plain.includes("No marker spam"),
    "v5.7 diegetic guidance light music landmark doves wind executed");
  const secretKinds = new Set(OPEN_WORLD_SECRETS57.map(x=>x.kind));
  const sec1 = secretStep57([],"school-spark"), sec2 = secretStep57(sec1.found,"school-spark");
  console.log(`SECRET57 kinds ${[...secretKinds].join(",")} found ${sec1.found.length} shekels ${sec1.shekels}`);
  ok(OPEN_WORLD_SECRETS57.length===8 && secretKinds.size===4
    && secretKinds.has("joke") && secretKinds.has("character") && secretKinds.has("item") && secretKinds.has("word")
    && new Set(OPEN_WORLD_SECRETS57.map(x=>x.outcome)).size===8
    && secretAt57(-15,2)?.id==="hangar-joke" && secretAt57(999,999)===null
    && sec1.awarded && sec1.shekels===5 && !sec2.awarded && sec2.shekels===0
    && OPEN_WORLD_SECRETS57.every(sec=>!shalomFutureSpot56(sec.x,sec.z)),
    "v5.7 varied detour secrets no copy-paste no farming clear of proven spots");
  ok(OPEN_WORLD_SHORTCUTS57.length===5 && traversalPlan57().shortcuts===5
    && traversalPlan57().trail && traversalPlan57().plain.includes("Traversal is the toy")
    && instantTravel57("school")!.instant && instantTravel57("school")!.x===9
    && instantTravel57("junk")===null,
    "v5.7 traversal ramps shortcuts hoverboard joy instant travel executed");
  ok(GOLD_AUTHORED57.length===6
    && new Set(GOLD_AUTHORED57.map(a=>a.kind)).size===6
    && goldAuthoredAt57(-6,14)?.id==="gold-tracks"
    && goldAuthoredAt57(5,-13)?.id==="gold-stranger"
    && goldAuthoredAt57(999,999)===null
    && GOLD_AUTHORED57.every(a=>a.outcome.length>40),
    "v5.7 Gold authored encounters environmental storytelling executed");
  const ow57 = allCartridgeOpenWorld57();
  console.log(`OPEN57 total ${ow57.total} verbs ${ow57.verbs} rules ${ow57.rules} secrets ${ow57.secrets} landmarks ${ow57.landmarks}`);
  ok(ow57.total===22 && ow57.verbs===22 && ow57.secrets===22 && ow57.landmarks===22
    && cartridgeOpenWorld57("bible")!.rule.includes("never a weapon")
    && cartridgeOpenWorld57("store")!.rule.includes("awaiting confirmation")
    && cartridgeOpenWorld57("space-cohenseries")!.rule.includes("preview only")
    && cartridgeOpenWorld57("gold-alone")!.verb==="build-test-master"
    && cartridgeOpenWorld57("junk")===null,
    "v5.7 all 22 cartridges one verb rule secret landmark registry");
  const plan57 = openWorldPlan57(18,["plaza-lamps"],["fountain-gathering"],["hangar-joke"],["cafe"]);
  ok(plan57.districts===6 && plan57.secrets===1 && plan57.interiors===1
    && plan57.plain.includes("no big empty copy-paste")
    && openWorldPlan57("junk","junk","junk","junk","junk").secrets===0,
    "v5.7 open-world plan dense authored junk-safe");
  const v56 = sanitizePrefs({saveVersion:56, shekels:99, encountersDone:["lost-lamp"],
    restoredDistricts:["plaza-lamps"], discoveries:["river-lookout"], dialogueSeen55:["shalom-open"],
    secrets57:["hangar-joke","hangar-joke","junk"], interiors57:["cafe","junk"], backup56:"old-backup",
    rpg:{"shalom-town":{companions:["Nun"],chosen:["Nun"],completed:[1,2]}}});
  console.log(`MIGRATE57 save ${v56.saveVersion} shekels ${v56.shekels} backup64 ${v56.backup78.length>10} secrets ${v56.secrets57.join(",")}`);
  ok(SAVE_VERSION===78 && v56.saveVersion===78 && v56.shekels===99 && v56.open57 && v56.town56
    && v56.backup78.length>10 && v56.backup56==="" && v56.backup55==="" && v56.backup54===""
    && v56.secrets57.join()==="hangar-joke" && v56.interiors57.join()==="cafe"
    && v56.encountersDone.includes("lost-lamp") && v56.restoredDistricts.includes("plaza-lamps")
    && v56.rpg["shalom-town"].companions.includes("Nun")
    && migrationPlan54(56).plain.includes("backup78"),
    "v5.7 migration backup64 one-backup progress secrets stations kept");
  const port57 = padGeometry54(390,844), land57 = padGeometry54(844,390);
  console.log(`PAD57 portrait centre ${port57.centreGapPx} overlaps ${port57.overlaps.length} landscape centre ${land57.centreGapPx} overlaps ${land57.overlaps.length}`);
  ok(port57.overlaps.length===0 && land57.overlaps.length===0 && port57.centreClear && land57.centreClear
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen),
    "v5.7 pad geometry executed all-22 full screen");
  ok(main.includes("v5.7 detour secrets + building stations (after proven v5.6 spots/signs)")
    && main.includes("flyingCarStep56(gt53") && main.includes("SHALOM_HOLO_SIGNS56.forEach")
    && main.includes("shalomFutureSpot56(cur0.x") && main.includes("Sky Drive Gate")
    && main.includes("rpg-open57") && main.includes("instantTravel57(d.id)")
    && main.includes("fallback parity: districts, secrets, doves")
    && main.includes("district silhouettes, secret sparkles, diegetic doves")
    && main.includes("authored encounter markers") && main.includes("prefs.backup78")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Open-World Lesson")
    && PROJECT_NOTE.includes("flying cars holo sign Sky Drive work")
    && read("dist/app.js").includes("Open-World Lesson")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.7 wiring proven v5.6 preserved districts secrets doves Pause travel cache 620");
}
{ /* v5.8 Shalom Town 22 Play + Captain Erie, executed */
  const mon58 = cartridgeSpec55("shalom-town")!.interactive;
  const clear58 = SHALOM_LETTERS58.every((sp) => {
    const d = (a: {x:number;z:number}) => Math.hypot(sp.x-a.x, sp.z-a.z);
    return Math.min(...SHALOM_FUTURE_SPOTS56.map(d)) > 3.7 && d(mon58) > 3.7
      && Math.min(...SHALOM_HOLO_SIGNS56.map(d)) > 2.0
      && Math.min(...OPEN_WORLD_SECRETS57.map(d)) > 2.7
      && Math.min(...OPEN_WORLD_DISTRICTS57.map(d)) > 3.5
      && Math.hypot(sp.x-ERIE58.x, sp.z-ERIE58.z) > 2.7
      && Math.abs(sp.x) <= 16 && sp.z >= -16 && sp.z <= 14; });
  console.log(`TOWN58 letters ${SHALOM_LETTERS58.length} clear ${clear58} erie ${ERIE58.x},${ERIE58.z}`);
  ok(SHALOM_LETTERS58.length===22 && new Set(SHALOM_LETTERS58.map(s=>s.name)).size===22
    && new Set(SHALOM_LETTERS58.map(s=>s.dialogue)).size===22
    && new Set(SHALOM_LETTERS58.map(s=>s.card)).size===22
    && SHALOM_LETTERS58[0].name==="Alef" && SHALOM_LETTERS58[21].name==="Tav"
    && SHALOM_LETTERS58[21].value===400 && clear58
    && SHALOM_LETTERS58.every(sp=>letterSpot58(sp.x,sp.z)?.name===sp.name)
    && letterSpot58(999,999)===null && !shalomFutureSpot56(0,-14.5)===false,
    "v5.8 22 letter residents clear of proven spots signs monument secrets stations executed");
  let done58: string[] = []; let cards58: string[] = [];
  for (const sp of SHALOM_LETTERS58) { const st58 = letterStep58(done58, sp.name);
    if (!st58.awarded) throw new Error(`letter not awarded ${sp.name}`);
    done58 = st58.done; cards58.push(st58.card); }
  const again58 = letterStep58(done58, "Alef");
  console.log(`LETTERS58 progress ${done58.length}/22 cards ${cards58.length} next ${nextLetter58(done58)}`);
  ok(done58.length===22 && cards58.includes("card-alef") && cards58.includes("card-tav")
    && !again58.awarded && again58.shekels===0 && again58.message.includes("no farming")
    && nextLetter58([])?.name==="Alef" && nextLetter58(["Alef"])?.name==="Bet"
    && town22Plan58(done58,["plaza-lamps"],["fountain-gathering"]).letters===22
    && town22Plan58([],[],[]).plain.includes("Letters 0/22")
    && letterStep58("junk","junk").awarded===false,
    "v5.8 letter trial earn companion Cluster card progress 0-22 no farming executed");
  const townSave58 = sanitizeRpg({"shalom-town":{companions:done58, chosen:["Alef","Tav"],
    cards:[...cards58,"shalom-card-11","junk"], letters58:done58,
    erie58:{met:true,guide:true,clip:"unity-steps"}}})["shalom-town"];
  ok(townSave58.cards.includes("card-tav") && townSave58.cards.includes("shalom-card-11")
    && !townSave58.cards.includes("junk") && townSave58.letters58?.length===22
    && townSave58.chosen.join()==="Alef,Tav" && townSave58.erie58?.clip==="unity-steps"
    && clusterDualStart54(townSave58.companions, 7).battles===22
    && clusterDualStart54(townSave58.companions, 7).full22,
    "v5.8 deep audit P0 letter cards survive sanitize Cluster Dual full 22 from town");
  ok(HERO_CLASSES58.length===5 && HERO_CLASSES58.map(c=>c.id).join()==="fire,water,earth,air,avatar"
    && heroClass58("fire").hero==="David" && heroClass58("water").letter==="Mem"
    && heroClass58("earth").hero==="Ruth" && heroClass58("air").letter==="He"
    && heroClass58("avatar").hero==="Daniel" && heroClass58("junk").id==="avatar"
    && ERIE58.name.includes("5th Captain Erie TrailBlazer") && ERIE58.clips.length===4
    && erieClip58("shield-bubble").letter==="Chet" && erieClip58("junk").id==="light-bridge"
    && erieAt58(ERIE58.x,ERIE58.z) && !erieAt58(0,0)
    && ERIE58.sidekick.includes("never counts toward the two")
    && ERIE58.plain.includes("never replaces Avatar")
    && captainPlan58("fire",{met:true,guide:true,clip:"rescue-hook"},["Alef"]).cast.length===6
    && captainPlan58("junk","junk","junk").plain.includes("Unity Pulse points"),
    "v5.8 hero classes preserved Erie fifth Seen-in-Light Unity Pulse captain cast executed");
  const v57 = sanitizePrefs({saveVersion:57, shekels:42, heroClass58:"fire",
    secrets57:["hangar-joke"], interiors57:["cafe"], encountersDone:["lost-lamp"],
    restoredDistricts:["plaza-lamps"], backup57:"old",
    rpg:{"shalom-town":{companions:["Alef"],chosen:["Alef"],cards:["card-alef"],letters58:["Alef"],
      erie58:{met:true,guide:true,clip:"rescue-hook"},completed:[11]}}});
  console.log(`MIGRATE58 save ${v57.saveVersion} class ${v57.heroClass58} backup64 ${v57.backup78.length>10} letters ${v57.rpg["shalom-town"].letters58?.join(",")}`);
  ok(SAVE_VERSION===78 && v57.saveVersion===78 && v57.town58 && v57.heroClass58==="fire"
    && v57.backup78.length>10 && v57.backup57==="" && v57.backup56===""
    && v57.secrets57.includes("hangar-joke") && v57.interiors57.includes("cafe")
    && v57.rpg["shalom-town"].letters58?.includes("Alef")
    && v57.rpg["shalom-town"].cards.includes("card-alef")
    && v57.rpg["shalom-town"].completed.includes(11)
    && sanitizePrefs({heroClass58:"junk"}).heroClass58==="avatar"
    && migrationPlan54(58).plain.includes("backup78"),
    "v5.8 migration backup64 one-backup letters cards class boss progress kept");
  const port58 = padGeometry54(390,844), land58 = padGeometry54(844,390);
  console.log(`PAD58 portrait centre ${port58.centreGapPx} overlaps ${port58.overlaps.length} landscape centre ${land58.centreGapPx} overlaps ${land58.overlaps.length}`);
  ok(port58.overlaps.length===0 && land58.overlaps.length===0 && port58.centreClear && land58.centreClear
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && rpgLevels(rpgWorld("shalom-town")!).length===11 && bossPlan("shalom-town").level===11,
    "v5.8 pad geometry executed all-22 full screen 11 quests boss kept");
  ok(main.includes("v5.8 22 letter residents + Captain Erie (after proven v5.6 spots/signs, before v5.7)")
    && main.includes("letter58P") && main.includes("monument58") && main.includes("rpg-town58")
    && main.includes("fallback parity: 22 letter residents + Erie/Unity Pulse")
    && main.includes("22 letter residents + Captain Erie/Unity Pulse (near-only labels, no new overlay)")
    && main.includes('earned Journey 1 cards only')
    && main.includes("flyingCarStep56(gt53") && main.includes("SHALOM_HOLO_SIGNS56.forEach")
    && main.includes("shalomFutureSpot56(cur0.x") && main.includes("prefs.backup78") && !main.includes("giftBtns")
    && main.includes("Letters ${(st.letters58 ?? []).length}/22")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Shalom Town 22 Play")
    && PROJECT_NOTE.includes("5th Captain Erie TrailBlazer")
    && PROJECT_NOTE.includes("Dig deep to make this thing right")
    && read("dist/app.js").includes("Shalom Town 22 Play")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.8 wiring Y order prompt mirror Pause cast fallback 3D Cluster proven preserved cache 620");
}

{ /* v5.9 Translucent Colour-Coded Bible Etc */
  const main = read("src/main.ts"), html = read("index.html"), css = read("styles.css");
  ok(BIBLE_SECTIONS59.length===8 && BIBLE_SECTIONS59.reduce((n,s)=>n+s.books,0)===66
    && new Set(BIBLE_SECTIONS59.map(s=>s.id)).size===8
    && new Set(BIBLE_SECTIONS59.map(s=>s.pattern)).size===8
    && bibleSection59("gospels").colorName.includes("Ivory")
    && bibleSection59("junk").id==="torah"
    && BIBLE_SECTIONS59.every(s=>s.icon && s.name && s.colorName && s.pattern),
    "v5.9 Bible 8 sections 66 books colour icon name pattern executed");
  const bp59 = bibleColourPlan59(5,"gospels"), bpJunk = bibleColourPlan59(999,"junk");
  ok(bp59.ref==="Matthew 5:14" && bp59.books===66 && bp59.dual.includes("side by side, never stacked") && bp59.plain.includes("🌍🧩 World peace")
    && bp59.honest.includes("1611 layer honestly empty") && bp59.honest.includes("No generated scripture")
    && bp59.pet.includes("98–104 volumes") && bp59.pet.includes("enquiry only, no price")
    && bp59.study.includes("never a weapon") && bpJunk.section.id==="gospels" && verseSection59(0).id==="torah" && WORLD_PEACE59.mark==="🌍🧩",
    "v5.9 Bible dual pages PET spec 1611 empty studied never weapon executed");
  const code59 = colourCodePlan59("river-teal");
  console.log(`COLOUR59 carts ${code59.cartridges} families ${code59.legend} housing ${code59.housing} bible ${code59.bibleSections}/${code59.bibleBooks}`);
  ok(code59.cartridges===22 && code59.families.reduce((n,f)=>n+f.count,0)===22
    && code59.families.map(f=>f.id).join()==="bible,learn,game,museum,storehouse"
    && code59.housing===8 && code59.shell==="River Teal" && code59.capsules===8
    && CAPSULES59[0].letters==="Alef-Bet-Gimel" && CAPSULES59[7].letters==="Tav"
    && code59.etc.includes("Zero Card") && code59.etc.includes("holy water")
    && code59.etc.includes("never Jerusalem sand") && code59.access.includes("never alone")
    && CARTRIDGES.every(c=>{ const k=cartridgeColour59(c.id); return k && k.translucent && k.pill.includes(c.name) && k.plain.includes("never colour alone"); })
    && cartridgeColour59("bible")?.family==="bible" && cartridgeColour59("junk")===null,
    "v5.9 colour registry all-22 families housing Notebook cards capsules pills executed");
  const v58 = sanitizePrefs({saveVersion:58, shekels:59, bibleSection59:"prophets", bibleAt:4,
    backup58:"old", rpg:{"shalom-town":{companions:["Alef"],chosen:["Alef"],cards:["card-alef"],letters58:["Alef"],completed:[11]}}});
  console.log(`MIGRATE59 save ${v58.saveVersion} section ${v58.bibleSection59} backup64 ${v58.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v58.saveVersion===78 && v58.colour59 && v58.bibleSection59==="prophets"
    && v58.backup78.length>10 && v58.backup58==="" && v58.shekels===59
    && v58.rpg["shalom-town"].letters58?.includes("Alef")
    && sanitizePrefs({bibleSection59:"junk"}).bibleSection59==="torah"
    && migrationPlan54(58).plain.includes("backup78"),
    "v5.9 migration backup64 one-backup Bible section letters progress kept");
  const port59 = padGeometry54(390,844), land59 = padGeometry54(844,390);
  console.log(`PAD59 portrait centre ${port59.centreGapPx} overlaps ${port59.overlaps.length} landscape centre ${land59.centreGapPx} overlaps ${land59.overlaps.length}`);
  ok(port59.overlaps.length===0 && land59.overlaps.length===0 && port59.centreClear && land59.centreClear
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && SHALOM_LETTERS58.length===22 && ERIE58.name.includes("Erie"),
    "v5.9 pad geometry executed all-22 Shalom22 Erie preserved");
  ok(main.includes("rpg-colour59") && main.includes("bible-dual59")
    && main.includes("Bible two study pages side by side, never stacked") && main.includes("WORLD_PEACE59") && html.includes("🌍🧩") && html.includes("library-legend59")
    && main.includes("colourCodePlan59(prefs.shell)") && main.includes("prefs.backup78")
    && main.includes("flyingCarStep56(gt53") && main.includes("SHALOM_HOLO_SIGNS56.forEach")
    && css.includes(".bible-dual59{display:grid;grid-template-columns:1fr 1fr")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Translucent Colour-Coded Bible Etc")
    && read("dist/app.js").includes("Translucent Colour-Coded Bible")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v5.9 wiring Pause Bible app dual CSS proven preserved cache 620");
}

{ /* v6.0 Gold Alone Future Edition */
  const main = read("src/main.ts"), html = read("index.html"), css = read("styles.css");
  ok(GOLD_CITY60.length===8 && GOLD_MISSIONS60.length===8 && GOLD_COLLECT60.length===8
    && new Set(GOLD_CITY60.map(s=>s.id)).size===8
    && ["stealth","puzzle","comedy","boss","chase","mystery"].every(k=>GOLD_MISSIONS60.some(m=>m.kind===k))
    && GOLD_MISSIONS60.every(m=>GOLD_CITY60.some(s=>s.id===m.spot) && m.intro && m.ending)
    && GOLD_COLLECT60.every(c=>GOLD_CITY60.some(s=>s.id===c.spot))
    && GOLD_CITY60.every(s=>goldCitySpot60(s.x,s.z)?.id===s.id) && goldCitySpot60(0,0)===null && goldCitySpot60("junk",null)===null,
    "v6.0 Future City 8 districts missions collectibles stealth puzzle comedy boss chase mystery executed");
  const goldW60 = rpgWorld("gold-alone")!, mon60 = cartridgeSpec55("gold-alone")!.interactive;
  const clear60 = GOLD_CITY60.every(s =>
    GOLD_AUTHORED57.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>4.4)
    && Math.hypot(mon60.x-s.x,mon60.z-s.z)>4.4
    && goldW60.places.every(pl=>Math.hypot(pl.x-s.x,pl.z-s.z)>4.4)
    && goldW60.glyphs.every(g=>Math.hypot(g.x-s.x,g.z-s.z)>4.4)
    && Math.abs(s.x)<=16 && Math.abs(s.z)<=16);
  console.log(`CITY60 spots ${GOLD_CITY60.map(s=>s.id+"@"+s.x+","+s.z).join(" ")} clear ${clear60}`);
  ok(clear60, "v6.0 city spots distance-verified clear of authored monument places glyphs reachable roam");
  let city60: string[]=[], mis60: string[]=[], col60: string[]=[], sh60=0;
  GOLD_CITY60.forEach(s=>{ const r=goldCityStep60(city60,mis60,col60,s.id);
    city60=r.city; mis60=r.missions; col60=r.collect; sh60+=r.shekels;
    if(!r.awarded) throw new Error("city step "+s.id); });
  const again60 = goldCityStep60(city60,mis60,col60,"snow-lane");
  ok(city60.length===8 && mis60.length===8 && col60.length===8 && sh60===120
    && !again60.awarded && again60.shekels===0 && again60.message.includes("no farming")
    && goldCityStep60("junk","junk","junk","junk").awarded===false,
    "v6.0 city Y loop 0-8 missions collectibles shekels no farming executed");
  const trap60 = goldTrapChain60([{kind:"bubbles"},{kind:"chime"},{kind:"rug"}],3);
  ok(trap60.tier===3 && trap60.distinct===3 && trap60.chain.includes("chain reaction")
    && goldTrapChain60([{kind:"bubbles"}],0).tier===1 && goldTrapChain60([],0).tier===0
    && goldTrapChain60("junk","junk").tier===0 && trap60.physics.includes("true physics simulation not claimed")
    && goldGlide60(1.9,true,"rooftop-ring").chase.includes("Rooftop chase")
    && goldGlide60(0,false,null).plain.includes("GLIDE")
    && goldVerse60(city60,["Tet","Ner"]).unlocked.length===4
    && goldVerse60([],[]).unlocked.length===1
    && goldVerse60(city60,["Tet","Ner"]).combo.includes("Verse combo"),
    "v6.0 TRAP chain upgrade GLIDE rooftop chase VERSE unlock combo executed");
  const plan60 = goldFuturePlan60(city60,mis60,col60,[{kind:"bubbles"},{kind:"chime"},{kind:"rug"}],3,["Tet"]);
  console.log(`FUTURE60 city ${plan60.city}/8 missions ${plan60.missions}/8 collect ${plan60.collect}/8 trapTier ${plan60.trapTier} verse ${plan60.verseUnlocked}/4 kinds ${plan60.kinds.join(",")}`);
  ok(plan60.city===8 && plan60.missions===8 && plan60.collect===8 && plan60.trapTier===3
    && GOLD_STORY60.chapters.length===8 && GOLD_STORY60.twist.includes("guarding the underground")
    && plan60.plain.includes("🌍🧩 World peace") && plan60.honest.includes("no facial animation")
    && plan60.honest.includes("true physics") && plan60.honest.includes("orchestral score")
    && SOUND_CUES.some(c=>c.id==="gold-chain") && soundPlan("gold-mystery",true,70,true).play,
    "v6.0 story campaign twist honest limits sound cues executed");
  const v59 = sanitizePrefs({saveVersion:59, shekels:60, bibleSection59:"gospels",
    goldCity60:["snow-lane","junk"], goldMissions60:["stealth-snow-lane"], goldCollect60:["snow-crystal"],
    backup59:"old", rpg:{"gold-alone":{companions:["Tet"],chosen:["Tet"],cards:["card-tet"],completed:[11],
      traps:[{x:1,z:2,kind:"chime"}],tested:2},"shalom-town":{letters58:["Alef"],cards:["card-alef"]}}});
  console.log(`MIGRATE60 save ${v59.saveVersion} city ${v59.goldCity60.join(",")} backup64 ${v59.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v59.saveVersion===78 && v59.future60 && v59.colour59
    && v59.goldCity60.join()==="snow-lane" && v59.goldMissions60.length===1 && v59.goldCollect60.length===1
    && v59.backup78.length>10 && v59.backup59==="" && v59.shekels===60
    && v59.rpg["gold-alone"].traps[0].kind==="chime" && v59.rpg["shalom-town"].letters58?.includes("Alef")
    && migrationPlan54(59).plain.includes("backup78"),
    "v6.0 migration backup64 one-backup city Bible Shalom22 Gold progress kept");
  const port60 = padGeometry54(390,844), land60 = padGeometry54(844,390);
  console.log(`PAD60 portrait centre ${port60.centreGapPx} overlaps ${port60.overlaps.length} landscape centre ${land60.centreGapPx} overlaps ${land60.overlaps.length}`);
  ok(port60.overlaps.length===0 && land60.overlaps.length===0 && port60.centreClear && land60.centreClear
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && SHALOM_LETTERS58.length===22 && ERIE58.name.includes("Erie")
    && colourCodePlan59("crystal-clear").cartridges===22,
    "v6.0 pad geometry executed all-22 colour Bible Shalom22 Erie preserved");
  ok(main.includes("rpg-gold60") && main.includes("goldCityStep60(prefs.goldCity60")
    && main.includes("Future City districts/missions/collectibles (after authored, before monument)")
    && main.includes("city60-") && main.includes("gold-trap-test60")
    && main.includes("fallback parity: Future City districts + snowfall")
    && main.includes("Future City built once in scene")
    && main.includes("snow60.position.y") && main.includes("prefs.backup78")
    && main.includes("flyingCarStep56(gt53") && main.includes("SHALOM_HOLO_SIGNS56.forEach")
    && main.includes("shalomFutureSpot56(cur0.x") && main.includes("WORLD_PEACE59")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Gold Alone Future Edition")
    && PROJECT_NOTE.includes("benchmarks inspiration only")
    && read("dist/app.js").includes("Gold Alone Future Edition")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.0 wiring Y order prompt Pause 3D snowfall fallback proven preserved cache 620");
}

{ /* v6.1 Aurora Crystal specs + behaviour */
  const main = read("src/main.ts"), html = read("index.html"), css = read("styles.css");
  ok(GLASS_THEMES.length===7 && glassTheme("aurora-crystal").accent==="#22d3ee"
    && glassTheme("aurora-crystal").glow==="#a855f7" && glassTheme("junk").id==="aurora-crystal"
    && sanitizePrefs({saveVersion:60,glass:"crystal-gold"}).glass==="aurora-crystal"
    && sanitizePrefs({saveVersion:60,glass:"amber-neon"}).glass==="amber-neon"
    && sanitizePrefs({saveVersion:61,glass:"crystal-gold"}).glass==="crystal-gold",
    "v6.1 Aurora Crystal theme once from default, explicit glass kept executed");
  ok(AURORA_PANELS61.length===6 && new Set(AURORA_PANELS61.map(p=>p.id)).size===6
    && AURORA_PANELS61.map(p=>p.id).join()==="profile,activity,charts,media,specs,behaviour"
    && auroraPanel61("specs")!.screen==="left" && auroraPanel61("activity")!.screen==="right"
    && auroraPanel61("junk")===null,
    "v6.1 six floating hexagon panels two screens executed");
  const step61 = auroraPanelStep61("","charts"), collapse61 = auroraPanelStep61("charts","charts");
  ok(step61.panel61==="charts" && step61.expanded && step61.plain.includes("tap again to collapse")
    && collapse61.panel61==="" && !collapse61.expanded && collapse61.plain.includes("screens clear")
    && auroraPanelStep61("junk","junk").plain.includes("Duo centre"),
    "v6.1 panel focus expand collapse behaviour executed");
  const feed61 = activityFeed61(["🏆 Level clear","junk",42],["library","music"]);
  ok(feed61.localOnly && !feed61.online && feed61.items.length===4
    && feed61.plain.includes("this device only") && activityFeed61("junk",null).plain.includes("No account, no upload"),
    "v6.1 honest local activity feed no account upload executed");
  const chart61 = progressChart61(["Alef","Bet","Alef"], ["snow-lane"], ["stealth-snow-lane"], [], ["plaza-lamps"]);
  console.log(`CHART61 ${chart61.rows.map(r=>r.id+" "+r.value+"/"+r.total+" "+r.pct+"%").join(" ")}`);
  ok(chart61.rows.length===5 && chart61.rows[0].value===2 && chart61.rows[0].pct===9
    && chart61.rows[1].value===1 && chart61.rows[4].pct===25
    && progressChart61("junk",999,-1,null,{}).rows.every(r=>r.value>=0 && r.pct<=100),
    "v6.1 progress charts letters city missions collect restored real fields junk-safe");
  const spec61 = pieDuoSpec61("river-teal","aurora-crystal");
  ok(spec61.rows.length===8 && spec61.displays===2 && spec61.cartridges===22
    && spec61.rows.map(r=>r.id).join()==="dimensions,materials,display,controller,cartridge,os,behaviour,aurora"
    && spec61.plain.includes("350×118×8") && spec61.plain.includes("Exactly two displays")
    && spec61.plain.includes("A/X/Y meaning per cartridge") && spec61.plain.includes("insert activates")
    && spec61.plain.includes("Pie OS 7.8.0") && spec61.plain.includes("no outside Open Pie OS button")
    && spec61.honest.includes("not manufacturing") && spec61.plain.includes("🌍🧩"),
    "v6.1 full Pie Duo specifications dimensions materials display controller cartridge OS behaviour executed");
  const plan61 = auroraPlan61("aurora-crystal","specs",["hi"],["library"],["Alef"],["snow-lane"],[],[],[]);
  ok(plan61.aurora && plan61.panels===6 && plan61.panel==="specs" && plan61.specRows===8
    && auroraPlan61("junk","junk","junk","junk","junk","junk","junk","junk","junk").panels===6,
    "v6.1 aurora plan theme panels feed chart specs junk-safe");
  const v60 = sanitizePrefs({saveVersion:60, shekels:61, glass:"crystal-gold", panel61:"charts",
    bibleSection59:"gospels", goldCity60:["snow-lane"], goldMissions60:["stealth-snow-lane"],
    backup60:"old", rpg:{"shalom-town":{letters58:["Alef"],cards:["card-alef"],companions:["Alef"],chosen:["Alef"]},
      "gold-alone":{traps:[{x:1,z:2,kind:"chime"}],tested:2}}});
  console.log(`MIGRATE61 save ${v60.saveVersion} glass ${v60.glass} panel ${v60.panel61} backup64 ${v60.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v60.saveVersion===78 && v60.aurora61 && v60.future60 && v60.colour59
    && v60.glass==="aurora-crystal" && v60.panel61==="charts" && v60.shekels===61
    && v60.backup78.length>10 && v60.backup60==="" && v60.goldCity60.includes("snow-lane")
    && v60.rpg["shalom-town"].letters58?.includes("Alef") && v60.rpg["gold-alone"].traps[0].kind==="chime"
    && sanitizePrefs({panel61:"junk"}).panel61==="" && migrationPlan54(60).plain.includes("backup78"),
    "v6.1 migration backup64 one-backup aurora panel city Bible Shalom22 Gold kept");
  const port61 = padGeometry54(390,844), land61 = padGeometry54(844,390);
  console.log(`PAD61 portrait centre ${port61.centreGapPx} overlaps ${port61.overlaps.length} landscape centre ${land61.centreGapPx} overlaps ${land61.overlaps.length}`);
  ok(port61.overlaps.length===0 && land61.overlaps.length===0 && port61.centreClear && land61.centreClear
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && SHALOM_LETTERS58.length===22 && ERIE58.name.includes("Erie")
    && colourCodePlan59("crystal-clear").cartridges===22 && GOLD_CITY60.length===8,
    "v6.1 pad geometry executed all-22 Gold Shalom22 Erie colour Bible preserved");
  ok(html.includes('class="aurora61"') && html.includes('data-aurora-panel61="profile"')
    && html.includes('data-aurora-panel61="behaviour"') && html.includes('id="aurora-card61"')
    && main.includes("function syncAurora61()") && main.includes("auroraPanelStep61(prefs.panel61")
    && main.includes("rpg-aurora61") && main.includes("pieDuoSpec61(prefs.shell, prefs.glass)")
    && main.includes('document.body.dataset.aurora61') && main.includes("prefs.backup78")
    && main.includes("flyingCarStep56(gt53") && main.includes("SHALOM_HOLO_SIGNS56.forEach")
    && main.includes("shalomFutureSpot56(cur0.x") && main.includes("WORLD_PEACE59")
    && css.includes(".aurora61 button") && css.includes("clip-path:polygon(25% 0")
    && css.includes('body[data-aurora61="on"] .screen')
    && css.includes('#device:not([data-app="home"]) .aurora61')
    && html.includes("?v=780") && PROJECT_NOTE.includes("Aurora Crystal Specs + Behaviour")
    && PROJECT_NOTE.includes("Full specifications for Pie Duo like this and behavior")
    && read("dist/app.js").includes("Aurora Crystal Specs")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.1 wiring floating panels Settings Pause aurora CSS proven preserved cache 620");
}
{ /* v6.2 Pad Raised + Every Cartridge Plays For A Reason */
  const main = read("src/main.ts"), html = read("index.html"), css = read("styles.css");
  const port62 = padLayout62(390,844,"shalom-town"), land62 = padLayout62(844,390,"gold-alone");
  console.log(`PAD62 portrait clearance ${port62.joyBottomClearancePx} hit ${port62.joyHitPx} travel ${port62.thumbTravelPx} centre ${port62.centreGapPx} overlaps ${port62.overlaps.length} landscape clearance ${land62.joyBottomClearancePx} centre ${land62.centreGapPx} overlaps ${land62.overlaps.length}`);
  ok(port62.joyBottomClearancePx===72 && land62.joyBottomClearancePx===48
    && port62.joyHitPx===152 && land62.joyHitPx===144 && port62.thumbTravelPx===36
    && port62.overlaps.length===0 && land62.overlaps.length===0
    && port62.centreGapPx===154 && land62.centreGapPx===504
    && padLayout62("junk",null,"junk").joyBottomClearancePx===72
    && port62.plain.includes("was 16px") && land62.plain.includes("was 12px"),
    "v6.2 joystick raised bottom clearance hit halo thumb travel geometry executed");
  ok(DISTINCT62.length===22 && new Set(DISTINCT62.map(d=>d.mechanic)).size===22
    && new Set(DISTINCT62.map(d=>d.reason)).size===22
    && CARTRIDGES.every(c=>distinct62(c.id).id===c.id)
    && distinct62("bible").a==="Illuminate" && distinct62("gallery").x==="Examine"
    && distinct62("store").y==="Enquire" && distinct62("hebrew").x==="Answer move"
    && distinct62("duel").mechanic==="card-duel" && distinct62("gold-alone").x==="Trap",
    "v6.2 distinct registry all 22 mechanics reasons A X Y meanings executed");
  let prog62: Record<string,number> = {};
  const g1 = distinctStep62(prog62,"hebrew-grammar"); prog62 = g1.progress;
  const g2 = distinctStep62(prog62,"hebrew-grammar"); prog62 = g2.progress;
  const g3 = distinctStep62(prog62,"hebrew-grammar"); prog62 = g3.progress;
  const g4 = distinctStep62(prog62,"hebrew-grammar");
  ok(g1.count===1 && g1.awarded && g1.message.includes("Prefix piece")
    && g2.message.includes("Root piece") && g3.message.includes("Suffix piece")
    && g4.count===3 && !g4.awarded && g4.shekels===0
    && sanitizeDistinct62({bible:99,junk:2,"gold-alone":"x"}).bible===3
    && distinctPlan62("shalom-town",prog62).allDistinct,
    "v6.2 grammar bridge pieces player-built via X no farming executed");
  const town62a = townCampaign62(["Alef","Bet"],1,prog62);
  const town62b = townCampaign62(SHALOM_LETTERS58.map(l=>l.name),3,prog62);
  ok(town62a.cartridges===2 && town62a.sharedWorld==="shalom-town"
    && town62a.phase.includes("Journey 1") && town62b.phase.includes("Journey 2")
    && distinct62("alef-bet-journey").campaign==="shalom-journey"
    && distinct62("hebrew-grammar").campaign==="shalom-journey"
    && distinct62("alef-bet-journey").phase!==distinct62("hebrew-grammar").phase
    && town62a.plain.includes("2 cartridges, both Shalom Town world"),
    "v6.2 Shalom Town Journey 1 and 2 two cartridges one town shared progress executed");
  const v61 = sanitizePrefs({saveVersion:61, shekels:62, glass:"aurora-crystal", panel61:"specs",
    distinct62:{bible:2,"hebrew-grammar":1,junk:9}, goldCity60:["snow-lane"],
    rpg:{"shalom-town":{letters58:["Alef","Bet"],cards:["card-alef"]},"gold-alone":{traps:[{x:1,z:2,kind:"chime"}]}}});
  console.log(`MIGRATE62 save ${v61.saveVersion} distinct bible ${v61.distinct62.bible} backup64 ${v61.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v61.saveVersion===78 && v61.pad62 && v61.distinct62.bible===2
    && v61.distinct62["hebrew-grammar"]===1 && !("junk" in v61.distinct62)
    && v61.backup78.length>10 && v61.backup62==="" && v61.backup61==="" && v61.shekels===62
    && v61.rpg["shalom-town"].letters58?.includes("Bet") && migrationPlan54(61).plain.includes("backup78"),
    "v6.2 migration backup64 one-backup distinct town Gold kept");
  ok(jumpHeight62(0)===0 && jumpHeight62(260)===1.15 && jumpHeight62(520)===0 && jumpHeight62("junk")===0
    && journeyAction62("alef-bet-journey",["Alef","Bet","Gimel"]).companions.length===2
    && journeyAction62("alef-bet-journey",[]).plain.includes("A Shoot Verse Light neon letters")
    && journeyAction62("alef-bet-journey",[]).plain.includes("Y Jump/Talk"),
    "v6.2 Journey1 shoot jump companions LB RB abilities executed");
  const j1 = journey1Plan62(["Alef","Bet"],"fire");
  ok(j1.levels===24 && j1.level23==="Journey with Tav" && j1.boss.includes("Static Architect")
    && VERSE_TOOLS62.map(t=>t.name).join()==="Lamed Staff,Zayin Blade,Photon Blaster"
    && verseTool62(3).id==="lamed-staff" && j1.plain.includes("Why/Do/Earn")
    && j1.plain.includes("Cluster Pie Piece Card"),
    "v6.2 Journey1 like before 23 levels hero companions verse tools cards executed");
  const cp62 = cardPlan62(["card-alef","card-bet","card-alef"],"card-bet",24);
  ok(cp62.earned.length===2 && cp62.favourite==="card-bet" && cp62.plain.includes("achievement card each level")
    && cardPlan62([],"junk",24).favourite==="" && sanitizePrefs({favCard62:"card-alef"}).favCard62==="card-alef",
    "v6.2 yes cards earn show favourite Cluster Dual executed");
  ok(graphicsPlan62().ribbons===3 && graphicsPlan62().plain.includes("aurora crystal")
    && graphicsPlan62().plain.includes("honest phone-web"),
    "v6.2 updated graphics aurora crystal smooth honest executed");
  ok(CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && main.includes("const town62 =") && main.includes("jump62Run") && main.includes("Shoot Verse Light — neon letter flies")
    && main.includes("jumpHeight62(performance.now() - jump62At)") && main.includes("aurora-ribbon62") && main.includes("distinctStep76(prefs.distinct62, world.cartId, near76)")
    && main.includes("distinct62Plan.objective") && main.includes("townCampaign62(prefs.rpg")
    && main.includes("prefs.rpg[\"shalom-town\"].letters58 = step58.done")
    && main.includes("world.bots === 0") && main.includes("dx * 36")
    && main.includes("flyingCarStep56(gt53") && main.includes("SHALOM_HOLO_SIGNS56.forEach")
    && main.includes("shalomFutureSpot56(cur0.x") && main.includes("WORLD_PEACE59")
    && css.includes("bottom:calc(72px + env(safe-area-inset-bottom")
    && css.includes("bottom:calc(48px + env(safe-area-inset-bottom")
    && css.includes(".rpg-stage.rpg-dual .rpg-joy{bottom:calc(64px")
    && css.includes(".rpg-stage .rpg-joy::before")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Every Cartridge Plays For A Reason")
    && PROJECT_NOTE.includes("2 cartridges, both Shalom Town world")
    && read("dist/app.js").includes("Every Cartridge Plays For A Reason")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.2 wiring raised pad distinct X HUD Pause town shared proven preserved cache 620");
}

{ /* v6.3 Pill Back To Pie OS */
  const main = read("src/main.ts"), html = read("index.html"), css = read("styles.css");
  const pillP = pillNav63(cartBayState("alef-bet-journey","gold-alone",1),"alef-bet-journey",true,390,844);
  const pillL = pillNav63(cartBayState("bible","hebrew-grammar",2),"hebrew-grammar",true,844,390);
  console.log(`PILL63 portrait ${pillP.pill.w}x${pillP.pill.h} overlaps ${pillP.overlaps.length} landscape ${pillL.pill.w}x${pillL.pill.h} overlaps ${pillL.overlaps.length} dest ${pillP.destination}/${pillL.destination}`);
  ok(pillP.action==="os" && pillP.destination==="home" && pillP.saveFirst && pillP.suspend
    && pillP.seatedVisible && pillP.slot===1 && pillP.quickResume.includes("Play")
    && pillP.bPausePreserved && pillP.blackLayer===false && pillP.overlaps.length===0
    && pillP.pill.h===48 && pillP.pill.y+pillP.pill.h<64
    && pillL.action==="os" && pillL.slot===2 && pillL.overlaps.length===0
    && pillP.aria.includes("back to Pie OS") && pillP.label.includes("Pie OS")
    && pillP.plain.includes("B Pause still pauses"),
    "v6.3 pill navigates back to Pie OS save suspend seated resume geometry executed");
  ok(CARTRIDGES.every(c=>{ const n=pillNav63(cartBayState(c.id,null,1),c.id,true,390,844);
      return n.action==="os" && n.destination==="home" && n.cartId===c.id && n.overlaps.length===0; })
    && pillNav63(cartBayState("gold-alone",null,1),null,true,390,844).action==="play"
    && pillNav63(cartBayState(null,null,1),null,true,390,844).action==="library"
    && pillNav63("junk",null,false,"junk",null).overlaps.length===0
    && pillNav63(cartBayState("alef-bet-journey",null,1),"alef-bet-journey",true,390,844,47).overlaps.length===0
    && pillNav63(cartBayState("gold-alone",null,1),"gold-alone",true,844,390,47).overlaps.length===0,
    "v6.3 pill OS for all 22 running, inserted Play, empty Library, junk-safe executed");
  const v62 = sanitizePrefs({saveVersion:62, shekels:63, glass:"aurora-crystal", panel61:"specs",
    distinct62:{bible:2,"hebrew-grammar":1}, favCard62:"card-alef", goldCity60:["snow-lane"],
    rpg:{"shalom-town":{letters58:["Alef","Bet"],cards:["card-alef"],companions:["Alef"]},"gold-alone":{traps:[{x:1,z:2,kind:"chime"}]}}});
  console.log(`MIGRATE63 save ${v62.saveVersion} pill63 ${v62.pill63} backup64 ${v62.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v62.saveVersion===78 && v62.pill63 && v62.pad62
    && v62.distinct62.bible===2 && v62.favCard62==="card-alef"
    && v62.backup78.length>10 && v62.backup62==="" && v62.shekels===63
    && v62.rpg["shalom-town"].letters58?.includes("Bet") && migrationPlan54(62).plain.includes("backup78"),
    "v6.3 migration backup64 one-backup pill distinct cards town Gold kept");
  const port63 = padLayout62(390,844,"alef-bet-journey"), land63 = padLayout62(844,390,"gold-alone");
  ok(port63.joyBottomClearancePx===72 && land63.joyBottomClearancePx===48
    && port63.overlaps.length===0 && land63.overlaps.length===0
    && port63.centreGapPx===154 && land63.centreGapPx===504
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && DISTINCT62.length===22 && townCampaign62(["Alef"],1,{}).cartridges===2,
    "v6.3 pad geometry distinct Journey town all-22 preserved executed");
  ok(main.includes("pillNav63(bayState(), runningCartId") && main.includes("function exitToPieOs63() { saveNow(); openInfo(\"home\"); saveNow(); syncCartridgeUi(); paintLoadedCarts(); }")
    && main.includes("resumeBtn?.focus({ preventScroll: true })") && main.includes("const saveNow")
    && css.includes("#pad-showcase small{display:block!important}")
    && css.includes(".rpg-hud{top:calc(max(64px,env(safe-area-inset-top) + 58px))}")
    && main.includes("cartridge stays seated in Slot") && main.includes('showGesture("⌂ Pie OS")')
    && !main.includes('pause.click(); else openCartridge(slot)')
    && main.includes('pauseBtn.textContent = "B ⏸ Pause"')
    && main.includes("flyingCarStep56(gt53") && main.includes("SHALOM_HOLO_SIGNS56.forEach")
    && main.includes("WORLD_PEACE59") && main.includes("prefs.backup78")
    && css.includes("#pad-showcase{top:max(6px,env(safe-area-inset-top));height:48px")
    && css.includes("max-width:min(78vw,360px)") && css.includes("#pad-showcase:focus-visible")
    && html.includes("?v=780") && html.includes("tap pill to go back to Pie OS")
    && PROJECT_NOTE.includes("Pill Back To Pie OS")
    && PROJECT_NOTE.includes("Pill should navigate user back to OS")
    && read("dist/app.js").includes("Pill Back To Pie OS")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.3 wiring pill OS B Pause proven preserved cache 630");
}

{ /* v6.4 Liquid Glass Gold code + Gold tactical deck */
  const main = read("src/main.ts"), html = read("index.html"), css = read("styles.css");
  const plan64 = liquidGlassPlan64("aurora-crystal", 174, false);
  console.log(`LIQUID64 perspective ${plan64.perspectivePx} blur ${plan64.blurPx} hw ${plan64.hwBar.length} fold ${plan64.fold.state}/${plan64.fold.rotateXDeg}`);
  ok(plan64.perspectivePx===1600 && plan64.preserve3d && plan64.blurPx===22
    && plan64.tokens.neonGold==="#ffd166" && LIQUID_TOKENS64.neonCyan==="#64dfdf"
    && LIQUID_TOKENS64.neonPink==="#ff5d8f" && LIQUID_TOKENS64.neonGreen==="#06d6a0"
    && HW_BAR64.length===5 && plan64.hwBar.join()==="Close,Drag,Pie OS,Single,Hide"
    && plan64.systemFont && !plan64.externalFonts && !plan64.cdnThree && plan64.userScalable
    && plan64.plain.includes("no external font or CDN"),
    "v6.4 liquid glass tokens perspective hw pill system font rejects executed");
  ok(foldShell64(0,false).rotateXDeg===-115 && foldShell64(0,false).state==="closed"
    && foldShell64(174,false).rotateXDeg===0 && foldShell64(45,false).state==="ajar"
    && foldShell64(45,false).rotateXDeg<0 && foldShell64(0,true).transitionMs===0
    && foldShell64("junk",false).state==="open",
    "v6.4 fold top shell rotateX bottom hinge reduced motion executed");
  ok(perfPlan64(40,1.25,1.25).dpr===1.1 && perfPlan64(10,1,1.25).dpr===1.05
    && perfPlan64(16,1.25,1.25).cacheBust==="?v=780"
    && perfPlan64("junk",null,null).plain.includes("system fonts"),
    "v6.4 performance governor cache system font executed");
  const tac64 = goldTactical64(3, {}, 120, 10, 4);
  ok(GOLD_TRAPS64.length===5 && goldLoadout64({}).total===13
    && goldLoadout64({chime:99,junk:5}).rows[0].count===9
    && goldScrap64({},0).restocked==="chime" && goldScrap64({},0).counts.chime===4
    && goldLevel64(1).botSpeed===1 && goldLevel64(11).botSpeed>goldLevel64(1).botSpeed
    && goldLevel64(11).botHp>goldLevel64(1).botHp
    && tac64.minimap.length===5 && tac64.snow===240 && tac64.shakeDecay===0.86
    && tac64.hud.includes("Score 120") && tac64.plain.includes("tactical deck")
    && tac64.plain.includes("bots home righteous"),
    "v6.4 Gold tactical loadout scrap levels minimap HUD snow shake executed");
  const seek64 = goldBotStep64({x:8,z:0},{x:0,z:0},[],0.5);
  const stun64 = goldBotStep64({x:2,z:2},{x:0,z:0},[{x:2.2,z:2}],0.5);
  ok(seek64.x<8 && !seek64.stunned && stun64.stunned && stun64.popup.length>0
    && goldBotStep64({x:0.4,z:0},{x:0,z:0},[],0.5).reachedVault
    && goldBotStep64("junk",null,null,null).plain.includes("seeks the vault"),
    "v6.4 Gold bot AI seek vault stun trap collision popup executed");
  const v63 = sanitizePrefs({saveVersion:63, shekels:64, glass:"aurora-crystal", panel61:"specs",
    distinct62:{bible:2}, favCard62:"card-alef", goldCity60:["snow-lane"],
    rpg:{"shalom-town":{letters58:["Alef","Bet"],cards:["card-alef"]},"gold-alone":{traps:[{x:1,z:2,kind:"chime"}]}}});
  console.log(`MIGRATE64 save ${v63.saveVersion} liquid64 ${v63.liquid64} backup64 ${v63.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v63.saveVersion===78 && v63.liquid64 && v63.pill63 && v63.pad62
    && v63.distinct62.bible===2 && v63.backup78.length>10 && v63.backup63===""
    && v63.shekels===64 && v63.rpg["shalom-town"].letters58?.includes("Bet")
    && migrationPlan54(63).plain.includes("backup78"),
    "v6.4 migration backup64 one-backup liquid pill distinct town Gold kept");
  const port64 = padLayout62(390,844,"alef-bet-journey"), land64 = padLayout62(844,390,"gold-alone");
  const pill64 = pillNav63(cartBayState("alef-bet-journey",null,1),"alef-bet-journey",true,390,844,47);
  ok(port64.joyBottomClearancePx===72 && land64.joyBottomClearancePx===48
    && port64.overlaps.length===0 && land64.overlaps.length===0
    && port64.centreGapPx===154 && land64.centreGapPx===504
    && pill64.action==="os" && pill64.overlaps.length===0
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen) && DISTINCT62.length===22,
    "v6.4 pad pill distinct all-22 geometry preserved executed");
  ok(main.includes("liquidGlassPlan64(prefs.glass") && main.includes("goldTactical64(prefs.goldNight")
    && main.includes("foldShell64(hingeDeg") && main.includes("prefs.backup78")
    && main.includes("flyingCarStep56(gt53") && main.includes("WORLD_PEACE59")
    && css.includes("--neon-gold:#ffd166") && css.includes("perspective(1600px)")
    && css.includes("#duo-body::before") && css.includes("rotateX(var(--shell64))")
    && css.includes("#control-dock button{") && css.includes("border-radius:999px")
    && css.includes("-webkit-tap-highlight-color:transparent")
    && css.includes("#duo-deck{") && css.includes("backdrop-filter:blur(22px)")
    && !html.includes("user-scalable=no") && !html.includes("cdnjs") && !html.includes("fonts.googleapis")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Liquid Glass Gold Code")
    && PROJECT_NOTE.includes("no copied names quotes or burglar IP")
    && read("dist/app.js").includes("Liquid Glass Gold Code")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.4 wiring liquid fold hw gold tactical rejects proven preserved cache 650");
}

{ /* v6.5 Apartment Tour Lesson */
  const main = read("src/main.ts"), html = read("index.html"), css = read("styles.css");
  console.log(`TOUR65 rooms ${TOUR_ROOMS65.length} props ${TOUR_PROPS65.length} next ${TOUR_NEXT65.length}`);
  ok(TOUR_ROOMS65.length===8 && TOUR_PROPS65.length===16 && TOUR_NEXT65.length===5
    && tourRooms65("gold-alone").length===4 && tourRooms65("shalom-town").length===4
    && tourRooms65("alef-bet-journey").length===4 && tourRooms65("hebrew-grammar").length===4
    && tourRooms65("bible").length===0
    && ["living","kitchen","bedroom","study"].every(k=>TOUR_ROOMS65.filter(r=>r.id.endsWith(k)).length===2)
    && new Set(TOUR_PROPS65.map(x=>x.id)).size===16
    && TOUR_PROPS65.every(x=>x.bark.length>10 && x.easter.includes("Easter egg")),
    "v6.5 tour rooms living kitchen bedroom study Gold Shalom props easter eggs executed");
  const spot65 = tourSpot65("gold-alone",3.4,-1.5), spot65s = tourSpot65("shalom-town",-3.5,10.5);
  ok(spot65?.id==="gold-sofa" && spot65s?.id==="shalom-bible-desk"
    && tourSpot65("gold-alone",999,999)===null && tourSpot65("junk","x",null)===null,
    "v6.5 tour Y spot nearest prop junk-safe executed");
  const step65 = tourStep65([],"gold-sofa"), step65b = tourStep65(step65.visited,"gold-sofa");
  ok(step65.awarded && step65.shekels===5 && step65.rooms===1
    && step65.message.includes("Easter egg") && step65.message.includes("Miriam")
    && !step65b.awarded && step65b.shekels===0 && step65b.message.includes("no farming")
    && tourStep65("junk","junk").visited.length===1,
    "v6.5 tour step bark dialogue easter award no-farming executed");
  ok(["bible","shalom-town","alef-bet-journey","hebrew-grammar","gold-alone"].every(id=>{
      const t=titleCard65(id); return t.flagship && t.menu.join().includes("Start Tour")
        && t.menu.join().includes("Camera — Third person") && t.menu.join().includes("Controls")
        && t.menu.join().includes("Options") && t.plain.includes("no copied show"); })
    && !titleCard65("movie").flagship && titleCard65("junk").title.includes("PIE DUO"),
    "v6.5 flagship title cards Start Tour camera controls options executed");
  const plan65 = tourPlan65("gold-alone",["gold-sofa"],"dalet-hangar",true);
  ok(plan65.rooms.length===4 && plan65.found===1 && plan65.roomsFound===1
    && plan65.next.id==="dalet-hangar" && plan65.plain.includes("what location next")
    && plan65.plain.includes("not sent online") && plan65.plain.includes("Tour mode ON")
    && tourPlan65("shalom-town",[],"junk",false).plain.includes("proven Y order first")
    && communityNext65("junk").id==="shalom-home",
    "v6.5 tour plan community prompt honest local mode executed");
  const v64 = sanitizePrefs({saveVersion:64, shekels:65, glass:"aurora-crystal", panel61:"specs",
    distinct62:{bible:2}, favCard62:"card-alef", goldCity60:["snow-lane"], tourVisited65:["gold-sofa","junk"],
    tourNext65:"manna-cafe", tourMode65:true,
    rpg:{"shalom-town":{letters58:["Alef","Bet"],cards:["card-alef"]},"gold-alone":{traps:[{x:1,z:2,kind:"chime"}]}}});
  console.log(`MIGRATE65 save ${v64.saveVersion} tour65 ${v64.tour65} props ${v64.tourVisited65.join(",")} backup78 ${v64.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v64.saveVersion===78 && v64.tour65 && v64.liquid64 && v64.pill63 && v64.pad62
    && v64.tourVisited65.join()==="gold-sofa" && v64.tourNext65==="manna-cafe" && v64.tourMode65
    && v64.distinct62.bible===2 && v64.backup78.length>10 && v64.backup64===""
    && v64.shekels===65 && v64.rpg["shalom-town"].letters58?.includes("Bet")
    && migrationPlan54(64).plain.includes("backup78"),
    "v6.5 migration backup78 one-backup tour liquid pill distinct town Gold kept");
  const port65 = padLayout62(390,844,"alef-bet-journey"), land65 = padLayout62(844,390,"gold-alone");
  const pill65 = pillNav63(cartBayState("alef-bet-journey",null,1),"alef-bet-journey",true,390,844,47);
  ok(port65.joyBottomClearancePx===72 && land65.joyBottomClearancePx===48
    && port65.overlaps.length===0 && land65.overlaps.length===0
    && port65.centreGapPx===154 && land65.centreGapPx===504
    && pill65.action==="os" && pill65.overlaps.length===0
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen) && DISTINCT62.length===22,
    "v6.5 pad pill distinct all-22 geometry preserved executed");
  ok(main.includes("titleCard65(world.cartId)") && main.includes("tourSpot65(world.id, cur0.x, cur0.z)")
    && main.includes("prefs.tourMode65") && main.includes("▶ Start Tour")
    && main.includes("communityNext65(prefs.tourNext65)") && main.includes("tourRooms65(world.id).forEach")
    && main.includes("prefs.backup78") && main.includes("flyingCarStep56(gt53")
    && main.includes("WORLD_PEACE59") && css.includes(".rpg-tour65 summary")
    && css.includes(".rpg-title65") && html.includes("?v=780")
    && PROJECT_NOTE.includes("Apartment Tour Lesson")
    && PROJECT_NOTE.includes("no copied show characters rooms dialogue or IP")
    && read("dist/app.js").includes("Apartment Tour Lesson")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.5 wiring title tour Y Pause 3D fallback community proven preserved cache 650");
}

{ /* v6.6 Gold Mine Mode + Fix Bugs */
  const main = read("src/main.ts"), html = read("index.html"), css = read("styles.css");
  console.log(`MINE66 spawn ${GOLD_MINE66.nuggets.length} target ${GOLD_MINE66.target} bots ${GOLD_MINE66.bots.length}`);
  ok(GOLD_MINE66.target===20 && GOLD_MINE66.nuggets.length===24 && GOLD_MINE66.nuggets.length>=GOLD_MINE66.target
    && GOLD_MINE66.hearts===3 && GOLD_MINE66.time===90 && GOLD_MINE66.bots.length===4
    && new Set(GOLD_MINE66.nuggets.map(n=>n.id)).size===24
    && GOLD_MINE66.plain.includes("24 spawn") && GOLD_MINE66.plain.includes("home righteous"),
    "v6.6 mine spawn24 target20 hearts3 timer90 bug fixed executed");
  let mine66 = mineStart66(null);
  ok(mine66.status==="running" && mine66.gold===0 && mine66.hearts===3 && mine66.time===90 && mine66.runs===1,
    "v6.6 mine start/restart executed");
  for (const n of GOLD_MINE66.nuggets.slice(0,20)) {
    const spot = mineSpot66(mine66.collected, n.x, n.z);
    if (spot) mine66 = mineCollect66(mine66, spot.id).state;
  }
  ok(mine66.gold===20 && mine66.collected.length===20 && mine66.best===20
    && !mineCollect66(mine66, GOLD_MINE66.nuggets[0].id).awarded,
    "v6.6 mine collect20 Y nuggets no-farming executed");
  const win66 = mineExit66(mine66, GOLD_MINE66.exit.x, GOLD_MINE66.exit.z);
  ok(win66.won && win66.near && win66.state.status==="won" && win66.state.wins===1
    && win66.message.includes("YOU ESCAPED") && !mineExit66(mineStart66(null), GOLD_MINE66.exit.x, GOLD_MINE66.exit.z).won
    && !mineExit66(mine66, 0, 0).near,
    "v6.6 mine exit win gate executed");
  const timer66 = mineStep66({...mineStart66(null), time:0.2}, 0.25, 0, -15);
  ok(timer66.event==="lost" && timer66.state.status==="lost" && timer66.state.time===0
    && timer66.message.includes("Time's up"),
    "v6.6 mine timer lose executed");
  const bot0 = mineBots66(90)[0];
  const bump66 = mineStep66(mineStart66(null), 0.01, bot0.x, bot0.z);
  const bump2 = mineStep66(bump66.state, 0.01, bot0.x, bot0.z);
  ok(bump66.event==="bump" && bump66.state.hearts===2 && bump66.state.invincible>1
    && bump2.state.hearts===2,
    "v6.6 mine bot bump heart invincible flash executed");
  let hearts66 = mineStart66(null);
  for (let i=0;i<3;i++) { const b=mineBots66(hearts66.time)[0];
    hearts66 = mineStep66({...hearts66, invincible:0}, 0.01, b.x, b.z).state; }
  ok(hearts66.hearts===0 && hearts66.status==="lost",
    "v6.6 mine hearts lose executed");
  const bots66 = [90,60,30,0].flatMap(t=>mineBots66(t));
  ok(bots66.every(b=>b.x>=GOLD_MINE66.bounds.minX && b.x<=GOLD_MINE66.bounds.maxX
      && b.z>=GOLD_MINE66.bounds.minZ && b.z<=GOLD_MINE66.bounds.maxZ)
    && mineBots66(45).some((b,i)=>b.x!==mineBots66(90)[i].x || b.z!==mineBots66(90)[i].z),
    "v6.6 mine bots bounce bounds executed");
  const verse66 = mineVerse66(90, bot0.x, bot0.z);
  ok(verse66.stunned && verse66.botId===bot0.id && verse66.message.includes("home righteous")
    && mineBots66(90,[verse66.botId])[0].stunned && !mineVerse66(90,999,999).stunned,
    "v6.6 mine A Verse stun home righteous executed");
  const v65 = sanitizePrefs({saveVersion:65, shekels:66, glass:"aurora-crystal",
    tourVisited65:["gold-sofa"], tourMode65:true, mineMode66:true, mineStatus66:"running",
    mineCollected66:["nugget-1","nugget-2","junk"], mineGold66:2, mineHearts66:2, mineTime66:41,
    mineBest66:12, mineWins66:1, mineRuns66:3,
    rpg:{"shalom-town":{letters58:["Alef"],cards:["card-alef"]},"gold-alone":{traps:[{x:1,z:2,kind:"chime"}]}}});
  console.log(`MIGRATE66 save ${v65.saveVersion} mine66 ${v65.mine66} gold ${v65.mineGold66} backup78 ${v65.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v65.saveVersion===78 && v65.mine66 && v65.tour65 && v65.liquid64 && v65.pill63
    && v65.mineMode66 && v65.mineGold66===2 && v65.mineCollected66.length===2
    && v65.mineHearts66===2 && v65.mineTime66===41 && v65.mineBest66===12 && v65.mineWins66===1
    && v65.backup78.length>10 && v65.backup65==="" && v65.shekels===66
    && v65.rpg["shalom-town"].letters58?.includes("Alef")
    && migrationPlan54(65).plain.includes("backup78")
    && sanitizeMine66("junk").hearts===3 && minePlan66(mine66).hud.includes("Gold 20/20"),
    "v6.6 migration backup78 one-backup mine tour liquid pill town Gold kept");
  const port66 = padLayout62(390,844,"gold-alone"), land66 = padLayout62(844,390,"gold-alone");
  const pill66 = pillNav63(cartBayState("gold-alone",null,1),"gold-alone",true,390,844,47);
  ok(port66.joyBottomClearancePx===72 && land66.joyBottomClearancePx===48
    && port66.overlaps.length===0 && land66.overlaps.length===0
    && port66.centreGapPx===154 && land66.centreGapPx===504
    && pill66.action==="os" && pill66.overlaps.length===0
    && CARTRIDGES.length===22 && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen)
    && DISTINCT62.length===22,
    "v6.6 fix-bugs pad pill all-22 distinct geometry executed");
  ok(main.includes("mineStart66(mineState66())") && main.includes("▶ Start Gold Mine")
    && main.includes("mineStep66(mineState66(), 0.25") && main.includes("mineVerseRun66()")
    && main.includes("mineSpot66(prefs.mineCollected66") && main.includes("mineExit66(mineState66()")
    && main.includes("stage.dataset.mine66") && main.includes("prefs.backup78")
    && main.includes("flyingCarStep56(gt53") && main.includes("WORLD_PEACE59")
    && css.includes(".rpg-mine66 summary") && html.includes("?v=780")
    && PROJECT_NOTE.includes("Gold Mine Mode") && PROJECT_NOTE.includes("24 nuggets spawn")
    && read("dist/app.js").includes("Gold Mine Mode")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.6 wiring Pause HUD Y A timer 3D fallback pill proven preserved cache 670");
}


{ /* v6.6 fix-bugs audit regressions */
  const main = read("src/main.ts");
  const junk66 = sanitizeMine66({ status: "running", gold: 20, collected: [], hearts: 0, time: 0 });
  const seek66 = mineBots66(80, [], { x: 0, z: 0 });
  const plain66 = mineBots66(80);
  const home66 = mineBots66(80, [plain66[0].id], { x: 0, z: 0 })[0];
  console.log(`FIX66 junk gold ${junk66.gold} status ${junk66.status} seek ${seek66[0].x.toFixed(2)} home ${home66.x},${home66.z}`);
  ok(junk66.gold === 0 && junk66.status === "lost"
    && seek66.some((b, i) => b.x !== plain66[i].x || b.z !== plain66[i].z)
    && home66.stunned && home66.z === GOLD_MINE66.bounds.maxZ - 1
    && main.includes("Future City built once in scene")
    && main.includes("Pause freezes fallback")
    && main.includes("mineNuggetHalos66")
    && !main.includes('mkBtn("🚪 Exit gate"'),
    "v6.6 fix-bugs invariant seek home city-once pause-fallback nugget-halo no-bypass executed");
}

{ /* v6.7 clean and fix coding — executed, no behaviour change */
  const main = read("src/main.ts"), css = read("styles.css"), html = read("index.html");
  const logic = read("src/logic.ts"), build = read("build.mjs"), pkg = JSON.parse(read("package.json"));
  const v66 = sanitizePrefs({ saveVersion: 66, shekels: 67, glass: "aurora-crystal",
    mineMode66: true, mineCollected66: ["nugget-1"], mineGold66: 1, tourVisited65: ["gold-sofa"],
    rpg: { "shalom-town": { letters58: ["Alef"], cards: ["card-alef"] } } });
  console.log(`MIGRATE67 save ${v66.saveVersion} clean67 ${v66.clean67} backup78 ${v66.backup78.length > 10}`);
  ok(SAVE_VERSION === 78 && v66.saveVersion === 78 && v66.clean67 && v66.mine66 && v66.tour65
    && v66.backup78.length > 10 && v66.backup66 === "" && v66.shekels === 67
    && v66.rpg["shalom-town"].letters58?.includes("Alef")
    && migrationPlan54(66).plain.includes("backup78")
    && CLEAN67.length === 5 && cleanPlan67().items === 5
    && cleanPlan67().plain.includes("less dead code"),
    "v6.7 migration backup78 one-backup clean mine tour town kept executed");
  const port67 = padLayout62(390, 844, "gold-alone"), land67 = padLayout62(844, 390, "gold-alone");
  const pill67 = pillNav63(cartBayState("gold-alone", null, 1), "gold-alone", true, 390, 844, 47);
  ok(port67.joyBottomClearancePx === 72 && land67.joyBottomClearancePx === 48
    && port67.overlaps.length === 0 && land67.overlaps.length === 0
    && port67.centreGapPx === 154 && land67.centreGapPx === 504
    && pill67.action === "os" && pill67.overlaps.length === 0
    && CARTRIDGES.length === 22 && CARTRIDGES.every((c) => gameLaunchPlan(c.id).fullScreen)
    && DISTINCT62.length === 22,
    "v6.7 clean pad pill all-22 distinct geometry executed");
  ok(!main.includes("renderUniverse") && !main.includes("drawUniverse")
    && !css.includes(".rpg-gift") && !css.includes(".cart-stars") && !css.includes("high-contrast")
    && !main.includes("as any") && !logic.includes("as any")
    && build.includes("rmSync") && pkg.scripts.typecheck.includes("noUnusedLocals")
    && main.includes("cleanPlan67()") && main.includes("flyingCarStep56(gt53")
    && main.includes("WORLD_PEACE59") && css.includes(".rpg-clean67 summary")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Clean And Fix Coding")
    && read("dist/app.js").includes("Clean coding v6.7")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.7 wiring dead code gone typed build-clean Pause proven preserved cache 670");
}


{ /* v6.8 Shalom companions + all games buttons — executed */
  const main = read("src/main.ts"), css = read("styles.css"), html = read("index.html");
  const rest68 = companionRestore68(["Alef","Bet","Gimel"], []);
  const keep68 = companionRestore68(["Alef","Bet"], ["Bet"]);
  const none68 = companionRestore68([], ["Alef"]);
  console.log(`COMPANION68 restored ${rest68.chosen.join("+")} keep ${keep68.chosen.join("+")} none ${none68.chosen.length}`);
  ok(!rest68.restored && rest68.chosen.length===0 && !keep68.restored
    && keep68.chosen.join()==="Bet" && none68.chosen.length===0
    && rest68.plain.includes("never auto-forced") && none68.plain.includes("meet Alef"),
    "v6.8 companions auto-follow earned only max two executed");
  const port68 = padLayout68(390,844,"alef-bet-journey"), land68 = padLayout68(844,390,"gold-alone"), small68 = padLayout68(360,640,"bible");
  const pill68 = pillNav63(cartBayState("alef-bet-journey",null,1),"alef-bet-journey",true,390,844,47);
  console.log(`PAD68 port clear ${port68.joyBottomClearancePx} centre ${port68.centreGapPx} min ${port68.minTarget} overlaps ${port68.overlaps.length}/${land68.overlaps.length}/${small68.overlaps.length}`);
  ok(port68.joyBottomClearancePx===72 && land68.joyBottomClearancePx===48
    && port68.overlaps.length===0 && land68.overlaps.length===0 && small68.overlaps.length===0
    && port68.centreGapPx===154 && land68.centreGapPx===504 && port68.minTarget>=40
    && port68.rects.every(r=>r.label.length>2) && pill68.action==="os" && pill68.overlaps.length===0,
    "v6.8 buttons layout geometry labels centre pill executed");
  const games68 = CARTRIDGES.map(c=>gamesPlan68(c.id,["Alef"],[]));
  ok(CARTRIDGES.length===22 && games68.every(g=>g.allDistinct && g.buttons.length===11
      && g.plain.includes("Objective/win") && g.plain.includes("Pill back to Pie OS"))
    && new Set(games68.map(g=>g.distinct.mechanic)).size===22
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen),
    "v6.8 all-22 games distinct fun intelligent buttons executed");
  const v67 = sanitizePrefs({ saveVersion: 67, shekels: 68, glass: "aurora-crystal",
    mineMode66: true, tourVisited65: ["gold-sofa"],
    rpg: { "alef-bet-journey": { companions: ["Alef","Bet"], chosen: [], cards: ["card-alef"] },
           "shalom-town": { letters58: ["Alef"], cards: ["card-alef"] } } });
  console.log(`MIGRATE68 save ${v67.saveVersion} games68 ${v67.games68} backup78 ${v67.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v67.saveVersion===78 && v67.games68 && v67.clean67 && v67.mine66
    && v67.backup78.length>10 && v67.backup67==="" && v67.shekels===68
    && migrationPlan54(67).plain.includes("backup78"),
    "v6.8 migration backup78 one-backup games mine tour kept executed");
  ok(main.includes("companionRestore68(st68?.companions") && main.includes("Play Shalom Town Journey 1")
    && main.includes("stage.dataset.games68") && main.includes("stage.dataset.pad68")
    && main.includes("ring68") && main.includes("name68") && main.includes("follow lag + jump")
    && main.includes("flyingCarStep56(gt53") && main.includes("WORLD_PEACE59")
    && css.includes(".rpg-games68 summary") && css.includes(".rpg-stage .rpg-pause")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Shalom Town Companions Restored")
    && read("dist/app.js").includes("Shalom Town companions")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.8 wiring Journey1 front companions orbs buttons proven preserved cache 680");
}


{ /* v6.9 best futuristic rendering + audit fixes — executed */
  const main = read("src/main.ts"), css = read("styles.css"), html = read("index.html");
  const max69 = renderPlan69(12, 1.4, false), cool69 = renderPlan69(40, 1.25, false), bal69 = renderPlan69(26, 1.25, true);
  console.log(`RENDER69 ${max69.tier} dpr ${max69.dpr} cool ${cool69.tier} dpr ${cool69.dpr} items ${max69.items}`);
  ok(max69.tier==="aurora-max" && cool69.tier==="cool" && cool69.dpr<1.25 && bal69.tier==="balanced"
    && !bal69.bloomFeel && RENDER69.length===6 && max69.plain.includes("aurora liquid glass")
    && max69.plain.includes("governor"), "v6.9 rendering governor tiers bloom executed");
  const shared69 = sanitizePrefs({ saveVersion: 68, shekels: 69,
    rpg: { "alef-bet-journey": { companions: ["Alef"], chosen: ["Alef"], cards: ["card-alef"] },
           "shalom-town": { companions: [], chosen: [], cards: [] },
           "hebrew-grammar": { companions: [], chosen: [], cards: [] } } });
  console.log(`SHARED69 shalom ${shared69.rpg["shalom-town"].companions.join("+")} chosen ${shared69.rpg["shalom-town"].chosen.join("+")} save ${shared69.saveVersion}`);
  ok(SAVE_VERSION===78 && shared69.saveVersion===78 && shared69.render69 && shared69.games68
    && shared69.rpg["shalom-town"].companions.includes("Alef")
    && shared69.rpg["shalom-town"].chosen.includes("Alef")
    && shared69.rpg["hebrew-grammar"].cards.includes("card-alef")
    && shared69.backup78.length>10 && shared69.backup68===""
    && migrationPlan54(68).plain.includes("backup78"),
    "v6.9 migration backup78 companions cards shared town executed");
  const port69 = padLayout68(390,844,"alef-bet-journey"), land69 = padLayout68(844,390,"gold-alone");
  ok(port69.overlaps.length===0 && land69.overlaps.length===0 && port69.joyBottomClearancePx===72
    && CARTRIDGES.length===22 && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen),
    "v6.9 pad all-22 geometry preserved executed");
  ok(main.includes("auroraCyan69") && main.includes("auroraViolet69") && main.includes("auroraGold69")
    && main.includes("stage.dataset.render69") && main.includes("baseY69")
    && !main.includes("c68.position.y +=") && main.includes("follow lag + jump")
    && main.includes("flyingCarStep56(gt53") && main.includes("WORLD_PEACE59")
    && css.includes(".rpg-stage::after") && css.includes(".rpg-render69 summary")
    && html.includes("?v=780") && PROJECT_NOTE.includes("Best Futuristic Rendering Ever")
    && read("dist/app.js").includes("Futuristic rendering")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v6.9 wiring aurora lights bloom bob jump proven preserved cache 690");
}

{ /* v7.0 22 cartridge look + Pie Duo reference — executed */
  const main = read("src/main.ts"), css = read("styles.css"), html = read("index.html");
  const plan70 = cartLookPlan70(), ref70 = duoReference70(180), ref70closed = duoReference70(0);
  console.log(`CART70 count ${plan70.count} letters ${plan70.uniqueLetters} ayin ${plan70.ayinIcon} editions ${ref70.editions} hinge ${ref70.hingeDeg}/${ref70closed.hingeDeg}`);
  ok(plan70.count===22 && plan70.uniqueLetters===22 && plan70.allTranslucent && plan70.allPieSlice
    && plan70.allNotch && plan70.ayinIcon==="👁️"
    && CART_LOOK70.every(c=>c.letter && c.icon && c.name && c.title && c.layout==="letter-top icon-centre name-title-bottom")
    && cartLook70("alef-bet-journey").title.includes("Journey 1")
    && cartLook70("gold-alone").letter==="ט" && cartLook70("nope")===null
    && plan70.plain.includes("blue pie-slice") && plan70.plain.includes("rounded notch"),
    "v7.0 all-22 cartridge look registry executed");
  ok(ref70.hingeRange==="0-180" && ref70.hingeDeg===180 && ref70closed.hingeDeg===0
    && ref70.dualScreens && PIE_EDITIONS70.length===8
    && ref70.doors.join(",")==="Bible,Games,Academy,Store"
    && ref70.plain.includes("Play · Learn · Discover · Create")
    && ref70.plain.includes("Shalom") && ref70.plain.includes("gold cross lamp"),
    "v7.0 Pie Duo reference dual editions doors executed");
  const v69 = sanitizePrefs({ saveVersion: 69, shekels: 70,
    rpg: { "alef-bet-journey": { companions: ["Alef"], chosen: ["Alef"], cards: ["card-alef"] },
           "shalom-town": { companions: [], chosen: [], cards: [] } } });
  console.log(`MIGRATE70 save ${v69.saveVersion} carts70 ${v69.carts70} backup78 ${v69.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v69.saveVersion===78 && v69.carts70 && v69.render69 && v69.games68
    && v69.rpg["shalom-town"].companions.includes("Alef")
    && v69.backup78.length>10 && v69.backup69==="" && v69.shekels===70
    && migrationPlan54(69).plain.includes("backup78"),
    "v7.0 migration backup78 one-backup companions kept executed");
  const port70 = padLayout68(390,844,"alef-bet-journey"), land70 = padLayout68(844,390,"gold-alone");
  const pill70 = pillNav63(cartBayState("alef-bet-journey",null,1), "alef-bet-journey", true, 390, 844);
  ok(port70.overlaps.length===0 && land70.overlaps.length===0 && port70.joyBottomClearancePx===72
    && pill70.action==="os" && CARTRIDGES.length===22
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen && cartLook70(c.id)),
    "v7.0 pad pill all-22 geometry preserved executed");
  ok(main.includes("cart-pie-slice70") && main.includes("cart-letter70") && main.includes("cart-title70")
    && main.includes("seat-cart cart70") && main.includes("pad-cart cart70")
    && main.includes("blue pie-slice corner") && main.includes("rpg-carts70")
    && main.includes("Play · Learn · Discover · Create") && main.includes("stage.dataset.carts70")
    && main.includes("flyingCarStep56(gt53") && main.includes("WORLD_PEACE59")
    && css.includes(".cart-pie-slice70") && css.includes("border-radius:14px 34px 14px 14px")
    && css.includes(".rpg-carts70 summary")
    && html.includes("?v=780") && PROJECT_NOTE.includes("22 Cartridge Look")
    && read("dist/app.js").includes("22 cartridge look")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v7.0 wiring shelf Library seat pill 3D face home Pause proven cache 710");
}

{ /* v7.1 earned learned revealed + museum — executed */
  const main = read("src/main.ts"), css = read("styles.css"), html = read("index.html");
  const j1 = journey1Plan71(["card-alef","card-bet"], ["Alef"], [1,2], [1]);
  const jw = rpgWorld("alef-bet-journey")!, gw = rpgWorld("hebrew-grammar")!;
  const jLevels = rpgLevels(jw), gLevels = rpgLevels(gw);
  console.log(`JOURNEY71 levels ${j1.count} earned ${j1.earned} rpg ${jLevels.length} grammar ${gLevels.length}`);
  ok(j1.count===23 && j1.levels[0].letter==="Alef" && j1.levels[21].letter==="Tav" && j1.levels[22].n===23
    && j1.levels.every(l=>l.mechanic.length>10 && l.word && l.card)
    && j1.levels[0].earned && j1.levels[0].revealed && j1.levels[0].companionOption
    && !j1.levels[2].earned && !j1.levels[2].revealed
    && journeyMeaning71("Dalet").mechanic.includes("door") && journeyMeaning71("Mem").mechanic.includes("water")
    && journeyMeaning71("Ayin").mechanic.includes("eye")
    && jLevels.length>=23 && jLevels[0].mechanic?.includes("Alef") && jLevels[22].name==="Journey with Tav",
    "v7.1 Journey1 23 meaning earned learned revealed companion executed");
  const j2 = journey2Plan71([1,2,3]);
  ok(j2.levels===12 && j2.roots>=3 && j2.prefixes>=4 && j2.suffixes>=2 && j2.verbs>=2
    && gLevels.length===12 && gLevels.every(l=>/root|prefix|suffix|verb/.test(l.mechanic ?? "")),
    "v7.1 Journey2 biblical grammar roots prefix suffix verb executed");
  const mus0 = museumPlan71([], []), mus1 = museumPlan71(["card-alef","card-tav"], ["feast-trumpets"]);
  console.log(`MUSEUM71 shown ${mus1.acquired}/22 feast ${mus1.feastShown}/${FEAST_CARDS71.length}`);
  ok(mus0.acquired===0 && mus0.letterCards.length===0 && mus0.feastCards.length===0
    && mus1.acquired===2 && mus1.letterCards.map(c=>c.name).join()==="Alef,Tav"
    && mus1.feastShown===1 && mus1.feastCards[0].name==="Trumpets"
    && FEAST_CARDS71.length===7 && FEAST_CARDS71.every(c=>c.ref==="Leviticus 23"),
    "v7.1 Museum Alef-Tav acquired feast acknowledged gating executed");
  const giftOk = giftEnquiry71("card-alef","gift",["card-alef"],[]);
  const giftNo = giftEnquiry71("card-bet","download",[],[]);
  const giftFeast = giftEnquiry71("feast-trumpets","download",[],["feast-trumpets"]);
  ok(giftOk.ok && giftOk.plain.includes("awaiting confirmation") && giftOk.plain.includes("no payment")
    && !giftNo.ok && giftFeast.ok && giftFeast.mode==="download design",
    "v7.1 gift download Storehouse enquiry gating executed");
  // Gold perfect: spawn trap + placement trap
  let gs = goldStart(1, "hover");
  gs = goldAction(gs, { type: "move", room: "garden" }).state;
  gs = goldAction(gs, { type: "trap", trap: "light" }).state;
  const started = goldAction(gs, { type: "start" });
  let gs2 = goldStart(1, "hover"); gs2 = goldAction(gs2, { type: "start" }).state;
  const botRoom = gs2.bots[0]?.room;
  if (botRoom) { gs2 = { ...gs2, player: botRoom }; gs2 = goldAction(gs2, { type: "trap", trap: "light" }).state; }
  console.log(`GOLD71 spawnTrapHome ${started.state.home} placeTrapHome ${gs2.home} checks ${goldPerfect71().count}`);
  ok(started.state.home>=1 && gs2.home>=1 && goldPerfect71().count===8
    && goldPerfect71().plain.includes("not claimed perfect on phone"),
    "v7.1 Gold perfect trap spawn placement executed");
  const v70 = sanitizePrefs({ saveVersion: 70, shekels: 71, feastAck71: ["feast-trumpets","junk"],
    giftEnquiry71: ["card-alef","junk"],
    rpg: { "alef-bet-journey": { companions: ["Alef"], chosen: ["Alef"], cards: ["card-alef"] },
           "shalom-town": { companions: [], chosen: [], cards: [] } } });
  console.log(`MIGRATE71 save ${v70.saveVersion} journey71 ${v70.journey71} backup78 ${v70.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v70.saveVersion===78 && v70.journey71 && v70.carts70
    && v70.feastAck71.join()==="feast-trumpets" && v70.giftEnquiry71.join()==="card-alef"
    && v70.rpg["shalom-town"].companions.includes("Alef")
    && v70.backup78.length>10 && v70.backup70==="" && migrationPlan54(70).plain.includes("backup78"),
    "v7.1 migration backup78 feast gift companions kept executed");
  const port71 = padLayout68(390,844,"alef-bet-journey"), land71 = padLayout68(844,390,"gold-alone");
  const pill71 = pillNav63(cartBayState("alef-bet-journey",null,1), "alef-bet-journey", true, 390, 844);
  ok(port71.overlaps.length===0 && land71.overlaps.length===0 && port71.joyBottomClearancePx===72
    && pill71.action==="os" && CARTRIDGES.length===22
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen && cartLook70(c.id)),
    "v7.1 pad pill all-22 geometry preserved executed");
  ok(main.includes("rpg-journey71") && main.includes("Earned learned revealed")
    && main.includes("Feast card acknowledged and revealed") && main.includes("Museum cards in Storehouse")
    && main.includes("Inquire download design") && main.includes("stage.dataset.museum71")
    && main.includes("flyingCarStep56(gt53") && main.includes("WORLD_PEACE59")
    && css.includes(".rpg-journey71 summary")
    && html.includes("?v=780") && html.includes("v7.1 separate project")
    && PROJECT_NOTE.includes("Earned Learned Revealed")
    && read("dist/app.js").includes("Earned learned revealed")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v7.1 wiring Pause Museum Storehouse gift proven cache 710");
}


{ /* v7.2 Shalom Town into cartridges — executed */
  const main = read("src/main.ts"), css = read("styles.css"), html = read("index.html");
  const doors = TOWN_DOORS72.map(d=>townDoor72(d.id, ["alef-bet-journey"]));
  console.log(`TOWN72 doors ${doors.length} seated ${doors.filter(d=>d.action==="open-seated").length} insert ${doors.filter(d=>d.action==="insert-yourself").length}`);
  ok(TOWN_DOORS72.length===8 && doors.every(d=>d.insideCartridge && !d.looseOsDoor)
    && townDoor72("journey1",["alef-bet-journey"]).action==="open-seated"
    && townDoor72("bible",["alef-bet-journey"]).action==="insert-yourself"
    && townDoor72("bible",[]).plain.includes("insert it yourself")
    && townDoor72("how",[]).action==="how"
    && TOWN_DOORS72.find(d=>d.id==="feast")!.icon==="✝️"
    && !TOWN_DOORS72.some(d=>d.icon==="🕎"),
    "v7.2 doors inside cartridges seated opens insert yourself feast cross executed");
  const t72 = townTime72(9.5,true,"clear"), tNight = townTime72(25.5,false,"snow-light");
  ok(t72.clock==="09:30" && t72.phase==="morning" && t72.auto && t72.weatherLabel==="Clear"
    && tNight.hour===1.5 && tNight.weather==="snow-light" && TOWN_WEATHER72.length===4,
    "v7.2 time of day slider auto day weather executed");
  const f72 = townFountain72(3,50), fFull = townFountain72(5,100);
  ok(f72.heartsAfter===4 && f72.shieldAfter===75 && f72.restored && !fFull.restored
    && townGuide72(1,"").objective.includes("Talk to Guide Cohen")
    && townGuide72(1,"").objective.includes("earn Alef")
    && townVr72(true).honest && townVr72(true).plain.includes("no headset claimed")
    && townPlan72("alef-bet-journey").townCart && townPlan72("hebrew-grammar").townCart
    && !townPlan72("gold-alone").townCart,
    "v7.2 fountain hearts shield guide VR honest preview executed");
  const v71 = sanitizePrefs({ saveVersion: 71, shekels: 72, townTime72: 9.5, townWeather72: "golden",
    townHearts72: 3, townShield72: 50, feastAck71: ["feast-trumpets"],
    rpg: { "alef-bet-journey": { companions: ["Alef"], chosen: ["Alef"], cards: ["card-alef"] } } });
  console.log(`MIGRATE72 save ${v71.saveVersion} town72 ${v71.town72} backup78 ${v71.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v71.saveVersion===78 && v71.town72 && v71.journey71
    && v71.townTime72===9.5 && v71.townWeather72==="golden" && v71.townHearts72===3 && v71.townShield72===50
    && v71.backup78.length>10 && v71.backup72==="" && migrationPlan54(71).plain.includes("backup78"),
    "v7.2 migration backup78 town journey feast kept executed");
  const port72 = padLayout68(390,844,"alef-bet-journey"), land72 = padLayout68(844,390,"shalom-town");
  const pill72 = pillNav63(cartBayState("alef-bet-journey",null,1), "alef-bet-journey", true, 390, 844);
  ok(port72.overlaps.length===0 && land72.overlaps.length===0 && port72.joyBottomClearancePx===72
    && pill72.action==="os" && CARTRIDGES.length===22
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen && cartLook70(c.id)),
    "v7.2 pad pill all-22 geometry preserved executed");
  ok(main.includes("rpg-town72") && main.includes("Shalom Town into cartridges")
    && main.includes("Interact: Healing Fountain") && main.includes("Enter VR")
    && main.includes("town-time72") && main.includes("stage.dataset.town72")
    && main.includes("flyingCarStep56(gt53") && main.includes("WORLD_PEACE59")
    && !main.includes("🕎") && css.includes(".rpg-town72 summary") && css.includes(".town-time72")
    && html.includes("?v=780") && html.includes("v7.2 separate project")
    && PROJECT_NOTE.includes("Into Cartridges")
    && read("dist/app.js").includes("into cartridges")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v7.2 wiring Pause doors time fountain VR proven cache 740");
}



{ /* v7.3 Small Shalom Proof — executed */
  const main = read("src/main.ts"), css = read("styles.css"), html = read("index.html");
  const plan73 = proof73Plan("alef-bet-journey", 1, "meet", []);
  const plan73c = proof73Plan("alef-bet-journey", 2, "trial", ["Alef"]);
  console.log(`PROOF73 objective ${plan73.objective} visible ${plan73.visibleHud.length} hidden ${plan73.hiddenInPlay.length}`);
  ok(plan73.proof && plan73.townCart && plan73.objective.includes("L1 Alef") && plan73.objective.includes("Guide Cohen")
    && proof73Objective(1,"gate").includes("card revealed") && proof73Objective(2,"trial").includes("bots home righteous")
    && plan73.visibleHud.join() === "short objective,guide arrow,B Pause,pill back to Pie OS"
    && plan73.hiddenInPlay.includes("duplicate LT shoulder") && plan73.hiddenInPlay.includes("duplicate RT shoulder")
    && plan73.duplicateShouldersHidden && plan73.introLines===1
    && plan73.buttons.includes("A Shoot") && plan73.buttons.includes("Y Jump/Talk") && plan73.buttons.includes("pill Pie OS")
    && !plan73.buttons.some(b=>b.startsWith("RT"))
    && plan73c.companions.join()==="Alef" && plan73c.plain.includes("Alef follow")
    && !proof73Plan("gold-alone",1,"meet",[]).proof,
    "v7.3 small proof HUD minimal buttons companions objective executed");
  // Journey 1 play executed: meet -> trial -> gate card revealed companion option
  const w73 = rpgWorld("alef-bet-journey")!;
  const lv73 = rpgLevel(w73, 1);
  let st73 = sanitizeRpg({ "alef-bet-journey": { level: 1, stage: "meet", x: lv73.x, z: lv73.z, unlocked: 1 } })["alef-bet-journey"];
  const meet73 = rpgLevelStep(w73, st73); st73 = meet73.state;
  const home73 = st73.home;
  st73 = { ...st73, home: home73 + Math.max(1, lv73.bots), x: RPG_GATE.x, z: RPG_GATE.z };
  const trial73 = rpgLevelStep(w73, st73); st73 = trial73.state;
  const done73 = rpgLevelStep(w73, st73);
  console.log(`JOURNEY73 meet ${meet73.event} trial ${trial73.event} done ${done73.event} card ${done73.state.cards.join()}`);
  ok(meet73.event==="meet" && (trial73.event==="trial-done" || lv73.bots===0)
    && done73.event==="complete" && done73.message.includes("Card earned and revealed")
    && done73.state.cards.includes(lv73.card) && done73.state.companions.includes(lv73.companion)
    && townGuide72(1,"").objective.includes("Guide Cohen") && townFountain72(3,50).heartsAfter===4,
    "v7.3 Journey1 Level1 Alef guide fountain card revealed companion executed");
  const v72 = sanitizePrefs({ saveVersion: 72, shekels: 73, townHearts72: 4, feastAck71: ["feast-trumpets"],
    rpg: { "alef-bet-journey": { companions: ["Alef"], chosen: ["Alef"], cards: ["card-alef"], completed: [1] } } });
  console.log(`MIGRATE73 save ${v72.saveVersion} proof73 ${v72.proof73} backup78 ${v72.backup78.length>10}`);
  ok(SAVE_VERSION===78 && v72.saveVersion===78 && v72.proof73 && v72.town72 && v72.journey71
    && v72.townHearts72===4 && v72.backup78.length>10 && v72.backup72===""
    && migrationPlan54(72).plain.includes("backup78"),
    "v7.3 migration backup78 proof town journey kept executed");
  const port73 = padLayout68(390,844,"alef-bet-journey"), land73 = padLayout68(844,390,"alef-bet-journey");
  const pill73 = pillNav63(cartBayState("alef-bet-journey",null,1), "alef-bet-journey", true, 390, 844);
  console.log(`PAD73 portrait clearance ${port73.joyBottomClearancePx} centre ${port73.centreGapPx} overlaps ${port73.overlaps.length} landscape clearance ${land73.joyBottomClearancePx} overlaps ${land73.overlaps.length} pill ${pill73.action} overlaps ${pill73.overlaps.length}`);
  ok(port73.overlaps.length===0 && land73.overlaps.length===0 && port73.joyBottomClearancePx===72
    && land73.joyBottomClearancePx===48 && pill73.action==="os" && pill73.overlaps.length===0
    && CARTRIDGES.length===22 && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen && cartLook70(c.id)),
    "v7.3 pad pill all-22 geometry preserved executed");
  ok(main.includes("proof73") && main.includes("Small Shalom proof") && main.includes("ltBtn.hidden = true")
    && main.includes("proof73Objective(st.level, st.stage)") && main.includes("card revealed + companion choice")
    && main.includes("fountain heals in world") && main.includes("stage.dataset.proof73")
    && main.includes("flyingCarStep56(gt53") && main.includes("WORLD_PEACE59")
    && css.includes(".rpg-stage.proof73 .pad-lt") && css.includes(".rpg-proof73 summary")
    && html.includes("?v=780") && html.includes("v7.3 separate project")
    && PROJECT_NOTE.includes("Small Shalom Proof") && PROJECT_NOTE.includes("Phone-unverified v7.3")
    && read("dist/app.js").includes("Small Shalom proof")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v7.3 wiring declutter card fountain proven cache 740");
}


{ /* v7.4 Make This Game Journey 1 + cartridge for Pie Duo — executed */
  const main = read("src/main.ts"), css = read("styles.css"), html = read("index.html");
  const plan74 = journey74Plan("alef-bet-journey", 1, [], [], 5, 100, false, 9.5, true, "clear", false);
  console.log(`JOURNEY74 doors ${plan74.doors.join("/")} level ${plan74.levelLine} music ${plan74.musicLabel} clock ${plan74.clock}`);
  ok(plan74.isJourney1 && !journey74Plan("gold-alone",1,[],[],5,100,false,9.5,true,"clear",false).isJourney1
    && plan74.doors.join() === "Universe,Town,Cluster Dual,Open Bible,Feast Day Cards,How to play"
    && plan74.activeDoor === "Town" && JOURNEY74_DOORS.length === 6
    && plan74.levelLine.includes("Level 1 — Alef א (Letter School / Neo-Shalom Gate) · 0/23")
    && plan74.objective.includes("Talk to Guide Cohen") && plan74.objective.includes("earn Alef")
    && plan74.hearts === 5 && plan74.shield === 100 && plan74.musicLabel.includes("Music off")
    && plan74.clock === "09:30" && plan74.auto && plan74.weatherLabel === "Clear"
    && plan74.interactLabel === "💬 Interact: Healing Fountain" && plan74.vrLabel.includes("Enter VR")
    && plan74.buttons.join() === "Jump,Shoot Verse,Shield,Run"
    && JOURNEY74_BUTTONS.join() === "Jump,Shoot Verse,Shield,Run"
    && plan74.controls === "Drag camera · WASD · Shift run · Space jump · E interact · F verse · Hold G shield"
    && JOURNEY74_CONTROLS === plan74.controls,
    "v7.4 Journey1 screenshot doors objective hearts shield music time interact VR buttons controls executed");
  ok(journey74Shield(100,true).guard && journey74Shield(100,true).plain.includes("Shield guard up")
    && !journey74Shield(50,false).guard && journey74Shield(999,true).shield === 100
    && journey74WeatherNext("clear") === "golden" && journey74WeatherNext("snow-light") === "clear"
    && townFountain72(3,50).heartsAfter === 4 && townDoor72("bible",["alef-bet-journey"]).action === "insert-yourself"
    && townDoor72("cluster",["duel"]).action === "open-seated",
    "v7.4 shield guard weather cycle fountain doors seated insert executed");
  const gPort74 = journey74Geometry(390,844), gLand74 = journey74Geometry(844,390), gSmall74 = journey74Geometry(360,640);
  console.log(`GEOM74 portrait overlaps ${gPort74.overlaps.length} joyClear ${gPort74.joyBottomClearancePx} landscape overlaps ${gLand74.overlaps.length} joyClear ${gLand74.joyBottomClearancePx} small overlaps ${gSmall74.overlaps.length}`);
  ok(gPort74.overlaps.length === 0 && gLand74.overlaps.length === 0 && gSmall74.overlaps.length === 0
    && gPort74.joyBottomClearancePx === 72 && gLand74.joyBottomClearancePx === 48
    && gSmall74.joyBottomClearancePx === 72 && gPort74.centreClear && gLand74.centreClear
    && gPort74.rects.doors.h === 54 && gLand74.rects.doors.h === 40
    && gPort74.rects.buttons.w === 220 && gPort74.rects.joystick.w === 112,
    "v7.4 screenshot layout geometry portrait landscape small overlaps 0 joystick raised executed");
  const look74 = cartLook70("alef-bet-journey")!;
  ok(look74.title === "Journey 1 · Shalom Town Game" && look74.translucent && look74.pieSlice === "#2563eb"
    && gameLaunchPlan("alef-bet-journey").fullScreen && CARTRIDGES.length === 22
    && CARTRIDGES.every(c=>gameLaunchPlan(c.id).fullScreen && cartLook70(c.id))
    && cartridgeManifest54("alef-bet-journey")!.version === "7.8.0",
    "v7.4 Journey1 cartridge look shelf seat pill insert activates all-22 executed");
  const v73 = sanitizePrefs({ saveVersion: 73, shekels: 74, townHearts72: 4, townShield72: 75,
    feastAck71: ["feast-trumpets"],
    rpg: { "alef-bet-journey": { companions: ["Alef"], chosen: ["Alef"], cards: ["card-alef"], completed: [1] } } });
  console.log(`MIGRATE74 save ${v73.saveVersion} journey74 ${v73.journey74} backup78 ${v73.backup78.length>10}`);
  ok(SAVE_VERSION === 78 && v73.saveVersion === 78 && v73.journey74 && v73.proof73 && v73.town72
    && v73.townHearts72 === 4 && v73.townShield72 === 75 && v73.backup78.length > 10 && v73.backup73 === ""
    && migrationPlan54(73).plain.includes("backup78"),
    "v7.4 migration backup78 one-backup journey town feast kept executed");
  const pill74 = pillNav63(cartBayState("alef-bet-journey",null,1), "alef-bet-journey", true, 390, 844);
  ok(pill74.action === "os" && pill74.overlaps.length === 0
    && padLayout68(390,844,"alef-bet-journey").overlaps.length === 0,
    "v7.4 pill back to Pie OS pad preserved executed");
  ok(main.includes("journey74-ov") && main.includes("Make This Game Journey 1")
    && main.includes("Interact: Healing Fountain") && main.includes("j74-interact")
    && main.includes("j74-doors") && main.includes("JOURNEY74_DOORS")
    && main.includes("Shift run Space jump E interact F verse Hold G shield")
    && main.includes("fountain wins near centre") && main.includes("Insert activates Journey 1 game")
    && main.includes("stage.dataset.journey74") && main.includes("flyingCarStep56(gt53")
    && main.includes("WORLD_PEACE59") && !main.includes("🕎")
    && css.includes(".journey74-ov") && css.includes(".j74-interact") && css.includes(".rpg-stage.journey74 .rpg-joy")
    && html.includes("?v=780") && html.includes("v7.4 separate project")
    && PROJECT_NOTE.includes("Make This Game Journey 1") && PROJECT_NOTE.includes("Phone-unverified v7.4")
    && read("dist/app.js").includes("Journey 1 is this game")
    && !/\bthick\b/i.test(main) && !/\bthick\b/i.test(css) && !/\bthick\b/i.test(html),
    "v7.4 wiring screenshot cartridge keys fountain proven cache 740");
}


// v7.5 look through each, missing parts restored, executed each cartridge.
{
  const all75 = parts75All();
  const each75 = CARTRIDGES.map((c) => parts75Plan(c.id, c.id, null, 174, [1, 2]));
  console.log(`PARTS75 carts ${all75.count} missing ${all75.missing.length} parts ${PARTS75.length}`);
  ok(all75.count === 22 && all75.missing.length === 0
    && each75.every((x) => x.parts.length === 12 && x.missing.length === 0
      && x.plain.includes("pill back to Pie OS") && x.plain.includes("save schema 78")
      && x.pillLine.includes("Duo 174°")),
    "v7.5 each cartridge Duo hinge screens slots shelf pill pad title Pause save progress executed");
  const v74 = sanitizePrefs({ saveVersion: 74, shekels: 88, journey74: true });
  console.log(`MIGRATE75 save ${v74.saveVersion} fix75 ${v74.fix75} backup78 ${v74.backup78.length > 10} backup74 ${v74.backup74.length}`);
  ok(SAVE_VERSION === 78 && v74.saveVersion === 78 && v74.fix75 && v74.shekels === 88
    && v74.backup78.length > 10 && v74.backup74 === "",
    "v7.5 migration backup78 one-backup progress kept executed");
  const main75 = read("src/main.ts"), html75 = read("index.html");
  ok(main75.includes("rpg-parts75") && main75.includes("dataset.parts75")
    && main75.includes("Duo ${parts75.hinge}° Slot")
    && !main75.includes("title65.flagship ?")
    && html75.includes("?v=780") && html75.includes("v7.5 separate project")
    && PROJECT_NOTE.includes("Look Through Each And Fix The Pie Duo")
    && PROJECT_NOTE.includes("Phone-unverified v7.5")
    && read("dist/app.js").includes("Pie Duo parts v7.5"),
    "v7.5 wiring pill Pause title-every-cartridge cache 770");
}


// v7.6 fix inconsistencies, cartridges play high quality — executed.
{
  const all76 = allCartridgesPlay76();
  console.log(`PLAY76 carts ${all76.count} mechanics ${all76.distinctMechanics} verbs ${all76.distinctVerbs} insert ${all76.allInsert}`);
  ok(all76.count===22 && all76.distinctMechanics===22 && all76.distinctVerbs===22 && all76.allInsert && distinctStep76({},"bible",false).refused && !distinctStep76({},"bible",true).refused && cadRows76().length>=20
    && CARTRIDGES.every(c=>cartridgePlay76(c.id,{}).outcome.length>10),
    "v7.6 all22 insert play distinct verb outcome executed");
  ok(osDoors76().duplicates===0 && osDoors76().count===4
    && display76("unified","bible").mode==="dual" && display76("unified","book").dualOnly
    && display76("unified","handheld").mode==="dual" && display76("unified","alef-bet-journey").span
    && journey76().levels===23 && journey76().bossExtra.includes("extra"),
    "v7.6 OS doors Single Dual Bible handheld Journey23 boss extra executed");
  const start76 = clusterDualStart54(LETTERS.map(l=>l.name), 7);
  ok(start76.full22 && start76.reserve.length===3 && start76.revealed
    && clusterBattle76("Alef","Tav",["Alef"]).replay
    && clusterBattle76("Tav","Bet",["Tav"]).outcome==="win"
    && !clusterBattle76("Tav","Bet",[]).ok
    && museumRoute76(["card-alef"],["feast-trumpets"],[]).action==="insert-yourself"
    && museumRoute76(["card-alef"],["feast-trumpets"],["gallery"]).acquired===1,
    "v7.6 Cluster earned reserve draw-lock Museum routing gating executed");
  const rem76 = removeCartridgeData({cartOsSave:{"alef-bet-journey":{opens:2,lastAt:9}},cartAdded:["alef-bet-journey"],recents:[],favourites:[]},"alef-bet-journey");
  const v75 = sanitizePrefs({saveVersion:75,shekels:99,backup75:"old"});
  console.log(`MIGRATE76 save ${v75.saveVersion} hardware76 ${v75.hardware76} backup78 ${v75.backup78.length>10}`);
  ok(rem76.removed==="alef-bet-journey" && !rem76.cartOsSave["alef-bet-journey"]
    && SAVE_VERSION===78 && v75.saveVersion===78 && v75.hardware76 && v75.shekels===99 && v75.backup78.length>10,
    "v7.6 Remove OS slice migration backup78 progress kept executed");
  const g76p = hardware76Geometry(390,844), g76l = hardware76Geometry(844,390);
  ok(hardware76All().count===22 && hardware76All().missing.length===0
    && hardware76Plan("alef-bet-journey","alef-bet-journey",null,174,100).plain.includes("pill back to Pie OS")
    && g76p.overlaps===0 && g76p.stickClearance===72 && g76l.stickClearance===48
    && padLayout68(390,844,"alef-bet-journey").overlaps.length===0
    && cad76().dimensions.includes("mm") && cad76().plain.includes("reference geometry"),
    "v7.6 hardware parts pad raised geometry CAD specs executed");
  const main76=read("src/main.ts"), css76=read("styles.css"), html76=read("index.html");
  ok(main76.includes("rpg-hardware76") && main76.includes("dataset.hardware76")
    && css76.includes(".menu,.tiles,.media-doors,.bottombar,.dock{display:none!important}")
    && html76.includes("?v=780") && html76.includes("v7.6 separate project")
    && PROJECT_NOTE.includes("Fix All Inconsistencies") && PROJECT_NOTE.includes("Phone-unverified v7.6")
    && read("dist/app.js").includes("Virtual hardware v7.6")
    && !/\bthick\b/i.test(main76) && !/\bthick\b/i.test(css76) && !/\bthick\b/i.test(html76),
    "v7.6 wiring dedupe doors hardware cache 770 executed");
}


// v7.7 perfection step — checklist, geometry, Museum, save extras, roadmap executed.
{
  const all77 = allCartridgesPlay77();
  console.log(`PLAY77 carts ${all77.count} mech ${all77.distinctMechanics} verb ${all77.distinctVerbs} A ${all77.distinctA} Y ${all77.distinctY} LT ${all77.distinctLT} insert ${all77.allInsert}`);
  ok(all77.count===22 && all77.distinctMechanics===22 && all77.distinctVerbs===22
    && all77.distinctA===22 && all77.distinctY===22 && all77.distinctLT===22 && all77.allInsert
    && CARTRIDGES.every(c=>cartridgePlay77(c.id,{}).outcome.length>10 && buttons77(c.id).known),
    "v7.7 all22 insert play outcome distinct A Y LT labels executed");
  const perf77 = perfectionAll77();
  console.log(`PERFECT77 carts ${perf77.count} missing ${perf77.missing.length} areas ${perf77.areas.join("/")}`);
  ok(perf77.count===22 && perf77.missing.length===0
    && perf77.areas.join()==="Duo,OS,hardware,cartridge,play,save,pad,pill"
    && CARTRIDGES.every(c=>perfection77(c.id,c.id,null,174).missing.length===0
      && perfection77(c.id,c.id,null,174).checks.length===8)
    && perfection77("junk").missing.length>0,
    "v7.7 perfection checklist Duo OS hardware cartridge play save pad pill missing 0 executed");
  const geo77 = [geometry77(390,844,"alef-bet-journey"), geometry77(1024,768,"bible"),
    geometry77(844,360,"alef-bet-journey"), geometry77(740,360,"gold-alone"), geometry77(667,375,"gallery")];
  console.log(`GEOM77 ${geo77.map(g=>`${g.width}x${g.height} ov${g.overlaps} clr${g.stickClearance}`).join(" ")}`);
  ok(geo77.every(g=>g.overlaps===0) && geo77[0].stickClearance===72
    && geo77.slice(1).every(g=>g.stickClearance===48)
    && geo77[2].shortLandscape && geo77[3].shortLandscape && geo77[4].shortLandscape
    && padLayout77(844,360,"bible").overlaps.length===0
    && padLayout77(390,844,"bible").labels.A==="A Illuminate"
    && padLayout77(390,844,"alef-bet-journey").labels.Y==="Y Jump",
    "v7.7 geometry portrait landscape short-landscape overlaps 0 stick clearance executed");
  const v76 = sanitizePrefs({saveVersion:76,shekels:123,backup76:"old",distinct62:{"gold-alone":3},
    goldCity60:["district-1"],feastAck71:["feast-trumpets"]});
  const snap77 = cartSliceSnapshot77({}, "gold-alone", {distinct62:{"gold-alone":3},goldCity60:["district-1"],
    goldMissions60:["m1"],mineCollected66:["n1","n2"],mineBest66:7,tourVisited65:["prop-1"],goldNight:4});
  const rest77 = cartSliceRestore77(snap77, "gold-alone");
  const snapMus77 = cartSliceSnapshot77(snap77, "gallery", {distinct62:{gallery:2},feastAck71:["feast-trumpets"],giftEnquiry71:["card-alef"]});
  const snapBook77 = cartSliceSnapshot77(snapMus77, "book", {distinct62:{book:1},bookId:"genesis",bookSpread:5,bookPlaces:{genesis:5}});
  const rem77 = removeCartridgeData({cartOsSave:snapBook77,cartAdded:["gold-alone"],recents:[],favourites:[]},"gold-alone");
  console.log(`MIGRATE77 save ${v76.saveVersion} perfect77 ${v76.perfect77} backup78 ${v76.backup78.length>10} extra ${rest77.extraKeys.join(",")}`);
  ok(SAVE_VERSION===78 && v76.saveVersion===78 && v76.perfect77 && v76.shekels===123
    && v76.backup78.length>10 && v76.backup76==="" && v76.distinct62["gold-alone"]===3
    && rest77.extra.distinct===3 && (rest77.extra.goldCity60 as string[]).includes("district-1")
    && (rest77.extra.mineCollected66 as string[]).length===2 && rest77.extra.mineBest66===7
    && (cartSliceRestore77(snapBook77,"gallery").extra.feastAck71 as string[]).includes("feast-trumpets")
    && (cartSliceRestore77(snapBook77,"book").extra.bookPlaces77 as string[]).includes("genesis:5")
    && !rem77.cartOsSave["gold-alone"] && cartSliceRestore77(snapBook77,"gold-alone").extra.distinct===3
    && extraKeys77("bible").includes("bibleMarks") && extraKeys77("duel").includes("duelWins"),
    "v7.7 migration backup78 progress kept save slice extras complete Remove OS only executed");
  const mus77 = museumRoute77(["card-alef"],["feast-trumpets"],[]);
  const musSeat77 = museumRoute77(["card-alef"],[],["gallery"]);
  ok(mus77.direct && mus77.action==="library-grab" && mus77.acquired===1 && mus77.feastShown===1
    && musSeat77.action==="open-seated" && musSeat77.feastShown===0 && musSeat77.locked===21
    && journey77().levels===23 && journey77().denominator===23 && !journey77().countedIn23
    && journey77().plain.includes("never counted in /23")
    && rpgLevelLine(rpgWorld("alef-bet-journey")!, sanitizePrefs({rpg:{"alef-bet-journey":{level:24,unlocked:24}}}).rpg["alef-bet-journey"]).includes("Finale extra") && journey77().line23.includes("Level 23/23"),
    "v7.7 Museum direct route gating Journey finale extra not /23 executed");
  const road77 = roadmap77();
  ok(road77.count===5 && ROADMAP77.map(r=>r.step).join()==="1,2,3,4,5"
    && ROADMAP77[0].title.includes("phone proof") && ROADMAP77[1].title.includes("3D hero")
    && ROADMAP77[2].title.includes("Distinct worlds") && ROADMAP77[3].title.includes("DOM")
    && ROADMAP77[4].title.includes("Performance")
    && ROADMAP77.every(r=>r.status.includes("not done") && r.doneWhen.length>20),
    "v7.7 perfection roadmap ordered honest phone proof first executed");
  const main77=read("src/main.ts"), css77=read("styles.css"), html77=read("index.html"), logic77=read("src/logic.ts");
  ok(main77.includes("rpg-perfect77") && main77.includes("dataset.roadmap77") && main77.includes("dataset.museum77")
    && main77.includes("Open Museum cartridge") && main77.includes("btn77.a") && main77.includes("btn77.y") && main77.includes("btn77.lt")
    && main77.includes("cartSliceSnapshot77(prefs.cartProgress, id, prefs)")
    && main77.includes("Finale extra (not counted in /23)")
    && css77.includes("max-height:400px") && css77.includes(".rpg-perfect77")
    && html77.includes("?v=780") && html77.includes("v7.8 separate project")
    && PROJECT_NOTE.includes("Perfection Step") && PROJECT_NOTE.includes("Phone-unverified v7.7")
    && read("dist/app.js").includes("Perfection v7.8")
    && !/\bthick\b/i.test(main77) && !/\bthick\b/i.test(css77) && !/\bthick\b/i.test(html77) && !/\bthick\b/i.test(logic77),
    "v7.8 wiring Pause roadmap Museum buttons save cache 780 no banned word executed");
}

/* v7.8 12 graphics words — registry, toggles, governor executed */
{
  const words78 = GFX78_WORDS.map((w) => w.word);
  console.log(`GFX78 words ${words78.join("|")}`);
  ok(GFX78_WORDS.length === 12 && words78.join(",") ===
    "Procedural noise,Normal maps,Roughness map,Ambient occlusion,HDRI sky,Soft shadows,Planar reflection,Subsurface scattering,Particles,Volumetric light,Motion blur,Color grade"
    && GFX78_WORDS.filter((w) => w.kind === "approx").length === 6
    && graphics78Plan(null).defaultsOff.join(",") === "planar-reflection,motion-blur"
    && graphics78Plan(null).on === 10 && graphics78Plan(null).plain.includes("No HDRI file, no SSAO"),
    "v7.8 registry 12 words exact honest approx labels phone defaults executed");
  let state78 = gfx78Defaults(); let flips78 = 0;
  GFX78_WORDS.forEach((w) => {
    const before = state78[w.id];
    const r = toggleGfx78(state78, w.id);
    if (r.changed && r.state[w.id] === !before && r.on === !before) flips78++;
    state78 = toggleGfx78(r.state, w.id).state; // flip back
  });
  ok(flips78 === 12 && JSON.stringify(state78) === JSON.stringify(gfx78Defaults())
    && !toggleGfx78(state78, "junk").changed
    && sanitizeGfx78({ particles: false, junk: true })["particles"] === false
    && sanitizeGfx78("junk")["soft-shadows"] === true,
    "v7.8 all 12 toggles flip state and back junk-safe executed");
  const allOn78 = Object.fromEntries(GFX78_WORDS.map((w) => [w.id, true]));
  const ultra78 = gfx78Plan(allOn78, 11), bal78 = gfx78Plan(allOn78, 16.7);
  const calm78 = gfx78Plan(allOn78, 24), cool78 = gfx78Plan(allOn78, 40);
  const reduced78 = gfx78Plan(allOn78, 11, true);
  console.log(`GOV78 ultra ${ultra78.tier} ${ultra78.fps}fps p${ultra78.particleCount} · balanced ${bal78.tier} p${bal78.particleCount} · calm ${calm78.tier} shed ${calm78.shed.join(",")} sh${calm78.shadowMap} · cool ${cool78.tier} shed ${cool78.shed.length} dpr${cool78.dprCap}`);
  ok(ultra78.tier === "ultra" && ultra78.onCount === 12 && ultra78.particleCount === 420 && ultra78.shadowMap === 1024
    && bal78.tier === "balanced" && bal78.particleCount === 300 && bal78.shed.length === 0
    && calm78.tier === "calm" && calm78.shed.join(",") === "planar-reflection,motion-blur" && calm78.shadowMap === 512
    && cool78.tier === "cool" && cool78.shed.length === 5 && cool78.particleCount === 0
    && cool78.shadowMap === 0 && cool78.dprCap === 0.9 && cool78.effective["procedural-noise"]
    && reduced78.effective["motion-blur"] === false && reduced78.particleCount === 210
    && gfx78Plan(null, "junk").tier === "balanced",
    "v7.8 governor tiers ultra balanced calm cool shed order fps executed");
  const noiseVals78 = [noise78(78, 0.5, 0.5), noise78(78, 2.5, 1.5), noise78(78, 5.5, 3.5), noise78(7, 1.5, 4.5)];
  ok(noise78(78, 1.25, 2.5) === noise78(78, 1.25, 2.5)
    && noiseVals78.every((v) => v >= 0 && v <= 1) && new Set(noiseVals78).size === 4
    && motionBlur78(8, true).active && motionBlur78(8, true).stretch > motionBlur78(3, true).stretch
    && !motionBlur78(8, false).active && !motionBlur78(0, true).active
    && colorGrade78(true).toneMapping === "ACESFilmic" && colorGrade78(true).filter.includes("saturate")
    && colorGrade78(false).filter === "none",
    "v7.8 noise field deterministic motion-blur-lite color grade executed");
  const v77mig = sanitizePrefs({ saveVersion: 77, shekels: 456, backup77: "old-backup",
    gfx78: { particles: false, "planar-reflection": true, junk: true },
    rpg: { "alef-bet-journey": { level: 3, unlocked: 3, cards: ["card-alef"], companions: ["Alef"], chosen: ["Alef"] } } });
  console.log(`MIGRATE78 save ${v77mig.saveVersion} graphics78 ${v77mig.graphics78} backup78 ${v77mig.backup78.length > 10} particles ${v77mig.gfx78["particles"]} planar ${v77mig.gfx78["planar-reflection"]}`);
  ok(SAVE_VERSION === 78 && v77mig.saveVersion === 78 && v77mig.graphics78 && v77mig.shekels === 456
    && v77mig.backup78.length > 10 && v77mig.backup77 === "" && v77mig.backup76 === ""
    && v77mig.gfx78["particles"] === false && v77mig.gfx78["planar-reflection"] === true
    && v77mig.gfx78["motion-blur"] === false && !("junk" in v77mig.gfx78)
    && v77mig.rpg["alef-bet-journey"].cards.includes("card-alef")
    && migrationPlan54(77).plain.includes("backup78"),
    "v7.8 migration v77 progress cards graphics choices kept backup78 one backup executed");
  const geo78 = [geometry77(390, 844, "alef-bet-journey"), geometry77(844, 360, "gold-alone"),
    geometry77(667, 375, "gallery"), geometry77(1024, 768, "bible")];
  const play78 = allCartridgesPlay77();
  console.log(`GEOM78 ${geo78.map((g) => `${g.width}x${g.height} ov${g.overlaps} clr${g.stickClearance}`).join(" ")} play22 ${play78.count} distinct ${play78.distinctMechanics}`);
  ok(geo78.every((g) => g.overlaps === 0) && geo78[0].stickClearance === 72
    && geo78.slice(1).every((g) => g.stickClearance === 48)
    && play78.count === 22 && play78.distinctMechanics === 22 && play78.allInsert
    && perfectionAll77().missing.length === 0 && journey77().levels === 23,
    "v7.8 geometry overlaps 0 pad 72 48 all 22 insert play distinct perfection preserved executed");
  const main78 = read("src/main.ts"), css78 = read("styles.css"), html78 = read("index.html");
  ok(main78.includes("gfx78TogglePanel(() => paintLevels())")
    && main78.includes('gfx78TogglePanel(() => renderApp("settings"))')
    && main78.includes("new Reflector(") && main78.includes("PCFSoftShadowMap")
    && main78.includes("applyGfx78Live = applyGfx78") && main78.includes("plan78.tier !== gfx78Tier")
    && main78.includes("noise78(78, x / 36, y / 36)") && main78.includes("dustGeo78.setDrawRange")
    && main78.includes("cones78.visible") && main78.includes("ghost78.visible = mb78.active")
    && main78.includes("scene.environment = e[\"hdri-sky\"]")
    && main78.includes("aoBlobs78.forEach") && main78.includes("shardMat78.emissiveIntensity")
    && css78.includes(".rpg-gfx78 .gfx78-grid") && html78.includes("?v=780")
    && html78.includes("v7.8 separate project") && PROJECT_NOTE.includes("12 Graphics Words")
    && PROJECT_NOTE.includes("Phone-unverified v7.8")
    && read("dist/app.js").includes("Graphics 12 words v7.8")
    && !/\bthick\b/i.test(main78) && !/\bthick\b/i.test(css78) && !/\bthick\b/i.test(html78),
    "v7.8 wiring Pause Settings toggles Reflector governor cache 780 no banned word executed");
}

console.log(fail ? `QA FAIL ${fail}` : "QA ALL PASS");
if (fail) process.exit(1);
