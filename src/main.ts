// Pie Duo Office / Media Space — separate project entry.
// Claude working office interaction + Gemini glass, original code.
// Defensive init (Gemini blank-preview lesson): DOM/OS first in
// index.html, 3D room in try/catch — if WebGL fails, Pie OS on the
// screens still works and the room is labelled paused.
import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js"; // v7.8 planar reflection, lazy-built only when toggled on
import {
  ACHIEVEMENTS, CINEMATIC_BRIEF, FIRST_DUO_CHALLENGES, FIRST_DUO_STEPS, AR_GLASSES, ASSET_QUALITIES, ASSET_SLOTS, BUILD_MODULES, COPILOT_PROMPT, CREW_ASSISTS, DESK_PROPS, PROOF_GESTURES, DEVICE_MM, PIE_DUO_SPECS, pieDuoSpecsSearch, HARDWARE_REFS, RENDER_MODES, SCHOLAR_VIEWS, AR_MODES, AR_SPECS, CAD_PARTS, CAD_VIEWS, DESIGN_PALETTES, DESIGN_TABS, GAME_SETUPS, LEVEL_TOOLS, LEVEL_W, POSTER_LAYOUTS, ROOM_PIECES, SPACE_CARTRIDGES, UNIVERSE_OBJECTIVES, BLUEPRINT_VIEWS, BOOKS, CARTRIDGES, CHARITY_ACTS, GALLERY_PANELS, GESTURE_GUIDE, GLASS_THEMES, FUN, GESTURES, GESTURE_MODES, HINGE_PRESETS, LETTERS, MEDIA_DOORS, MOVIE_PANELS, OBSERVANCE_CARDS, OFFICE_VIEWS, STORE_ITEMS, VERSES,
  IDLE_STYLES, ORIENTATIONS, PREFS_KEY, ROTATE_PRESETS, SCREEN_SIZES, SHELL_COLORS, SPACE, WALL_OPTIONS, blueprintView, cartBaySteps, cartridge, currentOrientation, idlePose, idleStyle, isLaptopMode, screenLayout, screenSize,
  appBadge, appInfo, firstDuoFold, firstDuoProgress, firstDuoSearch, firstDuoSpin, crewAssist, deskFrame, edgeFoldDeg, effectiveScale, glitterPose, proofNetChange, proofSummary, recordGestureProof, resetViewPose, assetSwapPlan, deviceProportionCheck, inputAction, mmToScene, museSpace, rendererPlan, sanitizeAssetManifest, scholarView, clampDeviceScale, displayOrientation, moveUniverse, nextDisplayOrientation, officeStyle, arMode, cadView, designPalette, designTab, gameSetup, paintLevelTile, posterLayout, roomAssemblySteps, validateLevel, roomFootprintM2, roomPiece, setupRoomFit, arPose, arScreenWidthM, avatar, clampArDistance, clampArScale, bookById, bookMarkKey, bookProgress, bookSpread, bookSpreadCount, clampHinge, clampSpread, turnSpread, clampIndex, foldAngle, clampPitch, clampRotate, dragRotate, duelOutcome, earnedAchievements, flickVelocity, gamepadAction, gestureAxis, gestureMode, glassTheme, hingeState, levelFromXp, makeQuiz, pinchScale, pushNotice, recordRecent, sanitizeGestures, searchApps, duo3dPose, duo3dTap, duo3dSearch, ENCYCLOPEDIA_CATS, encyclopediaEntries, encyclopediaEntry, encyclopediaSearch, encyclopediaToggleBookmark, DUO3D, DUO3D_LEFT, DUO3D_RIGHT, snapHinge, toggleId, twistDelta, xpTotal,
  ZEN_CALM, orbitClamp, sanitizePrefs, shellColor, wallOption, zenBreath,
  OFFICE_ZONES, officeZone, enterZonePlan, officeSearch, monthGrid, officeBoardStrokes, sanitizeOfficeBoard, type OfficeZoneId, 
  NOTEBOOK_INKS, DESK_OBJECTS, fallbackPlan, sanitizeNotebook, sanitizeNotebookInk, notebookStrokes, notebookActive, notebookSearch, notebookAdd, notebookExportText,
  GOLD_RIDES, GOLD_ROOMS, GOLD_TRAPS, goldAction, goldRide, goldRoom, goldSearch, goldStart, type GoldState,
  GRAPHICS_WORDS, insertedShowcasePlan, blackScreenPlan, firstFramePlan, SOUND_CUES, soundPlan, libraryFamily, libraryFilter, flagshipCartridges, gameLaunchPlan, launchReconcile, worldSpansFullScreen, stageVisiblePlan, CART_TAP_PX, graphicsPlan, governorDpr, dampFactor, pinchTwistLock, rpgWorld, rpgMove, rpgAction, rpgBotPos, rpgStart, rpgSearch, rpgLevels, rpgLevel, rpgSelectLevel, rpgToggleCompanion, rpgUseCompanion, rpgAnswer, rpgLevelStep, rpgPlaceTrap, rpgTrapStep, rpgLevelLine, RPG_GATE, rpgFacing, rpgTurnToward, rpgGuide, RPG_NEIGHBOURS, rpgNeighbourPos, rpgNearestNeighbour, rpgCameraIntro, stickVector, padPlan48, gamepadPlan48, cinematicPlan, goldAlonePlan, bossPlan, goldenPathPlan, colourScriptPlan, cinematicBeatPlan, nearestPropPlan, goldNightPlan, padPlan49, goldBriefPlan, goldContraption, GOLD_CONTRAPTIONS, cartridgeUpgrade51, controllerPlan52, padLayout52, actionFirstPlan52, controllerPlan53, declutterPlan53, goldBuildPlan53, goldTrigger53, padDeadzone53, padSensitivity53, graphicsPlan53, letterAbility54, companionPlan54, townDayPlan54, missionsPlan54, encounterStep54, restorationStep54, hoverboardStep54, HOVER_RAMPS54, cameraPlan54, progressionPlan54, firstPlayablePlan54, grammarBridgeStep54, GRAMMAR_BRIDGE54, familyActionPlan54, cartridgeManifest54, worldEnginePlan54, osAreasPlan54, updatesPlan54, saveEnvelope54, validateImport54, migrationPlan54, clusterDualStart54, clusterDualStep54, neverBreakPlan54, padGeometry54, geniusPlan54, ENCOUNTERS54, RESTORATION54, cartridgeSpec55, allCartridgeSpecs55, goldDialogue55, goldBotBehaviour55, specDialogueStep55, SHALOM_SKY_LANES56, flyingCarStep56, SHALOM_BRIDGES56, SHALOM_HOLO_SIGNS56, shalomFutureSpot56, shalomFuturePlan56, shalomDialogue56, OPEN_WORLD_DISTRICTS57, residentRoutine57, interiorStep57, birdsStep57, diegeticGuide57, OPEN_WORLD_SECRETS57, secretAt57, secretStep57, traversalPlan57, instantTravel57, GOLD_AUTHORED57, goldAuthoredAt57, cartridgeOpenWorld57, allCartridgeOpenWorld57, openWorldPlan57, HERO_CLASSES58, heroClass58, ERIE58, erieClip58, erieAt58, SHALOM_LETTERS58, letterSpot58, letterStep58, nextLetter58, town22Plan58, captainPlan58, BIBLE_SECTIONS59, bibleColourPlan59, cartridgeColour59, colourCodePlan59, CAPSULES59, verseSection59, WORLD_PEACE59, GOLD_CITY60, goldCitySpot60, GOLD_MISSIONS60, goldTrapChain60, goldGlide60, goldVerse60, goldCityStep60, GOLD_STORY60, goldFuturePlan60, auroraPanel61, auroraPanelStep61, activityFeed61, progressChart61, pieDuoSpec61, auroraPlan61, padLayout62, distinct62, distinctPlan62, townCampaign62, jumpHeight62, journeyAction62, verseTool62, journey1Plan62, cardPlan62, graphicsPlan62, pillNav63, liquidGlassPlan64, foldShell64, perfPlan64, goldTactical64, goldLoadout64, goldBotStep64, goldScrap64, TOUR_PROPS65, TOUR_NEXT65, tourRooms65, tourSpot65, tourStep65, tourPlan65, titleCard65, communityNext65, GOLD_MINE66, sanitizeMine66, mineStart66, mineStep66, mineSpot66, mineCollect66, mineExit66, mineVerse66, mineBots66, minePlan66, cleanPlan67, companionRestore68, padLayout68, gamesPlan68, renderPlan69, cartLook70, cartLookPlan70, PIE_EDITIONS70, duoReference70, journeyMeaning71, journey1Plan71, journey2Plan71, FEAST_CARDS71, museumPlan71, giftEnquiry71, goldPerfect71, TOWN_DOORS72, TOWN_WEATHER72, townDoor72, townTime72, townFountain72, townGuide72, townVr72, townPlan72, proof73Plan, proof73Objective, JOURNEY74_DOORS, JOURNEY74_CONTROLS, journey74Plan, journey74Geometry, journey74Shield, journey74WeatherNext, parts75Plan, parts75All, hardware76Plan, hardware76All, osDoors76, display76, journey76, cartridgePlay76, cad76, distinctStep76, buttons77, padLayout77, geometry77, museumRoute77, journey77, cartSliceSnapshot77, cartSliceRestore77, cartridgePlay77, roadmap77, perfection77, perfectionAll77, GFX78_WORDS, sanitizeGfx78, toggleGfx78, gfx78Plan, noise78, motionBlur78, colorGrade78, graphics78Plan, type RpgWorld,
  MULTIPLAYER_SERVICES, DISPLAY_MODES, SHELF_FILTERS, displayMode, shelfFilter, cartStatusLabel, cartLaunchGate, isSystemApp, treeSearch, treeStatus, cartBayState, cartBaySummary, cartEjectPlan, cartInSlot, cartLoadPlan, cartLoadedIds, cartSlotId, cartSlotOf, cartridgeCase, cartridgeSearch, cartridgeFinish, cartridgeLabel, cartFaceSide, LAPTOP_KEYS, laptopKey, cartridgeProgressLine, recordCartOpen, duo3dFrame, sideSlotShowcase, INDIVIDUAL_CARTRIDGES, holdShelfDrop, holdFoldDeg, envShelfPose, envDropSlot, spanScreen, spanLayout, CLEAN_OS_DOORS, slotShowcase, slotStrip, screenReact, stageFov, orientationFit, FUNCTIONALITY_REVIEW, mirrorCartSave, removeCartridgeData, exactCartGate, librarySearch, REFERENCE_HOME, referenceHomeSearch, cartDragOutcome, cartNearBay, cohesiveSearch, handheldStart, handheldStep, hapticPattern, lockAllows, lockLabel, pickupPose, twistSideways, waterBubbles, type HapticKind, type PoseAction, type BlueprintViewId, type Cartridge, type GestureId, type LetterInfo, type OfficeViewId, type Prefs, type ProgressState, type ProofGestureId, type CartBayState, type CartSlotId,
} from "./logic";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const statusEl = $("status"), infoTitle = $("info-title"), infoBody = $("info-body"), infoExtra = $("info-extra");
let prefs: Prefs = sanitizePrefs(null);
try { prefs = sanitizePrefs(JSON.parse(window.localStorage.getItem(PREFS_KEY) ?? "null")); } catch { /* private mode */ }
let saveTimer = 0;
let saveWarned = false;
const save = () => { window.clearTimeout(saveTimer); saveTimer = window.setTimeout(() => {
  try { window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); }
  catch { if (!saveWarned) { saveWarned = true; setStatus("Save could not write on this device — progress may not keep. Export a save in Save Backup."); } }
}, 180); };
const saveNow = () => { window.clearTimeout(saveTimer); // v6.3 pill exit flush, no 180ms window
  try { window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); }
  catch { if (!saveWarned) { saveWarned = true; setStatus("Save could not write on this device — progress may not keep. Export a save in Save Backup."); } } };
const setStatus = (t: string) => { statusEl.textContent = t; };
/* v0.3.2: gestures must be SEEN happening. Big toast on the Duo
 * while fingers move — the status line alone was too easy to miss. */
let toastTimer = 0;
function showGesture(t: string) {
  const el = document.getElementById("gesture-toast");
  if (!el) return;
  el.textContent = t; el.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("show"), 1100);
}
/* 3D registrars declared up top so no call order can hit TDZ. */
let paintWallNorth: ((id: string) => void) | null = null;
let paintWallEntry: ((id: string) => void) | null = null;
let setZen3D: ((on: boolean) => void) | null = null;
let shellMatRef: THREE.MeshStandardMaterial | null = null;
let arShellMatRef: THREE.MeshStandardMaterial | null = null; // v1.8 AR Duo shell repaints with colour challenge
let syncFirstDuoBench: (() => void) | null = null; // v1.8 bench slider/mini follow real hinge+shell
let hingeLitTimer = 0;
let markRoomDirty: (() => void) | null = null;
let syncDuo3D: (() => void) | null = null; // v2.2 real 3D Pie Duo follows pose
let paintDuo3DScreens: (() => void) | null = null; // live Pie OS on the 3D screens
let duoShellMatRef: THREE.MeshStandardMaterial | null = null;
let setStar3D: ((on: boolean) => void) | null = null;
let setCart3D: ((cart: Cartridge | null) => void) | null = null;
let syncShelf3D: (() => void) | null = null; // v2.4 inserted cart leaves its empty case on the shelf
let syncEnvShelf3D: (() => void) | null = null; // v3.3 one crystal shelf stands in office/theater environment
let paintCinemaCart: ((cart: Cartridge | null) => void) | null = null;
let paintMonitorCart: ((cart: Cartridge | null) => void) | null = null;
/* Room orbit from screen horizontal flick (device covers the stage
 * on a phone, so the space must be reachable from the screens). */
let orbitRoomBy: ((dx: number, dy: number, releaseVel: number) => void) | null = null;
let startXrAr: ((session: unknown) => Promise<void>) | null = null;
let syncArDuo3D: (() => void) | null = null;
/* v2.1 Cartridge Bay Slot 1 + Slot 2. cartLoaded stays Slot 1
 * for legacy saves; every load/swap/eject goes through the pure
 * plans so one slot can never disturb the other. */
function bayState(): CartBayState {
  return cartBayState(prefs.cartLoaded, prefs.cartSlot2, prefs.cartTargetSlot);
}
function setBayState(next: CartBayState) {
  const clean = cartBayState(next.slot1, next.slot2, next.target);
  prefs.cartLoaded = clean.slot1; prefs.cartSlot2 = clean.slot2; prefs.cartTargetSlot = clean.target;
}
function loadedCartIds(): string[] { return cartLoadedIds(bayState()); }
/* v2.7 lifecycle: one running cartridge. Reopen = suspended
 * (inserted), never auto-running. Suspend stops its sound and
 * panels; progress stays on the cartridge. */
let runningCartId: string | null = null;
let activationToken = 0; // v3.8 insert-activate cancelled by navigation/eject/remove
function snapshotCartSlice(id: string) {
  // v7.7 complete slice: rpg/gold + every per-cartridge extra on the cartridge
  prefs.cartProgress = cartSliceSnapshot77(prefs.cartProgress, id, prefs);
}
function restoreCartSlice(id: string) {
  const slice = cartSliceRestore77(prefs.cartProgress, id);
  const ex = slice.extra;
  if (typeof ex.distinct === "number") prefs.distinct62[id] = ex.distinct;
  const arr = (k: string) => Array.isArray(ex[k]) ? ex[k] as string[] : null;
  const num = (k: string) => typeof ex[k] === "number" ? ex[k] as number : null;
  const str = (k: string) => typeof ex[k] === "string" ? ex[k] as string : null;
  if (id === "gold-alone") {
    if (arr("goldCity60")) prefs.goldCity60 = arr("goldCity60")!;
    if (arr("goldMissions60")) prefs.goldMissions60 = arr("goldMissions60")!;
    if (arr("goldCollect60")) prefs.goldCollect60 = arr("goldCollect60")!;
    if (arr("mineCollected66")) { prefs.mineCollected66 = arr("mineCollected66")!; prefs.mineGold66 = prefs.mineCollected66.length; }
    if (num("mineBest66") !== null) prefs.mineBest66 = num("mineBest66")!;
    if (num("mineWins66") !== null) prefs.mineWins66 = num("mineWins66")!;
    if (num("mineRuns66") !== null) prefs.mineRuns66 = num("mineRuns66")!;
    if (num("mineHearts66") !== null) prefs.mineHearts66 = num("mineHearts66")!;
    if (num("mineTime66") !== null) prefs.mineTime66 = num("mineTime66")!;
    if (str("mineStatus66")) prefs.mineStatus66 = str("mineStatus66")!;
    if (arr("tourVisited65")) prefs.tourVisited65 = arr("tourVisited65")!;
  }
  if (id === "gallery") {
    if (arr("feastAck71")) prefs.feastAck71 = arr("feastAck71")!;
    if (arr("giftEnquiry71")) prefs.giftEnquiry71 = arr("giftEnquiry71")!;
    if (num("galleryAt") !== null) prefs.galleryAt = num("galleryAt")!;
  }
  if (id === "bible") {
    if (num("bibleAt") !== null) prefs.bibleAt = num("bibleAt")!;
    if (Array.isArray(ex.bibleMarks)) prefs.bibleMarks = ex.bibleMarks as number[];
    if (str("bibleSection59")) prefs.bibleSection59 = str("bibleSection59")!;
  }
  if (id === "book") {
    if (str("bookId")) prefs.bookId = str("bookId")!;
    if (num("bookSpread") !== null) prefs.bookSpread = num("bookSpread")!;
    if (arr("bookMarks")) prefs.bookMarks = arr("bookMarks")!;
    if (num("bookTurns") !== null) prefs.bookTurns = num("bookTurns")!;
    if (typeof ex.bookLargeText === "boolean") prefs.bookLargeText = ex.bookLargeText;
    if (arr("bookPlaces77")) prefs.bookPlaces = Object.fromEntries(arr("bookPlaces77")!.map((s) => { const i = s.lastIndexOf(":"); return [s.slice(0, i), Number(s.slice(i + 1)) || 0]; }));
  }
  if (id === "duel") {
    if (num("duelWins") !== null) prefs.duelWins = num("duelWins")!;
    if (num("duelPlayed") !== null) prefs.duelPlayed = num("duelPlayed")!;
    if (num("handheldCoins") !== null) prefs.handheldCoins = num("handheldCoins")!;
  }
  if (str("favCard62")) prefs.favCard62 = str("favCard62")!;
  if (num("quizRight") !== null) prefs.quizRight = num("quizRight")!;
  if (num("quizBest") !== null) prefs.quizBest = num("quizBest")!;
  if (num("universeScore") !== null) prefs.universeScore = num("universeScore")!;
  if (arr("universeGlyphs")) prefs.universeGlyphs = arr("universeGlyphs")!;
  if (num("universeObjective") !== null) prefs.universeObjective = num("universeObjective")!;
  if (num("universeLoops") !== null) prefs.universeLoops = num("universeLoops")!;
  if (arr("encountersDone")) prefs.encountersDone = arr("encountersDone")!;
  if (arr("restoredDistricts")) prefs.restoredDistricts = arr("restoredDistricts")!;
  if (arr("discoveries")) prefs.discoveries = arr("discoveries")!;
  if (id === "shalom-town") {
    if (num("townHearts72") !== null) prefs.townHearts72 = num("townHearts72")!;
    if (num("townShield72") !== null) prefs.townShield72 = num("townShield72")!;
    if (str("townWeather72")) prefs.townWeather72 = str("townWeather72")!;
    if (typeof ex.townMusic72 === "boolean") prefs.townMusic72 = ex.townMusic72;
    if (num("townTime72") !== null) prefs.townTime72 = num("townTime72")!;
  }
  if (arr("enquiry")) prefs.enquiry = arr("enquiry")!;
  if (arr("charityDone")) prefs.charityDone = arr("charityDone")!;
  if (arr("charityPaid")) prefs.charityPaid = arr("charityPaid")!;
  if (num("movieAt") !== null) prefs.movieAt = num("movieAt")!;
  if (str("spaceAt")) prefs.spaceAt = str("spaceAt")!;
  const world = rpgWorld(id);
  if (world && slice.rpg) prefs.rpg[world.id] = slice.rpg;
  if (id === "gold-alone" && slice.gold) {
    prefs.goldNight = slice.gold.night; prefs.goldBest = slice.gold.best;
    prefs.goldHome = slice.gold.home; prefs.goldScore = slice.gold.score;
    prefs.goldRide = slice.gold.ride as typeof prefs.goldRide;
  }
}
function suspendRunning(): string | null {
  const was = runningCartId;
  if (!was) return null;
  snapshotCartSlice(was); // v3.8 progress slice lives on the cartridge
  const mirrored = mirrorCartSave(prefs.cartProgress, prefs.cartOsSave, was);
  prefs.cartProgress = mirrored.cartProgress; prefs.cartOsSave = mirrored.cartOsSave;
  runningCartId = null; prefs.cartRunning = null;
  if (was === "music") stopMusic();
  if (was === "gold-alone") stopGoldAnim();
  stopRpg();
  panelPlaying = ""; window.clearInterval(movieTimer);
  return was;
}
function exitToPieOs63() { saveNow(); openInfo("home"); saveNow(); syncCartridgeUi(); paintLoadedCarts(); }
function markRunning(id: string) {
  if (runningCartId && runningCartId !== id) suspendRunning();
  runningCartId = id; prefs.cartRunning = id;
}
function cartInside(id: string): CartSlotId | null { return cartSlotOf(bayState(), id); }
/** Room/cinema/monitor answer the chosen slot first, else the
 * other loaded cartridge — both stay inside either way. */
function paintLoadedCarts() {
  const bay = bayState();
  const chosen = cartridge(cartInSlot(bay, bay.target))
    ?? cartridge(bay.slot1) ?? cartridge(bay.slot2);
  setCart3D?.(chosen); syncShelf3D?.(); paintCinemaCart?.(chosen); paintMonitorCart?.(chosen);
  return chosen;
}
const musicEls: { el: HTMLAudioElement; url: string; name: string }[] = [];
let musicCurrent: HTMLAudioElement | null = null;
function stopMusic() {
  musicEls.forEach(({ el, url }) => { el.pause(); el.remove(); URL.revokeObjectURL(url); });
  musicEls.length = 0; musicCurrent = null;
}

/* v4.5 cinematic sound (Cohen: premium-phone feel, cinematic
 * for cartridges). Original synthesized cues from SOUND_CUES —
 * no copied sounds/branding. Gesture-gated: context unlocks on
 * first tap/key, never autoplay; volume + mute in Customize. */
let audio: AudioContext | null = null;
let audioGesture = false;
let masterGain: GainNode | null = null;
function unlockAudio() {
  audioGesture = true;
  if (!prefs.sound) return;
  try {
    audio ??= new AudioContext();
    if (!masterGain) { masterGain = audio.createGain(); masterGain.connect(audio.destination); }
    masterGain.gain.value = 1;
    void audio.resume().catch(() => {});
  } catch { /* sound is polish, never break play */ }
}
window.addEventListener("pointerdown", unlockAudio, { passive: true });
window.addEventListener("keydown", unlockAudio);
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); }); // pause-safe: progress kept when phone sleeps
function playCue(cue: string) {
  const plan = soundPlan(cue, prefs.sound, prefs.soundVolume, audioGesture);
  if (!plan.play) return;
  try {
    unlockAudio();
    if (!audio || !masterGain) return;
    const def = SOUND_CUES.find((c) => c.id === plan.cue) ?? SOUND_CUES[7];
    const t0 = audio.currentTime + 0.01;
    if (def.click) { // crystal seat/eject click: short filtered noise
      const len = Math.floor(audio.sampleRate * 0.045);
      const buf = audio.createBuffer(1, len, audio.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = audio.createBufferSource(); src.buffer = buf;
      const filt = audio.createBiquadFilter(); filt.type = "bandpass"; filt.frequency.value = 2400; filt.Q.value = 1.2;
      const g = audio.createGain(); g.gain.value = plan.gain * 0.9;
      src.connect(filt).connect(g).connect(masterGain); src.start(t0);
    }
    def.notes.forEach(([freq, at, dur]) => {
      const o = audio!.createOscillator(), g = audio!.createGain();
      o.type = "sine"; o.frequency.value = freq;
      const t = t0 + at;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(plan.gain, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      o.connect(g).connect(masterGain!); o.start(t); o.stop(t + dur + 0.05);
    });
  } catch { /* sound is polish, never break play */ }
}
function chime() { playCue("ui"); }
function buzz(pattern: number | number[] = 12) {
  if (!prefs.haptics) return; // haptics own toggle
  try { navigator.vibrate?.(pattern); } catch { /* visual only */ }
}
function buzzKind(kind: HapticKind) {
  const pattern = hapticPattern(kind, prefs.haptics, false);
  if (pattern.length) buzz(pattern);
}
/* v1.9 Lock view: fold/rotate/orbit/flip/zoom freeze, Pie OS
 * taps, apps and cartridges never do. Internal restores
 * (boot, import, Handheld exit) run under withPoseForce. */
let poseForceDepth = 0, lockToastAt = 0;
function withPoseForce<T>(fn: () => T): T {
  poseForceDepth++;
  try { return fn(); } finally { poseForceDepth--; }
}
function poseBlocked(action: PoseAction): boolean {
  if (!prefs.viewLock || poseForceDepth > 0 || lockAllows(true, action)) return false;
  const now = performance.now();
  if (now - lockToastAt > 900) {
    lockToastAt = now;
    showGesture("🔒 View locked — tap 🔒 Locked to unlock");
    setStatus("View locked — fold, turn and room stay put. Screen taps, apps and cartridges still work. Tap 🔒 Locked in the gold dock to unlock.");
  }
  return true;
}
function syncLockUi() {
  const dev = document.getElementById("device");
  dev?.classList.toggle("view-locked", prefs.viewLock);
  if (dev) dev.dataset.viewLock = String(prefs.viewLock);
  const dock = document.getElementById("dock-lock");
  if (dock) { dock.textContent = lockLabel(prefs.viewLock); dock.setAttribute("aria-pressed", String(prefs.viewLock)); }
  const opt = document.getElementById("opt-lock");
  if (opt) { opt.textContent = prefs.viewLock ? "🔒 Locked view" : "🔓 Lock view"; opt.setAttribute("aria-pressed", String(prefs.viewLock)); }
}
function setViewLock(on: boolean) {
  prefs.viewLock = on; save(); syncLockUi();
  if (on) buzzKind("lock");
  showGesture(on ? "🔒 View locked — taps still Pie OS" : "🔓 Unlocked — drag to turn and fold");
  setStatus(on
    ? "View locked in this orientation — it stays this way until you unlock. Screen taps, apps and cartridges still work."
    : "Unlocked — drag the gold hinge or edge to fold, hold ✋ Drag to turn, twist sideways for Handheld.");
}

/* ---------- Pie OS on the screens ---------- */
/* v0.4 reference home: menu + tiles exactly as Cohen's image.
 * Every door opens a real app on the screens (audit P0), with an
 * honesty badge BEFORE the tap. Aim better than console/phone is
 * ambition, never a claim; original design. */
const MENU = [
  ["⌂", "Home", "Pie OS home — continue and profile", "home", "Home"],
  ["🌍", "Cohen Laban Universe", "Play Cluster Dual here", "game", "Universe"],
  ["🎓", "Academy", "Hebrew Learning quiz with Ren", "learn", "Academy"],
  ["🖼️", "Gallery", "Journey panels viewer", "gallery", "Gallery"],
  ["🛒", "Store", "Storehouse — enquiries only", "store", "Store"],
  ["⚙️", "Settings", "Customize Pie Duo your way", "settings", "Settings"],
] as const;
const TILES = [
  ["📖", "Bible", "Study", "bible", "Bible"], ["א", "Hebrew Learning", "Quiz", "learn", "Hebrew"],
  ["🎮", "Games", "Play here", "game", "Games"], ["🎬", "Movies", "Panel player", "movies", "Movies"],
  ["🏆", "Achievements", "Collection", "achievements", "Awards"], ["👥", "Community", "Pass and play", "community", "People"],
  ["☁️", "Save Backup", "Export import", "sync", "Backup"], ["❤️", "Charity", "Kind acts", "charity", "Charity"],
] as const;
/* v0.5.1 wide screens: Wide is the reference band at Home;
 * opening an app / Customize / search smoothly expands the
 * same Duo to a taller use pose so taps stay real. Pose is
 * session-only, derived — never a pref that can drift. */
let searchExpanded = false, laptopPose = false, rotateHintDismissed = false;
let laptopTarget: "search" | "journal" = "search"; // v2.5 keyboard deck target
let zenPeekRestore: boolean | null = null, roomFailed = false; // Space-cycle Zen is a peek, not a pref change
function syncLayoutPose() {
  const dev = document.getElementById("device"); if (!dev) return;
  const cust = document.getElementById("customize");
  const wide = laptopPose || (prefs.screenSize === "wide" && currentApp === "home"
    && (!cust || cust.hidden) && !searchExpanded);
  // v0.6 fill: both wide screens fill the user's screen in every
  // app; space Views ease the Duo smaller so the room shows.
  dev.dataset.layout = prefs.screenSize === "fill" && !laptopPose ? "fill" : wide ? "wide" : "use";
  dev.dataset.pose = laptopPose ? "laptop" : "";
  const keys = document.getElementById("laptop-keys");
  if (keys) keys.hidden = !laptopPose; // v2.5 keyboard deck only in Laptop posture
  const searchInput = document.getElementById("search") as HTMLInputElement | null;
  if (searchInput) { if (laptopPose) searchInput.setAttribute("inputmode", "none"); else searchInput.removeAttribute("inputmode"); }
  const lay = screenLayout(prefs.screenSize, window.innerWidth, window.innerHeight);
  dev.dataset.eachAspect = String(lay.eachAspect);
  /* v3.6 each screen reacts properly: shape + real Duo size
   * drive CSS; slot strip mode follows the running app. */
  const body = document.getElementById("duo-body");
  const bw = body?.clientWidth || window.innerWidth, bh = body?.clientHeight || window.innerHeight;
  const react = screenReact(bw, bh);
  dev.dataset.shape = react.shape;
  dev.dataset.slotStrip = slotStrip(currentApp).mode;
  dev.dataset.fit = orientationFit(window.innerWidth, window.innerHeight).fit; /* v3.7 orientation fit */
  dev.style.setProperty("--duo-w", `${Math.round(bw)}px`);
  dev.style.setProperty("--duo-h", `${Math.round(bh)}px`);
  const hint = document.getElementById("rotate-hint") as HTMLButtonElement | null;
  if (hint) hint.hidden = !(wide && !rotateHintDismissed
    && window.matchMedia("(max-width: 640px) and (orientation: portrait)").matches);
}
const INFO: Record<string, [string, string]> = {
  home: ["✝ Pie OS", "Insert a cartridge. Play."],
  game: ["🌍 Shalom Town", "On its cartridge."],
  movies: ["🎬 Cinema Wall", "Not IMAX. Panels here."],
  music: ["🎵 Music", "Your files. Nothing uploaded."],
  cartridges: ["💎 Library", "Grab a cartridge. Insert it."],
  learn: ["🎓 Academy", "Ren quizzes. Ren teaches."],
  bible: ["📖 Bible", "Opened and studied. Never a weapon."],
  store: ["🛒 Storehouse", "Enquiries only. No checkout."],
  books: ["📚 Book", "Two pages, side by side."],
  community: ["👥 Together", "Pass and play. No online yet."],
  achievements: ["🏆 Collection", "Kept on this device."],
  library: ["💎 Library", "Grab a cartridge. Insert it."],
  sync: ["☁️ Save", "Export or import. No account cloud yet."],
  charity: ["❤️ Charity", "Enquiries only."],
  settings: ["⚙️ Settings", "Make it yours."],
  gallery: ["🖼️ Gallery", "Journey panels."],
  walls: ["🧱 Walls", "Pick in Customize."],
  ar: ["🥽 AR", "Concept specs. Camera only with permission."],
  design: ["📐 Design Studio", "Specs and benches. Concept only."],
  spaces: ["🧩 Spaces", "Preview here. Open the Space in Muse."],
  encyclopedia: ["📚 Encyclopedia", "Search. Bookmark."],
  office: ["🏢 Office", "Pick a zone."],
  gold: ["👑 Gold Alone ט", "Prep. Night. Bots go home righteous."],
  zen: ["🌿 Zen Calm", "Be a light. Be saved."],
};
function progress(): ProgressState {
  return { cartStamps: prefs.cartStamps, quizRight: prefs.quizRight, quizBest: prefs.quizBest,
    duelWins: prefs.duelWins, gemsSeen: prefs.gemsSeen, bibleMarks: prefs.bibleMarks, zenCalm: prefs.zenCalm, bookTurns: prefs.bookTurns, achievementsSeen: prefs.achievementsSeen, goldBest: prefs.goldBest, goldHome: prefs.goldHome };
}
function notice(text: string) {
  prefs.notices = pushNotice(prefs.notices, text); save(); showGesture(text);
}
/* v1.6 phone check: record a gesture that ACTUALLY happened on
 * this device (counts only, on-device). First time each one
 * lands, say so — Cohen sees proof, not a promise. */
function proofGesture(id: ProofGestureId) {
  const first = prefs.gestureProof[id] === 0;
  prefs.gestureProof = recordGestureProof(prefs.gestureProof, id); save();
  syncPhoneCheck();
  if (first) setStatus(`✓ Phone check — ${PROOF_GESTURES.find((g) => g.id === id)?.name} happened on this device. ${proofSummary(prefs.gestureProof).plain}`);
}
function syncPhoneCheck() {
  const el = document.getElementById("phone-check");
  if (!el) return;
  const sum = proofSummary(prefs.gestureProof);
  el.textContent = `📱 ${sum.plain} ` + PROOF_GESTURES.map((g) =>
    `${prefs.gestureProof[g.id] > 0 ? "✓" : "○"} ${g.name}${prefs.gestureProof[g.id] > 1 ? ` ×${prefs.gestureProof[g.id]}` : ""}`).join(" · ");
}
function checkAchievements() {
  const earned = earnedAchievements(progress());
  for (const id of earned) {
    if (!prefs.achievementsSeen.includes(id)) {
      prefs.achievementsSeen.push(id);
      const a = ACHIEVEMENTS.find((x) => x.id === id);
      if (a && id !== "first-light") notice(`🏆 Achievement — ${a.name}`);
    }
  }
  save(); syncProfile();
}
const esc = (t: string) => t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
function syncProfile() {
  const xp = xpTotal(progress()), lv = levelFromXp(xp);
  const bar = document.getElementById("profile-bar");
  if (bar) bar.innerHTML = `<span class="avatar">${avatar(prefs.avatar).icon}</span><span><strong>${esc(prefs.profileName)}</strong><small>Level ${lv.level} · ${xp} XP · 🪙 ${prefs.shekels} Pure Shekels (in-game)</small></span><span class="xpbar"><span style="width:${Math.round(lv.into / Math.max(1, lv.need) * 100)}%"></span></span>`;
  const cont = document.getElementById("btn-continue");
  if (cont) { const inside = loadedCartIds().map((id) => cartridge(id)?.name).filter(Boolean);
    cont.textContent = `▶ Continue — ${appInfo(prefs.lastApp).label}${inside.length ? ` · ${inside.join(" + ")} inside` : ""}`; }
}
/* Shrink-to-fit canvas text: long Space cartridge names must
 * never clip on face, cinema banner or monitor. */
const fitFont = (g: CanvasRenderingContext2D, text: string, maxWidth: number, weight: number, startPx: number) => {
  let px = startPx;
  g.font = `${weight} ${px}px system-ui,sans-serif`;
  while (px > 9 && g.measureText(text).width > maxWidth) { px -= 2; g.font = `${weight} ${px}px system-ui,sans-serif`; }
  return px;
};
/* v2.5 Like These: crystal cartridge face painter — glitter
 * through the translucent shell, holographic star front label,
 * see-through back with Pie circuit board, gold contacts and
 * screw. Original Pie design, no copied console branding. */
function paintCartFace(g: CanvasRenderingContext2D, w: number, h: number, cart: Cartridge, side: "front" | "back") {
  const fin = cartridgeFinish(cart.id).finish;
  const label = cartridgeLabel(cart.id, side)!;
  g.clearRect(0, 0, w, h);
  // crystal translucent crystal shell: colour depth + glass light.
  const shell = g.createLinearGradient(0, 0, w, h);
  shell.addColorStop(0, "rgba(255,255,255,.5)"); shell.addColorStop(0.35, cart.color);
  shell.addColorStop(1, "rgba(7,16,51,.55)");
  g.globalAlpha = 0.62; g.fillStyle = shell; g.fillRect(0, 0, w, h); g.globalAlpha = 1;
  // Inner board hinted through the clear top of the shell.
  g.fillStyle = "rgba(8,32,44,.5)"; g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.16);
  g.strokeStyle = "rgba(242,201,76,.65)"; g.lineWidth = 1.4;
  for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(w * 0.16, h * (0.14 + k * 0.045)); g.lineTo(w * (0.6 + (k % 2) * 0.18), h * (0.14 + k * 0.045)); g.stroke(); }
  // Glitter flecks through the shell — dense, every cartridge.
  let seed = 0; for (const ch of cart.id) seed = (seed * 31 + ch.charCodeAt(0)) % 997; // each cart its own flecks
  for (let k = 0; k < 190; k++) {
    g.fillStyle = k % 5 ? `rgba(255,255,255,${0.45 + (k % 4) * 0.14})` : "rgba(255,233,168,.95)";
    const r = 0.7 + (k % 3) * 0.7;
    g.beginPath(); g.arc((k * 37 + 11 + seed) % w, (k * 53 + 7 + seed * 3) % h, r, 0, Math.PI * 2); g.fill();
  }
  // Holographic sheen sweep across the crystal.
  const sheen = g.createLinearGradient(0, 0, w, h * 0.7);
  sheen.addColorStop(0.28, "rgba(255,255,255,0)"); sheen.addColorStop(0.46, "rgba(255,255,255,.34)");
  sheen.addColorStop(0.56, "rgba(168,216,255,.26)"); sheen.addColorStop(0.72, "rgba(255,255,255,0)");
  g.fillStyle = sheen; g.fillRect(0, 0, w, h);
  if (side === "back") {
    // Inner board seen through the clear shell.
    g.fillStyle = "rgba(8,32,44,.82)"; g.fillRect(w * 0.1, h * 0.12, w * 0.8, h * 0.62);
    g.strokeStyle = "rgba(125,211,252,.8)"; g.lineWidth = 2; g.strokeRect(w * 0.1, h * 0.12, w * 0.8, h * 0.62);
    g.strokeStyle = "rgba(242,201,76,.75)"; g.lineWidth = 1.6;
    for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(w * 0.16, h * (0.22 + k * 0.11)); g.lineTo(w * (0.55 + (k % 3) * 0.12), h * (0.22 + k * 0.11)); g.stroke(); }
    g.fillStyle = "#0b1220"; g.fillRect(w * 0.6, h * 0.3, w * 0.22, h * 0.2);
    g.strokeStyle = "#f2c94c"; g.strokeRect(w * 0.6, h * 0.3, w * 0.22, h * 0.2);
    // Gold contacts along the bottom edge + one gold screw.
    g.fillStyle = "#f2c94c";
    for (let k = 0; k < 8; k++) g.fillRect(w * (0.14 + k * 0.09), h * 0.8, w * 0.05, h * 0.12);
    g.beginPath(); g.arc(w / 2, h * 0.08, Math.max(5, w * 0.05), 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#7a5b12"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(w / 2 - w * 0.035, h * 0.08); g.lineTo(w / 2 + w * 0.035, h * 0.08); g.stroke();
    g.textAlign = "center"; g.fillStyle = "#fff";
    fitFont(g, label.title, w * 0.88, 800, Math.round(h * 0.09));
    g.fillText(label.title, w / 2, h * 0.68);
    g.fillStyle = "#ffe9a8"; fitFont(g, "✝ Pie circuit", w * 0.88, 800, Math.round(h * 0.08));
    g.fillText("✝ Pie circuit", w / 2, h * 0.77);
  } else {
    if (fin === "holographic") { const hg = g.createLinearGradient(0, 0, w, h);
      hg.addColorStop(0, "rgba(125,211,252,.55)"); hg.addColorStop(0.35, "rgba(244,114,182,.45)");
      hg.addColorStop(0.65, "rgba(242,201,76,.5)"); hg.addColorStop(1, "rgba(52,211,153,.45)");
      g.fillStyle = hg; g.fillRect(0, 0, w, h); }
    // Holographic star label art, original Pie stars.
    const starCols = ["#7dd3fc", "#f472b6", "#f2c94c", "#34d399", "#ffffff"];
    for (let k = 0; k < 26; k++) {
      g.fillStyle = starCols[k % starCols.length]; g.globalAlpha = 0.85;
      const x = (k * 41 + 13) % w, y = (k * 59 + 9) % h, r = 2.5 + (k % 4);
      g.beginPath();
      g.moveTo(x, y - r); g.lineTo(x + r * 0.32, y - r * 0.32); g.lineTo(x + r, y); g.lineTo(x + r * 0.32, y + r * 0.32);
      g.lineTo(x, y + r); g.lineTo(x - r * 0.32, y + r * 0.32); g.lineTo(x - r, y); g.lineTo(x - r * 0.32, y - r * 0.32);
      g.closePath(); g.fill();
    }
    g.globalAlpha = 1;
    // Inset original label: silver side strips, family band, gold frame.
    g.fillStyle = "rgba(6,18,44,.78)"; g.fillRect(w * 0.09, h * 0.3, w * 0.82, h * 0.46);
    g.fillStyle = "rgba(226,232,240,.92)"; g.fillRect(w * 0.09, h * 0.3, w * 0.055, h * 0.46); g.fillRect(w * 0.855, h * 0.3, w * 0.055, h * 0.46);
    g.fillStyle = libraryFamily(cart.id).color; g.fillRect(w * 0.145, h * 0.3, w * 0.71, h * 0.045);
    g.strokeStyle = "#f2c94c"; g.lineWidth = 3; g.strokeRect(w * 0.09, h * 0.3, w * 0.82, h * 0.46);
    g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1.4; g.strokeRect(w * 0.115, h * 0.325, w * 0.77, h * 0.41);
    g.textAlign = "center"; g.fillStyle = "#f2c94c";
    g.font = `900 ${Math.round(h * 0.3)}px system-ui,sans-serif`;
    g.fillText(cart.letter, w / 2, h * 0.58);
    g.fillStyle = "#fff"; fitFont(g, label.title, w * 0.82, 900, Math.round(h * 0.11));
    g.fillText(label.title, w / 2, h * 0.7);
    g.fillStyle = "#ffe9a8"; fitFont(g, label.seal, w * 0.9, 800, Math.round(h * 0.075));
    g.fillText(label.seal, w / 2, h * 0.84);
    g.fillStyle = "#fff"; fitFont(g, "Be a light. Be saved.", w * 0.9, 700, Math.round(h * 0.07));
    g.fillText("Be a light. Be saved.", w / 2, h * 0.93);
  }
  // v3.3 crystal cartridge you want to pick up: grip ridges
  // across the top like a handheld cartridge, content scene
  // icon large behind the letter, gold contacts at the foot.
  // Top grip ridge: raised crystal ribs with shadow, like a real cart.
  g.fillStyle = "rgba(7,16,51,.35)"; g.fillRect(w * 0.06, h * 0.018, w * 0.88, h * 0.085);
  for (let k = 0; k < 9; k++) {
    g.fillStyle = "rgba(255,255,255,.72)"; g.fillRect(w * (0.08 + k * 0.095), h * 0.024, w * 0.05, h * 0.072);
    g.fillStyle = "rgba(7,16,51,.4)"; g.fillRect(w * (0.08 + k * 0.095) + w * 0.05, h * 0.024, w * 0.014, h * 0.072);
  }
  // One gold screw through the shell, top corner.
  g.fillStyle = "#f2c94c"; g.beginPath(); g.arc(w * 0.9, h * 0.14, Math.max(4, w * 0.038), 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#7a5b12"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(w * 0.9 - w * 0.026, h * 0.14); g.lineTo(w * 0.9 + w * 0.026, h * 0.14); g.stroke();
  if (side === "front") {
    /* v7.0 reference face: blue pie-slice corner, letter top,
     * icon centre, name + title bottom, rounded notch shell. */
    const look70 = cartLook70(cart.id);
    g.fillStyle = "#2563eb"; g.beginPath();
    g.moveTo(w, 0); g.lineTo(w * 0.62, 0); g.arc(w, 0, w * 0.38, Math.PI, Math.PI / 2, true); g.closePath(); g.fill();
    g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 2; g.stroke();
    g.fillStyle = "#fff3c4"; g.textAlign = "left";
    g.font = `900 ${Math.round(h * 0.16)}px system-ui,sans-serif`;
    g.fillText(cart.letter, w * 0.07, h * 0.2);
    if (look70) { g.textAlign = "center"; g.fillStyle = "#fff";
      fitFont(g, look70.title, w * 0.86, 800, Math.round(h * 0.07));
      g.fillText(look70.title, w / 2, h * 0.9); }
    g.globalAlpha = 0.34; g.font = `${Math.round(h * 0.34)}px system-ui,sans-serif`;
    g.textAlign = "center"; g.fillText(cart.icon, w / 2, h * 0.34); g.globalAlpha = 1;
    g.fillStyle = "#f2c94c";
    for (let k = 0; k < 8; k++) g.fillRect(w * (0.14 + k * 0.09), h * 0.955, w * 0.05, h * 0.035);
  }
  // crystal shell edge: gold rim + inner glass highlight.
  g.strokeStyle = "#f2c94c"; g.lineWidth = Math.max(3, w * 0.03); g.strokeRect(3, 3, w - 6, h - 6);
  g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = Math.max(1.4, w * 0.012);
  g.strokeRect(w * 0.035, h * 0.025, w * 0.93, h * 0.95);
}
let repaintCartFaces3D: (() => void) | null = null; // v2.5 flip front/back repaints 3D shelf + slot
const mkBtn = (label: string, fn: () => void, cls = "") => {
  const b = document.createElement("button"); b.type = "button"; b.className = cls; b.textContent = label;
  b.addEventListener("click", fn); return b;
};
const mkP = (text: string, cls = "") => { const p = document.createElement("p"); p.className = cls; p.textContent = text; return p; };
const appRow = (...els: HTMLElement[]) => { const d = document.createElement("div"); d.className = "app-row"; d.append(...els); return d; };

/* v1.4 asset pipeline status: procedural here; a same-origin
 * assets/manifest.json pack can swap slots via dynamic loaders.
 * External Gemini/Claude/GPT/Copilot assets are not claimed. */
let assetPackStatus = "Procedural assets here — no asset pack loaded. 4K PBR / HDRI are pack targets, not files in this package.";
let webGpuStatus = "WebGPU not probed yet — tap Probe WebGPU. WebGL room is the fallback.";
function scholarSvg(viewId: string): string {
  const gold = "#f2c94c", robe = "#1646b8", skin = "#8a5a33";
  if (viewId === "bracer") return `<svg viewBox="0 0 320 180" role="img" aria-label="Scholar bracer detail sheet"><rect x="70" y="45" width="180" height="90" rx="42" fill="${robe}" stroke="${gold}" stroke-width="6"/><circle cx="160" cy="90" r="34" fill="none" stroke="${gold}" stroke-width="5"/><text x="160" y="104" fill="${gold}" text-anchor="middle" font-size="38" font-weight="900">א</text><text x="160" y="162" fill="#fff" text-anchor="middle" font-size="14">bracer · Alef gem · gold cross clasp ✝</text></svg>`;
  const side = viewId === "side", back = viewId === "back";
  return `<svg viewBox="0 0 320 220" role="img" aria-label="Scholar ${viewId} turnaround sheet"><circle cx="160" cy="42" r="26" fill="${skin}"/><path d="M118 78 Q160 58 202 78 L216 196 L104 196 Z" fill="${robe}" stroke="${gold}" stroke-width="4"/>${back ? `<text x="160" y="132" fill="${gold}" text-anchor="middle" font-size="44" font-weight="900">✝</text>` : side ? `<rect x="196" y="104" width="52" height="34" rx="14" fill="${gold}"/><text x="222" y="128" text-anchor="middle" font-size="20" font-weight="900">א</text>` : `<text x="160" y="124" fill="${gold}" text-anchor="middle" font-size="40" font-weight="900">✝</text><rect x="104" y="132" width="42" height="28" rx="12" fill="${gold}"/><text x="125" y="153" text-anchor="middle" font-size="18" font-weight="900">א</text>`}<rect x="${side ? 92 : 206}" y="128" width="44" height="54" rx="8" fill="#6b4632" stroke="${gold}" stroke-width="3"/><text x="160" y="214" fill="#fff" text-anchor="middle" font-size="14">scholar ${viewId} · original sheet · cross only</text></svg>`;
}
/** Real WebGPU preview where supported: two translucent Duo
 * panels + gold hinge in WGSL. Any failure falls back to a
 * canvas drawing and honest status — never a blank preview. */
async function drawWebGpuPreview(canvas: HTMLCanvasElement, label: HTMLElement) {
  const fallback = (why: string) => {
    const g = canvas.getContext("2d");
    if (g) { const grad = g.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, "#0b1e5c"); grad.addColorStop(1, "#1646b8");
      g.fillStyle = grad; g.fillRect(0, 0, canvas.width, canvas.height);
      g.fillStyle = "rgba(56,189,248,.55)"; g.fillRect(30, 35, 120, 90); g.fillRect(170, 35, 120, 90);
      g.fillStyle = "#f2c94c"; g.fillRect(156, 30, 8, 100);
      g.font = "900 34px system-ui"; g.textAlign = "center"; g.fillText("✝", 160, 92); }
    webGpuStatus = why; label.textContent = why;
  };
  try {
    type GpuDevice = {
      createShaderModule: (d: { code: string }) => unknown;
      createBuffer: (d: { size: number; usage: number }) => unknown;
      createRenderPipeline: (d: unknown) => unknown;
      createCommandEncoder: () => { beginRenderPass: (d: unknown) => {
        setPipeline: (p: unknown) => void; setVertexBuffer: (i: number, b: unknown) => void;
        draw: (n: number) => void; end: () => void }; finish: () => unknown };
      queue: { writeBuffer: (b: unknown, o: number, v: Float32Array) => void; submit: (c: unknown[]) => void };
    };
    type GpuCtx = { configure: (d: unknown) => void;
      getCurrentTexture: () => { createView: () => unknown } };
    const gpu = (navigator as unknown as { gpu?: {
      requestAdapter: () => Promise<{ requestDevice: () => Promise<GpuDevice> } | null>;
      getPreferredCanvasFormat: () => string } }).gpu;
    if (!gpu || prefs.renderMode === "webgl") { fallback(rendererPlan(prefs.renderMode, false, !roomFailed).plain); return; }
    const adapter = await gpu.requestAdapter();
    if (!adapter) { fallback("WebGPU adapter not available — canvas preview here, WebGL room. Honest fallback."); return; }
    const device = await adapter.requestDevice();
    const ctx = canvas.getContext("webgpu") as unknown as GpuCtx | null;
    if (!ctx) { fallback("WebGPU canvas context unavailable — canvas preview here, WebGL room."); return; }
    const format = gpu.getPreferredCanvasFormat();
    ctx.configure({ device, format, alphaMode: "opaque" });
    const shader = device.createShaderModule({ code: `
      struct VsOut { @builtin(position) pos: vec4f, @location(0) col: vec4f };
      @vertex fn vs(@location(0) p: vec2f, @location(1) c: vec4f) -> VsOut {
        var o: VsOut; o.pos = vec4f(p, 0.0, 1.0); o.col = c; return o; }
      @fragment fn fs(i: VsOut) -> @location(0) vec4f { return i.col; }` });
    const quad = (x0:number,y0:number,x1:number,y1:number,c:number[]) => [
      x0,y0,...c, x1,y0,...c, x0,y1,...c, x0,y1,...c, x1,y0,...c, x1,y1,...c];
    const verts = new Float32Array([
      ...quad(-0.92,-0.55,-0.06,0.62,[0.10,0.35,0.85,1]),
      ...quad(0.06,-0.55,0.92,0.62,[0.16,0.22,0.75,1]),
      ...quad(-0.035,-0.62,0.035,0.68,[0.95,0.79,0.30,1]),
      ...quad(-0.95,-0.78,0.95,-0.64,[0.08,0.10,0.24,1]),
    ]);
    const buf = device.createBuffer({ size: verts.byteLength, usage: 0x20 | 0x8 }); // VERTEX | COPY_DST
    device.queue.writeBuffer(buf, 0, verts);
    const pipe = device.createRenderPipeline({ layout: "auto",
      vertex: { module: shader, entryPoint: "vs", buffers: [{ arrayStride: 24, attributes: [
        { shaderLocation: 0, offset: 0, format: "float32x2" },
        { shaderLocation: 1, offset: 8, format: "float32x4" }] }] },
      fragment: { module: shader, entryPoint: "fs", targets: [{ format }] },
      primitive: { topology: "triangle-list" } });
    const enc = device.createCommandEncoder();
    const pass = enc.beginRenderPass({ colorAttachments: [{ view: ctx.getCurrentTexture().createView(),
      clearValue: { r: 0.02, g: 0.05, b: 0.16, a: 1 }, loadOp: "clear", storeOp: "store" }] });
    pass.setPipeline(pipe); pass.setVertexBuffer(0, buf); pass.draw(24); pass.end();
    device.queue.submit([enc.finish()]);
    webGpuStatus = rendererPlan(prefs.renderMode, true, !roomFailed).plain;
    label.textContent = `✓ ${webGpuStatus}`;
  } catch { fallback("WebGPU preview could not start — canvas preview here, WebGL room. Honest fallback."); }
}

function universeState() {
  return { x: prefs.universeX, y: prefs.universeY, glyphs: prefs.universeGlyphs,
    score: prefs.universeScore, objective: prefs.universeObjective, loops: prefs.universeLoops };
}
/* v3.1 Gold Alone — cinematic futuristic home game on the
 * Pie Duo screens. Left screen: blueprint HUD + controls.
 * Right screen: letterboxed cinematic stage (polished 2.5D
 * canvas, honestly not AAA/Unreal). Green bad bots are sent
 * home righteous; letters are allies, never attacked. */
let goldState: GoldState | null = null;
let goldRaf = 0;
let goldRewarded = false;
function stopGoldAnim() { if (goldRaf) cancelAnimationFrame(goldRaf); goldRaf = 0; }
function goldEnsure(): GoldState {
  if (!goldState) { goldState = goldStart(prefs.goldNight, prefs.goldRide); goldRewarded = false; }
  return goldState;
}
function goldAct(action: Parameters<typeof goldAction>[1]) {
  const before = goldEnsure();
  const { state, events } = goldAction(before, action);
  goldState = state;
  const sentHome = Math.max(0, state.home - before.home);
  if (sentHome) prefs.goldHome += sentHome;
  prefs.goldScore = Math.max(prefs.goldScore, state.score);
  prefs.goldRide = state.ride;
  if (state.phase === "won" && !goldRewarded) {
    goldRewarded = true;
    const firstClear = state.night > prefs.goldBest;
    prefs.goldBest = Math.max(prefs.goldBest, state.night);
    const reward = firstClear ? 10 + state.night * 2 : 2;
    prefs.shekels += reward;
    notice(`👑 Gold Alone Night ${state.night} clear — +${reward} Pure Shekels (in-game only)`);
    sparkles(); chime(); buzzKind("collect");
  }
  if (sentHome) { chime(); buzzKind("collect"); }
  save(); checkAchievements(); syncProfile();
  setStatus(`👑 Gold Alone — ${state.message}`);
  if (currentApp === "gold") renderApp("gold");
  return events;
}
function goldNewNight(night: number) {
  prefs.goldNight = Math.max(1, Math.min(99, night));
  goldState = goldStart(prefs.goldNight, prefs.goldRide);
  goldRewarded = false;
  save(); setStatus(`👑 Gold Alone — ${goldState.message}`);
  renderApp("gold");
}
function drawGold(canvas: HTMLCanvasElement, t = 0) {
  const g = canvas.getContext("2d"); if (!g) return;
  const st = goldEnsure();
  const w = canvas.width, h = canvas.height;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const time = reduced ? 0 : t;
  // Night sky + future city parallax.
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#050a24"); sky.addColorStop(.55, "#123a8f"); sky.addColorStop(1, "#3b1d5e");
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) {
    const x = (i * 137.5) % w, y = (i * 89.3) % (h * .5);
    g.globalAlpha = .35 + .6 * Math.abs(Math.sin(time / 900 + i));
    g.fillStyle = "#fff3c4"; g.fillRect(x, y, 2, 2);
  }
  g.globalAlpha = 1;
  g.fillStyle = "#fff8e6"; g.beginPath(); g.arc(w * .88, h * .13, 26, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#123a8f"; g.beginPath(); g.arc(w * .88 - 12, h * .13 - 6, 22, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 14; i++) {
    const bw = 34 + (i % 4) * 14, bh = 70 + ((i * 53) % 130), x = i * (w / 13) - 10;
    g.fillStyle = i % 2 ? "rgba(10,25,60,.9)" : "rgba(20,40,90,.9)";
    g.fillRect(x, h - 46 - bh, bw, bh);
    g.fillStyle = "rgba(255,233,168,.95)";
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++)
      if ((i + r + c) % 3) g.fillRect(x + 6 + c * 11, h - 38 - bh + r * 18, 5, 7);
  }
  // Glass home cross-section.
  const hx = w * .06, hy = h * .16, hw = w * .88, hh = h * .68;
  const rw = hw / 4, rh = hh / 2;
  g.save();
  g.shadowColor = "rgba(242,201,76,.55)"; g.shadowBlur = 34;
  g.fillStyle = "rgba(125,211,252,.10)";
  g.beginPath(); g.roundRect(hx - 8, hy - 8, hw + 16, hh + 16, 26); g.fill();
  g.restore();
  // Roof + gold cross finial.
  g.fillStyle = "#0a265c";
  g.beginPath(); g.moveTo(hx - 18, hy); g.lineTo(w / 2, hy - 52); g.lineTo(hx + hw + 18, hy); g.closePath(); g.fill();
  g.strokeStyle = "#f2c94c"; g.lineWidth = 4; g.stroke();
  g.fillStyle = "#ffe9a8"; g.font = "900 30px Georgia,serif"; g.textAlign = "center";
  g.fillText("✝", w / 2, hy - 34);
  const roomXY = (id: string) => { const r = goldRoom(id); return { x: hx + r.col * rw, y: hy + r.row * rh, cx: hx + (r.col + .5) * rw, cy: hy + (r.row + .5) * rh }; };
  GOLD_ROOMS.forEach((room) => {
    const { x, y, cx, cy } = roomXY(room.id);
    const warm = room.id === "living";
    const grad = g.createLinearGradient(x, y, x, y + rh);
    grad.addColorStop(0, warm ? "rgba(242,201,76,.34)" : "rgba(56,189,248,.20)");
    grad.addColorStop(1, warm ? "rgba(146,64,14,.42)" : "rgba(10,38,84,.55)");
    g.fillStyle = grad; g.fillRect(x + 3, y + 3, rw - 6, rh - 6);
    g.strokeStyle = st.player === room.id ? "#ffe9a8" : "rgba(255,255,255,.4)";
    g.lineWidth = st.player === room.id ? 4 : 2;
    g.strokeRect(x + 3, y + 3, rw - 6, rh - 6);
    // Window with night glow.
    g.fillStyle = "rgba(186,230,253,.28)"; g.fillRect(x + rw * .62, y + 14, rw * .28, rh * .34);
    g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1.5; g.strokeRect(x + rw * .62, y + 14, rw * .28, rh * .34);
    g.font = "30px system-ui"; g.fillText(room.icon, x + 30, y + 42);
    g.fillStyle = "#fff8e6"; g.font = "900 15px system-ui"; g.textAlign = "left";
    g.fillText(room.name, x + 12, y + rh - 14);
    g.textAlign = "center";
    const trapId = st.traps[room.id];
    if (trapId) {
      const trap = GOLD_TRAPS.find((tr) => tr.id === trapId)!;
      const pulse = reduced ? 0 : Math.sin(time / 300) * 3;
      g.save(); g.shadowColor = "#f2c94c"; g.shadowBlur = 18;
      g.font = "30px system-ui"; g.fillText(trap.icon, cx, cy + rh * .28 + pulse); g.restore();
    }
    void cx; void cy;
  });
  // Golden lamp in the Living Room.
  const lamp = roomXY("living");
  const glowR = 44 + (reduced ? 0 : Math.sin(time / 420) * 7) + st.lamp * 7;
  const glow = g.createRadialGradient(lamp.cx, lamp.cy - 18, 4, lamp.cx, lamp.cy - 18, glowR * 2);
  glow.addColorStop(0, "rgba(255,233,168,.95)"); glow.addColorStop(.4, "rgba(242,201,76,.45)"); glow.addColorStop(1, "rgba(242,201,76,0)");
  g.fillStyle = glow; g.beginPath(); g.arc(lamp.cx, lamp.cy - 18, glowR * 2, 0, Math.PI * 2); g.fill();
  g.font = "44px system-ui"; g.fillText("🪔", lamp.cx, lamp.cy - 4);
  g.fillStyle = "#ffe9a8"; g.font = "900 17px system-ui";
  g.fillText("✝ " + "♥".repeat(Math.max(0, st.lamp)) + "♡".repeat(Math.max(0, 3 - st.lamp)), lamp.cx, lamp.cy + 30);
  // Green bad bots — drawn robots, sent home righteous.
  st.bots.forEach((bot, i) => {
    const p = roomXY(bot.room);
    const off = (i % 3 - 1) * 30;
    const bob = reduced ? 0 : Math.sin(time / 240 + bot.id * 2) * 3;
    const bx = p.cx + off, by = p.cy + 16 + bob, s = bot.kind === "sturdy" ? 1.25 : bot.kind === "speedy" ? .88 : 1;
    g.save(); g.translate(bx, by); g.scale(s, s);
    g.fillStyle = "rgba(0,0,0,.35)"; g.beginPath(); g.ellipse(0, 26, 24, 6, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#22c55e"; g.beginPath(); g.roundRect(-19, -8, 38, 34, 10); g.fill();
    g.fillStyle = "#15803d"; g.beginPath(); g.roundRect(-15, -34, 30, 28, 9); g.fill();
    g.strokeStyle = "#bbf7d0"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, -34); g.lineTo(0, -46); g.stroke();
    g.fillStyle = "#f2c94c"; g.beginPath(); g.arc(0, -49, 5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#052e16";
    g.beginPath(); g.arc(-7, -21, 4, 0, Math.PI * 2); g.arc(7, -21, 4, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#dcfce7"; g.fillRect(-9, 4, 18, 5);
    if (bot.stun > 0) { g.font = "20px system-ui"; g.fillText("💧", 18, -34); }
    if (bot.hp > 1) { g.fillStyle = "#fff"; g.font = "900 13px system-ui"; g.fillText("♥♥", 0, 42); }
    g.restore();
  });
  // Player scholar + hoverboard option.
  const pp = roomXY(st.player);
  const bob = reduced ? 0 : Math.sin(time / 320) * 4;
  const px = pp.cx - 34, py = pp.cy + 8 + bob;
  if (st.ride !== "walk") {
    const trail = g.createLinearGradient(px - 66, py + 30, px + 34, py + 30);
    trail.addColorStop(0, "rgba(125,211,252,0)"); trail.addColorStop(1, "rgba(242,201,76,.9)");
    g.fillStyle = trail; g.beginPath(); g.ellipse(px - 16, py + 32, 52, 8, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#f2c94c"; g.beginPath(); g.ellipse(px, py + 27, 34, 8, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#38bdf8"; g.beginPath(); g.ellipse(px, py + 24, 28, 6, 0, 0, Math.PI * 2); g.fill();
  }
  g.font = "46px system-ui"; g.fillText("🧑🏽‍🦱", px, py + 18);
  g.fillStyle = "#ffe9a8"; g.font = "900 22px Georgia,serif"; g.fillText("✝", px + 27, py - 22);
  g.font = "20px system-ui"; g.fillText("ט", px - 28, py - 20);
  // Ground + cinematic letterbox.
  g.fillStyle = "rgba(4,20,50,.92)"; g.fillRect(0, h - 46, w, 46);
  g.fillStyle = "rgba(125,211,252,.5)"; g.fillRect(0, h - 48, w, 2);
  g.fillStyle = "#000"; g.fillRect(0, 0, w, 40); g.fillRect(0, h - 40, w, 40);
  g.fillStyle = "#ffe9a8"; g.font = "900 19px Georgia,serif"; g.textAlign = "left";
  g.fillText(`👑 GOLD ALONE ט · Night ${st.night}`, 16, 27);
  g.textAlign = "right"; g.font = "900 16px system-ui";
  g.fillText(`${st.phase === "prep" ? "☀️ Prep" : st.phase === "night" ? `🌙 Turn ${st.turn}` : st.phase === "won" ? "🌅 Dawn — clear!" : "🌙 Lamp rests"} · Score ${st.score}`, w - 16, 27);
  g.textAlign = "center"; g.fillStyle = "#fff8e6"; g.font = "italic 700 15px Georgia,serif";
  g.fillText(st.phase === "prep" ? "Set kind traps. The city glows. Be a light. Be saved."
    : st.phase === "won" ? "Every bot home righteous. Be a light. Be saved."
    : "Protect the golden lamp — send every bot home righteous.", w / 2, h - 15);
}
function renderGoldAlone(extra: HTMLElement) {
  stopGoldAnim();
  const st = goldEnsure();
  const left = document.getElementById("universe-left");
  const hud = document.createElement("div"); hud.className = "gold-hud";
  const phaseLabel = st.phase === "prep" ? "☀️ Prep by day" : st.phase === "night" ? `🌙 Night · turn ${st.turn}` : st.phase === "won" ? "🌅 Dawn — night clear!" : "🌙 Lamp rests — try again";
  hud.innerHTML = `<h2>👑 Gold Alone ט</h2>
    <p><strong>${phaseLabel}</strong> · Night ${st.night} · Best ${prefs.goldBest} cleared</p>
    <p>🪔 Lamp ${"♥".repeat(Math.max(0, st.lamp))}${"♡".repeat(Math.max(0, 3 - st.lamp))} · ⚡ Energy ${st.energy} · ⭐ Score ${st.score}</p>
    <p>🤖 Bots home righteous ${st.home}/${st.total} · In house ${st.bots.length} · Still coming ${Math.max(0, st.total - st.spawned)}</p>
    <p class="gold-msg">${esc(st.message)}</p>`;
  hud.append(mkP("🛹 Ride options — walk to set traps, hoverboard to dash:", "teach"));
  hud.append(appRow(...GOLD_RIDES.map((r) => {
    const b = mkBtn(`${st.ride === r.id ? "✓ " : ""}${r.icon} ${r.name}${st.night < r.unlockNight ? ` · Night ${r.unlockNight}` : ""}`,
      () => goldAct({ type: "ride", ride: r.id }));
    b.setAttribute("aria-pressed", String(st.ride === r.id));
    b.title = r.plain; b.setAttribute("aria-label", `${r.name} — ${r.plain}`);
    return b;
  })));
  hud.append(mkP(`📍 You: ${goldRoom(st.player).icon} ${goldRoom(st.player).name} — tap a room to ${st.ride === "walk" ? "walk" : "glide"}:`, "teach"));
  const rooms = document.createElement("div"); rooms.className = "gold-rooms";
  GOLD_ROOMS.forEach((room) => {
    const botsHere = st.bots.filter((b) => b.room === room.id).length;
    const b = mkBtn(`${room.icon} ${room.name}${st.player === room.id ? " ✝" : ""}${st.traps[room.id] ? " " + (GOLD_TRAPS.find((tr) => tr.id === st.traps[room.id])?.icon ?? "") : ""}${botsHere ? ` 🤖×${botsHere}` : ""}`,
      () => goldAct({ type: "move", room: room.id }));
    b.setAttribute("aria-label", `${room.name} — ${room.plain}${botsHere ? `, ${botsHere} green bad bots here` : ""}`);
    if (st.player === room.id) b.setAttribute("aria-current", "true");
    rooms.append(b);
  });
  hud.append(rooms);
  hud.append(mkP("🪤 Kind traps — set in your room:", "teach"));
  hud.append(appRow(...GOLD_TRAPS.map((trap) => {
    const b = mkBtn(`${trap.icon} ${trap.name} · ⚡${trap.cost}`, () => goldAct({ type: "trap", trap: trap.id }));
    b.title = trap.plain; b.setAttribute("aria-label", `${trap.name}, cost ${trap.cost} energy — ${trap.plain}`);
    return b;
  })));
  if (st.phase === "prep") hud.append(appRow(mkBtn("🌙 Start the night ▶", () => goldAct({ type: "start" }), "gold-big")));
  else if (st.phase === "night") hud.append(appRow(
    mkBtn("✨ Verse Light zap", () => goldAct({ type: "zap" }), "gold-big"),
    mkBtn("🪔 Hold the light (wait)", () => goldAct({ type: "wait" }))));
  else if (st.phase === "won") hud.append(appRow(
    mkBtn(`🌅 Night ${st.night + 1} ▶`, () => goldNewNight(st.night + 1), "gold-big"),
    mkBtn("↻ Replay night", () => goldNewNight(st.night))));
  else hud.append(appRow(mkBtn("↻ Try the night again", () => goldNewNight(st.night), "gold-big")));
  hud.append(mkP(`Progress on cartridge: best night ${prefs.goldBest} cleared · ${prefs.goldHome} bots sent home righteous · best score ${prefs.goldScore}. Eject any time — it stays on the Gold Alone cartridge.`, "teach"));
  if (left) { left.hidden = false; left.innerHTML = ""; left.append(hud); }
  const wrap = document.createElement("div"); wrap.className = "gold-stage";
  const canvas = document.createElement("canvas");
  canvas.width = 720; canvas.height = 560; canvas.className = "gold-canvas";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `Gold Alone cinematic stage — futuristic glass home at night, you in the ${goldRoom(st.player).name}, ${st.bots.length} green bad bots in the house, golden lamp ${st.lamp} lights. Use the left-screen room buttons, traps and Verse Light.`);
  canvas.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    const rect = canvas.getBoundingClientRect();
    const col = Math.max(0, Math.min(3, Math.floor(((e.clientX - rect.left) / rect.width - .06) / .22)));
    const row = (e.clientY - rect.top) / rect.height < .5 ? 0 : 1;
    const room = GOLD_ROOMS.find((r) => r.col === col && r.row === row);
    if (room) goldAct({ type: "move", room: room.id });
  });
  wrap.append(canvas, mkP("🎬 Cinematic stage — tap a room to move there. Left screen: ride options, traps, Verse Light. Green bots go home righteous, never harmed. Original Pie design, polished 2.5D canvas — honest, not a film.", "teach"));
  extra.append(wrap);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  drawGold(canvas);
  if (!reduced) {
  const tick = (t: number) => { if (currentApp !== "gold") return; drawGold(canvas, t); goldRaf = requestAnimationFrame(tick); };
    goldRaf = requestAnimationFrame(tick);
  }
}
let currentApp = "home";
let communityScore: [number, number] = [0, 0];
let quizIdx = 0, quizStreak = 0, quizSeed = 1;
let encyQuery = ""; // v2.3 Encyclopedia search, session-only
let calYear = new Date().getFullYear(), calMonth = new Date().getMonth(); // v2.8 Calendar tool, session month
let firstDuoYaw = 0; // v1.8 mini Duo drag-spin, session-only
const quizAwarded = new Set<string>(); // v0.8 practice repeats never farm
let duelHand: LetterInfo[] = [], duelScore = [0, 0], duelRound = 0, duelBusy = false, duelLast = "";
let duelReserve54: string[] = [], duelDeck54: string[] = [], duelBattles54 = 4, duelCpuDeck54: string[] = []; // v5.4 Four-Card Reserve
let movieTimer = 0, panelPlaying = "", bookBusyUntil = 0; // app id auto-playing panels, survives re-render
const rnd = (n: number) => Math.floor(Math.random() * n);
function drawHand(): LetterInfo[] {
  const pool = [...LETTERS]; const hand: LetterInfo[] = [];
  while (hand.length < 4) hand.push(pool.splice(rnd(pool.length), 1)[0]);
  return hand;
}
/* v0.9 observance cards collection (Cohen: "Add card to
 * collection"). Full glass card in Achievements Collection,
 * shortcut on the Library shelf; if an imported save left it
 * out, one tap adds it. A gift kept, not earned progress. */
function renderObservanceCollection(extra: HTMLElement) {
  extra.append(mkP(`✝️ Observance cards — ${prefs.observanceCards.length}/${OBSERVANCE_CARDS.length} in your collection`, "ach-on"));
  OBSERVANCE_CARDS.forEach((card) => {
    const held = prefs.observanceCards.includes(card.id);
    const el = document.createElement("article");
    el.className = `observance-card${held ? "" : " observance-locked"}`;
    el.setAttribute("aria-label", `${card.name} observance card — ${held ? "in your collection" : "not in your collection yet"}`);
    const cross = mkP("✝", "observance-cross"); cross.setAttribute("aria-hidden", "true");
    const glyph = mkP(card.glyph, "observance-glyph");
    glyph.setAttribute("aria-hidden", "true"); glyph.lang = "he"; glyph.dir = "rtl";
    const heading = document.createElement("h3");
    heading.className = "observance-greeting"; heading.textContent = card.greeting;
    const word = mkP("", "observance-word");
    const heWord = document.createElement("span"); heWord.lang = "he"; heWord.dir = "rtl"; heWord.textContent = card.word;
    word.append(`${card.letter} · `, heWord, ` · ${card.translit} — ${card.gloss}`);
    const quote = document.createElement("blockquote");
    quote.className = "observance-quote"; quote.textContent = `“${card.quote}”`;
    const cite = document.createElement("cite");
    cite.className = "observance-ref"; cite.textContent = card.ref;
    const when = mkP("", "observance-date");
    const time = document.createElement("time");
    time.dateTime = card.dateISO; time.textContent = card.dateLabel;
    when.append(`${card.observance} · `, time, " · Cohen Series");
    el.append(cross, heading, glyph, word,
      mkP(`Letter ${card.glyph} ${card.letter} · sound ${card.sound} · meaning ${card.meaning} · number ${card.value} · picture-word ${card.word} ${card.translit}, ${card.gloss}`, "observance-five"),
      quote, cite,
      mkP(card.motto, "observance-motto"), when,
      mkP(held ? "✓ In your collection — kept on this device" : "Not in your collection yet", "observance-held"));
    if (!held) el.append(mkBtn("✝️ Add card to collection", () => {
      prefs.observanceCards = [...prefs.observanceCards, card.id];
      save(); checkAchievements(); chime(); buzz([10, 40, 10]);
      notice(`✝️ ${card.name} — added to your collection`);
      renderApp(currentApp);
    }, "observance-add"));
    extra.append(el);
  });
}

/* v1.0 AR Pie Duo 3D: camera only after explicit tap + browser
 * permission, audio never requested, tracks stop on exit, no
 * recording/upload. WebXR immersive-ar only where supported. */
let arStream: MediaStream | null = null;
let arLive = false;
let arOrientHandler: ((e: DeviceOrientationEvent) => void) | null = null;
function syncArPose() {
  const pose = arPose(prefs.arMode, prefs.arDistance, prefs.arScale);
  document.documentElement.style.setProperty("--ar-scale", String(pose.scale));
  document.body.dataset.arMode = pose.mode;
  syncArDuo3D?.();
  return pose;
}
function stopAr(announce = true) {
  arStream?.getTracks().forEach((t) => t.stop()); arStream = null;
  const video = document.getElementById("ar-camera") as HTMLVideoElement | null;
  if (video) { video.pause(); video.srcObject = null; video.hidden = true; }
  if (arOrientHandler) { window.removeEventListener("deviceorientation", arOrientHandler); arOrientHandler = null; }
  arLive = false; document.body.classList.remove("ar-live");
  const stopBtn = document.getElementById("ar-stop") as HTMLButtonElement | null; if (stopBtn) stopBtn.hidden = true;
  document.documentElement.style.setProperty("--ar-x", "0px");
  document.documentElement.style.setProperty("--ar-y", "0px");
  if (announce) setStatus("AR off — camera stopped, nothing recorded or uploaded. Pie Duo is home.");
  if (currentApp === "ar") renderApp("ar");
}
document.addEventListener("visibilitychange", () => { if (document.hidden && arLive) stopAr(false); });
window.addEventListener("pagehide", () => { if (arLive) stopAr(false); });
async function startCameraAr() {
  if (!navigator.mediaDevices?.getUserMedia) {
    setStatus("Camera AR is not available in this browser — Pie Duo 3D room still works. Try Chrome on Android over HTTPS.");
    showGesture("🥽 Camera AR not available here"); return;
  }
  try {
    setStatus("Asking camera permission — AR only, no recording, no upload, no microphone.");
    arStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
    const video = document.getElementById("ar-camera") as HTMLVideoElement;
    video.srcObject = arStream; video.hidden = false;
    await video.play();
    arLive = true; document.body.classList.add("ar-live"); syncArPose();
    const stopBtn = document.getElementById("ar-stop") as HTMLButtonElement | null; if (stopBtn) stopBtn.hidden = false;
    const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
    if (DOE?.requestPermission) { try { await DOE.requestPermission(); } catch { /* drag still works */ } }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let baseGamma: number | null = null, baseBeta: number | null = null;
      arOrientHandler = (e) => {
        if (e.gamma === null || e.beta === null) return;
        baseGamma ??= e.gamma; baseBeta ??= e.beta;
        const x = Math.max(-26, Math.min(26, (e.gamma - baseGamma) * 1.1));
        const y = Math.max(-18, Math.min(18, (e.beta - baseBeta) * 0.8));
        document.documentElement.style.setProperty("--ar-x", `${x}px`);
        document.documentElement.style.setProperty("--ar-y", `${y}px`);
      };
      window.addEventListener("deviceorientation", arOrientHandler);
    }
    buzz([10, 40, 10]); chime();
    setStatus(`🥽 Camera view — Pie Duo floats over your room (not anchored tracking) — ${arMode(prefs.arMode).name}, ${prefs.arDistance.toFixed(1)} m, screens about ${arScreenWidthM(prefs.arDistance)} m wide. Camera on this device only; tap Stop AR to end.`);
    renderApp("ar");
  } catch {
    stopAr(false);
    setStatus("Camera permission was not given — AR stayed off, nothing recorded. Pie Duo 3D room still works.");
    showGesture("🥽 Camera off — permission needed");
  }
}
async function startWebXrAr() {
  const xr = (navigator as unknown as { xr?: { isSessionSupported?: (m: string) => Promise<boolean>; requestSession?: (m: string, o?: unknown) => Promise<unknown> } }).xr;
  if (!xr?.isSessionSupported || !xr.requestSession || !startXrAr) {
    setStatus("WebXR AR is not supported in this browser/headset — use Camera AR here, honest fallback.");
    showGesture("🥽 WebXR not supported here"); return;
  }
  try {
    if (!(await xr.isSessionSupported("immersive-ar"))) {
      setStatus("This device does not offer immersive-ar WebXR — use Camera AR here, honest fallback.");
      showGesture("🥽 WebXR AR not offered here"); return;
    }
    const session = await xr.requestSession("immersive-ar", { optionalFeatures: ["local-floor", "dom-overlay"], domOverlay: { root: document.getElementById("device") } });
    await startXrAr(session);
    setStatus("🥽 WebXR AR live — translucent Pie Duo 3D in your space. Exit AR in the headset to return.");
  } catch {
    setStatus("WebXR AR could not start — nothing changed. Camera AR still works here.");
    showGesture("🥽 WebXR could not start");
  }
}
/* v3.5 3D free-roam RPG cartridges (Cohen: Shalom Town, the
 * journey cartridges and Gold Alone play 3D free-roaming
 * cinematic RPG games like Shalom Town 3D, everything 3D,
 * inserting activates). One Three.js engine, four worlds from
 * the RPG_WORLDS registry. Left thumb joystick, drag to look,
 * one verse-light action. Progress on the cartridge + Duo OS.
 * Polished browser 3D — honest, not AAA/Unreal/a film. */
let rpgCleanup: (() => void) | null = null;
/* v7.8 12 graphics words: the running world registers its live
 * applier here; Pause/Settings toggles flip prefs and call it.
 * No world running = choice saved, applied on next insert. */
let applyGfx78Live: (() => void) | null = null;
function gfx78TogglePanel(onFlip: () => void): HTMLElement {
  const box78 = document.createElement("details");
  box78.className = "rpg-open57 rpg-gfx78";
  const sum78 = document.createElement("summary");
  const plan78 = graphics78Plan(prefs.gfx78);
  sum78.textContent = `✨ Graphics 12 words v7.8 — ${plan78.on}/12 on · toggles + governor`;
  box78.append(sum78, mkP(plan78.plain, "teach"),
    mkP(`⚙️ ${gfx78Plan(prefs.gfx78, 16, window.matchMedia("(prefers-reduced-motion: reduce)").matches).plain}`, "teach"));
  const grid78 = document.createElement("div"); grid78.className = "gfx78-grid";
  GFX78_WORDS.forEach((w) => {
    const on = sanitizeGfx78(prefs.gfx78)[w.id];
    const b = mkBtn(`${on ? "✓" : "○"} ${w.word} — ${on ? "On" : "Off"}${w.kind === "approx" ? " (approx)" : ""}`, () => {
      const r = toggleGfx78(prefs.gfx78, w.id);
      prefs.gfx78 = r.state; save(); applyGfx78Live?.();
      setStatus(`✨ ${r.plain}`); buzz(); onFlip();
    }, "gfx78-toggle");
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", `${w.word} ${on ? "on" : "off"} — ${w.plain}`);
    b.title = w.plain;
    grid78.append(b);
  });
  box78.append(grid78,
    mkP("Planar reflection and motion blur start off for phone heat — turn them on here and the governor sheds them first if frames dip. Approximations are labelled (approx), never claimed as the full technique.", "teach"));
  return box78;
}
/* v4.7 one active WebGL context: room context is released
 * while a cartridge game runs, restored on exit. */
let roomGlExt: { loseContext: () => void; restoreContext: () => void } | null = null;
let roomGlSuspended = false;
function suspendRoomGl() {
  if (roomGlSuspended || !roomGlExt) return;
  try { roomGlExt.loseContext(); roomGlSuspended = true; } catch { /* room rests hidden */ }
}
function resumeRoomGl() {
  if (!roomGlSuspended || !roomGlExt) return;
  try { roomGlExt.restoreContext(); } catch { /* room repaints on next dirty tick */ }
  roomGlSuspended = false;
}
let rpgActiveWorld: string | null = null;
let mineTimer66 = 0; // v6.6 Gold mine clock, cleared on stop
let rpgAltMode = ""; // "duel" | "traps" | "quiz" session modes
function stopRpg() {
  window.clearInterval(mineTimer66); mineTimer66 = 0;
  if (rpgCleanup) { const fn = rpgCleanup; rpgCleanup = null; fn(); }
  resumeRoomGl(); // v4.7 room context back after game
  rpgActiveWorld = null;
  document.body.classList.remove("rpg-on", "gaming-pad");
}
function rpgTextSprite(text: string, color = "#fff3c4", size = 92): THREE.Sprite {
  const c = document.createElement("canvas"); c.width = 256; c.height = 256;
  const g = c.getContext("2d")!;
  g.font = `900 ${size}px Georgia, serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(0,0,0,.65)"; g.shadowBlur = 14;
  g.fillStyle = color; g.fillText(text, 128, 134);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(2.4, 2.4, 1);
  return sp;
}
/* v4.4 never blank: if 3D cannot start or the context is
 * lost, the stage itself says so with Retry / Exit. */
function showRpgFallback(stage: HTMLElement, world: RpgWorld, extra: HTMLElement, fn?: { label: string; run: () => void }) {
  stage.querySelector(".rpg-fallback")?.remove();
  const card = document.createElement("div"); card.className = "rpg-fallback"; card.setAttribute("role", "alert");
  const head = document.createElement("strong"); head.textContent = `${world.icon} ${world.name} couldn't start 3D here`;
  const plain = mkP("Progress kept. Tap Retry, or exit to Pie OS and insert again.", "teach");
  const retry = mkBtn("↻ Retry game", () => { card.remove(); renderRpg(world, extra, fn); syncSpanScreen(); });
  const exit = mkBtn("⏸ Exit to Pie OS", () => exitToPieOs63());
  card.append(head, plain, retry, exit);
  stage.append(card);
}
function renderRpg(world: RpgWorld, extra: HTMLElement, fn?: { label: string; run: () => void }) {
  stopRpg();
  const town62 = ["shalom-town","alef-bet-journey","hebrew-grammar"].includes(world.id); // v6.2 2 Journey cartridges, both Shalom Town world
  const distinct62Plan = distinct62(world.cartId);
  const btn77 = buttons77(world.cartId); // v7.7 A/Y/LT labels distinct per cartridge
  { const st68 = prefs.rpg[world.id]; const rest68 = companionRestore68(st68?.companions, st68?.chosen);
    if (st68 && rest68.restored) { st68.chosen = rest68.chosen; save(); } } // v6.8 companions follow again, earned only
  document.body.classList.add("rpg-on", "gaming-pad"); // v4.3 full-screen gaming pad, chrome auto-hides
  rpgActiveWorld = world.id;
  const single = worldSpansFullScreen(prefs.displayMode, handheldOn); // v4.4 all 22 worlds span; study dual in Pause
  const stage = document.createElement("div");
  stage.className = "rpg-stage gaming-pad-stage proof73"; // v7.3 small Shalom proof declutter stage.tabIndex = 0; stage.dataset.pad = "gaming-pad"; stage.dataset.fullscreen = "single-span";
  stage.setAttribute("role", "application");
  stage.style.background = `linear-gradient(180deg, ${world.sky}, ${world.ground})`; // v4.6 first frame is the world, never black
  stage.setAttribute("aria-label", `${world.name} 3D free-roam RPG — left thumb joystick to roam, drag to look, verse-light button sends green bots home righteous. Keyboard WASD or arrows, Space for verse light.`);
  const hud = document.createElement("div"); hud.className = "rpg-hud";
  const objective = document.createElement("span"); objective.className = "rpg-objective";
  const score = document.createElement("span"); score.className = "rpg-score";
  const modeBtn = document.createElement("button"); modeBtn.type = "button";
  modeBtn.className = "rpg-mode hud-extra"; modeBtn.textContent = single ? "▦ Dual" : "▭ Single";
  modeBtn.setAttribute("aria-label", single ? "Dual — two screens" : "Single — one continuous screen");
  modeBtn.addEventListener("click", (e) => { e.stopPropagation(); applyDisplayMode(single ? "dual" : "unified"); });
  const levelsBtn = document.createElement("button"); levelsBtn.type = "button";
  levelsBtn.className = "rpg-mode hud-extra"; levelsBtn.textContent = "☰ Levels";
  levelsBtn.setAttribute("aria-label", "Levels, Ren quiz, companions and cards");
  levelsBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleLevels(); });
  const loopBtn = document.createElement("button"); loopBtn.type = "button";
  loopBtn.className = "rpg-mode hud-extra"; loopBtn.textContent = "↻ Replay";
  loopBtn.setAttribute("aria-label", "Replay this level — progress and companions kept");
  loopBtn.addEventListener("click", (e) => { e.stopPropagation();
    const r = rpgSelectLevel(world, prefs.rpg[world.id], prefs.rpg[world.id].level);
    prefs.rpg[world.id] = r.state; save(); paintHud(); paintLeft(); paintLevels();
    setStatus(`${world.icon} Level ${r.level.n} replay — progress and companions kept.`); });
  const guide = document.createElement("span"); guide.className = "rpg-guide";
  guide.setAttribute("aria-label", "Gold guide to the level target");
  guide.innerHTML = `<b class="rpg-guide-arrow">➤</b> <span class="rpg-guide-dist"></span>`;
  const pauseBtn = document.createElement("button"); pauseBtn.type = "button";
  pauseBtn.className = "rpg-mode rpg-pause"; pauseBtn.textContent = "B ⏸ Pause";
  pauseBtn.setAttribute("aria-label", "Pause — levels, companions, study, exit to Pie OS");
  pauseBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleLevels(true); });
  hud.append(objective, guide, pauseBtn, levelsBtn, score, loopBtn, modeBtn);
  /* v4.1 cinematic title card over the opening sweep. */
  const introCard = document.createElement("div"); introCard.className = "rpg-intro-card";
  const cine48 = cinematicPlan(world.id);
  const beat49 = cinematicBeatPlan(world.id, bossPlan(world.id).boss && prefs.rpg[world.id].level === bossPlan(world.id).level ? "boss" : world.id === "gold-alone" ? "night" : "open");
  const script49 = colourScriptPlan(world.id, prefs.rpg[world.id].level);
  const path49 = goldenPathPlan(world.id);
  const title65 = titleCard65(world.cartId); // v6.5 flagship title card presentation
  introCard.innerHTML = town62
    ? `<strong>🏰 Shalom Town · Journey 1</strong><span>Stick move · A Shoot · Y Jump · B Pause · pill Pie OS</span>` // v7.3 one-line intro, centre clear
    : `<strong>${world.icon} ${beat49.title}</strong><span>${beat49.beats.join(" · ")}</span><span>${script49.scene} light · golden path ${path49.stops.map((x) => x.icon).join(" → ")} · free roam open · tap skips</span><span class="rpg-title65">${title65.title} · ${title65.menu.join(" · ")}</span>`;
  stage.dataset.title65 = title65.plain;
  introCard.classList.toggle("rpg-boss-card", cine48.boss);
  stage.style.background = `linear-gradient(180deg, ${script49.sky}, ${script49.horizon} 55%, ${world.ground})`;
  stage.dataset.colourScript = script49.scene; stage.dataset.goldenPath = path49.stops.map((x) => x.id).join(",");
  window.setTimeout(() => playCue("activate"), 60); // v4.9 cinematic sound swell, gesture already given by insert tap
  stage.append(introCard);
  stage.classList.toggle("rpg-dual", !single);
  /* v4.1 audit: teach pill inside the stage — Single keeps
   * the teaching layer, Dual keeps it off the left screen. */
  const teachPill = document.createElement("div");
  teachPill.className = "rpg-teach-pill"; teachPill.hidden = true;
  teachPill.setAttribute("role", "status");
  stage.append(teachPill);
  /* v4.9 interactive 3D props: walk near, tap, real outcome.
   * Gold Alone prep then Start Night. Centre stays clear —
   * buttons sit above the teach pill, thumb reachable. */
  const interactBtn = document.createElement("button"); interactBtn.type = "button";
  interactBtn.className = "rpg-interact"; interactBtn.hidden = false; interactBtn.innerHTML = `<b>Y</b><small>${btn77.y}</small>`; // v7.7 Y label distinct per cartridge (Journey 1 Jump)
  interactBtn.setAttribute("aria-label", `Y ${btn77.y} — ${distinct62Plan.y}`);
  let nearPropId = "";
  let jump62At = 0; const jump62Run = () => { jump62At = performance.now(); teach.textContent = "🦘 Jump! Y again to jump, near people Y talks. A shoots Verse Light."; setStatus(`${world.icon} ${teach.textContent}`); playCue("ui"); buzzKind("jump"); sparkles(); }; // v6.2 visible jump
  const visitedProps = new Set<string>();
  let interactAt53 = 0; // v5.3 accidental interact guard + cooldown
  const mineState66 = () => sanitizeMine66({ status: prefs.mineStatus66, gold: prefs.mineGold66,
    hearts: prefs.mineHearts66, time: prefs.mineTime66, collected: prefs.mineCollected66,
    invincible: prefs.mineInvincible66, best: prefs.mineBest66, wins: prefs.mineWins66, runs: prefs.mineRuns66 });
  const applyMine66 = (st66: ReturnType<typeof sanitizeMine66>) => {
    prefs.mineStatus66 = st66.status; prefs.mineGold66 = st66.gold; prefs.mineHearts66 = st66.hearts;
    prefs.mineTime66 = st66.time; prefs.mineCollected66 = st66.collected;
    prefs.mineInvincible66 = st66.invincible; prefs.mineBest66 = st66.best;
    prefs.mineWins66 = st66.wins; prefs.mineRuns66 = st66.runs;
    stage.dataset.mine66 = minePlan66(st66).plain; };
  const mineStunned66 = new Set<string>();
  const mineVerseRun66 = (): boolean => {
    if (world.id !== "gold-alone" || !prefs.mineMode66) return false;
    const cur66 = prefs.rpg[world.id];
    const v66 = mineVerse66(prefs.mineTime66, cur66.x, cur66.z);
    if (v66.botId) { mineStunned66.add(v66.botId);
      window.setTimeout(() => mineStunned66.delete(v66.botId), 4000); }
    teach.textContent = v66.message; setStatus(`${world.icon} ${teach.textContent}`);
    playCue("verse"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return true; };
  const interactRun51 = () => {
    const now53 = performance.now();
    if (now53 - interactAt53 < 350) return;
    interactAt53 = now53;
    const cur0 = prefs.rpg[world.id];
    if (world.id === "gold-alone" && prefs.mineMode66) { // v6.6 Y collect/exit first in mine mode
      if (prefs.mineStatus66 !== "running") {
        teach.textContent = `⛏️ Gold Mine ${prefs.mineStatus66} — B Pause ▶ Start Gold Mine. ${minePlan66(mineState66()).hud} best ${prefs.mineBest66}/20.`;
        setStatus(`${world.icon} ${teach.textContent}`); paintHud(); paintLeft(); return; }
      const exit66 = mineExit66(mineState66(), cur0.x, cur0.z);
      if (exit66.near) { applyMine66(exit66.state);
        if (exit66.won) { if (exit66.state.wins === 1) { prefs.shekels += 50; prefs.goldScore += 500; } } // first-win reward, no farming
        teach.textContent = exit66.message; setStatus(`${world.icon} ${teach.textContent}`);
        playCue(exit66.won ? "level-clear" : "select"); buzzKind("collect"); sparkles();
        save(); paintHud(); paintLeft(); return; }
      const nug66 = mineSpot66(prefs.mineCollected66, cur0.x, cur0.z);
      if (nug66) { const c66 = mineCollect66(mineState66(), nug66.id); applyMine66(c66.state);
        const mesh66 = mineNuggetMeshes66.get(nug66.id); if (mesh66) mesh66.visible = false;
        const halo66 = mineNuggetHalos66.get(nug66.id); if (halo66) halo66.visible = false;
        teach.textContent = c66.message; setStatus(`${world.icon} ${teach.textContent}`);
        playCue("collect"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; }
      teach.textContent = `⛏️ ${minePlan66(mineState66()).hud} — Y gold nuggets, exit gate Garden light, A Verse, X trap, LT glide.`;
      setStatus(`${world.icon} ${teach.textContent}`); save(); paintHud(); paintLeft(); return; }
    if (prefs.tourMode65) { // v6.5 opt-in Tour mode: Y props/easter eggs/barks first
      const prop65 = tourSpot65(world.id, cur0.x, cur0.z);
      if (prop65) { const step65 = tourStep65(prefs.tourVisited65, prop65.id);
        prefs.tourVisited65 = step65.visited; if (step65.awarded) prefs.shekels += step65.shekels;
        teach.textContent = step65.message;
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue("dialogue"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; } }
    if (world.id === "gold-alone") { // Y tests a near contraption, else collects materials at a place
      const ti = cur0.traps.findIndex((t) => Math.hypot(t.x - cur0.x, t.z - cur0.z) <= 2.4);
      if (ti >= 0) { const tr = goldTrigger53(cur0.traps[ti].kind);
        cur0.tested = (cur0.tested ?? 0) + 1;
        teach.textContent = `🧪 Test: ${tr.plain}. Ezra: "${goldDialogue55("gold-test").line}" ${goldBuildPlan53(cur0).plain}`;
        setStatus(`${world.icon} ${teach.textContent}`); playCue(tr.sound as never); buzzKind("collect"); sparkles(); triggerFx53(cur0.traps[ti].x, cur0.traps[ti].z, cur0.traps[ti].kind);
        save(); paintHud(); paintLeft(); return; }
    }
    if (world.id === "gold-alone") { // v5.7 authored encounters + environmental storytelling
      const authored57 = goldAuthoredAt57(cur0.x, cur0.z);
      if (authored57) {
        if (authored57.id === "gold-stranger" && !visitedProps.has("gold-stranger57")) {
          cur0.mats = Math.min(9, (cur0.mats ?? 3) + 1); visitedProps.add("gold-stranger57"); }
        teach.textContent = `${authored57.icon} ${authored57.name}: ${authored57.outcome}`;
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue("dialogue"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; } }
    if (world.id === "gold-alone") { // v6.0 Future City districts/missions/collectibles (after authored, before monument)
      const city60 = goldCitySpot60(cur0.x, cur0.z);
      if (city60) { const step60 = goldCityStep60(prefs.goldCity60, prefs.goldMissions60, prefs.goldCollect60, city60.id);
        prefs.goldCity60 = step60.city; prefs.goldMissions60 = step60.missions; prefs.goldCollect60 = step60.collect;
        if (step60.awarded) { prefs.shekels += step60.shekels; cur0.mats = Math.min(9, (cur0.mats ?? 3) + step60.mats); }
        teach.textContent = step60.message;
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue(city60.sfx as never); window.setTimeout(() => playCue("dialogue"), 180);
        buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; } }
    if (spec55 && Math.hypot(spec55.interactive.x - cur0.x, spec55.interactive.z - cur0.z) <= 3.6) {
      const dlg55 = specDialogueStep55(prefs.dialogueSeen55, `${world.cartId}-open`);
      prefs.dialogueSeen55 = dlg55.seen;
      teach.textContent = `${spec55.interactive.icon} ${spec55.interactive.outcome} ${cartridgeOpenWorld57(world.cartId)?.plain ?? ""}`; // v5.7 verb/rule/secret/landmark world spot
      setStatus(`${world.icon} ${teach.textContent}`);
      playCue("spec-wake"); window.setTimeout(() => playCue("dialogue"), 180);
      buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; }
    if (town62) { // v5.6 futuristic spots: bridges, Sky Drive, lost lamp, bot parade, discoveries
      const spot56 = shalomFutureSpot56(cur0.x, cur0.z);
      if (spot56) {
        let msg56 = `${spot56.icon} ${spot56.outcome}`;
        if (spot56.encounter) { const e56 = encounterStep54(prefs.encountersDone, spot56.encounter);
          prefs.encountersDone = e56.done; msg56 += ` ${e56.message}`; }
        if (spot56.restoration) { const r56 = restorationStep54(prefs.restoredDistricts, spot56.restoration);
          prefs.restoredDistricts = r56.restored; if (r56.changed) msg56 += ` ${r56.message}`; }
        if (spot56.discovery && !prefs.discoveries.includes(spot56.discovery)) {
          prefs.discoveries = [...prefs.discoveries, spot56.discovery];
          msg56 += ` ✦ Discovery ${prefs.discoveries.length}/4.`; }
        const dlg56 = specDialogueStep55(prefs.dialogueSeen55, spot56.id === "sky-drive-gate" ? "shalom-skydrive" : spot56.id.startsWith("bridge") ? "shalom-bridge" : "shalom-guide");
        prefs.dialogueSeen55 = dlg56.seen;
        teach.textContent = msg56;
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue(spot56.sfx as never); window.setTimeout(() => playCue("dialogue"), 180);
        buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; }
      const sign56 = SHALOM_HOLO_SIGNS56.find((sg) => Math.hypot(sg.x - cur0.x, sg.z - cur0.z) <= 1.8);
      if (sign56) {
        teach.textContent = `✦ Holo sign ${sign56.word} — ${sign56.gloss} · ${sign56.place}. Ren: "${shalomDialogue56("shalom-guide").line}"`;
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue("holo-sign"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; }
    }
  if (town62) { // v5.8 22 letter residents + Captain Erie (after proven v5.6 spots/signs, before v5.7)
      const letter58 = letterSpot58(cur0.x, cur0.z);
      if (letter58) { const shared58 = prefs.rpg["shalom-town"]?.letters58 ?? cur0.letters58;
        const step58 = letterStep58(shared58, letter58.name);
        cur0.letters58 = step58.done; if (prefs.rpg["shalom-town"]) prefs.rpg["shalom-town"].letters58 = step58.done; // v6.2 shared town progress both Journey cartridges
        if (step58.awarded) { if (!cur0.companions.includes(letter58.name)) cur0.companions = [...cur0.companions, letter58.name];
          if (!cur0.cards.includes(step58.card)) cur0.cards = [...cur0.cards, step58.card];
          prefs.shekels += step58.shekels; snapshotCartSlice(world.cartId); }
        teach.textContent = step58.message;
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue("letter"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); paintCompanions(); return; }
      if (erieAt58(cur0.x, cur0.z)) { const erie58 = cur0.erie58 ?? { met: false, guide: false, clip: "light-bridge" };
        const clip58 = erieClip58(erie58.clip); const next58 = nextLetter58(cur0.letters58);
        cur0.erie58 = { ...erie58, met: true, guide: true };
        teach.textContent = `🛸 ${ERIE58.dialogue[0]} ${ERIE58.dialogue[2]} Clip: ${clip58.name} (${clip58.glyph} ${clip58.letter}) — ${clip58.plain}` +
          (next58 ? ` Unity Pulse points the trail to ${next58.glyph} ${next58.name} by ${next58.home}. Letters ${(cur0.letters58 ?? []).length}/22.` : " Alef to Tav complete in town — unity celebration!");
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue("spec-wake"); window.setTimeout(() => playCue("dialogue"), 180);
        buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; } }
    if (town62) { // v5.7 detour secrets + building stations (after proven v5.6 spots/signs)
      const secret57 = secretAt57(cur0.x, cur0.z);
      if (secret57) { const step57 = secretStep57(prefs.secrets57, secret57.id);
        prefs.secrets57 = step57.found; if (step57.awarded) prefs.shekels += step57.shekels;
        const foundIcon57 = secretIcons57.get(secret57.id);
        if (foundIcon57) { foundIcon57.visible = false; secretIcons57.delete(secret57.id); } // reactive in-session
        teach.textContent = `${secret57.icon} ${step57.message} ${diegeticGuide57(cur0.x, cur0.z, new Date().getHours()).plain}`;
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue("spec-wake"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; }
      const district57 = OPEN_WORLD_DISTRICTS57.find((d) => Math.hypot(d.x - cur0.x, d.z - cur0.z) <= 3.4);
      if (district57) { const step57 = interiorStep57(prefs.interiors57, district57.id);
        prefs.interiors57 = step57.visited;
        const routine57 = residentRoutine57(OPEN_WORLD_DISTRICTS57.indexOf(district57), new Date().getHours(), prefs.restoredDistricts, prefs.encountersDone);
        teach.textContent = `${step57.message} ${routine57.plain}`;
        setStatus(`${world.icon} ${teach.textContent}`);
        playCue("dialogue"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; } }
    const prop = nearestPropPlan(world.id, cur0.x, cur0.z);
    if (!prop) { jump62Run(); return; } // v6.2 Y jump when nothing to talk to
    let extra53 = "";
    if (world.id === "gold-alone" && !visitedProps.has(prop.id + "-" + cur0.level)) {
      cur0.mats = Math.min(9, (cur0.mats ?? 3) + 1); extra53 = ` · 🧱 +1 building material (${cur0.mats})`; }
    let live54 = "";
    if (prop.id === "fountain") { const f73 = townFountain72(prefs.townHearts72, prefs.townShield72); // v7.3 fountain heals in world, not only Pause
      prefs.townHearts72 = f73.heartsAfter; prefs.townShield72 = f73.shieldAfter;
      const e54 = encounterStep54(prefs.encountersDone, "fountain-gathering");
      prefs.encountersDone = e54.done; live54 = ` ${f73.plain} ${townDayPlan54(new Date().getHours()).fountain} ${e54.message}`;
      const r54 = restorationStep54(prefs.restoredDistricts, "fountain-flow");
      prefs.restoredDistricts = r54.restored; if (r54.changed) live54 += ` ${r54.message}`; }
    else if (prop.name.includes("Café") || prop.name.includes("Cafe")) { const r54 = restorationStep54(prefs.restoredDistricts, "cafe-awnings");
      prefs.restoredDistricts = r54.restored; if (r54.changed) live54 = ` ${r54.message}`; }
    else if (prop.name.includes("School")) { const r54 = restorationStep54(prefs.restoredDistricts, "school-banners");
      prefs.restoredDistricts = r54.restored; if (r54.changed) live54 = ` ${r54.message}`;
      if (world.id === "hebrew-grammar") live54 += ` ${grammarBridgeStep54(["prefix","root","suffix"]).bridge} ${GRAMMAR_BRIDGE54.sentence} — ${GRAMMAR_BRIDGE54.gloss}.`; }
    else if (prop.name.includes("Hangar")) { const e54 = encounterStep54(prefs.encountersDone, "hangar-test");
      prefs.encountersDone = e54.done; live54 = ` ${e54.message}`; }
    else if (prop.name.includes("Chapel")) { const e54 = encounterStep54(prefs.encountersDone, "chapel-story");
      prefs.encountersDone = e54.done; live54 = ` ${e54.message}`; }
    else if (prop.name.includes("Storehouse")) { const e54 = encounterStep54(prefs.encountersDone, "market-morning");
      prefs.encountersDone = e54.done; live54 = ` ${e54.message}`; }
    if (!cur0.visited) cur0.visited = [];
    if (!cur0.visited.includes(prop.name)) cur0.visited.push(prop.name);
    teach.textContent = `${prop.icon} ${prop.outcome}${extra53}${live54}`;
    setStatus(`${world.icon} ${teach.textContent}`);
    playCue(prop.id.startsWith("ally-") ? "letter" : "select"); buzzKind("collect"); sparkles();
    visitedProps.add(prop.id); visitedProps.add(prop.id + "-" + cur0.level);
    save(); paintHud(); paintLeft();
  };
  let triggerFx53: (x: number, z: number, kind?: string) => void = () => {}; // scene ring, fallback sparkles
  const nightBtn = document.createElement("button"); nightBtn.type = "button";
  nightBtn.className = "rpg-start-night"; nightBtn.textContent = "🌙 Start Night";
  nightBtn.hidden = world.id !== "gold-alone";
  nightBtn.setAttribute("aria-label", "Start the night — prep traps first, then bots arrive");
  let goldNightStarted = world.id !== "gold-alone";
  const nightRun51 = () => {
    goldNightStarted = true; nightBtn.hidden = true; sentHome.clear(); lampTouched.clear(); prefs.rpg[world.id].botsHome = []; // v7.1 fresh night wave
    const beat = cinematicBeatPlan(world.id, "night");
    const nightDlg55 = specDialogueStep55(prefs.dialogueSeen55, "gold-night");
    prefs.dialogueSeen55 = nightDlg55.seen; save();
    teach.textContent = `🌙 Cohen: "${goldDialogue55("gold-night").line}" ${beat.beats.join(" · ")} — ${goldNightPlan(true).plain}`;
    setStatus(`${world.icon} ${teach.textContent}`);
    playCue("gold-door"); window.setTimeout(() => playCue("dialogue"), 200);
    buzzKind("insert"); sparkles();
  };
  stage.append(interactBtn, nightBtn);
  /* v4.9 pad redesign: translucent blue crystal grips both
   * sides, inner board/battery/motor hints, centre clear.
   * Original Pie Duo pad — inspiration only, no copied
   * branding or trade dress. Grips never take touches. */
  const pad49 = padPlan49(world.cartId);
  stage.dataset.padShell = pad49.shell;
  ["left", "right"].forEach((side) => {
    const grip = document.createElement("div");
    grip.className = `pad-grip pad-grip-${side}`;
    grip.setAttribute("aria-hidden", "true");
    grip.innerHTML = `<span class="grip-board"></span><span class="grip-battery"></span><span class="grip-motor"></span><span class="grip-contacts"></span>`;
    stage.append(grip);
  });
  const sentHome = new Set<number>(prefs.rpg[world.id].botsHome ?? []); const lampTouched = new Set<number>(); // v4.8 hoisted + v7.1 lamp reset
  let teachSeen = "", teachUntil = 0;
  const joy = document.createElement("div"); joy.className = "rpg-joy";
  joy.setAttribute("aria-label", "Joystick — drag to roam");
  const knob = document.createElement("span"); knob.className = "rpg-knob"; knob.textContent = "✝";
  joy.append(knob);
  const actionBtn = document.createElement("button"); actionBtn.type = "button";
  actionBtn.className = "rpg-action"; actionBtn.innerHTML = `<b>A ✨</b><small>${btn77.a}</small>`; // v7.7 A label distinct per cartridge (Journey 1 Shoot)
  actionBtn.setAttribute("aria-label", `A ${btn77.a} — ${distinct62Plan.objective}`);
  const boostBtn = document.createElement("button"); boostBtn.type = "button";
  boostBtn.className = "rpg-boost"; boostBtn.innerHTML = `<b>LT 🛹</b><small>${btn77.lt}</small>`; // v7.7 LT label distinct per cartridge
  boostBtn.setAttribute("aria-label", `LT ${btn77.lt} — faster roam`);
  boostBtn.setAttribute("aria-pressed", "false");
  /* v5.8 deep audit genius simplification: duplicate gift
   * buttons removed — LB/RB are the companion gifts. */
  const trapBtn = document.createElement("button"); trapBtn.type = "button";
  trapBtn.className = "rpg-trap"; trapBtn.innerHTML = world.id === "gold-alone" ? `<b>X 🪤</b><small>Trap</small>` : `<b>X ✦</b><small>${distinct62Plan.x.split(" ")[0]}</small>`; // v6.2 X is the cartridge verb, never a Y duplicate
  trapBtn.setAttribute("aria-label", world.id === "gold-alone" ? "X Trap — preview then place a kind contraption" : `X ${distinct62Plan.x} — ${distinct62Plan.mechanic}`);
  trapBtn.hidden = false; // v5.2 X context always, Trap label Gold only
  let contraptionIx = 0; // v5.0 Gold contraptions cycle, wired by padFire below
  let preview53 = false; let previewRot53 = 0; // v5.3 X preview -> X place, B cancels, Pause never corrupts
  /* v4.3 gaming pad: D-pad left, right look stick, LB/RB
   * gifts, LT/RT shoulders — thumb corners, centre clear. */
  const dpadVec = { x: 0, z: 0 };
  const dpadHeld = new Map<number, { x: number; z: number }>(); // v4.8 multi-touch diagonals
  const dpadSync = () => { dpadVec.x = 0; dpadVec.z = 0;
    dpadHeld.forEach((v) => { dpadVec.x += v.x; dpadVec.z += v.z; });
    const l = Math.hypot(dpadVec.x, dpadVec.z);
    if (l > 1) { dpadVec.x /= l; dpadVec.z /= l; } };
  const lookVec = { x: 0, y: 0 };
  const dpad = document.createElement("div"); dpad.className = "rpg-dpad";
  dpad.setAttribute("aria-label", "D-pad — roam step by step");
  ([["▲", 0, -1, "up"], ["◀", -1, 0, "left"], ["▶", 1, 0, "right"], ["▼", 0, 1, "down"]] as const).forEach(([glyph, dx, dz, name]) => {
    const b = document.createElement("button"); b.type = "button";
    b.className = `rpg-dpad-btn dpad-${name}`; b.textContent = glyph;
    b.setAttribute("aria-label", `D-pad ${name}`);
    const on = (e: PointerEvent) => { e.preventDefault(); e.stopPropagation();
      try { b.setPointerCapture(e.pointerId); } catch { /* mouse */ }
      dpadHeld.set(e.pointerId, { x: dx, z: dz }); dpadSync(); b.classList.add("on"); wakePad(); };
    const off = (e: PointerEvent) => { dpadHeld.delete(e.pointerId); dpadSync(); b.classList.remove("on"); };
    b.addEventListener("pointerdown", on);
    b.addEventListener("pointerup", off); b.addEventListener("pointercancel", off);
    b.addEventListener("lostpointercapture", off); b.addEventListener("pointerleave", off);
    dpad.append(b);
  });
  const rstick = document.createElement("div"); rstick.className = "rpg-rstick";
  rstick.setAttribute("aria-label", "Right stick — drag to look around");
  const rknob = document.createElement("span"); rknob.className = "rpg-knob"; rknob.textContent = "✝";
  rstick.append(rknob);
  let rstickId: number | null = null;
  const rstickMove = (e: PointerEvent) => {
    const r = rstick.getBoundingClientRect();
    let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    let dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    const len = Math.hypot(dx, dy); if (len > 1) { dx /= len; dy /= len; }
    const sv = stickVector(dx, dy, prefs.padDeadzone); // v5.3 adjustable deadzone
    lookVec.x = sv.x; lookVec.y = sv.y;
    rknob.style.transform = `translate(calc(-50% + ${dx * 26}px), calc(-50% + ${dy * 26}px))`; // v6.2 thumb travel
  };
  rstick.addEventListener("pointerdown", (e) => { rstickId = e.pointerId;
    try { rstick.setPointerCapture(e.pointerId); } catch { /* mouse */ }
    rstickMove(e); wakePad(); e.preventDefault(); e.stopPropagation(); });
  rstick.addEventListener("pointermove", (e) => { if (e.pointerId === rstickId) { rstickMove(e); e.preventDefault(); } });
  const rstickEnd = (e: PointerEvent) => { if (e.pointerId !== rstickId) return;
    rstickId = null; lookVec.x = 0; lookVec.y = 0; rknob.style.transform = "translate(-50%,-50%)"; };
  rstick.addEventListener("pointerup", rstickEnd);
  rstick.addEventListener("pointercancel", rstickEnd);
  rstick.addEventListener("lostpointercapture", rstickEnd);
  const shoulder = (label: string, cls: string, aria: string, run: () => void) => {
    const b = document.createElement("button"); b.type = "button";
    b.className = `rpg-shoulder ${cls}`; b.textContent = label;
    b.setAttribute("aria-label", aria);
    b.dataset.padRun = label; void run;
    return b;
  };
  const lbBtn = shoulder("LB ✦", "pad-lb", "LB companion gift one", () => useGift(0));
  const rbBtn = shoulder("RB ✦", "pad-rb", "RB companion gift two", () => useGift(1));
  const ltBtn = shoulder("LT 🛹", "pad-lt", `LT ${btn77.lt}`, () => boostBtn.click());
  const rtBtn = shoulder("RT ✨", "pad-rt", "RT verse light", () => doAction());
  ltBtn.hidden = true; rtBtn.hidden = true; // v7.3 duplicates hidden in play — LT circle glide + A Shoot remain, LB/RB gifts stay
  /* Idle fade: pad rests translucent, wakes on any touch. */
  let padIdleTimer = 0;
  function wakePad() {
    stage.classList.remove("pad-idle");
    window.clearTimeout(padIdleTimer);
    padIdleTimer = window.setTimeout(() => stage.classList.add("pad-idle"), padPlan48(world.cartId).idleFadeMs); // v4.8 gentler, later
  }
  stage.addEventListener("pointerdown", wakePad); stage.addEventListener("pointermove", wakePad); stage.addEventListener("contextmenu", (e) => e.preventDefault());
  wakePad();
  /* v5.0 buttons fire on pointerdown — press, not press+release
   * on the same element. Click kept for keyboard (detail 0). */
  const padFire = (b: HTMLButtonElement, run: () => void) => {
    let firedAt = 0;
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation();
      firedAt = performance.now(); wakePad(); b.classList.add("on"); buzz(); playCue("ui"); run(); }); // v5.3 immediate visual+audio+haptic
    b.addEventListener("pointerup", () => b.classList.remove("on"));
    b.addEventListener("pointercancel", () => b.classList.remove("on"));
    b.addEventListener("click", (e) => { e.stopPropagation();
      if (e.detail === 0 && performance.now() - firedAt > 50) run(); });
  };
  /* v5.1 audit P0: Verse/Glide wired BEFORE renderer creation
   * so the 2.5D fallback pad actually works — scene action
   * replaces the fallback action once 3D is built. */
  let boost = false; let boostSpeed54 = 1; // v5.4 hoverboard momentum state
  let sceneAction51: (() => void) | null = null;
  const fallbackAction51 = () => {
    if (mineVerseRun66()) return; // v6.6 A Verse stuns mine bots home righteous
    if (sceneAction51) { sceneAction51(); return; }
    if (!goldNightStarted) { teach.textContent = "🌅 Prep phase — place kind traps, tap Start Night when ready.";
      setStatus(`${world.icon} ${teach.textContent}`); return; }
    if (world.bots === 0) { // v6.2 A illuminates/inspects where there are no bots — Bible studied, museum lit, never a weapon
      teach.textContent = `✨ A ${distinct62Plan.a} — ${distinct62Plan.reason}`;
      setStatus(`${world.icon} ${teach.textContent}`); playCue("verse"); sparkles(); save(); paintHud(); paintLeft(); return; }
    const r = rpgAction(world, prefs.rpg[world.id], performance.now() - pauseOffset53, [...sentHome]); // v7.1 game clock
    teach.textContent = `✨ Shoot Verse Light — ${r.message}`;
    if (r.sent !== null && !sentHome.has(r.sent)) {
      sentHome.add(r.sent);
      const st51 = prefs.rpg[world.id];
      st51.home += 1; st51.score += 15; st51.botsHome = [...sentHome];
      if (sentHome.size >= Math.max(1, world.bots)) { sentHome.clear(); st51.botsHome = []; }
      playCue("verse"); buzzKind("collect"); sparkles(); checkLevel();
    } else { playCue("ui"); buzz(); }
    setStatus(`${world.icon} ${teach.textContent}`); save(); paintHud(); paintLeft();
  };
  const toggleBoost = () => { boost = !boost;
    boostBtn.setAttribute("aria-pressed", String(boost));
    boostBtn.classList.toggle("on", boost); buzz();
    setStatus(boost ? "🛹 LT hoverboard — momentum builds, light trail streams, ramps launch." : "🚶 Walk pace — board settles smooth."); };
  padFire(actionBtn, fallbackAction51);
  padFire(boostBtn, toggleBoost);
  padFire(interactBtn, interactRun51);
  padFire(nightBtn, nightRun51);
  let dpadOn = false; dpad.hidden = true; // v5.0 stick only; D-pad toggle in Pause
  stage.dataset.padLayout = padLayout52(window.innerWidth, window.innerHeight, world.cartId).plain; stage.dataset.controller = controllerPlan52(world.cartId).plain; stage.dataset.actionFirst = actionFirstPlan52(world.cartId).plain; stage.dataset.controller53 = controllerPlan53(prefs.padDeadzone, prefs.padSensitivity).plain; stage.dataset.declutter53 = declutterPlan53().plain; stage.dataset.graphics53 = graphicsPlan53().plain;
  stage.dataset.world54 = townDayPlan54(new Date().getHours()).plain;
  stage.dataset.missions54 = missionsPlan54(prefs.encountersDone, prefs.restoredDistricts).plain;
  stage.dataset.manifest54 = cartridgeManifest54(world.cartId)?.plain ?? "";
  stage.dataset.camera54 = cameraPlan54("explore").plain;
  stage.dataset.hover54 = hoverboardStep54(1, false, 0, 0.016, false).plain;
  stage.dataset.pad54 = padGeometry54(window.innerWidth, window.innerHeight).plain;
  stage.dataset.genius54 = geniusPlan54().plain;
  const spec55 = cartridgeSpec55(world.cartId); // v5.5 Gold flagship + every cartridge spec
  stage.dataset.spec55 = spec55?.plain ?? "";
  stage.dataset.specMonument55 = spec55 ? `${spec55.interactive.name} at ${spec55.interactive.x},${spec55.interactive.z}` : "";
  stage.dataset.openWorld57 = openWorldPlan57(new Date().getHours(), prefs.restoredDistricts, prefs.encountersDone, prefs.secrets57, prefs.interiors57).plain; // v5.7 open-world lesson
  stage.dataset.town58 = town22Plan58(prefs.rpg[world.id]?.letters58, prefs.restoredDistricts, prefs.encountersDone).plain; // v5.8 Shalom Town 22 play
  stage.dataset.colour59 = colourCodePlan59(prefs.shell).plain; // v5.9 translucent colour-coded Bible etc
  stage.dataset.bible59 = bibleColourPlan59(prefs.bibleAt, prefs.bibleSection59).plain;
  stage.dataset.worldPeace59 = WORLD_PEACE59.plain; // 🌍🧩 world peace, cross remains
  stage.dataset.aurora61 = auroraPlan61(prefs.glass, prefs.panel61, prefs.notices, prefs.recents, prefs.rpg["shalom-town"]?.letters58, prefs.goldCity60, prefs.goldMissions60, prefs.goldCollect60, prefs.restoredDistricts).plain; // v6.1 Aurora Crystal specs/behaviour
  stage.dataset.future60 = goldFuturePlan60(prefs.goldCity60, prefs.goldMissions60, prefs.goldCollect60, prefs.rpg[world.id]?.traps, prefs.rpg[world.id]?.tested, prefs.rpg[world.id]?.chosen).plain; // v6.0 Gold Alone Future Edition
  stage.dataset.cartOpen57 = cartridgeOpenWorld57(world.cartId)?.plain ?? "";
  stage.dataset.distinct62 = distinctPlan62(world.cartId, prefs.distinct62).plain; // v6.2 every cartridge plays for a reason
  stage.dataset.pad62 = padLayout62(window.innerWidth, window.innerHeight, world.cartId).plain;
  stage.dataset.graphics62 = graphicsPlan62().plain;
  stage.dataset.town62 = townCampaign62(prefs.rpg["shalom-town"]?.letters58, prefs.distinct62["hebrew-grammar"], prefs.distinct62).plain;
  stage.dataset.liquid64 = liquidGlassPlan64(prefs.glass, prefs.hingeDeg, window.matchMedia("(prefers-reduced-motion: reduce)").matches).plain; // v6.4 liquid-glass Gold code parts
  stage.dataset.perf64 = perfPlan64(16, 1.25, 1.25).plain;
  stage.dataset.gold64 = goldTactical64(prefs.goldNight, {}, prefs.goldScore, 10, prefs.shekels).plain; // v6.4 Gold tactical deck originalized
  stage.dataset.tour65 = tourPlan65(world.id, prefs.tourVisited65, prefs.tourNext65, prefs.tourMode65).plain; // v6.5 apartment tour
  stage.dataset.mine66 = minePlan66(mineState66()).plain; // v6.6 Gold mine mode
  stage.dataset.games68 = gamesPlan68(world.cartId, prefs.rpg[world.id]?.companions, prefs.rpg[world.id]?.chosen).plain; // v6.8 all games quality
  stage.dataset.proof73 = proof73Plan(world.cartId, prefs.rpg[world.id]?.level, prefs.rpg[world.id]?.stage, prefs.rpg[world.id]?.chosen).plain; // v7.3 small Shalom proof
  stage.dataset.pad68 = padLayout68(window.innerWidth, window.innerHeight, world.cartId).plain;
  stage.dataset.perfect77 = perfection77(world.cartId, prefs.cartLoaded, prefs.cartSlot2, prefs.hingeDeg).plain; stage.dataset.pad77 = padLayout77(window.innerWidth, window.innerHeight, world.cartId).plain; stage.dataset.geometry77 = geometry77(window.innerWidth, window.innerHeight, world.cartId).plain;
  stage.dataset.render69 = renderPlan69(16, window.devicePixelRatio || 1, window.matchMedia("(prefers-reduced-motion: reduce)").matches).plain;
  window.clearInterval(mineTimer66);
  mineTimer66 = window.setInterval(() => { // v6.6 timer/hearts/bots, Pause freezes
    if (world.id !== "gold-alone" || !prefs.mineMode66 || prefs.mineStatus66 !== "running" || paused53) return;
    const cur66 = prefs.rpg[world.id];
    const step66 = mineStep66(mineState66(), 0.25, cur66.x, cur66.z, [...mineStunned66]);
    applyMine66(step66.state);
    if (step66.event) { teach.textContent = step66.message; setStatus(`${world.icon} ${teach.textContent}`);
      playCue(step66.event === "lost" ? "gold-dawn" : "hit"); buzzKind("collect"); }
    if (step66.event || Math.ceil(step66.state.time) !== Math.ceil(step66.state.time + 0.25)) save(); // save on second/event, not every tick
    paintHud();
  }, 250);
  if (town62) stage.dataset.future56 =
    shalomFuturePlan56(new Date().getHours(), prefs.restoredDistricts, prefs.encountersDone).plain; // v5.6 futuristic flagship
  const futureCars56: { grp: THREE.Group; lane: string; i: number }[] = [];
  const holoSigns56: { sp: THREE.Sprite; x: number; z: number }[] = [];
  const birds57: THREE.Sprite[] = []; // v5.7 diegetic doves
  const secretIcons57 = new Map<string, THREE.Sprite>(); // v5.7 reactive secret markers
  let snow60: THREE.Points | null = null; // v6.0 Future City snowfall
  let skyRing56: THREE.Group | null = null;
  padFire(trapBtn, () => {
    if (world.id !== "gold-alone") { // v6.2 X = this cartridge's own verb/mechanic, distinct progress, no farming
      if (world.id === "alef-bet-journey") { const tool62 = verseTool62(prefs.distinct62[world.cartId] ?? 0);
        trapBtn.innerHTML = `<b>X ${tool62.icon}</b><small>Tool</small>`; } // Journey1 like before: Lamed/Zayin/Photon cycle
      const lvl76 = rpgLevel(world, prefs.rpg[world.id].level); const near76 = Math.hypot(prefs.rpg[world.id].x-lvl76.x, prefs.rpg[world.id].z-lvl76.z)<7 || Math.hypot(prefs.rpg[world.id].x-RPG_GATE.x, prefs.rpg[world.id].z-RPG_GATE.z)<7; const step62 = distinctStep76(prefs.distinct62, world.cartId, near76);
      prefs.distinct62 = step62.progress; if (step62.awarded) prefs.shekels += step62.shekels;
      teach.textContent = world.id === "alef-bet-journey" ? `${verseTool62((prefs.distinct62[world.cartId] ?? 1) - 1).plain} ${step62.message}` : step62.message;
      setStatus(`${world.icon} ${teach.textContent}`); playCue("select"); buzzKind("collect"); sparkles();
      save(); paintHud(); paintLeft(); return; }
    const c = goldContraption(contraptionIx);
    if (!preview53) { preview53 = true; previewRot53 = prefs.rpg[world.id].yaw;
      teach.textContent = `${c.icon} Preview ${c.name} ahead — walk to aim, X places (1 material), B cancels. ${goldBuildPlan53(prefs.rpg[world.id]).plain}`;
      trapBtn.innerHTML = `<b>X ${c.icon}</b><small>Place</small>`;
      setStatus(`${world.icon} ${teach.textContent}`); playCue("select"); paintTraps(); return; }
    preview53 = false;
    const r = rpgPlaceTrap(world, prefs.rpg[world.id], c.id, previewRot53);
    prefs.rpg[world.id] = r.state;
    if (r.placed) contraptionIx++;
    teach.textContent = r.placed ? `${r.message} Next: ${goldContraption(contraptionIx).name}.` : r.message;
    trapBtn.innerHTML = `<b>X ${goldContraption(contraptionIx).icon}</b><small>Trap</small>`;
    setStatus(`${world.icon} ${teach.textContent}`); playCue("select"); buzzKind("collect");
    save(); paintTraps(); });
  if (world.id === "gold-alone") trapBtn.innerHTML = `<b>X ${goldContraption(0).icon}</b><small>Trap</small>`;
  padFire(lbBtn, () => useGift(0)); padFire(rbBtn, () => useGift(1));
  padFire(ltBtn, toggleBoost); padFire(rtBtn, fallbackAction51);
  padFire(pauseBtn, () => { if (preview53) { preview53 = false; teach.textContent = "Placement preview cancelled — nothing spent.";
      setStatus(`${world.icon} ${teach.textContent}`); paintTraps(); return; } toggleLevels(); }); // v5.3 B cancels preview, else toggles real Pause
  let paused53 = false, pauseStart53 = 0, pauseOffset53 = 0; // v5.3 real Pause + game clock
  const levelsPanel = document.createElement("div");
  levelsPanel.className = "rpg-levels"; levelsPanel.hidden = true;
  levelsPanel.setAttribute("aria-label", `${world.name} levels, quiz, companions, cards`);
  stage.append(hud, joy, dpad, rstick, lbBtn, rbBtn, ltBtn, rtBtn, actionBtn, boostBtn, trapBtn, levelsPanel);
  if (single) {
    const host = document.getElementById("span-game");
    if (host) { host.innerHTML = ""; host.append(stage); }
    else extra.append(stage);
  } else extra.append(stage);
  syncSpanScreen();

  const left = document.getElementById("universe-left");
  const teach = mkP(world.objective, "teach");
  const paintLeft = () => {
    if (!left || single) return;
    const st = prefs.rpg[world.id];
    const lv = rpgLevel(world, st.level);
    const target = st.stage === "gate" ? RPG_GATE : lv;
    left.hidden = false; left.innerHTML = "";
    const box = document.createElement("div"); box.className = "universe-hud rpg-left";
    box.innerHTML = `<h2>${world.icon} ${world.name} ${world.letter}</h2>
      <p><strong>${rpgLevelLine(world, st)}</strong></p>
      <p><strong>Why</strong> ${lv.why}<br><strong>Do</strong> ${lv.doText}<br><strong>Earn</strong> ${lv.earn}<br><strong>Journey</strong> ${lv.journey}</p>
      <p><strong>Companions</strong> ${st.chosen.length ? st.chosen.join(" + ") : "none chosen"} · <strong>Cards</strong> ${st.cards.length}/${rpgLevels(world).length} · <strong>Bots home</strong> ${st.home}</p>
      <p class="rpg-map" aria-label="${world.name} map">${world.places.map((pl) =>
        `<span style="left:${(pl.x + 18) / 36 * 100}%;top:${(pl.z + 18) / 36 * 100}%" title="${pl.name}">${pl.icon}</span>`).join("")}<span class="rpg-map-target" style="left:${(target.x + 18) / 36 * 100}%;top:${(target.z + 18) / 36 * 100}%">✦</span><b style="left:${(st.x + 18) / 36 * 100}%;top:${(st.z + 18) / 36 * 100}%">✝</b></p>`;
    box.append(teach, appRow(
      mkBtn("✨ Verse light", () => doAction()),
      mkBtn("☰ Levels", () => toggleLevels(true)),
      mkBtn(single ? "▦ Dual" : "▭ Single", () => applyDisplayMode(single ? "dual" : "unified"))));
    left.append(box);
  };

  /* v7.4 Make This Game Journey 1 (Cohen resent screenshot):
   * Journey 1 cartridge IS the screenshot game in play —
   * doors/objective/music/time/Interact/VR/buttons/controls
   * visible, not buried in Pause. Other cartridges unchanged. */
  const journey74 = world.id === "alef-bet-journey";
  let shield74On = false;
  let paint74: (() => void) | null = null;
  let paint74Near: ((label: string | null) => void) | null = null;
  const setShield74 = (on: boolean) => { shield74On = on;
    stage.classList.toggle("shield74-on", on);
    const r74 = journey74Shield(prefs.townShield72, on);
    teach.textContent = r74.plain; setStatus(`${world.icon} ${r74.plain}`);
    playCue("ui"); buzz(); paint74?.(); };
  const setRun74 = (on: boolean) => { if (boost !== on) toggleBoost(); paint74?.(); };
  if (journey74) {
    stage.classList.add("journey74");
    const ov74 = document.createElement("div"); ov74.className = "journey74-ov";
    const doors74 = document.createElement("nav"); doors74.className = "j74-doors";
    doors74.setAttribute("aria-label", "Journey 1 doors inside the cartridge");
    JOURNEY74_DOORS.forEach((d) => {
      const b = document.createElement("button"); b.type = "button";
      b.className = `j74-door${d.id === "town" ? " on" : ""}`;
      b.innerHTML = `<span>${d.icon}</span><small>${d.label}</small>`;
      b.setAttribute("aria-label", `${d.label} — inside the cartridge`);
      b.addEventListener("click", (e) => { e.stopPropagation(); wakePad();
        if (d.id === "town") { teach.textContent = "🏰 Town — you are in Shalom Town, Journey 1. Guide Cohen, Letter School, Healing Fountain, free roam open.";
          setStatus(`${world.icon} ${teach.textContent}`); playCue("collect"); return; }
        if (d.id === "how") { teach.textContent = `❓ How to play: ${JOURNEY74_CONTROLS}. Stick move, drag camera, Q/R companion gifts, B Pause, pill back to Pie OS.`;
          setStatus(`${world.icon} ${teach.textContent}`); playCue("ui"); return; }
        const seated74 = [prefs.cartLoaded, prefs.cartSlot2].filter((x): x is string => Boolean(x));
        const r74 = townDoor72(d.id, seated74);
        teach.textContent = r74.plain; setStatus(`${world.icon} ${r74.plain}`);
        if (r74.action === "open-seated") { const slot74 = cartInside(d.cartId); if (slot74) openCartridge(slot74); }
        playCue("collect"); save(); });
      doors74.append(b);
    });
    const card74 = document.createElement("section"); card74.className = "j74-card";
    card74.setAttribute("aria-label", "Journey 1 level objective, hearts and shield");
    const cardHead74 = document.createElement("strong"); cardHead74.className = "j74-level";
    const cardObj74 = document.createElement("p"); cardObj74.className = "j74-objective";
    const cardStats74 = document.createElement("div"); cardStats74.className = "j74-stats";
    const pause74 = document.createElement("button"); pause74.type = "button";
    pause74.className = "j74-pause"; pause74.textContent = "B ⏸ Pause";
    pause74.setAttribute("aria-label", "Pause — levels, companions, cards, exit to Pie OS");
    padFire(pause74, () => toggleLevels());
    card74.append(cardHead74, cardObj74, cardStats74, pause74);
    const music74 = document.createElement("button"); music74.type = "button";
    music74.className = "j74-music";
    music74.addEventListener("click", (e) => { e.stopPropagation(); wakePad();
      prefs.townMusic72 = !prefs.townMusic72;
      teach.textContent = prefs.townMusic72 ? "🎵 Music on — original town cues inside the cartridge." : "🔇 Music off — town quiet.";
      setStatus(`${world.icon} ${teach.textContent}`); if (prefs.townMusic72) playCue("collect");
      save(); paint74?.(); });
    const time74 = document.createElement("section"); time74.className = "j74-time";
    time74.setAttribute("aria-label", "Time of day");
    const timeHead74 = document.createElement("div"); timeHead74.className = "j74-time-head";
    const slider74 = document.createElement("input"); slider74.type = "range";
    slider74.min = "0"; slider74.max = "23.5"; slider74.step = "0.5";
    slider74.className = "j74-slider"; slider74.setAttribute("aria-label", "Time of day");
    slider74.addEventListener("input", () => { prefs.townTime72 = Number(slider74.value);
      prefs.townAuto72 = false; save(); paint74?.(); });
    slider74.addEventListener("pointerdown", (e) => e.stopPropagation());
    const timeRow74 = document.createElement("div"); timeRow74.className = "j74-time-row";
    const auto74 = document.createElement("button"); auto74.type = "button"; auto74.className = "j74-auto";
    auto74.addEventListener("click", (e) => { e.stopPropagation(); wakePad();
      prefs.townAuto72 = !prefs.townAuto72;
      if (prefs.townAuto72) prefs.townTime72 = new Date().getHours() + (new Date().getMinutes() >= 30 ? 0.5 : 0);
      teach.textContent = townTime72(prefs.townTime72, prefs.townAuto72, prefs.townWeather72).plain;
      setStatus(`${world.icon} ${teach.textContent}`); playCue("collect"); save(); paint74?.(); });
    const weather74 = document.createElement("button"); weather74.type = "button"; weather74.className = "j74-weather";
    weather74.addEventListener("click", (e) => { e.stopPropagation(); wakePad();
      prefs.townWeather72 = journey74WeatherNext(prefs.townWeather72);
      teach.textContent = townTime72(prefs.townTime72, prefs.townAuto72, prefs.townWeather72).plain;
      setStatus(`${world.icon} ${teach.textContent}`); playCue("collect"); save(); paint74?.(); });
    timeRow74.append(auto74, weather74);
    time74.append(timeHead74, slider74, timeRow74);
    const interact74 = document.createElement("button"); interact74.type = "button";
    interact74.className = "j74-interact"; interact74.textContent = "💬 Interact: Healing Fountain";
    interact74.setAttribute("aria-label", "Interact — Healing Fountain at town centre, or the near place shown");
    let nearLabel74: string | null = null;
    paint74Near = (label) => { nearLabel74 = label;
      interact74.textContent = label ? `💬 Interact: ${label}` : "💬 Interact: Healing Fountain";
      interact74.classList.toggle("near", Boolean(label)); };
    padFire(interact74, () => {
      const cur74 = prefs.rpg[world.id];
      if (Math.hypot(cur74.x, cur74.z) <= 6) { // fountain wins near centre — label never lies
        const f74 = townFountain72(prefs.townHearts72, prefs.townShield72);
        prefs.townHearts72 = f74.heartsAfter; prefs.townShield72 = f74.shieldAfter;
        teach.textContent = f74.plain; setStatus(`${world.icon} ${f74.plain}`);
        playCue("collect"); buzzKind("collect"); sparkles(); save(); paintHud(); paintLeft(); return; }
      if (nearLabel74) { interactRun51(); return; }
      teach.textContent = "⛲ Healing Fountain is at the town centre plaza — follow the street to the fountain, then Interact heals hearts and shield.";
      setStatus(`${world.icon} ${teach.textContent}`); playCue("ui"); });
    const vr74 = document.createElement("button"); vr74.type = "button"; vr74.className = "j74-vr";
    vr74.addEventListener("click", (e) => { e.stopPropagation(); wakePad();
      prefs.townVr72 = !prefs.townVr72;
      stage.classList.toggle("vr74-on", prefs.townVr72);
      teach.textContent = townVr72(prefs.townVr72).plain;
      setStatus(`${world.icon} ${teach.textContent}`); playCue("collect"); save(); paint74?.(); });
    const btns74 = document.createElement("div"); btns74.className = "j74-btns";
    const mk74 = (label: string, cls: string, aria: string, run: () => void) => {
      const b = document.createElement("button"); b.type = "button";
      b.className = `j74-btn ${cls}`; b.textContent = label;
      b.setAttribute("aria-label", aria); padFire(b, run); btns74.append(b); return b; };
    const jump74 = mk74("⬆ Jump", "j74-jump", "Jump — Space", () => jump62Run());
    const shoot74 = mk74("✨ Shoot Verse", "j74-shoot", "Shoot Verse Light — green bots home righteous, F", () => fallbackAction51());
    const shield74 = mk74("🛡️ Shield", "j74-shield", "Shield guard — hold G", () => setShield74(!shield74On));
    const run74 = mk74("🏃 Run", "j74-run", "Run — Shift", () => setRun74(!boost));
    void jump74; void shoot74;
    const controls74 = document.createElement("div"); controls74.className = "j74-controls";
    controls74.textContent = JOURNEY74_CONTROLS;
    ov74.append(doors74, card74, music74, time74, interact74, vr74, btns74, controls74);
    stage.append(ov74);
    paint74 = () => {
      const st74 = prefs.rpg[world.id];
      const plan74 = journey74Plan(world.cartId, st74.level, st74.completed, st74.chosen,
        prefs.townHearts72, prefs.townShield72, prefs.townMusic72,
        prefs.townTime72, prefs.townAuto72, prefs.townWeather72, prefs.townVr72);
      cardHead74.textContent = plan74.levelLine;
      cardObj74.textContent = plan74.objective;
      const glyphs74 = st74.chosen.map((n) => LETTERS.find((l) => l.name === n)?.glyph ?? "").join(" ");
      cardStats74.innerHTML = `<span aria-label="Hearts ${plan74.hearts} of 5">${"❤️".repeat(plan74.hearts)}${"🤍".repeat(5 - plan74.hearts)}</span>`
        + `<span class="j74-shieldbar" aria-label="Shield ${plan74.shield} of 100"><i style="width:${plan74.shield}%"></i></span><b>${plan74.shield}</b>`
        + (glyphs74 ? `<span class="j74-companions">${glyphs74} follow</span>` : "");
      music74.textContent = plan74.musicLabel;
      music74.setAttribute("aria-label", `${plan74.musicLabel} — tap to toggle town music`);
      timeHead74.innerHTML = `<span>☀️ Time of day</span><b>${plan74.clock}</b>`;
      if (document.activeElement !== slider74) slider74.value = String(prefs.townTime72);
      auto74.textContent = plan74.auto ? "▶ Auto day on" : "▶ Auto day";
      weather74.textContent = `${TOWN_WEATHER72.find((w) => w.id === prefs.townWeather72)?.icon ?? "🌤️"} ${plan74.weatherLabel}`;
      vr74.textContent = plan74.vrLabel;
      shield74.classList.toggle("on", shield74On);
      shield74.setAttribute("aria-pressed", String(shield74On));
      run74.classList.toggle("on", boost);
      run74.setAttribute("aria-pressed", String(boost));
      stage.dataset.journey74 = plan74.plain;
      stage.dataset.journey74Geometry = journey74Geometry(window.innerWidth, window.innerHeight).plain;
    };
    paint74();
  }

  /* v3.9 levels: one panel for level map, Ren quiz gate,
   * companion choice (up to two earned) and cards. Hidden
   * until tapped or Ren asks — screen stays clean. */
  function paintHud() {
    const st = prefs.rpg[world.id];
    objective.textContent = world.id === "gold-alone" && prefs.mineMode66
      ? `⛏️ Gold Mine · ${minePlan66(mineState66()).hud} · Y collect/exit · A Verse · X trap · LT glide`
      : town62 ? proof73Objective(st.level, st.stage) // v7.3 HUD minimal short objective in play
      : `${world.icon} ${distinct62Plan.objective} · ${rpgLevelLine(world, st)}${world.id === "gold-alone" ? ` · City ${prefs.goldCity60.length}/8` : ` · ${distinct62Plan.mechanic} ${prefs.distinct62[world.cartId] ?? 0}/3`}`;
    const chosenGlyphs = st.chosen.map((n) => LETTERS.find((l) => l.name === n)?.glyph ?? "").join("");
    score.textContent = world.id === "gold-alone" && prefs.mineMode66
      ? `${minePlan66(mineState66()).hud} · best ${prefs.mineBest66}/20 · wins ${prefs.mineWins66}`
      : `⭐ ${st.score} · 🤖 home ${st.home}${chosenGlyphs ? ` · ${chosenGlyphs}` : ""}${world.id === "gold-alone" ? ` · 🪔 ${st.lamp}` : ""}`;
    lbBtn.textContent = st.chosen[0] ? `LB ${LETTERS.find((l) => l.name === st.chosen[0])?.glyph ?? ""}` : "LB gift";
    rbBtn.textContent = st.chosen[1] ? `RB ${LETTERS.find((l) => l.name === st.chosen[1])?.glyph ?? ""}` : "RB gift";
    paint74?.(); // v7.4 screenshot card hearts/shield/buttons stay true
  }
  function toggleLevels(force?: boolean) {
    const open = force !== undefined ? force : levelsPanel.hidden;
    if (open && !paused53) { paused53 = true; pauseStart53 = performance.now();
      joyVec.x = joyVec.z = lookVec.x = lookVec.y = padMove48.x = padMove48.z = 0;
      dpadHeld.clear(); dpadSync(); keys.clear(); }
    if (!open && paused53) { paused53 = false; pauseOffset53 += performance.now() - pauseStart53; }
    levelsPanel.hidden = !open;
    if (open) paintLevels();
  }
  function paintLevels() {
    const st = prefs.rpg[world.id];
    const lv = rpgLevel(world, st.level);
    levelsPanel.innerHTML = "";
    const head = document.createElement("div"); head.className = "rpg-levels-head";
    head.innerHTML = `<strong>${world.icon} Level ${lv.n}/${rpgLevels(world).length} — ${lv.name}</strong>`;
    const close = mkBtn("✕ Close", () => toggleLevels(false));
    head.append(close); levelsPanel.append(head);
    { // v5.2 Ren optional learning mission — Pause only, never blocks action
      levelsPanel.append(mkP(`🎓 Ren optional mission: ${lv.quiz.prompt}`, "teach"));
      levelsPanel.append(appRow(...lv.quiz.choices.map((c, i) => mkBtn(c, () => {
        const r = rpgAnswer(world, prefs.rpg[world.id], i);
        prefs.rpg[world.id] = r.state; teach.textContent = r.message;
        setStatus(`${world.icon} ${r.message}`);
        if (r.correct) { playCue("bot-home"); buzzKind("collect"); }
        else buzz();
        save(); paintHud(); paintLeft(); if (!levelsPanel.hidden) paintLevels();
      }))));
    }
    /* v4.3 pause: exit restores Pie OS chrome; cartridge
     * function/study lives here, never before the game. */
    levelsPanel.append(appRow(
      mkBtn("⏸ Exit to Pie OS", () => exitToPieOs63()),
      ...(fn ? [mkBtn(fn.label, () => fn.run())] : []),
      mkBtn(single ? "▦ Dual screens" : "▭ Single full screen", () => applyDisplayMode(single ? "dual" : "unified"))));
    const card = mkP(`Why: ${lv.why} Do: ${lv.doText} Earn: ${lv.earn} Journey: ${lv.journey}`, "teach");
    levelsPanel.append(card);
    { // v6.2 reason this cartridge plays + raised pad, Pause top truth
      levelsPanel.append(mkP(`✦ ${distinctPlan62(world.cartId, prefs.distinct62).plain}`, "teach"));
      if (town62) levelsPanel.append(mkP(`🏰 ${townCampaign62(prefs.rpg["shalom-town"]?.letters58, prefs.distinct62["hebrew-grammar"], prefs.distinct62).plain}`, "teach"));
      levelsPanel.append(mkP(`🎮 ${padLayout62(window.innerWidth, window.innerHeight, world.cartId).plain}`, "teach"));
      levelsPanel.append(mkP(`✨ ${journeyAction62(world.cartId, st.chosen).plain}`, "teach"));
      if (world.id === "alef-bet-journey") levelsPanel.append(mkP(`🧭 ${journey1Plan62(st.chosen, prefs.heroClass58).plain}`, "teach"));
    }
    { // v5.3 controller settings in Pause only
      const dz = document.createElement("input"); dz.type = "range"; dz.min = "8"; dz.max = "30";
      dz.value = String(Math.round(prefs.padDeadzone * 100)); dz.setAttribute("aria-label", "Stick deadzone");
      const dzLab = mkP(`🎮 Controller — deadzone ${prefs.padDeadzone.toFixed(2)} · sensitivity ${prefs.padSensitivity.toFixed(1)} · ${controllerPlan53(prefs.padDeadzone, prefs.padSensitivity).plain}`, "teach");
      dz.addEventListener("input", () => { prefs.padDeadzone = padDeadzone53(Number(dz.value) / 100); dzLab.textContent = `🎮 Controller — deadzone ${prefs.padDeadzone.toFixed(2)} · sensitivity ${prefs.padSensitivity.toFixed(1)}`; save(); }); // v5.4 no rebuild mid-drag
      const sn = document.createElement("input"); sn.type = "range"; sn.min = "6"; sn.max = "16";
      sn.value = String(Math.round(prefs.padSensitivity * 10)); sn.setAttribute("aria-label", "Camera sensitivity");
      sn.addEventListener("input", () => { prefs.padSensitivity = padSensitivity53(Number(sn.value) / 10); dzLab.textContent = `🎮 Controller — deadzone ${prefs.padDeadzone.toFixed(2)} · sensitivity ${prefs.padSensitivity.toFixed(1)}`; save(); });
      levelsPanel.append(dzLab, dz, sn);
    }
    if (world.id === "gold-alone") {
      levelsPanel.append(mkP(`👑 ${goldBuildPlan53(st).plain}`, "teach"));
      levelsPanel.append(appRow(...GOLD_CONTRAPTIONS.map((c, i) => mkBtn(`${c.icon} ${c.name}`, () => {
        contraptionIx = i; preview53 = false;
        trapBtn.innerHTML = `<b>X ${c.icon}</b><small>Trap</small>`;
        setStatus(`👑 ${c.name} selected — X previews, X places.`); paintLevels(); }))));
    }
    levelsPanel.append(appRow(mkBtn(dpadOn ? "🕹️ Use left stick" : "✚ Use D-pad instead", () => {
      dpadOn = !dpadOn; dpad.hidden = !dpadOn; joy.hidden = dpadOn;
      setStatus(dpadOn ? "✚ D-pad on — stick hidden, never both." : "🕹️ Left stick on — D-pad hidden.");
      paintLevels(); })));
    if (world.id === "gold-alone") {
      const brief = goldBriefPlan(); void goldAlonePlan(st.level); // prep plan in Pause, HUD one line
      levelsPanel.append(mkP(`👑 Gold Alone chapters: Night ${st.level}/${brief.chapters} · Inventory: ${GOLD_CONTRAPTIONS.map((c) => `${c.icon} ${c.name}`).join(" · ")} · Traps placed ${st.traps.length}/3 · Lamp ${st.lamp} · Cards ${st.cards.length} · Achievements in Collection. ${brief.coop} ${brief.displays}`, "teach"));
    }
    /* v5.1 every cartridge upgraded — family verb + mechanic in Pause */
    { const up51 = cartridgeUpgrade51(world.cartId);
      levelsPanel.append(mkP(`${world.icon} ${up51.verb} cartridge — ${up51.mechanic}. Level mechanic: ${lv.mechanic ?? up51.mechanic}.${up51.previewOnly ? " Preview only — open the real Space in Muse." : ""}${up51.dualOnly ? " Study dual side by side here in Pause." : ""}`, "teach")); }
    { // v5.4 manifest + missions + progression + camera + family action in Pause
      const man54 = cartridgeManifest54(world.cartId);
      if (man54) levelsPanel.append(mkP(`💎 ${man54.plain}`, "teach"));
      levelsPanel.append(mkP(`🗺️ ${missionsPlan54(prefs.encountersDone, prefs.restoredDistricts).plain} ${missionsPlan54(prefs.encountersDone, prefs.restoredDistricts).neighbour}`, "teach"));
      levelsPanel.append(mkP(`🏮 ${townDayPlan54(new Date().getHours()).plain} ${progressionPlan54({ discoveries: prefs.discoveries, companions: st.companions, cards: st.cards, restored: prefs.restoredDistricts, quizRight: prefs.quizRight }).plain}`, "teach"));
      levelsPanel.append(mkP(`${world.icon} ${familyActionPlan54(world.cartId).plain} ${companionPlan54(st.chosen).plain}`, "teach"));
      if (world.id === "hebrew-grammar") levelsPanel.append(mkP(`🌉 ${GRAMMAR_BRIDGE54.plain} ${GRAMMAR_BRIDGE54.prefixName} + ${GRAMMAR_BRIDGE54.rootName} + ${GRAMMAR_BRIDGE54.suffixName} = ${GRAMMAR_BRIDGE54.sentence}.`, "teach"));
      levelsPanel.append(appRow(...(["explore","action","story"] as const).map((m) => mkBtn(`🎥 ${m}`, () => {
        stage.dataset.camera54 = cameraPlan54(m).plain;
        teach.textContent = cameraPlan54(m).plain; setStatus(`${world.icon} ${cameraPlan54(m).plain}`); }))));
      levelsPanel.append(mkP(`✦ ${firstPlayablePlan54().plain}`, "teach"));
    }
    if (spec55) { // v5.5 spec in Pause, collapsed so Close/Exit stay reachable (audit)
      const specDetails = document.createElement("details"); specDetails.className = "rpg-spec55";
      const specSummary = document.createElement("summary");
      specSummary.textContent = `📐 ${spec55.title} — CAD, design, story, cast, dialogue, sfx`;
      specDetails.append(specSummary); levelsPanel.append(specDetails);
      const specAppend = (el: HTMLElement) => specDetails.append(el);
      specAppend(mkP(`📐 ${spec55.title} — ${spec55.story.arc}. Chapters: ${spec55.story.chapters.join(" → ")}.`, "teach"));
      specAppend(mkP(`📐 CAD: ${spec55.cad.plain} Tolerance: ${spec55.cad.tolerance}.`, "teach"));
      specAppend(mkP(`🎨 Design: ${spec55.design.plain} Type: ${spec55.design.type}. Icons: ${spec55.design.iconography}.`, "teach"));
      specAppend(mkP(`🎭 Cast: ${spec55.characters.map((c) => `${c.name} (${c.role})`).join(" · ")}`, "teach"));
      specAppend(mkP(`💬 Dialogue: ${spec55.dialogue.slice(0, 4).map((d) => `${d.speaker}: "${d.line}"`).join(" ")}`, "teach"));
      specAppend(mkP(`🔊 SFX: ${spec55.sfx.map((x) => `${x.id} — ${x.when}`).join(" · ")}`, "teach"));
      specAppend(mkP(`🎬 Cinematic: ${spec55.cinematic.guided} Camera: ${spec55.cinematic.camera}. No black bars.`, "teach"));
      specAppend(mkP(`🏠 Buildings: ${spec55.buildings.map((b) => `${b.icon} ${b.name}`).join(" · ")}. Monument: ${spec55.interactive.icon} ${spec55.interactive.name} — Y wakes it in world.`, "teach"));
      specAppend(mkP(`✦ ${spec55.fun.noDeadTime} ${spec55.companions} ${spec55.transport}`, "teach"));
      specAppend(mkP(`✦ ${allCartridgeSpecs55().plain} ${spec55.honest}`, "teach"));
      if (world.id === "gold-alone") specAppend(mkP(`👑 Behaviours: ${spec55.behaviours.join(" · ")}. ${goldBotBehaviour55("intruder", "finale", false).plain}`, "teach"));
      if (town62) specAppend(mkP(`🛸 Behaviours: ${spec55.behaviours.join(" · ")}. ${shalomFuturePlan56(new Date().getHours(), prefs.restoredDistricts, prefs.encountersDone).plain} ${shalomFuturePlan56(new Date().getHours(), prefs.restoredDistricts, prefs.encountersDone).transport}`, "teach"));
    }
    { // v5.7 open-world lesson in Pause, collapsed so Close/Exit stay reachable
      const ow57 = document.createElement("details"); ow57.className = "rpg-open57";
      const owSum = document.createElement("summary");
      owSum.textContent = "🗺️ Open world — districts, routines, secrets, instant travel";
      ow57.append(owSum); levelsPanel.append(ow57);
      ow57.append(mkP(`🗺️ ${openWorldPlan57(new Date().getHours(), prefs.restoredDistricts, prefs.encountersDone, prefs.secrets57, prefs.interiors57).plain}`, "teach"));
      ow57.append(mkP(`💎 ${cartridgeOpenWorld57(world.cartId)?.plain ?? ""} ${allCartridgeOpenWorld57().plain}`, "teach"));
      ow57.append(mkP(`🕊️ ${diegeticGuide57(st.x, st.z, new Date().getHours()).plain} ${traversalPlan57().plain}`, "teach"));
      if (town62) {
        ow57.append(mkP(`🏘️ Districts: ${OPEN_WORLD_DISTRICTS57.map((d) => `${d.icon} ${d.name} — ${d.socialRule}`).join(" · ")}`, "teach"));
        ow57.append(mkP(`🧑 Routines now: ${[0,1,2,3,4,5].map((i) => residentRoutine57(i, new Date().getHours(), prefs.restoredDistricts, prefs.encountersDone).plain).join(" ")}`, "teach"));
        ow57.append(mkP(`✦ Secrets ${prefs.secrets57.length}/${OPEN_WORLD_SECRETS57.length} · Stations ${prefs.interiors57.length}/${OPEN_WORLD_DISTRICTS57.length} — detours reward wandering, no copy-paste collectibles.`, "teach"));
        ow57.append(appRow(...OPEN_WORLD_DISTRICTS57.map((d) => mkBtn(`${d.icon} ${d.name.split(" ")[0]}`, () => {
          const travel57 = instantTravel57(d.id); if (!travel57) return;
          prefs.rpg[world.id].x = travel57.x; prefs.rpg[world.id].z = travel57.z;
          teach.textContent = travel57.plain; setStatus(`${world.icon} ${travel57.plain}`);
          toggleLevels(false); save(); paintHud(); paintLeft(); })))); }
      if (world.id === "gold-alone")
        ow57.append(mkP(`👑 Authored encounters: ${GOLD_AUTHORED57.map((a) => `${a.icon} ${a.name}`).join(" · ")} — tracks, camp, rumour, weather, stranger, ruin tell the story in place.`, "teach"));
    }
    if (town62) { // v5.8 22 play + Erie cast, collapsed so Close/Exit stay reachable
      const t58 = document.createElement("details"); t58.className = "rpg-open57 rpg-town58";
      const t58Sum = document.createElement("summary");
      t58Sum.textContent = `א Letters ${(st.letters58 ?? []).length}/22 in town · 5th Captain Erie TrailBlazer`;
      t58.append(t58Sum); levelsPanel.append(t58);
      t58.append(mkP(`🏰 ${town22Plan58(st.letters58, prefs.restoredDistricts, prefs.encountersDone).plain} 🌍🧩 World peace monument — letters allies, neighbours together. Be a light. Be saved. ✝️`, "teach"));
      t58.append(appRow(...SHALOM_LETTERS58.map((sp) => mkBtn(`${(st.letters58 ?? []).includes(sp.name) ? "✓" : "▶"} ${sp.glyph}`, () => {
        prefs.rpg[world.id].x = sp.x; prefs.rpg[world.id].z = sp.z;
        teach.textContent = `${sp.glyph} ${sp.name} by ${sp.home} — Y dialogue + ability trial. ${sp.gate}`;
        setStatus(`${world.icon} ${teach.textContent}`); toggleLevels(false); save(); paintHud(); paintLeft(); }))));
      t58.append(mkP(`✝️ Hero classes: ${HERO_CLASSES58.map((c) => `${c.icon} ${c.name} (${c.hero}, ${c.glyph} ${c.letter})`).join(" · ")} — chosen ${heroClass58(prefs.heroClass58).name}. Erie is fifth character beside them, never replacing Avatar.`, "teach"));
      t58.append(appRow(...HERO_CLASSES58.map((c) => mkBtn(`${prefs.heroClass58 === c.id ? "✓ " : ""}${c.icon} ${c.name.replace("Blessed ", "")}`, () => {
        prefs.heroClass58 = c.id; teach.textContent = c.plain; setStatus(`${world.icon} ${c.plain}`);
        save(); paintLevels(); }))));
      t58.append(mkP(`🛸 ${captainPlan58(prefs.heroClass58, st.erie58, st.letters58).plain} Look: ${ERIE58.look}. ${ERIE58.sidekick}.`, "teach"));
      t58.append(appRow(mkBtn(st.erie58?.guide ? "🛸 Erie guide on — Unity Pulse trails" : "🛸 Erie guide — trail to next letter", () => {
        const cur58 = prefs.rpg[world.id]; cur58.erie58 = { ...(cur58.erie58 ?? { met: false, guide: false, clip: "light-bridge" }), met: true, guide: !(cur58.erie58?.guide) };
        teach.textContent = captainPlan58(prefs.heroClass58, cur58.erie58, cur58.letters58).plain;
        setStatus(`${world.icon} ${teach.textContent}`); save(); paintLevels(); }),
        mkBtn("🛸 Erie trailhead", () => { prefs.rpg[world.id].x = ERIE58.x; prefs.rpg[world.id].z = ERIE58.z;
          teach.textContent = `${ERIE58.dialogue[0]} Y talks with Erie at Dalet Hangar trailhead.`;
          setStatus(`${world.icon} ${teach.textContent}`); toggleLevels(false); save(); paintHud(); paintLeft(); })));
      t58.append(appRow(...ERIE58.clips.map((clip) => mkBtn(`${st.erie58?.clip === clip.id ? "✓ " : ""}${clip.glyph} ${clip.name}`, () => {
        const cur58 = prefs.rpg[world.id]; cur58.erie58 = { ...(cur58.erie58 ?? { met: false, guide: false, clip: "light-bridge" }), clip: clip.id };
        teach.textContent = `🛸 Seen-in-Light ${clip.name} (${clip.glyph} ${clip.letter}) — ${clip.plain} Watch, pray, materialize, do, fade. Only good works form.`;
        setStatus(`${world.icon} ${teach.textContent}`); playCue("spec-wake"); save(); paintLevels(); }))));
    }
    { // v5.9 translucent colour-coded Bible etc, collapsed so Close/Exit stay reachable
      const c59 = document.createElement("details"); c59.className = "rpg-open57 rpg-colour59";
      const c59Sum = document.createElement("summary");
      const cart59 = cartridgeColour59(world.cartId); const code59 = colourCodePlan59(prefs.shell);
      c59Sum.textContent = `💎 Translucent colour code — ${cart59 ? cart59.pill : world.name} · Bible ivory/gold`;
      c59.append(c59Sum); levelsPanel.append(c59);
      if (cart59) c59.append(mkP(`💎 ${cart59.plain}`, "teach"));
      c59.append(mkP(`🎨 ${code59.plain} Legend: ${code59.legend}.`, "teach"));
      const bp59 = bibleColourPlan59(prefs.bibleAt, prefs.bibleSection59);
      c59.append(mkP(`📖 ${bp59.plain} ${bp59.cartridge}. ${bp59.dual}.`, "teach"));
      const dual59 = document.createElement("div"); dual59.className = "bible-dual59";
      dual59.setAttribute("role", "group"); dual59.setAttribute("aria-label", "Bible two study pages side by side, never stacked");
      const left59 = document.createElement("div"); left59.className = "bible-page59";
      left59.style.borderColor = bp59.section.color;
      left59.textContent = `${bp59.section.icon} ${bp59.section.name} · ${bp59.section.colorName} · ${bp59.section.pattern} — ${bp59.ref}: ${bp59.theme}. ${bp59.section.range} (${bp59.section.books} books). ${bp59.section.plain}`;
      const right59 = document.createElement("div"); right59.className = "bible-page59";
      right59.textContent = `✝️ Study page — journal + bookmarks (${prefs.bibleMarks.length}) + legend. ${bp59.study}. ${bp59.honest}`;
      dual59.append(left59, right59); c59.append(dual59);
      c59.append(appRow(...BIBLE_SECTIONS59.map((s) => { const b59 = mkBtn(`${prefs.bibleSection59 === s.id ? "✓ " : ""}${s.icon} ${s.name.split(" /")[0]}`, () => {
        prefs.bibleSection59 = s.id;
        const vi59 = VERSES.findIndex((v) => verseSection59(VERSES.indexOf(v)).id === s.id); if (vi59 >= 0) prefs.bibleAt = vi59;
        teach.textContent = bibleColourPlan59(prefs.bibleAt, s.id).plain;
        setStatus(`${world.icon} ${teach.textContent}`); playCue("page"); save(); paintLevels(); });
        b59.setAttribute("aria-pressed", String(prefs.bibleSection59 === s.id));
        b59.setAttribute("aria-label", `${s.icon} ${s.name}, ${s.colorName}, ${s.pattern}, ${s.range}`); return b59; })));
      c59.append(mkP(`🌍🧩 ${WORLD_PEACE59.plain}`, "teach"));
      c59.append(mkP(`📚 ${bp59.pet} ${code59.etc} Capsules: ${CAPSULES59.map((c) => `${c.icon} ${c.n} ${c.colorName} ${c.letters}`).join(" · ")}. ${code59.access}`, "teach"));
    }
    if (world.id === "gold-alone") { // v6.0 Future Edition campaign, collapsed so Close/Exit stay reachable
      const g60 = document.createElement("details"); g60.className = "rpg-open57 rpg-gold60";
      const g60Sum = document.createElement("summary");
      const plan60 = goldFuturePlan60(prefs.goldCity60, prefs.goldMissions60, prefs.goldCollect60, st.traps, st.tested, st.chosen);
      g60Sum.textContent = `👑 Gold Alone Future Edition — City ${plan60.city}/8 · Missions ${plan60.missions}/8 · Collectibles ${plan60.collect}/8`;
      g60.append(g60Sum); levelsPanel.append(g60);
      g60.append(mkP(`❄️ ${plan60.plain} Weather: ${plan60.weather}.`, "teach"));
      g60.append(mkP(`🎬 ${GOLD_STORY60.title} — ${GOLD_STORY60.chapters.join(" → ")}. Twist: ${GOLD_STORY60.twist} ${GOLD_STORY60.plain}`, "teach"));
      g60.append(mkP(`🪤 ${goldTrapChain60(st.traps, st.tested).plain} ${goldTrapChain60(st.traps, st.tested).physics}.`, "teach"));
      g60.append(mkP(`🛹 ${goldGlide60(boost ? 1.9 : 1, false, goldCitySpot60(st.x, st.z)?.id).plain} ✨ ${goldVerse60(prefs.goldCity60, st.chosen).plain} ${goldVerse60(prefs.goldCity60, st.chosen).combo}.`, "teach"));
      g60.append(mkP(`🎭 Cast: ${GOLD_STORY60.cast.join(" · ")}. Missions: ${GOLD_MISSIONS60.map((m) => `${m.icon} ${m.name}`).join(" · ")}.`, "teach"));
      g60.append(appRow(...GOLD_CITY60.map((sp) => mkBtn(`${prefs.goldCity60.includes(sp.id) ? "✓" : "▶"} ${sp.icon}`, () => {
        prefs.rpg[world.id].x = sp.x; prefs.rpg[world.id].z = sp.z;
        teach.textContent = `${sp.icon} ${sp.name} — Y mission, dialogue and collectible.`;
        setStatus(`${world.icon} ${teach.textContent}`); toggleLevels(false); save(); paintHud(); paintLeft(); }))));
      g60.append(mkP(`✦ ${plan60.honest} Dual/Single both play; B Pause, X Trap, LT Glide, A Verse, Y Interact.`, "teach"));
      const tac64 = goldTactical64(prefs.goldNight, {}, prefs.goldScore, 10, prefs.shekels);
      g60.append(mkP(`🗺️ ${tac64.plain}`, "teach"));
      g60.append(mkP(`🤖 ${goldBotStep64({ x: st.x + 3, z: st.z + 3 }, { x: 0, z: 0 }, st.traps, 0.5).plain} ${goldScrap64({}, prefs.goldNight).plain} ${goldLoadout64({}).plain}`, "teach"));
    }
    { // v6.1 Aurora Crystal full specs + behaviour, collapsed so Close/Exit stay reachable
      const a61 = document.createElement("details"); a61.className = "rpg-open57 rpg-aurora61";
      const a61Sum = document.createElement("summary");
      const spec61 = pieDuoSpec61(prefs.shell, prefs.glass);
      a61Sum.textContent = `⬡ Pie Duo specs + behaviour — Aurora Crystal · ${spec61.shell}`;
      a61.append(a61Sum); levelsPanel.append(a61);
      spec61.rows.forEach((r) => a61.append(mkP(`⬡ ${r.name}: ${r.value}`, "teach")));
      a61.append(mkP(`◈ ${activityFeed61(prefs.notices, prefs.recents).plain} ${progressChart61(st.letters58, prefs.goldCity60, prefs.goldMissions60, prefs.goldCollect60, prefs.restoredDistricts).plain}`, "teach"));
      a61.append(mkP(`✝️ ${spec61.honest} 🌍🧩 World peace. Be a light. Be saved.`, "teach"));
    }
    { // v6.4 Liquid Glass Gold code parts, collapsed so Close/Exit stay reachable
      const l64 = document.createElement("details"); l64.className = "rpg-open57 rpg-liquid64";
      const l64Sum = document.createElement("summary");
      const plan64 = liquidGlassPlan64(prefs.glass, prefs.hingeDeg, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      l64Sum.textContent = "💎 Liquid Glass — neon shells · hardware pill bar · fold shell";
      l64.append(l64Sum); levelsPanel.append(l64);
      l64.append(mkP(`💎 ${plan64.plain}`, "teach"));
      l64.append(mkP(`⚡ ${perfPlan64(16, 1.25, 1.25).plain} Gold Alone and every cartridge share this glass; pill still navigates back to Pie OS, B Pause.`, "teach"));
    }
    { // v6.5 apartment tour, collapsed so Close/Exit stay reachable
      const t65 = document.createElement("details"); t65.className = "rpg-open57 rpg-tour65";
      const t65Sum = document.createElement("summary");
      const plan65 = tourPlan65(world.id, prefs.tourVisited65, prefs.tourNext65, prefs.tourMode65);
      t65Sum.textContent = `🏠 Apartment Tour — ${titleCard65(world.cartId).title} · props ${plan65.found}/${plan65.props}`;
      t65.append(t65Sum); levelsPanel.append(t65);
      t65.append(mkP(`🏠 ${plan65.plain}`, "teach"));
      t65.append(mkP(`🎬 ${titleCard65(world.cartId).plain} Controls: left stick move · right stick camera · A action/shoot · B Pause · X cartridge verb/trap · Y interact/tour prop · LT glide. Options: deadzone/sensitivity above, Dual/Single, sound in Settings.`, "teach"));
      t65.append(appRow(
        mkBtn(prefs.tourMode65 ? "⏹ End Tour mode" : "▶ Start Tour", () => {
          prefs.tourMode65 = !prefs.tourMode65; if (prefs.tourMode65) prefs.mineMode66 = false;
          const rooms65 = tourRooms65(world.id);
          if (prefs.tourMode65 && rooms65[0]) { prefs.rpg[world.id].x = rooms65[0].x; prefs.rpg[world.id].z = rooms65[0].z; }
          teach.textContent = prefs.tourMode65
            ? `🏠 Tour mode ON — third-person walk the rooms, Y props/easter eggs/dialogue barks. ${rooms65.map((r) => `${r.icon} ${r.name}`).join(" · ")}`
            : "🏠 Tour mode off — proven Y order back: spots, signs, letters, props.";
          setStatus(`${world.icon} ${teach.textContent}`); playCue("activate");
          stage.dataset.tour65 = tourPlan65(world.id, prefs.tourVisited65, prefs.tourNext65, prefs.tourMode65).plain;
          save(); if (prefs.tourMode65) toggleLevels(false); else paintLevels(); paintHud(); paintLeft(); }),
        ...(["explore", "action", "story"] as const).map((m) => mkBtn(`🎥 Camera ${m}`, () => {
          stage.dataset.camera54 = cameraPlan54(m).plain;
          teach.textContent = `🎥 Camera — ${m === "explore" ? "Third person" : m}: ${cameraPlan54(m).plain}`;
          setStatus(`${world.icon} ${teach.textContent}`); }))));
      if (plan65.rooms.length) t65.append(appRow(...plan65.rooms.map((r) => mkBtn(`${r.icon} ${r.name.replace(/^(Gold|Shalom Home) /, "")}`, () => {
        prefs.tourMode65 = true; prefs.mineMode66 = false; // v6.6 one Y mode at a time
        prefs.rpg[world.id].x = r.x; prefs.rpg[world.id].z = r.z;
        teach.textContent = `${r.icon} ${r.name} — ${r.plain}. ${r.dialogue} Y props here.`;
        setStatus(`${world.icon} ${teach.textContent}`); toggleLevels(false); save(); paintHud(); paintLeft(); }))));
      t65.append(mkP(`🗳️ ${communityNext65(prefs.tourNext65).plain}`, "teach"));
      t65.append(appRow(...TOUR_NEXT65.map((n) => mkBtn(`${prefs.tourNext65 === n.id ? "✓ " : ""}${n.icon} ${n.name}`, () => {
        prefs.tourNext65 = n.id; teach.textContent = communityNext65(n.id).plain;
        setStatus(`${world.icon} ${teach.textContent}`); playCue("select"); save(); paintLevels(); }))));
    }
    if (world.id === "gold-alone") { // v6.6 Gold mine mode, collapsed so Close/Exit stay reachable
      const m66 = document.createElement("details"); m66.className = "rpg-open57 rpg-mine66";
      const m66Sum = document.createElement("summary");
      const plan66 = minePlan66(mineState66());
      m66Sum.textContent = `⛏️ Gold Mine — ${plan66.hud} · ${plan66.status} · best ${plan66.best}/20`;
      m66.append(m66Sum); levelsPanel.append(m66);
      m66.append(mkP(`⛏️ ${plan66.plain} Touch hold joystick raised clear of bottom; pill navigates back to Pie OS, progress saved.`, "teach"));
      m66.append(appRow(
        mkBtn(prefs.mineStatus66 === "running" ? "↻ Restart Gold Mine" : "▶ Start Gold Mine", () => {
          prefs.mineMode66 = true; prefs.tourMode65 = false;
          applyMine66(mineStart66(mineState66())); mineStunned66.clear();
          mineNuggetMeshes66.forEach((m66) => { m66.visible = true; });
          mineNuggetHalos66.forEach((h66) => { h66.visible = true; });
          goldNightStarted = true; nightBtn.hidden = true;
          prefs.rpg[world.id].x = GOLD_MINE66.entrance.x; prefs.rpg[world.id].z = GOLD_MINE66.entrance.z;
          teach.textContent = "⛏️ Gold Mine start — Underground Lamp Facility. Collect 20 gold (24 spawn), ♥3, ⏱90s. Y collect/exit · A Verse · X trap · LT glide.";
          setStatus(`${world.icon} ${teach.textContent}`); playCue("activate"); buzzKind("insert");
          toggleLevels(false); save(); paintHud(); paintLeft(); }),
        mkBtn(prefs.mineMode66 ? "⏹ End Mine mode" : "⛏️ Mine mode", () => {
          prefs.mineMode66 = !prefs.mineMode66;
          teach.textContent = prefs.mineMode66
            ? `⛏️ Mine mode ON — ${minePlan66(mineState66()).hud}. Start/restart here in Pause.`
            : "⛏️ Mine mode off — Gold Alone city/tour Y order back, mine progress saved.";
          setStatus(`${world.icon} ${teach.textContent}`); save(); paintLevels(); paintHud(); })));
    }
    { const c67 = document.createElement("details"); c67.className = "rpg-open57 rpg-clean67";
      const c67Sum = document.createElement("summary");
      c67Sum.textContent = "🧹 Clean coding v6.7 — same games, less dead code";
      c67.append(c67Sum, mkP(`🧹 ${cleanPlan67().plain} Pad raised, pill back to Pie OS, flying cars holo Sky Drive preserved.`, "teach"));
      levelsPanel.append(c67); stage.dataset.clean67 = cleanPlan67().plain; }
    { const g68 = document.createElement("details"); g68.className = "rpg-open57 rpg-games68"; g68.open = town62;
      const g68Sum = document.createElement("summary");
      g68Sum.textContent = town62 ? "🏰 Shalom Town companions + buttons — A shoot · Y jump · LB/RB gifts" : "🎮 Game + buttons — every button does a visible thing";
      g68.append(g68Sum, mkP(`🎮 ${gamesPlan68(world.cartId, st.companions, st.chosen).plain}`, "teach"),
        mkP(`🕹️ ${padLayout68(window.innerWidth, window.innerHeight, world.cartId).plain}`, "teach"));
      levelsPanel.append(g68); }
    { const r69 = document.createElement("details"); r69.className = "rpg-open57 rpg-render69";
      const r69Sum = document.createElement("summary");
      r69Sum.textContent = "✨ Futuristic rendering — aurora liquid glass neon crystal/gold";
      r69.append(r69Sum, mkP(`✨ ${renderPlan69(16, window.devicePixelRatio || 1, window.matchMedia("(prefers-reduced-motion: reduce)").matches).plain}`, "teach"));
      levelsPanel.append(r69); }
    { const c70 = document.createElement("details"); c70.className = "rpg-open57 rpg-carts70";
      const c70Sum = document.createElement("summary");
      const look70 = cartLook70(world.cartId);
      c70Sum.textContent = `💎 22 cartridge look — ${look70 ? `${look70.letter} ${look70.icon} ${look70.name}` : "letter top · icon centre"}`;
      c70.append(c70Sum, mkP(`💎 ${cartLookPlan70().plain}`, "teach"),
        mkP(`✝ ${duoReference70(prefs.hingeDeg).plain}`, "teach"));
      levelsPanel.append(c70); stage.dataset.carts70 = cartLookPlan70().plain; }
    { const j71 = document.createElement("details"); j71.className = "rpg-open57 rpg-journey71";
      const j71Sum = document.createElement("summary");
      const allCards71 = [...(prefs.rpg["alef-bet-journey"]?.cards ?? []), ...st.cards, ...(st.letters58 ?? []), ...(prefs.rpg["alef-bet-journey"]?.completed ?? [])];
      const plan71 = journey1Plan71(allCards71, st.companions, prefs.rpg["alef-bet-journey"]?.completed, prefs.rpg["alef-bet-journey"]?.quizDone);
      const mus71 = museumPlan71(allCards71, prefs.feastAck71);
      j71Sum.textContent = `🃏 Earned learned revealed — Journey 1 ${plan71.earned}/23 · Museum ${mus71.acquired}/22`;
      j71.append(j71Sum, mkP(`🧭 ${plan71.plain}`, "teach"),
        mkP(`📚 ${journey2Plan71(prefs.rpg["hebrew-grammar"]?.completed).plain}`, "teach"),
        mkP(`🖼️ ${mus71.plain}`, "teach"));
      if (world.id === "alef-bet-journey") j71.append(mkP(`✦ ${journeyMeaning71(lv.companion).plain}`, "teach"));
      if (world.id === "gold-alone") j71.append(mkP(`👑 ${goldPerfect71().plain}`, "teach"));
      // Museum: shown cards only; feast acknowledge reveals
      if (mus71.letterCards.length) j71.append(appRow(...mus71.letterCards.map((c) => mkBtn(`${c.glyph} ${c.name} card`, () => {
        teach.textContent = `🖼️ Museum card ${c.glyph} ${c.name} — ${c.meaning}, ${c.word} ${c.translit} (${c.gloss}), ${c.value}. Gift or download design enquiry in Storehouse.`;
        setStatus(`${world.icon} ${teach.textContent}`); }))));
      j71.append(appRow(...FEAST_CARDS71.map((c) => mkBtn(prefs.feastAck71.includes(c.id) ? `✓ ${c.icon} ${c.name}` : "○ Acknowledge feast card", () => {
        if (!prefs.feastAck71.includes(c.id)) prefs.feastAck71 = [...prefs.feastAck71, c.id];
        teach.textContent = `🖼️ Feast card acknowledged and revealed: ${c.icon} ${c.name} ${c.hebrew} ${c.translit} — ${c.ref}. Gift or download design enquiry in Storehouse.`;
        setStatus(`${world.icon} ${teach.textContent}`); playCue("collect"); save(); paintLevels(); }))));
      const shown71 = [...mus71.letterCards.map((c) => c.id), ...mus71.feastCards.map((c) => c.id)];
      if (shown71.length) j71.append(appRow(...shown71.flatMap((id) => [
        mkBtn(`🎁 Gift ${id.replace("card-", "").replace("feast-", "")}`, () => {
          const r = giftEnquiry71(id, "gift", allCards71, prefs.feastAck71);
          if (r.ok && !prefs.giftEnquiry71.includes(id)) prefs.giftEnquiry71 = [...prefs.giftEnquiry71, id];
          teach.textContent = `🎁 ${r.plain}`; setStatus(`${world.icon} ${teach.textContent}`); save(); paintLevels(); }),
        mkBtn(`⬇ Design ${id.replace("card-", "").replace("feast-", "")}`, () => {
          const r = giftEnquiry71(id, "download", allCards71, prefs.feastAck71);
          if (r.ok && !prefs.giftEnquiry71.includes(id)) prefs.giftEnquiry71 = [...prefs.giftEnquiry71, id];
          teach.textContent = `⬇ ${r.plain}`; setStatus(`${world.icon} ${teach.textContent}`); save(); paintLevels(); }),
      ])));
      levelsPanel.append(j71); stage.dataset.journey71 = plan71.plain; stage.dataset.museum71 = mus71.plain; }
    { const t72 = document.createElement("details"); t72.className = "rpg-open57 rpg-town72"; t72.open = false; // v7.3 Pause declutter collapsed, tap to open
      const t72Sum = document.createElement("summary");
      const guide72 = townGuide72(prefs.rpg["alef-bet-journey"]?.level ?? st.level, st.chosen.join(" + "));
      const time72 = townTime72(prefs.townTime72, prefs.townAuto72, prefs.townWeather72);
      t72Sum.textContent = `🏰 Shalom Town into cartridges — ${guide72.level === 1 ? "Level 1 Alef" : `Level ${guide72.level} ${guide72.letter}`} · ❤️${prefs.townHearts72}/5 🛡️${prefs.townShield72}`;
      t72.append(t72Sum, mkP(`🏰 ${townPlan72(world.cartId).plain}`, "teach"),
        mkP(`🎯 ${guide72.objective}`, "teach"), mkP(`🧭 ${guide72.plain}`, "teach"),
        mkP(`☀️ ${time72.plain} · ${prefs.townMusic72 ? "🎵 Music on" : "🔇 Music off"} · ${townVr72(prefs.townVr72).plain}`, "teach"));
      // Doors INSIDE the cartridge (Cohen: Into cartridges) — seated opens, else insert yourself
      t72.append(appRow(...TOWN_DOORS72.map((d) => mkBtn(`${d.icon} ${d.label}`, () => {
        const seated72 = [prefs.cartLoaded, prefs.cartSlot2].filter((x): x is string => Boolean(x));
        const r72 = townDoor72(d.id, seated72);
        teach.textContent = r72.plain; setStatus(`${world.icon} ${r72.plain}`);
        if (r72.action === "open-seated") { const slot72 = cartInside(d.cartId); if (slot72) openCartridge(slot72); }
        else if (r72.action === "insert-yourself") { /* stay in cartridge; pill back to Pie OS to grab + insert */ }
        playCue("collect"); save();
      }))));
      const slider72 = document.createElement("input");
      slider72.type = "range"; slider72.min = "0"; slider72.max = "23.5"; slider72.step = "0.5";
      slider72.value = String(prefs.townTime72); slider72.className = "town-time72";
      slider72.setAttribute("aria-label", "Time of day");
      slider72.addEventListener("input", () => { prefs.townTime72 = Number(slider72.value); prefs.townAuto72 = false;
        teach.textContent = townTime72(prefs.townTime72, prefs.townAuto72, prefs.townWeather72).plain;
        setStatus(`${world.icon} ${teach.textContent}`); save(); });
      slider72.addEventListener("change", () => { save(); paintLevels(); });
      t72.append(slider72);
      t72.append(appRow(
        mkBtn(prefs.townAuto72 ? "▶ Auto day on" : "▶ Auto day", () => { prefs.townAuto72 = !prefs.townAuto72;
          if (prefs.townAuto72) prefs.townTime72 = new Date().getHours() + (new Date().getMinutes() >= 30 ? 0.5 : 0);
          teach.textContent = townTime72(prefs.townTime72, prefs.townAuto72, prefs.townWeather72).plain;
          setStatus(`${world.icon} ${teach.textContent}`); playCue("collect"); save(); paintLevels(); }),
        ...TOWN_WEATHER72.map((w) => mkBtn(`${prefs.townWeather72 === w.id ? "✓ " : ""}${w.icon} ${w.label}`, () => {
          prefs.townWeather72 = w.id;
          teach.textContent = townTime72(prefs.townTime72, prefs.townAuto72, prefs.townWeather72).plain;
          setStatus(`${world.icon} ${teach.textContent}`); playCue("collect"); save(); paintLevels(); })),
        mkBtn(prefs.townMusic72 ? "🎵 Music on" : "🔇 Music off", () => { prefs.townMusic72 = !prefs.townMusic72; /* town music separate from global sound cues */
          teach.textContent = prefs.townMusic72 ? "🎵 Music on — original town cues inside the cartridge." : "🔇 Music off — town quiet, cues muted.";
          setStatus(`${world.icon} ${teach.textContent}`); if (prefs.townMusic72) playCue("collect"); save(); paintLevels(); }),
        mkBtn("⛲ Interact: Healing Fountain", () => { if (Math.hypot(st.x, st.z) > 6) { teach.textContent = "⛲ Healing Fountain is at town centre plaza — walk near it, then Y Interact heals hearts and shield."; setStatus(`${world.icon} ${teach.textContent}`); return; } const f72 = townFountain72(prefs.townHearts72, prefs.townShield72);
          prefs.townHearts72 = f72.heartsAfter; prefs.townShield72 = f72.shieldAfter;
          teach.textContent = f72.plain; setStatus(`${world.icon} ${f72.plain}`); playCue("collect"); save(); paintLevels(); paintHud(); }),
        mkBtn(prefs.townVr72 ? "🥽 Leave VR preview" : "🥽 Enter VR", () => { prefs.townVr72 = !prefs.townVr72;
          teach.textContent = townVr72(prefs.townVr72).plain; setStatus(`${world.icon} ${teach.textContent}`);
          playCue("collect"); save(); paintLevels(); }),
      ));
      t72.append(mkP("🕹️ Controls roomy raised: stick move ✝ cross joystick · drag camera · A Shoot Verse · Y Jump Talk Interact · X cartridge tool · LT Glide/Run · LB RB companion gifts · B Pause · pill back to Pie OS.", "teach"));
      levelsPanel.append(t72); stage.dataset.town72 = townPlan72(world.cartId).plain; }
    { const p73 = document.createElement("details"); p73.className = "rpg-open57 rpg-proof73";
      const p73Sum = document.createElement("summary");
      p73Sum.textContent = "🏰 Small Shalom proof — one cartridge, HUD minimal";
      p73.append(p73Sum, mkP(`🏰 ${proof73Plan(world.cartId, st.level, st.stage, st.chosen).plain}`, "teach"));
      levelsPanel.append(p73); }
    { const p75 = document.createElement("details"); p75.className = "rpg-open57 rpg-parts75";
      const p75Sum = document.createElement("summary"); p75Sum.textContent = "💎 Pie Duo parts — Duo hinge screens slots shelf pill pad title Pause save progress";
      p75.append(p75Sum, mkP(parts75Plan(world.cartId, prefs.cartLoaded, prefs.cartSlot2, prefs.hingeDeg, st.completed).plain, "teach"),
        mkP(parts75All().plain, "teach"));
      levelsPanel.append(p75); }
    { const h76 = document.createElement("details"); h76.className = "rpg-open57 rpg-hardware76";
      const h76Sum = document.createElement("summary"); h76Sum.textContent = "🎮 Virtual hardware + cartridge play — fix inconsistencies";
      h76.append(h76Sum, mkP(hardware76Plan(world.cartId, prefs.cartLoaded, prefs.cartSlot2, prefs.hingeDeg, 100).plain, "teach"),
        mkP(hardware76All().plain, "teach"), mkP(cartridgePlay76(world.cartId, prefs.distinct62).plain, "teach"),
        mkP(osDoors76().plain, "teach"), mkP(display76(prefs.displayMode, world.cartId).plain, "teach"),
        mkP(journey76().plain, "teach"), mkP(cad76().plain, "teach"));
      levelsPanel.append(h76); stage.dataset.hardware76 = hardware76Plan(world.cartId, prefs.cartLoaded, prefs.cartSlot2, prefs.hingeDeg, 100).plain; }
    { const pf77 = document.createElement("details"); pf77.className = "rpg-open57 rpg-perfect77"; pf77.open = true;
      const pf77Sum = document.createElement("summary");
      const perfect77Plan = perfection77(world.cartId, prefs.cartLoaded, prefs.cartSlot2, prefs.hingeDeg);
      pf77Sum.textContent = `✝️ Perfection v7.8 — Duo OS hardware cartridge play save pad pill · missing ${perfect77Plan.missing.length}`;
      const mus77 = museumRoute77([...(prefs.rpg["alef-bet-journey"]?.cards ?? []), ...st.cards], prefs.feastAck71,
        [prefs.cartLoaded, prefs.cartSlot2].filter((x): x is string => Boolean(x)));
      pf77.append(pf77Sum, mkP(perfect77Plan.plain, "teach"),
        mkP(`🎮 ${cartridgePlay77(world.cartId, prefs.distinct62).plain}`, "teach"),
        mkP(`🕹️ ${padLayout77(window.innerWidth, window.innerHeight, world.cartId).plain} ${geometry77(window.innerWidth, window.innerHeight, world.cartId).plain}`, "teach"),
        mkP(`🧭 ${journey77().plain}`, "teach"),
        mkP(`🖼️ ${mus77.plain}`, "teach"),
        appRow(mkBtn(mus77.action === "open-seated" ? "🖼️ Open Museum cartridge" : "🖼️ Museum — Library, grab + insert", () => {
          const slot77 = cartInside("gallery");
          if (slot77) openCartridge(slot77);
          else { openInfo("library"); setStatus("🖼️ Museum — grab the Gallery cartridge from the Library shelf and insert it yourself. Cards show only after acquired, feast after acknowledging."); }
          playCue("collect"); save();
        })),
        mkP(`🗺️ ${roadmap77().plain}`, "teach"),
        mkP(perfectionAll77().plain, "teach"));
      levelsPanel.append(pf77); stage.dataset.perfect77 = perfect77Plan.plain; stage.dataset.roadmap77 = roadmap77().plain; stage.dataset.museum77 = mus77.plain; }
    levelsPanel.append(gfx78TogglePanel(() => paintLevels())); // v7.8 12 words toggles in Pause, live-applied
    if (journey74) { const j74 = document.createElement("details"); j74.className = "rpg-open57 rpg-journey74";
      const j74Sum = document.createElement("summary");
      j74Sum.textContent = "🏰 Journey 1 is this game — screenshot layout in play";
      j74.append(j74Sum, mkP(`🏰 ${journey74Plan(world.cartId, st.level, st.completed, st.chosen, prefs.townHearts72, prefs.townShield72, prefs.townMusic72, prefs.townTime72, prefs.townAuto72, prefs.townWeather72, prefs.townVr72).plain}`, "teach"),
        mkP(`📐 ${journey74Geometry(window.innerWidth, window.innerHeight).plain}`, "teach"));
      levelsPanel.append(j74); }
    const grid = document.createElement("div"); grid.className = "rpg-level-grid";
    rpgLevels(world).forEach((l) => {
      const done = st.completed.includes(l.n);
      const locked = l.n > st.unlocked;
      const finale77 = world.id === "alef-bet-journey" && l.n > 23;
      const b = mkBtn(`${done ? "✓" : locked ? "🔒" : "▶"} ${finale77 ? "★ Extra" : l.n} ${l.icon}`, () => {
        const r = rpgSelectLevel(world, prefs.rpg[world.id], l.n);
        if (r.locked) { setStatus(`🔒 Level ${l.n} locked — clear Level ${st.unlocked} first.`); buzz(); return; }
        prefs.rpg[world.id] = r.state; teach.textContent = finale77 ? `${l.icon} Finale extra (not counted in /23) — ${l.doText}` : `${l.icon} Level ${l.n} — ${l.doText}`;
        toggleLevels(false); save(); paintHud(); paintLeft(); paintTraps(); // v5.4 Pause cannot trap
        setStatus(`${world.icon} Level ${l.n} ${l.name} — progress and companions kept.`);
      });
      b.classList.toggle("current", l.n === st.level);
      b.setAttribute("aria-label", finale77 ? `Finale extra, not counted in 23, ${l.name}${done ? ", clear, replay" : locked ? ", locked" : ""}` : `Level ${l.n} ${l.name}${done ? ", clear, replay" : locked ? ", locked" : ""}`);
      grid.append(b);
    });
    levelsPanel.append(grid);
    levelsPanel.append(mkP(st.companions.length
      ? `Companions — choose up to two earned letters (chosen: ${st.chosen.join(" + ") || "none"}):`
      : "Companions — beat a level to earn your first letter companion.", "teach"));
    if (st.companions.length) levelsPanel.append(appRow(...st.companions.map((name) => {
      const letter = LETTERS.find((l) => l.name === name);
      const b = mkBtn(`${st.chosen.includes(name) ? "✓ " : ""}${letter?.glyph ?? ""} ${name}`, () => {
        const r = rpgToggleCompanion(world, prefs.rpg[world.id], name);
        prefs.rpg[world.id] = r.state; teach.textContent = r.message;
        setStatus(`${world.icon} ${r.message}`); save(); paintHud(); paintLeft(); paintLevels(); paintCompanions();
      });
      return b;
    })));
    { const cp62 = cardPlan62(st.cards, prefs.favCard62, rpgLevels(world).length);
      levelsPanel.append(mkP(`🃏 ${cp62.plain}${st.cards.includes("cluster-pie-piece-1") ? " · 🏆 Cluster Pie Piece Card — Level 1" : ""} Replay pays Pure Shekels, progress never resets.`, "teach"));
      if (cp62.earned.length) levelsPanel.append(appRow(...cp62.earned.slice(-12).map((card) => mkBtn(`${cp62.favourite === card ? "★ " : ""}🃏 ${card.replace("card-", "").replace("cluster-pie-piece-1", "Cluster Pie Piece")}`, () => {
        prefs.favCard62 = card; teach.textContent = `★ Favourite card ${card} — shines here, collection and Cluster Dual.`;
        setStatus(`${world.icon} ${teach.textContent}`); playCue("collect"); save(); paintLevels(); })))); }
  }
  function checkLevel() {
    const r = rpgLevelStep(world, prefs.rpg[world.id]);
    if (!r.event) return;
    prefs.rpg[world.id] = r.state;
    teach.textContent = r.message;
    setStatus(`${world.icon} ${r.message}`);
    if (r.event === "meet") { playCue("letter"); teachPill.hidden = false; teachPill.textContent = r.message; } // v5.2 action first, no quiz panel
    if (r.event === "complete") {
      teachPill.hidden = false; teachPill.textContent = `${r.message} B Pause → choose ${r.level.companion} to follow you.`; // v7.3 card revealed + companion choice, never auto-forced
      prefs.shekels += r.shekels;
      notice(`🏆 ${world.name} Level ${r.level.n} clear — Be a light. Be saved.`);
      snapshotCartSlice(world.cartId); // v3.9 card/companion on the cartridge now
      playCue("level-clear"); buzzKind("collect"); sparkles(); syncProfile();
    }
    save(); paintHud(); paintLeft(); if (!levelsPanel.hidden) paintLevels();
  }
  let giftAt53 = 0;
  function useGift(i: number) {
    if (performance.now() - giftAt53 < 600) return; giftAt53 = performance.now(); // v5.3 gift cooldown, movement/camera untouched
    if (!goldNightStarted) { teach.textContent = "🌅 Prep phase — companions wait for night. Tap Start Night when ready.";
      setStatus(`${world.icon} ${teach.textContent}`); return; }
    const r = rpgUseCompanion(world, prefs.rpg[world.id], i, performance.now() - pauseOffset53, [...sentHome]); // v7.1 game clock
    prefs.rpg[world.id] = r.state;
    const chosen54 = prefs.rpg[world.id].chosen[i];
    teach.textContent = chosen54 ? `${r.message} ${letterAbility54(chosen54).plain}` : r.message;
    setStatus(`${world.icon} ${teach.textContent}`);
    if (r.sent !== null) { if (sceneAction51) sendBotHome(r.sent);
      else if (!sentHome.has(r.sent)) { sentHome.add(r.sent);
        const st51 = prefs.rpg[world.id]; st51.home += 1; st51.score += 15;
        st51.botsHome = [...sentHome]; checkLevel(); } }
    save(); paintHud(); paintLeft();
  }
  let paintTraps: () => void = () => {};
  let paintCompanions: () => void = () => {};


  /* v4.7 P0 black screen still on Cohen's phone: automatic
   * playable 2.5D fallback of the SAME world — roam,
   * neighbours teach, objective, pad — never black, never
   * only Retry. Diagnostic line names what failed. */
  let fallbackStarted = false;
  function startFallback2D(reason: string) {
    if (fallbackStarted) return; fallbackStarted = true;
    const plan = fallbackPlan(reason);
    stage.querySelector(".rpg-canvas")?.remove();
    stage.querySelector(".rpg-fallback")?.remove();
    introCard.style.opacity = "0"; stage.classList.remove("rpg-intro");
    const cv = document.createElement("canvas");
    cv.className = "rpg-fallback-canvas"; cv.setAttribute("role", "img");
    cv.setAttribute("aria-label", `${world.name} 2.5D fallback — roam with joystick or D-pad, verse light sends green bots home righteous`);
    stage.prepend(cv);
    const diag = document.createElement("div"); diag.className = "rpg-diagnostic"; diag.setAttribute("role", "status");
    const dText = mkP(`${world.icon} ${plan.diagnostic} ${plan.label}.`, "teach");
    diag.append(dText, appRow(
      mkBtn("↻ Retry 3D", () => { fallbackStarted = false; renderRpg(world, extra, fn); syncSpanScreen(); }),
      mkBtn("⏸ Exit to Pie OS", () => exitToPieOs63())));
    stage.append(diag);
    setStatus(`${world.icon} ${world.name} — 2.5D fallback playing, progress kept. No black screen.`);
    const sent = new Set<number>(prefs.rpg[world.id].botsHome);
    const joyVec2 = { x: 0, z: 0 }; const keys2 = new Set<string>();
    let joyId2: number | null = null;
    joy.addEventListener("pointerdown", (e) => { joyId2 = e.pointerId; joy.setPointerCapture(e.pointerId); e.preventDefault(); });
    joy.addEventListener("pointermove", (e) => {
      if (joyId2 !== e.pointerId) return;
      const r = joy.getBoundingClientRect();
      const sv2 = stickVector((e.clientX - r.left - r.width / 2) / (r.width / 2),
        (e.clientY - r.top - r.height / 2) / (r.height / 2), prefs.padDeadzone); // v5.3 fallback same deadzone
      joyVec2.x = sv2.x; joyVec2.z = sv2.y;
    });
    const joyEnd = () => { joyId2 = null; joyVec2.x = 0; joyVec2.z = 0; };
    joy.addEventListener("pointerup", joyEnd); joy.addEventListener("pointercancel", joyEnd);
    /* v5.1 Verse/Glide wired before renderer (audit P0) —
     * fallback pad live, no double registration. */
    stage.addEventListener("keydown", (e) => { const k2 = e.key.toLowerCase(); keys2.add(k2);
      if (journey74 && !e.repeat) { // v7.4 fallback controls line true too
        if (k2 === " ") { e.preventDefault(); jump62Run(); }
        else if (k2 === "e") interactRun51();
        else if (k2 === "f") fallbackAction51();
        else if (k2 === "g") setShield74(true);
        else if (k2 === "shift") setRun74(true);
        else if (k2 === "q" || k2 === "r") useGift(k2 === "q" ? 0 : 1); } });
    stage.addEventListener("keyup", (e) => { const k2 = e.key.toLowerCase(); keys2.delete(k2);
      if (journey74 && k2 === "g") setShield74(false);
      if (journey74 && k2 === "shift") setRun74(false); });
    let alive2 = true, last2 = performance.now(), raf2 = 0;
    const paint2 = (t: number) => {
      if (!alive2) return;
      raf2 = requestAnimationFrame(paint2);
      const dt = Math.min(0.05, (t - last2) / 1000); last2 = t;
      let jx = joyVec2.x + dpadVec.x, jz = joyVec2.z + dpadVec.z;
      if (keys2.has("a") || keys2.has("arrowleft")) jx -= 1;
      if (keys2.has("d") || keys2.has("arrowright")) jx += 1;
      if (keys2.has("w") || keys2.has("arrowup")) jz -= 1;
      if (keys2.has("s") || keys2.has("arrowdown")) jz += 1;
      if ((jx || jz) && !paused53) { // v6.6 fix: Pause freezes fallback too
        const r = rpgMove(world, prefs.rpg[world.id], jx, jz, dt, boost ? 2.6 : 1.6);
        prefs.rpg[world.id] = r.state;
        if (prefs.mineMode66 && world.id === "gold-alone") { const b66 = GOLD_MINE66.bounds;
          r.state.x = Math.max(b66.minX, Math.min(b66.maxX, r.state.x));
          r.state.z = Math.max(b66.minZ, Math.min(b66.maxZ, r.state.z)); }
        if (r.found) { teach.textContent = `✨ ${r.found.teach}`; teachPill.hidden = false; teachPill.textContent = teach.textContent; }
        checkLevel(); paintHud();
      }
      const st = prefs.rpg[world.id];
      const w = cv.clientWidth || 360, h = cv.clientHeight || 480;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      const g = cv.getContext("2d"); if (!g) return;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sky = g.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, script49.sky); sky.addColorStop(0.55, script49.horizon); sky.addColorStop(0.56, world.ground); sky.addColorStop(1, world.ground);
      g.fillStyle = sky; g.fillRect(0, 0, w, h);
      const px = (x: number) => w / 2 + (x - st.x) * 14;
      const pz = (z: number) => h * 0.62 + (z - st.z) * 10;
      g.fillStyle = world.water; g.fillRect(0, pz(24), w, 26);
      /* v4.9 fallback golden path dots + boss crown parity. */
      g.fillStyle = "#f2c94c";
      path49.stops.forEach((stop, si) => {
        g.beginPath(); g.arc(px(stop.x), pz(stop.z), 7, 0, Math.PI * 2); g.fill();
        g.font = "16px serif"; g.textAlign = "center"; g.fillText(stop.icon, px(stop.x), pz(stop.z) - 12);
        void si;
      });
      if (spec55) { // v5.5 fallback parity: spec monument drawn + Y-interactive
        const mx = px(spec55.interactive.x), my = pz(spec55.interactive.z);
        g.strokeStyle = "#f2c94c"; g.lineWidth = 4;
        g.beginPath(); g.moveTo(mx - 20, my); g.lineTo(mx - 20, my - 44);
        g.lineTo(mx + 20, my - 44); g.lineTo(mx + 20, my); g.stroke();
        g.font = "26px serif"; g.textAlign = "center";
        g.fillText(spec55.interactive.icon, mx, my - 52);
        if (Math.hypot(spec55.interactive.x - st.x, spec55.interactive.z - st.z) < 6) {
          g.fillStyle = "#1e293b"; g.font = "700 12px system-ui";
          g.fillText(spec55.interactive.name, mx, my + 16); } }
      { const bp = bossPlan(world.id); const lv = rpgLevel(world, st.level);
        if (bp.boss && st.level === bp.level) { g.font = "40px serif"; g.textAlign = "center";
          g.fillText("👑", px(lv.x), pz(lv.z) - 30); } }
      if (town62) { // v5.6 fallback parity: futuristic sky lanes, bridges, holo signs
        SHALOM_SKY_LANES56.forEach((lane) => {
          g.strokeStyle = lane.color; g.lineWidth = 2; g.globalAlpha = 0.55;
          g.beginPath(); g.ellipse(w / 2, h * 0.2, lane.radius * 11, lane.radius * 3.2, 0, 0, Math.PI * 2); g.stroke();
          g.globalAlpha = 1;
          for (let ci = 0; ci < lane.cars; ci++) {
            const car = flyingCarStep56(t, lane.id, ci);
            g.font = "18px serif"; g.textAlign = "center";
            g.fillText("🚗", w / 2 + car.x * 11, h * 0.2 + car.z * 3.2 - (car.y - 9) * 4); }
        });
        SHALOM_BRIDGES56.forEach((br) => {
          g.strokeStyle = "#f2c94c"; g.lineWidth = 5;
          g.beginPath(); g.moveTo(px(br.x), pz(14.5)); g.lineTo(px(br.x), pz(21)); g.stroke();
          g.fillStyle = "#0e7490"; g.font = "700 13px Georgia, serif"; g.textAlign = "center";
          g.fillText(br.word, px(br.x), pz(16) - 8); });
        SHALOM_HOLO_SIGNS56.forEach((sg) => {
          if (Math.hypot(sg.x - st.x, sg.z - st.z) > 12) return;
          g.fillStyle = "#0284c7"; g.font = "900 17px Georgia, serif"; g.textAlign = "center";
          g.fillText(sg.word, px(sg.x), pz(sg.z) - 44); });
      }
      if (town62) { // v5.7 fallback parity: districts, secrets, doves
        OPEN_WORLD_DISTRICTS57.forEach((d) => {
          g.strokeStyle = d.color; g.lineWidth = 3;
          g.beginPath(); g.ellipse(px(d.x), pz(d.z), 52, 30, 0, 0, Math.PI * 2); g.stroke();
          g.font = "18px serif"; g.textAlign = "center"; g.fillText(d.icon, px(d.x), pz(d.z) - 40); });
        OPEN_WORLD_SECRETS57.forEach((sec) => {
          if (prefs.secrets57.includes(sec.id)) return;
          g.font = "16px serif"; g.textAlign = "center"; g.fillText(sec.icon, px(sec.x), pz(sec.z)); });
        for (let bi = 0; bi < 5; bi++) { const bird = birdsStep57(t, bi);
          g.font = "15px serif"; g.textAlign = "center";
          g.fillText("🕊️", w / 2 + bird.x * 11, h * 0.24 + bird.z * 3); } }
      if (town62) { // v5.8 fallback parity: 22 letter residents + Erie/Unity Pulse
        SHALOM_LETTERS58.forEach((sp) => {
          if (Math.hypot(sp.x - st.x, sp.z - st.z) > 14) return;
          g.globalAlpha = (st.letters58 ?? []).includes(sp.name) ? 0.45 : 1;
          g.fillStyle = sp.color; g.font = "900 24px Georgia, serif"; g.textAlign = "center";
          g.fillText(sp.glyph, px(sp.x), pz(sp.z) - 18); g.globalAlpha = 1;
          if (Math.hypot(sp.x - st.x, sp.z - st.z) < 5) { g.fillStyle = "#1e293b"; g.font = "700 11px system-ui";
            g.fillText(`${sp.name} · ${sp.home}`, px(sp.x), pz(sp.z) + 14); } });
        g.font = "26px serif"; g.textAlign = "center"; g.fillText("🛸", px(ERIE58.x), pz(ERIE58.z) - 30);
        g.fillStyle = "#4c1d95"; g.font = "700 11px system-ui";
        if (Math.hypot(ERIE58.x - st.x, ERIE58.z - st.z) < 7) g.fillText("Captain Erie · Unity Pulse", px(ERIE58.x), pz(ERIE58.z) + 14); }
      if (world.id === "gold-alone") { // v6.0 fallback parity: Future City districts + snowfall
        g.fillStyle = "rgba(255,255,255,.9)";
        for (let si = 0; si < 70; si++) { const sx = (Math.sin(si * 12.9898) * 0.5 + 0.5) * w;
          const sy = ((si * 37 + t / 18) % Math.max(1, h)); g.beginPath(); g.arc(sx, sy, 2, 0, Math.PI * 2); g.fill(); }
        GOLD_CITY60.forEach((sp) => {
          if (Math.hypot(sp.x - st.x, sp.z - st.z) > 16) return;
          g.globalAlpha = prefs.goldCity60.includes(sp.id) ? 0.5 : 1;
          g.strokeStyle = sp.color; g.lineWidth = 3;
          g.beginPath(); g.ellipse(px(sp.x), pz(sp.z), 44, 24, 0, 0, Math.PI * 2); g.stroke();
          g.font = "24px serif"; g.textAlign = "center"; g.fillText(sp.icon, px(sp.x), pz(sp.z) - 28); g.globalAlpha = 1;
          if (Math.hypot(sp.x - st.x, sp.z - st.z) < 6) { g.fillStyle = "#1e293b"; g.font = "700 11px system-ui";
            g.fillText(sp.name, px(sp.x), pz(sp.z) + 16); } }); }
      { // v6.5 fallback parity: tour rooms + props drawn, Y in Tour mode
        tourRooms65(world.id).forEach((r65) => {
          if (Math.hypot(r65.x - st.x, r65.z - st.z) > 16) return;
          g.strokeStyle = r65.color; g.lineWidth = 3;
          g.beginPath(); g.ellipse(px(r65.x), pz(r65.z), 48, 26, 0, 0, Math.PI * 2); g.stroke();
          g.font = "22px serif"; g.textAlign = "center"; g.fillText(r65.icon, px(r65.x), pz(r65.z) - 30);
          if (Math.hypot(r65.x - st.x, r65.z - st.z) < 6) { g.fillStyle = "#1e293b"; g.font = "700 11px system-ui";
            g.fillText(r65.name, px(r65.x), pz(r65.z) + 16); } });
        TOUR_PROPS65.filter((pr65) => tourRooms65(world.id).some((r65) => r65.id === pr65.roomId)).forEach((pr65) => {
          if (Math.hypot(pr65.x - st.x, pr65.z - st.z) > 14) return;
          g.globalAlpha = prefs.tourVisited65.includes(pr65.id) ? 0.5 : 1;
          g.font = "18px serif"; g.textAlign = "center"; g.fillText(pr65.icon, px(pr65.x), pz(pr65.z));
          g.globalAlpha = 1; }); }
      if (world.id === "gold-alone" && prefs.mineMode66) { // v6.6 fallback mine parity
        GOLD_MINE66.nuggets.forEach((n66) => { if (prefs.mineCollected66.includes(n66.id)) return;
          g.font = "20px serif"; g.textAlign = "center"; g.fillText("💎", px(n66.x), pz(n66.z)); });
        g.font = "30px serif"; g.textAlign = "center";
        g.fillText("🚪", px(GOLD_MINE66.exit.x), pz(GOLD_MINE66.exit.z) - 18);
        g.fillStyle = "#14532d"; g.font = "700 11px system-ui";
        g.fillText(`EXIT ${prefs.mineGold66}/20`, px(GOLD_MINE66.exit.x), pz(GOLD_MINE66.exit.z) + 14);
        mineBots66(prefs.mineTime66, [...mineStunned66]).forEach((b66) => {
          g.globalAlpha = b66.stunned ? 0.45 : 1; g.font = "24px serif"; g.textAlign = "center";
          g.fillText("🤖", px(b66.x), pz(b66.z)); g.globalAlpha = 1; }); }
      world.places.forEach((pl) => {
        const x = px(pl.x), y = pz(pl.z); if (x < -60 || x > w + 60 || y < 0 || y > h) return;
        g.fillStyle = town62 ? "rgba(186,230,253,.92)" : "#fff7e0"; g.fillRect(x - 22, y - 34, 44, 34);
        g.fillStyle = world.accent; g.beginPath(); g.moveTo(x - 26, y - 34); g.lineTo(x, y - 52); g.lineTo(x + 26, y - 34); g.fill();
        g.fillStyle = "#1e293b"; g.font = "700 11px system-ui"; g.textAlign = "center";
        if (Math.hypot(pl.x - st.x, pl.z - st.z) < 14) g.fillText(pl.name, x, y + 14);
      });
      world.glyphs.forEach((gl) => {
        if (st.found.includes(gl.id)) return;
        g.font = "900 30px Georgia, serif"; g.textAlign = "center"; g.fillStyle = "#ffe9a8";
        g.fillText(gl.glyph, px(gl.x), pz(gl.z));
      });
      (RPG_NEIGHBOURS[world.id] ?? []).forEach((n, ni) => {
        const pos = rpgNeighbourPos(world, ni, t);
        const x = px(pos.x), y = pz(pos.z); if (x < -30 || x > w + 30) return;
        g.font = "24px serif"; g.textAlign = "center"; g.fillText("🧑", x, y);
        if (Math.hypot(pos.x - st.x, pos.z - st.z) < 5) {
          g.fillStyle = "#1e293b"; g.font = "700 12px system-ui";
          g.fillText(`${n.name}: ${n.word}`, x, y - 26);
          teachPill.hidden = false; teachPill.textContent = `💬 ${n.name} — ${n.teach}`;
        }
      });
      for (let i = 0; goldNightStarted && i < world.bots; i++) {
        const b = rpgBotPos(world, i, t, [...sent]); if (b.home) continue;
        g.font = "26px serif"; g.textAlign = "center"; g.fillText("🤖", px(b.x), pz(b.z));
      }
      g.font = "34px serif"; g.textAlign = "center"; g.fillText("🧑‍🎓", w / 2, h * 0.62);
      g.fillStyle = "#b8860b"; g.font = "900 20px Georgia, serif";
      g.fillText(st.chosen.map((n) => `${LETTERS.find((l) => l.name === n)?.glyph ?? ""} ${n}`).join(" · "), w / 2, h * 0.62 - 40); // v6.8 companion names follow in fallback too
    };
    raf2 = requestAnimationFrame(paint2);
    paintHud(); paintLeft();
    rpgCleanup = () => { alive2 = false; cancelAnimationFrame(raf2); save(); stage.remove();
      const host = document.getElementById("span-game"); if (host) host.innerHTML = ""; };
  }

  suspendRoomGl(); // v4.7 one active context — room released first
  let renderer: THREE.WebGLRenderer | null = null;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, failIfMajorPerformanceCaveat: false }); // v4.7 lighter context for Cohen phone
  } catch { renderer = null; }
  if (!renderer) {
    startFallback2D("3D could not start on this device"); // v4.7 auto playable fallback, never black
    return;
  }
  /* v4.3 graphics when needed: quality plan gates shadows,
   * grass, halos and resolution so premium never heats. */
  const gfx = graphicsPlan({ cores: navigator.hardwareConcurrency,
    memoryGb: (navigator as { deviceMemory?: number }).deviceMemory,
    saveData: (navigator as { connection?: { saveData?: boolean } }).connection?.saveData,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches });
  let gfxDpr = Math.min(window.devicePixelRatio || 1, gfx.dprCap);
  renderer.setPixelRatio(gfxDpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; // tone mapping polish
  renderer.toneMappingExposure = Math.max(script49.exposure, renderPlan69(16, gfxDpr, false).exposure); // v6.9 aurora exposure lift
  if (gfx.shadowMap > 0) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  renderer.setClearColor(new THREE.Color(script49.sky), 1); // v4.6 sky, never black
  let contextRetried = false;
  renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault();
    alive = false; cancelAnimationFrame(raf); // v4.6 stop rendering into a dead context
    teach.textContent = "3D context lost — 2.5D fallback playing, progress kept.";
    startFallback2D("Graphics context lost on this device"); // v4.7 auto fallback
  });
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    if (contextRetried) return; contextRetried = true; // v4.6 restored context rebuilds once, never stays black
    renderRpg(world, extra, fn); syncSpanScreen();
  });
  renderer.domElement.className = "rpg-canvas";
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(script49.sky); // v4.9 colour script dawn/golden/twilight/night
  scene.fog = new THREE.Fog(new THREE.Color(script49.fog), 30, 68);
  /* v4.1 gradient sky dome — one draw, cinematic depth. */
  {
    const c = document.createElement("canvas"); c.width = 4; c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, world.night ? "#081a4a" : script49.sky);
    grad.addColorStop(0.55, script49.sky);
    grad.addColorStop(1, script49.horizon); // v4.9 vivid horizon
    g.fillStyle = grad; g.fillRect(0, 0, 4, 128);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(70, 20, 14),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false }));
    dome.position.y = 6; scene.add(dome);
  }
  const camera = new THREE.PerspectiveCamera(58, 16 / 10, 0.1, 120);
  /* v4.3 HDRI lighting when needed: procedural environment
   * tinted by this world through PMREM — gold and water
   * finally have something to reflect. One-time cost. */
  let envTarget: THREE.WebGLRenderTarget | null = null;
  try {
    const ec = document.createElement("canvas"); ec.width = 256; ec.height = 128;
    const eg = ec.getContext("2d")!;
    const grad = eg.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, world.sky); grad.addColorStop(0.55, world.accent);
    grad.addColorStop(0.78, world.water); grad.addColorStop(1, world.ground);
    eg.fillStyle = grad; eg.fillRect(0, 0, 256, 128);
    eg.fillStyle = "#ffffff"; eg.fillRect(36, 16, 52, 10); eg.fillRect(172, 12, 58, 10);
    eg.fillStyle = "rgba(255,233,168,.95)"; eg.fillRect(100, 42, 60, 7);
    const envTex = new THREE.CanvasTexture(ec);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    envTarget = pmrem.fromEquirectangular(envTex);
    scene.environment = envTarget.texture;
    envTex.dispose(); pmrem.dispose();
  } catch { /* hemisphere + sun still light the world */ }
  scene.add(new THREE.HemisphereLight(0xffffff, new THREE.Color(world.ground), world.night ? 0.65 : 0.95));
  const sun = new THREE.DirectionalLight(new THREE.Color(script49.sun), script49.sunI); // v4.9 colour script sun
  sun.position.set(14, 22, 8);
  if (gfx.shadowMap > 0) { // one crisp caster, tight to the roam
    sun.castShadow = true;
    sun.shadow.mapSize.set(gfx.shadowMap, gfx.shadowMap);
    sun.shadow.camera.left = -20; sun.shadow.camera.right = 20;
    sun.shadow.camera.top = 20; sun.shadow.camera.bottom = -20;
    sun.shadow.camera.near = 4; sun.shadow.camera.far = 55;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  }
  scene.add(sun);
  { /* v6.9 aurora liquid-glass neon lights every world */
    const auroraCyan69 = new THREE.PointLight(0x22d3ee, 26, 42); auroraCyan69.position.set(-12, 9, -8); scene.add(auroraCyan69);
    const auroraViolet69 = new THREE.PointLight(0xa855f7, 20, 42); auroraViolet69.position.set(12, 8, -10); scene.add(auroraViolet69);
    const auroraGold69 = new THREE.PointLight(0xffd166, 18, 36); auroraGold69.position.set(0, 6, 10); scene.add(auroraGold69);
    const rim69 = new THREE.DirectionalLight(0x64dfdf, 1.1); rim69.position.set(-8, 6, -12); scene.add(rim69);
  }
  const std = (color: string, rough = 0.75) =>
    new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: rough, metalness: 0.05,
      envMapIntensity: rough > 0.7 ? 0.45 : 0.9 }); // matte stays matte, gloss answers light
  const aoBlobs78: THREE.Mesh[] = []; // v7.8 AO-lite contact discs, toggleable
  const sssMats78: THREE.MeshStandardMaterial[] = []; // v7.8 subsurface-approx emissive mats
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2c94c, roughness: 0.28, metalness: 0.75, emissive: 0x6b4e00, emissiveIntensity: 0.3, envMapIntensity: 1.25 });
  const box = (w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); return m;
  };
  /* v4.3 procedural detail when needed: normal + roughness
   * maps generated once from speckle height — material
   * detail with no downloads and no extra passes. */
  const detailTex = (kind: "normal" | "rough" | "water") => {
    const c = document.createElement("canvas"); c.width = 128; c.height = 128;
    const g = c.getContext("2d")!;
    if (kind === "normal") {
      g.fillStyle = "rgb(128,128,255)"; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 500; i++) {
        const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * 128, y = (Math.cos(i * 7.233) * 0.5 + 0.5) * 128;
        g.fillStyle = i % 2 ? "rgb(150,118,255)" : "rgb(106,140,255)";
        g.fillRect(x, y, 4, 4);
      }
    } else if (kind === "rough") {
      g.fillStyle = "#e8e8e8"; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 400; i++) {
        g.fillStyle = i % 3 ? "rgba(160,160,160,.5)" : "rgba(255,255,255,.6)";
        g.fillRect((Math.sin(i * 9.7) * 0.5 + 0.5) * 128, (Math.cos(i * 5.3) * 0.5 + 0.5) * 128, 5, 5);
      }
    } else {
      g.fillStyle = "rgb(128,128,255)"; g.fillRect(0, 0, 128, 128);
      for (let y = 0; y < 128; y += 4) for (let x = 0; x < 128; x += 4) {
        const v = Math.sin((x + y) * 0.22) * 26 + Math.cos(x * 0.31) * 18;
        g.fillStyle = `rgb(${128 + v},${128 - v},255)`; g.fillRect(x, y, 4, 4);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  };
  const groundNormal = detailTex("normal"); groundNormal.repeat.set(9, 9);
  const groundRough = detailTex("rough"); groundRough.repeat.set(9, 9);
  const waterNormal = detailTex("water"); waterNormal.repeat.set(6, 2);
  const fountainNormal = detailTex("water"); fountainNormal.repeat.set(2, 2);
  /* Ground, paths, water — the town you roam. */
  const groundTex = (() => {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const g = c.getContext("2d")!;
    g.fillStyle = world.ground; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) for (let x = 0; x < 256; x += 4) {
      const n78 = noise78(78, x / 36, y / 36); // v7.8 procedural noise field, same function QA executes
      g.fillStyle = n78 > 0.5 ? `rgba(255,255,255,${(n78 - 0.5) * 0.22})` : `rgba(0,0,0,${(0.5 - n78) * 0.26})`;
      g.fillRect(x, y, 4, 4);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(9, 9);
    tex.colorSpace = THREE.SRGBColorSpace; return tex;
  })();
  const ground = new THREE.Mesh(new THREE.CircleGeometry(24, 40),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.95,
      normalMap: groundNormal, normalScale: new THREE.Vector2(0.35, 0.35),
      roughnessMap: groundRough, envMapIntensity: 0.35 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = gfx.shadowMap > 0; scene.add(ground);
  const pathMat = std("#e8dcc0", 0.9);
  [[0, 0, 2.4, 36, 0], [0, 0, 36, 2.4, 0]].forEach(([x, z, w, d]) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), pathMat);
    p.rotation.x = -Math.PI / 2; p.position.set(x, 0.02, z);
    p.receiveShadow = gfx.shadowMap > 0; scene.add(p);
  });
  const river = new THREE.Mesh(new THREE.PlaneGeometry(48, 4.4),
    new THREE.MeshStandardMaterial({ color: new THREE.Color(world.water), roughness: 0.12, metalness: 0.05,
      normalMap: waterNormal, normalScale: new THREE.Vector2(0.55, 0.55),
      envMapIntensity: 1.3, transparent: true, opacity: 0.9 })); // living water, env reflection
  river.rotation.x = -Math.PI / 2; river.position.set(0, 0.03, 19.5); scene.add(river);
  /* Places: stone buildings, roofs, gold cross finials, signs. */
  const placeSigns: { pl: (typeof world.places)[number]; sign: THREE.Sprite }[] = [];
  world.places.forEach((pl) => {
    const grp = new THREE.Group(); grp.position.set(pl.x, 0, pl.z);
    const blob = new THREE.Mesh(new THREE.CircleGeometry(2.9, 20),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: gfx.shadowMap > 0 ? 0.08 : 0.18, depthWrite: false })); // baked AO contact
    blob.rotation.x = -Math.PI / 2; blob.position.set(0.5, 0.015, 0.5); grp.add(blob); aoBlobs78.push(blob);
    const hall = box(3.4, pl.h, 3.4, std(pl.color, 0.85), 0, pl.h / 2, 0); // limestone matte
    hall.castShadow = gfx.shadowMap > 0; hall.receiveShadow = gfx.shadowMap > 0; grp.add(hall);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.5, 4), std(world.night ? "#1d3468" : "#8a5a2b"));
    roof.position.y = pl.h + 0.75; roof.rotation.y = Math.PI / 4;
    roof.castShadow = gfx.shadowMap > 0; grp.add(roof);
    grp.add(box(0.14, 0.9, 0.14, goldMat, 0, pl.h + 1.8, 0), box(0.55, 0.14, 0.14, goldMat, 0, pl.h + 1.95, 0));
    grp.add(box(0.9, 1.5, 0.1, std("#3a2a18"), 0, 0.75, 1.73));
    const winMat = new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xf2c94c, emissiveIntensity: world.night ? 1.4 : 0.55 }); sssMats78.push(winMat);
    [-1, 1].forEach((sx) => grp.add(box(0.55, 0.7, 0.08, winMat, sx, pl.h * 0.58, 1.73)));
    /* v4.9 vivid intentional: coloured awning + banner per
     * place, family palette cycle, readable silhouette. */
    const vividCols = ["#e11d48", "#2563eb", "#059669", "#d97706", "#7c3aed", "#0891b2"];
    const vc = vividCols[world.places.indexOf(pl) % vividCols.length];
    const awning = box(2.2, 0.12, 1.0, std(vc, 0.55), 0, 1.85, 2.05); awning.rotation.x = 0.42; grp.add(awning);
    grp.add(box(0.5, 1.15, 0.06, std(vc, 0.6), -1.45, pl.h * 0.62, 1.74));
    grp.add(box(0.5, 0.28, 0.07, goldMat, -1.45, pl.h * 0.62 + 0.42, 1.74));
    /* v5.1 family-colour trim — Bible ivory, Learn sapphire, Game coral, Museum amethyst, Storehouse teal */
    const famCol51 = libraryFamily(world.cartId).color;
    grp.add(box(3.5, 0.22, 0.1, std(famCol51, 0.45), 0, pl.h - 0.15, 1.74));
    grp.add(box(0.22, pl.h, 0.1, std(famCol51, 0.45), 1.62, pl.h / 2, 1.74));
    const sign = rpgTextSprite(pl.icon, "#ffffff", 110);
    sign.position.set(0, pl.h + 2.9, 0); sign.scale.set(1.7, 1.7, 1); grp.add(sign);
    placeSigns.push({ pl, sign });
    scene.add(grp);
  });
  /* v4.1 instanced scenery — trees, lamps, flowers, rocks
   * and the boundary fence each draw once, so the phone
   * spends its budget on the roam, not on repeats. */
  const dummy = new THREE.Object3D();
  const treeSpots: [number, number][] = [];
  for (let i = 0; i < 34; i++) {
    const a = i * 2.399963, r = 7.5 + (i % 6) * 2.1;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (world.places.some((pl) => Math.hypot(pl.x - x, pl.z - z) < 3.2)) continue;
    if (Math.abs(x) < 2.2 || Math.abs(z) < 2.2) continue;
    treeSpots.push([x, z]);
  }
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.18, 0.9, 6), std("#6b4a2a"), treeSpots.length);
  const canopies = new THREE.InstancedMesh(new THREE.ConeGeometry(0.95, 2.3, 7), std(world.night ? "#14532d" : "#1e7a4a"), treeSpots.length);
  treeSpots.forEach(([x, z], i) => {
    dummy.position.set(x, 0.45, z); dummy.rotation.set(0, i, 0); dummy.scale.setScalar(0.9 + (i % 4) * 0.14);
    dummy.updateMatrix(); trunks.setMatrixAt(i, dummy.matrix);
    dummy.position.y = 1.95; dummy.updateMatrix(); canopies.setMatrixAt(i, dummy.matrix);
  });
  trunks.castShadow = canopies.castShadow = gfx.shadowMap > 0;
  scene.add(trunks, canopies);
  const lampPosts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.05, 1.7, 6), std("#334155"), 10);
  const lampGlows = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xf2c94c, emissiveIntensity: 1.6 }), 10);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2, x = Math.cos(a) * 6.5, z = Math.sin(a) * 6.5;
    dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1);
    dummy.position.set(x, 0.85, z); dummy.updateMatrix(); lampPosts.setMatrixAt(i, dummy.matrix);
    dummy.position.y = 1.75; dummy.updateMatrix(); lampGlows.setMatrixAt(i, dummy.matrix);
  }
  scene.add(lampPosts, lampGlows);
  const flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 7, 7),
    new THREE.MeshStandardMaterial({ roughness: 0.6 }), 90);
  const flowerCols = ["#f472b6", "#f2c94c", "#ffffff", "#a78bfa", "#fb923c"].map((c) => new THREE.Color(c));
  for (let i = 0; i < 90; i++) {
    const a = i * 2.399963, r = 3 + (i % 13);
    dummy.position.set(Math.cos(a) * r, 0.16, Math.sin(a) * r);
    dummy.rotation.set(0, i, 0); dummy.scale.setScalar(0.8 + (i % 3) * 0.3);
    dummy.updateMatrix(); flowers.setMatrixAt(i, dummy.matrix);
    flowers.setColorAt(i, flowerCols[i % flowerCols.length]);
  }
  if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
  scene.add(flowers);
  const rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.34), std("#8b98a8", 0.95), 26);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.399963 + 1, r = 5 + (i % 11);
    dummy.position.set(Math.cos(a) * r, 0.16, Math.sin(a) * r);
    dummy.rotation.set(i, i * 2, 0); dummy.scale.set(1, 0.6, 1);
    dummy.updateMatrix(); rocks.setMatrixAt(i, dummy.matrix);
  }
  scene.add(rocks);
  /* v5.0 graphics step above: neighbourhood depth — ring of
   * houses with lit windows, hedges, extra lamps; instanced
   * where repeated, governor/DPR unchanged for phone smooth. */
  const houseCols = ["#f5e6c8", "#e8d5b5", "#dbeafe", "#fce7f3", "#dcfce7", "#fef3c7"];
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2 + 0.22, r = 20.5;
    const hx = Math.cos(a) * r, hz = Math.sin(a) * r;
    if (hz > 16) continue; // river side stays open
    const hg = new THREE.Group(); hg.position.set(hx, 0, hz); hg.rotation.y = -a + Math.PI / 2;
    const hh = 2.2 + (i % 3) * 0.7;
    hg.add(box(3.0, hh, 2.6, std(houseCols[i % houseCols.length], 0.85), 0, hh / 2, 0));
    const hr = new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.3, 4), std(world.night ? "#1d3468" : "#7c4a21"));
    hr.position.y = hh + 0.65; hr.rotation.y = Math.PI / 4; hg.add(hr);
    const hw = new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xf2c94c, emissiveIntensity: world.night ? 1.8 : 0.7 });
    [-0.8, 0.8].forEach((wx) => hg.add(box(0.5, 0.65, 0.08, hw, wx, hh * 0.55, 1.34)));
    hg.add(box(0.7, 1.2, 0.08, std("#3a2a18"), 0, 0.6, 1.34));
    scene.add(hg);
  }
  const hedges = new THREE.InstancedMesh(new THREE.BoxGeometry(1.6, 0.7, 0.7), std(world.night ? "#14532d" : "#2f9e6e", 0.95), 36);
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * Math.PI * 2, r = 16.5 + (i % 2) * 1.4;
    dummy.position.set(Math.cos(a) * r, 0.35, Math.sin(a) * r);
    dummy.rotation.set(0, -a, 0); dummy.scale.setScalar(1); dummy.updateMatrix();
    hedges.setMatrixAt(i, dummy.matrix);
  }
  scene.add(hedges);
  /* Boundary fence at the roam edge — the world reads held,
   * never an invisible wall. Gold posts, one instanced draw. */
  const fence = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.95, 0.12), goldMat, 72);
  for (let i = 0; i < 72; i++) {
    const a = i / 72 * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 18.2, 0.48, Math.sin(a) * 18.2);
    dummy.rotation.set(0, -a, 0); dummy.scale.setScalar(1);
    dummy.updateMatrix(); fence.setMatrixAt(i, dummy.matrix);
  }
  scene.add(fence);
  /* v4.3 grass when needed: one instanced draw of tufts,
   * tinted per world, clear of paths, places and river.
   * Static — no wind shader heating the phone. */
  {
    const tuft = new THREE.ConeGeometry(0.16, 0.5, 5);
    const grassMat = new THREE.MeshStandardMaterial({ roughness: 0.9, envMapIntensity: 0.3 });
    const grass = new THREE.InstancedMesh(tuft, grassMat, gfx.grass);
    const base = new THREE.Color(world.night ? "#14532d" : world.ground);
    const tint = new THREE.Color();
    let placed = 0;
    for (let i = 0; i < gfx.grass * 3 && placed < gfx.grass; i++) {
      const a = i * 2.399963 + 0.7, r = 2.8 + ((i * 37) % 145) / 10;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (Math.abs(x) < 1.7 || Math.abs(z) < 1.7 || z > 16.4) continue;
      if (world.places.some((pl) => Math.hypot(pl.x - x, pl.z - z) < 2.6)) continue;
      dummy.position.set(x, 0.22, z);
      dummy.rotation.set((i % 5 - 2) * 0.06, i * 1.7, (i % 3 - 1) * 0.08);
      dummy.scale.set(1, 0.8 + (i % 5) * 0.18, 1);
      dummy.updateMatrix(); grass.setMatrixAt(placed, dummy.matrix);
      tint.copy(base).offsetHSL(0.01 * (i % 4), 0.05, (i % 6) * 0.018);
      grass.setColorAt(placed, tint);
      placed++;
    }
    grass.count = placed;
    if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
    scene.add(grass);
  }
  /* v4.3 bloom when needed: additive halo sprites on lamps
   * instead of a full-screen bloom pass. */
  const haloTex = (() => {
    const c = document.createElement("canvas"); c.width = 128; c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 2, 64, 64, 62);
    grad.addColorStop(0, "rgba(255,243,196,.85)");
    grad.addColorStop(0.4, "rgba(242,201,76,.32)");
    grad.addColorStop(1, "rgba(242,201,76,0)");
    g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const halo = (x: number, y: number, z: number, scale: number, opacity = 0.8) => {
    if (!gfx.halos) return null;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true,
      opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    sp.position.set(x, y, z); sp.scale.set(scale, scale, 1); scene.add(sp);
    return sp;
  };
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2;
    halo(Math.cos(a) * 6.5, 1.75, Math.sin(a) * 6.5, 1.7, world.night ? 0.95 : 0.55);
  }
  world.glyphs.forEach((g) => halo(g.x, 1.35, g.z, 2.6, 0.6));
  /* Drifting clouds (day) — soft sprites, slow, honest. */
  const cloudGroup = new THREE.Group();
  if (!world.night) {
    for (let i = 0; i < 7; i++) {
      const cloud = rpgTextSprite("☁️", "#ffffff", 120);
      cloud.scale.set(9, 4.5, 1);
      cloud.position.set(-30 + i * 10, 15 + (i % 3) * 2.5, -24 - (i % 4) * 5);
      (cloud.material as THREE.SpriteMaterial).opacity = 0.75;
      cloudGroup.add(cloud);
    }
  }
  scene.add(cloudGroup);
  /* Centre fountain / lamp heart — holy-water sparkle rising. */
  const fountain = new THREE.Group(); fountain.position.set(0, 0, 0);
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.9, 0.5, 22), std("#e7d8b7", 0.85));
  basin.position.y = 0.25; basin.castShadow = gfx.shadowMap > 0; fountain.add(basin);
  const fWater = new THREE.Mesh(new THREE.CircleGeometry(1.5, 22),
    new THREE.MeshStandardMaterial({ color: new THREE.Color(world.water), roughness: 0.1,
      normalMap: fountainNormal, normalScale: new THREE.Vector2(0.5, 0.5),
      envMapIntensity: 1.35, transparent: true, opacity: 0.92 })); // holy water sparkle
  fWater.rotation.x = -Math.PI / 2; fWater.position.y = 0.52; fountain.add(fWater);
  fountain.add(box(0.12, 1.15, 0.12, goldMat, 0, 1.1, 0), box(0.62, 0.12, 0.12, goldMat, 0, 1.28, 0));
  const dropGeo = new THREE.BufferGeometry();
  const dropPts = new Float32Array(90 * 3);
  for (let i = 0; i < 90; i++) {
    const a = i * 2.399963, r = 0.25 + (i % 7) * 0.16;
    dropPts[i * 3] = Math.cos(a) * r; dropPts[i * 3 + 1] = 0.6 + (i % 11) * 0.13; dropPts[i * 3 + 2] = Math.sin(a) * r;
  }
  dropGeo.setAttribute("position", new THREE.BufferAttribute(dropPts, 3));
  const drops = new THREE.Points(dropGeo,
    new THREE.PointsMaterial({ color: 0xbfe9ff, size: 0.09, transparent: true, opacity: 0.85 }));
  fountain.add(drops);
  scene.add(fountain);
  /* v5.4 living town: hoverboard ramps, encounter markers,
   * restoration lamps brighten as districts are restored. */
  HOVER_RAMPS54.forEach((rp) => { const ramp = box(2.4, 0.18, 3.2, goldMat, rp.x, 0.35, rp.z);
    ramp.rotation.x = -0.38; scene.add(ramp); halo(rp.x, 1.2, rp.z, 1.6, 0.7); });
  ENCOUNTERS54.forEach((enc, i) => { const a54 = i / ENCOUNTERS54.length * Math.PI * 2;
    const done54 = prefs.encountersDone.includes(enc.id);
    halo(Math.cos(a54) * 11, 2.1, Math.sin(a54) * 11, done54 ? 1.2 : 2.0, done54 ? 0.35 : 0.8); });
  RESTORATION54.forEach((rst, i) => { const lit54 = prefs.restoredDistricts.includes(rst.id);
    const lamp54 = box(0.16, 1.5, 0.16, goldMat, -12 + i * 8, 0.75, 12);
    scene.add(lamp54); halo(-12 + i * 8, 1.8, 12, lit54 ? 2.4 : 0.9, lit54 ? 0.95 : 0.3); });
  /* v5.5 spec monument in every world: crystal arch in the
   * cartridge palette, floating icon, gold ring — visible
   * from spawn, Y-interactive (interactRun51). Gold Alone
   * also gets its glass mansion facade + cast figures. */
  if (spec55) {
    const mon = new THREE.Group(); mon.position.set(spec55.interactive.x, 0, spec55.interactive.z);
    const famMat55 = std(spec55.design.palette[2], 0.4);
    const glassMat55 = new THREE.MeshStandardMaterial({ color: new THREE.Color(spec55.design.palette[0]),
      transparent: true, opacity: 0.55, roughness: 0.15, metalness: 0.1, envMapIntensity: 1.2 });
    mon.add(box(0.28, 3.4, 0.28, glassMat55, -1.5, 1.7, 0), box(0.28, 3.4, 0.28, glassMat55, 1.5, 1.7, 0),
      box(3.3, 0.34, 0.34, goldMat, 0, 3.55, 0), box(2.2, 0.16, 2.2, famMat55, 0, 0.08, 0));
    const monRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.09, 10, 36), goldMat);
    monRing.rotation.x = Math.PI / 2; monRing.position.y = 0.18; mon.add(monRing);
    const monIcon = rpgTextSprite(spec55.interactive.icon, "#ffe9a8", 100);
    monIcon.position.y = 4.5; monIcon.scale.set(1.6, 1.6, 1); mon.add(monIcon);
    const monCross = new THREE.Group();
    monCross.add(box(0.14, 0.95, 0.14, goldMat, 0, 0, 0), box(0.58, 0.14, 0.14, goldMat, 0, 0.16, 0));
    monCross.position.y = 4.05; mon.add(monCross);
    scene.add(mon); halo(spec55.interactive.x, 2.2, spec55.interactive.z, 3.0, 0.85);
    if (world.id === "gold-alone") {
      const mansion = new THREE.Group(); mansion.position.set(0, 0, -16.5);
      const glassWall = new THREE.MeshStandardMaterial({ color: 0x9fd8ff, transparent: true,
        opacity: 0.42, roughness: 0.1, metalness: 0.15, envMapIntensity: 1.4 });
      mansion.add(box(11, 4.6, 0.35, glassWall, 0, 2.3, 0));
      mansion.add(box(11.6, 0.4, 1.6, goldMat, 0, 4.85, 0));
      mansion.add(box(1.5, 2.7, 0.22, std("#3a2a18", 0.6), 0, 1.35, 0.25));
      const win55 = new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xf2c94c, emissiveIntensity: 1.7 });
      [-4.2, -2.4, 2.4, 4.2].forEach((wx) => mansion.add(box(1.2, 1.5, 0.14, win55, wx, 2.7, 0.24)));
      [-5.5, 5.5].forEach((px) => mansion.add(box(0.4, 4.6, 0.5, goldMat, px, 2.3, 0)));
      const lamp55 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf2c94c, emissiveIntensity: 1.9 }));
      lamp55.position.set(0, 5.9, 0); mansion.add(lamp55);
      const mansionSign = rpgTextSprite("👑", "#ffe9a8", 100);
      mansionSign.position.y = 7.0; mansionSign.scale.set(1.8, 1.8, 1); mansion.add(mansionSign);
      scene.add(mansion); halo(0, 5.9, -16.5, 4.2, 0.95);
      // Cast figures on the lane: neighbours wave, intruder waits kind
      const cast55: [string, string, number, number][] = [
        ["Miriam", "#e11d48", -7.5, 11], ["Ezra", "#2563eb", 7.5, 11], ["Intruder", "#b8860b", 13.5, -13]];
      cast55.forEach(([nm, col, cx, cz]) => {
        const fig = new THREE.Group(); fig.position.set(cx, 0, cz);
        fig.add(box(0.5, 0.9, 0.36, std(col, 0.6), 0, 0.78, 0));
        const fh = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 14), std("#d9a066", 0.65));
        fh.position.y = 1.52; fig.add(fh);
        const fl = rpgTextSprite(nm === "Intruder" ? "👑" : "✝", "#ffe9a8", 84);
        fl.position.y = 2.3; fl.scale.set(1.0, 1.0, 1); fig.add(fl);
        scene.add(fig); halo(cx, 1.6, cz, 1.5, 0.6);
      });
    }
  }
  { // v6.5 tour rooms/props in 3D: room pads, prop plinths, near icons
    tourRooms65(world.id).forEach((r65) => {
      const pad65 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.14, 28),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(r65.color), transparent: true, opacity: 0.32, roughness: 0.35 }));
      pad65.position.set(r65.x, 0.08, r65.z); scene.add(pad65);
      const ring65 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.07, 8, 40), goldMat);
      ring65.rotation.x = Math.PI / 2; ring65.position.set(r65.x, 0.16, r65.z); scene.add(ring65);
      const rIcon65 = rpgTextSprite(r65.icon, "#ffe9a8", 88);
      rIcon65.position.set(r65.x, 3.0, r65.z); rIcon65.scale.set(1.35, 1.35, 1); scene.add(rIcon65);
      halo(r65.x, 1.8, r65.z, 2.4, 0.55); });
    TOUR_PROPS65.filter((pr65) => tourRooms65(world.id).some((r65) => r65.id === pr65.roomId)).forEach((pr65) => {
      const found65 = prefs.tourVisited65.includes(pr65.id);
      scene.add(box(0.55, 0.8, 0.55, std(found65 ? "#94a3b8" : "#f2c94c", 0.4), pr65.x, 0.4, pr65.z));
      const pIcon65 = rpgTextSprite(pr65.icon, "#fff3c4", 80);
      pIcon65.position.set(pr65.x, 1.55, pr65.z); pIcon65.scale.set(1.05, 1.05, 1); scene.add(pIcon65);
      halo(pr65.x, 1.1, pr65.z, 1.25, found65 ? 0.25 : 0.6); }); }
  if (world.id === "gold-alone") { // v6.6 fix: Future City built once in scene (was Y handler: duplication + fallback crash)
    const snowGlass60 = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true,
      opacity: 0.5, roughness: 0.08, metalness: 0.15, envMapIntensity: 1.5 });
    const snowMat60 = std("#f8fafc", 0.35);
    GOLD_CITY60.forEach((sp, si) => {
      const done60 = prefs.goldCity60.includes(sp.id);
      const ring60 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.08, 8, 40),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(sp.color), transparent: true, opacity: done60 ? 0.35 : 0.75 }));
      ring60.rotation.x = Math.PI / 2; ring60.position.set(sp.x, 0.14, sp.z); scene.add(ring60);
      const tower60 = box(1.5, 3.2 + (si % 3), 1.5, snowGlass60, sp.x - 1.8, (3.2 + (si % 3)) / 2, sp.z - 1.4);
      tower60.castShadow = gfx.shadowMap > 0; scene.add(tower60);
      const roof60 = new THREE.Mesh(new THREE.ConeGeometry(1.35, 1.1, 4), snowMat60);
      roof60.position.set(sp.x - 1.8, 3.2 + (si % 3) + 0.55, sp.z - 1.4); roof60.rotation.y = Math.PI / 4; scene.add(roof60);
      const win60 = new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xf2c94c, emissiveIntensity: done60 ? 1.9 : 1.2 });
      scene.add(box(0.7, 0.9, 0.1, win60, sp.x - 1.8, 1.7, sp.z - 0.62));
      if (sp.kind === "secret" || sp.id === "snow-lane") for (let ti = 0; ti < 3; ti++) {
        const pine60 = new THREE.Mesh(new THREE.ConeGeometry(0.75, 2.6, 8), std("#166534", 0.8));
        pine60.position.set(sp.x + 1.6 + ti * 0.9, 1.3, sp.z - 1.2 + ti * 0.7); scene.add(pine60);
        const cap60 = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.8, 8), snowMat60);
        cap60.position.set(sp.x + 1.6 + ti * 0.9, 2.45, sp.z - 1.2 + ti * 0.7); scene.add(cap60); }
      if (sp.kind === "underground") { const hatch60 = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.28, 24), goldMat);
        hatch60.position.set(sp.x, 0.16, sp.z); scene.add(hatch60); }
      if (sp.kind === "traversal") { const glideRing60 = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.1, 8, 36), goldMat);
        glideRing60.position.set(sp.x, 3.4, sp.z); scene.add(glideRing60); }
      const icon60 = rpgTextSprite(sp.icon, "#ffe9a8", 88);
      icon60.position.set(sp.x, 3.1, sp.z); icon60.scale.set(1.35, 1.35, 1); scene.add(icon60);
      halo(sp.x, 2.0, sp.z, done60 ? 1.6 : 2.6, done60 ? 0.4 : 0.85); });
    const snowGeo60 = new THREE.BufferGeometry(); const snowPts60: number[] = [];
    for (let i = 0; i < 320; i++) snowPts60.push(Math.sin(i * 12.9898) * 22, (i % 18) + 1, Math.cos(i * 7.233) * 22);
    snowGeo60.setAttribute("position", new THREE.Float32BufferAttribute(snowPts60, 3));
    snow60 = new THREE.Points(snowGeo60, new THREE.PointsMaterial({ color: 0xffffff, size: 0.14, transparent: true, opacity: 0.9 }));
    scene.add(snow60); }
  const mineBotMeshes66: THREE.Group[] = [];
  const mineNuggetMeshes66 = new Map<string, THREE.Mesh>();
  const mineNuggetHalos66 = new Map<string, THREE.Sprite>();
  if (world.id === "gold-alone") { // v6.6 mine nuggets/exit/bots in 3D
    GOLD_MINE66.nuggets.forEach((n66) => {
      const nug = new THREE.Mesh(new THREE.OctahedronGeometry(0.42),
        new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xf59e0b, emissiveIntensity: 1.4, metalness: 0.7, roughness: 0.2 }));
      nug.position.set(n66.x, 0.75, n66.z); nug.rotation.y = Math.PI / 4; scene.add(nug);
      nug.visible = !prefs.mineCollected66.includes(n66.id);
      mineNuggetMeshes66.set(n66.id, nug);
      const nugHalo66 = halo(n66.x, 0.9, n66.z, 1.1, 0.65);
      if (nugHalo66) { nugHalo66.visible = nug.visible; mineNuggetHalos66.set(n66.id, nugHalo66); } });
    const exitRing66 = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.12, 10, 40),
      new THREE.MeshStandardMaterial({ color: 0x06d6a0, emissive: 0x059669, emissiveIntensity: 1.2 }));
    exitRing66.position.set(GOLD_MINE66.exit.x, 1.9, GOLD_MINE66.exit.z); scene.add(exitRing66);
    const exitIcon66 = rpgTextSprite("🚪", "#a7f3d0", 88);
    exitIcon66.position.set(GOLD_MINE66.exit.x, 3.6, GOLD_MINE66.exit.z); exitIcon66.scale.set(1.5, 1.5, 1); scene.add(exitIcon66);
    halo(GOLD_MINE66.exit.x, 1.9, GOLD_MINE66.exit.z, 2.6, 0.8);
    mineBots66(prefs.mineTime66).forEach((b66) => {
      const grp66 = new THREE.Group();
      grp66.add(box(0.85, 1.0, 0.65, std("#22c55e", 0.5), 0, 0.65, 0));
      const head66 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), std("#bbf7d0", 0.45));
      head66.position.y = 1.45; grp66.add(head66);
      const icon66 = rpgTextSprite("🤖", "#bbf7d0", 80); icon66.position.y = 2.25; icon66.scale.set(1.1, 1.1, 1); grp66.add(icon66);
      grp66.position.set(b66.x, 0, b66.z); scene.add(grp66); mineBotMeshes66.push(grp66); }); }
  if (town62) {
    /* v5.6 Futuristic Shalom Town flagship (Cohen: "Futureristic
     * shalom town") — crystal/gold glass town, flying-car sky
     * lanes, Sky Drive ring, river bridges, holo Hebrew signs,
     * district relight beams, hover route lights. Original
     * geometry only; cars ambient, hoverboard is Cohen's ride. */
    const glass56 = new THREE.MeshStandardMaterial({ color: 0x9fd8ff, transparent: true,
      opacity: 0.4, roughness: 0.1, metalness: 0.15, envMapIntensity: 1.45 });
    const crystal56 = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true,
      opacity: 0.62, roughness: 0.16, metalness: 0.1, emissive: 0x0e7490, emissiveIntensity: 0.35, envMapIntensity: 1.3 });
    world.places.forEach((pl) => { // glass front + crystal spire per building
      const front = box(3.0, pl.h * 0.82, 0.12, glass56, pl.x, pl.h * 0.44, pl.z + 1.78);
      scene.add(front);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.85, 3.4, 6), crystal56);
      spire.position.set(pl.x + 2.3, pl.h + 1.2, pl.z - 1.6); scene.add(spire);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf2c94c, emissiveIntensity: 1.8 }));
      tip.position.set(pl.x + 2.3, pl.h + 3.05, pl.z - 1.6); scene.add(tip);
      halo(pl.x + 2.3, pl.h + 3.05, pl.z - 1.6, 1.5, 0.7);
    });
    const dome56 = new THREE.Mesh(new THREE.SphereGeometry(3.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), glass56);
    dome56.position.set(0, 0.4, 0); scene.add(dome56); // fountain heart dome
    const domeRing = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.09, 10, 44), goldMat);
    domeRing.rotation.x = Math.PI / 2; domeRing.position.y = 0.45; scene.add(domeRing);
    SHALOM_SKY_LANES56.forEach((lane) => { // sky lanes + flying cars
      const ring = new THREE.Mesh(new THREE.TorusGeometry(lane.radius, 0.055, 8, 72),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(lane.color), transparent: true, opacity: 0.5 }));
      ring.rotation.x = Math.PI / 2; ring.position.y = lane.y; scene.add(ring);
      for (let ci = 0; ci < lane.cars; ci++) {
        const car = new THREE.Group();
        const body = box(1.5, 0.34, 0.72, std(lane.color, 0.3), 0, 0, 0);
        const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), glass56);
        canopy.scale.set(1.25, 0.62, 0.9); canopy.position.set(-0.08, 0.3, 0);
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10),
          new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf2c94c, emissiveIntensity: 2 }));
        nose.position.set(0.82, 0, 0);
        const trail = box(1.9, 0.1, 0.3,
          new THREE.MeshBasicMaterial({ color: new THREE.Color(lane.color), transparent: true, opacity: 0.4 }),
          -1.65, 0, 0);
        car.add(body, canopy, nose, trail);
        const p0 = flyingCarStep56(0, lane.id, ci);
        car.position.set(p0.x, p0.y, p0.z); car.rotation.y = -p0.heading;
        scene.add(car); futureCars56.push({ grp: car, lane: lane.id, i: ci });
      }
    });
    skyRing56 = new THREE.Group(); // elevated Sky Drive ring on gold pillars
    const drive = new THREE.Mesh(new THREE.TorusGeometry(14, 0.3, 10, 72), crystal56);
    drive.rotation.x = Math.PI / 2; drive.position.y = 5.4; skyRing56.add(drive);
    const driveTrim = new THREE.Mesh(new THREE.TorusGeometry(14, 0.09, 8, 72), goldMat);
    driveTrim.rotation.x = Math.PI / 2; driveTrim.position.y = 5.72; skyRing56.add(driveTrim);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      skyRing56.add(box(0.34, 5.4, 0.34, goldMat, Math.cos(a) * 14, 2.7, Math.sin(a) * 14));
    }
    scene.add(skyRing56);
    [0x22d3ee,0x2dd4bf,0xa855f7].forEach((col62, ri62) => { // v6.2 updated graphics aurora ribbons over Shalom/Journey1
      const ribbon62 = new THREE.Mesh(new THREE.TorusGeometry(17 + ri62 * 2.2, 0.32, 8, 64, Math.PI * 1.25),
        new THREE.MeshBasicMaterial({ color: col62, transparent: true, opacity: 0.34 - ri62 * 0.07, depthWrite: false, side: THREE.DoubleSide }));
      ribbon62.rotation.set(Math.PI / 2.6, 0, ri62 * 0.5); ribbon62.position.y = 11 + ri62 * 1.6;
      ribbon62.name = "aurora-ribbon62"; scene.add(ribbon62); });
    const gate56 = new THREE.Group(); gate56.position.set(0, 0, -14.5); // Sky Drive Gate arch
    gate56.add(box(0.36, 4.4, 0.36, goldMat, -1.9, 2.2, 0), box(0.36, 4.4, 0.36, goldMat, 1.9, 2.2, 0),
      box(4.2, 0.4, 0.4, crystal56, 0, 4.55, 0));
    const gateSign = rpgTextSprite("🛸", "#ffe9a8", 100);
    gateSign.position.y = 5.6; gateSign.scale.set(1.7, 1.7, 1); gate56.add(gateSign);
    scene.add(gate56); halo(0, 4.6, -14.5, 3.2, 0.85);
    SHALOM_BRIDGES56.forEach((br) => { // glass river bridges, gold rails + arch
      const deck = box(2.3, 0.18, 7.4, crystal56, br.x, 0.55, 17.8); scene.add(deck);
      [-1.05, 1.05].forEach((rx) => scene.add(box(0.12, 0.5, 7.4, goldMat, br.x + rx, 0.95, 17.8)));
      const arch = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.1, 8, 28, Math.PI), goldMat);
      arch.position.set(br.x, 0.6, 17.8); scene.add(arch);
      const word = rpgTextSprite(br.word, "#bae6fd", 84);
      word.position.set(br.x, 4.1, 17.8); word.scale.set(2.2, 2.2, 1); scene.add(word);
      halo(br.x, 2.2, 17.8, 2.4, 0.7);
    });
    SHALOM_HOLO_SIGNS56.forEach((sg) => { // holographic Hebrew signs, near-only
      const panel = box(1.9, 1.05, 0.08, glass56, sg.x, 3.1, sg.z); scene.add(panel);
      const sp = rpgTextSprite(sg.word, "#e0f2fe", 76);
      sp.position.set(sg.x, 3.15, sg.z); sp.scale.set(2.0, 2.0, 1); scene.add(sp);
      holoSigns56.push({ sp, x: sg.x, z: sg.z });
      halo(sg.x, 3.1, sg.z, 1.7, 0.6);
    });
    RESTORATION54.forEach((rst, i) => { // district relight beams
      const lit = prefs.restoredDistricts.includes(rst.id);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 7, 14, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xf2c94c, transparent: true,
          opacity: lit ? 0.32 : 0.07, depthWrite: false, side: THREE.DoubleSide }));
      beam.position.set(-12 + i * 8, 3.5, 12); scene.add(beam);
    });
    path49.stops.forEach((stop, si, arr) => { // hoverboard route lights
      const next = arr[si + 1]; if (!next) return;
      for (let k = 1; k <= 4; k++) {
        const lx = stop.x + (next.x - stop.x) * k / 5, lz = stop.z + (next.z - stop.z) * k / 5;
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 10),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 1.5 }));
        dot.position.set(lx, 0.42, lz); scene.add(dot);
      }
    });
  }
  if (town62) { // v5.7 district silhouettes, secret sparkles, diegetic doves
    OPEN_WORLD_DISTRICTS57.forEach((d, di) => {
      const ring57 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.07, 8, 40),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(d.color), transparent: true, opacity: 0.55 }));
      ring57.rotation.x = Math.PI / 2; ring57.position.set(d.x, 0.12, d.z); scene.add(ring57);
      const marker57 = di % 3 === 0
        ? new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.6, 6), std(d.color, 0.4))
        : di % 3 === 1 ? box(0.7, 1.3, 0.7, std(d.color, 0.4), 0, 0, 0)
        : new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.4, 12), std(d.color, 0.4));
      marker57.position.set(d.x + 2.9, 0.8, d.z + 2.4); scene.add(marker57);
      const dIcon = rpgTextSprite(d.icon, "#fff3c4", 84);
      dIcon.position.set(d.x + 2.9, 2.2, d.z + 2.4); dIcon.scale.set(1.1, 1.1, 1); scene.add(dIcon);
      halo(d.x, 1.6, d.z, 2.2, 0.45); });
    OPEN_WORLD_SECRETS57.forEach((sec) => {
      if (prefs.secrets57.includes(sec.id)) return;
      const sIcon = rpgTextSprite(sec.icon, "#ffe9a8", 76);
      sIcon.position.set(sec.x, 1.5, sec.z); sIcon.scale.set(1.0, 1.0, 1); scene.add(sIcon);
      secretIcons57.set(sec.id, sIcon);
      halo(sec.x, 1.2, sec.z, 1.3, 0.6); });
    for (let bi = 0; bi < 5; bi++) {
      const dove = rpgTextSprite("🕊️", "#ffffff", 84);
      const bp57 = birdsStep57(0, bi);
      dove.position.set(bp57.x, bp57.y, bp57.z); dove.scale.set(1.2, 1.2, 1);
      scene.add(dove); birds57.push(dove); } }
  if (world.id === "gold-alone") { // v5.7 authored encounter markers
    GOLD_AUTHORED57.forEach((a57) => {
      const aIcon = rpgTextSprite(a57.icon, "#ffe9a8", 80);
      aIcon.position.set(a57.x, 1.7, a57.z); aIcon.scale.set(1.15, 1.15, 1); scene.add(aIcon);
      halo(a57.x, 1.3, a57.z, 1.5, 0.6); }); }
  if (town62) { // v5.8 22 letter residents + Captain Erie/Unity Pulse (near-only labels, no new overlay)
    SHALOM_LETTERS58.forEach((sp) => {
      const done58 = (prefs.rpg[world.id].letters58 ?? []).includes(sp.name);
      const orb58 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 14),
        new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: new THREE.Color(sp.color),
          emissiveIntensity: done58 ? 0.25 : 0.9, transparent: true, opacity: done58 ? 0.55 : 0.95 }));
      orb58.position.set(sp.x, 1.25, sp.z); scene.add(orb58);
      const ring58 = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.06, 8, 24), goldMat);
      ring58.rotation.x = Math.PI / 2; ring58.position.set(sp.x, 0.12, sp.z); scene.add(ring58);
      const label58 = rpgTextSprite(sp.glyph, "#7c2d12", 104);
      label58.position.set(sp.x, 1.3, sp.z); label58.scale.set(1.5, 1.5, 1); scene.add(label58);
      halo(sp.x, 1.2, sp.z, 1.5, done58 ? 0.25 : 0.55); });
    const erie58Grp = new THREE.Group(); erie58Grp.position.set(ERIE58.x, 0, ERIE58.z); // Unity uniform figure, original
    erie58Grp.add(box(0.52, 0.85, 0.36, std("#f8fafc", 0.55), 0, 0.95, 0)); // white uniform
    erie58Grp.add(box(0.54, 0.3, 0.38, std("#1e3a8a", 0.55), 0, 0.62, 0)); // navy belt zone
    erie58Grp.add(box(0.1, 0.34, 0.05, goldMat, 0, 1.05, 0.2), box(0.26, 0.1, 0.05, goldMat, 0, 1.12, 0.2)); // gold cross
    const erieHead58 = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), std("#c68642", 0.6));
    erieHead58.position.y = 1.68; erie58Grp.add(erieHead58);
    const visor58 = box(0.58, 0.2, 0.1, new THREE.MeshStandardMaterial({ color: 0x8b5cf6,
      emissive: 0x7c3aed, emissiveIntensity: 0.7, transparent: true, opacity: 0.75 }), 0, 1.72, 0.24); // violet striped visor
    erie58Grp.add(visor58);
    erie58Grp.add(box(0.2, 0.5, 0.2, std("#312e81", 0.5), -0.42, 1.0, 0), box(0.2, 0.5, 0.2, std("#312e81", 0.5), 0.42, 1.0, 0)); // arms/gauntlet
    scene.add(erie58Grp);
    const pulse58 = rpgTextSprite("🛸", "#ddd6fe", 84); // Unity Pulse drone
    pulse58.position.set(ERIE58.x + 1.1, 2.3, ERIE58.z); pulse58.scale.set(1.1, 1.1, 1); scene.add(pulse58);
    const erieLabel58 = rpgTextSprite("Erie", "#4c1d95", 72);
    erieLabel58.position.set(ERIE58.x, 2.45, ERIE58.z); erieLabel58.scale.set(1.3, 1.3, 1); scene.add(erieLabel58);
    halo(ERIE58.x, 1.6, ERIE58.z, 2.0, 0.6); }
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + 0.85; // v5.0 no cone due north — no grey pyramid centre
    const mtn = new THREE.Mesh(new THREE.ConeGeometry(5, 6 + (i % 3) * 2.5, 5),
      std(world.night ? "#1e3a5f" : "#5b8a72", 0.95));
    mtn.position.set(Math.cos(a) * 38, 2.6, Math.sin(a) * 38); scene.add(mtn);
  }
  if (world.night) {
    const starGeo = new THREE.BufferGeometry();
    const pts: number[] = [];
    for (let i = 0; i < 260; i++) pts.push((Math.sin(i * 12.9898) * 40), 10 + (i % 17), (Math.cos(i * 7.233) * 40));
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xfff3c4, size: 0.16 })));
    const moon = new THREE.Mesh(new THREE.SphereGeometry(1.7, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xfff8e6, emissive: 0xfff3c4, emissiveIntensity: 0.9 }));
    moon.position.set(18, 17, -26); scene.add(moon);
  } else {
    const sunBall = new THREE.Mesh(new THREE.SphereGeometry(2, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf2c94c, emissiveIntensity: 1.2 }));
    sunBall.position.set(20, 18, -28); scene.add(sunBall);
  }
  /* Letter allies — living, glowing, never attacked. */
  const glyphMeshes = world.glyphs.map((g) => {
    const grp = new THREE.Group(); grp.position.set(g.x, 0, g.z);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: new THREE.Color(world.accent), emissiveIntensity: 0.85, transparent: true, opacity: 0.92 }));
    orb.position.y = 1.35; grp.add(orb);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.07, 8, 28), goldMat);
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.12; grp.add(ring);
    const label = rpgTextSprite(g.glyph, "#7c2d12", g.glyph.length > 1 ? 62 : 104);
    label.position.y = 1.4; label.scale.set(1.9, 1.9, 1); grp.add(label);
    scene.add(grp);
    return { g, grp, orb };
  });
  /* Green bad bots. */
  const botMeshes = Array.from({ length: world.bots }, () => {
    const grp = new THREE.Group();
    grp.add(box(0.72, 0.72, 0.55, std("#22c55e", 0.5), 0, 0.62, 0));
    grp.add(box(0.58, 0.52, 0.5, std("#15803d", 0.5), 0, 1.28, 0));
    const eye = std("#052e16", 0.3);
    grp.add(box(0.1, 0.1, 0.05, eye, -0.14, 1.34, 0.27), box(0.1, 0.1, 0.05, eye, 0.14, 1.34, 0.27));
    grp.add(box(0.06, 0.4, 0.06, std("#bbf7d0"), 0, 1.72, 0));
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), goldMat);
    tip.position.y = 1.98; grp.add(tip);
    if (gfx.shadowMap > 0) grp.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
    scene.add(grp);
    return grp;
  });
  /* Player scholar on a hoverboard, cross held high. */
  const player = new THREE.Group();
  const board = box(0.62, 0.1, 1.25, goldMat, 0, 0.22, 0); player.add(board);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.4 }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = 0.06; player.add(glow);
  player.add(box(0.52, 0.85, 0.36, std("#2563eb", 0.6), 0, 0.95, 0));
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), std("#c68863", 0.65));
  head.position.y = 1.72; player.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), std("#2a1a12", 0.9));
  hair.position.set(0, 1.84, -0.05); hair.scale.y = 0.72; player.add(hair);
  player.add(box(0.1, 0.62, 0.1, goldMat, 0.48, 1.55, 0.18), box(0.4, 0.1, 0.1, goldMat, 0.48, 1.66, 0.18));
  if (gfx.shadowMap > 0) player.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  const pLabel = rpgTextSprite(world.letter, "#ffe9a8", 100);
  pLabel.position.y = 2.55; pLabel.scale.set(1.15, 1.15, 1); player.add(pLabel);
  scene.add(player);
  const playerShadow = new THREE.Mesh(new THREE.CircleGeometry(0.62, 18),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: gfx.shadowMap > 0 ? 0.12 : 0.28, depthWrite: false }));
  playerShadow.rotation.x = -Math.PI / 2; playerShadow.position.y = 0.02; scene.add(playerShadow);
  /* v4.1 neighbours — wandering, teaching a Hebrew word
   * when Cohen comes near. Labels near only. */
  const neighbourMeshes = (RPG_NEIGHBOURS[world.id] ?? []).map((n) => {
    const grp = new THREE.Group();
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.5, 16),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.02; grp.add(shadow); aoBlobs78.push(shadow);
    grp.add(box(0.46, 0.8, 0.34, std(n.color, 0.65), 0, 0.72, 0));
    const nHead = new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 14), std("#d9a066", 0.65));
    nHead.position.y = 1.42; grp.add(nHead);
    const nHair = new THREE.Mesh(new THREE.SphereGeometry(0.31, 14, 10), std("#3a2a18", 0.9));
    nHair.position.set(0, 1.54, -0.04); nHair.scale.y = 0.7; grp.add(nHair);
    const label = rpgTextSprite(n.word, "#fff3c4", n.word.length > 2 ? 58 : 84);
    label.position.y = 2.25; label.scale.set(1.5, 1.5, 1); label.visible = false; grp.add(label);
    scene.add(grp);
    return { n, grp, label };
  });
  /* Verse-light beam + hearts home — one reusable effect. */
  const beamMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.2, 1, 10, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0, depthWrite: false }));
  beamMesh.visible = false; scene.add(beamMesh);
  let beamUntil = 0;
  const hearts: { sp: THREE.Sprite; until: number }[] = [];
  function verseBeamTo(x: number, z: number) {
    const cur = prefs.rpg[world.id];
    const from = new THREE.Vector3(cur.x + 0.48, 1.7, cur.z + 0.18);
    const to = new THREE.Vector3(x, 1.1, z);
    const mid = from.clone().add(to).multiplyScalar(0.5);
    beamMesh.position.copy(mid);
    beamMesh.scale.set(1, from.distanceTo(to), 1);
    beamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0),
      to.clone().sub(from).normalize());
    (beamMesh.material as THREE.MeshBasicMaterial).opacity = 0.85;
    beamMesh.visible = true; beamUntil = performance.now() + 650;
    for (let i = 0; i < 3; i++) {
      const sp = rpgTextSprite("💛", "#ffe9a8", 84);
      sp.scale.set(0.9, 0.9, 1);
      sp.position.set(x + (i - 1) * 0.45, 1.6 + i * 0.3, z);
      scene.add(sp); hearts.push({ sp, until: performance.now() + 1400 });
    }
  }
  /* Hoverboard sparkle trail. */
  const trailGeo = new THREE.BufferGeometry();
  const trailPts = new Float32Array(60 * 3);
  trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPts, 3));
  const trail = new THREE.Points(trailGeo,
    new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.14, transparent: true, opacity: 0.75 }));
  trail.frustumCulled = false; scene.add(trail);
  let trailAt = 0;
  /* v3.9 gold target beacon — one reusable marker repositions
   * per level/stage (meet ally, then gold gate). Labels near
   * only: place signs fade beyond 9 units in the tick. */
  const beacon = new THREE.Group();
  const beaconRing = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 10, 36), goldMat);
  beaconRing.rotation.x = Math.PI / 2; beaconRing.position.y = 0.16; beacon.add(beaconRing);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.95, 9, 18, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xf2c94c, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.y = 4.5; beacon.add(beam);
  let beaconLabel = rpgTextSprite("✦", "#ffe9a8", 110);
  beaconLabel.position.y = 3.1; beacon.add(beaconLabel);
  let beaconKey = "";
  scene.add(beacon);
  /* v4.9 golden path: glowing stepping stones, arches and
   * lanterns guide plaza to gate; side alleys stay open,
   * nothing locked — linear guide, free roam kept. One
   * instanced draw for stones, one for lanterns. */
  {
    const stops = path49.stops;
    const stonePts: [number, number][] = [];
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i], b = stops[i + 1];
      const d = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(2, Math.floor(d / 1.6));
      for (let k = 0; k < n; k++) stonePts.push([a.x + (b.x - a.x) * k / n, a.z + (b.z - a.z) * k / n]);
    }
    const stones = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.5, 0.09, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xf2c94c, emissiveIntensity: 0.55, roughness: 0.4 }),
      Math.max(1, stonePts.length));
    stonePts.forEach(([x, z], i) => { dummy.position.set(x, 0.05, z); dummy.rotation.set(0, i, 0);
      dummy.scale.setScalar(1); dummy.updateMatrix(); stones.setMatrixAt(i, dummy.matrix); });
    stones.count = stonePts.length; scene.add(stones);
    const lanterns = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf2c94c, emissiveIntensity: 1.5 }),
      Math.max(1, stops.length * 2));
    stops.forEach((st2, i) => {
      [-1.9, 1.9].forEach((off, j) => {
        dummy.position.set(st2.x + off, 2.5, st2.z); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1);
        dummy.updateMatrix(); lanterns.setMatrixAt(i * 2 + j, dummy.matrix);
      });
      const arch = new THREE.Group(); arch.position.set(st2.x, 0, st2.z);
      arch.add(box(0.22, 3.1, 0.22, goldMat, -1.9, 1.55, 0), box(0.22, 3.1, 0.22, goldMat, 1.9, 1.55, 0),
        box(4.0, 0.26, 0.26, goldMat, 0, 3.15, 0));
      const archSign = rpgTextSprite(st2.icon, "#ffe9a8", 96);
      archSign.position.y = 3.85; archSign.scale.set(1.25, 1.25, 1); arch.add(archSign);
      scene.add(arch);
    });
    lanterns.count = stops.length * 2; scene.add(lanterns);
  }
  /* v4.9 boss entity: Static Architect stands at the Golden
   * Gate on boss levels — brass and emerald automaton, rings
   * turning, verse-light sends its bots home righteous. */
  const bossGroup = new THREE.Group(); bossGroup.position.set(0, 0, -14);
  {
    const brass = std("#b8860b", 0.35), emerald = std("#15803d", 0.45);
    bossGroup.add(box(2.6, 3.4, 1.8, emerald, 0, 2.2, 0));
    bossGroup.add(box(1.7, 1.5, 1.4, brass, 0, 4.7, 0));
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf2c94c, emissiveIntensity: 1.6 }));
    eye.position.set(0, 4.8, 0.78); bossGroup.add(eye);
    bossGroup.add(box(0.5, 2.6, 0.5, brass, -1.8, 2.4, 0), box(0.5, 2.6, 0.5, brass, 1.8, 2.4, 0));
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.14, 10, 40), goldMat);
    ring1.position.y = 3.4; ring1.name = "boss-ring"; bossGroup.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.1, 10, 40), emerald);
    ring2.position.y = 3.4; ring2.rotation.x = Math.PI / 2.4; ring2.name = "boss-ring2"; bossGroup.add(ring2);
    const bossLabel = rpgTextSprite("👑", "#ffe9a8", 100);
    bossLabel.position.y = 6.4; bossLabel.scale.set(1.7, 1.7, 1); bossGroup.add(bossLabel);
    bossGroup.visible = false; scene.add(bossGroup);
  }
  const companionGroup = new THREE.Group(); scene.add(companionGroup);
  paintCompanions = () => {
    companionGroup.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose?.();
      const mt = m.material as THREE.Material | undefined; (mt as THREE.MeshStandardMaterial)?.map?.dispose?.(); mt?.dispose?.(); });
    companionGroup.clear();
    prefs.rpg[world.id].chosen.forEach((name, i) => {
      const letter = LETTERS.find((l) => l.name === name);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: new THREE.Color(letter?.color ?? "#f2c94c"), emissiveIntensity: 0.9, transparent: true, opacity: 0.95 }));
      orb.position.set(i === 0 ? -1.1 : 1.1, 1.5, -0.7);
      const label = rpgTextSprite(letter?.glyph ?? "✝", "#7c2d12", 104);
      label.scale.set(1.35, 1.35, 1); label.position.copy(orb.position);
      const ring68 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.06, 10, 32),
        new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.95 }));
      ring68.rotation.x = Math.PI / 2; ring68.position.set(orb.position.x, 0.85, orb.position.z);
      const name68 = rpgTextSprite(name, "#fff3c4", 54);
      name68.scale.set(1.5, 0.75, 1); name68.position.set(orb.position.x, 2.35, orb.position.z);
      [orb, label, ring68, name68].forEach((o69) => { o69.userData.baseY69 = o69.position.y; });
      companionGroup.add(orb, label, ring68, name68);
    });
  };
  paintCompanions();
  const trapGroup = new THREE.Group(); scene.add(trapGroup);
  paintTraps = () => {
    trapGroup.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose?.();
      const mt = m.material as THREE.Material | undefined; mt?.dispose?.(); });
    trapGroup.clear();
    const kindCol: Record<string, number> = { bubbles: 0x7dd3fc, chime: 0xf2c94c, rug: 0x34d399, decoy: 0xf472b6 };
    prefs.rpg[world.id].traps.forEach((t) => {
      const c = GOLD_CONTRAPTIONS.find((x) => x.id === t.kind) ?? GOLD_CONTRAPTIONS[0];
      const bubbles = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 14),
        new THREE.MeshStandardMaterial({ color: kindCol[c.id], transparent: true, opacity: 0.5, emissive: kindCol[c.id], emissiveIntensity: 0.55 }));
      bubbles.position.set(t.x, 0.55, t.z); bubbles.rotation.y = t.rot ?? 0;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 0.14, 20),
        new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.35, metalness: 0.55 }));
      base.position.set(t.x, 0.08, t.z); base.rotation.y = t.rot ?? 0;
      const label = rpgTextSprite(c.icon, "#ffffff", 92);
      label.scale.set(1, 1, 1); label.position.set(t.x, 1.5, t.z);
      trapGroup.add(bubbles, base, label);
    });
    if (preview53 && world.id === "gold-alone") { // ghost preview ahead of Cohen
      const curP = prefs.rpg[world.id];
      const gx = curP.x + Math.sin(curP.yaw) * 1.6, gz = curP.z + Math.cos(curP.yaw) * 1.6;
      const ghost = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.07, 10, 36),
        new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.9 }));
      ghost.rotation.x = Math.PI / 2; ghost.position.set(gx, 0.16, gz); ghost.name = "preview53";
      trapGroup.add(ghost);
    }
  };
  paintTraps();
  const fxRings53: { mesh: THREE.Mesh; until: number }[] = [];
  triggerFx53 = (x, z, kind) => { // v5.3 contraption physically answers: expanding light ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.09, 10, 40),
      new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.95 }));
    ring.rotation.x = Math.PI / 2; ring.position.set(x, 0.35, z);
    scene.add(ring); fxRings53.push({ mesh: ring, until: performance.now() + 900 });
    void kind;
  };

  /* sentHome + boost hoisted v5.1 audit P0 */
  /* v3.9 one bot-home path for verse light, companion gifts
   * and kind traps. Shekels pay on level clear only — no
   * farming loop. */
  function sendBotHome(idx: number, countsTrial = true) {
    if (sentHome.has(idx)) return;
    const bp = rpgBotPos(world, idx, performance.now() - pauseOffset53, [...sentHome]); // v7.1 game clock
    verseBeamTo(bp.x, bp.z); // v4.1 verse light seen, bot home righteous
    sentHome.add(idx);
    const st = prefs.rpg[world.id];
    st.home += 1; st.score += 15;
    if (!countsTrial) st.levelHomeStart += 1; // lamp touch is not trial progress
    if (world.id === "gold-alone") prefs.goldHome += 1;
    playCue("bot-home"); buzzKind("collect"); sparkles();
    prefs.rpg[world.id].botsHome = [...sentHome];
    if (sentHome.size >= world.bots) {
      teach.textContent = world.night
        ? "🌅 Dawn wave clear — every bot home righteous. A new wave drifts in; lamp still shining."
        : "✨ Every green bot home righteous — a new wave wanders in.";
      sentHome.clear(); lampTouched.clear(); prefs.rpg[world.id].botsHome = [];
    }
    save(); syncProfile(); checkLevel();
  }
  function doAction() {
    if (mineVerseRun66()) return; // v6.6 A Verse in mine mode
    if (!goldNightStarted) { teach.textContent = "🌅 Prep phase — place kind traps, tap Start Night when ready.";
      setStatus(`${world.icon} ${teach.textContent}`); playCue("ui"); return; } // v4.9 prep gates verse too
    const r = rpgAction(world, prefs.rpg[world.id], performance.now() - pauseOffset53, [...sentHome]); // v7.1 game clock
    teach.textContent = r.sent !== null ? `✨ Shoot! ${r.message}` : `✨ Shoot Verse Light — neon letter flies ahead. Walk nearer a green bot to send it home righteous.`;
    if (r.sent !== null) { playCue("verse"); sendBotHome(r.sent); }
    else { const cur62 = prefs.rpg[world.id]; verseBeamTo(cur62.x + Math.sin(cur62.yaw) * 6, cur62.z + Math.cos(cur62.yaw) * 6); playCue("verse"); buzzKind("collect"); sparkles(); } // v6.2 shoot visible every press
    setStatus(`${world.icon} ${teach.textContent}`);
    paintHud(); paintLeft();
  }
  sceneAction51 = doAction; // v5.1 scene verse replaces fallback verse

  /* Ergonomic input: one finger, one owner. Joystick roams,
   * canvas drag looks, buttons act. Nothing scrolls the OS. */
  const joyVec = { x: 0, z: 0 };
  let joyId: number | null = null;
  const joyMove = (e: PointerEvent) => {
    const r = joy.getBoundingClientRect();
    let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    let dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    const len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }
    const sv = stickVector(dx, dy, prefs.padDeadzone);
    joyVec.x = sv.x; joyVec.z = sv.y;
    knob.style.transform = `translate(calc(-50% + ${dx * 36}px), calc(-50% + ${dy * 36}px))`; // v6.2 thumb travel 36px
  };
  joy.addEventListener("pointerdown", (e) => {
    joyId = e.pointerId; joy.setPointerCapture(e.pointerId);
    joyMove(e); e.preventDefault(); e.stopPropagation();
  });
  joy.addEventListener("pointermove", (e) => { if (e.pointerId === joyId) { joyMove(e); e.preventDefault(); } });
  const joyEnd = (e: PointerEvent) => {
    if (e.pointerId !== joyId) return;
    joyId = null; joyVec.x = 0; joyVec.z = 0;
    knob.style.transform = "translate(-50%,-50%)";
  };
  joy.addEventListener("pointerup", joyEnd);
  joy.addEventListener("pointercancel", joyEnd);
  joy.addEventListener("lostpointercapture", joyEnd); // v4.3 never stuck walking
  /* v4.1 ergonomic look: drag turns AND tilts, two fingers
   * pinch the camera nearer/farther, first tap skips the
   * cinematic sweep. One finger, one owner, still. */
  let lookId: number | null = null, lookX = 0, lookY = 0;
  let camPitch = 0.62, camDist = 11;
  const lookPointers = new Map<number, { x: number; y: number }>();
  let pinchDist = 0;
  let introStart = performance.now();
  const introMs = 1400; // v4.6 title pill rests fast, world first
  renderer.domElement.addEventListener("pointerdown", (e) => {
    if (performance.now() - introStart < introMs) introStart = performance.now() - introMs;
    lookPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (lookPointers.size === 2) {
      const [a, b] = [...lookPointers.values()];
      pinchDist = Math.hypot(a.x - b.x, a.y - b.y); lookId = null;
    } else { lookId = e.pointerId; lookX = e.clientX; lookY = e.clientY; }
    renderer!.domElement.setPointerCapture(e.pointerId);
    e.preventDefault(); e.stopPropagation();
  });
  renderer.domElement.addEventListener("pointermove", (e) => {
    if (lookPointers.has(e.pointerId)) lookPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (lookPointers.size === 2) {
      const [a, b] = [...lookPointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDist > 0 && d > 0) camDist = Math.max(6.5, Math.min(17, camDist * pinchDist / d));
      pinchDist = d; e.preventDefault(); return;
    }
    if (e.pointerId !== lookId) return;
    const st = prefs.rpg[world.id];
    st.yaw -= (e.clientX - lookX) * 0.008 * prefs.padSensitivity; lookX = e.clientX;
    camPitch = Math.max(0.28, Math.min(1.15, camPitch + (e.clientY - lookY) * 0.005 * prefs.padSensitivity));
    lookY = e.clientY;
    e.preventDefault();
  });
  const lookEnd = (e: PointerEvent) => {
    lookPointers.delete(e.pointerId);
    if (e.pointerId === lookId) lookId = null;
    if (lookPointers.size < 2) pinchDist = 0;
    save();
  };
  renderer.domElement.addEventListener("pointerup", lookEnd);
  renderer.domElement.addEventListener("pointercancel", lookEnd);
  renderer.domElement.addEventListener("lostpointercapture", lookEnd); // v4.3 look never sticks
  const keys = new Set<string>();
  stage.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "escape" || k === "b") { e.preventDefault(); if (!e.repeat) toggleLevels(); return; } // v5.4 keyboard unpause
    if (journey74) { // v7.4 controls line true: Shift run Space jump E interact F verse Hold G shield
      if (k === "shift") { e.preventDefault(); if (!e.repeat) setRun74(true); return; }
      if (k === "g") { e.preventDefault(); if (!e.repeat) setShield74(true); return; }
      if ([" ", "e", "f", "q", "r"].includes(k)) { e.preventDefault(); e.stopPropagation();
        if (!e.repeat) { if (k === " ") jump62Run(); else if (k === "e") interactRun51();
          else if (k === "f") doAction(); else useGift(k === "q" ? 0 : 1); }
        return; }
    }
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", " ", "q", "e"].includes(k)) {
      e.preventDefault(); e.stopPropagation();
      if (k === " ") { if (!e.repeat) doAction(); return; }
      if (k === "q" || k === "e") { if (!e.repeat) useGift(k === "q" ? 0 : 1); return; }
      keys.add(k);
    }
  });
  stage.addEventListener("keyup", (e) => { const k = e.key.toLowerCase(); keys.delete(k);
    if (journey74 && k === "shift") setRun74(false);
    if (journey74 && k === "g") setShield74(false); });

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let playerFace = prefs.rpg[world.id].yaw;
  let neighbourCheckAt = 0; let guideAt = 0;
  const guideArrowEl = guide.querySelector<HTMLElement>(".rpg-guide-arrow");
  const guideDistEl = guide.querySelector<HTMLElement>(".rpg-guide-dist");
  const neighboursMet = new Set<string>();
  let raf = 0, last = performance.now(), saveAt = 0, alive = true;
  let framesDrawn = 0; const launchAt = performance.now();
  window.setTimeout(() => { // v4.6 watchdog: no frame = Retry/Exit, never black
    if (alive && firstFramePlan(framesDrawn, performance.now() - launchAt).fallback) {
      alive = false; cancelAnimationFrame(raf);
      startFallback2D("No 3D frame drew in time"); // v4.7 auto fallback, no tap needed
    }
  }, blackScreenPlan().watchdogMs);
  let levelCheckAt = 0;
  let padPrev48 = { verse: false, pause: false, gift1: false, gift2: false, boost: false, context: false, interact: false }; const padMove48 = { x: 0, z: 0 };
  const resize = () => {
    /* v3.6 exact stage size — no 280px floor squeezing the
     * canvas into a narrow Dual screen; FOV reacts to aspect. */
    const w = Math.max(1, stage.clientWidth || 360);
    const h = Math.max(1, stage.clientHeight || 480);
    renderer!.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = stageFov(w, h); camera.updateProjectionMatrix();
  };
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  ro?.observe(stage); resize();
  let frameEma = 16, frameCount = 0; // v4.3 FPS governor state
    /* v7.8 12 graphics words live in this world. Every toggle
   * changes real renderer/material/object state below; the
   * governor re-plans from frame time and sheds costly words
   * before heat. Approximations stay labelled in Pause. */
  const reduced78 = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noiseTex78 = (() => {
    const c = document.createElement("canvas"); c.width = 128; c.height = 128;
    const g = c.getContext("2d")!;
    for (let y = 0; y < 128; y += 2) for (let x = 0; x < 128; x += 2) {
      const v = Math.round(190 + noise78(7, x / 18, y / 18) * 65);
      g.fillStyle = `rgb(${v},${v - 12},${v - 42})`; g.fillRect(x, y, 2, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(7, 7);
    tex.colorSpace = THREE.SRGBColorSpace; return tex;
  })();
  const dustGeo78 = new THREE.BufferGeometry();
  const dustPts78 = new Float32Array(420 * 3);
  for (let i = 0; i < 420; i++) {
    dustPts78[i * 3] = (noise78(11, i * 0.37, 1) - 0.5) * 42;
    dustPts78[i * 3 + 1] = 0.4 + noise78(12, i * 0.53, 2) * 5.5;
    dustPts78[i * 3 + 2] = (noise78(13, i * 0.71, 3) - 0.5) * 42;
  }
  dustGeo78.setAttribute("position", new THREE.BufferAttribute(dustPts78, 3));
  const dust78 = new THREE.Points(dustGeo78,
    new THREE.PointsMaterial({ color: 0xffe9a8, size: 0.09, transparent: true, opacity: 0.75, depthWrite: false }));
  dust78.frustumCulled = false; scene.add(dust78); // particles: gold dust
  const coneMat78 = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.13,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const cones78 = new THREE.Group(); // volumetric-light approx: additive cones/rays
  [[0, 0, 1.9, 5.2], [-6.5, 0, 0.8, 3.2], [6.5, 0, 0.8, 3.2], [0, -6.5, 0.8, 3.2], [0, 6.5, 0.8, 3.2]]
    .forEach(([x, z, r, h]) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 18, 1, true), coneMat78);
      cone.position.set(x, h / 2 + 0.4, z); cones78.add(cone);
    });
  scene.add(cones78);
  const shardMat78 = new THREE.MeshPhysicalMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.62,
    roughness: 0.18, metalness: 0.05, emissive: 0x1d6f8a, emissiveIntensity: 0.85,
    sheen: 1, sheenColor: new THREE.Color(0xffe9a8), thickness: 0.8,
    attenuationColor: new THREE.Color(0x38bdf8), attenuationDistance: 1.1, envMapIntensity: 1.3 });
  const shards78 = new THREE.Group(); // subsurface approx: translucent crystal shards
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.34), shardMat78);
    shard.position.set(Math.cos(a) * 2.45, 0.55, Math.sin(a) * 2.45);
    shard.scale.y = 1.9; shard.rotation.y = a; shards78.add(shard);
  }
  scene.add(shards78);
  const ghost78 = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.85, 4, 10),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0, depthWrite: false }));
  ghost78.visible = false; scene.add(ghost78); // motion-blur approx: afterimage trail
  let reflector78: Reflector | null = null; // planar reflection, lazy: renders scene twice
  let gfx78Tier = "";
  let gfx78Current = gfx78Plan(prefs.gfx78, 16, reduced78);
  const prevPlayer78 = { x: prefs.rpg[world.id].x, z: prefs.rpg[world.id].z };
  function applyGfx78() {
    const plan = gfx78Plan(prefs.gfx78, frameEma, reduced78);
    gfx78Current = plan; gfx78Tier = plan.tier;
    const e = plan.effective;
    const groundMat78 = ground.material as THREE.MeshStandardMaterial;
    groundMat78.map = e["procedural-noise"] ? groundTex : null;
    groundMat78.normalMap = e["normal-maps"] ? groundNormal : null;
    groundMat78.roughnessMap = e["roughness-map"] ? groundRough : null;
    groundMat78.needsUpdate = true;
    pathMat.map = e["procedural-noise"] ? noiseTex78 : null; pathMat.needsUpdate = true;
    const riverMat78 = river.material as THREE.MeshStandardMaterial;
    riverMat78.normalMap = e["normal-maps"] ? waterNormal : null; riverMat78.needsUpdate = true;
    const fWaterMat78 = fWater.material as THREE.MeshStandardMaterial;
    fWaterMat78.normalMap = e["normal-maps"] ? fountainNormal : null; fWaterMat78.needsUpdate = true;
    aoBlobs78.forEach((b) => { b.visible = e["ambient-occlusion"]; });
    playerShadow.visible = e["ambient-occlusion"];
    scene.environment = e["hdri-sky"] ? (envTarget?.texture ?? null) : null; // PMREM sky, no HDRI file
    const shadowsOn78 = e["soft-shadows"] && plan.shadowMap > 0;
    if (renderer!.shadowMap.enabled !== shadowsOn78) {
      renderer!.shadowMap.enabled = shadowsOn78;
      renderer!.shadowMap.type = THREE.PCFSoftShadowMap;
      sun.castShadow = shadowsOn78;
      scene.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined;
        if (m) m.needsUpdate = true; });
    }
    if (shadowsOn78 && sun.shadow.mapSize.x !== plan.shadowMap) {
      sun.shadow.mapSize.set(plan.shadowMap, plan.shadowMap);
      sun.shadow.map?.dispose(); sun.shadow.map = null;
    }
    if (e["planar-reflection"] && !reflector78) {
      reflector78 = new Reflector(new THREE.CircleGeometry(1.5, 22),
        { clipBias: 0.003, textureWidth: 256, textureHeight: 256, color: 0x9fd8e8 });
      reflector78.rotation.x = -Math.PI / 2; reflector78.position.y = 0.53;
      scene.add(reflector78);
    }
    if (reflector78) reflector78.visible = e["planar-reflection"];
    fWater.visible = !e["planar-reflection"];
    shardMat78.emissiveIntensity = e["subsurface-scattering"] ? 0.85 : 0.06;
    shardMat78.opacity = e["subsurface-scattering"] ? 0.62 : 0.95;
    sssMats78.forEach((m) => { m.emissiveIntensity = e["subsurface-scattering"]
      ? (world.night ? 1.4 : 0.55) : 0.05; });
    dust78.visible = e["particles"];
    dustGeo78.setDrawRange(0, plan.particleCount);
    drops.visible = e["particles"];
    cones78.visible = e["volumetric-light"];
    coneMat78.opacity = plan.volumetricOpacity;
    if (!e["motion-blur"]) ghost78.visible = false;
    const grade78 = colorGrade78(e["color-grade"]);
    renderer!.toneMapping = grade78.on ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
    renderer!.toneMappingExposure = grade78.on
      ? Math.max(script49.exposure, grade78.exposure) : grade78.exposure;
    renderer!.domElement.style.filter = grade78.filter;
    stage.dataset.gfx78 = plan.plain; stage.dataset.gfx78Tier = plan.tier;
  }
  applyGfx78Live = applyGfx78;
  applyGfx78();
  const tick = (t: number) => {
    if (!alive) return;
    raf = requestAnimationFrame(tick);
    if (paused53) { last = t;
      const padP = navigator.getGamepads?.().find(Boolean); // v5.4 physical pad can unpause
      if (padP) { const gpP = gamepadPlan48([...padP.axes], padP.buttons.map((b) => b.pressed), prefs.padDeadzone);
        if (gpP.pause && !padPrev48.pause) toggleLevels(false);
        padPrev48 = { ...padPrev48, pause: gpP.pause }; }
      try { renderer!.render(scene, camera); } catch { /* paused frame */ } return; } // Pause freezes world
    const gt53 = t - pauseOffset53; // game clock excludes paused time
    const rawMs = t - last;
    const dt = Math.min(0.05, Math.max(0.001, rawMs / 1000)); last = t;
    if (rawMs > 0 && rawMs < 250) frameEma = frameEma * 0.92 + rawMs * 0.08;
    if (++frameCount % 90 === 0) { // governor: tier from live fps, shed before heat
      const plan78 = gfx78Plan(prefs.gfx78, frameEma, reduced78);
      const next = governorDpr(gfxDpr,
        Math.min(window.devicePixelRatio || 1, gfx.dprCap, plan78.dprCap), frameEma);
      if (next !== gfxDpr) { gfxDpr = next; renderer!.setPixelRatio(gfxDpr); resize(); }
      if (plan78.tier !== gfx78Tier) applyGfx78(); // tier change sheds/restores words
    }
    /* v5.3 physical gamepad polled every frame, dt-scaled look */
    const pad = navigator.getGamepads?.().find(Boolean);
    if (pad) { // v4.8 physical pad: sticks + A/B/X/Y/LB/RB/LT/RT/Start
      const gp = gamepadPlan48([...pad.axes], pad.buttons.map((b) => b.pressed), prefs.padDeadzone);
      padMove48.x = gp.move.x; padMove48.z = gp.move.y;
      if (gp.look.x || gp.look.y) { const st3 = prefs.rpg[world.id];
        st3.yaw -= gp.look.x * dt * 2.4 * prefs.padSensitivity; // companion switch preserves movement/camera: gifts never touch yaw
        camPitch = Math.max(0.28, Math.min(1.15, camPitch + gp.look.y * dt * 1.5 * prefs.padSensitivity)); }
      if (gp.verse && !padPrev48.verse) doAction();
      if (gp.pause && !padPrev48.pause) { if (preview53) { preview53=false; paintTraps(); } else toggleLevels(); }
      if (gp.gift1 && !padPrev48.gift1) useGift(0);
      if (gp.gift2 && !padPrev48.gift2) useGift(1);
      if (gp.boost && !padPrev48.boost) toggleBoost();
      if (gp.context && !padPrev48.context) trapBtn.dispatchEvent(new PointerEvent("pointerdown"));
      if (gp.interact && !padPrev48.interact) interactRun51();
      padPrev48 = { verse: gp.verse, pause: gp.pause, gift1: gp.gift1, gift2: gp.gift2, boost: gp.boost, context: gp.context, interact: gp.interact };
    } else { padMove48.x = 0; padMove48.z = 0; }

    let jx = joyVec.x + dpadVec.x + padMove48.x, jz = joyVec.z + dpadVec.z + padMove48.z;
    if (lookVec.x || lookVec.y) { const st2 = prefs.rpg[world.id];
      st2.yaw -= lookVec.x * dt * 2.4 * prefs.padSensitivity;
      camPitch = Math.max(0.28, Math.min(1.15, camPitch + lookVec.y * dt * 1.5 * prefs.padSensitivity)); }
    if (keys.has("a") || keys.has("arrowleft")) jx -= 1;
    if (keys.has("d") || keys.has("arrowright")) jx += 1;
    if (keys.has("w") || keys.has("arrowup")) jz -= 1;
    if (keys.has("s") || keys.has("arrowdown")) jz += 1;
    const jLen = Math.hypot(jx, jz);
    if (jLen > 1) { jx /= jLen; jz /= jLen; } // diagonal never faster
    const st = prefs.rpg[world.id];
    if (Math.hypot(jx, jz) > 0.12) {
      const hb54 = hoverboardStep54(boostSpeed54, boost, jx, dt, HOVER_RAMPS54.some((rp) => Math.hypot(rp.x - st.x, rp.z - st.z) < 2.2));
      boostSpeed54 = hb54.speed; stage.dataset.hover54 = hb54.plain + (hb54.air ? " Air!" : "") + (hb54.trail ? " Light trail on." : "");
      const r = rpgMove(world, st, jx, jz, dt, hb54.speed); // v5.4 LT momentum, not instant toggle
      if (prefs.mineMode66 && world.id === "gold-alone") { const b66 = GOLD_MINE66.bounds; // v6.6 mine walls
        r.state.x = Math.max(b66.minX, Math.min(b66.maxX, r.state.x));
        r.state.z = Math.max(b66.minZ, Math.min(b66.maxZ, r.state.z)); }
      prefs.rpg[world.id] = r.state;
      if (r.found) {
        teach.textContent = `✨ ${r.found.glyph} ${r.found.name} ally — ${r.found.teach}.`;
        chime(); buzzKind("collect"); sparkles();
        if (r.cleared) {
          teach.textContent = `🏆 ${world.clearLine}`;
          notice(`🏆 ${world.name} allies met — Be a light. Be saved.`);
        }
        setStatus(`${world.icon} ${teach.textContent}`);
        save(); syncProfile(); paintHud(); paintLeft();
      }
      if (t - saveAt > 1200) { saveAt = t; save(); }
    }
    /* v3.9 level thread + Gold traps/lamp + gamepad LB/RB
     * companion gifts, checked a few times a second. */
    if (t - levelCheckAt > 280) {
      levelCheckAt = t;
      checkLevel();
      const trapR = goldNightStarted ? rpgTrapStep(world, prefs.rpg[world.id], gt53, [...sentHome])
        : { state: prefs.rpg[world.id], sent: [] as number[], triggered: [] as ReturnType<typeof goldTrigger53>[] };
      if (trapR.sent.length) {
        prefs.rpg[world.id] = trapR.state;
        trapR.sent.forEach((idx) => sendBotHome(idx));
        const tr53 = trapR.triggered[0];
        if (tr53) { playCue(tr53.sound as never); triggerFx53(prefs.rpg[world.id].x, prefs.rpg[world.id].z, tr53.kind); }
        teach.textContent = tr53 ? tr53.plain : "Kind trap sends a green bot home righteous.";
        setStatus(`${world.icon} ${teach.textContent}`); paintTraps(); paintHud(); paintLeft();
      }
      if (world.id === "gold-alone" && goldNightStarted) { // v4.9 prep phase lamp safe
        const lamp = world.places[0];
        for (let i = 0; i < world.bots; i++) {
          const b = rpgBotPos(world, i, gt53, [...sentHome]);
          if (b.home || lampTouched.has(i)) continue;
          if (Math.hypot(b.x - lamp.x, b.z - lamp.z) <= 1.35) {
            lampTouched.add(i);
            const st2 = prefs.rpg[world.id];
            st2.lamp = Math.max(0, st2.lamp - 1);
            sendBotHome(i, false);
            teach.textContent = st2.lamp > 0
              ? `🪔 A bot reached the lamp — ${st2.lamp} light${st2.lamp > 1 ? "s" : ""} left. Verse-light them home sooner.`
              : "🪔 Lamp dimmed — dawn retry, no progress lost. Level restarts, companions kept.";
            setStatus(`${world.icon} ${teach.textContent}`);
            if (st2.lamp === 0) {
              const r = rpgSelectLevel(world, st2, st2.level);
              prefs.rpg[world.id] = r.state; lampTouched.clear(); paintTraps();
            }
            save(); paintHud(); paintLeft();
          }
        }
      }
    }
    const cur = prefs.rpg[world.id];
    const moving = Math.hypot(jx, jz) > 0.12;
    const bob = reduced ? 0 : Math.sin(t / (moving ? 150 : 300)) * (moving ? 0.1 : 0.07);
    player.position.set(cur.x, bob + jumpHeight62(performance.now() - jump62At), cur.z); // v6.2 Y jump visible parabola
    playerShadow.position.set(cur.x, 0.02, cur.z);
    /* v4.1 scholar turns and leans the way Cohen steers. */
    const faceTarget = rpgFacing(cur.yaw, jx, jz);
    if (faceTarget !== null) playerFace = rpgTurnToward(playerFace, faceTarget, dt);
    player.rotation.y = playerFace;
    player.rotation.z = reduced ? 0 : -jx * 0.16;
    player.rotation.x = reduced ? 0 : (moving ? (boost ? 0.14 : 0.07) : 0);
    companionGroup.position.lerp(new THREE.Vector3(cur.x, bob + jumpHeight62(performance.now() - jump62At), cur.z), reduced ? 1 : 0.22); // v6.9 follow lag + jump with Cohen
    companionGroup.children.forEach((c69, i69) => { const base69 = typeof c69.userData.baseY69 === "number" ? c69.userData.baseY69 : c69.position.y;
      c69.position.y = base69 + (reduced ? 0 : Math.sin(t / 420 + Math.floor(i69 / 4) * 1.7) * 0.08); }); // v6.9 absolute bob, parts stay together
    companionGroup.rotation.y = playerFace;
    if (moving && !reduced && t - trailAt > 60) {
      trailAt = t;
      const arr = trailGeo.attributes.position.array as Float32Array;
      arr.copyWithin(0, 3);
      arr[arr.length - 3] = cur.x; arr[arr.length - 2] = 0.18; arr[arr.length - 1] = cur.z;
      trailGeo.attributes.position.needsUpdate = true;
    }
    /* Neighbours wander; near one teaches, label near only. */
    if (mineBotMeshes66.length) mineBots66(prefs.mineTime66, [...mineStunned66], { x: cur.x, z: cur.z }).forEach((b66, i) => {
      const grp66 = mineBotMeshes66[i]; if (!grp66) return;
      grp66.position.set(b66.x, b66.stunned ? 0.15 : 0, b66.z);
      grp66.rotation.y = b66.stunned ? t / 180 : Math.atan2(cur.x - b66.x, cur.z - b66.z); }); // v6.6 bots bounce/seek, stunned spin
    neighbourMeshes.forEach(({ grp, label }, i) => {
      const np = rpgNeighbourPos(world, i, gt53);
      grp.position.set(np.x, reduced ? 0 : Math.abs(Math.sin(t / 340 + i * 2)) * 0.06, np.z);
      grp.rotation.y = Math.atan2(cur.x - np.x, cur.z - np.z);
      label.visible = Math.hypot(np.x - cur.x, np.z - cur.z) <= 6.5;
    });
    if (t - neighbourCheckAt > 700) {
      neighbourCheckAt = t;
      const near = rpgNearestNeighbour(world, cur, gt53);
      if (near && !neighboursMet.has(near.neighbour.name)) {
        neighboursMet.add(near.neighbour.name);
        teach.textContent = `💬 ${near.neighbour.teach}`;
        setStatus(`${world.icon} ${teach.textContent}`);
        chime();
      }
      if (teach.textContent && teach.textContent !== teachSeen) {
        teachSeen = teach.textContent;
        teachPill.textContent = teachSeen;
        teachPill.hidden = false; teachUntil = t + 4200;
      }
      if (!teachPill.hidden && t > teachUntil) teachPill.hidden = true;
      /* guide updated below at 150ms cadence (v4.9) */
      /* v4.9 interactive props prompt, near only. */
      const prop = nearestPropPlan(world.id, cur.x, cur.z);
      const monument58 = spec55 && Math.hypot(spec55.interactive.x - cur.x, spec55.interactive.z - cur.z) <= 3.6;
      const sign58 = town62 && SHALOM_HOLO_SIGNS56.some((sg) => Math.hypot(sg.x - cur.x, sg.z - cur.z) <= 1.8);
      const letter58P = town62 && !monument58 && !shalomFutureSpot56(cur.x, cur.z) && !sign58 ? letterSpot58(cur.x, cur.z) : null;
      const trapNear60 = world.id === "gold-alone" && cur.traps.some((t) => Math.hypot(t.x - cur.x, t.z - cur.z) <= 2.4);
      const tourProp65 = prefs.tourMode65 ? tourSpot65(world.id, cur.x, cur.z) : null;
      const mineNug66 = world.id === "gold-alone" && prefs.mineMode66 ? mineSpot66(prefs.mineCollected66, cur.x, cur.z) : null;
      const mineExitNear66 = world.id === "gold-alone" && prefs.mineMode66
        && Math.hypot(GOLD_MINE66.exit.x - cur.x, GOLD_MINE66.exit.z - cur.z) <= 2.6;
      const prompt57 = world.id === "gold-alone" && prefs.mineMode66 && !mineExitNear66 && !mineNug66
        ? { id: "mine66", icon: "⛏️", action: `Y — Gold Mine ${prefs.mineGold66}/20` }
        : mineExitNear66 ? { id: "mine66-exit", icon: "🚪", action: `Y — Exit gate Gold ${prefs.mineGold66}/20` }
        : mineNug66 ? { id: `mine66-${mineNug66.id}`, icon: "💎", action: `Y — collect gold nugget ${prefs.mineGold66}/20` }
        : tourProp65 ? { id: `tour65-${tourProp65.id}`, icon: tourProp65.icon, action: `Y — Tour prop ${tourProp65.name}: dialogue bark + easter egg` }
        : trapNear60 ? { id: "gold-trap-test60", icon: "🧪", action: "Y — test near contraption, chain reaction" }
        : letter58P ? { id: `letter58-${letter58P.id}`, icon: letter58P.glyph, action: `Y — ${letter58P.glyph} ${letter58P.name} dialogue + ability trial` }
        : town62 && !monument58 && !shalomFutureSpot56(cur.x, cur.z) && !sign58 && erieAt58(cur.x, cur.z)
          ? { id: "erie58", icon: "🛸", action: "Y — Captain Erie TrailBlazer, Seen-in-Light clip + trail guide" }
        : town62 && !monument58 && !shalomFutureSpot56(cur.x, cur.z) && !sign58
        ? (secretAt57(cur.x, cur.z) ? { id: `secret-${secretAt57(cur.x, cur.z)!.id}`, icon: secretAt57(cur.x, cur.z)!.icon, action: `Y — ${secretAt57(cur.x, cur.z)!.name} secret` }
          : OPEN_WORLD_DISTRICTS57.find((d) => Math.hypot(d.x - cur.x, d.z - cur.z) <= 3.4)
            ? { id: `station-${OPEN_WORLD_DISTRICTS57.find((d) => Math.hypot(d.x - cur.x, d.z - cur.z) <= 3.4)!.id}`,
                icon: OPEN_WORLD_DISTRICTS57.find((d) => Math.hypot(d.x - cur.x, d.z - cur.z) <= 3.4)!.icon,
                action: `Y — ${OPEN_WORLD_DISTRICTS57.find((d) => Math.hypot(d.x - cur.x, d.z - cur.z) <= 3.4)!.interior}` } : null)
        : world.id === "gold-alone" && goldAuthoredAt57(cur.x, cur.z)
          ? { id: `authored-${goldAuthoredAt57(cur.x, cur.z)!.id}`, icon: goldAuthoredAt57(cur.x, cur.z)!.icon,
              action: `Y — ${goldAuthoredAt57(cur.x, cur.z)!.name}` }
        : world.id === "gold-alone" && goldCitySpot60(cur.x, cur.z)
          ? { id: `city60-${goldCitySpot60(cur.x, cur.z)!.id}`, icon: goldCitySpot60(cur.x, cur.z)!.icon,
              action: `Y — ${goldCitySpot60(cur.x, cur.z)!.name} mission + collectible` } : null;
      if (journey74) paint74Near?.(Math.hypot(cur.x, cur.z) <= 6 ? "Healing Fountain"
        : prompt57 ? prompt57.action.replace(/^Y — /, "").split(":")[0]
        : prop ? prop.name : null); // v7.4 gold Interact label = outcome, fountain near centre
      if (prompt57 && prompt57.id !== nearPropId) { // v5.7 prompt = outcome
        nearPropId = prompt57.id; interactBtn.hidden = false;
        interactBtn.innerHTML = `<b>Y ${prompt57.icon}</b><small>Interact</small>`;
        interactBtn.setAttribute("aria-label", prompt57.action);
      } else if (!prompt57 && prop && prop.id !== nearPropId) {
        nearPropId = prop.id;
        interactBtn.hidden = false;
        interactBtn.innerHTML = `<b>Y ${prop.icon}</b><small>Interact</small>`; interactBtn.setAttribute("aria-label", `Y Interact — ${prop.action}`);
        interactBtn.setAttribute("aria-label", `${prop.action} — ${prop.outcome}`);
      } else if (!prop && nearPropId) { nearPropId = ""; interactBtn.innerHTML = town62 ? "<b>Y</b><small>Jump</small>" : "<b>Y</b><small>Interact</small>"; } // v7.3 Y label truth
    }
    if (t - guideAt > 150) { // v4.9 guide arrow responsive, cached nodes
      guideAt = t;
      const gd = rpgGuide(world, cur, gt53);
      if (guideArrowEl) guideArrowEl.style.transform = `rotate(${gd.bearing - 90}deg)`;
      if (guideDistEl) guideDistEl.textContent = goldNightStarted ? `${gd.label} ${gd.dist}m` : `🌅 Prep`;
      guide.title = goldNightStarted ? `Guide to ${gd.label} — ${gd.dist} metres` : "Prep phase — Start Night when ready";
    }
    /* v4.9 boss entity visible + turning on boss levels. */
    {
      const bp = bossPlan(world.id);
      bossGroup.visible = bp.boss && cur.level === bp.level;
      if (bossGroup.visible) bossGroup.position.set(rpgLevel(world, cur.level).x, bossGroup.position.y, rpgLevel(world, cur.level).z); // v4.9 boss stands at the beacon
      if (bossGroup.visible && !reduced) {
        const r1 = bossGroup.getObjectByName("boss-ring"); if (r1) r1.rotation.z = t / 1400;
        const r2 = bossGroup.getObjectByName("boss-ring2"); if (r2) r2.rotation.z = -t / 1900;
        bossGroup.position.y = Math.sin(t / 650) * 0.14;
      }
    }
    if (!reduced) {
      cloudGroup.children.forEach((cloud, i) => {
        cloud.position.x += dt * (0.35 + i * 0.05);
        if (cloud.position.x > 38) cloud.position.x = -38;
      });
      drops.rotation.y = t / 900;
      fountain.position.y = Math.sin(t / 700) * 0.03;
      if (gfx.waterScroll) { // living water, still under Reduced Motion
        waterNormal.offset.x = (t / 9000) % 1; waterNormal.offset.y = (t / 14000) % 1;
        fountainNormal.offset.x = (t / 5000) % 1; fountainNormal.offset.y = -(t / 7000) % 1;
      }
    }
    for (let i = fxRings53.length - 1; i >= 0; i--) {
      const f = fxRings53[i]; f.mesh.scale.multiplyScalar(1 + dt * 3.2);
      (f.mesh.material as THREE.MeshBasicMaterial).opacity -= dt * 1.1;
      if (t > f.until) { scene.remove(f.mesh); f.mesh.geometry.dispose();
        (f.mesh.material as THREE.Material).dispose(); fxRings53.splice(i, 1); }
    }
    if (preview53) { const g53 = trapGroup.getObjectByName("preview53");
      if (g53) g53.position.set(cur.x + Math.sin(cur.yaw) * 1.6, 0.16, cur.z + Math.cos(cur.yaw) * 1.6); }
    if (beamMesh.visible && t > beamUntil) {
      const m = beamMesh.material as THREE.MeshBasicMaterial;
      m.opacity -= dt * 2.4;
      if (m.opacity <= 0) beamMesh.visible = false;
    }
    for (let i = hearts.length - 1; i >= 0; i--) {
      hearts[i].sp.position.y += dt * 0.9;
      if (t > hearts[i].until) { const sp = hearts[i].sp; scene.remove(sp);
        (sp.material as THREE.SpriteMaterial).map?.dispose(); sp.material.dispose(); hearts.splice(i, 1); }
    }
    const lvNow = rpgLevel(world, cur.level);
    const targetNow = cur.stage === "gate" ? RPG_GATE : lvNow;
    beacon.position.set(targetNow.x, 0, targetNow.z);
    beacon.visible = cur.stage !== "trial";
    const bKey = `${cur.level}-${cur.stage}`;
    if (bKey !== beaconKey) {
      beaconKey = bKey;
      beacon.remove(beaconLabel);
      (beaconLabel.material as THREE.SpriteMaterial).map?.dispose(); beaconLabel.material.dispose();
      beaconLabel = rpgTextSprite(cur.stage === "gate" ? "✦" : lvNow.glyph, "#ffe9a8", 104);
      beaconLabel.position.y = 3.1; beacon.add(beaconLabel);
    }
    beaconRing.scale.setScalar(reduced ? 1 : 1 + Math.sin(t / 380) * 0.08);
    placeSigns.forEach(({ pl, sign }) => {
      sign.visible = Math.hypot(pl.x - cur.x, pl.z - cur.z) <= 10; // labels near only
    });
    if (futureCars56.length) { // v5.6 sky lanes move on game clock; Pause freezes them
      if (!reduced) futureCars56.forEach((fc) => {
        const cp = flyingCarStep56(gt53, fc.lane, fc.i);
        fc.grp.position.set(cp.x, cp.y, cp.z); fc.grp.rotation.y = -cp.heading;
      });
      holoSigns56.forEach((hs, hi) => {
        hs.sp.visible = Math.hypot(hs.x - cur.x, hs.z - cur.z) <= 12; // holo signs near only
        if (!reduced) hs.sp.position.y = 3.15 + Math.sin(gt53 / 620 + hi * 1.9) * 0.14;
      });
      if (skyRing56 && !reduced) skyRing56.rotation.y = gt53 / 60000;
    }
    if (birds57.length && !reduced) birds57.forEach((dove, bi) => { // v5.7 doves on game clock, Pause freezes
      const bp57 = birdsStep57(gt53, bi); dove.position.set(bp57.x, bp57.y, bp57.z); });
    if (snow60 && !reduced) { snow60.position.y = -((gt53 / 900) % 3); snow60.rotation.y = gt53 / 90000; } // v6.0 snowfall on game clock, Pause freezes
    if (dust78.visible && !reduced) { dust78.rotation.y = gt53 / 24000; dust78.position.y = Math.sin(gt53 / 1600) * 0.18; } // v7.8 particles drift
    if (cones78.visible && !reduced) cones78.rotation.y = gt53 / 30000; // v7.8 volumetric cones breathe
    { const dx78 = cur.x - prevPlayer78.x, dz78 = cur.z - prevPlayer78.z;
      const speed78 = Math.hypot(dx78, dz78) / Math.max(dt, 0.001);
      const mb78 = motionBlur78(speed78, gfx78Current.effective["motion-blur"]);
      ghost78.visible = mb78.active && !reduced;
      if (ghost78.visible) {
        const inv78 = 1 / Math.max(Math.hypot(dx78, dz78), 0.001);
        ghost78.position.set(cur.x - dx78 * inv78 * mb78.stretch * 0.55, 1.1,
          cur.z - dz78 * inv78 * mb78.stretch * 0.55);
        ghost78.scale.set(1, 1, mb78.stretch);
        ghost78.rotation.y = Math.atan2(dx78, dz78);
        (ghost78.material as THREE.MeshBasicMaterial).opacity = mb78.opacity;
      }
      prevPlayer78.x = cur.x; prevPlayer78.z = cur.z; }
    glyphMeshes.forEach(({ g, grp, orb }, i) => {
      const got = cur.found.includes(g.id);
      grp.position.y = reduced ? 0 : Math.sin(t / 420 + i * 1.7) * 0.16;
      orb.scale.setScalar(got ? 0.55 : 1);
      (orb.material as THREE.MeshStandardMaterial).emissiveIntensity = got ? 0.15 : 0.85;
    });
    botMeshes.forEach((grp, i) => {
      const b = rpgBotPos(world, i, gt53, [...sentHome]);
      grp.visible = !b.home && goldNightPlan(goldNightStarted).botsVisible; // v4.9 Gold prep calm
      grp.position.set(b.x, reduced ? 0 : Math.abs(Math.sin(t / 260 + i * 2)) * 0.12, b.z);
      grp.rotation.y = Math.atan2(cur.x - b.x, cur.z - b.z);
    });
    /* v4.1 cinematic camera: opening sweep (tap skips, still
     * under Reduced Motion), then pitch/zoom Cohen controls,
     * hoverboard boost widens the view a breath. */
    const intro = reduced ? rpgCameraIntro(1) : rpgCameraIntro((t - introStart) / introMs);
    stage.classList.toggle("rpg-intro", !intro.done);
    introCard.style.opacity = intro.done ? "0" : "1";
    const camYaw = cur.yaw + intro.yawOff;
    const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
    const dist = intro.done ? camDist : intro.dist;
    const height = intro.done ? Math.max(2.6, camDist * Math.tan(camPitch) * 0.72) : intro.height;
    const camTarget = new THREE.Vector3(cur.x - fx * dist, height, cur.z - fz * dist);
    if (reduced || camera.position.lengthSq() === 0) camera.position.copy(camTarget);
    else camera.position.lerp(camTarget, dampFactor(dt, intro.done ? controllerPlan53().cameraDampRate : 10)); // v5.3 smoothing without lag
    camera.lookAt(cur.x + fx * 4, 1.4, cur.z + fz * 4);
    const wantFov = stageFov(stage.clientWidth || 360, stage.clientHeight || 480) + (boost && moving ? 5 : 0);
    if (Math.abs(camera.fov - wantFov) > 0.1) {
      camera.fov += (wantFov - camera.fov) * dampFactor(dt, 5); camera.updateProjectionMatrix();
    }
    try {
      renderer!.render(scene, camera);
      framesDrawn++;
      if (framesDrawn === 2) { // v4.7 first-frame proof: black pixels = auto fallback
        try {
          const gl = renderer!.getContext();
          const px = new Uint8Array(4);
          gl.readPixels(Math.floor(gl.drawingBufferWidth / 2), Math.floor(gl.drawingBufferHeight / 2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          if (px[0] + px[1] + px[2] === 0) { alive = false; cancelAnimationFrame(raf); startFallback2D("3D frame drew black on this device"); return; }
        } catch { /* sampling is proof only, never a new failure */ }
      }
      /* v4.9 beat pill readable over the sweep, fades with
       * intro.done above; small, top, pointer-none — world
       * visible behind it from frame one, never black. */
    } catch {
      alive = false; cancelAnimationFrame(raf); // tick error: auto 2.5D fallback, no black loop
      startFallback2D("3D drawing stopped on this device");
    }
  };
  paintHud(); paintLeft(); stage.focus({ preventScroll: true }); // WASD works without a tap hunt
  raf = requestAnimationFrame(tick);
  rpgCleanup = () => {
    alive = false; cancelAnimationFrame(raf); ro?.disconnect();
    applyGfx78Live = null; reflector78?.getRenderTarget().dispose(); // v7.8 live applier rests
    save();
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose?.();
      const mat = (mesh as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((m) => {
        const sm = m as THREE.MeshStandardMaterial;
        sm.map?.dispose?.(); sm.normalMap?.dispose?.(); sm.roughnessMap?.dispose?.(); m.dispose();
      });
    });
    envTarget?.dispose();
    renderer!.dispose();
    renderer!.forceContextLoss();
    stage.remove();
    const host = document.getElementById("span-game");
    if (host) host.innerHTML = "";
  };
}
/* v3.3 one continuous screen (Cohen: the two screens can
 * function as one continuous screen). Unified home is a
 * single Pie OS surface spanning both displays across the
 * hinge; Dual keeps the reference two-screen home. */
function syncSpanScreen() {
  const el = document.getElementById("span-screen");
  if (!el) return;
  const rpgOn = Boolean(rpgActiveWorld); // v4.2 all 22 worlds span in Single (Bible/book dual via spanLayout)
  const layout = spanLayout(prefs.displayMode, currentApp, handheldOn);
  const worldSpan = rpgOn && layout.span && worldSpansFullScreen(prefs.displayMode, handheldOn); // v7.6 Bible/Book/handheld dual guard wins
  device.dataset.span = layout.span || worldSpan ? "full" : "dual";
  const on = worldSpan || (layout.span && (currentApp === "home" || rpgOn));
  el.classList.toggle("span-game-on", on && rpgOn);
  el.hidden = !on;
  device.classList.toggle("span-one", on);
  document.querySelectorAll<HTMLButtonElement>("[data-screen-mode]").forEach((x) =>
    x.setAttribute("aria-pressed", String(x.dataset.screenMode === prefs.displayMode)));
  const b = document.getElementById("dock-span");
  if (b) { b.setAttribute("aria-pressed", String(spanScreen(prefs.displayMode).span));
    b.textContent = spanScreen(prefs.displayMode).span ? "▦ Dual" : "▭ Single";
    b.setAttribute("aria-label", spanScreen(prefs.displayMode).span
      ? "Single screen on — tap for Dual" : "Dual screens on — tap for Single"); }
}

/* v4.7 Desk Pen + Notebook (Cohen 2026-12-30). Pen overlay
 * is body-level, transparent, pointer-none, below the gaming
 * pad — v4.6 black-screen rules. Auto-returns on insert. */
let penTool: "ink" | "highlight" | "erase" = "ink";
let nbUndo: string[] = []; let nbRedo: string[] = [];
let nbQuery = "";
let notebookRO: ResizeObserver | null = null;
function stopNotebook() { notebookRO?.disconnect(); notebookRO = null; }
function syncPen() {
  const pen = document.getElementById("pie-pen");
  if (pen) { pen.hidden = !prefs.penMode; pen.dataset.color = prefs.penColor;
    if (prefs.penMode && !pen.style.transform) pen.style.transform = `translate(${Math.max(24, window.innerWidth - 90)}px, ${Math.max(24, window.innerHeight - 120)}px) rotate(-32deg)`; }
  document.body.classList.toggle("pen-on", prefs.penMode);
  document.querySelectorAll<HTMLButtonElement>("[data-pen-toggle]").forEach((b) => {
    b.setAttribute("aria-pressed", String(prefs.penMode));
    b.textContent = prefs.penMode ? "✒️ Pen in hand — tap to put back" : "✒️ Pick up pen";
  });
}
function setPen(on: boolean, why = "") {
  prefs.penMode = on; save(); syncPen();
  if (on) { playCue("select"); buzz(10); setStatus("✒️ Crystal pen in hand — it follows your finger. Write in the Notebook; tap Pen again to put it back on the desk."); }
  else if (why) setStatus(`✒️ Pen back on the desk${why}.`);
}
function penReturn(why: string) { if (prefs.penMode) setPen(false, why); }
document.getElementById("control-dock")?.addEventListener("click", () => penReturn(" — dock"));
window.addEventListener("pointermove", (e) => {
  if (!prefs.penMode) return;
  const pen = document.getElementById("pie-pen");
  if (pen) pen.style.transform = `translate(${e.clientX}px, ${e.clientY}px) rotate(-32deg)`;
}, { passive: true });
window.addEventListener("keydown", (e) => { if (e.key === "Escape" && prefs.penMode) setPen(false, " — Escape"); });

function nbSnapshot() { nbUndo.push(JSON.stringify(prefs.notebook)); if (nbUndo.length > 40) nbUndo.shift(); nbRedo = []; }
function nbRestore(json: string) { try { prefs.notebook = sanitizeNotebook(JSON.parse(json)); } catch { /* keep */ } save(); renderApp("notebook"); }

function renderNotebook(extra: HTMLElement) {
  const st = prefs.notebook;
  const { book, section, page } = notebookActive(st);
  const wrap = document.createElement("div"); wrap.className = "notebook-wrap"; wrap.dataset.bookColor = book.color;
  /* Index + tools: side by side with the page in Dual,
   * compact drawer above the page in Single span. */
  const side = document.createElement("div"); side.className = "notebook-side";
  const search = document.createElement("input");
  search.type = "search"; search.value = nbQuery; search.placeholder = "Search pages…";
  search.setAttribute("aria-label", "Search Notebook pages");
  search.addEventListener("input", () => { nbQuery = search.value.slice(0, 80);
    const hitsEl = side.querySelector(".nb-hits"); if (!hitsEl) return; hitsEl.innerHTML = "";
    notebookSearch(prefs.notebook, nbQuery).forEach((h) => hitsEl.append(mkBtn(`🔎 ${h.title} · ${h.where}`, () => {
      prefs.notebook.bookId = h.bookId; prefs.notebook.sectionId = h.sectionId; prefs.notebook.pageId = h.pageId;
      save(); renderApp("notebook"); }))); });
  side.append(search);
  const hits = document.createElement("div"); hits.className = "nb-hits"; side.append(hits);
  st.books.forEach((b) => {
    const bb = mkBtn(`${b.id === book.id ? "✓ " : ""}📓 ${b.title}`, () => {
      prefs.notebook.bookId = b.id; prefs.notebook.sectionId = b.sections[0].id; prefs.notebook.pageId = b.sections[0].pages[0].id;
      save(); renderApp("notebook"); });
    bb.className = "nb-book"; bb.dataset.color = b.color; side.append(bb);
    if (b.id === book.id) b.sections.forEach((sec) => {
      const sb = mkBtn(`${sec.id === section.id ? "✓ " : ""}${sec.title}`, () => {
        prefs.notebook.sectionId = sec.id; prefs.notebook.pageId = sec.pages[0].id; save(); renderApp("notebook"); });
      sb.className = "nb-section"; side.append(sb);
      if (sec.id === section.id) sec.pages.forEach((pg) => {
        const pb = mkBtn(`${pg.id === page.id ? "✓ " : ""}${pg.title}`, () => {
          prefs.notebook.pageId = pg.id; save(); renderApp("notebook"); });
        pb.className = "nb-page"; pb.setAttribute("aria-label", `Page ${pg.title} — ${pg.text.slice(0, 60) || "ink page"}`);
        side.append(pb);
      });
    });
  });
  side.append(appRow(
    mkBtn("＋ Notebook", () => { nbSnapshot(); prefs.notebook = notebookAdd(prefs.notebook, "book"); save(); renderApp("notebook"); }),
    mkBtn("＋ Section", () => { nbSnapshot(); prefs.notebook = notebookAdd(prefs.notebook, "section"); save(); renderApp("notebook"); }),
    mkBtn("＋ Page", () => { nbSnapshot(); prefs.notebook = notebookAdd(prefs.notebook, "page"); save(); renderApp("notebook"); })));
  side.append(mkP("Kept on this device only — no sync claimed. Save Backup exports it.", "teach"));

  const main = document.createElement("div"); main.className = "notebook-main";
  const title = document.createElement("input");
  title.type = "text"; title.value = page.title; title.maxLength = 60;
  title.setAttribute("aria-label", "Page title");
  title.addEventListener("input", () => { page.title = title.value.slice(0, 60) || "Page"; save(); });
  main.append(title);
  const penBtn = mkBtn("", () => setPen(!prefs.penMode)); penBtn.dataset.penToggle = "1";
  main.append(appRow(penBtn,
    mkBtn("↩ Undo", () => { const prev = nbUndo.pop(); if (!prev) { setStatus("Nothing to undo."); return; } nbRedo.push(JSON.stringify(prefs.notebook)); nbRestore(prev); }),
    mkBtn("↪ Redo", () => { const next = nbRedo.pop(); if (!next) { setStatus("Nothing to redo."); return; } nbUndo.push(JSON.stringify(prefs.notebook)); nbRestore(next); })));
  main.append(appRow(...NOTEBOOK_INKS.map((c) => {
    const b = mkBtn(c.name, () => { prefs.penColor = c.id; penTool = "ink"; save(); renderApp("notebook"); });
    b.className = "nb-ink"; b.style.setProperty("--ink", c.hex);
    b.setAttribute("aria-pressed", String(prefs.penColor === c.id && penTool === "ink")); return b;
  })));
  main.append(appRow(
    ...([2, 4, 7, 12] as const).map((w) => {
      const b = mkBtn(`${w}px`, () => { prefs.penWidth = w; save(); renderApp("notebook"); });
      b.setAttribute("aria-pressed", String(prefs.penWidth === w)); return b;
    }),
    mkBtn("🖍 Highlighter", () => { penTool = "highlight"; renderApp("notebook"); }),
    mkBtn("🧽 Eraser", () => { penTool = "erase"; renderApp("notebook"); })));
  const canvas = document.createElement("canvas");
  canvas.className = "notebook-page"; canvas.dataset.zone = "notebook";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `Notebook page ${page.title} — draw with pen or finger. Ink kept on this device.`);
  const paint = () => {
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = "#fffdf4"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(37,99,235,.14)"; ctx.lineWidth = 1;
    for (let y = h / 14; y < h; y += h / 14) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    notebookStrokes(page.ink).forEach((s) => {
      const hex = NOTEBOOK_INKS.find((c) => c.id === s.color)?.hex ?? "#2563eb";
      ctx.globalAlpha = s.tool === "highlight" ? 0.35 : 1;
      ctx.strokeStyle = hex; ctx.lineWidth = Math.max(1, s.width * w / 720);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath();
      s.pts.forEach((pt, i) => { const x = pt.x / 1000 * w, y = pt.y / 1000 * h; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.stroke(); ctx.globalAlpha = 1;
    });
    ctx.font = `${Math.round(w / 14)}px serif`; ctx.fillStyle = "#b8860b";
    page.stamps.forEach((g, i) => ctx.fillText(g, 12 + (i % 10) * w / 11, 44 + Math.floor(i / 10) * 52));
  };
  const fit = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(280, Math.round(r.width * dpr));
    canvas.height = Math.max(200, Math.round(r.width * 0.72 * dpr));
    paint();
  };
  requestAnimationFrame(fit);
  notebookRO = new ResizeObserver(() => fit()); notebookRO.observe(canvas);
  let drawing: string[] | null = null;
  const ptOf = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return `${Math.max(0, Math.min(1000, Math.round((e.clientX - r.left) / Math.max(1, r.width) * 1000)))},${Math.max(0, Math.min(1000, Math.round((e.clientY - r.top) / Math.max(1, r.height) * 1000)))}`;
  };
  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" && prefs.penMode && penTool === "ink" && e.isPrimary === false) return; // palm guard
    nbSnapshot(); drawing = [ptOf(e)]; canvas.setPointerCapture(e.pointerId); e.preventDefault();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    const pt = ptOf(e);
    if (drawing[drawing.length - 1] !== pt) {
      drawing.push(pt);
      const keep = page.ink;
      if (penTool === "erase") {
        const [ex, ey] = pt.split(",").map(Number);
        page.ink = notebookStrokes(page.ink).filter((s) => !s.pts.some((q) => Math.hypot(q.x - ex, q.y - ey) < 60))
          .map((s) => `${s.tool},${s.color},${s.width}:${s.pts.map((q) => `${q.x},${q.y}`).join(";")}`).join("|");
      } else {
        page.ink = sanitizeNotebookInk([keep, `${penTool},${prefs.penColor},${penTool === "highlight" ? 20 : prefs.penWidth}:${drawing.join(";")}`].filter(Boolean).join("|"));
      }
      paint(); if (penTool !== "erase") page.ink = keep;
    }
    e.preventDefault();
  });
  const endInk = () => {
    if (!drawing) return;
    if (penTool !== "erase" && drawing.length > 1)
      page.ink = sanitizeNotebookInk([page.ink, `${penTool},${prefs.penColor},${penTool === "highlight" ? 20 : prefs.penWidth}:${drawing.join(";")}`].filter(Boolean).join("|"));
    drawing = null; save(); paint();
    setStatus("✒️ Ink kept on this device — autosaved in your Notebook.");
  };
  canvas.addEventListener("pointerup", endInk);
  canvas.addEventListener("pointercancel", endInk);
  main.append(canvas);
  const text = document.createElement("textarea");
  text.className = "office-doc"; text.rows = 4; text.maxLength = 8000; text.value = page.text;
  text.placeholder = "Type here — kept on this device only.";
  text.setAttribute("aria-label", "Notebook page text");
  text.addEventListener("input", () => { page.text = text.value.slice(0, 8000); save(); });
  main.append(text);
  main.append(mkP("Hebrew letter stamps — allies who teach:", "teach"));
  main.append(appRow(...LETTERS.map((l) => mkBtn(l.glyph, () => {
    nbSnapshot(); if (page.stamps.length < 44) page.stamps.push(l.glyph);
    save(); renderApp("notebook"); setStatus(`${l.glyph} ${l.name} — ${l.sound}, ${l.meaning}. Stamp kept on the page.`);
  }))));
  const checkInput = document.createElement("input");
  checkInput.type = "text"; checkInput.maxLength = 120; checkInput.placeholder = "Checklist item…";
  checkInput.setAttribute("aria-label", "New checklist item");
  main.append(appRow(checkInput, mkBtn("＋ Check", () => {
    const t = checkInput.value.trim().slice(0, 120); if (!t) return;
    nbSnapshot(); page.checks.push({ text: t, done: false }); save(); renderApp("notebook");
  })));
  page.checks.forEach((c, i) => main.append(appRow(
    mkBtn(`${c.done ? "☑" : "☐"} ${c.text}`, () => { page.checks[i].done = !page.checks[i].done; save(); renderApp("notebook"); }),
    mkBtn("✕", () => { nbSnapshot(); page.checks.splice(i, 1); save(); renderApp("notebook"); }))));
  main.append(appRow(
    mkBtn("⧉ Copy page", () => { void navigator.clipboard?.writeText(notebookExportText(prefs.notebook)).then(() => setStatus("📓 Page copied — paste it anywhere."), () => setStatus("Copy was blocked by the browser — use Download page.")); }),
    mkBtn("⬇ Download page", () => {
      const blob = new Blob([notebookExportText(prefs.notebook)], { type: "text/markdown" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = `${page.title.replace(/[^\w-]+/g, "-") || "notebook-page"}.md`; a.click();
      window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      setStatus("📓 Page downloaded from this device.");
    })));
  wrap.append(side, main);
  extra.append(wrap);
  syncPen();
}

function renderDesk(extra: HTMLElement) {
  extra.append(mkP("🖥️ The desk — Pie Duo centre, everything here does a real thing.", "teach"));
  const desk = document.createElement("div"); desk.className = "pie-desk";
  DESK_OBJECTS.forEach((o) => {
    const b = mkBtn(`${o.icon} ${o.name}`, () => {
      if (o.id === "pen") setPen(!prefs.penMode);
      else if (o.id === "notebook") openInfo("notebook");
      else if (o.id === "tray") openInfo("library");
      else if (o.id === "books") openInfo("books");
      else if (o.id === "media") { applyView("cinema"); setStatus("🎬 Giant Pie Cinema Wall — original, not IMAX. Pie OS still live on both screens."); }
      else if (o.id === "lamp") { prefs.deskProps = !prefs.deskProps; save(); syncDeskProps(); setStatus(prefs.deskProps ? "🪔 Desk lamp on — props on the deck." : "🪔 Desk lamp off — clean desk."); }
      renderApp("office");
    });
    b.className = "desk-object"; b.setAttribute("aria-label", `${o.name} — ${o.plain}`);
    if (o.id === "pen") b.dataset.penToggle = "1";
    desk.append(b);
  });
  extra.append(desk);
  extra.append(mkP("Postures by use: Hold inspect · Book read dual · Single span · Play gaming pad · Compose keyboard · Watch cinema · Dock pedestal. One Duo, Pie OS on its screens.", "teach"));
  syncPen();
}

function renderApp(id: string, cartId?: string) {
  currentApp = id;
  document.getElementById("device")!.dataset.slotStrip = slotStrip(id).mode;
  document.body.classList.remove("rpg-on", "gaming-pad");
  syncSpanScreen();
  document.getElementById("device")!.dataset.app = id; // book mode: pages across BOTH screens
  if (id !== "books") { const bl = document.getElementById("book-left"); if (bl) { bl.hidden = true; bl.innerHTML = ""; } }
  if (id !== "game" && id !== "gold" && id !== "learn") { const ul = document.getElementById("universe-left"); if (ul) { ul.hidden = true; ul.innerHTML = ""; } }
  if (id !== "gold") stopGoldAnim();
  stopRpg(); stopNotebook(); syncSpanScreen();
  const extra = infoExtra;
  const focusLabel = extra.contains(document.activeElement) ? (document.activeElement as HTMLElement).textContent : null;
  extra.innerHTML = "";
  if (panelPlaying !== id) { window.clearInterval(movieTimer); panelPlaying = ""; }
  /* v3.5 exact cartridge: shared doors never collapse into
   * identical content — the inserted cartridge names itself. */
  const exactCart = cartridge(cartId) ?? cartridge(runningCartId);
  const willRoam = Boolean(exactCart && rpgWorld(exactCart.id) && rpgAltMode !== "real");
  if (exactCart && exactCart.door === id && !isSystemApp(id) && !willRoam) { // v4.3 no banner eating the game stage
    const banner = mkP(`${exactCart.icon} ${exactCart.name} ${exactCart.letter} · ${cartridgeFinish(exactCart.id).theme} · ${cartridgeProgressLine(exactCart.id, prefs)}`, "cart-banner");
    banner.style.setProperty("--cart", exactCart.color);
    extra.append(banner);
  }
  /* v4.2 22 Worlds: inserting any crystal cartridge opens its
   * 3D free-roam world first; its real function stays one tap
   * away and is never replaced. Flagship doors keep theirs. */
  const exactWorld = exactCart ? rpgWorld(exactCart.id) : null;
  if (exactWorld && exactCart && !["game", "gold", "learn"].includes(id)) {
    if (rpgAltMode !== "real") {
      renderRpg(exactWorld, extra, { label: exactWorld.functionLabel ?? "Open its function",
        run: () => { rpgAltMode = "real"; renderApp(id, exactCart.id); } });
      syncSpanScreen(); return; // game first, full screen; function in Pause
    }
    extra.append(appRow(mkBtn(`💎 ${exactWorld.name} 3D world`, () => { rpgAltMode = ""; renderApp(id, exactCart.id); })));
  }
  if (id === "home") {
    /* v3.4 Clean OS: system only. Cartridge content lives on
     * cartridges — activate inserted ones, or open Library. */
    const bay = bayState();
    const inserted = slotShowcase(bay, runningCartId).filter((x) => x.cart);
    if (inserted.length) {
      extra.append(appRow(...inserted.map(({ slot, cart }) =>
        mkBtn(`▶ Play ${cart!.icon} ${cart!.name.replace(" Pie", "")}`, () => openCartridge(slot)))));
    } else {
      extra.append(mkP("Insert a cartridge. Play.", "teach"));
    }
    { const j1Slot = cartInside("alef-bet-journey");
      extra.append(appRow(mkBtn(j1Slot ? "🏰 Play Shalom Town Journey 1 — companions, shoot, jump, cards" : "🏰 Shalom Town Journey 1 — grab the cartridge in Library, insert, companions follow",
        () => { if (j1Slot) openCartridge(j1Slot); else { openInfo("library"); setStatus("🏰 Journey 1 is first on the shelf — grab Alef-Bet Journey and insert it yourself, Shalom Town 3D opens with companions."); } }))); } // v6.8 front centre, grab yourself
    { const ref70 = duoReference70(prefs.hingeDeg);
      extra.append(mkP(`✝ Pie Duo — Play · Learn · Discover · Create · Dual screens ${ref70.hingeRange} · ${PIE_EDITIONS70.map((e) => e.name).join(" · ")} · Bible · Games · Academy · Store · שלום Shalom 🌍🧩`, "teach cart-look70-home"));
      document.body.dataset.carts70 = cartLookPlan70().plain; document.body.dataset.duo70 = ref70.plain; }
    /* v4.7 OS: Continue first, Notebook + pen one tap —
     * Home stays word-light, cartridge content stays on
     * cartridges. */
    const nb = notebookActive(prefs.notebook);
    const penBtn = mkBtn("", () => setPen(!prefs.penMode)); penBtn.dataset.penToggle = "1";
    extra.append(appRow(
      mkBtn(`📓 Continue — ${nb.page.title}`, () => openInfo("notebook")),
      penBtn,
      mkBtn("🖥️ Desk", () => { prefs.officeTool = "desk"; save(); openInfo("office"); })));
    syncPen();
  }
  if (id === "office") {
    /* v2.8 Office Zones: one compressed OFFICE_ZONES registry
     * drives doors + room view + search + Encyclopedia. */
    const zone = officeZone(prefs.officeZone);
    extra.append(mkP("🏢 Pick a zone.", "teach"));
    extra.append(appRow(...OFFICE_ZONES.map((z) => {
      const b = mkBtn(`${z.icon} ${z.name}`, () => enterOfficeZone(z.id));
      b.setAttribute("aria-pressed", String(prefs.officeZone === z.id));
      b.setAttribute("aria-label", `${z.name} — ${z.plain}`);
      return b;
    })));
    extra.append(mkP(`${zone.icon} ${zone.name}`));
    extra.append(appRow(mkBtn(`🌍 See the zone — ${zone.name}`, () => {
      if (prefs.viewLock) { setStatus("🔒 View locked — tap 🔒 Locked to unlock, then See the zone turns the room."); return; }
      applyView(zone.view);
      setStatus(`${zone.icon} ${zone.name} — 3D room turned to the zone, Pie OS still live on both screens. Tap 🏢 Pie Office doors any time.`);
    })));
    zone.apps.forEach((a) => {
      const badge = a.status === "planned" ? "Planned — honest door" : a.status === "here" ? "Tool here" : "Live";
      const b = mkBtn(`${a.icon} ${a.name} · ${badge}`, () => {
        if (a.tool) { prefs.officeTool = a.tool; save(); renderApp("office"); setStatus(`${a.icon} ${a.name} — ${a.plain}.`); buzz(); return; }
        if (a.tab) { prefs.designTab = a.tab as typeof prefs.designTab; save(); }
        openInfo(a.door);
        if (a.status === "planned") setStatus(`${a.icon} ${a.name} is planned — not built yet, nothing faked. This door opened what exists today: ${appInfo(a.door).label}.`);
      });
      b.setAttribute("aria-label", `${a.name} — ${a.plain}. ${badge}`);
      extra.append(appRow(b));
    });
    /* Small real local tools (kept on this device only). */
    const tool = prefs.officeTool;
    extra.append(appRow(
      ...([["desk", "🖥️ Desk"], ["notebook", "📓 Notebook"], ["documents", "📄 Documents"], ["calendar", "🗓️ Calendar"], ["projects", "✅ Projects"], ["whiteboard", "✏️ Whiteboard"]] as const).map(([t, label]) => {
        const b = mkBtn(label, () => { prefs.officeTool = t; save(); renderApp("office"); });
        b.setAttribute("aria-pressed", String(tool === t)); return b;
      })));
    if (tool === "desk") renderDesk(extra);
    if (tool === "notebook") renderNotebook(extra);
    if (tool === "documents") {
      const doc = document.createElement("textarea");
      doc.className = "office-doc"; doc.rows = 6; doc.maxLength = 2000; doc.value = prefs.officeDoc;
      doc.placeholder = "Write your document here — kept on this device only, nothing uploaded.";
      doc.setAttribute("aria-label", "Documents — your document on this device");
      doc.addEventListener("input", () => { prefs.officeDoc = doc.value.slice(0, 2000); save(); });
      extra.append(doc, mkP(`${prefs.officeDoc.length}/2000 characters · saved on this device · Save Backup exports it with your save.`));
    }
    if (tool === "calendar") {
      const grid = monthGrid(calYear, calMonth);
      const now = new Date();
      extra.append(appRow(
        mkBtn("◀ Prev month", () => { calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } renderApp("office"); }),
        mkBtn("Today", () => { calYear = now.getFullYear(); calMonth = now.getMonth(); renderApp("office"); }),
        mkBtn("Next month ▶", () => { calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } renderApp("office"); })));
      const table = document.createElement("table"); table.className = "office-cal";
      table.setAttribute("aria-label", `Calendar — ${grid.label}. Saturdays are Shabbat.`);
      const head = document.createElement("tr");
      ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Shabbat"].forEach((d) => { const th = document.createElement("th"); th.textContent = d; head.append(th); });
      table.append(head);
      grid.weeks.forEach((week) => {
        const tr = document.createElement("tr");
        week.forEach((day, i) => {
          const td = document.createElement("td");
          td.textContent = day ? String(day) : "";
          if (i === 6 && day) td.className = "shabbat";
          if (day === now.getDate() && grid.month === now.getMonth() && grid.year === now.getFullYear()) td.className += " today";
          tr.append(td);
        });
        table.append(tr);
      });
      extra.append(mkP(`🗓️ ${grid.label} — today marked, Shabbat Saturdays gold. Real calendar, no invented feast dates.`), table);
    }
    if (tool === "projects") {
      const input = document.createElement("input");
      input.type = "text"; input.maxLength = 80; input.placeholder = "New project — type, then Add";
      input.setAttribute("aria-label", "New project name");
      extra.append(appRow(input, mkBtn("➕ Add project", () => {
        const text = input.value.trim().slice(0, 80);
        if (!text) { setStatus("Type a project name first — then Add project."); return; }
        if (prefs.officeProjects.length >= 20) { setStatus("Projects list is full (20) — remove one first. Kept on this device."); return; }
        prefs.officeProjects = [...prefs.officeProjects, { text, done: false }]; save(); renderApp("office");
        setStatus(`✅ Project added — ${text}. Kept on this device.`);
      })));
      if (!prefs.officeProjects.length) extra.append(mkP("No projects yet — add your first one above. Be a light. Be saved."));
      prefs.officeProjects.forEach((proj, i) => {
        extra.append(appRow(
          mkBtn(`${proj.done ? "☑" : "☐"} ${proj.text}`, () => {
            prefs.officeProjects = prefs.officeProjects.map((x, j) => j === i ? { ...x, done: !x.done } : x);
            save(); renderApp("office");
          }),
          mkBtn("✕ Remove", () => {
            prefs.officeProjects = prefs.officeProjects.filter((_, j) => j !== i);
            save(); renderApp("office"); setStatus(`Project removed — ${proj.text}.`);
          })));
      });
      const doneCount = prefs.officeProjects.filter((x) => x.done).length;
      extra.append(mkP(`${doneCount}/${prefs.officeProjects.length} projects done · kept on this device only.`));
    }
    if (tool === "whiteboard") {
      const board = document.createElement("canvas");
      board.className = "office-board"; board.width = 720; board.height = 440;
      board.setAttribute("role", "img");
      board.setAttribute("aria-label", "Whiteboard — draw with finger or mouse. Drawing kept on this device.");
      const ctx = board.getContext("2d");
      const paintBoard = () => {
        if (!ctx) return;
        ctx.fillStyle = "#f8fbff"; ctx.fillRect(0, 0, board.width, board.height);
        ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round";
        officeBoardStrokes(prefs.officeBoard).forEach((stroke) => {
          if (stroke.length < 2) return;
          ctx.beginPath();
          stroke.forEach((pt, i) => { const x = pt.x / 1000 * board.width, y = pt.y / 1000 * board.height;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
          ctx.stroke();
        });
      };
      paintBoard();
      let drawing: string[] | null = null;
      const boardPoint = (e: PointerEvent) => {
        const r = board.getBoundingClientRect();
        const x = Math.max(0, Math.min(1000, Math.round((e.clientX - r.left) / Math.max(1, r.width) * 1000)));
        const y = Math.max(0, Math.min(1000, Math.round((e.clientY - r.top) / Math.max(1, r.height) * 1000)));
        return `${x},${y}`;
      };
      board.addEventListener("pointerdown", (e) => { drawing = [boardPoint(e)]; board.setPointerCapture(e.pointerId); e.preventDefault(); });
      board.addEventListener("pointermove", (e) => {
        if (!drawing) return;
        const pt = boardPoint(e);
        if (drawing[drawing.length - 1] !== pt) { drawing.push(pt);
          const keep = prefs.officeBoard;
          prefs.officeBoard = sanitizeOfficeBoard([keep, drawing.join(";")].filter(Boolean).join("|"));
          paintBoard(); prefs.officeBoard = keep; }
        e.preventDefault();
      });
      const endStroke = () => {
        if (!drawing) return;
        if (drawing.length > 1) {
          prefs.officeBoard = sanitizeOfficeBoard([prefs.officeBoard, drawing.join(";")].filter(Boolean).join("|"));
          save(); setStatus("✏️ Whiteboard kept on this device — compressed strokes, nothing uploaded.");
        }
        drawing = null; paintBoard();
      };
      board.addEventListener("pointerup", endStroke);
      board.addEventListener("pointercancel", endStroke);
      extra.append(board, appRow(mkBtn("↩ Undo stroke", () => {
        const strokes = prefs.officeBoard ? prefs.officeBoard.split("|") : [];
        strokes.pop(); prefs.officeBoard = strokes.join("|"); save(); renderApp("office");
        setStatus("↩ Last whiteboard stroke removed — board kept on this device.");
      }), mkBtn("🧽 Clear whiteboard", () => {
        prefs.officeBoard = ""; save(); renderApp("office"); setStatus("Whiteboard cleared — fresh board, Be a light.");
      })), mkP("Draw with finger or mouse — strokes compressed and kept on this device only."));
    }
  }
  if (id === "notebook") renderNotebook(extra);
  if (id === "encyclopedia") {
    const all = encyclopediaEntries();
    const hits = encyclopediaSearch(encyQuery, prefs.encyCat);
    const entry = encyclopediaEntry(prefs.encyAt) ?? all[0];
    extra.append(mkP(`📚 Cohen Series Encyclopedia — ${all.length} entries from this project only. Letters, cartridges, books, Pie OS, Bible study references, shell colours. Be a light. Be saved.`, "teach"));
    const q = document.createElement("input");
    q.type = "search"; q.value = encyQuery; q.placeholder = "Search the Encyclopedia — try Tav, Gold Alone, hinge…";
    q.setAttribute("aria-label", "Search the Cohen Series Encyclopedia");
    q.addEventListener("input", () => { encyQuery = q.value.slice(0, 80); renderApp("encyclopedia");
      const again = extra.querySelector<HTMLInputElement>(".ency-search");
      if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); } });
    q.className = "ency-search"; extra.append(q);
    extra.append(appRow(...ENCYCLOPEDIA_CATS.map((c) => {
      const b = mkBtn(`${c.icon} ${c.name}`, () => { prefs.encyCat = c.id; save(); renderApp("encyclopedia"); });
      b.setAttribute("aria-pressed", String(prefs.encyCat === c.id)); return b;
    })));
    if (prefs.encyBookmarks.length) extra.append(appRow(...prefs.encyBookmarks.map((id) => {
      const e = encyclopediaEntry(id);
      return mkBtn(`🔖 ${e?.title ?? id}`, () => { prefs.encyAt = id; save(); renderApp("encyclopedia"); });
    })));
    const detail = document.createElement("article"); detail.className = "ency-detail";
    detail.setAttribute("aria-label", `Encyclopedia entry — ${entry.title}`);
    const h = document.createElement("h3"); h.textContent = entry.title;
    detail.append(h, mkP(entry.body));
    const marked = prefs.encyBookmarks.includes(entry.id);
    detail.append(appRow(
      mkBtn(marked ? "🔖 Bookmarked" : "🔖 Bookmark", () => {
        prefs.encyBookmarks = encyclopediaToggleBookmark(prefs.encyBookmarks, entry.id);
        save(); buzz(); renderApp("encyclopedia");
        setStatus(marked ? "Bookmark removed — Encyclopedia place kept." : `🔖 Bookmarked — ${entry.title}, kept on this device.`);
      }),
      mkBtn(`▶ Open ${appInfo(entry.door).label}`, () => {
        if (entry.cat === "letters") { const i = LETTERS.findIndex((l) => `letter-${l.name.toLowerCase()}` === entry.id); if (i >= 0) quizIdx = i; }
        if (entry.cat === "books") { prefs.bookId = entry.id.slice(5); prefs.bookSpread = prefs.bookPlaces[prefs.bookId] ?? 0; }
        if (entry.cat === "cartridges") { const cid = entry.id.slice(5); const sl = cartInside(cid); if (sl) { openCartridge(sl); return; } openInfo("library"); setStatus("💎 Grab it from the Library shelf and insert it yourself."); return; } // v3.8 never auto-insert
        if (entry.cat === "shell") { const sh = SHELL_COLORS.find((x) => `shell-${x.id}` === entry.id); if (sh) prefs.shell = sh.id; }
        if (entry.cat === "bible") { const i = VERSES.findIndex((v) => entry.title.includes(v.ref)); if (i >= 0) prefs.bibleAt = i; }
        if (entry.cat === "pie-os") prefs.designTab = "tree";
        save(); openInfo(entry.door);
        if (entry.cat === "shell") setCustomize(true);
      }),
      mkBtn("◀ Prev entry", () => { const i = all.findIndex((e) => e.id === entry.id);
        prefs.encyAt = all[(i - 1 + all.length) % all.length].id; save(); renderApp("encyclopedia"); }),
      mkBtn("Next entry ▶", () => { const i = all.findIndex((e) => e.id === entry.id);
        prefs.encyAt = all[(i + 1) % all.length].id; save(); renderApp("encyclopedia"); })));
    extra.append(detail);
    extra.append(mkP(hits.length ? `${hits.length} ${hits.length === 1 ? "entry" : "entries"} — tap one to read it:` : "No entry matches — try a letter name, Gold Alone, or clear the search."));
    const list = document.createElement("div"); list.className = "ency-list";
    hits.slice(0, 120).forEach((e) => {
      const b = mkBtn(`${e.title}${prefs.encyBookmarks.includes(e.id) ? " 🔖" : ""}`, () => {
        prefs.encyAt = e.id; save(); buzz(); renderApp("encyclopedia");
        setStatus(`📚 ${e.title} — Encyclopedia entry open.`);
      }, "ency-entry");
      if (e.id === entry.id) b.setAttribute("aria-current", "true");
      list.append(b);
    });
    extra.append(list);
    if (hits.length > 120) extra.append(mkP(`Showing first 120 of ${hits.length} — search or pick a category to narrow it.`));
  }
  if (id === "learn") {
    const journey = exactCart ? rpgWorld(exactCart.id) : null;
    if (journey && rpgAltMode !== "real") {
      renderRpg(journey, extra, { label: journey.functionLabel ?? "🎓 Ren quiz",
        run: () => { rpgAltMode = "real"; renderApp("learn", exactCart!.id); } });
      syncSpanScreen(); return;
    }
    if (journey) extra.append(appRow(mkBtn(`💎 ${journey.name} 3D world`, () => { rpgAltMode = ""; renderApp("learn", exactCart!.id); })));
    const q = makeQuiz(quizIdx, quizSeed);
    extra.append(mkP(`Ren asks: ${q.letter.glyph} ${q.letter.name} — what sound and meaning? Say it out loud first. Streak ${quizStreak} · best ${prefs.quizBest}`));
    const teach = mkP("", "teach");
    let answered = false;
    q.choices.forEach((c, i) => extra.append(mkBtn(`${c.sound} — ${c.meaning}`, () => {
      if (answered) return; answered = true; // one answer per letter — no farming
      extra.querySelectorAll<HTMLButtonElement>(".choice").forEach((b) => { b.disabled = true; });
      if (i === q.answer) {
        const firstAward = !quizAwarded.has(q.letter.name);
        if (firstAward) { quizAwarded.add(q.letter.name); quizStreak++; prefs.quizRight++; prefs.quizBest = Math.max(prefs.quizBest, quizStreak); prefs.shekels += 2; }
        teach.textContent = `✓ Ken! ${q.letter.glyph} ${q.letter.name} — sound ${q.letter.sound}, ${q.letter.meaning}, number ${q.letter.value}. One word: ${q.letter.word} (${q.letter.translit}) — ${q.letter.gloss}.${firstAward ? " +2 Pure Shekels." : " Practice — already earned this letter this visit."}`;
        chime(); buzz([10, 40, 10]);
      } else {
        quizStreak = 0;
        teach.textContent = `Ren teaches: ${q.letter.glyph} ${q.letter.name} — sound ${q.letter.sound}, ${q.letter.meaning}, number ${q.letter.value}. One word: ${q.letter.word} (${q.letter.translit}) — ${q.letter.gloss}. Try the next one, you can do it.`;
        buzz();
      }
      save(); checkAchievements();
    }, "choice")));
    extra.append(teach, appRow(mkBtn("Next letter ▶", () => { quizIdx = (quizIdx + 1) % 22; quizSeed++; renderApp("learn"); }),
      mkBtn("↻ Alef again", () => { quizIdx = 0; renderApp("learn"); })));
  }
  if (id === "game") {
    const duelMode = (exactCart?.id === "duel" && rpgAltMode === "duel") || (rpgAltMode === "duel" && exactCart?.id === "shalom-town"); // v4.2 duel cart opens its arena world first
    if (!duelMode) { // v4.6 Duel opens its arena world first, Cluster Dual match in Pause
      renderRpg((exactCart ? rpgWorld(exactCart.id) : null) ?? rpgWorld("shalom-town")!, extra,
        { label: "✦ Cluster Dual match", run: () => { rpgAltMode = "duel"; renderApp("game", exactCart?.id); } });
    } else {
    if (exactCart?.id === "shalom-town") extra.append(appRow(mkBtn("🏰 3D Shalom Town", () => { rpgAltMode = ""; renderApp("game", exactCart.id); }))); // v3.8 duel cart never claims Shalom Town
    const earned54 = LETTERS.filter((l) => (prefs.rpg["alef-bet-journey"]?.cards ?? []).includes(`card-${l.name.toLowerCase()}`)).map((l) => l.name); // v7.6 earned Journey 1 cards only
    const reservePlan54 = clusterDualStart54(earned54, prefs.duelPlayed + 1);
    extra.append(mkP(`⚔️ Cluster Dual — ${reservePlan54.plain} Letters are allies; verse light sends bad bots home righteous. Party Room code SHALOM-22, pass-and-play.`, "teach"));
    if (!duelHand.length) { duelScore = [0, 0]; duelRound = 0;
      if (reservePlan54.revealed) { duelDeck54 = reservePlan54.deck; duelReserve54 = reservePlan54.reserve;
        duelBattles54 = reservePlan54.battles;
        duelHand = [LETTERS.find((l) => l.name === reservePlan54.revealed)!];
        duelCpuDeck54 = clusterDualStart54(earned54, prefs.duelPlayed + 101).deck.concat(clusterDualStart54(earned54, prefs.duelPlayed + 101).reserve, clusterDualStart54(earned54, prefs.duelPlayed + 101).revealed ?? []); // v7.6 CPU mirrored earned deck
      } else { duelHand = drawHand(); duelBattles54 = 4; duelDeck54 = []; duelReserve54 = []; duelCpuDeck54 = []; } }
    extra.append(mkP(`Cluster Dual ${duelBattles54 === 4 && !duelReserve54.length && earned54.length < 4 ? "practice match" : "Four-Card Reserve"} — battle ${Math.min(duelRound + 1, duelBattles54)} of ${duelBattles54} · reserve ${duelReserve54.length} · You ${duelScore[0]} — ${duelScore[1]} Computer · 🪙 ${prefs.shekels} Pure Shekels (in-game only)`));
    const result = mkP(duelLast || "Pick a letter card — your ally delivers verse light. Higher value wins; Alef vs Tav draws and replays.", "teach");
    const handRow = appRow(...duelHand.map((card, i) => mkBtn(`${card.glyph} ${card.name} · ${card.value}`, () => {
      if (duelBusy) return; duelBusy = true;
      const cpuName54 = duelCpuDeck54.length ? duelCpuDeck54[duelRound % duelCpuDeck54.length] : null;
      const cpu = (cpuName54 ? LETTERS.find((l) => l.name === cpuName54) : null) ?? LETTERS[rnd(22)];
      const out = duelOutcome(card, cpu);
      if (out === "draw" && ((card.name === "Alef" && cpu.name === "Tav") || (card.name === "Tav" && cpu.name === "Alef"))) {
        result.textContent = `${card.glyph} ${card.name} vs ${cpu.glyph} ${cpu.name} — beginning meets final gate: a draw! Round replayed with reserve swap, never same pairing.`;
        if (duelReserve54.length) { const swap76 = duelReserve54.shift()!; duelReserve54.push(card.name); duelHand = [LETTERS.find((l) => l.name === swap76)!]; }
        duelRound++; duelBusy = false; buzz(); window.setTimeout(() => { if (currentApp === "game") renderApp("game"); }, 900); return;
      }
      duelHand.splice(i, 1); duelRound++;
      if (duelDeck54.length || duelReserve54.length) { const nx54 = clusterDualStep54({ deck: duelDeck54, reserve: duelReserve54, revealed: null });
        duelDeck54 = nx54.deck; duelReserve54 = nx54.reserve;
        if (nx54.revealed) duelHand = [LETTERS.find((l) => l.name === nx54.revealed)!]; }
      if (out === "win") { duelScore[0]++; result.textContent = `${card.glyph} ${card.name} ${card.value} — verse light wins over ${cpu.glyph} ${cpu.name} ${cpu.value} — verse light sends the bad bot home righteous. ✝️`; chime(); }
      else if (out === "lose") { duelScore[1]++; result.textContent = `${cpu.glyph} ${cpu.name} ${cpu.value} — verse light wins over ${card.glyph} ${card.name} ${card.value} — your ally is safe, letters are never attacked. Next battle.`; }
      else result.textContent = `${card.glyph} ${card.name} vs ${cpu.glyph} ${cpu.name} — tie, no point.`;
      if (duelRound >= duelBattles54) {
        prefs.duelPlayed++;
        if (duelScore[0] > duelScore[1] && earned54.length >= 4) { prefs.duelWins++; prefs.shekels += 10; result.textContent += ` Match won ${duelScore[0]}–${duelScore[1]}! +10 Pure Shekels. 🏆`; sparkles(); }
        else result.textContent += ` Match ${duelScore[0]}–${duelScore[1]} — good game, play again. No losing punished.`;
        save(); checkAchievements();
        extra.append(mkBtn("▶ New match", () => { duelHand = []; duelLast = ""; duelBusy = false; renderApp("game"); })); duelBusy = false;
      }
      duelLast = result.textContent ?? ""; save();
      handRow.querySelectorAll<HTMLButtonElement>("button").forEach((b) => { b.disabled = true; });
      window.setTimeout(() => { duelBusy = false; if (duelRound < duelBattles54 && currentApp === "game") renderApp("game"); }, 1600); // locked till re-render, never hijack
    }, "card-btn")));
    extra.append(handRow, result);
    }
  }
  if (id === "gold") {
    if (rpgAltMode === "traps") {
      extra.append(appRow(mkBtn("👑 3D Gold Alone roam", () => { rpgAltMode = ""; renderApp("gold", "gold-alone"); })));
      renderGoldAlone(extra);
    } else {
      renderRpg(rpgWorld("gold-alone")!, extra,
        { label: "🪤 Night traps mode", run: () => { rpgAltMode = "traps"; renderApp("gold", "gold-alone"); } });
    }
  }
  if (id === "bible") {
    const v = VERSES[clampIndex(prefs.bibleAt, VERSES.length)];
    const marked = prefs.bibleMarks.includes(prefs.bibleAt);
    const bp59 = bibleColourPlan59(prefs.bibleAt, prefs.bibleSection59);
    extra.append(mkP(`📖 ${bp59.plain} ${bp59.cartridge}. Open your Bible and study it there; study references in this space; full interlinear reader in Cohenseries.`, "teach"));
    const dual59 = document.createElement("div"); dual59.className = "bible-dual59";
    dual59.setAttribute("role", "group"); dual59.setAttribute("aria-label", "Bible two study pages side by side, never stacked");
    const left59 = document.createElement("div"); left59.className = "bible-page59"; left59.style.borderColor = bp59.section.color;
    left59.textContent = `${bp59.section.icon} ${bp59.section.name} · ${bp59.section.colorName} · ${bp59.section.pattern} — ${v.ref}: ${v.theme}. ${bp59.section.range} (${bp59.section.books} books).`;
    const right59 = document.createElement("div"); right59.className = "bible-page59";
    right59.textContent = `✝️ ${bp59.dual}. ${bp59.honest} ${bp59.pet}`;
    dual59.append(left59, right59); extra.append(dual59);
    extra.append(appRow(...BIBLE_SECTIONS59.map((s) => { const b59 = mkBtn(`${prefs.bibleSection59 === s.id ? "✓ " : ""}${s.icon} ${s.name.split(" /")[0]}`, () => {
      prefs.bibleSection59 = s.id;
      const vi59 = VERSES.findIndex((v) => verseSection59(VERSES.indexOf(v)).id === s.id); if (vi59 >= 0) prefs.bibleAt = vi59;
      playCue("page"); save(); renderApp("bible"); });
      b59.setAttribute("aria-pressed", String(prefs.bibleSection59 === s.id));
      b59.setAttribute("aria-label", `${s.icon} ${s.name}, ${s.colorName}, ${s.pattern}, ${s.range}`); return b59; })));
    extra.append(mkP(`🎨 ${colourCodePlan59(prefs.shell).plain} ${colourCodePlan59(prefs.shell).etc}`, "teach"));
    extra.append(appRow(
      mkBtn("◀ Prev", () => { playCue("page"); prefs.bibleAt = clampIndex(prefs.bibleAt - 1, VERSES.length); prefs.bibleSection59 = verseSection59(prefs.bibleAt).id; save(); renderApp("bible"); }),
      mkBtn(marked ? "🔖 Bookmarked" : "🔖 Bookmark", () => {
        prefs.bibleMarks = marked ? prefs.bibleMarks.filter((x) => x !== prefs.bibleAt) : [...prefs.bibleMarks, prefs.bibleAt];
        save(); checkAchievements(); renderApp("bible");
      }),
      mkBtn("Next ▶", () => { playCue("page"); prefs.bibleAt = clampIndex(prefs.bibleAt + 1, VERSES.length); prefs.bibleSection59 = verseSection59(prefs.bibleAt).id; save(); renderApp("bible"); })));
    const note = document.createElement("textarea");
    note.value = prefs.bibleNote; note.maxLength = 500; note.placeholder = "Study journal — what did you learn? (on this device)";
    note.setAttribute("aria-label", "Bible study journal on this device");
    note.addEventListener("input", () => { prefs.bibleNote = note.value.slice(0, 500); save(); setStatus("Study journal saved on this device."); });
    extra.append(note);
    if (prefs.bibleMarks.length) extra.append(mkP("Bookmarks: " + prefs.bibleMarks.map((i) => VERSES[i].ref).join(" · ")));
  }
  if (id === "movies" || id === "gallery") {
    const panels = id === "movies" ? MOVIE_PANELS : GALLERY_PANELS;
    const at = id === "movies" ? prefs.movieAt : prefs.galleryAt;
    const panel = panels[clampIndex(at, panels.length)];
    const stage = mkP(`${panel.icon} ${panel.title} — ${panel.plain}`, "teach");
    const setAt = (n: number) => {
      if (id === "movies") prefs.movieAt = clampIndex(n, panels.length); else prefs.galleryAt = clampIndex(n, panels.length);
      save(); renderApp(id);
    };
    const playBtn = mkBtn(panelPlaying === id ? "⏸ Pause" : "▶ Play panels", () => {
      if (panelPlaying === id) { panelPlaying = ""; window.clearInterval(movieTimer); renderApp(id); return; }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStatus("Reduced Motion — panels stay still, tap Next when ready."); return; }
      panelPlaying = id; window.clearInterval(movieTimer);
      movieTimer = window.setInterval(() => { if (currentApp === id) setAt((id === "movies" ? prefs.movieAt : prefs.galleryAt) + 1); }, 3200);
      renderApp(id);
    });
    extra.append(stage, mkP(`Panel ${clampIndex(at, panels.length) + 1} of ${panels.length}`),
      appRow(mkBtn("◀ Prev", () => setAt(at - 1)), playBtn, mkBtn("Next ▶", () => setAt(at + 1)),
        ...(id === "movies" ? [mkBtn("🎬 Cinema side", () => applyView("cinema"))] : [])));
  }
  if (id === "music") {
    const label = document.createElement("label");
    label.innerHTML = `<span>Pick music files from this device</span>`;
    const input = document.createElement("input");
    input.type = "file"; input.accept = "audio/*"; input.multiple = true;
    input.setAttribute("aria-label", "Pick music files from this device");
    const list = document.createElement("div");
    const renderMusicList = () => { list.innerHTML = "";
      musicEls.forEach((m) => list.append(appRow(mkBtn(`▶ ${m.name}`, () => {
        musicEls.forEach((x) => x.el.pause()); musicCurrent = m.el;
        void m.el.play().catch(() => setStatus("That music file could not play here — try another."));
        setStatus(`Playing ${m.name} — on this device only.`);
      })))); };
    renderMusicList(); // v0.8 list survives navigation
    input.addEventListener("change", () => {
      [...(input.files ?? [])].forEach((f) => {
        const url = URL.createObjectURL(f);
        const el = new Audio(url); document.body.append(el); el.hidden = true;
        musicEls.push({ el, url, name: f.name.replace(/\.[a-z0-9]+$/i, "") });
      });
      renderMusicList();
      if (input.files?.length) setStatus("Your music stays on this device — nothing uploaded.");
      input.value = ""; // re-picking the same files works too
    });
    label.append(input);
    extra.append(label, list, appRow(
      mkBtn("⏸ Pause", () => { musicEls.forEach((m) => m.el.pause()); setStatus("Music paused."); }),
      mkBtn("▶ Resume", () => { if (musicCurrent) void musicCurrent.play().catch(() => {}); else setStatus("Pick music files first — then Resume works."); }),
      mkBtn("⏹ Stop", () => { stopMusic(); list.innerHTML = ""; setStatus("Music stopped, files released."); })));
  }
  if (id === "achievements") {
    renderObservanceCollection(extra);
    const earned = earnedAchievements(progress());
    ACHIEVEMENTS.forEach((a) => extra.append(mkP(`${earned.includes(a.id) ? a.icon : "🔒"} ${a.name} — ${a.plain}${earned.includes(a.id) ? " ✓" : ""}`, earned.includes(a.id) ? "ach-on" : "ach-off")));
    extra.append(mkP(`Cartridge stamps ${prefs.cartStamps.length}/${FUN.stampsTotal} · Quiz right ${prefs.quizRight} · Duel wins ${prefs.duelWins}/${prefs.duelPlayed} · 🪙 ${prefs.shekels} Pure Shekels (in-game only)`));
  }
  if (id === "library" || id === "cartridges") {
    /* v3.4 Library is the shelf below — no duplicate lists. */
    if (id === "library") extra.append(appRow(mkBtn(
      prefs.observanceCards.includes(OBSERVANCE_CARDS[0].id)
        ? "✝️ Nun card — in Collection"
        : "✝️ Nun card — add to Collection",
      () => openInfo("achievements"))));
    const bay = bayState();
    if (id === "library") {
      const penBtn = mkBtn("", () => setPen(!prefs.penMode)); penBtn.dataset.penToggle = "1";
      extra.append(appRow(mkBtn("📓 Notebook", () => openInfo("notebook")), penBtn,
        mkBtn("🖥️ Desk", () => { prefs.officeTool = "desk"; save(); openInfo("office"); })));
      syncPen();
    }
    extra.append(mkP("✝ Flagships — " + flagshipCartridges().map((f) => `${f.name} ${f.levels}`).join(" · ")
      + ". Bible study dual in Pause; Grammar 12 Cohen-confirmable.", "teach"));
    extra.append(appRow(
      mkBtn(`${bay.target === 1 ? "✓ " : ""}Slot 1`, () => { prefs.cartTargetSlot = 1; save(); syncCartridgeUi(); renderApp(currentApp); }),
      mkBtn(`${bay.target === 2 ? "✓ " : ""}Slot 2`, () => { prefs.cartTargetSlot = 2; save(); syncCartridgeUi(); renderApp(currentApp); })));
  }

  if (id === "spaces") {
    // v1.2 Meta Muse Space cartridges: each Space is a clear
    // cartridge in the bay; preview here, real Space in Muse.
    const sel = museSpace(prefs.spaceAt) ?? SPACE_CARTRIDGES[0];
    const insideSlot = cartInside(sel.id); const inside = insideSlot !== null;
    const card = document.createElement("article"); card.className = "space-preview";
    card.style.setProperty("--cart", sel.color);
    const h = document.createElement("h3"); h.textContent = `${sel.icon} ${sel.name.replace(" Pie", "")} ${sel.letter}`;
    const slug = mkP(`Muse Space: ${sel.spaceSlug} · ${inside ? "inside Pie Duo ✓" : "on the Space shelf"} · Stamps ${prefs.cartStamps.length}/${FUN.stampsTotal}`, "space-slug");
    const plain = mkP(`${sel.plain}. ${sel.integration}.`, "teach");
    const honest = mkP("Preview here — this page cannot load, embed or sign into your Meta Muse Space, and no Space link is invented. Open the real Space in Muse; your cartridge and place stay kept here. Digital cartridge here, physical concept only, not made or sold, no price.");
    card.append(h, slug, plain, honest);
    extra.append(card);
    extra.append(appRow(
      inside ? mkBtn(`⏏ Eject Space cartridge — Slot ${insideSlot} only`, () => { unloadCartridge(insideSlot ?? undefined); renderApp("spaces"); })
        : mkBtn(`💎 ${sel.name.replace(" Pie", "")} in Library`, () => openInfo("library")),
      mkBtn("⧉ Copy Space slug", () => {
        const done = () => setStatus(`Copied Space slug “${sel.spaceSlug}” — open that Space in Muse.`);
        if (navigator.clipboard?.writeText) void navigator.clipboard.writeText(sel.spaceSlug ?? sel.id).then(done).catch(() => setStatus(`Space slug: ${sel.spaceSlug} — open that Space in Muse.`));
        else setStatus(`Space slug: ${sel.spaceSlug} — open that Space in Muse.`);
      })));
    extra.append(mkP("🧩 Space shelf — tap a clear Space cartridge to preview, place it inside, stamp collected:"));
    const shelf = document.createElement("div"); shelf.className = "space-shelf";
    shelf.setAttribute("role", "group"); shelf.setAttribute("aria-label", "Meta Muse Space cartridge shelf");
    SPACE_CARTRIDGES.forEach((c) => {
      const b = mkBtn(`${c.icon} ${c.name.replace(" Pie", "")} ${c.letter}${cartInside(c.id) ? ` ✓ Slot ${cartInside(c.id)}` : ""}`, () => {
        prefs.spaceAt = c.id; save(); buzz();
        if (cartInside(c.id)) { prefs.cartTargetSlot = cartInside(c.id) ?? prefs.cartTargetSlot; save(); syncCartridgeUi(); renderApp("spaces"); } else { openInfo("library"); return; } // v3.8 grab it yourself
        if (currentApp !== "spaces") openInfo("spaces"); else renderApp("spaces");
      }, "space-cart");
      b.style.setProperty("--cart", c.color);
      b.setAttribute("aria-pressed", String(c.id === sel.id));
      b.setAttribute("aria-label", `${c.name} — ${c.plain}`);
      shelf.append(b);
    });
    extra.append(shelf);
  }
  if (id === "books") {
    // v0.7 digital 3D book: glass spread, two pages side by side
    // (never stacked), smooth leaf turn, place + bookmarks kept.
    const book = bookById(prefs.bookId);
    prefs.bookSpread = clampSpread(prefs.bookSpread, book);
    const [left, right] = bookSpread(book, prefs.bookSpread);
    const spreads = bookSpreadCount(book);
    const markKey = bookMarkKey(book.id, prefs.bookSpread);
    const marked = prefs.bookMarks.includes(markKey);
    extra.append(mkP(`${book.icon} ${book.title} — ${book.category}. ${book.plain}`, "teach"));
    const shelf = document.createElement("div"); shelf.className = "book-shelf";
    shelf.setAttribute("role", "group"); shelf.setAttribute("aria-label", "Book shelf — games, learning, community, gallery, Bible study, Storehouse");
    BOOKS.forEach((b) => {
      const btn = mkBtn(`${b.icon} ${b.title}`, () => {
        if (b.id === prefs.bookId) { setStatus(`📚 ${b.title} is open — your place is kept.`); return; }
        prefs.bookPlaces[prefs.bookId] = prefs.bookSpread;
        prefs.bookId = b.id; prefs.bookSpread = clampSpread(prefs.bookPlaces[b.id] ?? 0, b); save(); buzz(); renderApp("books");
        setStatus(`📚 ${b.title} — ${b.category}. Two glass pages side by side, tap Next page to turn.`);
      }, "book-spine");
      btn.style.setProperty("--book", b.color);
      btn.setAttribute("aria-pressed", String(b.id === book.id));
      btn.setAttribute("aria-label", `${b.title} — ${b.category}. ${b.plain}`);
      shelf.append(btn);
    });
    const spreadEl = document.createElement("div");
    spreadEl.className = `book-3d${prefs.bookLargeText ? " book-large" : ""}`;
    spreadEl.style.setProperty("--book", book.color);
    spreadEl.setAttribute("role", "group");
    spreadEl.setAttribute("aria-label", `${book.title}, pages ${prefs.bookSpread * 2 + 1} and ${prefs.bookSpread * 2 + 2} of ${book.pages.length}, side by side`);
    const pageEl = (pg: typeof left, side: string, n: number) => {
      const d = document.createElement("article"); d.className = `book-page book-page-${side}`;
      const ic = document.createElement("span"); ic.className = "book-page-icon"; ic.textContent = pg.icon; ic.setAttribute("aria-hidden", "true");
      const h = document.createElement("h3"); h.textContent = pg.heading;
      const body = document.createElement("p"); body.textContent = pg.body;
      const num = document.createElement("small"); num.className = "book-page-num"; num.textContent = `Page ${n}`;
      d.append(ic, h, body, num); return d;
    };
    const leaf = document.createElement("span"); leaf.className = "book-leaf"; leaf.setAttribute("aria-hidden", "true");
    // Two wide screens side by side: left page on the LEFT screen,
    // right page on the RIGHT screen, gold hinge is the spine.
    // Never both pages squeezed into one screen, never stacked.
    spreadEl.append(leaf, pageEl(right, "right", prefs.bookSpread * 2 + 2));
    extra.append(spreadEl);
    const host = document.getElementById("book-left");
    if (host) {
      host.hidden = false; host.innerHTML = "";
      host.style.setProperty("--book", book.color);
      host.className = prefs.bookLargeText ? "book-large" : "";
      const head = mkP(`${book.icon} ${book.title} — ${book.category} · left page`, "book-left-head");
      host.append(head, pageEl(left, "left", prefs.bookSpread * 2 + 1),
        mkP("Be a light. Be saved. ✝", "book-left-foot"));
    }
    const turn = (dir: 1 | -1) => {
      if (performance.now() < bookBusyUntil) return; // leaf turning — one page at a time
      const next = turnSpread(book, prefs.bookSpread, dir);
      if (next === prefs.bookSpread) {
        setStatus(dir > 0 ? "📚 Last pages — pick another book above, or turn back." : "📚 First pages — the book opens here.");
        buzz(); return;
      }
      prefs.bookSpread = next; prefs.bookPlaces[book.id] = next; prefs.bookTurns++;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) bookBusyUntil = performance.now() + 520;
      save(); checkAchievements(); buzz([8, 24, 8]); chime();
      renderApp("books");
      const el = infoExtra.querySelector<HTMLElement>(".book-3d");
      if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.classList.add(dir > 0 ? "turn-next" : "turn-prev");
        window.setTimeout(() => el.classList.remove("turn-next", "turn-prev"), 520);
      }
      setStatus(`📚 ${book.title} — pages ${next * 2 + 1}–${next * 2 + 2}, ${bookProgress(book, next)}% through. Place kept on this device.`);
    };
    extra.append(mkP(`Spread ${prefs.bookSpread + 1} of ${spreads} · ${bookProgress(book, prefs.bookSpread)}% · ${marked ? "🔖 Bookmarked" : "Tap Bookmark to keep this place"}`));
    extra.append(appRow(mkBtn("⌂ Home", () => openInfo("home")),
      mkBtn("📚 Contents", () => { shelf.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); setStatus("Contents — seven Cohen Series books, your place in each is kept."); }),
      mkBtn("◀ Prev page", () => turn(-1)),
      mkBtn(marked ? "🔖 Bookmarked" : "🔖 Bookmark", () => {
        prefs.bookMarks = marked ? prefs.bookMarks.filter((x) => x !== markKey) : [...prefs.bookMarks, markKey];
        save(); renderApp("books");
      }),
      mkBtn("Next page ▶", () => turn(1))));
    extra.append(appRow(
      mkBtn(prefs.bookLargeText ? "Aa Bigger text ✓" : "Aa Bigger text", () => {
        prefs.bookLargeText = !prefs.bookLargeText; save(); renderApp("books");
      }),
      mkBtn(cartInside("book") !== null ? "📚 Book Pie inside ✓" : "💎 Book Pie in Library", () => openInfo("library")),
      mkBtn("🛒 Storehouse first", () => openInfo("store"))));
    extra.append(mkP("Contents — tap a book, your place is kept:"), shelf);
    if (prefs.bookMarks.length) {
      extra.append(mkP("Your bookmarks — tap to return:"));
      extra.append(appRow(...prefs.bookMarks.map((key) => {
        const [bid, at] = key.split(":"); const b = bookById(bid);
        return mkBtn(`🔖 ${b.title} · pages ${Number(at) * 2 + 1}–${Number(at) * 2 + 2}`, () => {
          prefs.bookPlaces[prefs.bookId] = prefs.bookSpread;
          prefs.bookId = b.id; prefs.bookSpread = clampSpread(Number(at), b); prefs.bookPlaces[b.id] = prefs.bookSpread; save(); renderApp("books");
        });
      })));
    }
  }
  if (id === "store") {
    if (exactCart?.id === "marketplace") extra.append(mkP("🏪 Marketplace stalls — Cohen Series designs and clear cases. Enquiries only, no price, no fake checkout.", "teach"));
    // v0.7: Book Cartridge placed in Storehouse FIRST — featured
    // glass card, enquiry honest, then place it inside Pie Duo.
    const featured = document.createElement("div"); featured.className = "store-featured";
    featured.append(mkP("📚 Placed here first — Book Cartridge · Digital 3D Book ס", "teach"),
      mkP("Clear Samekh cartridge with a glass 3D book inside: games, learning, community, gallery, Bible study and Storehouse pages, two pages side by side. Digital here; physical concept only, not made or sold. Enquiry only, no price."));
    featured.append(mkP("Enquiry does not unlock anything — the digital book reads here now. Physical cartridge is a concept only, awaiting confirmation, no payment."));
    const chips = document.createElement("div"); chips.className = "book-shelf";
    chips.setAttribute("role", "group"); chips.setAttribute("aria-label", "Book categories — tap to open that book");
    BOOKS.forEach((b) => {
      const chip = mkBtn(`${b.icon} ${b.title} · ${b.category}`, () => {
        if (cartBusy(prefs.cartTargetSlot)) { setStatus("Cartridge sliding inside — one moment, nothing lost."); return; }
        prefs.bookPlaces[prefs.bookId] = prefs.bookSpread;
        prefs.bookId = b.id; prefs.bookSpread = clampSpread(prefs.bookPlaces[b.id] ?? 0, b); save();
        if (cartInside("book") === null) { openInfo("library"); setStatus("💎 Grab the Book cartridge from the Library and insert it."); return; }
        openInfo("books");
      }, "book-spine");
      chip.style.setProperty("--book", b.color);
      chips.append(chip);
    });
    featured.append(chips);
    featured.append(appRow(
      mkBtn(cartInside("book") !== null ? "📚 Book Pie inside ✓ — open book" : "💎 Book Pie in Library", () => {
        if (cartBusy(prefs.cartTargetSlot)) { setStatus("Cartridge sliding inside — one moment, nothing lost."); return; }
        if (cartInside("book") === null) { openInfo("library"); setStatus("💎 Grab the Book cartridge from the Library and insert it."); return; }
        openInfo("books"); // easy: placed from Storehouse, book opens
      }),
      mkBtn("📖 Open 3D book", () => openInfo("books")),
      mkBtn(prefs.enquiry.includes(STORE_ITEMS[0].name) ? "✓ In enquiry — tap to remove" : "Add to enquiry", () => {
        prefs.enquiry = toggleId(prefs.enquiry, STORE_ITEMS[0].name); save(); renderApp("store");
      })));
    extra.append(featured);
    { const bay = bayState();
      extra.append(mkP(`🛒 Cartridge Store — clear cases you can shelve. Gold Alone 👑 ט beside Alef-Bet Journey 🧭 כ. Next cartridge goes to Slot ${bay.target}; eject either slot independently. Digital cartridges play here now; physical cartridges and cases concept only, not made or sold. Enquiry only, no price, no checkout, enquiry does not unlock anything.`, "teach"));
      extra.append(appRow(
        mkBtn(`${bay.target === 1 ? "✓ " : ""}Place into Slot 1`, () => { prefs.cartTargetSlot = 1; save(); syncCartridgeUi(); renderApp("store"); }),
        mkBtn(`${bay.target === 2 ? "✓ " : ""}Place into Slot 2`, () => { prefs.cartTargetSlot = 2; save(); syncCartridgeUi(); renderApp("store"); }),
        mkBtn("💎 Digital Cartridge Shelf", () => openInfo("cartridges"))));
      ["gold-alone", "alef-bet-journey"].forEach((cid) => {
        const c = cartridge(cid); if (!c) return;
        const item = STORE_ITEMS.find((x) => x.name.startsWith(c.name.replace(" Pie", "")));
        const slot = cartInside(c.id);
        extra.append(mkP(`${c.icon} ${cartridgeCase(c.id)?.name} ${c.letter} — ${c.plain}. ${slot ? `Inside Slot ${slot} ✓` : prefs.cartShelved.includes(c.id) ? "Shelved ✓" : "Unshelved — shelve it in Cartridges"}`));
        extra.append(appRow(
          mkBtn(slot ? `▶ Open ${c.name} — Slot ${slot}` : `💎 ${c.name} in Library`, () => { if (slot) openCartridge(slot); else openInfo("library"); }),
          mkBtn(prefs.cartShelved.includes(c.id) ? "✓ Case shelved — tap to unshelve" : "Shelve this case", () => {
            prefs.cartShelved = toggleId(prefs.cartShelved, c.id); save(); syncCartridgeUi(); renderApp("store");
          }),
          ...(item ? [mkBtn(prefs.enquiry.includes(item.name) ? "✓ In enquiry — tap to remove" : "Add case to enquiry", () => {
            prefs.enquiry = toggleId(prefs.enquiry, item.name); save(); renderApp("store");
          })] : [])));
      });
    }
    STORE_ITEMS.slice(3).forEach((item) => { // book + Gold/Alef cases featured above; Clear Cases item shows here
      const inBasket = prefs.enquiry.includes(item.name);
      extra.append(mkP(`${item.name} — ${item.plain}`),
        mkBtn(inBasket ? "✓ In enquiry — tap to remove" : "Add to enquiry", () => { prefs.enquiry = toggleId(prefs.enquiry, item.name); save(); renderApp("store"); }));
    });
    { const allCards71 = [...(prefs.rpg["alef-bet-journey"]?.cards ?? []), ...(prefs.rpg["alef-bet-journey"]?.letters58 ?? []), ...(prefs.rpg["alef-bet-journey"]?.completed ?? [])];
      const mus71 = museumPlan71(allCards71, prefs.feastAck71);
      extra.append(mkP(`🖼️ Museum cards in Storehouse — ${mus71.plain}`, "teach"));
      const shown71 = [...mus71.letterCards.map((c) => c.id), ...mus71.feastCards.map((c) => c.id)];
      if (shown71.length) extra.append(appRow(...shown71.flatMap((id) => [
        mkBtn(`${prefs.giftEnquiry71.includes(id) ? "✓ " : ""}🎁 Gift ${id}`, () => {
          const r = giftEnquiry71(id, "gift", allCards71, prefs.feastAck71);
          if (r.ok && !prefs.giftEnquiry71.includes(id)) prefs.giftEnquiry71 = [...prefs.giftEnquiry71, id];
          setStatus(r.plain); save(); renderApp("store"); }),
        mkBtn(`⬇ Inquire download design ${id}`, () => {
          const r = giftEnquiry71(id, "download", allCards71, prefs.feastAck71);
          if (r.ok && !prefs.giftEnquiry71.includes(id)) prefs.giftEnquiry71 = [...prefs.giftEnquiry71, id];
          setStatus(r.plain); save(); renderApp("store"); }),
      ])));
      else extra.append(mkP("🃏 No Museum cards shown yet — earn Alef-Tav cards in Journey 1, acknowledge feast cards in Pause Museum, then gift or inquire download design here. Enquiry only, no payment.", "teach"));
      if (prefs.giftEnquiry71.length) {
        const body71 = encodeURIComponent(`Shalom, Cohen Series. Gift / download design enquiry (awaiting confirmation, no payment here):\n- ${prefs.giftEnquiry71.join("\n- ")}`);
        const a71 = document.createElement("a"); a71.className = "app-link";
        a71.href = `mailto:cohenseries@gmail.com?subject=Storehouse%20gift%20card%20enquiry&body=${body71}`;
        a71.textContent = "✉️ Send gift / download design enquiry — awaiting confirmation";
        extra.append(a71); } }
    if (prefs.enquiry.length) {
      const body = encodeURIComponent(`Shalom, Cohen Series. Enquiry (awaiting confirmation, no payment here):\n- ${prefs.enquiry.join("\n- ")}`);
      const a = document.createElement("a");
      a.className = "app-link"; a.href = `mailto:cohenseries@gmail.com?subject=Storehouse%20enquiry&body=${body}`;
      a.textContent = "✉️ Send enquiry email — awaiting confirmation";
      extra.append(a);
    }
  }
  if (id === "community") {
    let [p1, p2] = communityScore;
    const score = mkP("Pass and play scoreboard — same device, take turns. Player 1: 0 · Player 2: 0", "teach");
    const upd = () => { communityScore = [p1, p2]; score.textContent = `Pass and play — Player 1: ${p1} · Player 2: ${p2}. Hand the Pie Duo over, be kind.`; };
    extra.append(score, appRow(
      mkBtn("Player 1 +1", () => { p1++; upd(); chime(); }),
      mkBtn("Player 2 +1", () => { p2++; upd(); chime(); }),
      mkBtn("↻ Reset", () => { p1 = 0; p2 = 0; upd(); }),
      mkBtn("⚔️ Duel together", () => openInfo("game"))));
    upd(); // v0.8 score survives navigation visually too
    extra.append(mkP("👥 Multiplayer Services — honest state:", "teach"));
    MULTIPLAYER_SERVICES.forEach((m) => extra.append(mkP(`${m.live ? "✓" : "○"} ${m.icon} ${m.name} — ${m.plain}`)));
    extra.append(appRow(mkBtn("💎 Cartridge Bay Slot 1 + Slot 2", () => openInfo("cartridges")),
      mkBtn("🎓 Alef-Bet Journey in Library", () => openInfo("library")),
      mkBtn("👑 Gold Alone in Library", () => openInfo("library"))));
  }
  if (id === "sync") {
    extra.append(mkP("No account cloud yet — honest. Export your save, keep the file, import it anywhere Pie Duo opens."));
    extra.append(mkP(`☁️ Saves + Updates — ${updatesPlan54().plain}`, "teach"));
    extra.append(mkP(`💎 ${osAreasPlan54().plain} ${worldEnginePlan54().plain}`, "teach"));
    extra.append(mkP(`🛡️ ${migrationPlan54(prefs.saveVersion).plain} ${neverBreakPlan54().plain}`, "teach"));
    extra.append(appRow(mkBtn("⬇ Export save", () => {
      const { gestureProof: _deviceProof, ...exported } = prefs; // phone check stays on this device
      const blob = new Blob([JSON.stringify(saveEnvelope54(exported, new Date().toISOString()), null, 2)], { type: "application/json" }); // v5.4 envelope
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "pie-duo-save.json"; a.click();
      window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      notice("☁️ Save exported — keep it safe");
    })));
    const label = document.createElement("label");
    label.innerHTML = `<span>Import a Pie Duo save file</span>`;
    const input = document.createElement("input");
    input.type = "file"; input.accept = "application/json,.json";
    input.setAttribute("aria-label", "Import a Pie Duo save file");
    input.addEventListener("change", () => {
      const f = input.files?.[0]; if (!f) return;
      if (f.size > 4194304) { setStatus("That save file is too big — nothing changed."); return; }
      void f.text().then((text) => {
        try {
          const parsed = JSON.parse(text) as Record<string, unknown>;
          const valid54 = validateImport54(parsed); // v5.4 envelope + schema validation
          if (!valid54.ok) { setStatus(valid54.reason); return; }
          if (!window.confirm(`Import this Pie Duo save? ${valid54.reason} Current progress is backed up first.`)) return;
          const keepProof = prefs.gestureProof; // proof is this device only, never imported
          const backupBefore54 = JSON.stringify(prefs).slice(0, 120000);
          prefs = sanitizePrefs(valid54.prefs); prefs.gestureProof = keepProof; prefs.backup78 = backupBefore54; // v7.8 one backup
          applyAllPrefs();
          notice("☁️ Save imported — progress restored");
          openInfo("home");
        } catch { setStatus("That file is not a Pie Duo save — nothing changed."); }
      });
    });
    label.append(input); extra.append(label);
    extra.append(mkBtn("🗑 Reset progress on this device", () => {
      if (window.confirm("Reset Pie Duo progress on this device? Cartridges, stamps, scores, Notebook pages, office documents, game progress, enquiries, profile, First Pie Duo challenges, display mode and shelf filter clear. Your observance card stays in your collection.")) {
        const backupReset54 = JSON.stringify(prefs).slice(0, 120000);
        prefs = sanitizePrefs(null); prefs.backup78 = backupReset54; applyAllPrefs(); openInfo("home"); // v5.7 backup before reset
      }
    }));
  }
  if (id === "charity") {
    CHARITY_ACTS.forEach((act) => {
      const done = prefs.charityDone.includes(act.id);
      extra.append(mkBtn(`${done ? "✓" : "○"} ${act.name}`, () => {
        prefs.charityDone = toggleId(prefs.charityDone, act.id);
        if (!done && !prefs.charityPaid.includes(act.id)) { prefs.shekels += 1; prefs.charityPaid.push(act.id); }
        save(); syncProfile(); renderApp("charity");
      }, "choice"));
    });
    const a = document.createElement("a");
    a.className = "app-link"; a.href = "mailto:cohenseries@gmail.com?subject=Charity%20enquiry";
    a.textContent = "✉️ Charity enquiry email — no donation taken here";
    extra.append(a);
  }

  if (id === "ar") {
    const pose = syncArPose();
    extra.append(mkP(`🥽 ${AR_GLASSES.name} — ${AR_GLASSES.plain}`, "teach"));
    extra.append(mkP(`Now: ${arMode(prefs.arMode).icon} ${arMode(prefs.arMode).name} · ${prefs.arDistance.toFixed(1)} m away · screens about ${pose.widthM} m wide · size ${Math.round(prefs.arScale * 100)}%${arLive ? " · 📷 Camera AR live on this device" : ""}`));
    extra.append(appRow(
      arLive ? mkBtn("⏹ Stop AR — camera off", () => stopAr()) : mkBtn("📷 Camera view — allow camera", () => { void startCameraAr(); }),
      mkBtn("🥽 Start WebXR AR", () => { void startWebXrAr(); }),
      mkBtn("🌍 3D room", () => { stopAr(false); applyView("desk"); })));
    extra.append(mkP("AR mode — how Pie Duo sits in your space:"));
    extra.append(appRow(...AR_MODES.map((m) => {
      const b = mkBtn(`${m.icon} ${m.name}`, () => { prefs.arMode = m.id; save(); syncArPose(); buzz(); renderApp("ar"); setStatus(`🥽 ${m.name} — ${m.plain}`); });
      b.setAttribute("aria-pressed", String(prefs.arMode === m.id)); b.title = m.plain; return b;
    })));
    const dist = document.createElement("input"); dist.type = "range"; dist.min = "0.8"; dist.max = "4"; dist.step = "0.1";
    dist.value = String(prefs.arDistance); dist.setAttribute("aria-label", "AR distance in metres");
    dist.addEventListener("input", () => { prefs.arDistance = clampArDistance(Number(dist.value)); save(); syncArPose(); });
    dist.addEventListener("change", () => renderApp("ar"));
    const distLabel = document.createElement("label"); distLabel.append(`Distance ${prefs.arDistance.toFixed(1)} m`, dist);
    const scale = document.createElement("input"); scale.type = "range"; scale.min = "0.6"; scale.max = "1.8"; scale.step = "0.05";
    scale.value = String(prefs.arScale); scale.setAttribute("aria-label", "AR Pie Duo size");
    scale.addEventListener("input", () => { prefs.arScale = clampArScale(Number(scale.value)); save(); syncArPose(); });
    scale.addEventListener("change", () => renderApp("ar"));
    const scaleLabel = document.createElement("label"); scaleLabel.append(`Size ${Math.round(prefs.arScale * 100)}%`, scale);
    extra.append(distLabel, scaleLabel);
    extra.append(mkP("👓 AR glasses specs — concept targets, not hardware for sale:"));
    const specs = document.createElement("div"); specs.className = "ar-specs";
    AR_SPECS.forEach((sp) => {
      const card = document.createElement("article"); card.className = "ar-spec";
      const h = document.createElement("h3"); h.textContent = sp.name;
      card.append(h, mkP(sp.value, "ar-spec-value"), mkP(sp.plain));
      specs.append(card);
    });
    extra.append(specs);
    extra.append(mkP("Before camera: it shows your room behind Pie Duo. Nothing is recorded, saved or sent; no microphone. Ask people nearby first. Camera uses battery."));
    extra.append(mkP("Safety: sit down, clear space, grown-up nearby for children; not tested on children. Sit or stand still, clear space around you, take breaks, stop if dizzy. Camera/mic off by default; no recording or upload; children with a parent. Be a light. Be saved. ✝️"));
    extra.append(appRow(mkBtn("📖 Study in AR", () => { prefs.arMode = "study"; save(); syncArPose(); openInfo("bible"); }),
      mkBtn("🎮 Play in AR", () => { prefs.arMode = "anchor"; save(); syncArPose(); openInfo("game"); }),
      mkBtn("🛒 Storehouse enquiry", () => openInfo("store"))));
  }

  if (id === "design") {
    const tab = designTab(prefs.designTab);
    extra.append(mkP("📐 Design Studio — Specs + designs · First Pie Duo · CAD · graphic · gaming · flat-pack room · crew gang · Pie OS Tree · asset pipeline. mm concept model, KTX2/GLB hooks, WebGPU preview. Digital concept; nothing made, sold or priced.", "teach"));
    extra.append(appRow(...DESIGN_TABS.map((t) => {
      const b = mkBtn(`${t.icon} ${t.name}`, () => { prefs.designTab = t.id; save(); buzz(); renderApp("design"); setStatus(`${t.icon} ${t.name} — ${t.plain}`); });
      b.setAttribute("aria-pressed", String(tab.id === t.id)); b.title = t.plain; return b;
    })));
    if (tab.id === "specs") {
      extra.append(mkP("📏 Pie Duo specs + designs — one cohesive digital 3D Pie Duo. Concept-model dimensions only; no hardware made, sold, priced or manufacturing-specified.", "teach"));
      extra.append(mkP("🧭 Functionality review — reviewed area by area; Cohen phone verdict is the final review.", "teach"));
      const reviewCards = document.createElement("div"); reviewCards.className = "ar-specs";
      FUNCTIONALITY_REVIEW.forEach((r) => {
        const card = document.createElement("article"); card.className = "ar-spec";
        const h = document.createElement("strong"); h.textContent = r.area;
        const plain = document.createElement("small"); plain.textContent = r.verdict;
        card.append(h, plain); reviewCards.append(card);
      });
      extra.append(reviewCards);
      extra.append(mkP("🎨 25-words graphics, when needed — evidenced words only, exact list unverified. Each card says where it is applied and where deliberately not.", "teach"));
      const gfxCards = document.createElement("div"); gfxCards.className = "ar-specs";
      GRAPHICS_WORDS.forEach((w) => {
        const card = document.createElement("article"); card.className = "ar-spec";
        const h = document.createElement("strong"); h.textContent = `✨ ${w.word}`;
        const plain = document.createElement("small");
        plain.textContent = `${w.applied}. Not: ${w.notApplied}. Gate: ${w.gate}.`;
        card.append(h, plain); gfxCards.append(card);
      });
      extra.append(gfxCards);
      const specCards = document.createElement("div"); specCards.className = "ar-specs";
      PIE_DUO_SPECS.forEach((s) => {
        const card = document.createElement("article"); card.className = "ar-spec";
        const h = document.createElement("h3"); h.textContent = `${s.icon} ${s.name}`;
        card.append(h, mkP(s.value, "ar-spec-value"), mkP(s.plain),
          appRow(mkBtn(`Open ${appInfo(s.door).label}`, () => openInfo(s.door))));
        specCards.append(card);
      });
      extra.append(specCards);
      extra.append(mkP("Translucent colour editions — tap to dress the 3D Pie Duo:"));
      extra.append(appRow(...SHELL_COLORS.map((c) => {
        const b = mkBtn(`${prefs.shell === c.id ? "✓ " : ""}${c.name}`, () => { prefs.shell = c.id; save(); applyShell(c.id); buzz(); renderApp("design"); setStatus(`🥧 Shell — ${c.name}, translucent. The 3D Pie Duo wears it now.`); });
        b.setAttribute("aria-pressed", String(prefs.shell === c.id)); return b;
      })));
      extra.append(mkP("Postures — tap, Pie Duo moves there:"));
      extra.append(appRow(mkBtn("Reference 174°", () => { applyRotate(0, 0, false); applyHinge(174); setStatus("🥧 Reference posture — upright front, Pie OS live on both screens."); }),
        mkBtn("Laptop 105°", () => applyHinge(105)), mkBtn("Book 135°", () => applyHinge(135)), mkBtn("Flat 180°", () => applyHinge(180))));
      extra.append(appRow(mkBtn("📐 CAD bench", () => { prefs.designTab = "cad"; save(); renderApp("design"); }),
        mkBtn("🌳 Pie OS Tree", () => { prefs.designTab = "tree"; save(); renderApp("design"); }),
        mkBtn("💎 Cartridges", () => openInfo("cartridges")), mkBtn("🏢 Pie Office", () => openInfo("office"))));
    }
    if (tab.id === "first") {
      const prog = firstDuoProgress(prefs.firstDuoDone);
      extra.append(mkP("🥧 Ren first Pie Duo — Cohen supplied Claude code in chat: a small Three.js teaching prototype. Its steps and challenges live here in original bench code with a CSS mini-Duo preview, and every challenge happens on the real Duo. Claude exact desk code was supplied by Cohen in chat and its mechanics merged cohesively in v1.9.", "teach"));
      extra.append(mkP(prog.plain));
      const stage = document.createElement("div"); stage.className = "first-duo-stage";
      stage.tabIndex = 0;
      stage.setAttribute("role", "group");
      stage.setAttribute("aria-label", "Mini Pie Duo preview — two translucent halves, gold hinge. Drag sideways or use arrow keys to spin, fold slider below");
      stage.innerHTML = `<div class="first-duo" aria-hidden="true"><span class="first-back"><i>✝ Pie Duo</i></span><span class="first-half first-left"><i>✝ Pie OS</i></span><span class="first-hinge"></span><span class="first-half first-right"><i>Pie OS ✝</i></span><span class="first-closed" hidden>✝ Pie Duo folded</span></div>`;
      const mini = stage.querySelector<HTMLElement>(".first-duo")!;
      const leftHalf = stage.querySelector<HTMLElement>(".first-left")!;
      const rightHalf = stage.querySelector<HTMLElement>(".first-right")!;
      const backFace = stage.querySelector<HTMLElement>(".first-back")!;
      const closedFace = stage.querySelector<HTMLElement>(".first-closed")!;
      const paintMini = () => {
        const nowShell = shellColor(prefs.shell); // never stale after Customize colour change
        const fold = firstDuoFold(prefs.hingeDeg);
        const tint = `color-mix(in srgb, ${nowShell.hex} ${Math.round(nowShell.opacity * 100)}%, transparent)`;
        mini.style.transform = `rotateY(${firstDuoYaw}deg)`;
        leftHalf.style.transform = `rotateY(${fold.leftDeg}deg)`;
        rightHalf.style.transform = `rotateY(${fold.rightDeg}deg)`;
        leftHalf.style.background = `linear-gradient(160deg, ${tint}, rgba(255,255,255,.18))`;
        rightHalf.style.background = `linear-gradient(200deg, ${tint}, rgba(255,255,255,.18))`;
        backFace.style.background = `linear-gradient(160deg, ${tint}, rgba(255,255,255,.22))`;
        closedFace.hidden = fold.hingeDeg >= 20;
        stage.setAttribute("aria-label", `Mini Pie Duo preview — hinge ${Math.round(fold.hingeDeg)} degrees, ${nowShell.name} translucent shell, gold hinge. Drag sideways or arrow keys to spin.`);
      };
      let spinPointer: number | null = null, spinLastX = 0;
      stage.addEventListener("pointerdown", (e) => {
        if (spinPointer !== null) return; // one owner — second finger never steals
        if (prefs.gestureMode === "buttons") { setStatus("Buttons only — use ⟳ Turn mini Duo buttons or arrow keys here."); return; }
        spinPointer = e.pointerId; spinLastX = e.clientX;
        stage.setPointerCapture?.(e.pointerId);
        document.getElementById("device")?.classList.add("gesturing"); // idle rests while dragging
      });
      stage.addEventListener("pointermove", (e) => {
        if (spinPointer !== e.pointerId) return;
        firstDuoYaw = firstDuoSpin(firstDuoYaw, e.clientX - spinLastX);
        spinLastX = e.clientX; paintMini();
      });
      const endSpin = (e: PointerEvent) => {
        if (spinPointer !== e.pointerId) return;
        spinPointer = null;
        document.getElementById("device")?.classList.remove("gesturing");
      };
      stage.addEventListener("pointerup", endSpin);
      stage.addEventListener("pointercancel", endSpin); // cancel never taps, strands, or proves
      stage.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        firstDuoYaw = firstDuoSpin(firstDuoYaw, e.key === "ArrowRight" ? 36 : -36);
        paintMini(); showGesture("🥧 Mini Duo turn");
      });
      extra.append(stage);
      extra.append(mkP("Drag the mini Duo sideways to spin it — step 5 (Buttons only: turn buttons or arrow keys). Fold slider moves the real Duo too, 20–180° here so the bench stays open; gold dock Close folds it shut:"));
      const foldSlider = document.createElement("input");
      foldSlider.type = "range"; foldSlider.min = "20"; foldSlider.max = "180"; foldSlider.step = "1"; // bench floor 20: slider never inerts its own bench
      foldSlider.value = String(Math.max(20, Math.round(prefs.hingeDeg)));
      foldSlider.setAttribute("aria-label", "Fold angle — moves the real Pie Duo hinge");
      const foldLabel = document.createElement("label");
      foldLabel.append(`Fold ${Math.round(prefs.hingeDeg)}° `, foldSlider);
      foldSlider.addEventListener("input", () => {
        applyHinge(Number(foldSlider.value), false);
        foldLabel.firstChild!.textContent = `Fold ${Math.round(prefs.hingeDeg)}° `;
        paintMini(); showGesture(`🥧 Hinge ${Math.round(prefs.hingeDeg)}°`);
      });
      extra.append(foldLabel);
      syncFirstDuoBench = () => {
        if (!stage.isConnected) { syncFirstDuoBench = null; return; }
        foldSlider.value = String(Math.max(20, Math.round(prefs.hingeDeg)));
        foldLabel.firstChild!.textContent = `Fold ${Math.round(prefs.hingeDeg)}° `;
        paintMini();
      };
      extra.append(appRow(
        mkBtn("⟳ Turn mini Duo left", () => { firstDuoYaw = firstDuoSpin(firstDuoYaw, -36); paintMini(); }),
        mkBtn("Turn mini Duo right ⟳", () => { firstDuoYaw = firstDuoSpin(firstDuoYaw, 36); paintMini(); })));
      const steps = document.createElement("div"); steps.className = "ar-specs";
      FIRST_DUO_STEPS.forEach((st) => {
        const card = document.createElement("article"); card.className = "ar-spec";
        const h = document.createElement("h3"); h.textContent = st.name;
        card.append(h, mkP(st.plain)); steps.append(card);
      });
      extra.append(steps);
      const markDone = (id: string) => {
        if (!prefs.firstDuoDone.includes(id)) prefs.firstDuoDone = [...prefs.firstDuoDone, id];
        save();
      };
      extra.append(mkP("Challenges for Ren — tap, it happens for real:"));
      extra.append(appRow(...SHELL_COLORS.map((c) => {
        const b = mkBtn(`${prefs.shell === c.id ? "✓ " : ""}${c.name}`, () => {
          if (c.id !== prefs.shell) markDone("color"); // challenge is a real change, not re-tap
          prefs.shell = c.id; applyShell(c.id); buzz(); renderApp("design");
          setStatus(`🥧 Challenge 1 done — body colour ${c.name}, translucent. The real Pie Duo wears it now. ${firstDuoProgress(prefs.firstDuoDone).plain}`);
        });
        b.setAttribute("aria-pressed", String(prefs.shell === c.id));
        b.setAttribute("aria-label", `Challenge 1 — change body colour to ${c.name} translucent`);
        return b;
      })));
      extra.append(appRow(
        mkBtn(`${prefs.firstDuoDone.includes("hinge") ? "✓ " : ""}✨ Gold hinge cylinder`, () => {
          buzz(); renderApp("design"); markDone("hinge"); save();
          document.getElementById("hinge")?.classList.add("hinge-lit");
          window.clearTimeout(hingeLitTimer);
          hingeLitTimer = window.setTimeout(() => document.getElementById("hinge")?.classList.remove("hinge-lit"), 2400);
          showGesture("✨ Gold hinge");
          setStatus(`✨ Challenge 2 done — gold hinge lit. CylinderGeometry in the snippet, gold spine on the real Duo here. ${firstDuoProgress(prefs.firstDuoDone).plain}`);
        }),
        mkBtn(`${prefs.firstDuoDone.includes("snap105") ? "✓ " : ""}💻 Snap fold to 105°`, () => {
          applyLaptopMode(); markDone("snap105"); save(); renderApp("design");
          setStatus(`💻 Challenge 3 done — Laptop mode, hinge 105°, wide screens on the deck. Both Pie OS screens live. ${firstDuoProgress(prefs.firstDuoDone).plain}`);
        })));
      extra.append(mkP(FIRST_DUO_CHALLENGES.map((c) =>
        `${prefs.firstDuoDone.includes(c.id) ? "✓" : "○"} ${c.name}`).join(" · ")));
      extra.append(appRow(mkBtn("📖 Book 135°", () => { applyHinge(135); renderApp("design"); }),
        mkBtn("▭ Flat 180°", () => { applyHinge(180); renderApp("design"); }),
        mkBtn("📐 CAD bench", () => { prefs.designTab = "cad"; save(); renderApp("design"); })));
      extra.append(mkP("🎬 Cinematic brief — original Pie Duo reveal, shot by shot. Direction only, no film claimed:", "teach"));
      const shots = document.createElement("div"); shots.className = "ar-specs";
      CINEMATIC_BRIEF.forEach((sh) => {
        const card = document.createElement("article"); card.className = "ar-spec";
        const h = document.createElement("h3"); h.textContent = sh.shot;
        card.append(h, mkP(sh.plain)); shots.append(card);
      });
      extra.append(shots);
      paintMini();
    }
    if (tab.id === "cad") {
      const view = cadView(prefs.cadView), shell = shellColor(prefs.shell);
      extra.append(mkP(`CAD bench — ${view.name}: ${view.plain}. Shell now ${shell.name} (translucent). Concept model dimensions only, not manufacturing specs; no hardware made or sold.`));
      extra.append(appRow(...CAD_VIEWS.map((v) => {
        const b = mkBtn(v.name, () => { prefs.cadView = v.id; prefs.cadExploded = v.id === "exploded"; save(); buzz(); renderApp("design"); });
        b.setAttribute("aria-pressed", String(view.id === v.id)); b.title = v.plain; return b;
      })));
      const fig = document.createElement("figure"); fig.className = "cad-fig";
      fig.innerHTML = blueprintSvg(view.id === "exploded" ? "front" : view.id)
        + `<figcaption>${view.name} — translucent ${esc(shell.name)} shell, gold hinge, cross emblem${view.id === "exploded" ? " · parts: shell / screens / hinge / bay / deck pulled apart in the parts list" : ""}</figcaption>`;
      extra.append(fig);
      extra.append(mkP("Translucent colour options — tap to dress the 3D Pie Duo:"));
      extra.append(appRow(...SHELL_COLORS.map((c) => {
        const b = mkBtn(`${prefs.shell === c.id ? "✓ " : ""}${c.name}`, () => { prefs.shell = c.id; save(); applyShell(c.id); buzz(); renderApp("design"); setStatus(`🥧 Shell — ${c.name}, translucent. The 3D Pie Duo wears it now.`); });
        b.setAttribute("aria-pressed", String(prefs.shell === c.id)); return b;
      })));
      const parts = document.createElement("div"); parts.className = "ar-specs";
      CAD_PARTS.forEach((part) => {
        const card = document.createElement("article"); card.className = "ar-spec";
        const h = document.createElement("h3"); h.textContent = part.name;
        card.append(h, mkP(part.size, "ar-spec-value"), mkP(part.plain)); parts.append(card);
      });
      extra.append(parts);
      extra.append(mkP(`mm proportions — ${deviceProportionCheck().plain} Flat ${DEVICE_MM.flat.w}×${DEVICE_MM.flat.h} mm, cartridge ${DEVICE_MM.cartridge.w}×${DEVICE_MM.cartridge.h}×${DEVICE_MM.cartridge.d} mm fits the ${DEVICE_MM.baySlot.w} mm bay. Concept model only, not manufacturing specs.`, "teach"));
      extra.append(mkP("Hardware references — tap a posture, Pie Duo moves there:"));
      extra.append(appRow(...HARDWARE_REFS.map((r) => mkBtn(r.name, () => {
        applyHinge(r.hingeDeg); setStatus(`🥧 ${r.name} — ${r.plain}`);
      }))));
      extra.append(mkP("Modular build — deviceRig · cartridgeManager · pieOS · universeEngine · persistenceStore · assetPipeline:"));
      const mods = document.createElement("div"); mods.className = "ar-specs";
      BUILD_MODULES.forEach((m) => { const card = document.createElement("article"); card.className = "ar-spec";
        const h = document.createElement("h3"); h.textContent = m.name;
        card.append(h, mkP(m.plain), mkP(`Owns: ${m.owns.join(", ")}`)); mods.append(card); });
      extra.append(mods);
      extra.append(mkP(`Asset pipeline — KTX2 / GLB / HDRI / image swap hooks with procedural fallback. ${assetPackStatus}`));
      const slots = document.createElement("div"); slots.className = "ar-specs";
      assetSwapPlan(null).forEach((plan, i) => { const slot = ASSET_SLOTS[i];
        const card = document.createElement("article"); card.className = "ar-spec";
        const h = document.createElement("h3"); h.textContent = slot.name;
        card.append(h, mkP(slot.target, "ar-spec-value"),
          mkP(`Hook: ${slot.hook} · formats ${slot.formats.join("/")}`),
          mkP(`Now: ${plan.source} — ${slot.fallback}`)); slots.append(card); });
      extra.append(slots);
      extra.append(mkP("Renderer — WebGPU preview where supported, WebGL room fallback, zero idle auto-spin:"));
      extra.append(appRow(...RENDER_MODES.map((m) => {
        const b = mkBtn(`${prefs.renderMode === m.id ? "✓ " : ""}${m.name}`, () => {
          prefs.renderMode = m.id; save(); renderApp("design"); setStatus(m.plain); });
        b.setAttribute("aria-pressed", String(prefs.renderMode === m.id)); b.title = m.plain; return b;
      })));
      extra.append(appRow(...ASSET_QUALITIES.map((q) => {
        const b = mkBtn(`${prefs.assetQuality === q.id ? "✓ " : ""}${q.name}`, () => {
          prefs.assetQuality = q.id; save(); renderApp("design"); setStatus(q.plain); });
        b.setAttribute("aria-pressed", String(prefs.assetQuality === q.id)); b.title = q.plain; return b;
      })));
      const gpuCanvas = document.createElement("canvas");
      gpuCanvas.width = 320; gpuCanvas.height = 160; gpuCanvas.className = "webgpu-preview";
      gpuCanvas.setAttribute("aria-label", "WebGPU Pie Duo preview — two translucent panels, gold hinge");
      const gpuLabel = mkP(webGpuStatus);
      extra.append(gpuCanvas, gpuLabel,
        mkBtn("⚡ Probe WebGPU preview", () => { void drawWebGpuPreview(gpuCanvas, gpuLabel); }));
      extra.append(appRow(mkBtn("🥽 See it in AR 3D", () => openInfo("ar")),
        mkBtn("🌍 3D room", () => applyView("desk")),
        mkBtn("🎨 Customize colours", () => setCustomize(true))));
    }
    if (tab.id === "graphic") {
      const pal = designPalette(prefs.posterPalette), lay = posterLayout(prefs.posterLayout);
      extra.append(mkP(`Graphic bench — ${pal.name} palette, ${lay.name} layout. Original Cohen Series poster design; cross/logo only.`));
      const poster = document.createElement("div"); poster.className = "design-poster";
      poster.style.background = `radial-gradient(320px 200px at 50% 30%, ${pal.glow}55, transparent 65%), linear-gradient(180deg, ${pal.bg}, #050b1e)`;
      poster.style.borderColor = pal.accent;
      poster.innerHTML = `<div class="poster-cross" style="color:${pal.accent}">✝</div>`
        + `<strong>Pie Duo</strong><small>Cohen Laban Series · ${esc(lay.name)}</small>`
        + `<span>${lay.id === "letter" ? `${LETTERS[prefs.designLetter].glyph} ${LETTERS[prefs.designLetter].name} — ${LETTERS[prefs.designLetter].meaning}, ${LETTERS[prefs.designLetter].value} · ${LETTERS[prefs.designLetter].word} ${LETTERS[prefs.designLetter].translit}` : lay.id === "book" ? "📖 Two pages side by side" : lay.id === "split" ? "Home · Universe · Academy | Bible · Hebrew · Games" : "🥧 Two wide screens, one fun unity"}</span>`
        + `<em style="color:${pal.accent}">Be a light. Be saved.</em>`;
      extra.append(poster);

      extra.append(mkP("Scholar turnaround + bracer sheets — original reference here; asset-pack hook can swap in a captured sheet later:"));
      extra.append(appRow(...SCHOLAR_VIEWS.map((v) => {
        const b = mkBtn(`${prefs.scholarView === v.id ? "✓ " : ""}${v.name}`, () => {
          prefs.scholarView = v.id; save(); renderApp("design"); setStatus(v.plain); });
        b.setAttribute("aria-pressed", String(prefs.scholarView === v.id)); b.title = v.plain; return b;
      })));
      const sheet = document.createElement("figure"); sheet.className = "cad-fig scholar-sheet";
      sheet.innerHTML = scholarSvg(prefs.scholarView)
        + `<figcaption>${esc(scholarView(prefs.scholarView).name)} — ${esc(scholarView(prefs.scholarView).plain)}</figcaption>`;
      extra.append(sheet);
      extra.append(mkP("Palette:"));
      extra.append(appRow(...DESIGN_PALETTES.map((x) => {
        const b = mkBtn(`${prefs.posterPalette === x.id ? "✓ " : ""}${x.name}`, () => { prefs.posterPalette = x.id; save(); buzz(); renderApp("design"); });
        b.setAttribute("aria-pressed", String(pal.id === x.id)); b.title = x.plain; return b;
      })));
      extra.append(mkP("Layout:"));
      extra.append(appRow(...POSTER_LAYOUTS.map((x) => {
        const b = mkBtn(`${prefs.posterLayout === x.id ? "✓ " : ""}${x.name}`, () => { prefs.posterLayout = x.id; save(); buzz(); renderApp("design"); });
        b.setAttribute("aria-pressed", String(lay.id === x.id)); b.title = x.plain; return b;
      })));
      extra.append(mkP(`Letter ally for the card: ${LETTERS[prefs.designLetter].glyph} ${LETTERS[prefs.designLetter].name} — sound ${LETTERS[prefs.designLetter].sound}, ${LETTERS[prefs.designLetter].meaning}, number ${LETTERS[prefs.designLetter].value}, ${LETTERS[prefs.designLetter].word} (${LETTERS[prefs.designLetter].translit}, ${LETTERS[prefs.designLetter].gloss}). Letters are allies, never attacked.`));
      extra.append(appRow(mkBtn("◀ Prev letter", () => { prefs.designLetter = clampIndex(prefs.designLetter - 1, LETTERS.length); save(); renderApp("design"); }),
        mkBtn("Next letter ▶", () => { prefs.designLetter = clampIndex(prefs.designLetter + 1, LETTERS.length); save(); renderApp("design"); }),
        mkBtn("🎓 Academy quiz", () => openInfo("learn"))));
      extra.append(appRow(mkBtn("🖼️ Gallery panels", () => openInfo("gallery")),
        mkBtn("🏆 Collection card", () => openInfo("achievements"))));
    }
    if (tab.id === "gaming") {
      const setup = gameSetup(prefs.gameSetup), fit = setupRoomFit(setup.id, prefs.roomPieces);
      extra.append(mkP(`Gaming bench — ${setup.name}: ${setup.plain}. Original setup design; play here now, full Universe in Pie Duo.`));
      extra.append(appRow(...GAME_SETUPS.map((x) => {
        const b = mkBtn(`${prefs.gameSetup === x.id ? "✓ " : ""}🎮 ${x.name}`, () => { prefs.gameSetup = x.id; save(); buzz(); renderApp("design"); });
        b.setAttribute("aria-pressed", String(setup.id === x.id)); b.title = x.plain; return b;
      })));
      extra.append(mkP(fit.missing.length
        ? `Room fit: ready ${fit.ready.map((n) => roomPiece(n)?.name).join(", ") || "none yet"} · still to add in Flat-pack Room: ${fit.missing.map((n) => roomPiece(n)?.name).join(", ")}.`
        : `Room fit: ✓ every piece for ${setup.name} is in your room plan.`));
      const verdict = validateLevel(prefs.levelTiles);
      extra.append(mkP(`Level sketch — tap a tool, tap a tile. ${verdict.plain}`));
      extra.append(appRow(...LEVEL_TOOLS.map((t) => {
        const b = mkBtn(`${t.icon} ${t.name}`, () => { prefs.levelTool = t.id; save(); renderApp("design"); });
        b.setAttribute("aria-pressed", String(prefs.levelTool === t.id)); return b;
      })));
      const grid = document.createElement("div"); grid.className = "level-grid";
      grid.setAttribute("role", "group"); grid.setAttribute("aria-label", "Level sketch grid, 8 by 6");
      const tileIcon: Record<string, string> = { ".": "·", "#": "🌳", o: "🛤️", g: "💎", S: "✝️", T: "ת", b: "🤖" };
      [...prefs.levelTiles].forEach((tile, i) => {
        const cell = mkBtn(tileIcon[tile] ?? "·", () => {
          prefs.levelTiles = paintLevelTile(prefs.levelTiles, i, prefs.levelTool); save(); buzz(8); renderApp("design");
        }, "level-cell");
        cell.setAttribute("aria-label", `Row ${Math.floor(i / LEVEL_W) + 1}, column ${(i % LEVEL_W) + 1}, ${tile === "." ? "empty" : tile} — tap to paint ${prefs.levelTool}`);
        grid.append(cell);
      });
      extra.append(grid);
      extra.append(mkP("Green bad bots are sent home righteous, never killed. Letters deliver light and are never attacked."));
      extra.append(appRow(mkBtn("🎮 Play Cluster Dual", () => openInfo("game")),
        mkBtn("🪑 Plan the room", () => { prefs.designTab = "room"; save(); renderApp("design"); }),
        mkBtn("🎬 Cinema wall", () => openInfo("movies"))));
    }
    if (tab.id === "room") {
      const steps = roomAssemblySteps(prefs.roomPieces);
      extra.append(mkP(`Flat-pack room planner — original Cohen Series concept pieces, flat-pack inspiration only, no copied store branding, nothing sold or priced. Pieces ${prefs.roomPieces.length}/${ROOM_PIECES.length} · footprint ${roomFootprintM2(prefs.roomPieces)} m² of floor.`));
      extra.append(appRow(...ROOM_PIECES.map((pc) => {
        const inRoom = prefs.roomPieces.includes(pc.id);
        const b = mkBtn(`${inRoom ? "✓" : "+"} ${pc.icon} ${pc.name}`, () => {
          prefs.roomPieces = toggleId(prefs.roomPieces, pc.id);
          if (!prefs.roomPieces.includes(pc.id)) prefs.roomStepsDone = prefs.roomStepsDone.filter((x) => x !== pc.id);
          save(); buzz(); renderApp("design");
          setStatus(inRoom ? `${pc.icon} ${pc.name} taken out of the room plan.` : `${pc.icon} ${pc.name} added — ${pc.plain}`);
        });
        b.setAttribute("aria-pressed", String(inRoom)); b.title = `${pc.plain} · ${pc.footprint} m²`; return b;
      })));
      if (prefs.roomPieces.length) {
        extra.append(mkP("Assembly steps — tap a piece when it is built in your plan:"));
        extra.append(appRow(...prefs.roomPieces.map((pid) => {
          const pc = roomPiece(pid)!; const done = prefs.roomStepsDone.includes(pid);
          return mkBtn(`${done ? "✓ Built" : "○ Build"} ${pc.icon} ${pc.name}`, () => {
            prefs.roomStepsDone = toggleId(prefs.roomStepsDone, pid); save(); buzz(); renderApp("design");
          });
        })));
        steps.forEach((st, i) => extra.append(mkP(`${i + 1}. ${st}`)));
        extra.append(mkP(prefs.roomStepsDone.length >= prefs.roomPieces.length
          ? "✓ Room plan built — Pie Duo centre, Pie OS on both screens. Be a light. Be saved. ✝️"
          : `Built ${prefs.roomStepsDone.length} of ${prefs.roomPieces.length} pieces in the plan.`));
      } else extra.append(mkP("Tap pieces above to plan the room around Pie Duo — desk, pedestal, shelf, bench, zen corner."));
      extra.append(appRow(mkBtn("🌍 See the 3D room", () => applyView("desk")),
        mkBtn("🧱 Other walls", () => openInfo("walls")),
        mkBtn("🛒 Storehouse enquiry", () => openInfo("store"))));
    }
    if (tab.id === "tree") {
      extra.append(mkP("🌳 Pie OS Tree — Cohen tree, built: Pie Duo parent, Pie OS on both screens. Every manager and Game Runtime system below shows live status from this device. Cohen Series progression lives in Game Runtime; the experience stays a Pie on the same SDK as every Pie, so Pie Duo runs if it is removed.", "teach"));
      const xp = xpTotal(progress());
      const rows = treeStatus({ ...prefs, xp, level: levelFromXp(xp).level });
      const tree = document.createElement("div"); tree.className = "os-tree";
      tree.setAttribute("role", "tree"); tree.setAttribute("aria-label", "Pie OS architecture tree with live status");
      const root = mkP("🥧 Pie Duo — parent, digital 3D device", "tree-root");
      const os = mkP("└── ✝ Pie OS — live on both wide screens", "tree-os");
      tree.append(root, os);
      rows.forEach((r) => {
        const line = document.createElement("p");
        line.className = `tree-node depth-${r.depth}`; line.setAttribute("role", "treeitem");
        line.innerHTML = `<strong>${r.depth === 1 ? "├──" : r.depth === 2 ? "│   ├──" : "│   │   └──"} ${esc(r.name)}</strong><small>${esc(r.plain)}</small><em>● ${esc(r.live)}</em>`;
        tree.append(line);
      });
      extra.append(tree);
      extra.append(appRow(
        mkBtn("▦ Dual Display", () => applyDisplayMode("dual")),
        mkBtn("▭ Unified Display", () => applyDisplayMode("unified")),
        mkBtn("💎 Digital Cartridge Shelf", () => openInfo("cartridges")),
        mkBtn("🛒 Cartridge Store", () => openInfo("store")),
        mkBtn("👥 Multiplayer Services", () => openInfo("community")),
        mkBtn("☁️ Save Manager", () => openInfo("sync")),
        mkBtn("🌍 Game Runtime", () => openInfo("game"))));
    }
    if (tab.id === "crew") {
      extra.append(mkP("🫡 Crew bench — gang persistent: Ren builds and checks, Claude desk mechanics merged, Gemini glass consulted, GPT HTML supplied by Cohen and built in v2.0, Copilot misread so nothing adopted. Honest crew state, nothing faked.", "teach"));
      extra.append(appRow(...CREW_ASSISTS.map((c) => {
        const b = mkBtn(`${prefs.crewAt === c.id ? "✓ " : ""}${c.name}`, () => { prefs.crewAt = c.id; save(); buzz(); renderApp("design"); setStatus(c.plain); });
        b.setAttribute("aria-pressed", String(prefs.crewAt === c.id)); return b;
      })));
      const crew = crewAssist(prefs.crewAt);
      const card = document.createElement("article"); card.className = "crew-card";
      const h = document.createElement("h3"); h.textContent = crew.name;
      card.append(h, mkP(crew.plain), mkP(`Status: ${crew.status}`)); extra.append(card);
      extra.append(mkP("Drag the gold hinge or a gold outer edge to fold · drag the device to turn · pinch to zoom. Screen taps stay Pie OS — strict input separation."));
      extra.append(mkP(`📱 ${proofSummary(prefs.gestureProof).plain} ` + PROOF_GESTURES.map((g) => `${prefs.gestureProof[g.id] > 0 ? "✓" : "○"} ${g.name}`).join(" · ")));
      extra.append(appRow(
        mkBtn("● Closed 0°", () => applyHinge(0)),
        mkBtn("💻 Laptop 105°", () => applyHinge(105)),
        mkBtn("📖 Book 135°", () => applyHinge(135)),
        mkBtn("▭ Flat 180°", () => applyHinge(180)),
        mkBtn("⌂ Reset view", () => resetView())));
      extra.append(mkP("Desk book props on the Duo deck — tap one, it opens for real:"));
      extra.append(appRow(...DESK_PROPS.map((d) => mkBtn(`${d.icon} ${d.name}`, () => openDeskProp(d.id)))));
      extra.append(appRow(mkBtn(prefs.deskProps ? "✓ Desk props on deck" : "Desk props hidden", () => {
        prefs.deskProps = !prefs.deskProps; save(); syncDeskProps(); renderApp("design");
        setStatus(prefs.deskProps ? "Desk book props on the Duo deck — Psalms Quest and Scholar Academy." : "Desk book props hidden — turn them back on here any time.");
      })));
      const frame = deskFrame(window.innerWidth, window.innerHeight);
      extra.append(mkP(`Framing now: ${frame.mode} — scene fills, props inside the deck, controls keep ${frame.controlInsetPx}px safe room, no striped gap below.`));
      extra.append(mkP("Copilot prompt packet — improved: says Pie Duo is Cohen own digital device, not a product to look up:"));
      const packet = document.createElement("textarea"); packet.readOnly = true; packet.rows = 5;
      packet.value = COPILOT_PROMPT; packet.setAttribute("aria-label", "Copilot prompt packet");
      extra.append(packet);
      extra.append(appRow(mkBtn("📋 Copy Copilot prompt", () => {
        const done = () => setStatus("Copilot prompt copied — send it to Copilot. Its last answer misread Pie Duo; nothing from it is adopted here.");
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(COPILOT_PROMPT).then(done).catch(() => { packet.select(); setStatus("Copilot prompt selected — copy it and send it to Copilot."); });
        else { packet.select(); setStatus("Copilot prompt selected — copy it and send it to Copilot."); }
      })));
    }
  }
  if (id === "settings") {
    const spec61 = pieDuoSpec61(prefs.shell, prefs.glass);
    extra.append(mkP(`⬡ Aurora Crystal Pie Duo — ${spec61.plain}`, "teach"));
    extra.append(mkP(`💎 ${liquidGlassPlan64(prefs.glass, prefs.hingeDeg, window.matchMedia("(prefers-reduced-motion: reduce)").matches).plain} ⚡ ${perfPlan64(16, 1.25, 1.25).plain}`, "teach"));
    extra.append(mkP(`🏠 ${tourPlan65("gold-alone", prefs.tourVisited65, prefs.tourNext65, prefs.tourMode65).plain}`, "teach")); // v6.5 apartment tour
      extra.append(mkP(`⛏️ ${minePlan66(sanitizeMine66({ status: prefs.mineStatus66, gold: prefs.mineGold66, hearts: prefs.mineHearts66, time: prefs.mineTime66, collected: prefs.mineCollected66, invincible: prefs.mineInvincible66, best: prefs.mineBest66, wins: prefs.mineWins66, runs: prefs.mineRuns66 })).plain}`, "teach")); // v6.6 Gold mine
    extra.append(mkP(`◈ ${activityFeed61(prefs.notices, prefs.recents).plain} ${progressChart61(prefs.rpg["shalom-town"]?.letters58, prefs.goldCity60, prefs.goldMissions60, prefs.goldCollect60, prefs.restoredDistricts).plain} ${spec61.honest}`, "teach"));
    extra.append(appRow(mkBtn(prefs.glass === "aurora-crystal" ? "✓ ⬡ Aurora Crystal glass" : "⬡ Aurora Crystal glass", () => { applyGlass("aurora-crystal"); renderApp("settings"); }),
      mkBtn("📐 Full specs — Design Studio", () => openInfo("design"))));
    extra.append(gfx78TogglePanel(() => renderApp("settings"))); // v7.8 12 words toggles in Settings
    extra.append(appRow(mkBtn("⚙️ Open Settings / Customize", () => setCustomize(true)),
      mkBtn("✋ Gestures guide", () => setCustomize(true, "gesture-guide")),
      mkBtn("🎮 Controller", () => setStatus(controllerStatus)), mkBtn("🥽 AR Glasses", () => openInfo("ar")), mkBtn("📐 Design Studio", () => openInfo("design")), mkBtn("🧩 Muse Spaces", () => openInfo("spaces"))));
  }
  if (id === "zen") extra.append(appRow(mkBtn("🌿 Zen Calm on", () => { applyZen(true); applyView("zen"); }),
    mkBtn("Zen off", () => applyZen(false))));
  if (id === "walls") extra.append(appRow(mkBtn("🧱 Pick other walls", () => setCustomize(true)),
    mkBtn("🧱 Look at other walls", () => applyView("walls"))));
  if (focusLabel) { const norm = (t: string | null) => (t ?? "").replace(/^[✓○★☆]\s*/, "").replace(/\s*✓$/, "").replace("Bookmarked", "Bookmark").replace("In enquiry — tap to remove", "Add to enquiry");
    const btns = [...extra.querySelectorAll<HTMLButtonElement>("button")];
    (btns.find((b) => norm(b.textContent) === norm(focusLabel) && !b.disabled)
      ?? btns.find((b) => /Next/.test(b.textContent ?? "") && !b.disabled))?.focus(); } // focus never drops to body
}
let controllerStatus = "No controller connected — connect a gamepad, or use touch and keyboard. D-pad moves, A opens, B back, LB/RB move focus, Start Settings.";
/* v2.8 enterZone (Cohen PieOffice): one compressed plan —
 * saved workspace zone + 3D room view + Pie OS screens. Lock
 * view keeps the pose; zone still loads on the screens. */
function enterOfficeZone(id: OfficeZoneId) {
  const plan = enterZonePlan(id);
  prefs.officeZone = plan.zone.id; save();
  openInfo("office");
  /* Audit: camera never auto-moves on zone entry — shrinking
   * the Duo makes doors hard taps. "See the zone" turns the
   * room when Cohen taps it; Lock view keeps pose either way. */
  setStatus(plan.status + " Tap 🌍 See the zone to turn the 3D room there.");
  buzz(); chime();
}
function openInfo(id: string, carrierId?: string) {
  activationToken++; // v3.8 any navigation cancels pending insert-activate
  if (handheldOn) { showGesture("🎮 Exit handheld first"); setStatus("Handheld sideways — Exit handheld, then open Pie OS apps."); return; }
  const app = appInfo(id);
  let exactCarrierId: string | undefined;
  /* v2.7 lifecycle gate: a cartridge application launches only
   * while inserted. A door tap inserts its cartridge first,
   * then launches — labelled, never launches stored. Pie OS
   * system apps are exempt. Navigating away suspends. */
  if (!isSystemApp(app.id)) {
    const bay = bayState();
    /* v3.8 exact gate: named stored cartridge -> Library even
     * if a same-door cartridge is inserted. */
    const gate = exactCartGate(bay, app.id, carrierId);
    const carrier = cartridge(gate.cartId);
    if (!carrier) { openInfo("library"); setStatus("💎 Grab a cartridge from the Library shelf and insert it yourself — Pie OS never auto-inserts."); return; } // v7.5 gate leak fixed
    if (carrier && cartLaunchGate(bay, carrier.id).action === "library") {
      /* v3.4: OS never auto-inserts. Cohen inserts it himself. */
      openInfo("library");
      setStatus(`💎 ${carrier.name} is in the Library — grab it and insert it into Slot 1 or Slot 2.`);
      showGesture(`💎 Insert ${carrier.name}`);
      return;
    }
    if (carrier && cartInside(carrier.id)) {
      exactCarrierId = carrier.id;
      if (runningCartId !== carrier.id) {
        markRunning(carrier.id);
        prefs.cartProgress = recordCartOpen(prefs.cartProgress, carrier.id, Date.now());
        const mirrored = mirrorCartSave(prefs.cartProgress, prefs.cartOsSave, carrier.id);
        prefs.cartProgress = mirrored.cartProgress; prefs.cartOsSave = mirrored.cartOsSave;
        if (!prefs.cartStamps.includes(carrier.id)) prefs.cartStamps.push(carrier.id);
        if (!prefs.cartAdded.includes(carrier.id)) prefs.cartAdded.push(carrier.id);
      }
    }
  } else if (runningCartId) suspendRunning();
  if (arLive && app.id !== "ar") stopAr(false); // camera never follows navigation
  const searchEl = document.getElementById("search") as HTMLInputElement | null;
  if (searchEl && searchEl.value) { searchEl.value = "";
    document.querySelectorAll<HTMLButtonElement>("#menu button, #tiles button, #media-doors button")
      .forEach((b) => { b.style.display = ""; }); }
  if (typeof lookView !== "undefined" && lookView === "duo3d") exitDuo3D(); // tap 3D screen -> Pie OS full, functioning
  if ((app.id === "home" || app.id === "books") && !prefs.viewLock) { // v0.8 Home refills after Space peek; locked pose stays
    if (typeof viewScale !== "undefined") { viewScale = 1; applyDeviceScale(); }
    if (zenPeekRestore !== null) { const z = zenPeekRestore; zenPeekRestore = null; if (prefs.zenCalm !== z) applyZen(z, false); }
    if (typeof lookView !== "undefined" && lookView !== "home") { lookView = "home"; prefs.lookView = "home"; targetBaseYaw = 0; } // camera agrees Home
  }
  const [title, body] = INFO[app.id] ?? INFO.home;
  const exactTitle = exactCarrierId ? cartridge(exactCarrierId) : null;
  infoTitle.textContent = exactTitle ? `${exactTitle.icon} ${exactTitle.name.replace(" Pie", "")}` : title;
  infoBody.textContent = body;
  if (app.id !== "home") prefs.lastApp = app.id;
  prefs.recents = recordRecent(prefs.recents, app.id);
  save(); syncProfile();
  if (app.id !== "home" && !(app.id === "bible" && laptopTarget === "journal")) laptopPose = false; // journal keeps keyboard deck up
  searchExpanded = false;
  renderApp(app.id, exactCarrierId);
  syncLayoutPose(); // wide home band, taller use pose for apps
  setStatus(title);
  document.querySelectorAll<HTMLButtonElement>("[data-app]").forEach((b) => {
    if (b.dataset.app === app.id) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  if (app.id === "home") document.querySelectorAll<HTMLElement>(".screen")
    .forEach((s) => s.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  const panel = document.getElementById("info-panel"), scroller = panel?.closest<HTMLElement>(".screen");
  if (app.id === "books") document.querySelectorAll<HTMLElement>(".screen")
    .forEach((sc) => sc.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  else if (app.id !== "home" && panel && scroller) scroller.scrollTo({ top: Math.max(0, panel.offsetTop - 12),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  chime(); buzz();
}
const menuEl = $("menu");
MENU.forEach(([icon, label, plain, id, short]) => {
  const b = document.createElement("button"); b.type = "button";
  b.innerHTML = `<span aria-hidden="true">${icon}</span><strong class="lbl-full">${label}</strong><strong class="lbl-short">${short}</strong><small>${plain} · ${appBadge(id)}</small>`;
  b.dataset.app = id;
  b.setAttribute("aria-label", `${label} — ${plain}. ${appBadge(id)}`);
  b.addEventListener("click", () => openInfo(id)); menuEl.append(b);
});
const tilesEl = $("tiles");
TILES.forEach(([icon, label, plain, id, short]) => {
  const b = document.createElement("button"); b.type = "button";
  b.innerHTML = `<span class="ic" aria-hidden="true">${icon}</span><strong class="lbl-full">${label}</strong><strong class="lbl-short">${short}</strong><small>${plain}</small><small class="badge">${appBadge(id)}</small>`;
  b.dataset.app = id;
  b.setAttribute("aria-label", `${label} — ${plain}. ${appBadge(id)}`);
  b.addEventListener("click", () => openInfo(id)); tilesEl.append(b);
});
/* v3.4 Clean OS doors: system only. */
{
  const nav = document.getElementById("clean-os");
  if (nav) CLEAN_OS_DOORS.forEach((r) => {
    const b = document.createElement("button"); b.type = "button";
    b.dataset.door = r.door;
    b.setAttribute("aria-label", r.label);
    b.innerHTML = `<span aria-hidden="true">${r.icon}</span><strong>${r.label}</strong>`;
    nav.append(b);
  });
}
/* v2.6 Reference Upright home rows (Cohen poster): real doors,
 * wired by the data-door pass below — never blank screens. */
for (const [elId, rows] of [["ref-left", REFERENCE_HOME.left], ["ref-left-foot", REFERENCE_HOME.leftFoot], ["ref-right", REFERENCE_HOME.right]] as const) {
  const nav = document.getElementById(elId); if (!nav) continue;
  rows.forEach((r) => {
    const b = document.createElement("button"); b.type = "button";
    b.dataset.door = r.door;
    b.setAttribute("aria-label", `${r.label} — open in Pie OS`);
    b.innerHTML = `<span aria-hidden="true">${r.icon}</span><strong>${r.label}</strong>`;
    nav.append(b);
  });
}
const doorsEl = $("media-doors");
MEDIA_DOORS.forEach((d) => {
  const b = document.createElement("button"); b.type = "button";
  b.innerHTML = `<span aria-hidden="true">${d.icon}</span> ${d.label}<small>${d.plain} · ${d.live ? "Play here" : "Info"}</small>`;
  b.dataset.app = d.id;
  b.setAttribute("aria-label", `${d.label} — ${d.plain}`);
  b.addEventListener("click", () => openInfo(d.id)); doorsEl.append(b);
});
document.querySelectorAll<HTMLButtonElement>("[data-door]").forEach((b) => {
  b.dataset.app = b.dataset.door ?? "home";
  b.addEventListener("click", () => openInfo(b.dataset.door ?? "home"));
});
$("hero").addEventListener("click", () => openInfo("game"));
$("btn-continue").addEventListener("click", () => openInfo(prefs.lastApp));
$("btn-blueprint-dock").addEventListener("click", () => setCustomize(true, "blueprint"));

const GEMS = [["א", "Alef", "#e8edf2"], ["ב", "Bet", "#f5b841"], ["ג", "Gimel", "#d97706"], ["ד", "Dalet", "#cbd5e1"],
  ["ה", "He", "#14b8a6"], ["ו", "Vav", "#2563eb"], ["ז", "Zayin", "#dc2626"], ["ת", "Tav 👑", "#7c3aed"]] as const;
const GEM_TEACH: Record<string, string> = {
  Alef: "Alef א — silent letter, number 1, ox / beginning. A living ally.",
  Bet: "Bet ב — sound b, number 2, house. A living ally.",
  Gimel: "Gimel ג — sound g, number 3, camel. A living ally.",
  Dalet: "Dalet ד — sound d, number 4, door. A living ally.",
  He: "He ה — sound h, number 5, window / behold. A living ally.",
  Vav: "Vav ו — sound v, number 6, hook / and. A living ally.",
  Zayin: "Zayin ז — sound z, number 7, sword — verse light, never against letters. A living ally.",
  "Tav 👑": "Tav ת — sound t, number 400, mark / final gate. A living ally, standalone Gate Card when buying.",
};
GEMS.forEach(([h, n, c]) => {
  const b = document.createElement("button"); b.type = "button"; b.className = "gem";
  b.style.setProperty("--gem", c); b.title = `${n} — living ally, tap to learn`;
  b.setAttribute("aria-label", GEM_TEACH[n]);
  b.innerHTML = `<strong lang="he">${h}</strong><small>${n}</small>`;
  b.addEventListener("click", () => {
    const letterName = n.replace(" 👑", "");
    if (!prefs.gemsSeen.includes(letterName)) { prefs.gemsSeen.push(letterName); save(); checkAchievements(); }
    panelPlaying = ""; window.clearInterval(movieTimer);
    openInfo("learn");
    infoTitle.textContent = `${h} ${n} — living ally`;
    infoBody.textContent = GEM_TEACH[n];
    setStatus(GEM_TEACH[n]); chime(); buzz();
  });
  $("gems").append(b);
});

/* Live clock (Claude live screen). */
function tickClock() {
  const now = new Date();
  $("clock-time").textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  $("clock-date").textContent = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}
tickClock(); window.setInterval(tickClock, 20000);

/* Search: filters home and finds every app — Enter opens the
 * first match (console search). Typing owns its touch. */
$("search").addEventListener("input", (e) => { syncLaptopMirror();
  const q = (e.target as HTMLInputElement).value.trim().toLowerCase();
  const hitIds = q ? new Set(searchApps(q).map((a) => a.id)) : null;
  document.querySelectorAll<HTMLButtonElement>("#menu button, #tiles button, #media-doors button")
    .forEach((b) => { b.style.display = !hitIds || hitIds.has(b.dataset.app as never) ? "" : "none"; });
  if (!q) setStatus("Pie OS home — tap a tile, or type to search.");
  if (q) {
    const hits = searchApps(q);
    setStatus(hits.length ? `Found ${hits.map((a) => a.label).join(", ")} — press Enter to open the best match.` : `No Pie OS place matches “${q}” — try bible, games, music, settings.`);
  }
});
$("search").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const input = e.target as HTMLInputElement;
  const query = input.value;
  const hits = searchApps(query);
  input.value = ""; // clear filter so Home never looks broken
  document.querySelectorAll<HTMLButtonElement>("#menu button, #tiles button, #media-doors button")
    .forEach((b) => { b.style.display = ""; });
  input.blur();
  if (pieDuoSpecsSearch(query)) { prefs.designTab = "specs"; save(); openInfo("design"); setStatus("📏 Pie Duo specs + designs — digital 3D device, two displays, hinge, translucent shell, Pie OS, cartridges, office space and gestures. Concept model only."); }
  else if (/\bencyclopedia\b/i.test(query)) { openInfo("encyclopedia"); setStatus("📚 Cohen Series Encyclopedia — letters, cartridges, books, Pie OS, Bible study, shell colours. Search inside it."); }
  else if (referenceHomeSearch(query)) { openInfo("home"); applyView("home"); applyRotate(0, 0, false); if (hingeDeg < 90) applyHinge(174, false); setStatus("🥧 Home — Pie OS live on both screens. Be a light. Be saved."); }
  else if (duo3dSearch(query)) { applyView("duo3d"); setStatus("🥧 Real 3D Pie Duo — drag it to turn, tap a screen tile and Pie OS opens full."); }
  else if (cohesiveSearch(query) && /handheld|gamepad|sideways/.test(query.toLowerCase())) { openInfo("game"); setStatus("🎮 Handheld — tap 🎮 Pad in the gold dock, or twist two fingers far sideways. Game on one screen, gamepad on the other."); }
  else if (/hide.*(dock|buttons)|buttons.*hide/.test(query.toLowerCase())) { setDockHidden(true); }
  else if (/show.*(dock|buttons)|buttons.*show/.test(query.toLowerCase())) { setDockHidden(false); }
  else if (/single screen|one continuous|continuous screen|span screen|one screen|crystal.*pc|digital pc/.test(query.toLowerCase())) { applyDisplayMode("unified"); }
  else if (/dual screen|two screens/.test(query.toLowerCase())) { applyDisplayMode("dual"); }
  else if (rpgSearch(query)) { openInfo("library"); setStatus("🏰 3D free-roam RPG cartridges — Shalom Town, Alef-Bet Journey, Hebrew Grammar Journey, Gold Alone. Insert one and it activates."); }
  else if (/environment shelf|office shelf|theater shelf|theatre shelf|grab.*cartridge/.test(query.toLowerCase())) { applyView("office"); setStatus("💎 Office shelf — grab a crystal cartridge off the shelf in the office space and drag it onto Pie Duo, or tap it to insert. Theater side has its shelf too."); }
  else if (/unified|dual display|morning glass/.test(query.toLowerCase())) { openInfo("settings"); setCustomize(true); setStatus("▭ Display Manager — Dual and Unified Display and Morning Glass live in Customize. Controls stay on the Duo."); }
  else if (/\b(keyboard|laptop)\b/i.test(query)) { applyLaptopMode(); }
  else if (/cartridge store|storehouse/.test(query.toLowerCase())) { openInfo("store"); setStatus("🛒 Cartridge Store — clear cases, enquiries only, no price, no fake checkout."); }
  else if (/multiplayer|pass and play/.test(query.toLowerCase())) { openInfo("community"); setStatus("👥 Multiplayer Services — pass and play and Cluster Dual here; no online account or chat claimed."); }
  else if (/holy water/.test(query.toLowerCase())) { openInfo("gallery"); setStatus("💧 Holy water — Shores of Sharon and Jordan, in every capsule. Be a light. Be saved."); }
  else if (/\b(claude|copilot|gemini|gpt|crew)\b/.test(query.toLowerCase())) { prefs.designTab = "crew"; save(); openInfo("design"); setStatus("🫡 Crew bench — gang persistent, honest crew state."); }
  else if (/\b(notebook|pen|journal|notes|write|draw|desk)\b/i.test(query)) { openInfo("notebook"); setStatus("📓 Notebook — pen, pages, Hebrew stamps, search. Kept on this device only."); }
  else if (officeSearch(query)) { enterOfficeZone(officeSearch(query)!); }
  else if (goldSearch(query)) { openInfo("gold"); setStatus("👑 Gold Alone ט — cinematic futuristic home game. Prep traps, ride the hoverboard, send green bad bots home righteous."); }
  else if (librarySearch(query)) { openInfo("library"); setStatus("💎 Library — grab a cartridge."); }
  else if (cartridgeSearch(query) && !/\btree\b/.test(query.toLowerCase())) { openInfo("cartridges"); setStatus("💎 Cartridge Manager — Slot 1 + Slot 2 independent ejection, clear cases shelved, Gold Alone beside Alef-Bet Journey."); }
  else if (treeSearch(query)) { prefs.designTab = "tree"; save(); openInfo("design"); setStatus("🌳 Pie OS Tree — Display, Cartridge and Save Managers, Game Runtime to Cohen Series, live status."); }
  else if (cohesiveSearch(query)) { openInfo("settings"); setCustomize(true); setStatus("🔒 Lock view and 📳 Haptics live in Customize → Options; 🎮 Pad and ⚓ Dock are in the gold dock."); }
  else if (hits.length) { if (hits[0].id === "design" && firstDuoSearch(query)) { prefs.designTab = "first"; save(); } openInfo(hits[0].id); }
});
$("search").addEventListener("blur", () => { searchExpanded = false; syncLayoutPose(); });
window.addEventListener("resize", syncLayoutPose);
window.visualViewport?.addEventListener("resize", syncLayoutPose);
window.addEventListener("orientationchange", () => requestAnimationFrame(syncLayoutPose));
window.matchMedia("(orientation: portrait)").addEventListener?.("change", () => requestAnimationFrame(syncLayoutPose));
$("search").addEventListener("focus", (e) => {
  searchExpanded = true; syncLayoutPose(); // typing gets the taller use pose
  const input = e.target as HTMLElement, scroller = input.closest<HTMLElement>(".screen");
  if (scroller) scroller.scrollTo({ top: Math.max(0, input.offsetTop - 70), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
/* Battery, honest: real level where the browser offers it. */
try {
  const nav = navigator as Navigator & { getBattery?: () => Promise<{ level: number; charging: boolean; addEventListener: (t: string, f: () => void) => void }> };
  void nav.getBattery?.().then((b) => {
    const show = () => { const el = document.getElementById("battery"); if (el) el.textContent = `🔋 ${Math.round(b.level * 100)}%${b.charging ? " ⚡" : ""}`; };
    show(); b.addEventListener("levelchange", show); b.addEventListener("chargingchange", show);
  }).catch(() => {});
} catch { /* battery is polish */ }
/* Gamepad + keyboard focus navigation (console control).
 * D-pad/stick moves focus, A opens, B back, LB/RB move focus,
 * Start Settings. Never steals typing. */
function focusables(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>("#device button, #device a[href], #device input, #device summary")]
    .filter((b) => !(b as HTMLButtonElement).disabled && b.getClientRects().length > 0 && !b.closest("[hidden]") && !b.closest("[inert]") && !b.closest("#laptop-keys"));
}
function moveFocus(dir: number) {
  const list = focusables(); if (!list.length) return;
  const i = list.indexOf(document.activeElement as HTMLElement);
  list[(i + dir + list.length) % list.length].focus();
}
let padPrev: boolean[] = [], padTimer = 0, padAxisAt = 0, padAxisDir = 0;
function pollPad() {
  if (rpgActiveWorld) return; // v4.8 one gamepad router: game owns pad in play
  if (handheldOn) return; // pad screen owns play; physical pad rests
  const pad = [...(navigator.getGamepads?.() ?? [])].find(Boolean);
  if (!pad) { window.clearInterval(padTimer); padTimer = 0; return; }
  const typing = (document.activeElement as HTMLElement | null)?.closest?.("input, textarea, select");
  const pressed = pad.buttons.map((b) => b.pressed);
  const edge = pressed.map((v, i) => v && !padPrev[i]);
  padPrev = pressed;
  const action = gamepadAction(edge);
  if (typing) { if (action === "back") (document.activeElement as HTMLElement).blur(); return; } // pad never steals typing
  const axv = stickVector(pad.axes[0] ?? 0, pad.axes[1] ?? 0); const axisX = axv.x, axisY = axv.y; // v4.8 OS pad deadzone
  if (action === "activate") (document.activeElement as HTMLButtonElement)?.click?.();
  else if (action === "back") { if (!$("customize").hidden) setCustomize(false); else openInfo("home"); }
  else if (action === "settings") setCustomize(true);
  else if (action === "next" || action === "right" || action === "down") moveFocus(1);
  else if (action === "prev" || action === "left" || action === "up") moveFocus(-1);
  else if (Math.abs(axisX) > 0.7 || Math.abs(axisY) > 0.7) {
    const dir = Math.abs(axisX) >= Math.abs(axisY) ? Math.sign(axisX) : Math.sign(axisY);
    const now = performance.now();
    if (dir !== padAxisDir || now - padAxisAt > 350) { padAxisDir = dir; padAxisAt = now; moveFocus(dir); }
  } else padAxisDir = 0;
}
window.addEventListener("gamepadconnected", (e) => {
  controllerStatus = `🎮 Controller connected: ${e.gamepad.id.slice(0, 48)} — D-pad moves, A opens, B back, LB/RB move, Start Settings.`;
  notice("🎮 Controller connected");
  if (!padTimer) padTimer = window.setInterval(pollPad, 120);
});
window.addEventListener("gamepaddisconnected", () => {
  controllerStatus = "Controller disconnected — touch and keyboard still work.";
  notice("🎮 Controller disconnected");
});
document.addEventListener("keydown", (e) => {
  const t = e.target as HTMLElement;
  if (t.closest("input, textarea, select")) return;
  if (currentApp === "gold" && (e.key.startsWith("Arrow") || e.key.toLowerCase() === "z")) {
    e.preventDefault();
    if (e.key.toLowerCase() === "z") { goldAct({ type: "zap" }); return; }
    const here = goldRoom(goldState?.player ?? "living");
    const d: Record<string,[number,number]> = { ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0] };
    const [dx, dy] = d[e.key];
    const target = GOLD_ROOMS.find((r) => r.col === here.col + dx * goldRide(goldState?.ride ?? prefs.goldRide).move && r.row === here.row + dy)
      ?? GOLD_ROOMS.find((r) => r.col === here.col + dx && r.row === here.row + dy);
    if (target) goldAct({ type: "move", room: target.id });
    return;
  }
  if (currentApp === "game" && e.key.startsWith("Arrow")) {
    e.preventDefault();
    const d: Record<string,[number,number]> = { ArrowUp:[0,-9], ArrowDown:[0,9], ArrowLeft:[-9,0], ArrowRight:[9,0] };
    const next = moveUniverse(universeState(), d[e.key][0], d[e.key][1]);
    Object.assign(prefs,{universeX:next.x,universeY:next.y,universeGlyphs:next.glyphs,universeScore:next.score,universeObjective:next.objective,universeLoops:next.loops});
    if (next.found) prefs.shekels += 5;
    save(); setStatus(`🛹 Near ${next.place}. ${UNIVERSE_OBJECTIVES[prefs.universeObjective]}.`); renderApp("game"); return;
  }
  if (e.key === "ArrowDown" || e.key === "ArrowRight") { if (t.tagName === "BUTTON") { e.preventDefault(); moveFocus(1); } }
  if (e.key === "ArrowUp" || e.key === "ArrowLeft") { if (t.tagName === "BUTTON") { e.preventDefault(); moveFocus(-1); } }
});

/* ---------- Hinge / fold / flip ---------- */
const device = $("device"), closedEl = $("closed"), backEl = $("back");
/* Overlays inert the screens beneath (keyboard/screen-reader safe). */
function syncOverlayInert() {
  // v0.5.1 clean flip: screens inert from flip start (never
  // focusable while turning/mirrored), back inert when front.
  const custOpen = !$("customize").hidden;
  const overlay = !closedEl.hidden || flipped || custOpen;
  document.querySelectorAll<HTMLElement>(".screen, #hinge")
    .forEach((el) => { el.inert = overlay; });
  // v1.7 gold outer edges stay live when closed: drag outward to open.
  document.querySelectorAll<HTMLElement>(".edge-fold")
    .forEach((el) => { el.inert = flipped || custOpen; });
  const bay = document.getElementById("inserted-cartridges"); if (bay) bay.inert = overlay || handheldOn;
  const sideSlots = document.getElementById("side-slots"); if (sideSlots) sideSlots.inert = overlay || handheldOn; // v0.8/v1.9 bay never acts behind overlays or Handheld
  const deck = document.getElementById("duo-deck"); if (deck) deck.inert = custOpen;
  const props = document.getElementById("desk-props"); if (props) props.inert = overlay || handheldOn;
  const keys = document.getElementById("laptop-keys"); if (keys) keys.inert = overlay || handheldOn;
  closedEl.inert = flipped || closedEl.hidden;
  backEl.inert = !flipped;
  backEl.setAttribute("aria-hidden", String(!flipped));
}
let hingeDeg = prefs.hingeDeg;
/* v1.7 holographic glitter: sheen vars follow turn + fold. */
function syncGlitter() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const g = glitterPose(prefs.deviceYaw, hingeDeg, prefs.holoGlitter, reduced);
  document.body.classList.toggle("holo-glitter", g.on);
  const r = document.documentElement.style;
  r.setProperty("--glitter-hue", `${g.hue}deg`);
  r.setProperty("--glitter-shift", `${g.shift}%`);
  r.setProperty("--glitter-opacity", String(g.opacity));
  const b = document.getElementById("opt-glitter");
  if (b) b.setAttribute("aria-pressed", String(g.on));
}
function applyHinge(deg: number, announce = true) {
  if (handheldOn && poseForceDepth === 0) { showGesture("🎮 Exit handheld first"); return; }
  if (poseBlocked("fold")) { ($("hinge-slider") as HTMLInputElement).value = String(hingeDeg); return; }
  hingeDeg = clampHinge(deg); prefs.hingeDeg = hingeDeg; save();
  device.dataset.hinge = String(Math.round(hingeDeg)); device.dataset.state = hingeState(hingeDeg);
  const fold = foldAngle(hingeDeg); // v0.4.1: fold you can SEE
  document.documentElement.style.setProperty("--fold", `${fold}deg`);
  const shell64 = foldShell64(hingeDeg, window.matchMedia("(prefers-reduced-motion: reduce)").matches); // v6.4 fold top shell
  document.documentElement.style.setProperty("--shell64", `${shell64.rotateXDeg}deg`);
  device.dataset.shell64 = shell64.state; syncGlitter(); syncDuo3D?.();
  if (!isLaptopMode(hingeDeg)) laptopPose = false;
  $("hinge-deg").textContent = `${Math.round(hingeDeg)}°`;
  const lapBtn = document.getElementById("btn-laptop");
  if (lapBtn) lapBtn.setAttribute("aria-pressed", String(isLaptopMode(hingeDeg)));
  ($("hinge-slider") as HTMLInputElement).value = String(hingeDeg);
  document.querySelectorAll<HTMLButtonElement>("#hinge-presets button")
    .forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.deg) === hingeDeg)));
  const state = hingeState(hingeDeg);
  const open = state !== "closed";
  closedEl.hidden = open; if (!open) { penReturn(" — closed"); setFlipped(false, false); $("customize").hidden = true; $("btn-customize").setAttribute("aria-expanded", "false"); } syncOverlayInert();
  $("btn-fold").textContent = open ? "Close" : "◐ Open";
  $("dock-fold").textContent = hingeDeg >= 70 ? "● Close" : "◐ Open"; // label = next action (ajar opens)
  $("dock-fold").setAttribute("aria-expanded", String(open));
  if (announce && !open) $("btn-unfold").focus();
  $("btn-fold").setAttribute("aria-expanded", String(open));
  syncOrientations(); syncFirstDuoBench?.();
  if (announce) setStatus(state === "open"
    ? `Hinge ${Math.round(hingeDeg)}° — Pie Duo open, Pie OS on the screens. Rotate it, it stays yours.`
    : state === "ajar"
      ? `Hinge ${Math.round(hingeDeg)}° — ajar, peek inside. Keep opening, Pie OS is waking.`
      : "Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.");
}
const toggleFold = () => {
  if (handheldOn) { showGesture("🎮 Exit handheld first"); setStatus("Handheld sideways — Exit handheld on the pad screen, then fold Pie Duo."); return; }
  if (poseBlocked("fold")) return;
  if (flipped) { showGesture("↻ Flip back first — gold dock"); setStatus("Pie Duo is flipped — tap ↻ Flip in the gold dock, then open or close."); return; }
  buzz([10, 30, 10]); applyHinge(hingeDeg >= 70 ? 0 : 174);
  showGesture(hingeDeg >= 70 ? `🥧 Pie Duo open ${Math.round(hingeDeg)}°` : "🥧 Pie Duo closed — tap ◐ Open"); };
$("btn-fold").addEventListener("click", toggleFold);
$("dock-fold").addEventListener("click", toggleFold); // v0.4.1 always-visible dock
$("btn-unfold").addEventListener("click", () => applyHinge(174));
/* v0.5 real 3D flip: #duo-body turns over (screens+hinge), dock and
 * toast stay readable on the Duo, back is the translucent shell in
 * Cohen's colour with the gold cross emblem. Session-only: reopen
 * always lands on the screens, never stuck flipped. */
let flipped = false, flipTimer = 0;
function setFlipped(on: boolean, announce = true) {
  if (announce && handheldOn && on !== flipped) { showGesture("🎮 Exit handheld first"); setStatus("Handheld sideways — Exit handheld, then flip Pie Duo to its clear back."); return; }
  if (announce && on !== flipped && poseBlocked("flip")) return;
  if (on && hingeState(hingeDeg) === "closed") { setStatus("Pie Duo is closed — open it first, then flip."); return; }
  if (on) penReturn(" — flipped");
  // v0.5.1 flip clean smooth: back always rendered pre-rotated,
  // backface-hidden — no hidden swap, no blank gap, no mirrored
  // screens, one no-overshoot easing in CSS. Session-only.
  if (on && !$("customize").hidden) { $("customize").hidden = true; $("btn-customize").setAttribute("aria-expanded", "false"); }
  const focusWasInside = !!(document.activeElement as HTMLElement | null)?.closest?.(".screen, #back");
  flipped = on;
  device.classList.toggle("flipped", on); syncDuo3D?.();
  device.classList.add("flipping");
  device.dataset.flipped = String(on);
  window.clearTimeout(flipTimer);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  backEl.hidden = false; // always rendered, backface does the work
  syncOverlayInert();
  syncLayoutPose();
  flipTimer = window.setTimeout(() => {
    device.classList.remove("flipping"); syncOverlayInert();
    if (focusWasInside) { if (flipped) $("btn-flip-back").focus(); else $("dock-flip").focus(); }
  }, reduced || !announce ? 0 : 660);
  $("dock-flip").setAttribute("aria-pressed", String(on));
  $("btn-flip").setAttribute("aria-pressed", String(on));
  const c = shellColor(prefs.shell);
  $("back-color").textContent = `${c.name} translucent shell · Pie OS rests on the other side`;
  syncOverlayInert();
  if (announce) {
    proofGesture("flip");
    buzz([10, 30, 10]);
    showGesture(on ? "↻ Flipped — clear back, cross emblem" : "↻ Screens to you — Pie OS live");
    setStatus(on ? `Pie Duo flipped over — ${c.name} translucent back, gold cross emblem. Tap ↻ Flip in the gold dock for the screens.`
      : "Screens to you — Pie OS live on both screens.");
  }
}
const toggleFlip = () => setFlipped(!flipped);
$("btn-flip").addEventListener("click", toggleFlip);
$("dock-flip").addEventListener("click", toggleFlip);
document.querySelectorAll<HTMLButtonElement>("[data-desk-prop]").forEach((b) => b.addEventListener("click", () => { const d = DESK_PROPS.find((x) => x.id === b.dataset.deskProp); if (d) openDeskProp(d.id); }));
$("btn-flip-back").addEventListener("click", () => setFlipped(false));
/* ---------- Gestures happen real (v0.3.1) ----------
 * Screens are touch-action:none (CSS) so the browser cannot steal
 * two-finger pinch/twist for page zoom or scroll-cancel them.
 * One finger: vertical = Pie OS scroll (manual), horizontal =
 * room flick (when on). Two fingers: pinch zoom/fold + twist
 * rotate. Taps stay Pie OS; drags/gestures suppress the click so
 * a tile never fires by accident. Typing/sliders are excluded. */
let suppressClickUntil = 0;
device.addEventListener("click", (e) => {
  if (e.detail > 0 && performance.now() < suppressClickUntil) {
    e.preventDefault(); e.stopPropagation();
  }
}, true);
const isFormControl = (t: EventTarget | null) =>
  t instanceof HTMLElement && Boolean(t.closest("input, textarea, select"));

const hingeEl = $("hinge");
let hingeDrag: { id: number; x: number; y: number; lastX: number; lastY: number; lastT: number; velY: number;
  deg: number; yaw: number; moved: number; axis: "fold" | "rotate" | null } | null = null;
hingeEl.addEventListener("pointerdown", (e) => {
  if (hingeDrag) return; // second finger never steals the hinge
  hingeDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY,
    lastT: performance.now(), velY: 0, deg: hingeDeg, yaw: prefs.deviceYaw, moved: 0, axis: null };
  try { hingeEl.setPointerCapture(e.pointerId); } catch { /* mouse */ }
});
hingeEl.addEventListener("pointermove", (e) => {
  if (!hingeDrag || e.pointerId !== hingeDrag.id) return;
  const dx = e.clientX - hingeDrag.x, dy = e.clientY - hingeDrag.y;
  hingeDrag.moved = Math.max(hingeDrag.moved, Math.hypot(dx, dy));
  const now = performance.now(), dt = Math.max(1, now - hingeDrag.lastT);
  hingeDrag.velY = (e.clientY - hingeDrag.lastY) / dt;
  hingeDrag.lastX = e.clientX; hingeDrag.lastY = e.clientY; hingeDrag.lastT = now;
  if (!prefs.gestures.hingeSwipe || hingeDrag.moved <= 6) return;
  if (hingeDrag.moved < 14 && !hingeDrag.axis) return; // axis decided with real travel
  hingeDrag.axis ??= Math.abs(dx) > Math.abs(dy) * 1.4 ? "rotate" : "fold";
  suppressClickUntil = now + 400;
  device.classList.add("gesturing");
  const pro = prefs.gestureMode === "pro";
  if (hingeDrag.axis === "rotate") { applyRotate(hingeDrag.yaw + dx * (pro ? 0.34 : 0.26), prefs.devicePitch, false); showGesture(`⟳ Turning ${Math.round(prefs.deviceYaw)}°`); }
  else { applyHinge(hingeDrag.deg - dy * (pro ? 1.15 : 0.9), false); showGesture(`🥧 Hinge ${Math.round(hingeDeg)}°`); }
});
const endHingeDrag = (e?: PointerEvent) => {
  if (e && hingeDrag && e.pointerId !== hingeDrag.id) return;
  device.classList.remove("gesturing");
  if (!hingeDrag) return;
  const drag = hingeDrag; hingeDrag = null;
  if (drag.moved <= 6) { // plain tap: open if shut, never close by accident
    if (hingeDeg < 70) applyHinge(174);
    else { showGesture("✋ Tap ● Close in the gold dock, or drag hinge down"); setStatus("Pie Duo stays open — tap ● Close in the gold dock at the bottom, or drag the gold hinge down to close, up to open, sideways to rotate."); }
    return;
  }
  if (!prefs.gestures.hingeSwipe) return; // swipe off: no snap, no toggle, nothing stolen
  if (drag.axis === "fold" && proofNetChange(drag.deg, snapHinge(hingeDeg, 0), 12)) proofGesture("hinge"); // net change only
  buzz();
  if (drag.axis === "rotate") applyRotate(prefs.deviceYaw, prefs.devicePitch);
  else applyHinge(snapHinge(hingeDeg, performance.now() - drag.lastT > 80 ? 0 : -drag.velY));
  showGesture(`🥧 Hinge ${Math.round(hingeDeg)}° · turned ${Math.round(prefs.deviceYaw)}°`);
};
hingeEl.addEventListener("pointerup", endHingeDrag);
hingeEl.addEventListener("pointercancel", () => { const d = hingeDrag; hingeDrag = null; device.classList.remove("gesturing"); if (d && d.moved > 6 && prefs.gestures.hingeSwipe) applyHinge(snapHinge(hingeDeg, 0), false); }); // cancel never taps, never strands
hingeEl.addEventListener("lostpointercapture", () => { hingeDrag = null; device.classList.remove("gesturing"); });
hingeEl.addEventListener("click", (e) => {
  if (e.detail === 0) applyHinge(hingeDeg >= 70 ? 0 : 174); // keyboard Enter/Space: hinge is a button
});
hingeEl.addEventListener("keydown", (e) => { e.stopPropagation();
  if (e.key === "ArrowUp") { e.preventDefault(); applyHinge(hingeDeg + 17); }
  if (e.key === "ArrowDown") { e.preventDefault(); applyHinge(hingeDeg - 17); }
  if (e.key === "ArrowLeft") { e.preventDefault(); applyRotate(prefs.deviceYaw - 8, prefs.devicePitch); }
  if (e.key === "ArrowRight") { e.preventDefault(); applyRotate(prefs.deviceYaw + 8, prefs.devicePitch); }
});
/* v1.6 outer-edge fold (Claude desk instruction, now real):
 * drag either gold outer edge inward to fold, outward to open.
 * Horizontal travel only — vertical scroll at the edge can
 * never close the Duo. Tap only teaches; it never toggles.
 * Inert while closed/flipped/Customize (syncOverlayInert). */
document.querySelectorAll<HTMLButtonElement>(".edge-fold").forEach((edge) => {
  const side = edge.dataset.edge === "right" ? "right" : "left";
  let drag: { id: number; x: number; y: number; deg: number; moved: number; lastX: number; lastT: number; vel: number } | null = null;
  edge.addEventListener("pointerdown", (e) => {
    if (drag) return; // second finger never steals the edge
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, deg: hingeDeg, moved: 0, lastX: e.clientX, lastT: performance.now(), vel: 0 };
    try { edge.setPointerCapture(e.pointerId); } catch { /* mouse */ }
  });
  edge.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dy) > 24 && Math.abs(dy) > Math.abs(dx) * 2) return; // vertical scroll at edge never folds/teaches
    const now = performance.now(); drag.vel = (e.clientX - drag.lastX) / Math.max(1, now - drag.lastT);
    drag.lastX = e.clientX; drag.lastT = now;
    drag.moved = Math.max(drag.moved, Math.abs(dx));
    if (!prefs.gestures.hingeSwipe || drag.moved <= 6) return;
    suppressClickUntil = performance.now() + 400;
    device.classList.add("gesturing");
    applyHinge(edgeFoldDeg(drag.deg, side, dx), false);
    showGesture(`🥧 Edge fold ${Math.round(hingeDeg)}°`);
  });
  const endEdge = (e?: PointerEvent) => {
    if (e && drag && e.pointerId !== drag.id) return;
    device.classList.remove("gesturing");
    if (!drag) return;
    const moved = drag.moved, startDeg = drag.deg, vel = performance.now() - drag.lastT > 80 ? 0 : (side === "left" ? -drag.vel : drag.vel); drag = null;
    if (moved <= 6) { // tap teaches, never toggles
      showGesture("🥧 Drag the gold edge inward to fold");
      setStatus("Gold outer edge — drag it inward to fold Pie Duo, outward to open. Tap never closes it by accident.");
      return;
    }
    if (!prefs.gestures.hingeSwipe) return;
    if (proofNetChange(startDeg, snapHinge(hingeDeg, vel), 12)) proofGesture("edge"); buzzKind("foldSnap");
    applyHinge(snapHinge(hingeDeg, vel));
    showGesture(`🥧 Edge fold ${Math.round(hingeDeg)}° · Pie OS on both screens`);
  };
  edge.addEventListener("pointerup", endEdge);
  edge.addEventListener("pointercancel", () => { const d = drag; drag = null; device.classList.remove("gesturing"); if (d && d.moved > 6 && prefs.gestures.hingeSwipe) applyHinge(snapHinge(hingeDeg, 0), false); }); // cancel never taps, never strands
  edge.addEventListener("lostpointercapture", () => { drag = null; device.classList.remove("gesturing"); });
  edge.addEventListener("click", (e) => { if (e.detail === 0) { applyHinge(hingeDeg + 17); showGesture(`🥧 Edge open ${Math.round(hingeDeg)}°`); } }); // keyboard Enter/Space opens a step
  edge.addEventListener("keydown", (e) => { e.stopPropagation();
    const openKey = side === "left" ? "ArrowLeft" : "ArrowRight"; // outward opens, inward folds — spatial
    if (e.key === "ArrowUp" || e.key === openKey) { e.preventDefault(); applyHinge(hingeDeg + 17); }
    if (e.key === "ArrowDown" || (e.key.startsWith("Arrow") && e.key !== openKey && e.key !== "ArrowUp")) { e.preventDefault(); applyHinge(hingeDeg - 17); }
  });
});

/* Screen pointers: one-finger scroll/room, two-finger pinch/twist. */
interface ScreenPointer { x: number; y: number; startX: number; startY: number;
  lastX: number; lastY: number; lastT: number; velX: number;
  axis: "scroll" | "room" | null; scroller: HTMLElement | null; form: boolean }
const pointers = new Map<number, ScreenPointer>();
let pinchDist = 0, pinchAngle = 0, deviceScale = 1, viewScale = 1, twoFinger = false, twistResidual = 0;
let pinchStartScale = 1, twistStartYaw = 0, twistTotal = 0;
let twoFingerMode: "pinch" | "twist" | null = null, baseDist = 0, baseAngle = 0; // v4.3 pinch/twist lock // v1.9 twist far = sideways Handheld // v1.7 phone check: net change only, wiggle never proves
const applyDeviceScale = () => { deviceScale = clampDeviceScale(deviceScale); prefs.deviceScale = deviceScale;
  const eff = effectiveScale(device.dataset.layout, viewScale, deviceScale);
  document.documentElement.style.setProperty("--device-scale", String(eff.scale));
  document.documentElement.style.setProperty("--deck-counter", String(eff.deckCounter)); // dock taps stay real in Space peek
  device.dataset.scale = String(Math.round(deviceScale * 100)); syncDuo3D?.(); }; // v3.2 pinch visibly sizes held Duo
const pinchBaseline = () => {
  const [a, b] = [...pointers.values()];
  pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
  pinchAngle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
  baseDist = pinchDist; baseAngle = pinchAngle; twoFingerMode = null;
};
window.addEventListener("pointerdown", (e) => {
  const t = e.target as HTMLElement;
  const zone = t.closest(".edge-fold") ? "edge" : t === hingeEl ? "hinge" : t.closest("#closed") ? "closed" : t.closest("#back") ? "back"
    : t.closest("#grab-handle") ? "handle" : t.closest("#control-dock") ? "dock"
    : t.closest("#inserted-cartridges") ? "cartBay" : t.closest("#cartridge-shelf, #hold-shelf") ? "cartShelf" : t.closest(".hold-edge") ? "edge"
    : t.closest(".notebook-page, .notebook-wrap") ? "notebook" : t.closest("#pie-pen") ? "pen"
    : t.closest(".rpg-stage") ? "handheldPad" : t.closest(".first-duo-stage") ? "bench" : t.closest("#handheld-pad") ? "handheldPad" : t.closest("#customize") ? "customize"
    : isFormControl(t) ? "form" : "screen";
  if (inputAction(zone) !== "pie-os" && inputAction(zone) !== "scroll") return; // strict UI vs camera separation
  const scroller = t.closest<HTMLElement>("#info-panel, #universe-left, #book-left, .screen, #customize"); /* v3.7 review: innermost scroller actually scrolls */
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY,
    lastX: e.clientX, lastY: e.clientY, lastT: performance.now(), velX: 0,
    axis: null, scroller, form: isFormControl(t) });
  const [first] = [...pointers.values()];
  if (pointers.size === 2 && prefs.viewLock && !t.closest("#customize")) poseBlocked("zoom");
  if (pointers.size === 2 && !prefs.viewLock && !t.closest("#customize") && !isFormControl(t) && !first.form
      && (prefs.gestures.pinch || prefs.gestures.twist)) {
    twoFinger = true; twistResidual = 0; twistTotal = 0; pinchStartScale = deviceScale; twistStartYaw = prefs.deviceYaw; pinchBaseline();
    device.classList.add("gesturing");
    suppressClickUntil = performance.now() + 600;
    showGesture("🤏 Pinch bigger/smaller · twist to turn");
  }
});
window.addEventListener("pointermove", (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const now = performance.now(), dt = Math.max(1, now - p.lastT);
  const stepX = e.clientX - p.x, stepY = e.clientY - p.y;
  p.velX = stepX / dt;
  p.x = e.clientX; p.y = e.clientY; p.lastX = e.clientX; p.lastY = e.clientY; p.lastT = now;
  if (twoFinger && pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    if (pinchDist > 0) {
      const pro = prefs.gestureMode === "pro";
      /* v4.3 lock: whichever crosses first owns both fingers. */
      twoFingerMode = pinchTwistLock(baseDist > 0 ? dist / baseDist : 1,
        twistDelta(baseAngle, angle), twoFingerMode);
      if (prefs.gestures.twist && twoFingerMode === "twist") {
        const td = twistDelta(pinchAngle, angle);
        twistTotal += td; // v1.9 far twist turns sideways
        document.documentElement.style.setProperty("--device-roll",
          `${Math.max(-16, Math.min(16, twistTotal * 0.28))}deg`); // roll preview, seen happening
        twistResidual += td; // slow twist accumulates, never discarded
        if (Math.abs(twistResidual) > 0.3) {
          applyRotate(prefs.deviceYaw + twistResidual * (pro ? 1.6 : 1.15), prefs.devicePitch, false);
          twistResidual = 0;
          showGesture(`⟳ Turning ${Math.round(prefs.deviceYaw)}°`);
        }
      }
      if (prefs.gestures.pinch && twoFingerMode === "pinch" && dist > 0) {
        deviceScale = pinchScale(deviceScale, dist / pinchDist, typeof lookView !== "undefined" && lookView === "duo3d" ? 1.15 : effectiveScale(device.dataset.layout, viewScale, deviceScale).pinchMax); // v3.2 pinch scales the held Duo; Fill screens never clip dock
        applyDeviceScale();
        showGesture(`🤏 Pie Duo ${Math.round(deviceScale * 100)}%`); // pinch = size only, never folds by accident
      }
    }
    pinchDist = dist; pinchAngle = angle;
    suppressClickUntil = now + 600;
    return;
  }
  if (pointers.size !== 1 || p.form || !p.scroller) return;
  const inCustomize = p.scroller?.id === "customize";
  const wasLocked = p.axis !== null;
  p.axis ??= inCustomize ? (Math.hypot(e.clientX - p.startX, e.clientY - p.startY) >= 10 ? "scroll" : null)
    : gestureAxis(e.clientX - p.startX, e.clientY - p.startY);
  if (!p.axis) return;
  suppressClickUntil = now + 140; // only the drag-end click, next tap is free
  if (p.axis === "scroll") {
    if (p.scroller) p.scroller.scrollTop -= wasLocked ? stepY : e.clientY - p.startY;
  } else {
    /* v4.3 canon: screens never orbit on touch. A sideways
     * screen swipe stays Pie OS scroll; drag the space
     * around the Duo (or Views) to look around the room. */
    if (p.scroller) p.scroller.scrollTop -= wasLocked ? stepY : e.clientY - p.startY;
    if (!wasLocked) showGesture("🥧 Screens are Pie OS — drag the space to look around");
  }
});
const endPointer = (e: PointerEvent) => {
  const p = pointers.get(e.pointerId);
  pointers.delete(e.pointerId);
  if (twoFinger && pointers.size === 2) { pinchBaseline(); twistResidual = 0; return; } // third finger lifted
  if (twoFinger && pointers.size < 2) {
    const endedMode = twoFingerMode; // v4.6 capture before clearing — twist was dead
    twoFinger = false; pinchDist = 0; twoFingerMode = null; device.classList.remove("gesturing");
    document.documentElement.style.setProperty("--device-roll", "0deg");
    const sideways = prefs.gestures.twist && endedMode === "twist" ? twistSideways(twistTotal, handheldOn) : "rotate";
    if (sideways === "enter") enterHandheld(twistStartYaw);
    else if (sideways === "exit") exitHandheld();
    suppressClickUntil = performance.now() + 400;
    if (proofNetChange(pinchStartScale, deviceScale, 0.04)) proofGesture("pinch");
    if (proofNetChange(twistStartYaw, prefs.deviceYaw, 4)) proofGesture("twist");
    if (prefs.gestures.pinch || prefs.gestures.twist) {
      buzz();
      setStatus(`Pinch/twist done — Pie Duo ${Math.round(deviceScale * 100)}% size, hinge ${Math.round(hingeDeg)}°, rotated ${Math.round(prefs.deviceYaw)}°. Pie OS live on both screens.`);
    }
    // Remaining finger starts fresh: no jump, no stolen tap.
    pointers.forEach((q) => { q.startX = q.x; q.startY = q.y; q.axis = null; });
    return;
  }
  if (p?.axis) suppressClickUntil = performance.now() + 350; // hold-then-release never taps tile
  /* v4.3 no room flick from screens — space drag glides. */
};
window.addEventListener("pointerup", endPointer);
window.addEventListener("pointercancel", (e) => { // cancel never taps, glides, or proves
  pointers.delete(e.pointerId);
  if (pointers.size < 2) { twoFinger = false; pinchDist = 0; twistTotal = 0; twoFingerMode = null;
    document.documentElement.style.setProperty("--device-roll", "0deg"); device.classList.remove("gesturing"); }
  pointers.forEach((q) => { q.startX = q.x; q.startY = q.y; q.axis = null; });
});
const clearGestures = () => {
  pointers.clear(); twoFinger = false; pinchDist = 0; hingeDrag = null; twistTotal = 0; twoFingerMode = null;
  document.documentElement.style.setProperty("--device-roll", "0deg");
  document.querySelectorAll(".cart-ghost").forEach((g) => g.remove());
  document.getElementById("inserted-cartridges")?.classList.remove("drag-near", "drag-out");
  hhHeld.clear(); hhJump = false;
  device.classList.remove("gesturing");
};
window.addEventListener("blur", clearGestures);
window.addEventListener("pagehide", () => { clearGestures(); try { window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch { /* private */ } });
window.addEventListener("pageshow", clearGestures);

/* ---------- v0.3 rotate Pie Duo + gesture options + cartridges ---------- */
let customizePoseTouched = false;
function applyRotate(yaw: number, pitch: number, announce = true) {
  if (handheldOn && poseForceDepth === 0) { showGesture("🎮 Exit handheld first"); return; }
  if (poseBlocked("rotate")) { ($("rotate-slider") as HTMLInputElement).value = String(prefs.deviceYaw); ($("tilt-slider") as HTMLInputElement).value = String(prefs.devicePitch); return; }
  if (!$("customize").hidden) customizePoseTouched = true; // user changed pose inside Customize: keep it
  prefs.deviceYaw = clampRotate(yaw); prefs.devicePitch = clampPitch(pitch); save();
  device.dataset.yaw = String(Math.round(prefs.deviceYaw)); device.dataset.pitch = String(Math.round(prefs.devicePitch));
  const r = document.documentElement.style;
  r.setProperty("--device-yaw", `${prefs.deviceYaw}deg`);
  r.setProperty("--device-pitch", `${prefs.devicePitch}deg`); syncGlitter(); syncDuo3D?.();
  $("rotate-deg").textContent = `${Math.round(prefs.deviceYaw)}°`;
  $("tilt-deg").textContent = `${Math.round(prefs.devicePitch)}°`;
  ($("rotate-slider") as HTMLInputElement).value = String(prefs.deviceYaw);
  ($("tilt-slider") as HTMLInputElement).value = String(prefs.devicePitch);
  document.querySelectorAll<HTMLButtonElement>("#rotate-presets button")
    .forEach((b) => b.setAttribute("aria-pressed",
      String(Number(b.dataset.yaw) === prefs.deviceYaw && Number(b.dataset.pitch) === prefs.devicePitch)));
  if (announce) setStatus(prefs.deviceYaw === 0 && prefs.devicePitch === 0
    ? "Pie Duo front — both screens to you, Pie OS live."
    : `Pie Duo rotated ${Math.round(prefs.deviceYaw)}°, tilt ${Math.round(prefs.devicePitch)}° — pick it up, OS stays on its screens.`);
}
function funSpin() {
  if (poseBlocked("rotate")) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { applyRotate(0, 0); setStatus("Fun spin rests under Reduced Motion — Pie Duo front, calm."); return; }
  device.classList.add("spinning");
  document.documentElement.style.setProperty("--device-yaw", `${prefs.deviceYaw + 360}deg`);
  buzz([10, 40, 10, 40, 18]); chime(); sparkles();
  setStatus("⟳ Fun spin — Pie Duo turns in your hands and lands back with Pie OS live.");
  window.setTimeout(() => { device.classList.remove("spinning"); applyRotate(prefs.deviceYaw, prefs.devicePitch, false); }, 1150);
}
const rotateStep = () => {
  const stops = [-24, 0, 24];
  const next = stops.find((s) => s > prefs.deviceYaw + 1) ?? -24;
  buzz(); applyRotate(next, prefs.devicePitch);
  showGesture(`⟳ Turning ${Math.round(prefs.deviceYaw)}° — hold ✋ Drag to turn your way`);
};
$("btn-rotate").addEventListener("click", rotateStep);
$("dock-rotate").addEventListener("click", rotateStep); // v0.4.1 dock
/* v0.3.2 gold grab handle: the obvious one-finger gesture.
 * Hold and move = turn + tilt Pie Duo, seen live. Tap = turn a
 * step. Works even in Buttons only as a tap button. */
{
  const handle = $("grab-handle");
  let drag: { id: number; x: number; y: number; yaw: number; pitch: number; moved: number } | null = null;
  handle.addEventListener("pointerdown", (e) => {
    if (drag) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: prefs.deviceYaw, pitch: prefs.devicePitch, moved: 0 };
    try { handle.setPointerCapture(e.pointerId); } catch { /* mouse */ }
    showGesture("✋ Move your finger — Pie Duo turns");
  });
  handle.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    if (drag.moved <= 5) return;
    if (!prefs.gestures.hingeSwipe) { showGesture("Drag is off — Customize → Gesture options"); return; }
    suppressClickUntil = performance.now() + 300;
    device.classList.add("gesturing");
    const r = dragRotate(drag.yaw, drag.pitch, dx, dy);
    applyRotate(r.yaw, r.pitch, false);
    showGesture(`✋ Turning ${Math.round(prefs.deviceYaw)}° · tilt ${Math.round(prefs.devicePitch)}°`);
  });
  const endHandle = (e?: PointerEvent) => {
    if (e && drag && e.pointerId !== drag.id) return;
    device.classList.remove("gesturing");
    if (!drag) return;
    const moved = drag.moved, startYaw = drag.yaw, startPitch = drag.pitch; drag = null;
    if (moved <= 5) { // tap: turn a step, always works
      buzz(); rotateStep();
      showGesture(`⟳ Turning ${Math.round(prefs.deviceYaw)}° — hold and drag to turn your way`);
    } else { if (prefs.gestures.hingeSwipe && (proofNetChange(startYaw, prefs.deviceYaw, 6) || proofNetChange(startPitch, prefs.devicePitch, 4))) proofGesture("drag"); buzz(); applyRotate(prefs.deviceYaw, prefs.devicePitch); }
  };
  handle.addEventListener("pointerup", endHandle);
  handle.addEventListener("pointercancel", () => { drag = null; device.classList.remove("gesturing"); }); // cancel never taps
  handle.addEventListener("lostpointercapture", () => { drag = null; device.classList.remove("gesturing"); });
  device.addEventListener("contextmenu", (e) => e.preventDefault()); // long-press never callouts over play
  hingeEl.addEventListener("contextmenu", (e) => e.preventDefault());
  handle.addEventListener("click", (e) => { // keyboard Enter/Space
    if (e.detail === 0) { buzz(); rotateStep(); }
  });
}
$("btn-open").addEventListener("click", () => { buzz([10, 30, 10]); applyHinge(174); setCustomize(false); });
$("btn-close").addEventListener("click", () => { buzz([10, 30, 10]); applyHinge(0); });
$("btn-spin").addEventListener("click", funSpin);
/* v0.5.1 laptop mode: wide screens tilted up on the deck,
 * hinge 105 laptop angle, both Pie OS screens live — honest
 * pose with a real keyboard deck typing into Pie OS search
 * or the Bible journal. Derived from hinge, no extra pref. */
function applyLaptopMode() {
  if (typeof lookView !== "undefined" && lookView === "duo3d") exitDuo3D(); // keys never float over hero 3D
  if (handheldOn) { showGesture("🎮 Exit handheld first"); return; }
  if (poseBlocked("fold")) return;
  if (flipped) setFlipped(false, false);
  $("customize").hidden = true; $("btn-customize").setAttribute("aria-expanded", "false");
  if (prefs.screenSize !== "wide") applyScreenSize("wide", false);
  laptopPose = true;
  applyHinge(105, false);
  laptopPose = true; // applyHinge keeps band; pose after for clarity
  applyRotate(0, -9, false);
  viewScale = 1; applyDeviceScale();
  syncLayoutPose(); syncOverlayInert();
  buzz([10, 30, 10]); chime();
  showGesture("💻 Laptop mode — keyboard deck types into search");
  setStatus("Laptop mode — hinge 105°, wide Pie OS screens tilted up, keyboard deck below types into Pie OS search. Both screens live. Home or Flat returns.");
}
$("btn-laptop").addEventListener("click", applyLaptopMode);
/* v2.5 laptop keyboard deck (Cohen Like These): real keys on
 * the Pie Duo deck in Laptop posture, typing into Pie OS
 * search. Enter opens the first match like the search box. */
function syncLaptopKeys() {
  const el = document.getElementById("laptop-keys");
  if (el) el.hidden = !laptopPose || handheldOn;
  syncLaptopMirror();
}
function syncLaptopMirror() {
  const m = document.getElementById("laptop-mirror");
  if (!m) return;
  if (laptopTarget === "journal") {
    const tail = prefs.bibleNote.slice(-42);
    m.textContent = `📖 Journal: ${tail || "type your study note"}▌`;
  } else {
    const input = document.getElementById("search") as HTMLInputElement | null;
    const q = input?.value ?? "";
    const hits = q.trim() ? searchApps(q.trim()) : [];
    m.textContent = `⌕ ${q || "type to search Pie OS"}▌${q.trim() ? hits.length ? ` · Enter opens ${hits[0].label}` : " · no match yet" : ""}`;
  }
  document.querySelectorAll<HTMLButtonElement>("#laptop-keys [data-laptop-target]")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.laptopTarget === laptopTarget)));
}
{
  const head = document.createElement("div"); head.className = "laptop-key-head";
  const mirror = document.createElement("span"); mirror.id = "laptop-mirror"; mirror.setAttribute("aria-live", "polite");
  head.append(mirror);
  (["search", "journal"] as const).forEach((t) => {
    const b = document.createElement("button"); b.type = "button"; b.tabIndex = -1;
    b.dataset.laptopTarget = t; b.textContent = t === "search" ? "⌕ Search" : "📖 Journal";
    b.setAttribute("aria-label", t === "search" ? "Keyboard types into Pie OS search" : "Keyboard types into your Bible study journal, saved on this device");
    b.addEventListener("click", () => {
      laptopTarget = t; buzzKind("tap");
      if (t === "journal" && currentApp !== "bible") { openInfo("bible"); laptopPose = true; syncLayoutPose(); }
      syncLaptopMirror();
      setStatus(t === "journal" ? "📖 Keyboard deck types into your Bible study journal — saved on this device, Enter is a new line." : "⌕ Keyboard deck types into Pie OS search — Enter opens the first match.");
    });
    head.append(b);
  });
  document.getElementById("laptop-keys")?.append(head);
}
LAPTOP_KEYS.forEach((row) => {
  const r = document.createElement("div"); r.className = "laptop-key-row";
  row.forEach((k) => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = k; b.tabIndex = -1;
    b.className = k.length > 1 ? "laptop-key wide" : "laptop-key";
    b.setAttribute("aria-label", k === "⌫" ? "Backspace — delete last letter" : k === "Space" ? "Space" : k === "Clear" ? "Clear" : k.startsWith("Enter") ? "Enter" : `Type ${k}`);
    b.addEventListener("click", () => {
      buzzKind("tap");
      if (laptopTarget === "journal") {
        const step = laptopKey(prefs.bibleNote, k, 500);
        prefs.bibleNote = step.enter ? (prefs.bibleNote + "\n").slice(0, 500) : step.value;
        save();
        const note = document.querySelector<HTMLTextAreaElement>("#info-extra textarea");
        if (note) note.value = prefs.bibleNote;
        syncLaptopMirror();
        return;
      }
      const input = $("search") as unknown as HTMLInputElement;
      const step = laptopKey(input.value, k);
      input.value = step.value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      syncLaptopMirror();
      if (step.enter) input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    });
    r.append(b);
  });
  document.getElementById("laptop-keys")?.append(r);
});
syncLaptopKeys();
$("rotate-hint").addEventListener("click", () => { rotateHintDismissed = true; syncLayoutPose(); });
const zoomBy = (f: number) => {
  if (poseBlocked("zoom")) return;
  deviceScale = pinchScale(deviceScale, f, effectiveScale(device.dataset.layout, viewScale, deviceScale).pinchMax); applyDeviceScale(); buzz(); showGesture(`🤏 Pie Duo ${Math.round(deviceScale * 100)}%`);
  setStatus(`Pie Duo ${Math.round(deviceScale * 100)}% size — pinch does this too, buttons always work.`);
};
$("btn-zoom-in").addEventListener("click", () => zoomBy(1.14));
$("btn-zoom-out").addEventListener("click", () => zoomBy(0.88));
ROTATE_PRESETS.forEach((r) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = r.label;
  b.dataset.yaw = String(r.yaw); b.dataset.pitch = String(r.pitch);
  b.setAttribute("aria-label", `${r.label} — rotate ${r.yaw} degrees, tilt ${r.pitch} degrees`);
  b.addEventListener("click", () => { buzz(); applyRotate(r.yaw, r.pitch); });
  $("rotate-presets").append(b);
});
$("rotate-slider").addEventListener("input", (e) => { device.classList.add("gesturing"); applyRotate(Number((e.target as HTMLInputElement).value), prefs.devicePitch, false); });
$("rotate-slider").addEventListener("change", () => device.classList.remove("gesturing"));
$("tilt-slider").addEventListener("input", (e) => { device.classList.add("gesturing"); applyRotate(prefs.deviceYaw, Number((e.target as HTMLInputElement).value), false); });
$("tilt-slider").addEventListener("change", () => device.classList.remove("gesturing"));

function applyGestureMode(id: string, announce = true) {
  const m = gestureMode(id); prefs.gestureMode = m.id;
  prefs.gestures = sanitizeGestures(null, m.id); save(); syncGestureUi();
  if (announce) setStatus(`${m.name} gestures — ${m.plain}. Screen taps always belong to Pie OS.`);
}
function syncGestureUi() {
  document.querySelectorAll<HTMLButtonElement>("#gesture-modes button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === prefs.gestureMode)));
  document.querySelectorAll<HTMLButtonElement>("#gesture-toggles button")
    .forEach((b) => b.setAttribute("aria-pressed", String(prefs.gestures[b.dataset.gesture as GestureId])));
  // Guide tells the truth live: On/Off per gesture, your hands now.
  document.querySelectorAll<HTMLElement>("[data-guide-gesture]").forEach((row) => {
    const g = GESTURES.find((x) => x.id === row.dataset.guideGesture);
    if (!g) return;
    const on = prefs.gestures[g.id];
    const badge = row.querySelector(".guide-state");
    if (badge) badge.textContent = on ? "On" : "Off";
    row.classList.toggle("guide-off", !on);
  });
  document.querySelectorAll<HTMLElement>("[data-guide-mode]").forEach((row) => {
    const m = GESTURE_MODES.find((x) => x.id === row.dataset.guideMode);
    if (!m) return;
    const current = prefs.gestureMode === m.id;
    const badge = row.querySelector(".guide-state");
    if (badge) badge.textContent = current ? "Your hands now" : "";
    row.classList.toggle("guide-current", current);
  });
  const customRow = document.querySelector<HTMLElement>("[data-guide-custom]");
  if (customRow) {
    const isCustom = prefs.gestureMode === "custom";
    const badge = customRow.querySelector(".guide-state");
    if (badge) badge.textContent = isCustom ? "Your hands now" : "";
    customRow.classList.toggle("guide-current", isCustom);
  }
  const g = prefs.gestures, parts: string[] = ["Tap to use"];
  if (g.pinch) parts.push("pinch anywhere bigger/smaller");
  if (g.twist) parts.push("twist to rotate");
  if (g.hingeSwipe) parts.push("drag gold hinge or outer edge to fold", "hold gold ✋ handle to turn");
  if (g.roomFlick) parts.push("flick sideways for the room");
  if (g.tapCart3d) parts.push("tap or drag a cartridge into the bay");
  parts.push(prefs.viewLock ? "🔒 locked — tap Locked to unlock" : "🔓 Lock freezes the pose, 🎮 Pad handheld");
  if (parts.length === 1) parts.push("buttons do every move");
  $("gesture-hint").textContent = `${parts.join(" · ")}. Guide + switches: Customize.`;
}
/* Plain-words guide inside Customize, rendered from the same
 * GESTURES/GESTURE_MODES data as the controls — no drift. */
function renderGestureGuide() {
  const body = $("gesture-guide-body");
  const add = (tag: string, text: string, cls?: string) => {
    const el = document.createElement(tag); el.textContent = text;
    if (cls) el.className = cls; body.append(el); return el;
  };
  add("p", GESTURE_GUIDE.motto, "guide-motto");
  add("p", GESTURE_GUIDE.intro, "guide-intro");
  add("h3", GESTURE_GUIDE.gesturesTitle, "guide-h");
  const gestures = document.createElement("ul"); gestures.className = "guide-list"; body.append(gestures);
  GESTURES.forEach((g) => {
    const row = document.createElement("li"); row.dataset.guideGesture = g.id;
    const name = document.createElement("strong"); name.textContent = g.name;
    const plain = document.createElement("span"); plain.textContent = ` — ${g.plain}`;
    const badge = document.createElement("span"); badge.className = "guide-state";
    row.append(name, plain, badge); gestures.append(row);
  });
  add("h3", GESTURE_GUIDE.modesTitle, "guide-h");
  const modes = document.createElement("ul"); modes.className = "guide-list"; body.append(modes);
  GESTURE_MODES.forEach((m) => {
    const row = document.createElement("li"); row.dataset.guideMode = m.id;
    const name = document.createElement("strong"); name.textContent = m.name;
    const plain = document.createElement("span"); plain.textContent = ` — ${m.plain}`;
    const badge = document.createElement("span"); badge.className = "guide-state";
    row.append(name, plain, badge); modes.append(row);
  });
  const custom = document.createElement("li"); custom.dataset.guideCustom = "true";
  const cName = document.createElement("strong"); cName.textContent = "Custom";
  const cPlain = document.createElement("span"); cPlain.textContent = " — your own mix from the switches below.";
  const cBadge = document.createElement("span"); cBadge.className = "guide-state";
  custom.append(cName, cPlain, cBadge); modes.append(custom);
  add("p", GESTURE_GUIDE.closing, "guide-closing");
}
renderGestureGuide();
GESTURE_MODES.forEach((m) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = m.name;
  b.dataset.mode = m.id; b.title = m.plain;
  b.setAttribute("aria-label", `${m.name} gesture mode — ${m.plain}`);
  b.addEventListener("click", () => { buzz(); applyGestureMode(m.id); setCustomize(false); showGesture("✋ Try it now — hold the gold handle and move"); });
  $("gesture-modes").append(b);
});
GESTURES.forEach((g) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = g.name;
  b.dataset.gesture = g.id; b.title = g.plain;
  b.setAttribute("aria-label", `${g.name} — ${g.plain}`);
  b.addEventListener("click", () => {
    prefs.gestures[g.id] = !prefs.gestures[g.id]; prefs.gestureMode = "custom"; save(); syncGestureUi(); buzz();
    setStatus(`${g.name} ${prefs.gestures[g.id] ? "on" : "off"} — ${g.plain}. Close Customize to try it.`);
  });
  $("gesture-toggles").append(b);
});
document.addEventListener("keydown", (e) => {
  const t = e.target as HTMLElement;
  if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key.toLowerCase() === "o") applyHinge(hingeDeg >= 70 ? 0 : 174);
  else if (e.key.toLowerCase() === "r") rotateStep();
  else if (e.key.toLowerCase() === "f") toggleFlip();
  else if (e.key.toLowerCase() === "u") applyDisplayMode(prefs.displayMode === "unified" ? "dual" : "unified");
  else if (e.key === "ArrowLeft" && t === document.body) applyRotate(prefs.deviceYaw - 8, prefs.devicePitch);
  else if (e.key === "ArrowRight" && t === document.body) applyRotate(prefs.deviceYaw + 8, prefs.devicePitch);
});

/* v0.8 shared import/reset apply — one path, no drift. */
function applyAllPrefs() {
  if (handheldOn) exitHandheld(false);
  withPoseForce(() => applyAllPrefsInner());
  syncLockUi(); syncPickupUi(); syncWater();
}
function applyAllPrefsInner() {
  suspendRunning(); activationToken++; rpgAltMode = ""; // v3.8 import/reset never resurrects running cart
  stopAr(false); stopMusic(); panelPlaying = ""; window.clearInterval(movieTimer);
  duelHand = []; duelLast = ""; duelBusy = false; quizAwarded.clear(); communityScore = [0, 0];
  viewScale = 1; deviceScale = prefs.deviceScale; applyDeviceScale(); zenPeekRestore = null;
  save(); syncProfile(); syncCartridgeUi(); syncGestureUi();
  applyRotate(prefs.deviceYaw, prefs.devicePitch, false); applyHinge(prefs.hingeDeg, false);
  syncLayoutPose(); syncOverlayInert();
  paintLoadedCarts();
  applyGlass(prefs.glass); applyShell(prefs.shell);
  applyWall("north", prefs.wallNorth, false); applyWall("entry", prefs.wallEntry, false);
  applyZen(prefs.zenCalm, false); applyOptions(); applyScreenSize(prefs.screenSize, false);
  syncDockHidden();
  applyIdleStyle(prefs.idleStyle, false); applyDisplayOrientation(false); applyScreenFocus(false); applyDisplayMode(prefs.displayMode, false); syncShelfFilter(false); syncDeskProps(); syncPhoneCheck(); applyView(prefs.lookView); setFlipped(false, false);
}
/* Sparkles: fun, never punishment, off under Reduced Motion. */
function sparkles() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = device.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const el = document.createElement("span"); el.className = "sparkle"; el.textContent = i % 3 ? "✦" : "✝";
    el.style.left = `${rect.left + rect.width * (0.2 + (i % 5) * 0.15)}px`;
    el.style.top = `${rect.top + rect.height * 0.72}px`;
    el.style.color = cartridge(cartInSlot(bayState(), bayState().target))?.color ?? "#ffe9a8";
    document.body.append(el); window.setTimeout(() => el.remove(), 950);
  }
}

/* Digital 3D cartridges: clear case -> Slot 1 / Slot 2 ->
 * screens/cinema/monitor/light. Independent ejection per slot. */
const cartBusyUntil: Record<CartSlotId, number> = { 1: 0, 2: 0 };
let removeArmed: CartSlotId | null = null; // v3.4 dedicated Remove, tap twice
const cartAnimToken: Record<CartSlotId, number> = { 1: 0, 2: 0 };
function cartBusy(slot: CartSlotId): boolean { return performance.now() < cartBusyUntil[slot]; }
function chooseSlot(slot: CartSlotId, announce = true) {
  prefs.cartTargetSlot = slot; save(); syncCartridgeUi(); paintLoadedCarts();
  if (announce) { buzz(); showGesture(`💎 Slot ${slot} chosen`);
    setStatus(`Slot ${slot} chosen — next clear case slides into Slot ${slot}. The other slot stays as it is.`); }
}
/* v2.5 crystal cartridge shelf face: holographic star label
 * front, see-through Pie circuit back (Cohen Like These). */
function cartShelfHtml(c: Cartridge): string {
  const label = cartridgeLabel(c.id, prefs.cartFace)!;
  const fam = libraryFamily(c.id);
  const look70 = cartLook70(c.id)!; // v7.0 letter top icon centre name title bottom blue pie-slice rounded notch
  return prefs.cartFace === "back"
    ? `<span class="cart-pie-slice70" aria-hidden="true"></span><span class="cart-letter cart-letter70" lang="he">${look70.letter}</span><span class="cart-family" aria-hidden="true">${fam.icon} ${fam.name}</span><span class="cart-board" aria-hidden="true"><i></i><i></i><i></i></span><small class="cart-name70">${look70.name}</small><small class="cart-title70">${look70.title}</small><small class="cart-slot-tag">${cartridgeFinish(c.id).label}</small><span class="cart-contacts-row" aria-hidden="true"></span>`
    : `<span class="cart-pie-slice70" aria-hidden="true"></span><span class="cart-letter cart-letter70" lang="he">${look70.letter}</span><span class="cart-family" aria-hidden="true">${fam.icon} ${fam.name}</span><span class="cart-grips" aria-hidden="true">▥▥▥▥▥</span><span class="cart-scene cart-icon70" aria-hidden="true">${look70.icon}</span><span class="cart-seal" aria-hidden="true">✝</span><small class="cart-name70">${look70.name}</small><small class="cart-title70">${look70.title}</small><small class="cart-slot-tag">${label.title === look70.name ? cartridgeFinish(c.id).label : label.title}</small><span class="cart-contacts-row" aria-hidden="true"></span>`;
}
function syncCartridgeUi() {
  paintDuo3DScreens?.(); syncDuo3D?.();
  const bay = bayState();
  const chosen = cartridge(cartInSlot(bay, bay.target));
  const slot = $("cart-slot");
  slot.classList.toggle("loaded", loadedCartIds().length > 0);
  if (chosen) slot.style.setProperty("--cart", chosen.color); else slot.style.removeProperty("--cart");
  const slotLine = (n: CartSlotId) => {
    const c = cartridge(cartInSlot(bay, n));
    return `<span><strong>Slot ${n}${bay.target === n ? " ✓ chosen" : ""}: ${c ? `${c.icon} ${c.name} ${c.letter} inside` : "empty"}</strong><small>${c ? `${cartridgeFinish(c.id).theme} · ${cartridgeProgressLine(c.id, prefs)}` : `Choose Slot ${n}, tap a themed cartridge on the office shelf.`}</small></span>`;
  };
  slot.innerHTML = `<span class="slot-cart" lang="he">${chosen?.letter ?? "💎"}</span>${slotLine(1)}${slotLine(2)}`;
  const libQuery = (document.getElementById("library-search") as HTMLInputElement | null)?.value ?? "";
  const visible = new Set(libraryFilter(libQuery, prefs.shelfFilter, loadedCartIds(), prefs.cartShelved).map((c) => c.id));
  const libEmpty = document.getElementById("library-empty");
  if (libEmpty) libEmpty.hidden = visible.size > 0;
  document.querySelectorAll<HTMLButtonElement>("#cartridge-shelf button")
    .forEach((b) => { const inside = cartInside(b.dataset.cart ?? "");
      const fc = cartridge(b.dataset.cart ?? "");
      if (fc && b.dataset.face !== prefs.cartFace) { b.innerHTML = cartShelfHtml(fc); b.dataset.face = prefs.cartFace; }
      b.setAttribute("aria-pressed", String(inside !== null));
      b.dataset.slot = inside ? String(inside) : "";
      b.classList.toggle("unshelved", !prefs.cartShelved.includes(b.dataset.cart ?? ""));
      const tag = b.querySelector(".cart-slot-tag");
      if (tag) tag.textContent = fc ? cartStatusLabel(bay, runningCartId, fc.id) : "";
      b.dataset.finish = cartridgeFinish(b.dataset.cart).finish;
      if (fc) { const fam = libraryFamily(fc.id); b.dataset.family = fam.id; b.style.setProperty("--family", fam.color); }
      b.style.display = visible.has(b.dataset.cart ?? "") ? "" : "none"; });
  document.querySelectorAll<HTMLElement>("#cartridge-shelf .cart-divider")
    .forEach((d) => { d.style.display = prefs.shelfFilter === "all" ? "" : "none"; });
  document.querySelectorAll<HTMLButtonElement>("#shelf-filters button")
    .forEach((b) => { b.setAttribute("aria-pressed", String(b.dataset.shelf === prefs.shelfFilter));
      const fam = SHELF_FILTERS.find((f) => f.id === b.dataset.shelf);
      if (fam) b.style.setProperty("--family", fam.color); });
  document.querySelectorAll<HTMLButtonElement>("#slot-target button")
    .forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.slot) === bay.target)));
  const actions = document.getElementById("slot-actions");
  if (actions) {
    actions.innerHTML = "";
    ([1, 2] as CartSlotId[]).forEach((n) => {
      const c = cartridge(cartInSlot(bay, n));
      const open = document.createElement("button"); open.type = "button";
      open.textContent = c ? `▶ Open Slot ${n}` : `Slot ${n} empty`; open.disabled = !c;
      open.setAttribute("aria-label", c ? `Open Slot ${n} — ${c.name}` : `Slot ${n} empty`);
      open.addEventListener("click", () => openCartridge(n));
      const eject = document.createElement("button"); eject.type = "button";
      eject.textContent = `⏏ Eject Slot ${n} only`; eject.disabled = !c;
      eject.setAttribute("aria-label", c ? `Eject Slot ${n} only — ${c.name}; the other slot stays inside` : `Slot ${n} empty, nothing to eject`);
      eject.addEventListener("click", () => unloadCartridge(n));
      actions.append(open, eject);
    });
  }
  $("cart-drawer").textContent = loadedCartIds().length ? "✝ Inserted above. Play." : "✝ Insert one above.";
  $("cart-stamps").textContent = `🏆 ${prefs.cartStamps.length}/${FUN.stampsTotal}`;
  ($("btn-cart-open") as HTMLButtonElement).disabled = !chosen;
  ($("btn-cart-unload") as HTMLButtonElement).disabled = !chosen;
  ($("btn-cart-open") as HTMLButtonElement).textContent = `▶ Open Slot ${bay.target}`;
  ($("btn-cart-unload") as HTMLButtonElement).textContent = `⏏ Eject Slot ${bay.target} only`;
  const bayEl = document.getElementById("inserted-cartridges");
  if (bayEl) {
    bayEl.dataset.phase = loadedCartIds().length ? "inside" : "empty";
    bayEl.setAttribute("aria-label", cartBaySummary(bay));
    slotShowcase(bay, runningCartId).forEach(({ slot: n, cart: c, status }) => {
      const slotEl = bayEl.querySelector<HTMLElement>(`.bay-slot[data-slot="${n}"]`);
      const main = bayEl.querySelector<HTMLButtonElement>(`[data-bay-main="${n}"]`);
      const cartEl = document.getElementById(`bay-cart-${n}`);
      const lbl = document.getElementById(`bay-label-${n}`);
      if (slotEl) { slotEl.dataset.phase = c ? "inside" : "empty";
        slotEl.classList.toggle("chosen", bay.target === n);
        if (c) slotEl.style.setProperty("--cart", c.color); else slotEl.style.removeProperty("--cart"); }
      if (main) main.setAttribute("aria-label", c ? `Slot ${n} ${c.name} ${status} — tap to play` : `Slot ${n} empty — insert from Library`);
      if (cartEl) { cartEl.hidden = false;
        cartEl.classList.toggle("bay-cart-empty", !c);
        if (c) { cartEl.style.setProperty("--cart", c.color);
          cartEl.innerHTML = `<span class="cart-pie-slice70" aria-hidden="true"></span><span class="bay-cart-scene" aria-hidden="true">${c.icon}</span><span class="bay-cart-letter" lang="he">${c.letter}</span><small>${c.name.replace(" Pie", "")}</small><span class="cart-contacts" aria-hidden="true">▦▦▦▦</span><span class="light-pipe" aria-hidden="true"></span>`; }
        else cartEl.innerHTML = `<span class="bay-cart-ghost" aria-hidden="true">◇</span><small>Insert</small>`; }
      if (slotEl && c) { slotEl.dataset.family = libraryFamily(c.id).id; slotEl.dataset.status = status; }
      if (lbl) lbl.textContent = c ? `Slot ${n} · ${c.name.replace(" Pie", "")} · ${status === "running" ? "▶ Running" : "Inserted"}` : `Slot ${n} — empty`;
      const play = bayEl.querySelector<HTMLButtonElement>(`[data-bay-play="${n}"]`);
      const eject = bayEl.querySelector<HTMLButtonElement>(`[data-bay-eject="${n}"]`);
      const remove = bayEl.querySelector<HTMLButtonElement>(`[data-bay-remove="${n}"]`);
      if (play) { play.disabled = !c; play.textContent = "▶"; play.setAttribute("aria-label", status === "running" ? `Slot ${n} playing` : `Play Slot ${n}`); } // v3.8 icon actions, name survives
      if (eject) eject.disabled = !c;
      if (remove) { remove.disabled = !c;
        if (removeArmed !== n) { remove.textContent = "✕"; remove.setAttribute("aria-label", `Remove Slot ${n} cartridge and its Duo OS data`); } }
    });
    const lbl = document.getElementById("bay-label");
    if (lbl) lbl.textContent = "💎 Slots";
  }
  // v2.4 side slot showcase: a portion of each cartridge
  // sticks out the side of the 3D Duo, themed finish showing.
  sideSlotShowcase(bay).forEach(({ slot: n, side, cart: c, portion }) => {
    const btn = document.querySelector<HTMLButtonElement>(`.side-slot[data-side-slot="${n}"]`);
    const cartEl = document.getElementById(`side-cart-${n}`);
    const lbl = document.getElementById(`side-label-${n}`);
    if (btn) { btn.dataset.phase = c ? "inside" : "empty"; btn.dataset.side = side;
      btn.classList.toggle("chosen", bay.target === n);
      btn.setAttribute("aria-pressed", String(bay.target === n));
      btn.setAttribute("aria-label", c
        ? `Slot ${n} ${side} side slot — ${c.name}, ${cartridgeFinish(c.id).theme}, portion showcased out the side. ${cartridgeProgressLine(c.id, prefs)}. Tap to open.`
        : `Slot ${n} ${side} side slot empty — tap, then choose a themed cartridge from the office shelf`);
      btn.style.setProperty("--portion", String(portion));
      if (c) btn.style.setProperty("--cart", c.color); else btn.style.removeProperty("--cart");
      btn.dataset.finish = c ? cartridgeFinish(c.id).finish : ""; }
    if (cartEl) cartEl.innerHTML = c ? (prefs.cartFace === "back"
      ? `<span class="cart-screw" aria-hidden="true">⊕</span><small lang="he">${c.letter}</small><small>✝</small>`
      : `<span lang="he">${c.letter}</span><small>${c.icon}</small>`) : `<span>◇</span>`;
    if (lbl) lbl.textContent = c ? `S${n} ${cartridgeFinish(c.id).label}` : `S${n} empty`;
  });
  device.dataset.cart = bay.slot1 ?? "";
  device.dataset.cartSlot1 = bay.slot1 ?? "";
  device.dataset.cartSlot2 = bay.slot2 ?? "";
  device.dataset.cartTargetSlot = String(bay.target);
  // v4.0 audit: hold shelf shows target + card state, flip repaints
  const hh = document.getElementById("hold-shelf-head");
  if (hh) hh.textContent = `💎 Library — grab a cartridge · Next → Slot ${bay.target}`;
  document.querySelectorAll<HTMLButtonElement>("#hold-shelf-row .hold-cart").forEach((b) => {
    const fc = cartridge(b.dataset.cart ?? ""); if (!fc) return;
    if (b.dataset.face !== prefs.cartFace) { b.innerHTML = cartShelfHtml(fc); b.dataset.face = prefs.cartFace; }
    const inside = cartInside(fc.id);
    b.dataset.slot = inside ? String(inside) : "";
    b.setAttribute("aria-pressed", String(inside !== null));
    const tag = b.querySelector(".cart-slot-tag");
    if (tag) tag.textContent = cartStatusLabel(bay, runningCartId, fc.id);
  });
  const hp = document.getElementById("hold-play") as HTMLButtonElement | null;
  if (hp) { const rec = launchReconcile(bay, runningCartId, Boolean(rpgActiveWorld));
    hp.hidden = !rec.playSlot; hp.textContent = rec.label || "▶ Play inserted";
    hp.dataset.slot = rec.playSlot ? String(rec.playSlot) : ""; }
  const sp = document.getElementById("span-play") as HTMLButtonElement | null;
  if (sp) { const c = cartridge(cartInSlot(bay, bay.target)) ?? cartridge(bay.slot1) ?? cartridge(bay.slot2);
    sp.textContent = c ? `▶ Play ${c.name}` : "▶ Play inserted"; sp.disabled = !c; }
  /* v6.3 gaming-pad showcase pill: inserted cartridge stays
   * seen in play, top edge, tap navigates back to Pie OS. */
  const padShow = document.getElementById("pad-showcase") as HTMLButtonElement | null;
  if (padShow) {
    const plan = insertedShowcasePlan(bay, runningCartId, document.body.classList.contains("gaming-pad"));
    const shown = plan.slots.find((x) => x.status === "running") ?? plan.slots.find((x) => x.cartId);
    padShow.hidden = !shown;
    if (shown) {
      padShow.style.setProperty("--cart", shown.color);
      padShow.style.setProperty("--family", libraryFamily(shown.cartId).color); // seam tinted library hue
      padShow.dataset.slot = String(shown.slot);
      const pill63 = pillNav63(bay, runningCartId, document.body.classList.contains("gaming-pad"), window.innerWidth, window.innerHeight);
      padShow.dataset.pillAction63 = pill63.action;
      const parts75 = parts75Plan(shown.cartId, bay.slot1, bay.slot2, prefs.hingeDeg, []);
      padShow.dataset.parts75 = parts75.plain;
      const look70 = cartLook70(shown.cartId); padShow.innerHTML = `<span class="pad-cart cart70" aria-hidden="true"><span class="cart-pie-slice70"></span><span lang="he">${shown.letter}</span><span class="pad-cart-icon70">${look70?.icon ?? ""}</span><span class="cart-contacts">▦▦▦</span><span class="light-pipe"></span></span><strong>${look70?.name ?? shown.title}</strong><small>${look70?.title ?? ""} · ${pill63.label} · Duo ${parts75.hinge}° Slot ${shown.slot}</small><span class="pill-contacts" aria-hidden="true"></span>`;
      padShow.setAttribute("aria-label", pill63.aria);
    }
  }
}
/* v4.5 transient seat showcase: crystal cartridge large for a
 * moment — letter, title, contacts, light-pipe — pointer-events
 * none, never delays same-tap open (v4.4 lesson). */
let seatShowTimer = 0;
function showSeatShowcase(cart: Cartridge, slot: CartSlotId) {
  const el = document.getElementById("seat-showcase");
  if (!el) return;
  const fam = libraryFamily(cart.id);
  el.style.setProperty("--cart", cart.color);
  el.style.setProperty("--family", fam.color);
  const look70 = cartLook70(cart.id)!; el.innerHTML = `<span class="seat-cart cart70"><span class="cart-pie-slice70" aria-hidden="true"></span><span class="seat-letter" lang="he">${look70.letter}</span><span class="seat-icon" aria-hidden="true">${look70.icon}</span><strong>${look70.name}</strong><small class="cart-title70">${look70.title}</small><small>${fam.icon} ${fam.name} · Slot ${slot} · READY${cart.id === "alef-bet-journey" ? " · Insert activates Journey 1 game" : ""}</small><span class="cart-contacts" aria-hidden="true">▦▦▦▦▦</span><span class="light-pipe" aria-hidden="true"></span></span>`;
  el.hidden = false; el.classList.add("show");
  window.clearTimeout(seatShowTimer);
  seatShowTimer = window.setTimeout(() => { el.classList.remove("show"); el.hidden = true; }, 650); // v4.6 brief, never over the game
}
function loadCartridge(id: string, announce = true, target?: CartSlotId) {
  const plan = cartLoadPlan(bayState(), id, target ?? prefs.cartTargetSlot);
  const cart = cartridge(id);
  if (!cart || plan.action === "refuse") { setStatus("That cartridge is not in this space yet — nothing loaded, nothing lost."); return; }
  if (plan.action === "already") { // v4.4 second tap always opens, never swallowed by busy
    setBayState(plan.next); save(); syncCartridgeUi(); paintLoadedCarts();
    if (announce) openCartridge(plan.slot);
    return;
  }
  if (announce && cartBusy(plan.slot)) { setStatus(`Slot ${plan.slot} cartridge sliding — one moment, the other slot is free.`); return; }
  if (plan.ejected && runningCartId === plan.ejected) suspendRunning(); // swap suspends first, then ejects
  if (plan.ejected === "music") stopMusic(); // music stops only when it leaves its slot
  setBayState(plan.next);
  document.querySelector(`.bay-slot[data-slot="${plan.slot}"]`)?.classList.add("seating"); window.setTimeout(()=>document.querySelector(`.bay-slot[data-slot="${plan.slot}"]`)?.classList.remove("seating"),600); // v4.0 seat glow, haptics follow
  rpgAltMode = ""; // v3.8 insert activates its own world, never a stale alt mode
  restoreCartSlice(cart.id); // cartridge progress returns with it
  if (cart.spaceSlug) prefs.spaceAt = cart.id;
  /* v2.7 insert only: opens + stamp count on launch, not insert. */
  if (!prefs.cartAdded.includes(cart.id)) prefs.cartAdded.push(cart.id);
  save(); syncCartridgeUi(); paintLoadedCarts();
  syncProfile(); checkAchievements();
  if (announce) {
    cartBusyUntil[plan.slot] = performance.now() + (plan.action === "swap" ? 640 : 400);
    const btn = document.querySelector<HTMLElement>(`.bay-slot[data-slot="${plan.slot}"]`);
    const steps = cartBaySteps(plan.action === "swap" ? "swap" : null, cart.id);
    if (btn && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const token = ++cartAnimToken[plan.slot];
      btn.dataset.phase = steps[0] ?? "inserting";
      window.setTimeout(() => { if (token === cartAnimToken[plan.slot]) btn.dataset.phase = "inserting"; }, plan.action === "swap" ? 260 : 0);
      window.setTimeout(() => { if (token === cartAnimToken[plan.slot]) syncCartridgeUi(); }, plan.action === "swap" ? 620 : 380);
    }
    if (plan.action === "swap") buzzKind("eject");
    window.setTimeout(() => { buzzKind("insert"); playCue("seat"); sparkles(); }, plan.action === "swap" ? 300 : 260);
    const mirrored = mirrorCartSave(prefs.cartProgress, prefs.cartOsSave, cart.id);
    prefs.cartProgress = mirrored.cartProgress; prefs.cartOsSave = mirrored.cartOsSave; save();
    showSeatShowcase(cart, plan.slot); // v4.5 seen seated, never delays the game
    setStatus(`💎 ${cart.name} seated in Slot ${plan.slot} — activating on Pie OS…`);
    showGesture(`💎 Slot ${plan.slot} seated — activating`);
    /* v4.4 Cohen phone: "The game was not there." Seat and
     * open in the SAME tap — no delayed, cancellable timer.
     * Silent/internal loads and boot/import never auto-open. */
    openCartridge(plan.slot);
  }
}
function unloadCartridge(slot?: CartSlotId) {
  activationToken++; // eject cancels pending activation
  const s = cartSlotId(slot ?? prefs.cartTargetSlot);
  if (cartBusy(s)) { setStatus(`Slot ${s} cartridge sliding — one moment, the other slot is free.`); return; }
  cartAnimToken[s]++;
  const plan = cartEjectPlan(bayState(), s);
  const loaded = cartridge(plan.ejected);
  if (!loaded) { setStatus(`Slot ${s} is empty — nothing to eject, the other slot stays as it is.`); return; }
  const wasRunning = runningCartId === loaded.id;
  if (wasRunning) suspendRunning(); else snapshotCartSlice(loaded.id); // eject suspends/snapshots first
  if (loaded.id === "music") stopMusic();
  const btn = document.querySelector<HTMLElement>(`.bay-slot[data-slot="${s}"]`);
  if (btn && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) btn.dataset.phase = "ejecting";
  setBayState(plan.next); save();
  window.setTimeout(syncCartridgeUi, btn && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 0);
  paintLoadedCarts(); // other slot still paints the room
  buzzKind("eject"); playCue("eject"); syncProfile();
  const kept = cartridge(plan.kept);
  setStatus(`⏏ ${loaded.name} out. Progress kept.`);
  showGesture(`⏏ Slot ${s} out`); void kept;
  if (wasRunning) openInfo("home"); // v3.8 only the running cartridge leaving closes its app; other slot independent
  else if (currentApp === "spaces" && loaded.door === "spaces") renderApp("spaces"); // eject never kicks you out of the Space shelf
  else if (["cartridges", "library", "store", "community"].includes(currentApp)) renderApp(currentApp);
}
/* v3.4 dedicated Remove: eject + clear Duo OS data.
 * Cartridge progress stays on the cartridge. Tap twice. */
function removeCartridge(slot: CartSlotId) {
  const c = cartridge(cartInSlot(bayState(), slot));
  if (!c) return;
  if (cartBusy(slot)) { setStatus(`Slot ${slot} cartridge sliding — one moment, then Remove.`); return; } /* v3.7 review P0 */
  if (removeArmed !== slot) {
    removeArmed = slot; buzzKind("seat"); syncCartridgeUi();
    const btn = document.querySelector<HTMLButtonElement>(`[data-bay-remove="${slot}"]`);
    if (btn) btn.textContent = "✕?";
    setStatus(`Remove ${c.name} and its Duo OS data? Cartridge progress stays. Tap Remove again.`);
    window.setTimeout(() => { if (removeArmed === slot) { removeArmed = null; syncCartridgeUi(); } }, 4000);
    return;
  }
  removeArmed = null; activationToken++;
  snapshotCartSlice(c.id); // cartridge keeps its progress slice
  unloadCartridge(slot);
  const cleared = removeCartridgeData(prefs, c.id);
  const removedWorld = rpgWorld(c.id);
  if (removedWorld) prefs.rpg[removedWorld.id] = rpgStart(removedWorld); // Duo OS slice cleared
  if (c.id === "gold-alone") { prefs.goldNight = 1; prefs.goldBest = 0; prefs.goldHome = 0; prefs.goldScore = 0;
    prefs.mineMode66 = false; prefs.mineStatus66 = "ready"; prefs.mineGold66 = 0; prefs.mineHearts66 = 3;
    prefs.mineTime66 = 90; prefs.mineCollected66 = []; prefs.mineBest66 = 0; prefs.mineWins66 = 0; prefs.mineRuns66 = 0;
    prefs.tourMode65 = false; prefs.tourVisited65 = []; } // v6.6 Remove clears mine/tour OS data
  delete prefs.distinct62[c.id]; if (c.id==="gold-alone") { prefs.goldCity60=[]; prefs.goldMissions60=[]; prefs.goldCollect60=[]; } prefs.cartOsSave = cleared.cartOsSave; prefs.cartAdded = cleared.cartAdded; // v7.6 Remove clears distinct/Gold OS slice, cartridge slice kept
  prefs.recents = cleared.recents; prefs.favourites = cleared.favourites;
  if (prefs.lastApp === c.door) prefs.lastApp = "home";
  save(); buzzKind("remove"); syncCartridgeUi();
  setStatus(`Removed ${c.name} + OS data. Cartridge progress kept.`);
  showGesture("Remove done");
  if (["home", "library", "cartridges"].includes(currentApp)) renderApp(currentApp);
}
function openCartridge(slot?: CartSlotId) {
  if (prefs.penMode) setPen(false, " — game time");
  const bay = bayState();
  const s = cartSlotId(slot ?? bay.target);
  const cart = cartridge(cartInSlot(bay, s));
  if (!cart) { setStatus(`Slot ${s} empty — choose Slot ${s}, tap a clear case on the shelf and it slides inside.`); openInfo("cartridges"); return; }
  /* v4.4 launch reset: nothing from before may hide the game —
   * stale alt-mode, Customize cover, handheld refusal, flipped
   * mirror, closed hinge, tiny/tilted pose all clear first. */
  rpgAltMode = "";
  try { setCustomize(false); } catch { /* not built yet at boot */ }
  withPoseForce(() => { // v4.6 lock never blocks a cartridge game
    if (handheldOn) exitHandheld(false);
    if (flipped) setFlipped(false, false);
    if (hingeDeg < 90) applyHinge(174, false);
    deviceScale = 1; viewScale = 1; applyDeviceScale();
    applyRotate(0, 0, false);
  });
  prefs.cartTargetSlot = s; // launch: inserted -> running (opens counted once in the gate)
  save(); syncCartridgeUi(); paintLoadedCarts();
  buzz(); playCue("activate"); sparkles();
  if (prefs.fullscreenPref && !document.fullscreenElement && document.documentElement.requestFullscreen)
    void document.documentElement.requestFullscreen().catch(() => {}); // bonus where supported; iPhone Safari uses fixed 100dvh overlay
  if (cart.spaceSlug) { prefs.spaceAt = cart.id; save(); }
  withPoseForce(() => applyView("home")); // every cartridge world opens on the Duo screens; room views stay in Space
  const plan = gameLaunchPlan(cart.id);
  if (plan) { /* v7.6 insert activates full-screen, never overwrites Dual choice; Bible/Book/handheld stay Dual */ }
  try {
    openInfo(cart.door, cart.id);
  } catch {
    showLaunchFallback(cart); // never blank, never a lying status
    return;
  }
  /* Status only claims the game after the stage is mounted
   * and measured; otherwise Retry / Exit shows in-stage. */
  const stage = document.querySelector<HTMLElement>(".rpg-stage");
  const rect = stage?.getBoundingClientRect();
  if (plan && (!stage || !stageVisiblePlan(rect?.width, rect?.height).visible)) {
    window.requestAnimationFrame(() => {
      const st2 = document.querySelector<HTMLElement>(".rpg-stage");
      const r2 = st2?.getBoundingClientRect();
      if (!st2 || !stageVisiblePlan(r2?.width, r2?.height).visible) showLaunchFallback(cart);
      else setStatus(`▶ ${cart.name} — full screen, gaming pad. ${plan.plain}`);
    });
    setStatus(`▶ ${cart.name} — opening full screen…`);
  } else {
    setStatus(plan ? `▶ ${cart.name} — full screen, gaming pad. ${plan.plain}` : `▶ ${cart.name}`);
  }
  syncCartridgeUi();
}
/* v4.4 launch failure card in the span stage: Retry / Exit. */
function showLaunchFallback(cart: Cartridge) {
  const host = document.getElementById("span-game");
  const span = document.getElementById("span-screen");
  if (span) { span.hidden = false; span.classList.add("span-game-on"); }
  if (host) {
    host.innerHTML = "";
    const stage = document.createElement("div"); stage.className = "rpg-stage gaming-pad-stage";
    const world = rpgWorld(cart.id);
    if (world) showRpgFallback(stage, world, host);
    else {
      const card = document.createElement("div"); card.className = "rpg-fallback"; card.setAttribute("role", "alert");
      card.append(mkP(`${cart.icon} ${cart.name} couldn't open — progress kept.`, "teach"),
        mkBtn("↻ Retry game", () => openCartridge(cartInside(cart.id) ?? undefined)),
        mkBtn("⏸ Exit to Pie OS", () => exitToPieOs63()));
      stage.append(card);
    }
    host.append(stage);
  }
  setStatus(`${cart.icon} ${cart.name} couldn't start — tap Retry, progress kept.`);
  showGesture("↻ Retry game");
}
([1, 2] as CartSlotId[]).forEach((n) => {
  const b = document.createElement("button"); b.type = "button";
  b.dataset.slot = String(n); b.textContent = `💎 Next → Slot ${n}`;
  b.setAttribute("aria-label", `Choose Slot ${n} — next clear case slides into Slot ${n}, independent ejection`);
  b.addEventListener("click", () => chooseSlot(n));
  document.getElementById("slot-target")?.append(b);
});
CARTRIDGES.forEach((c) => {
  if (c.id === SPACE_CARTRIDGES[0].id) {
    const div = document.createElement("span"); div.className = "cart-divider";
    div.textContent = "🖼️ Museum + 🎮 Game Space previews — open the real Space in Muse"; $("cartridge-shelf").append(div);
  }
  const b = document.createElement("button"); b.type = "button";
  b.dataset.cart = c.id; b.style.setProperty("--cart", c.color);
  b.dataset.family = libraryFamily(c.id).id; b.style.setProperty("--family", libraryFamily(c.id).color);
  b.dataset.finish = cartridgeFinish(c.id).finish;
  b.setAttribute("aria-label", `Place ${cartridgeCase(c.id)?.name} from the office shelf into the chosen side slot — ${cartridgeFinish(c.id).theme}. ${c.plain}`);
  b.title = `${cartridgeCase(c.id)?.name} — ${cartridgeFinish(c.id).theme} — ${c.plain}`;
  b.dataset.face = prefs.cartFace;
  b.innerHTML = cartShelfHtml(c);
  b.addEventListener("click", () => loadCartridge(c.id));
  attachCartDrag(b, c); // drag into the glowing bay slot; tap still loads
  $("cartridge-shelf").append(b);
});
/* v3.0 hold shelf (Cohen: shelf accessible, grab a cartridge
 * and insert it): individual cartridges first, then the whole
 * collection, spaced cards under the one held Duo. Drag up
 * onto the Duo or tap to insert; tap again to play. */
{
  const holdShelf = document.getElementById("hold-shelf-row");
  if (holdShelf) {
    const ordered = [...INDIVIDUAL_CARTRIDGES.map((id) => cartridge(id)).filter(Boolean) as Cartridge[],
      ...CARTRIDGES.filter((c) => !(INDIVIDUAL_CARTRIDGES as readonly string[]).includes(c.id))];
    ordered.forEach((c) => {
      const b = document.createElement("button"); b.type = "button";
      b.className = "hold-cart"; b.dataset.cart = c.id;
      b.dataset.family = libraryFamily(c.id).id; b.style.setProperty("--family", libraryFamily(c.id).color);
      b.style.setProperty("--cart", c.color);
      b.dataset.finish = cartridgeFinish(c.id).finish;
      b.setAttribute("aria-label", `Grab ${c.name} from the shelf — drag it up onto Pie Duo to insert, or tap to insert into the chosen slot. ${c.plain}`);
      b.innerHTML = cartShelfHtml(c);
      b.addEventListener("click", () => loadCartridge(c.id));
      attachCartDrag(b, c);
      holdShelf.append(b);
    });
  }
}
document.querySelectorAll<HTMLButtonElement>("[data-bay-main]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const s = cartSlotId(Number(btn.dataset.bayMain));
    if (cartBusy(s)) return;
    if (cartInSlot(bayState(), s)) openCartridge(s);
    else { chooseSlot(s, false); openInfo("library"); setStatus(`Slot ${s} — grab a cartridge.`); }
  });
});
document.getElementById("span-play")?.addEventListener("click", () => { const bay = bayState(); openCartridge(cartInSlot(bay, bay.target) ? bay.target : bay.slot1 ? 1 : 2); });
document.getElementById("hold-play")?.addEventListener("click", (e) => {
  const slot = cartSlotId(Number((e.currentTarget as HTMLElement).dataset.slot));
  openCartridge(slot); // v4.4 inserted-not-open always has a big Play
});
document.getElementById("pad-showcase")?.addEventListener("click", (e) => {
  const slot = cartSlotId(Number((e.currentTarget as HTMLElement).dataset.slot));
  const pill63 = pillNav63(bayState(), runningCartId, document.body.classList.contains("gaming-pad"), window.innerWidth, window.innerHeight);
  buzzKind("tap"); playCue(pill63.cue);
  if (pill63.action === "os") { // v6.3 pill back to Pie OS: save, suspend, seated, quick resume
    exitToPieOs63();
    setStatus(`⌂ Pie OS — ${pill63.quickResume}. Progress saved, cartridge stays seated in Slot ${pill63.slot}.`);
    showGesture("⌂ Pie OS");
    const resumeBtn = [...document.querySelectorAll<HTMLButtonElement>("#info-extra button")]
      .find((b) => b.textContent?.startsWith("▶ Play") && b.textContent.includes(cartridge(pill63.cartId)?.name.replace(" Pie", "") ?? ""));
    resumeBtn?.focus({ preventScroll: true }); // v6.3 audit: focus lands on quick resume, not body
  } else if (pill63.action === "play") openCartridge(slot);
  else openInfo("library");
});
document.getElementById("library-search")?.addEventListener("input", () => syncCartridgeUi());
document.querySelectorAll<HTMLButtonElement>("[data-bay-play]").forEach((btn) =>
  btn.addEventListener("click", () => openCartridge(cartSlotId(Number(btn.dataset.bayPlay)))));
document.querySelectorAll<HTMLButtonElement>("[data-bay-eject]").forEach((btn) =>
  btn.addEventListener("click", () => unloadCartridge(cartSlotId(Number(btn.dataset.bayEject)))));
document.querySelectorAll<HTMLButtonElement>("[data-bay-remove]").forEach((btn) =>
  btn.addEventListener("click", () => removeCartridge(cartSlotId(Number(btn.dataset.bayRemove)))));

document.querySelectorAll<HTMLButtonElement>(".side-slot").forEach((btn) => {
  btn.addEventListener("click", () => {
    const n = cartSlotId(Number(btn.dataset.sideSlot));
    if (cartBusy(n)) { setStatus(`Slot ${n} cartridge sliding into the side slot — one moment.`); return; }
    if (cartInSlot(bayState(), n)) openCartridge(n);
    else { chooseSlot(n, false); openInfo("library"); setStatus(`Slot ${n} — grab a cartridge.`); }
  });
});

/* v2.5 flip every crystal cartridge front label <-> back. */
function syncCartFaceBtn() {
  const b = document.getElementById("btn-cart-face");
  if (b) { b.textContent = "↻ Flip";
    b.setAttribute("aria-pressed", String(prefs.cartFace === "back")); }
  device.dataset.cartFace = prefs.cartFace;
}
document.getElementById("btn-cart-face")?.addEventListener("click", () => {
  prefs.cartFace = cartFaceSide(prefs.cartFace) === "back" ? "front" : "back";
  save(); syncCartFaceBtn(); syncCartridgeUi(); repaintCartFaces3D?.();
  buzzKind("foldSnap");
  setStatus(prefs.cartFace === "back" ? "💎 Backs" : "💎 Fronts");
  showGesture(prefs.cartFace === "back" ? "↻ Cartridge backs" : "↻ Cartridge fronts");
});
syncCartFaceBtn();

/* ---------- v1.9 better cohesive merge ----------
 * Claude desk mechanics as one Pie OS: Handheld sideways,
 * pick up / set on dock, drag cartridge into the bay.
 * Lock view + haptics live with buzz() up top. */
let handheldOn = false;
let handheldPrior: { hingeDeg: number; screenSize: string; yaw: number; pitch: number;
  app: string; view: OfficeViewId; flipped: boolean; laptopPose: boolean;
  deviceScale: number; viewScale: number; searchExpanded: boolean } | null = null;
let hh = handheldStart(prefs.handheldCoins);
let hhRaf = 0, hhJump = false;
const hhHeld = new Set<string>();
function syncPickupUi() {
  const pose = pickupPose(prefs.pickedUp);
  document.body.classList.toggle("picked-up", prefs.pickedUp);
  document.body.classList.toggle("on-dock", !prefs.pickedUp);
  const b = document.getElementById("dock-pickup");
  if (b) { b.textContent = pose.label; b.setAttribute("aria-pressed", String(prefs.pickedUp)); }
  device.dataset.pickedUp = String(prefs.pickedUp);
}
function setPickedUp(on: boolean) {
  if (poseBlocked("pickup")) return;
  if (handheldOn) { showGesture("🎮 Exit handheld first"); setStatus("Handheld is in your hands — Exit handheld, then set Pie Duo on its dock."); return; }
  prefs.pickedUp = on; save();
  applyView(pickupPose(on).view); // syncs pickedUp + label
  if (on) applyRotate(0, 0, false);
  buzzKind(on ? "collect" : "foldSnap");
  showGesture(on ? "✋ Picked up — Pie OS in your hands" : "⚓ On the dock — room around Pie Duo");
  setStatus(pickupPose(on).plain);
}
document.getElementById("dock-pickup")?.addEventListener("click", () => setPickedUp(!prefs.pickedUp));
document.getElementById("dock-lock")?.addEventListener("click", () => setViewLock(!prefs.viewLock));
document.getElementById("dock-handheld")?.addEventListener("click", () => toggleHandheld());
function toggleHandheld() { if (handheldOn) exitHandheld(); else { penReturn(" — handheld"); enterHandheld(); } }
function syncHandheldUi() {
  device.classList.toggle("handheld", handheldOn);
  device.dataset.handheld = String(handheldOn);
  const game = document.getElementById("handheld-game"), pad = document.getElementById("handheld-pad");
  if (game) game.hidden = !handheldOn;
  if (pad) pad.hidden = !handheldOn;
  const dock = document.getElementById("dock-handheld");
  if (dock) dock.setAttribute("aria-pressed", String(handheldOn));
  const opt = document.getElementById("opt-handheld");
  if (opt) opt.setAttribute("aria-pressed", String(handheldOn));
  const coins = document.getElementById("handheld-coins");
  if (coins) coins.textContent = `· 🪙 ${hh.coins} letter coins`;
  syncOverlayInert();
}
function enterHandheld(priorYaw?: number) {
  if (handheldOn) return;
  if (poseBlocked("handheld")) return;
  const wasFlipped = flipped; // capture BEFORE unflip — exit restores exact posture
  if (flipped) withPoseForce(() => setFlipped(false, false));
  handheldPrior = { hingeDeg, screenSize: prefs.screenSize,
    yaw: priorYaw ?? prefs.deviceYaw, pitch: prefs.devicePitch,
    app: currentApp, view: lookView, flipped: wasFlipped, laptopPose,
    deviceScale, viewScale, searchExpanded };
  handheldOn = true;
  hh = handheldStart(prefs.handheldCoins);
  hhHeld.clear(); hhJump = false;
  setCustomize(false);
  laptopPose = false; searchExpanded = false;
  withPoseForce(() => {
    applyScreenSize("fill", false);
    applyHinge(125, false); // sideways book angle, screens top + bottom
    applyRotate(0, 0, false);
    applyView("home");
  });
  viewScale = 1; deviceScale = 1; applyDeviceScale(); // Handheld fills the screen
  syncHandheldUi(); drawHandheld();
  cancelAnimationFrame(hhRaf); hhRaf = requestAnimationFrame(handheldTick);
  buzzKind("collect");
  document.getElementById("btn-handheld-exit")?.focus();
  showGesture("🎮 Handheld — hold the pad to ride");
  setStatus("Handheld sideways — Shalom Town ride on the top screen, translucent gamepad below. Hold ◀ ▶ to ride, A/B/X/Y jump, collect the letter coin. Exit handheld returns your exact posture.");
}
function exitHandheld(announce = true) {
  if (!handheldOn) return;
  handheldOn = false;
  cancelAnimationFrame(hhRaf); hhHeld.clear();
  const prior = handheldPrior; handheldPrior = null;
  syncHandheldUi();
  if (prior) withPoseForce(() => {
    applyScreenSize(prior.screenSize, false);
    applyHinge(prior.hingeDeg, false);
    applyRotate(prior.yaw, prior.pitch, false);
    applyView(prior.view);
    if (prior.flipped) setFlipped(true, false);
  });
  if (prior) { laptopPose = prior.laptopPose; searchExpanded = prior.searchExpanded;
    viewScale = prior.viewScale; deviceScale = prior.deviceScale; applyDeviceScale();
    renderApp(prior.app);
    const [t, b] = INFO[prior.app] ?? INFO.home; infoTitle.textContent = t; infoBody.textContent = b; }
  syncLayoutPose(); syncOverlayInert();
  if (announce) {
    buzzKind("foldSnap");
    document.getElementById("dock-handheld")?.focus();
    showGesture("🥧 Back — your posture restored");
    setStatus("Handheld off — Pie Duo back exactly as you left it, Pie OS on both wide screens. Letter coins kept.");
  }
}
document.getElementById("btn-handheld-exit")?.addEventListener("click", () => exitHandheld());
function handheldDir(): number {
  let d = 0;
  hhHeld.forEach((k) => { d += k === "left" ? -1 : k === "right" ? 1 : 0; });
  return Math.sign(d);
}
function handheldTick() {
  if (!handheldOn) return;
  const next = handheldStep(hh, handheldDir(), hhJump);
  hhJump = false;
  hh = next;
  if (next.jumped) buzzKind("jump");
  if (next.collected) {
    prefs.handheldCoins = hh.coins; if (hh.coins <= 22) prefs.shekels += 1; save(); // first 22 coins pay, then coins are the reward
    buzzKind("collect"); chime(); sparkles(); syncProfile(); syncHandheldUi();
    showGesture(hh.coins <= 22 ? `🪙 Letter coin ${hh.coins} — +1 Pure Shekel` : `🪙 Letter coin ${hh.coins}`);
    setStatus(hh.coins <= 22
      ? `Letter coin collected — ${hh.coins} in Handheld, +1 Pure Shekel (in-game only). Ride on, Be a light.`
      : `Letter coin collected — ${hh.coins} in Handheld. Shekel payout rests after 22; coins are the reward. Be a light.`);
  }
  drawHandheld();
  hhRaf = requestAnimationFrame(handheldTick);
}
function drawHandheld() {
  const canvas = document.getElementById("handheld-canvas") as HTMLCanvasElement | null;
  const g = canvas?.getContext("2d"); if (!canvas || !g) return;
  const w = canvas.width, h = canvas.height, floor = h - 64;
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#123a8f"); sky.addColorStop(.6, "#38bdf8"); sky.addColorStop(1, "#f2c94c");
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(255,233,168,.95)"; g.beginPath(); g.arc(w * .86, h * .16, 26, 0, Math.PI * 2); g.fill();
  // Shalom Town stone towers + gold dome, cross only.
  const towers: [number, number, string][] = [[.03, .42, "#d6c7a8"], [.16, .30, "#9db8d2"], [.30, .48, "#e7d8b7"], [.58, .34, "#b8c7dd"], [.72, .46, "#e2cf9f"], [.86, .32, "#a9c6de"]];
  towers.forEach(([x, th, c]) => { g.fillStyle = c; g.fillRect(w * x, floor - h * th, w * .09, h * th);
    g.fillStyle = "rgba(255,243,196,.95)";
    for (let r = 0; r < 4; r++) for (let col = 0; col < 3; col++) g.fillRect(w * (x + .014 + col * .028), floor - h * th + 12 + r * 22, 6, 8); });
  g.fillStyle = "#f2c94c"; g.beginPath(); g.arc(w * .5, floor - h * .34, 44, Math.PI, 0); g.fill();
  g.fillRect(w * .5 - 46, floor - h * .34, 92, h * .34);
  g.fillStyle = "#7c2d12"; g.font = "900 30px system-ui"; g.textAlign = "center";
  g.fillText("✝", w * .5, floor - h * .34 - 52);
  g.fillStyle = "#6d665c"; g.fillRect(0, floor, w, 64);
  g.fillStyle = "#0e7490"; g.fillRect(0, floor + 40, w, 24);
  // Letter coin to collect.
  const cx = hh.coinX * w, cy = floor - 44;
  g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(cx, cy, 20, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#b8860b"; g.lineWidth = 4; g.stroke();
  g.fillStyle = "#7c2d12"; g.font = "900 24px system-ui"; g.fillText("א", cx, cy + 8);
  // Rider on hoverboard.
  const px = hh.x * w, py = floor - hh.y * h * 1.6;
  g.fillStyle = "rgba(56,189,248,.45)"; g.beginPath(); g.ellipse(px, py + 4, 34, 8, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#1fd1c1"; g.fillRect(px - 42, py - 8, 84, 11);
  g.font = "44px system-ui"; g.fillText("🧑🏽‍🦱", px, py - 14);
  g.fillStyle = "rgba(4,20,50,.82)"; g.fillRect(10, 10, 330, 40);
  g.fillStyle = "#ffe9a8"; g.textAlign = "left"; g.font = "900 17px system-ui";
  g.fillText(`Shalom Town · 🪙 ${hh.coins} · hold pad to ride`, 20, 36);
}
/* Translucent knobs: hold dpad/stick to ride, ABXY jump.
 * Pointer capture per knob; release/cancel always frees. */
document.querySelectorAll<HTMLButtonElement>("[data-pad]").forEach((b) => {
  const kind = b.dataset.pad ?? "";
  const release = () => { b.classList.remove("held"); if (kind === "left" || kind === "right") hhHeld.delete(kind); };
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation(); // both thumbs belong to the pad
    try { b.setPointerCapture(e.pointerId); } catch { /* mouse */ }
    b.classList.add("held");
    if (kind === "left" || kind === "right") hhHeld.add(kind);
    else if (kind === "jump" || kind === "up") hhJump = true;
    else if (kind === "down" && hh.y > 0) hh = { ...hh, vy: Math.min(hh.vy, -0.03) };
  });
  b.addEventListener("pointerup", release);
  b.addEventListener("pointercancel", release);
  b.addEventListener("lostpointercapture", release);
  b.addEventListener("click", (e) => { if (e.detail === 0 && (kind === "jump" || kind === "up")) hhJump = true; });
});
document.querySelectorAll<HTMLButtonElement>("[data-stick]").forEach((b) => {
  let active = 0;
  const setDir = (e: PointerEvent) => {
    const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2);
    hhHeld.delete("left"); hhHeld.delete("right");
    b.classList.toggle("held-left", dx < -8); b.classList.toggle("held-right", dx > 8);
    if (dx < -8) hhHeld.add("left"); else if (dx > 8) hhHeld.add("right");
  };
  const release = () => { active = 0; hhHeld.delete("left"); hhHeld.delete("right"); b.classList.remove("held-left", "held-right"); };
  b.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); active = e.pointerId;
    try { b.setPointerCapture(e.pointerId); } catch { /* mouse */ } setDir(e); });
  b.addEventListener("pointermove", (e) => { if (e.pointerId === active) setDir(e); });
  b.addEventListener("pointerup", release);
  b.addEventListener("pointercancel", release);
  b.addEventListener("lostpointercapture", release);
});
window.addEventListener("keydown", (e) => {
  if (!handheldOn) return;
  const t = e.target as HTMLElement;
  if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
  if (e.key === "ArrowLeft") { hhHeld.add("left"); e.preventDefault(); e.stopPropagation(); }
  else if (e.key === "ArrowRight") { hhHeld.add("right"); e.preventDefault(); e.stopPropagation(); }
  else if (e.key === " " || e.key === "ArrowUp") { hhJump = true; e.preventDefault(); e.stopPropagation(); }
  else if (e.key === "Escape") exitHandheld();
}, true);
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft") hhHeld.delete("left");
  if (e.key === "ArrowRight") hhHeld.delete("right");
});
/* Drag a clear case into the nearest glowing bay slot; drag a
 * slot cartridge out to eject only that slot. Tap keeps meaning. */
function cartGhost(cart: Cartridge, x: number, y: number): HTMLElement {
  const el = document.createElement("div");
  el.className = "cart-ghost"; el.setAttribute("aria-hidden", "true"); el.style.setProperty("--cart", cart.color);
  el.style.left = `${x}px`; el.style.top = `${y}px`;
  const look70 = cartLook70(cart.id); el.innerHTML = `<span class="cart-pie-slice70"></span><span lang="he">${cart.letter}</span><small>${look70?.icon ?? cart.icon} ${look70?.name ?? cart.name}</small><small class="cart-title70">${look70?.title ?? ""}</small>`;
  document.body.append(el); return el;
}
function nearestBaySlot(x: number, y: number): CartSlotId | null {
  /* v3.0 hold shelf: drop on the held Duo itself — left half
   * Slot 1, right half Slot 2. */
  if (typeof lookView !== "undefined" && lookView === "duo3d")
    return holdShelfDrop(x, y, window.innerWidth, window.innerHeight);
  let best: CartSlotId | null = null, bestDist = Infinity;
  document.querySelectorAll<HTMLElement>(".bay-slot").forEach((btn) => {
    const r = btn.getBoundingClientRect();
    if (!cartNearBay(x, y, r)) return;
    const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
    if (d < bestDist) { bestDist = d; best = cartSlotId(Number(btn.dataset.slot)); }
  });
  return best;
}
let bayDragNear: CartSlotId | null = null;
function markBayDrag(slot: CartSlotId | null) {
  if (slot !== bayDragNear) { bayDragNear = slot; if (slot) buzzKind("seat"); }
  document.querySelectorAll<HTMLElement>(".bay-slot")
    .forEach((b) => b.classList.toggle("drag-near", Number(b.dataset.slot) === slot));
  document.getElementById("inserted-cartridges")?.classList.toggle("drag-near", slot !== null);
}
function attachCartDrag(btn: HTMLButtonElement, cart: Cartridge) {
  let drag: { id: number; x: number; y: number; lastY: number; moved: number; ghost: HTMLElement | null; scroll: boolean; holdTimer: number; grabbed: boolean } | null = null;
  const inLibrary = () => Boolean(btn.closest("#cartridge-shelf"));
  btn.addEventListener("pointerdown", (e) => {
    if (drag) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastY: e.clientY, moved: 0, ghost: null, scroll: false, holdTimer: 0, grabbed: !inLibrary() };
    /* v4.3 the finger is ours from the start: capture always,
     * touch-action none in CSS, manual scroll until hold-grab
     * — native pan-y used to cancel the grabbed drag. */
    try { btn.setPointerCapture(e.pointerId); } catch { /* mouse */ }
    if (inLibrary()) {
      const d = drag;
      d.holdTimer = window.setTimeout(() => {
        if (drag === d && d.moved <= CART_TAP_PX && !d.scroll) { d.grabbed = true; buzzKind("grab");
          d.ghost ??= cartGhost(cart, d.x, d.y); showGesture("💎 Grabbed — drag onto Pie Duo"); }
      }, 320);
    }
  });
  btn.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    if (drag.moved > CART_TAP_PX && drag.holdTimer) { window.clearTimeout(drag.holdTimer); drag.holdTimer = 0; }
    if (!drag.grabbed) { // Library: manual scroll until hold-grab, tap still inserts
      if (drag.moved > CART_TAP_PX) {
        drag.scroll = true;
        const scroller = btn.closest<HTMLElement>(".screen");
        if (scroller) scroller.scrollTop -= e.clientY - drag.lastY;
        suppressClickUntil = performance.now() + 300;
      }
      drag.lastY = e.clientY; return;
    }
    // Vertical-first swipe scrolls Pie OS; drag up/sideways carries the case.
    if (!drag.ghost && !drag.scroll && Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx) * 1.4 && dy > 0 && !inLibrary()) drag.scroll = true;
    if (drag.scroll) {
      const scroller = btn.closest<HTMLElement>(".screen");
      if (scroller) scroller.scrollTop -= e.clientY - drag.lastY;
      drag.lastY = e.clientY; suppressClickUntil = performance.now() + 300; return;
    }
    drag.lastY = e.clientY;
    if (drag.moved <= CART_TAP_PX) return; // v4.4 sloppy tap still inserts
    suppressClickUntil = performance.now() + 400;
    if (!drag.ghost) buzzKind("grab");
    drag.ghost ??= cartGhost(cart, e.clientX, e.clientY);
    drag.ghost.style.left = `${e.clientX}px`; drag.ghost.style.top = `${e.clientY}px`;
    const slot = nearestBaySlot(e.clientX, e.clientY);
    markBayDrag(slot);
    showGesture(slot ? `💎 Let go — Slot ${slot}` : "💎 Drag onto Pie Duo");
  });
  const end = (e: PointerEvent, cancelled: boolean) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.holdTimer) window.clearTimeout(drag.holdTimer);
    if (cancelled && drag.moved > CART_TAP_PX) suppressClickUntil = performance.now() + 350; // scroll never inserts
    const moved = drag.scroll || !drag.grabbed ? 0 : Math.max(drag.moved, drag.ghost ? CART_TAP_PX + 1 : 0);
    drag.ghost?.remove(); drag = null;
    markBayDrag(null);
    if (cancelled || moved <= CART_TAP_PX) return;
    suppressClickUntil = performance.now() + 400;
    const slot = nearestBaySlot(e.clientX, e.clientY);
    const inside = cartInside(cart.id);
    if (slot && inside === slot) openCartridge(slot);
    else if (slot && inside) { // already in other slot: never duplicate
      prefs.cartTargetSlot = inside; save(); syncCartridgeUi(); openCartridge(inside);
      setStatus(`${cart.name} is already inside Slot ${inside} — opened there, never duplicated into Slot ${slot}.`);
    }
    else if (slot) loadCartridge(cart.id, true, slot);
    else { buzzKind("tap"); showGesture("💎 Back in Library"); setStatus("Drag onto Pie Duo, or tap."); }
  };
  btn.addEventListener("pointerup", (e) => end(e, false));
  btn.addEventListener("pointercancel", (e) => end(e, true));
  btn.addEventListener("lostpointercapture", (e) => end(e, true));
}
document.querySelectorAll<HTMLButtonElement>("[data-bay-main]").forEach((btn) => {
  const slot = cartSlotId(Number(btn.dataset.bayMain));
  let drag: { id: number; x: number; y: number; moved: number; ghost: HTMLElement | null } | null = null;
  btn.addEventListener("pointerdown", (e) => {
    if (drag || !cartInSlot(bayState(), slot)) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, ghost: null };
    try { btn.setPointerCapture(e.pointerId); } catch { /* mouse */ }
  });
  btn.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
    if (drag.moved <= 10) return;
    const loaded = cartridge(cartInSlot(bayState(), slot)); if (!loaded) return;
    suppressClickUntil = performance.now() + 400;
    if (!drag.ghost) buzzKind("grab");
    drag.ghost ??= cartGhost(loaded, e.clientX, e.clientY);
    drag.ghost.style.left = `${e.clientX}px`; drag.ghost.style.top = `${e.clientY}px`;
    const out = !cartNearBay(e.clientX, e.clientY, btn.getBoundingClientRect());
    if (out && !btn.classList.contains("drag-out")) buzzKind("seat");
    btn.classList.toggle("drag-out", out);
    showGesture(`⏏ Let go to eject Slot ${slot}`);
  });
  const endBay = (e: PointerEvent, cancelled: boolean) => {
    if (!drag || e.pointerId !== drag.id) return;
    const moved = drag.moved, loadedId = cartInSlot(bayState(), slot);
    drag.ghost?.remove(); drag = null; btn.classList.remove("drag-out");
    if (cancelled || moved <= 10) return;
    suppressClickUntil = performance.now() + 400;
    const near = cartNearBay(e.clientX, e.clientY, btn.getBoundingClientRect());
    if (cartDragOutcome(moved, near, loadedId, loadedId ?? "") === "eject") unloadCartridge(slot);
    else showGesture(`💎 Still inside Slot ${slot}`);
  };
  btn.addEventListener("pointerup", (e) => endBay(e, false));
  btn.addEventListener("pointercancel", (e) => endBay(e, true));
  btn.addEventListener("lostpointercapture", (e) => endBay(e, true));
});

/* Deck Space peek: Fill -> desk -> office -> cinema -> Zen -> Fill. */
const SPACE_CYCLE: OfficeViewId[] = ["duo3d", "home", "desk", "office", "cinema", "zen"];
document.getElementById("dock-library")?.addEventListener("click", () => {
  if (handheldOn) { showGesture("🎮 Exit handheld first"); return; }
  openInfo("library"); showGesture("💎 Library");
});
document.getElementById("dock-space")?.addEventListener("click", () => {
  if (handheldOn) { showGesture("🎮 Exit handheld first"); setStatus("Handheld is in your hands — Exit handheld, then peek at the space."); return; }
  const next = SPACE_CYCLE[(SPACE_CYCLE.indexOf(lookView) + 1) % SPACE_CYCLE.length];
  applyView(next);
  showGesture(next === "home" ? "🥧 Pie OS full — one Pie Duo, screens live" : next === "duo3d" ? "🥧 Hold the one Pie Duo — shelf below, grab a cartridge" : `🌍 Space peek — ${next}`);
});
document.getElementById("dock-span")?.addEventListener("click", () => {
  if (handheldOn) { showGesture("🎮 Exit handheld first"); return; }
  applyDisplayMode(prefs.displayMode === "unified" ? "dual" : "unified");
});
/* v3.5 hideable bottom buttons (Cohen): deck hides to a slim
 * gold handle; tap or swipe the handle to bring it back.
 * Choice kept; the handle never leaves thumb reach. */
function syncDockHidden() {
  document.body.classList.toggle("dock-hidden", prefs.dockHidden);
  const show = document.getElementById("dock-show");
  if (show) { show.hidden = !prefs.dockHidden;
    show.setAttribute("aria-expanded", String(!prefs.dockHidden)); }
  const hide = document.getElementById("dock-hide");
  if (hide) hide.setAttribute("aria-expanded", String(!prefs.dockHidden));
}
function setDockHidden(hidden: boolean) {
  prefs.dockHidden = hidden; save(); syncDockHidden(); buzz();
  showGesture(hidden ? "⌄ Buttons hidden — tap the gold handle" : "⌃ Buttons back");
  setStatus(hidden ? "Bottom buttons hidden — tap or swipe up the slim gold handle to bring them back."
    : "Bottom buttons back on the Pie Duo deck.");
}
document.getElementById("dock-hide")?.addEventListener("click", () => setDockHidden(true));
document.querySelectorAll<HTMLButtonElement>("[data-forward]").forEach((b) =>
  b.addEventListener("click", () => document.getElementById(b.dataset.forward ?? "")?.click())); // v3.8 dock-more lives in Customize
document.getElementById("home-hide-dock")?.addEventListener("click", () => setDockHidden(true));
document.querySelectorAll<HTMLButtonElement>("[data-screen-mode]").forEach((b) =>
  b.addEventListener("click", () => applyDisplayMode(b.dataset.screenMode ?? "dual")));
{
  const handle = document.getElementById("dock-show");
  let startY: number | null = null;
  handle?.addEventListener("pointerdown", (e) => { startY = e.clientY; });
  handle?.addEventListener("pointercancel", () => { startY = null; }); // v4.3 no stale swipe
  handle?.addEventListener("pointerup", (e) => {
    const dy = startY === null ? 0 : e.clientY - startY; startY = null;
    if (dy < 24) setDockHidden(false); // tap or swipe up shows; swipe down keeps hidden
  });
  const deck = document.getElementById("duo-deck");
  let deckY: number | null = null;
  deck?.addEventListener("pointerdown", (e) => {
    deckY = (e.target as HTMLElement).closest("button") ? null : e.clientY; // v4.3 button drags never hide
  });
  deck?.addEventListener("pointerup", (e) => {
    if (deckY !== null && e.clientY - deckY > 56) setDockHidden(true); // swipe deck down hides
    deckY = null;
  });
  deck?.addEventListener("pointercancel", () => { deckY = null; });
}
document.getElementById("dock-duo3d")?.addEventListener("click", () => {
  if (handheldOn) { showGesture("🎮 Exit handheld first"); setStatus("Handheld is in your hands — Exit handheld, then hold the 3D Pie Duo."); return; }
  if (lookView === "duo3d") { applyView("home"); showGesture("🥧 Pie OS full — one Pie Duo only"); }
  else { applyView("duo3d"); showGesture("🥧 Hold the one Pie Duo — grab a cartridge from the shelf"); }
});
/* v3.2 visible gold edge handles (Cohen: gestures incorrect):
 * drag a handle inward to close the held Duo yourself, outward
 * to open. Plain feedback while it happens; tap never closes. */
document.querySelectorAll<HTMLButtonElement>("[data-hold-edge]").forEach((btn) => {
  const side = btn.dataset.holdEdge === "right" ? "right" : "left";
  let drag: { id: number; x: number; moved: number } | null = null;
  btn.addEventListener("pointerdown", (e) => {
    if (drag) return;
    if (prefs.viewLock) { poseBlocked("fold"); return; }
    if (!prefs.gestures.hingeSwipe) { showGesture("🥧 Drag is off — Customize → Gesture options, or use Close/Open"); return; }
    drag = { id: e.pointerId, x: e.clientX, moved: 0 };
    try { btn.setPointerCapture(e.pointerId); } catch { /* mouse */ }
    e.preventDefault(); e.stopPropagation();
  });
  btn.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x; drag.x = e.clientX; drag.moved += Math.abs(dx);
    applyHinge(holdFoldDeg(hingeDeg, dx, side), false);
    if (drag.moved > 12) showGesture(hingeDeg < 90 ? `🥧 Closing Pie Duo yourself ${Math.round(hingeDeg)}°` : `🥧 Opening Pie Duo yourself ${Math.round(hingeDeg)}°`);
  });
  const endEdge = (e: PointerEvent, cancelled: boolean) => {
    if (!drag || e.pointerId !== drag.id) return;
    const moved = drag.moved; drag = null;
    if (cancelled) return; // cancel never proves, never snaps
    if (moved > 18) { applyHinge(snapHinge(hingeDeg, 0), false); proofGesture("hinge"); save(); buzz(); }
    else showGesture("🥧 Drag the gold edge inward to close, outward to open");
  };
  btn.addEventListener("pointerup", (e) => endEdge(e, false));
  btn.addEventListener("pointercancel", (e) => endEdge(e, true));
});
$("btn-cart-open").addEventListener("click", () => openCartridge());
$("btn-cart-unload").addEventListener("click", () => unloadCartridge());


/* v1.3 fullscreen + screen focus + layout rotate. Fullscreen
 * needs a tap in every browser, so preference is restored and
 * labelled; screen-focus restores by itself. */
function syncDisplayButtons() {
  document.body.dataset.displayOrientation = prefs.displayOrientation;
  document.body.classList.toggle("screen-focus", prefs.screenFocus);
  const fs = document.getElementById("btn-fullscreen"), sf = document.getElementById("btn-screen-focus"),
    dockFs = document.getElementById("dock-fullscreen"), rot = document.getElementById("btn-rotate-layout");
  if (fs) { fs.textContent = document.fullscreenElement ? "⛶ Exit full screen" : "⛶ Full screen"; fs.setAttribute("aria-pressed", String(Boolean(document.fullscreenElement))); }
  if (dockFs) dockFs.setAttribute("aria-pressed", String(Boolean(document.fullscreenElement) || prefs.screenFocus));
  if (sf) sf.setAttribute("aria-pressed", String(prefs.screenFocus));
  if (rot) rot.textContent = `↻ Rotate layout — ${displayOrientation(prefs.displayOrientation).name}`;
}
function applyDisplayOrientation(announce = true) {
  prefs.displayOrientation = displayOrientation(prefs.displayOrientation).id; save(); syncDisplayButtons(); syncLayoutPose();
  if (announce) setStatus(`${displayOrientation(prefs.displayOrientation).name} — ${displayOrientation(prefs.displayOrientation).plain}. Both screens side by side.`);
}
function applyScreenFocus(announce = true) {
  save(); syncDisplayButtons(); syncLayoutPose();
  if (announce) setStatus(prefs.screenFocus ? "Screen-focus on — desk hidden, Pie Duo screens fill your view. Tap Full in dock to exit." : "Screen-focus off — office and cinema space back.");
}
async function toggleFullscreen() {
  if (poseBlocked("zoom")) return;
  try {
    if (document.fullscreenElement) { await document.exitFullscreen(); prefs.fullscreenPref = false; }
    else { await document.documentElement.requestFullscreen(); prefs.fullscreenPref = true; }
    save(); syncDisplayButtons(); setStatus(document.fullscreenElement ? "Full screen on — Pie Duo fills the display." : "Full screen off — preference saved.");
  } catch {
    prefs.screenFocus = true; applyScreenFocus(false);
    setStatus("Browser would not allow true full screen here — screen-focus is on instead, Pie Duo fills your view.");
  }
}
document.addEventListener("fullscreenchange", syncDisplayButtons);
document.getElementById("dock-fullscreen")?.addEventListener("click", () => { void toggleFullscreen(); });
document.getElementById("btn-fullscreen")?.addEventListener("click", () => { void toggleFullscreen(); });
document.getElementById("btn-screen-focus")?.addEventListener("click", () => { if (poseBlocked("zoom")) return; prefs.screenFocus = !prefs.screenFocus; applyScreenFocus(); });
document.getElementById("btn-rotate-layout")?.addEventListener("click", () => {
  if (poseBlocked("orbit")) return;
  prefs.displayOrientation = nextDisplayOrientation(prefs.displayOrientation); applyDisplayOrientation(); showGesture(`↻ ${displayOrientation(prefs.displayOrientation).name} layout`);
});
document.getElementById("btn-office-style")?.addEventListener("click", () => {
  prefs.officeStyle = prefs.officeStyle === "walnut-stone" ? "quiet-glass" : "walnut-stone"; save();
  document.body.dataset.officeStyle = prefs.officeStyle; markRoomDirty?.();
  setStatus(`${officeStyle(prefs.officeStyle).name} — ${officeStyle(prefs.officeStyle).plain}. Pie Duo stays hero.`);
});

/* v6.1 Aurora Crystal floating panels (Cohen image): hexagon
 * chips on the left screen, one glass card expands, tap again
 * collapses. Duo centre, clean word-light OS, no dashboard. */
function syncAurora61() {
  const card = document.getElementById("aurora-card61");
  document.querySelectorAll<HTMLButtonElement>("[data-aurora-panel61]").forEach((b) => {
    const on = b.dataset.auroraPanel61 === prefs.panel61;
    b.setAttribute("aria-expanded", String(on)); b.classList.toggle("on", on);
  });
  if (!card) return;
  const panel = auroraPanel61(prefs.panel61);
  card.hidden = !panel;
  if (!panel) { card.innerHTML = ""; return; }
  const xp = xpTotal(progress()), lv = levelFromXp(xp);
  const chart = progressChart61(prefs.rpg["shalom-town"]?.letters58, prefs.goldCity60, prefs.goldMissions60, prefs.goldCollect60, prefs.restoredDistricts);
  const spec = pieDuoSpec61(prefs.shell, prefs.glass);
  const bars = chart.rows.map((r) => `<span class="aurora-bar61"><small>${esc(r.name)} ${r.value}/${r.total}</small><i style="width:${r.pct}%"></i></span>`).join("");
  const body = panel.id === "profile"
    ? `<strong>✝️ Cohen</strong><small>Cohen Laban Series · Level ${lv.level} · ${xp} XP · 🪙 ${prefs.shekels} Pure Shekels (in-game)</small><small>🌍🧩 Be a light. Be saved.</small>`
    : panel.id === "activity" ? `<strong>◈ Activity Feed</strong><small>${esc(activityFeed61(prefs.notices, prefs.recents).plain)}</small>`
    : panel.id === "charts" ? `<strong>⬡ Progress</strong>${bars}`
    : panel.id === "media" ? `<strong>▶ Media</strong><small>Music your files · Cinema Wall not IMAX · Library cartridges</small><span class="aurora-media61"><button type="button" data-aurora-door61="music">🎵 Music</button><button type="button" data-aurora-door61="movies">🎬 Cinema</button><button type="button" data-aurora-door61="library">💎 Library</button></span>`
    : panel.id === "specs" ? `<strong>⬢ Pie Duo Specs</strong>${spec.rows.slice(0, 4).map((r) => `<small><b>${esc(r.name)}:</b> ${esc(r.value)}</small>`).join("")}<small>Full specs in Settings + Pause.</small>`
    : `<strong>✋ Behaviour</strong><small>${esc(spec.rows.find((r) => r.id === "behaviour")?.value ?? "")}</small>`;
  card.innerHTML = body;
  card.querySelectorAll<HTMLButtonElement>("[data-aurora-door61]").forEach((b) =>
    b.addEventListener("click", () => { buzz(); openInfo(b.dataset.auroraDoor61 ?? "home"); }));
}
document.querySelectorAll<HTMLButtonElement>("[data-aurora-panel61]").forEach((b) => {
  b.addEventListener("click", () => {
    const step = auroraPanelStep61(prefs.panel61, b.dataset.auroraPanel61);
    prefs.panel61 = step.panel61; save(); buzz(); playCue("ui"); syncAurora61(); setStatus(step.plain);
  });
  b.addEventListener("mouseenter", () => b.classList.add("hover61"));
  b.addEventListener("mouseleave", () => b.classList.remove("hover61"));
  b.addEventListener("focus", () => b.classList.add("hover61"));
  b.addEventListener("blur", () => b.classList.remove("hover61"));
});

/* ---------- Customize: views, glass, shell, options, blueprint ---------- */
const customizeEl = $("customize");
let preCustomizeYaw = 0, preCustomizePitch = 0; // audit: Customize must not destroy saved rotate
const setCustomize = (open: boolean, targetId?: string) => {
  if (open) penReturn(" — Customize");
  if (open && handheldOn) { showGesture("🎮 Exit handheld first"); setStatus("Handheld sideways — Exit handheld, then Customize."); return; }
  if (open && (flipped || hingeState(hingeDeg) === "closed")) {
    showGesture(flipped ? "↻ Flip back first — gold dock" : "◐ Open Pie Duo first — gold dock");
    setStatus(flipped ? "Pie Duo is flipped — tap ↻ Flip in the gold dock, then Customize." : "Pie Duo is closed — tap ◐ Open in the gold dock, then Customize.");
    return;
  }
  customizeEl.hidden = !open;
  if (open && prefs.viewLock) { preCustomizeYaw = prefs.deviceYaw; preCustomizePitch = prefs.devicePitch; customizePoseTouched = true; } // locked: Customize never straightens the Duo
  else if (open) { preCustomizeYaw = prefs.deviceYaw; preCustomizePitch = prefs.devicePitch; customizePoseTouched = false; laptopPose = false; viewScale = 1; deviceScale = prefs.deviceScale; applyDeviceScale();
    const r = document.documentElement.style; r.setProperty("--device-yaw", "0deg"); r.setProperty("--device-pitch", "0deg");
    $("rotate-deg").textContent = "0°"; $("tilt-deg").textContent = "0°";
    ($("rotate-slider") as HTMLInputElement).value = "0"; ($("tilt-slider") as HTMLInputElement).value = "0"; } // v1.7 view-only: saved rotate never destroyed
  else if (!customizePoseTouched) { const r = document.documentElement.style;
    r.setProperty("--device-yaw", `${preCustomizeYaw}deg`); r.setProperty("--device-pitch", `${preCustomizePitch}deg`);
    $("rotate-deg").textContent = `${Math.round(preCustomizeYaw)}°`; $("tilt-deg").textContent = `${Math.round(preCustomizePitch)}°`;
    ($("rotate-slider") as HTMLInputElement).value = String(preCustomizeYaw); ($("tilt-slider") as HTMLInputElement).value = String(preCustomizePitch); syncGlitter(); } // restore your turn
  syncOverlayInert(); syncLayoutPose();
  $("btn-customize").setAttribute("aria-expanded", String(open));
  if (open) {
    const target = targetId ? document.getElementById(targetId) : null;
    if (target) customizeEl.scrollTo({ top: Math.max(0, target.offsetTop - 64) });
    $("btn-customize-close").focus();
  } else if ((document.activeElement as HTMLElement | null)?.closest?.("#customize")) $("btn-customize").focus();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !customizeEl.hidden) setCustomize(false);
});
$("btn-customize").addEventListener("click", () => setCustomize(customizeEl.hidden));
$("btn-ar-customize").addEventListener("click", () => { setCustomize(false); openInfo("ar"); });
document.getElementById("ar-stop")?.addEventListener("click", () => stopAr());
$("btn-customize-close").addEventListener("click", () => setCustomize(false));

let lookView: OfficeViewId = "duo3d";
let baseYaw = 0, targetBaseYaw = 0;
const VIEW_YAW: Record<OfficeViewId, number> = {
  duo3d: 0, screen: 0, desk: 0, office: 0.52, cinema: -0.52, walls: Math.PI, zen: 0, home: 0,
};
function applyView(id: OfficeViewId) {
  /* v2.6 never blank: if the 3D room failed, duo3d would hide
   * the DOM screens over a dead canvas — fall through to the
   * reference home with Pie OS live on both screens. */
  if (id === "duo3d" && roomFailed) { applyView("home"); setStatus("3D room paused on this device — Pie OS live on both screens, never blank. Be a light. Be saved."); return; }
  if (poseBlocked("orbit")) return;
  lookView = id; prefs.lookView = id; if (poseForceDepth === 0) prefs.pickedUp = id === "home" || id === "screen" || id === "duo3d"; save(); syncPickupUi();
  document.body.classList.toggle("duo3d", id === "duo3d");
  const d3 = document.getElementById("dock-duo3d"); if (d3) { d3.setAttribute("aria-pressed", String(id === "duo3d")); d3.textContent = id === "duo3d" ? "Use" : "Hold"; }
  syncDuo3D?.(); paintDuo3DScreens?.(); syncEnvShelf3D?.(); // boot/import/handheld preserve pickedUp
  if (id === "zen") { if (zenPeekRestore === null) zenPeekRestore = prefs.zenCalm; applyZen(true, false); }
  else if (zenPeekRestore !== null && id === "home") { const z = zenPeekRestore; zenPeekRestore = null; if (prefs.zenCalm !== z) applyZen(z, false); }
  // Shortest turn: walls (pi) back to home (0) must not sweep long way.
  let turn = VIEW_YAW[id] - baseYaw;
  while (turn > Math.PI) turn -= Math.PI * 2;
  while (turn < -Math.PI) turn += Math.PI * 2;
  targetBaseYaw = baseYaw + turn;
  const widePose = device.dataset.layout === "wide";
  const fillPose = device.dataset.layout === "fill";
  viewScale = id === "duo3d" ? 1 : /* v3.2 full size: shelf + dock in thumb reach, never shrunk */ id === "screen" || id === "home" ? 1
    : fillPose ? (id === "office" || id === "cinema" ? 0.72 : 0.62)
    : widePose ? (id === "office" || id === "cinema" ? 0.92 : 0.88)
    : id === "desk" || id === "walls" || id === "zen" ? 0.68
    : id === "office" || id === "cinema" ? 0.8 : 1;
  applyDeviceScale(); // user pinch zoom survives view changes
  document.querySelectorAll<HTMLButtonElement>("#views button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === id)));
  setStatus(id === "duo3d" ? "🥧 One Pie Duo in your hands — drag it to turn, drag a gold edge inward to close it yourself or outward to open, grab a cartridge from the shelf below and drag it up onto the Duo to insert, tap a screen and Pie OS opens full. Be a light. Be saved."
    : id === "screen" ? "Look at screen — both Pie OS screens, gold hinge crease."
    : id === "desk" ? "Look at desk — office one side, giant cinema the other, Pie Duo centre."
    : id === "office" ? "Office side — desk, monitor, lamp, skyline, and the crystal cartridge shelf in the office space: grab one and drag it onto Pie Duo to insert."
    : id === "cinema" ? "Theater side — Giant Pie Cinema Wall (original, not IMAX), curtains, seats, and the crystal cartridge shelf in the theater space: grab one and drag it onto Pie Duo."
    : id === "walls" ? "Other walls — entry wall behind you, your choice. North wall is behind Pie Duo at Home view."
    : id === "zen" ? "🌿 Zen Calm — quiet garden around Pie Duo. Bamboo, lanterns, still pond. Be a light. Be saved."
    : "Home view — one Pie Duo, Pie OS live on both screens, no second Duo behind them.");
  if (id !== "zen") { buzz(); chime(); } // Zen entry stays quiet
}
/* v2.2: leaving the 3D device for full Pie OS. Direct (not
 * applyView) so a tap on the 3D screens always lands in a
 * functioning OS, even under Lock view. */
function exitDuo3D() {
  lookView = "home"; prefs.lookView = "home"; targetBaseYaw = 0; viewScale = 1;
  document.body.classList.remove("duo3d");
  const d3 = document.getElementById("dock-duo3d");
  if (d3) { d3.setAttribute("aria-pressed", "false"); d3.textContent = "🥧 Hold"; }
  document.querySelectorAll<HTMLButtonElement>("#views button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === "home")));
  applyDeviceScale(); save(); syncDuo3D?.();
}
function openDeskProp(id: string) {
  const d = DESK_PROPS.find((x) => x.id === id); if (!d) return;
  if (d.id === "psalms-quest") { // named destination: Bible-study book, both places kept
    prefs.bookPlaces[prefs.bookId] = prefs.bookSpread;
    prefs.bookId = "bible-study-companion";
    prefs.bookSpread = prefs.bookPlaces[prefs.bookId] ?? 0; save();
  }
  openInfo(d.door);
}
/* v1.5 Claude desk lesson: Reset view lands Book 135 front. */
function resetView() {
  if (poseBlocked("fold")) return;
  const pose = resetViewPose();
  setFlipped(false, false);
  viewScale = 1; deviceScale = 1; applyDeviceScale(); // known good pose: full size again
  applyRotate(pose.yaw, pose.pitch, false);
  applyView(pose.view);
  applyHinge(pose.hingeDeg, false);
  buzz(); showGesture("⌂ Reset view — Book 135°, screens to you");
  setStatus("Reset view — Pie Duo Book 135°, front, full size, home view, Pie OS live on both screens.");
}
function syncDeskProps() {
  const el = document.getElementById("desk-props");
  if (el) el.hidden = !prefs.deskProps;
  const frame = deskFrame(window.innerWidth, window.innerHeight);
  device.dataset.frame = frame.mode;
}
window.addEventListener("resize", syncDeskProps);
document.getElementById("btn-reset-view")?.addEventListener("click", () => { setCustomize(false); resetView(); });
OFFICE_VIEWS.forEach((v) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = v.label;
  b.dataset.view = v.id; b.title = v.plain; b.setAttribute("aria-pressed", String(v.id === "home"));
  b.addEventListener("click", () => { applyView(v.id); setCustomize(false); }); $("views").append(b);
});
/* Other walls: north + entry choosers. Painters register from 3D. */
function applyWall(side: "north" | "entry", id: string, announce = true) {
  const w = wallOption(id);
  if (side === "north") { prefs.wallNorth = w.id; paintWallNorth?.(w.id); }
  else { prefs.wallEntry = w.id; paintWallEntry?.(w.id); }
  save();
  document.querySelectorAll<HTMLButtonElement>(`#wall-${side} button`)
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.wall === w.id)));
  if (announce) setStatus((side === "north" ? paintWallNorth : paintWallEntry)
    ? `${side === "north" ? "North wall" : "Entry wall"}: ${w.name} — ${w.plain}. Office and cinema sides stay.`
    : `${w.name} chosen — 3D room paused on this device, Pie OS on the screens still works.`);
}
(["north", "entry"] as const).forEach((side) => {
  WALL_OPTIONS.forEach((w) => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = w.name;
    b.dataset.wall = w.id; b.title = w.plain;
    b.setAttribute("aria-label", `${side === "north" ? "North wall" : "Entry wall"} — ${w.name}: ${w.plain}`);
    b.addEventListener("click", () => { buzz(); applyWall(side, w.id); chime(); });
    $(`wall-${side}`).append(b);
  });
});
HINGE_PRESETS.forEach((p) => {
  const b = document.createElement("button"); b.type = "button";
  b.textContent = `${p.label} ${p.deg}°`; b.dataset.deg = String(p.deg);
  b.setAttribute("aria-label", `Hinge ${p.label} ${p.deg} degrees`);
  b.addEventListener("click", () => { if (p.id === "laptop") applyLaptopMode(); else { buzz(); applyHinge(p.deg); } });
  $("hinge-presets").append(b);
});
$("hinge-slider").addEventListener("input", (e) => { device.classList.add("gesturing"); applyHinge(Number((e.target as HTMLInputElement).value), false); showGesture(`🥧 Hinge ${Math.round(hingeDeg)}°`); });
$("hinge-slider").addEventListener("change", () => device.classList.remove("gesturing"));

function applyGlass(id: string) {
  const t = glassTheme(id); prefs.glass = t.id; save();
  const r = document.documentElement.style;
  r.setProperty("--glass-bg", t.glassBg); r.setProperty("--glass-border", t.glassBorder);
  r.setProperty("--accent", t.accent); r.setProperty("--glow", t.glow);
  document.querySelectorAll<HTMLButtonElement>("#glass-themes button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.glass === t.id)));
  document.body.dataset.aurora61 = t.id === "aurora-crystal" ? "on" : "off"; syncAurora61();
  markRoomDirty?.(); setStatus(`${t.name} glass — ${t.plain}. Shell colour stays yours.`);
}
GLASS_THEMES.forEach((t) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = t.name;
  b.dataset.glass = t.id; b.title = t.plain;
  b.addEventListener("click", () => { buzz(); applyGlass(t.id); });
  $("glass-themes").append(b);
});
function syncWater() {
  const layer = document.getElementById("holy-water"); if (!layer) return;
  layer.innerHTML = waterBubbles(prefs.shell).map((b) =>
    `<span class="bubble" style="left:${b.x}%;top:${b.y}%;width:${b.r * 2}px;height:${b.r * 2}px;animation-delay:${b.delay}s"></span>`).join("");
  layer.dataset.shell = prefs.shell;
}
function applyShell(id: string) {
  const c = shellColor(id); prefs.shell = c.id; save(); syncWater();
  document.documentElement.style.setProperty("--shell", c.hex);
  document.documentElement.style.setProperty("--shell-glow", c.hex);
  $("shell-name").textContent = `${c.name} — clear translucent shell, gold trim, holy-water bubbles inside. Idle glow follows this colour.`;
  if (flipped) $("back-color").textContent = `${c.name} translucent shell · Pie OS rests on the other side`;
  if (shellMatRef) { shellMatRef.color.set(c.hex); shellMatRef.opacity = c.opacity; }
  if (arShellMatRef) { arShellMatRef.color.set(c.hex); arShellMatRef.opacity = c.opacity; }
  if (duoShellMatRef) { duoShellMatRef.color.set(c.hex); duoShellMatRef.opacity = c.opacity; }
  syncFirstDuoBench?.();
  document.querySelectorAll<HTMLButtonElement>("#shell-colors button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.shell === c.id)));
  markRoomDirty?.(); setStatus(`${c.name} — clear translucent shell frame and cartridges with gold trim.`);
}
SHELL_COLORS.forEach((c) => {
  const b = document.createElement("button"); b.type = "button"; b.className = "swatch";
  b.dataset.shell = c.id; b.title = c.name; b.setAttribute("aria-label", `${c.name} translucent shell`);
  b.style.setProperty("--sw", c.hex);
  b.addEventListener("click", () => { buzz(); applyShell(c.id); });
  $("shell-colors").append(b);
});
/* v0.5 larger screens + idle style + colour options easier to reach. */
function applyScreenSize(id: string, announce = true) {
  if (announce && poseBlocked("zoom")) return;
  const z = screenSize(id); prefs.screenSize = z.id; save();
  device.dataset.screenSize = z.id;
  document.querySelectorAll<HTMLButtonElement>("#screen-sizes button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.size === z.id)));
  syncLayoutPose(); syncOrientations();
  if (announce) { buzz(); showGesture(`🥧 Screens ${z.name}`); setStatus(`Pie Duo screens ${z.name} — ${z.plain}.${z.id === "wide" && currentApp !== "home" ? " Home shows the wide band." : ""}`); }
}
SCREEN_SIZES.forEach((z) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = `🥧 ${z.name}`;
  b.dataset.size = z.id; b.title = z.plain;
  b.setAttribute("aria-label", `Screen size ${z.name} — ${z.plain}`);
  b.addEventListener("click", () => applyScreenSize(z.id));
  $("screen-sizes").append(b);
});
/* v0.6 orientation utility: Fill Wide / Laptop / Book / Flat. */
function syncOrientations() {
  const cur = currentOrientation(hingeDeg, prefs.screenSize);
  document.querySelectorAll<HTMLButtonElement>("#orientations button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.orientation === cur)));
}
function applyOrientation(id: string) {
  if (handheldOn) { showGesture("🎮 Exit handheld first"); return; }
  if (poseBlocked("fold")) return;
  const o = ORIENTATIONS.find((x) => x.id === id) ?? ORIENTATIONS.find((x) => x.id === "book")!; // junk never closes the Duo
  if (flipped) setFlipped(false, false);
  laptopPose = o.id === "laptop";
  applyScreenSize(o.screenSize, false);
  applyHinge(o.hingeDeg, false);
  laptopPose = o.id === "laptop";
  applyRotate(prefs.deviceYaw, o.pitch, false);
  viewScale = 1; applyDeviceScale();
  syncLayoutPose(); syncOrientations(); setCustomize(false);
  buzz([10, 30, 10]); chime();
  showGesture(`🥧 ${o.name} orientation`);
  setStatus(`${o.name} orientation — ${o.plain}. Both Pie OS screens live, one unity.`);
}
ORIENTATIONS.forEach((o) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = `🧭 ${o.name}`;
  b.dataset.orientation = o.id; b.title = o.plain;
  b.setAttribute("aria-label", `Orientation ${o.name} — ${o.plain}`);
  b.addEventListener("click", () => applyOrientation(o.id));
  $("orientations").append(b);
});
/* v2.0 Display Manager (GPT Dual/Unified, controls on the Duo):
 * unified is one wash across both mounted screens — DOM, scroll,
 * focus and app state never move; gold hinge stays the fold
 * target, seam only rests. Lock freezes it like other poses. */
function applyDisplayMode(id: string, announce = true) {
  if (announce && poseBlocked("display")) return;
  if (announce && handheldOn) { showGesture("🎮 Exit handheld first"); setStatus("Handheld sideways — Exit handheld, then change Dual or Unified Display."); return; }
  const m = displayMode(id); prefs.displayMode = m.id; save();
  device.dataset.displayMode = m.id;
  device.classList.toggle("unified-display", m.id === "unified");
  document.querySelectorAll<HTMLButtonElement>("#display-modes button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.display === m.id)));
  syncLayoutPose(); syncOverlayInert(); syncSpanScreen(); paintDuo3DScreens?.();
  if (announce) { buzz(); showGesture(m.id === "unified" ? "▭ Single — one continuous screen" : "▦ Dual — two screens"); setStatus(m.id === "unified" ? "▭ Single — both displays join as one continuous screen. Tap ▦ Dual for two screens." : "▦ Dual — two screens, menu one side, world the other. Tap ▭ Single to join them."); renderApp(currentApp); }
}
DISPLAY_MODES.forEach((m) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = m.id === "unified" ? "▭ Single — one screen" : "▦ Dual — two screens";
  b.dataset.display = m.id; b.title = m.plain;
  b.setAttribute("aria-label", `${m.name} — ${m.plain}`);
  b.addEventListener("click", () => applyDisplayMode(m.id));
  document.getElementById("display-modes")?.append(b);
});
/* v2.0 Digital Shelf filters: app-like tap, Lock never blocks;
 * loaded cartridge always stays visible on its shelf. */
function syncShelfFilter(announce = true) {
  const f = shelfFilter(prefs.shelfFilter); prefs.shelfFilter = f.id;
  syncCartridgeUi();
  if (announce) { save(); buzz(); playCue("select"); setStatus(`💎 Library ${f.name}: ${f.plain}. Tap a crystal cartridge and it seats in Slot ${prefs.cartTargetSlot} and its game opens.`); }
}
SHELF_FILTERS.forEach((f) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = `${f.icon} ${f.name}`;
  b.dataset.shelf = f.id; b.title = f.plain;
  b.setAttribute("aria-label", `Digital Shelf ${f.name} — ${f.plain}`);
  b.addEventListener("click", () => { prefs.shelfFilter = f.id; syncShelfFilter(); });
  document.getElementById("shelf-filters")?.append(b);
});
function applyIdleStyle(id: string, announce = true) {
  const m = idleStyle(id); prefs.idleStyle = m.id; save();
  device.dataset.idle = m.id;
  document.querySelectorAll<HTMLButtonElement>("#idle-styles button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.idle === m.id)));
  wakeIdle();
  if (announce) { buzz(); setStatus(`Idle ${m.name} — ${m.plain}. Still under Reduced Motion.`); }
}
IDLE_STYLES.forEach((m) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = m.id === "float" ? "🕊️ Float" : m.id === "glow" ? "✨ Glow" : "⏸ Still";
  b.dataset.idle = m.id; b.title = m.plain;
  b.setAttribute("aria-label", `Idle style ${m.name} — ${m.plain}`);
  b.addEventListener("click", () => applyIdleStyle(m.id));
  $("idle-styles").append(b);
});
/* Idle engine: gentle float/glow offset only, never overwrites the
 * saved rotate; stops the moment Cohen touches/keys/types, rests
 * while Customize/closed/flipped/spinning/gesturing, still under
 * Reduced Motion. ~20fps var updates — kind to phone battery. */
let lastTouchAt = performance.now(), lastIdleAt = 0, lastIdlePoseKey = "";
function wakeIdle() { lastTouchAt = performance.now(); }
["pointerdown", "keydown", "wheel", "touchstart"].forEach((ev) =>
  window.addEventListener(ev, wakeIdle, { passive: true }));
function idleTick(now: number) {
  requestAnimationFrame(idleTick);
  if (now - lastIdleAt < 50) return; lastIdleAt = now;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const busy = document.hidden || prefs.viewLock || handheldOn || !customizeEl.hidden || !closedEl.hidden || flipped || laptopPose
    || device.classList.contains("gesturing") || device.classList.contains("spinning")
    || now - lastTouchAt < 2600;
  const rawPose = busy ? idlePose(0, "still", true) : idlePose(now, prefs.idleStyle, reduced);
  // Fill edge-to-edge: glow breathes, device never drifts off-screen.
  const pose = prefs.screenSize === "fill" && !laptopPose ? { ...rawPose, y: 0, yaw: 0, pitch: 0 } : rawPose;
  const poseKey = `${pose.y}|${pose.yaw}|${pose.pitch}|${Math.round(pose.glow * 100)}`;
  if (poseKey === lastIdlePoseKey) return; lastIdlePoseKey = poseKey; // v0.8 still = no var writes
  device.classList.toggle("idle-on", !busy && prefs.idleStyle !== "still" && !reduced);
  const r = document.documentElement.style;
  r.setProperty("--idle-y", `${pose.y}px`);
  r.setProperty("--idle-yaw", `${pose.yaw}deg`);
  r.setProperty("--idle-pitch", `${pose.pitch}deg`);
  r.setProperty("--idle-glow", String(Math.round(pose.glow * 100) / 100));
}
requestAnimationFrame(idleTick);

/* Zen Calm: DOM softens, 3D garden appears. Registrar declared up top. */
function applyZen(on: boolean, announce = true) {
  if (announce && on !== prefs.zenCalm && poseBlocked("orbit")) { applyOptions(); return; }
  prefs.zenCalm = on; save();
  document.body.classList.toggle("zen-calm", on);
  $("opt-zen").setAttribute("aria-pressed", String(on));
  setZen3D?.(on);
  if (!on && lookView === "zen") applyView("home");
  if (announce) setStatus(on
    ? setZen3D
      ? `🌿 ${ZEN_CALM.name} on — ${ZEN_CALM.plain}`
      : "🌿 Zen Calm on — screens softened; 3D garden paused on this device."
    : "Zen Calm off — office and cinema light back.");
}
function applyOptions() {
  document.body.classList.toggle("no-labels", !prefs.labels);
  $("opt-labels").setAttribute("aria-pressed", String(prefs.labels));
  $("opt-sound").setAttribute("aria-pressed", String(prefs.sound));
  $("opt-sound").textContent = prefs.sound ? "🔊 Sound on" : "🔇 Sound off";
  const ov = document.getElementById("opt-volume");
  if (ov) ov.textContent = `🔉 Volume ${prefs.soundVolume}%`;
  $("opt-starfield").setAttribute("aria-pressed", String(prefs.starfield));
  ($("starfield") as HTMLCanvasElement).style.display = prefs.starfield ? "" : "none";
  syncGlitter(); syncLockUi();
  const oh = document.getElementById("opt-haptics");
  if (oh) oh.setAttribute("aria-pressed", String(prefs.haptics));
  const ohh = document.getElementById("opt-handheld");
  if (ohh) ohh.setAttribute("aria-pressed", String(handheldOn));
  document.documentElement.style.fontSize = `${prefs.textSize}%`;
  const ot = document.getElementById("opt-text"); if (ot) ot.textContent = `Aa Text ${prefs.textSize}%`;
  save();
}
$("opt-labels").addEventListener("click", () => { prefs.labels = !prefs.labels; applyOptions(); setStatus(prefs.labels ? "Labels on — plain words everywhere." : "Labels off — clean screens."); });
$("opt-sound").addEventListener("click", () => { prefs.sound = !prefs.sound; applyOptions(); if (prefs.sound) { unlockAudio(); playCue("activate"); } setStatus(prefs.sound ? "🔊 Cinematic sound on — cartridge seat, eject, verse and level cues. Original synthesized, no copied sounds." : "🔇 Sound off — mute kept."); });
document.getElementById("opt-volume")?.addEventListener("click", () => {
  prefs.soundVolume = prefs.soundVolume >= 100 ? 0 : prefs.soundVolume >= 70 ? 100 : prefs.soundVolume >= 35 ? 70 : 35;
  applyOptions(); playCue("select");
  setStatus(`🔉 Sound volume ${prefs.soundVolume}%${prefs.soundVolume === 0 ? " — silent" : ""}.`);
});
$("opt-starfield").addEventListener("click", () => { prefs.starfield = !prefs.starfield; applyOptions(); setStar3D?.(prefs.starfield); setStatus(prefs.starfield ? "Starfield on — Gemini glass sky." : "Starfield off."); });
$("opt-text").addEventListener("click", () => {
  prefs.textSize = prefs.textSize >= 125 ? 100 : prefs.textSize + 12;
  if (![100,112,125].includes(prefs.textSize)) prefs.textSize = 125;
  applyOptions(); $("opt-text").textContent = `Aa Text ${prefs.textSize}%`;
  setStatus(`Text size ${prefs.textSize}% — bigger words, same Pie Duo.`);
});
document.getElementById("opt-haptics")?.addEventListener("click", () => {
  prefs.haptics = !prefs.haptics; applyOptions();
  if (prefs.haptics) buzzKind("collect"); // feel the yes
  setStatus(prefs.haptics
    ? "📳 Haptics on — gentle buzz on cartridge insert, collect, jump and fold snap. Still under Reduced Motion."
    : "Haptics off — no buzz anywhere. Visual toasts still show every gesture.");
  showGesture(prefs.haptics ? "📳 Haptics on" : "Haptics off");
});
document.getElementById("opt-lock")?.addEventListener("click", () => setViewLock(!prefs.viewLock));
document.getElementById("opt-handheld")?.addEventListener("click", () => { setCustomize(false); toggleHandheld(); });
document.getElementById("opt-glitter")?.addEventListener("click", () => {
  prefs.holoGlitter = !prefs.holoGlitter; applyOptions(); buzz();
  setStatus(prefs.holoGlitter ? "✨ Holographic glitter on — rainbow sheen over the clear shell. Turn or fold Pie Duo, colours shift." : "Holographic glitter off — clear shell, quiet glass.");
  showGesture(prefs.holoGlitter ? "✨ Holographic glitter" : "Glitter off");
});
$("opt-zen").addEventListener("click", () => {
  const on = !prefs.zenCalm; applyZen(on);
  if (on) applyView("zen"); // reframe so the garden is actually seen
});

function blueprintSvg(id: BlueprintViewId): string {
  const stroke = "var(--glow)", gold = "var(--accent)";
  if (id === "side") return `<svg viewBox="0 0 320 180" role="img" aria-label="Side blueprint — hinge fold"><path d="M60 150 L160 60 L260 150" fill="none" stroke="${stroke}" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="60" r="12" fill="${gold}"/><path d="M30 160 H290" stroke="${gold}" stroke-width="3" stroke-dasharray="8 6"/><text x="160" y="40" fill="#fff" text-anchor="middle" font-size="13">gold hinge 0–180°</text></svg>`;
  if (id === "top") return `<svg viewBox="0 0 320 180" role="img" aria-label="Top blueprint — cartridge slot"><rect x="40" y="45" width="240" height="90" rx="24" fill="none" stroke="${stroke}" stroke-width="5"/><rect x="150" y="45" width="20" height="90" fill="${gold}"/><rect x="205" y="70" width="52" height="14" rx="7" fill="none" stroke="${gold}" stroke-width="4"/><text x="160" y="160" fill="#fff" text-anchor="middle" font-size="13">cartridge slot · gold spine</text></svg>`;
  return `<svg viewBox="0 0 320 180" role="img" aria-label="Front blueprint — two wide screens on deck"><rect x="18" y="42" width="136" height="104" rx="16" fill="none" stroke="${stroke}" stroke-width="5"/><rect x="166" y="42" width="136" height="104" rx="16" fill="none" stroke="${stroke}" stroke-width="5"/><rect x="154" y="42" width="12" height="104" fill="${gold}"/><rect x="28" y="150" width="264" height="14" rx="7" fill="${gold}"/><text x="160" y="100" fill="${gold}" text-anchor="middle" font-size="26">✝</text><text x="160" y="178" fill="#fff" text-anchor="middle" font-size="13">two wide screens · deck · Pie OS live</text></svg>`;
}
function applyBlueprint(id: BlueprintViewId) {
  const v = blueprintView(id);
  $("blueprint").innerHTML = `${blueprintSvg(v.id)}<figcaption>${v.label} — ${v.plain}</figcaption>`;
  document.querySelectorAll<HTMLButtonElement>("#blueprint-btns button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.bp === v.id)));
}
BLUEPRINT_VIEWS.forEach((v) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = v.label;
  b.dataset.bp = v.id; b.title = v.plain;
  b.addEventListener("click", () => applyBlueprint(v.id)); $("blueprint-btns").append(b);
});
$("credit").textContent = SPACE.credit;

/* Gemini starfield canvas, defensive. */
try {
  const c = $("starfield") as HTMLCanvasElement, g = c.getContext("2d");
  if (g) {
    const draw = () => {
      c.width = window.innerWidth; c.height = window.innerHeight;
      g.clearRect(0, 0, c.width, c.height);
      for (let i = 0; i < 220; i++) {
        g.fillStyle = `rgba(255,255,255,${0.25 + (i % 5) * 0.14})`;
        g.beginPath(); g.arc((i * 137) % c.width, (i * 89) % c.height, i % 7 === 0 ? 1.8 : 1, 0, Math.PI * 2); g.fill();
      }
    };
    draw(); window.addEventListener("resize", draw);
  }
} catch { /* starfield is decoration */ }

/* ---------- 3D office / media room (Claude office, original) ---------- */
function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; // crisp at an angle
}
try {
  const stage = $("stage");
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  roomGlExt = renderer.getContext().getExtension("WEBGL_lose_context") as typeof roomGlExt; // v4.7 released while game runs
  const roomGfx = graphicsPlan({ cores: navigator.hardwareConcurrency,
    memoryGb: (navigator as { deviceMemory?: number }).deviceMemory,
    saveData: (navigator as { connection?: { saveData?: boolean } }).connection?.saveData });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, roomGfx.roomDprCap)); // v4.3 quality-gated, capped for heat
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  stage.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a1c3f, 17, 34); // gentle depth, room still clear
  try {
    const envCanvas = document.createElement("canvas"); envCanvas.width = 256; envCanvas.height = 128;
    const eg = envCanvas.getContext("2d")!;
    const grad = eg.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, "#0b1e5c"); grad.addColorStop(0.38, "#7c4a6e"); grad.addColorStop(0.58, "#f2c94c"); grad.addColorStop(0.78, "#1646b8"); grad.addColorStop(1, "#050a1c");
    eg.fillStyle = grad; eg.fillRect(0, 0, 256, 128);
    eg.fillStyle = "#ffffff"; eg.fillRect(30, 18, 46, 10); eg.fillRect(170, 14, 56, 10);
    eg.fillStyle = "rgba(255,233,168,.9)"; eg.fillRect(96, 44, 64, 7); eg.fillRect(8, 62, 34, 6); eg.fillRect(214, 58, 34, 6);
    eg.fillStyle = "rgba(125,211,252,.85)"; eg.fillRect(58, 88, 52, 6); eg.fillRect(150, 96, 60, 6);
    const envTex = new THREE.CanvasTexture(envCanvas);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromEquirectangular(envTex).texture;
    envTex.dispose(); pmrem.dispose();
  } catch { /* metals still lit by room lights */ }
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  const ambient = new THREE.AmbientLight(0xdbeafe, 0.95); scene.add(ambient); // v4.3 wash cut: matte stays matte, gloss answers
  const dimMats: THREE.MeshBasicMaterial[] = []; // bright textures Zen Calm dims
  const key = new THREE.DirectionalLight(0xffffff, 3.6); key.position.set(4, 7, 6); scene.add(key);
  const warm = new THREE.PointLight(0xffc46b, 18, 14); warm.position.set(-3.4, 1.2, 2); scene.add(warm);
  const rim = new THREE.DirectionalLight(0x7dd3fc, 1.5); rim.position.set(-6, 4, -5); scene.add(rim); // blue rim on gold/crystal
  const fill = new THREE.PointLight(0xa855f7, 7, 16); fill.position.set(5.5, -1, 3.5); scene.add(fill); // violet fill, cinema side
  const std = (color: string, rough = 0.5, metal = 0.15, opacity = 1) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, transparent: opacity < 1, opacity,
      envMapIntensity: rough > 0.7 ? 0.5 : rough > 0.35 ? 1.0 : 1.55 }); // v4.3 material contrast
  /* v4.3 one crystal factory: clearcoat + Fresnel edge + ior,
   * inner core sells depth. No transmission pass (heat). */
  const crystal = (color: string, opacity: number, env = 1.85) => {
    const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.1, metalness: 0.12,
      transparent: true, opacity, clearcoat: 1, clearcoatRoughness: 0.1,
      ior: 1.45, specularIntensity: 1, envMapIntensity: env });
    m.depthWrite = false; return m;
  };
  const gold = std("#f2c94c", 0.26, 0.9); gold.emissive = new THREE.Color(0x6b4e00); gold.emissiveIntensity = 0.4;
  const room = new THREE.Group(); scene.add(room);
  let dirty = true;
  const add = (m: THREE.Object3D, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); room.add(m); return m; };
  const boxGeoCache = new Map<string, THREE.BoxGeometry>(); // v4.3 shared geometry, fewer allocations
  const box = (w: number, h: number, d: number, mat: THREE.Material) => {
    const key = `${w}|${h}|${d}`;
    let geo = boxGeoCache.get(key);
    if (!geo) { geo = new THREE.BoxGeometry(w, h, d); boxGeoCache.set(key, geo); }
    return new THREE.Mesh(geo, mat);
  };

  /* v1.0 AR Pie Duo 3D model: true translucent dual-screen Duo
   * for WebXR / space view. Screens show a simple Pie OS picture
   * (canvas texture) — full Pie OS stays live on phone screens. */
  const arDuo = new THREE.Group(); arDuo.visible = false; scene.add(arDuo);
  {
    const shellM = crystal(shellColor(prefs.shell).hex, shellColor(prefs.shell).opacity, 1.7); // AR shell same crystal
    arShellMatRef = shellM; // colour challenge repaints AR Duo too
    const screenTex = (title: string, lines: string[]) => canvasTexture(512, 640, (g) => {
      const grad = g.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, "#0b1e5c"); grad.addColorStop(0.6, "#123a8a"); grad.addColorStop(1, "#1d1040");
      g.fillStyle = grad; g.fillRect(0, 0, 512, 640);
      g.fillStyle = "#f2c94c"; g.font = "900 92px system-ui,sans-serif"; g.textAlign = "center";
      g.fillText("✝", 256, 130);
      g.fillStyle = "#fff"; g.font = "900 44px Georgia,serif"; g.fillText(title, 256, 205);
      g.font = "800 30px system-ui,sans-serif"; g.fillStyle = "#bae6fd";
      lines.forEach((line, i) => g.fillText(line, 256, 290 + i * 62));
      g.fillStyle = "#ffe9a8"; g.font = "900 30px Georgia,serif";
      g.fillText("Be a light. Be saved.", 256, 580);
    });
    const mkScreen = (x: number, title: string, lines: string[]) => {
      const panel = box(mmToScene(DEVICE_MM.panel.w) * 0.625, mmToScene(DEVICE_MM.panel.h) * 0.625, mmToScene(DEVICE_MM.panel.d) * 0.625, shellM); panel.position.set(x, 0, 0); arDuo.add(panel);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(mmToScene(DEVICE_MM.screenActive.w) * 0.625, mmToScene(DEVICE_MM.screenActive.h) * 0.625),
        new THREE.MeshBasicMaterial({ map: screenTex(title, lines), toneMapped: false }));
      face.position.set(x, 0, 0.045); arDuo.add(face);
      const trim = box(1.09, 0.05, 0.09, gold); trim.position.set(x, 0.685, 0); arDuo.add(trim);
      const trimB = box(1.09, 0.05, 0.09, gold); trimB.position.set(x, -0.685, 0); arDuo.add(trimB);
    };
    mkScreen(-0.56, "Pie Duo", ["Home · Universe", "Academy · Gallery", "Store · Settings"]);
    mkScreen(0.56, "Pie OS", ["Bible · Hebrew", "Games · Movies", "Achievements · Charity"]);
    const hinge3d = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.36, 20), gold);
    arDuo.add(hinge3d);
    const seam = new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,1.38,12),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc, toneMapped:false })); seam.position.z=0.055; arDuo.add(seam);
    [-0.72,0.72].forEach((x)=>{ const port=box(0.22,0.045,0.03,gold); port.position.set(x,-0.72,0.06); arDuo.add(port);
      for(let i=0;i<5;i++){ const hole=box(0.025,0.025,0.02,gold); hole.position.set(x-0.28+i*0.07,-0.60,0.06); arDuo.add(hole); } });
    const deck3d = box(2.3, 0.09, 0.42, std("#141c38", 0.35, 0.6, 0.92));
    deck3d.position.set(0, -0.78, 0.1); arDuo.add(deck3d);
    const cart3d = box(0.34, 0.42, 0.05, std("#e8f4ff", 0.15, 0.2, 0.5));
    cart3d.position.set(0.72, 0.82, 0); arDuo.add(cart3d);
    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.025, 10, 72),
      new THREE.MeshBasicMaterial({ color: 0xf2c94c, transparent: true, opacity: 0.75 }));
    glowRing.rotation.x = Math.PI / 2; glowRing.position.y = -0.92; arDuo.add(glowRing);
  }
  syncArDuo3D = () => {
    const pose = arPose(prefs.arMode, prefs.arDistance, prefs.arScale);
    arDuo.position.set(pose.x, 1.25 + pose.y, pose.z);
    arDuo.scale.setScalar(0.62 * pose.scale);
    dirty = true;
  };
  syncArDuo3D();
  renderer.xr.enabled = true;
  startXrAr = async (session) => {
    room.visible = false; arDuo.visible = true; syncArDuo3D?.();
    const sess = session as { addEventListener?: (t: string, f: () => void) => void };
    sess.addEventListener?.("end", () => {
      room.visible = true; arDuo.visible = false; dirty = true;
      setStatus("WebXR AR ended — Pie Duo home, progress kept. Full Pie OS on your screens.");
    });
    await renderer.xr.setSession(session as never);
  };


  /* v2.2 REAL 3D Pie Duo (Cohen: 3D like Shalom Town is 3D, OS
   * functioning properly). The device itself is Three.js
   * geometry centre stage — two translucent halves with real
   * depth pivoting on a gold hinge cylinder, gold trim,
   * holy-water bubbles inside the shell, clear bay cartridges
   * in the top spine, deck below. Its screens are live Pie OS
   * canvas textures; tapping a tile raycasts to that real app
   * and Pie OS opens full on both DOM screens. Pose is driven
   * only by duo3dPose (hinge/yaw/pitch/flip), zero idle spin. */
  const duo3d = new THREE.Group(); duo3d.position.set(0, 0.42, 2.35); scene.add(duo3d);
  const duoShellC = shellColor(prefs.shell);
  const duoShellMat = crystal(duoShellC.hex, duoShellC.opacity, 1.8); // jewelry crystal, one factory
  duoShellMatRef = duoShellMat;
  const duoScreenMeshes: THREE.Object3D[] = [];
  const duoHalves: THREE.Group[] = [];
  const duoCartMeshes: { grp: THREE.Group; face: THREE.Mesh; canvas: HTMLCanvasElement; tex: THREE.CanvasTexture; body: THREE.Mesh; backCanvas: HTMLCanvasElement; backTex: THREE.CanvasTexture }[] = [];
  const paintDuoScreen = (side: "left" | "right", c: HTMLCanvasElement) => {
    const g = c.getContext("2d")!, W = c.width, H = c.height;
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#071033"); grad.addColorStop(0.55, "#123a8a"); grad.addColorStop(1, "#1d1040");
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    g.fillStyle = "rgba(255,255,255,.75)";
    for (let i = 0; i < 70; i++) g.fillRect((i * 139) % W, (i * 211) % H, 2, 2);
    g.textAlign = "center";
    if (spanScreen(prefs.displayMode).span) {
      /* v3.3 one continuous screen on the crystal Duo: a single
       * Pie OS scene painted across both displays — each canvas
       * is one half of the wide picture, שלום crosses the seam. */
      const ox = side === "left" ? 0 : -W; // wide scene is 2W across
      const sky = g.createLinearGradient(ox, 0, ox + 2 * W, H);
      sky.addColorStop(0, "#071033"); sky.addColorStop(0.5, "#1d4e89"); sky.addColorStop(1, "#2a1454");
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      { /* v4.2 procedural Earth hero + stone-city hero, no emoji */
        const ex = ox + W * 0.42, ey = H * 0.30, er = W * 0.30;
        const eg2 = g.createRadialGradient(ex - er * 0.4, ey - er * 0.4, er * 0.1, ex, ey, er);
        eg2.addColorStop(0, "#bae6fd"); eg2.addColorStop(0.45, "#2563eb"); eg2.addColorStop(1, "#071033");
        g.fillStyle = eg2; g.beginPath(); g.arc(ex, ey, er, 0, Math.PI * 2); g.fill();
        g.fillStyle = "rgba(52,211,153,.85)";
        [[-0.35,-0.2,0.34],[0.25,0.05,0.28],[-0.05,0.42,0.22]].forEach(([dx,dy,r]) => { g.beginPath(); g.arc(ex + dx * er, ey + dy * er, r * er, 0, Math.PI * 2); g.fill(); });
        g.strokeStyle = "rgba(242,201,76,.8)"; g.lineWidth = 3; g.beginPath(); g.arc(ex, ey, er + 4, 0, Math.PI * 2); g.stroke();
        const cx2 = ox + W * 1.58, base = H * 0.44;
        g.fillStyle = "#e7d8b7";
        [[-0.30,0.16],[-0.12,0.26],[0.06,0.20],[0.24,0.30]].forEach(([dx,h]) => g.fillRect(cx2 + dx * W, base - h * H, W * 0.13, h * H));
        g.fillStyle = "#d4af37"; g.beginPath(); g.arc(cx2 + W * 0.30, base - H * 0.30, W * 0.09, Math.PI, 0); g.fill();
        g.strokeStyle = "#f2c94c"; g.lineWidth = 5;
        g.beginPath(); g.moveTo(cx2, base - H * 0.40); g.lineTo(cx2, base - H * 0.28);
        g.moveTo(cx2 - W * 0.045, base - H * 0.36); g.lineTo(cx2 + W * 0.045, base - H * 0.36); g.stroke();
      }
      g.fillStyle = "#f3e3bd"; g.font = "900 92px Georgia,serif";
      g.fillText("שלום Shalom", ox + W, H * 0.52);
      g.fillStyle = "#bae6fd"; g.font = "800 34px system-ui,sans-serif";
      g.fillText("One continuous screen · Pie OS spans both displays", ox + W, H * 0.60);
      g.fillStyle = "#f2c94c"; g.font = "900 44px Georgia,serif";
      g.fillText("✝ Pie Duo", ox + W, H * 0.14);
      ["Library", "Office", "Settings", "Save"].forEach((t, i) => { // v3.8 clean OS only, no cartridge doors painted
        const x = ox + W * 0.18 + i * W * 0.41, y = H * 0.72; // four clean doors across the seam
        g.beginPath(); g.roundRect(x, y, W * 0.36, 92, 20);
        g.fillStyle = "rgba(16,32,74,.88)"; g.fill(); g.strokeStyle = "#c9a35a"; g.lineWidth = 3; g.stroke();
        g.fillStyle = "#fff"; g.font = "800 30px system-ui,sans-serif"; g.fillText(t, x + W * 0.18, y + 58);
      });
      g.fillStyle = "#f3e3bd"; g.font = "italic 900 34px Georgia,serif";
      g.fillText("Be a light. Be saved.", ox + W, H * 0.94);
      return;
    }
    const rr2 = (x: number, y: number, w: number, h: number, fill: string) => {
      g.beginPath(); g.roundRect(x, y, w, h, 18); g.fillStyle = fill; g.fill();
      g.strokeStyle = "#c9a35a"; g.lineWidth = 3; g.stroke();
    };
    if (side === "left") {
      g.fillStyle = "#f2c94c"; g.font = "900 64px system-ui,sans-serif"; g.fillText("✝", 70, 84);
      g.fillStyle = "#fff"; g.font = "900 46px Georgia,serif"; g.textAlign = "left"; g.fillText("Pie Duo", 122, 72);
      g.fillStyle = "#e8c675"; g.font = "800 25px system-ui,sans-serif"; g.fillText("Cohen Laban Series", 124, 108);
      g.textAlign = "center";
      DUO3D_LEFT.forEach((id, i) => {
        const a = appInfo(id), y = (0.16 + i * 0.17) * H;
        rr2(24, y + 6, W - 48, 0.17 * H - 12, currentApp === id ? "rgba(138,106,37,.92)" : "rgba(16,32,74,.82)");
        g.fillStyle = "#fff"; g.font = "800 38px system-ui,sans-serif"; g.textAlign = "left";
        g.fillText(a.label, 48, y + 0.17 * H / 2 + 13);
        g.textAlign = "center";
      });
    } else {
      rr2(24, 22, W - 48, 0.38 * H - 40, "rgba(23,39,90,.92)");
      g.fillStyle = "#f3e3bd"; g.font = "900 40px Georgia,serif";
      g.fillText("שלום Shalom", W / 2, 92); g.fillText("Peace", W / 2, 142);
      g.fillStyle = "#bae6fd"; g.font = "800 25px system-ui,sans-serif";
      g.fillText("Insert a cartridge", W / 2, 188);
      rr2(W / 2 - 150, 212, 300, 58, "#b88d35");
      g.fillStyle = "#111a33"; g.font = "900 27px system-ui,sans-serif";
      g.fillText("Library ▶", W / 2, 250);
      DUO3D_RIGHT.forEach((id, i) => {
        const a = appInfo(id), col = i % 2, row = Math.floor(i / 2);
        const x = (0.04 + col * 0.46) * W, y = (row === 0 ? 0.38 : 0.64) * H;
        rr2(x + 5, y + 8, 0.46 * W - 10, 0.26 * H - 16, currentApp === id ? "rgba(138,106,37,.92)" : "rgba(26,49,112,.88)");
        g.fillStyle = "#fff"; fitFont(g, a.label, 0.42 * W, 800, 24);
        g.fillText(a.label, x + 0.23 * W, y + 0.15 * H);
      });
      g.fillStyle = "#f3e3bd"; g.font = "italic 900 30px Georgia,serif";
      g.fillText("Be a light. Be saved.", W / 2, 0.955 * H);
    }
  };
  (["left", "right"] as const).forEach((side, hi) => {
    const sgn = side === "left" ? -1 : 1;
    const pivot = new THREE.Group(); duo3d.add(pivot); duoHalves.push(pivot);
    const inner = new THREE.Group(); inner.position.z = -sgn * 0.09; pivot.add(inner); // closed stack separates, no z-fight
    const cx = sgn * 1.08;
    /* v3.3 crystal 3D digital PC (Cohen): deep translucent
     * chassis half — not a thin card. Back plate, side wall,
     * top spine, vents and speaker give it real depth you
     * see and feel turn, like a handheld PC in your hands. */
    const panel = box(DUO3D.panelW, DUO3D.panelH, DUO3D.panelD, duoShellMat); panel.position.set(cx, 0, 0); inner.add(panel);
    const backPlate = box(1.92, 2.76, 0.08, std(duoShellC.hex, 0.18, 0.3, Math.min(0.72, duoShellC.opacity + 0.28)));
    backPlate.position.set(cx, 0, -0.15); inner.add(backPlate);
    const sideWall = box(0.12, 2.9, 0.38, gold); sideWall.position.set(cx + sgn * 1.04, 0, 0); inner.add(sideWall);
    const topSpine = box(2.08, 0.14, 0.38, gold); topSpine.position.set(cx, 1.48, 0); inner.add(topSpine);
    const bottomSpine = box(2.08, 0.14, 0.38, gold); bottomSpine.position.set(cx, -1.48, 0); inner.add(bottomSpine);
    for (let v = 0; v < 5; v++) { const vent = box(0.05, 0.3, 0.05, std("#141c38", 0.4, 0.4));
      vent.position.set(cx + sgn * 1.11, 0.9 - v * 0.18, 0.1); inner.add(vent); }
    /* Visible internals through the translucent shell sell
     * the depth: circuit board, battery, holy-water
     * capsule inside each deep chassis half. */
    const board = box(1.5, 1.9, 0.05, std("#0e3a2e", 0.5, 0.25)); board.position.set(cx, 0.25, -0.08); inner.add(board);
    const chip = box(0.55, 0.55, 0.07, std("#141c38", 0.35, 0.5)); chip.position.set(cx, 0.45, -0.05); inner.add(chip);
    const battery = box(1.45, 0.62, 0.09, std("#24356e", 0.4, 0.35)); battery.position.set(cx, -1.0, -0.07); inner.add(battery);
    const capsule = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.72, 16),
      new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.75, roughness: 0.15 }));
    capsule.position.set(cx + sgn * 0.72, -0.55, -0.04); inner.add(capsule);
    for (let v = 0; v < 6; v++) { const dot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xf2c94c }));
      dot.position.set(cx - 0.45 + v * 0.18, -1.34, 0.19); inner.add(dot); }
    const c = document.createElement("canvas"); c.width = 512; c.height = 720;
    paintDuoScreen(side, c);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 2.66),
      new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    face.position.set(cx, 0, 0.185); face.userData.duoSide = side; inner.add(face);
    duoScreenMeshes.push(face);
    (pivot.userData as Record<string, unknown>).screenCanvas = c;
    (pivot.userData as Record<string, unknown>).screenTex = tex;
    (pivot.userData as Record<string, unknown>).side = side;
    // Translucent back with gold cross emblem (flip shows this).
    const backTex = canvasTexture(256, 360, (g) => {
      g.clearRect(0, 0, 256, 360); g.textAlign = "center";
      g.fillStyle = "#f2c94c"; g.font = "900 120px system-ui,sans-serif"; g.fillText("✝", 128, 165);
      g.font = "900 34px Georgia,serif"; g.fillText("Pie Duo", 128, 235);
      g.fillStyle = "#fff"; g.font = "800 19px system-ui,sans-serif";
      g.fillText("Be a light. Be saved.", 128, 285);
    });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.4),
      new THREE.MeshBasicMaterial({ map: backTex, transparent: true, toneMapped: false }));
    back.position.set(cx, 0, -0.2); back.rotation.y = Math.PI; inner.add(back);
    // Gold trim: top, bottom, outer edge — real depth you see turn.
    [[2.09, 0.07, cx, 1.47], [2.09, 0.07, cx, -1.47], [0.07, 2.94, cx + sgn * 1.05, 0]].forEach(([w, h, x, y]) => {
      const t = box(w, h, 0.4, gold); t.position.set(x, y, 0); inner.add(t);
    });
    // Holy-water bubbles inside the translucent shell.
    for (let i = 0; i < 16; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.028 + (i % 4) * 0.012, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0.75 }));
      b.position.set(cx + ((i * 37) % 170 - 85) / 100, ((i * 53) % 260 - 130) / 100, -0.03);
      inner.add(b);
    }
    // v2.4 side slot: cartridge slides in from the outer side,
    // a portion showcased sticking out (Slot 1 left, Slot 2 right).
    const mouth = box(0.18, 0.82, 0.42, gold); mouth.position.set(cx + sgn * 1.06, 0.62, 0); inner.add(mouth);
    const grp = new THREE.Group(); grp.position.set(cx + sgn * 1.22, 0.62, 0); grp.rotation.z = sgn * -0.06; inner.add(grp);
    const cartBody = box(0.52, 0.72, 0.09, std("#7dd3fc", 0.1, 0.16, 0.5)); grp.add(cartBody); // per-cartridge colour, repainted on load
    const cc = document.createElement("canvas"); cc.width = 256; cc.height = 320; // v4.5 sharper cartridge face
    const ctex = new THREE.CanvasTexture(cc); ctex.colorSpace = THREE.SRGBColorSpace;
    const cface = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.68),
      new THREE.MeshBasicMaterial({ map: ctex, transparent: true, toneMapped: false }));
    cface.position.z = 0.055; grp.add(cface);
    const bc = document.createElement("canvas"); bc.width = 256; bc.height = 320;
    const btex = new THREE.CanvasTexture(bc); btex.colorSpace = THREE.SRGBColorSpace;
    const bface = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.68),
      new THREE.MeshBasicMaterial({ map: btex, transparent: true, toneMapped: false }));
    bface.position.z = -0.055; bface.rotation.y = Math.PI; grp.add(bface); // real back: circuit through clear shell
    const spine = box(0.54, 0.06, 0.11, gold); spine.position.y = 0.38; grp.add(spine);
    duoCartMeshes.push({ grp, face: cface, canvas: cc, tex: ctex, body: cartBody, backCanvas: bc, backTex: btex });
    void hi;
  });
  const duoHinge = new THREE.Mesh(new THREE.CylinderGeometry(DUO3D.hingeR, DUO3D.hingeR, 2.98, 28), gold); // v3.3 crystal hinge barrel
  duo3d.add(duoHinge);
  const duoSeam = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.96, 12),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, toneMapped: false }));
  duoSeam.position.z = 0.19; duo3d.add(duoSeam);
  /* v3.3 keyboard deck is part of the one crystal Duo body —
   * a digital PC base under the two screens, keys and all. */
  const duoDeck = box(4.34, 0.24, 1.02, std("#141c38", 0.3, 0.65, 0.96));
  duoDeck.position.set(0, -1.68, 0.28); duo3d.add(duoDeck);
  const duoDeckTrim = box(4.38, 0.06, 1.06, gold); duoDeckTrim.position.set(0, -1.55, 0.28); duo3d.add(duoDeckTrim);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 14; k++) {
    const key = box(0.24, 0.05, 0.2, std(k % 5 === 0 ? "#f2c94c" : "#24356e", 0.35, 0.3));
    key.position.set(-1.95 + k * 0.3, -1.53, 0.02 + r * 0.27); duo3d.add(key);
  }
  const spaceBar = box(1.7, 0.05, 0.2, gold); spaceBar.position.set(0, -1.53, 0.83); duo3d.add(spaceBar);
  const duoShadow = new THREE.Mesh(new THREE.CircleGeometry(2.5, 40),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false }));
  duoShadow.rotation.x = -Math.PI / 2; duoShadow.position.set(0, -1.2, 2.6);
  scene.add(duoShadow); // grounded on the desk, never rotates with the Duo
  paintDuo3DScreens = () => {
    duoHalves.forEach((pivot) => {
      const u = pivot.userData as { screenCanvas: HTMLCanvasElement; screenTex: THREE.CanvasTexture; side: "left" | "right" };
      paintDuoScreen(u.side, u.screenCanvas); u.screenTex.needsUpdate = true;
    });
    const bay = bayState();
    duoCartMeshes.forEach((m, i) => {
      const cart = cartridge(i === 0 ? bay.slot1 : bay.slot2);
      m.grp.visible = Boolean(cart);
      if (!cart) return;
      paintCartFace(m.canvas.getContext("2d")!, 256, 320, cart, prefs.cartFace);
      paintCartFace(m.backCanvas.getContext("2d")!, 256, 320, cart, "back");
      const bodyMat = m.body.material as THREE.MeshStandardMaterial;
      bodyMat.color.set(cart.color);
      bodyMat.emissive.set(cart.color); // v4.5 inserted cartridge glows in its colour
      bodyMat.emissiveIntensity = runningCartId === cart.id ? 0.85 : 0.45;
      m.tex.needsUpdate = true; m.backTex.needsUpdate = true;
    });
    dirty = true;
  };
  syncDuo3D = () => {
    const pose = duo3dPose({ hingeDeg, yaw: prefs.deviceYaw, pitch: prefs.devicePitch, flipped, handheld: handheldOn });
    duoHalves[0].rotation.y = pose.leftRad;
    duoHalves[1].rotation.y = pose.rightRad;
    duo3d.rotation.order = "YXZ";
    duo3d.rotation.y = pose.yawRad + pose.flipRad;
    duo3d.rotation.x = pose.pitchRad;
    duo3d.rotation.z = pose.rollRad;
    const portrait = window.innerWidth < window.innerHeight;
    const frame = duo3dFrame(lookView); // v3.0: one Duo only
    const base = portrait ? 0.52 : 0.82; // v3.2 whole Duo + side cartridges on screen in portrait
    const sc = base * frame.scale * Math.max(0.7, Math.min(1.15, deviceScale));
    duo3d.scale.setScalar(sc);
    duo3d.position.set(0, frame.y, frame.z);
    duo3d.visible = frame.visible && !renderer.xr.isPresenting; // v3.0 one Duo: hero in hold mode only, rests otherwise
    duoShadow.visible = duo3d.visible;
    duoShadow.position.set(-Math.sin(pose.yawRad) * 0.35, frame.y - 2.02 * sc, 2.6);
    duoShadow.scale.set(sc * (0.72 + 0.28 * Math.abs(Math.cos(pose.yawRad))), sc * 0.42, 1);
    dirty = true;
  };
  syncDuo3D(); paintDuo3DScreens();

  // Other walls: north + entry are Cohen's choice (Customize).
  // West side = office, east side = IMAX-type giant cinema.
  function drawWall(g: CanvasRenderingContext2D, id: string) {
    const w = wallOption(id);
    g.fillStyle = w.bg; g.fillRect(0, 0, 1024, 512);
    g.fillStyle = w.panel; g.fillRect(36, 36, 952, 440);
    g.strokeStyle = w.accent; g.lineWidth = 6; g.strokeRect(36, 36, 952, 440);
    g.textAlign = "center";
    if (w.pattern === "shelves") {
      const spine = ["#38bdf8", "#f2c94c", "#a9744f", "#14b8a6", "#ef4444", "#a855f7", "#e8f4ff"];
      for (let shelf = 0; shelf < 3; shelf++) {
        const y = 120 + shelf * 130;
        for (let i = 0; i < 34; i++) {
          g.fillStyle = spine[(i + shelf) % spine.length];
          g.globalAlpha = 0.82; g.fillRect(80 + i * 26, y - 78 - (i % 3) * 8, 18, 78 + (i % 3) * 8); g.globalAlpha = 1;
        }
        g.fillStyle = "#f2c94c"; g.fillRect(64, y, 896, 10);
      }
      g.fillStyle = "#ffe9a8"; g.font = "900 44px system-ui,sans-serif"; g.fillText("✝ Library", 512, 84);
    } else if (w.pattern === "frames") {
      [["🏰", "The Journey"], ["✝", "Be a light"], ["🌍", "Universe"], ["א", "Alef to Tav"]].forEach(([icon, label], i) => {
        const x = 110 + i * 215;
        g.strokeStyle = "#f2c94c"; g.lineWidth = 8; g.strokeRect(x, 110, 180, 240);
        g.fillStyle = "#0a1c3f"; g.fillRect(x + 10, 120, 160, 220);
        g.font = "84px system-ui,sans-serif"; g.fillText(icon, x + 90, 240);
        g.fillStyle = "#fff"; g.font = "800 26px system-ui,sans-serif"; g.fillText(label, x + 90, 315);
      });
      g.fillStyle = "#ffe9a8"; g.font = "900 44px system-ui,sans-serif"; g.fillText("Gallery", 512, 84);
    } else if (w.pattern === "letters") {
      const letters = "אבגדהוזחטיכלמנסעפצקרשת".split("");
      g.font = "900 62px system-ui,sans-serif";
      letters.forEach((ch, i) => {
        g.fillStyle = i === 21 ? "#f2c94c" : "#ecfdf5";
        g.fillText(ch, 130 + (i % 11) * 78, 190 + Math.floor(i / 11) * 130);
      });
      g.fillStyle = "#a7f3d0"; g.font = "900 44px system-ui,sans-serif";
      g.fillText("Cohen Academy — letters are allies", 512, 96);
      g.font = "800 30px system-ui,sans-serif"; g.fillText("Insert a cartridge · Play", 512, 440);
    } else if (w.pattern === "shelf-cards") {
      const cols = ["#38bdf8", "#f472b6", "#2dd4bf", "#fbbf24", "#a855f7", "#ef4444"];
      for (let shelf = 0; shelf < 2; shelf++) {
        const y = 250 + shelf * 170;
        for (let i = 0; i < 6; i++) {
          const x = 110 + i * 140;
          g.strokeStyle = cols[i]; g.lineWidth = 6; g.strokeRect(x, y - 130, 96, 130);
          g.fillStyle = "rgba(232,244,255,.28)"; g.fillRect(x, y - 130, 96, 130);
          g.fillStyle = "#f2c94c"; g.font = "900 54px system-ui,sans-serif";
          g.fillText("אבגדהו"[i], x + 48, y - 48);
        }
        g.fillStyle = "#f2c94c"; g.fillRect(80, y + 8, 864, 10);
      }
      g.fillStyle = "#ffe9a8"; g.font = "900 44px system-ui,sans-serif";
      g.fillText("Storehouse — enquiries only", 512, 92);
    } else if (w.pattern === "window") {
      const grad = g.createLinearGradient(0, 60, 0, 460);
      grad.addColorStop(0, "#bae6fd"); grad.addColorStop(0.55, "#fef3c7"); grad.addColorStop(1, "#86efac");
      g.fillStyle = grad; g.fillRect(90, 70, 844, 380);
      g.fillStyle = "#fde68a"; g.beginPath(); g.arc(790, 150, 52, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#2e6b3e";
      g.beginPath(); g.moveTo(90, 450); g.quadraticCurveTo(360, 270, 620, 450); g.fill();
      g.beginPath(); g.moveTo(430, 450); g.quadraticCurveTo(700, 300, 934, 450); g.fill();
      g.strokeStyle = "#3a2a18"; g.lineWidth = 14; g.strokeRect(90, 70, 844, 380);
      g.beginPath(); g.moveTo(512, 70); g.lineTo(512, 450); g.moveTo(90, 260); g.lineTo(934, 260); g.stroke();
    } else if (w.pattern === "stars") {
      for (let i = 0; i < 260; i++) {
        g.fillStyle = `rgba(255,255,255,${0.3 + (i % 5) * 0.14})`;
        g.beginPath(); g.arc(60 + (i * 137) % 900, 60 + (i * 89) % 390, i % 9 === 0 ? 3 : 1.6, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = "#7dd3fc"; g.font = "900 120px system-ui,sans-serif"; g.fillText("✝", 512, 290);
      g.fillStyle = "#fff"; g.font = "900 40px system-ui,sans-serif";
      g.fillText("Be a light. Be saved.", 512, 380);
    } else if (w.pattern === "zen") {
      // Quiet garden wall: bamboo, still pond, raked rings, cross light.
      g.fillStyle = "#dff5e6";
      for (let i = 0; i < 9; i++) {
        const x = 110 + i * 100;
        g.fillStyle = i % 2 ? "#2e7d5b" : "#3f9d72";
        g.fillRect(x, 70, 22, 300);
        g.fillStyle = "#f2c94c";
        [150, 230, 310].forEach((y) => g.fillRect(x - 3, y, 28, 7));
        g.fillStyle = "#57b47e";
        g.beginPath(); g.ellipse(x + 34, 110 + (i % 3) * 34, 42, 13, -0.5, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = "#e8e0c8"; g.beginPath(); g.ellipse(512, 430, 400, 52, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#b8a888"; g.lineWidth = 4;
      [330, 255, 180].forEach((r) => { g.beginPath(); g.ellipse(512, 430, r, r * 0.13, 0, 0, Math.PI * 2); g.stroke(); });
      g.fillStyle = "#7dd3fc"; g.beginPath(); g.ellipse(512, 428, 120, 22, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#8a94a6";
      [[330, 408, 46], [690, 412, 56], [512, 398, 34]].forEach(([x, y, r]) => {
        g.beginPath(); g.ellipse(x, y, r, r * 0.55, 0, 0, Math.PI * 2); g.fill();
      });
      g.fillStyle = "#f2c94c"; g.font = "900 110px system-ui,sans-serif"; g.fillText("✝", 512, 250);
      g.fillStyle = "#ecfdf5"; g.font = "900 40px system-ui,sans-serif";
      g.fillText("Zen Calm — Be a light. Be saved.", 512, 345);
    } else if (w.pattern === "city") {
      // Jerusalem Sunset: stone city, golden dome, lit windows, cross light.
      const sky = g.createLinearGradient(0, 0, 0, 512);
      sky.addColorStop(0, "#1b2a6b"); sky.addColorStop(0.55, "#7c4a6e"); sky.addColorStop(1, "#e8a04c");
      g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
      g.fillStyle = "#fff3c4"; g.beginPath(); g.arc(512, 300, 54, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#8a6f52";
      [40, 170, 300, 640, 770, 890].forEach((x, i) => g.fillRect(x, 250 + (i % 3) * 36, 120, 262));
      g.fillStyle = "#a8895f"; g.fillRect(420, 320, 190, 192);
      g.fillStyle = "#f2c94c"; g.beginPath(); g.arc(515, 322, 72, Math.PI, 0); g.fill();
      g.fillRect(510, 218, 10, 42);
      g.font = "900 44px system-ui,sans-serif"; g.fillText("✝", 515, 215);
      g.fillStyle = "#ffe9a8";
      for (let i = 0; i < 60; i++) g.fillRect(60 + (i * 149) % 900, 300 + (i * 67) % 180, 10, 14);
      g.fillStyle = "#fff"; g.font = "900 40px Georgia,serif";
      g.fillText("Be a light. Be saved.", 512, 478);
    } else {
      g.fillStyle = "#f2c94c"; g.font = "900 150px system-ui,sans-serif"; g.fillText("✝", 512, 300);
      g.fillStyle = "#fff"; g.font = "900 42px system-ui,sans-serif";
      g.fillText("Be a light. Be saved.", 512, 400);
    }
  }
  function makeWall(width: number, height: number) {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    dimMats.push(mat);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
    const paint = (id: string) => { drawWall(c.getContext("2d")!, id); tex.needsUpdate = true; dirty = true; };
    return { mesh, paint };
  }
  const northWall = makeWall(17, 9.5); add(northWall.mesh, 0, 1.5, -5.35);
  paintWallNorth = northWall.paint; northWall.paint(prefs.wallNorth);
  const entryWall = makeWall(17, 9.5);
  entryWall.mesh.rotation.y = Math.PI; add(entryWall.mesh, 0, 1.5, 7.6);
  paintWallEntry = entryWall.paint; entryWall.paint(prefs.wallEntry);
  // Office (west) and cinema (east) side walls, angled in.
  const westWall = new THREE.Mesh(new THREE.PlaneGeometry(13, 9.5), std("#2b3350", 0.9, 0.02));
  westWall.rotation.y = Math.PI / 2.6; add(westWall, -8.6, 1.5, 0.6);
  const eastWall = new THREE.Mesh(new THREE.PlaneGeometry(13, 9.5), std("#1d1430", 0.9, 0.02));
  eastWall.rotation.y = -Math.PI / 2.6; add(eastWall, 8.6, 1.5, 0.6);
  // Office skyline window on the office side (left)
  const skyline = canvasTexture(512, 320, (g) => {
    const grad = g.createLinearGradient(0, 0, 0, 320);
    grad.addColorStop(0, "#1b2a6b"); grad.addColorStop(0.6, "#7c3aed"); grad.addColorStop(1, "#f59e0b");
    g.fillStyle = grad; g.fillRect(0, 0, 512, 320);
    for (let i = 0; i < 26; i++) {
      const bw = 26 + (i % 4) * 10, bh = 90 + ((i * 53) % 150), x = i * 20;
      g.fillStyle = "#0b1226"; g.fillRect(x, 320 - bh, bw, bh);
      g.fillStyle = "#fde68a";
      for (let wnd = 0; wnd < 8; wnd++) if ((i + wnd) % 3) g.fillRect(x + 4 + (wnd % 3) * 8, 330 - bh + Math.floor(wnd / 3) * 18, 4, 6);
    }
  });
  add(box(5.6, 4.4, 0.14, std("#141a2a", 0.4, 0.6)), -4.7, 2.9, -5.15);
  const skyMat = new THREE.MeshBasicMaterial({ map: skyline, toneMapped: false }); dimMats.push(skyMat);
  add(new THREE.Mesh(new THREE.PlaneGeometry(5.25, 4.05), skyMat), -4.7, 2.9, -5.05);
  [-6.0, -4.7, -3.4].forEach((x) => add(box(0.09, 4.05, 0.05, std("#141a2a", 0.4, 0.6)), x, 2.9, -4.98));

  // Cinema side (right): IMAX-type giant Pie Cinema Wall —
  // original design, not IMAX. Curved-feel screen, gold curtains,
  // speakers, seats, projector beam.
  const cinemaCanvas = document.createElement("canvas"); cinemaCanvas.width = 1024; cinemaCanvas.height = 640;
  const paintCinema = (cart: Cartridge | null) => { const g = cinemaCanvas.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 0, 640);
    grad.addColorStop(0, "#0b1e5c"); grad.addColorStop(0.55, "#1646b8"); grad.addColorStop(1, "#7c3aed");
    g.fillStyle = grad; g.fillRect(0, 0, 1024, 640);
    for (let i = 0; i < 180; i++) {
      g.fillStyle = `rgba(255,255,255,${0.3 + (i % 5) * 0.14})`;
      g.beginPath(); g.arc((i * 137) % 1024, (i * 89) % 430, i % 9 === 0 ? 3 : 1.7, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = "#7dd3fc"; g.beginPath(); g.arc(512, 300, 150, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#22c55e"; g.beginPath(); g.ellipse(460, 260, 95, 58, -0.5, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(585, 350, 80, 48, 0.4, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#ffe9a8"; g.lineWidth = 7;
    g.beginPath(); g.ellipse(512, 300, 205, 62, -0.22, 0, Math.PI * 2); g.stroke();
    g.textAlign = "center"; g.fillStyle = "#ffe9a8";
    g.font = "900 92px system-ui,sans-serif"; g.fillText("✝", 512, 150);
    g.fillStyle = "#fff"; g.font = "900 74px system-ui,sans-serif";
    g.fillText("COHEN LABAN", 512, 540);
    g.font = "800 38px system-ui,sans-serif"; g.fillStyle = "#ffe9a8";
    g.fillText("The Journey Continues · Giant Pie Cinema", 512, 595);
    if (cart) {
      g.fillStyle = "rgba(4,16,44,.88)"; g.fillRect(112, 452, 800, 92);
      g.strokeStyle = cart.color; g.lineWidth = 6; g.strokeRect(112, 452, 800, 92);
      g.fillStyle = cart.color;
      const banner = `${cart.letter}  ${cart.name} — inside Pie Duo`;
      fitFont(g, banner, 760, 900, 54);
      g.fillText(banner, 512, 514);
    }
  };
  paintCinema(cartridge(cartInSlot(bayState(), bayState().target)) ?? cartridge(bayState().slot1) ?? cartridge(bayState().slot2));
  const cinemaTex = new THREE.CanvasTexture(cinemaCanvas); cinemaTex.colorSpace = THREE.SRGBColorSpace; cinemaTex.anisotropy = maxAniso;
  paintCinemaCart = (cart) => { paintCinema(cart); cinemaTex.needsUpdate = true; dirty = true; };
  const cinema = new THREE.Group();
  cinema.position.set(4.65, 2.15, -4.15); cinema.rotation.y = -0.30; room.add(cinema);
  const cFrame = box(5.9, 3.95, 0.16, std("#0b1226", 0.35, 0.5)); cinema.add(cFrame);
  const cTrim = box(6.02, 0.12, 0.2, gold); cTrim.position.y = 2.02; cinema.add(cTrim);
  const cTrimB = box(6.02, 0.12, 0.2, gold); cTrimB.position.y = -2.02; cinema.add(cTrimB);
  const cinemaMat = new THREE.MeshBasicMaterial({ map: cinemaTex, toneMapped: false }); dimMats.push(cinemaMat);
  const cScreen = new THREE.Mesh(new THREE.PlaneGeometry(5.55, 3.6), cinemaMat);
  cScreen.position.z = 0.1; cinema.add(cScreen);
  // Gold curtains + valance
  const curtainMat = std("#8a1f2d", 0.85, 0.05);
  [-3.18, 3.18].forEach((x) => {
    for (let i = 0; i < 4; i++) {
      const foldC = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 4.3, 10), curtainMat);
      foldC.position.set(x + (i - 1.5) * 0.17, 0, 0.16); cinema.add(foldC);
    }
    const tie = box(0.62, 0.14, 0.3, gold); tie.position.set(x, -0.7, 0.2); cinema.add(tie);
  });
  const valance = box(6.9, 0.55, 0.24, curtainMat); valance.position.set(0, 2.32, 0.14); cinema.add(valance);
  const valanceTrim = box(6.9, 0.1, 0.26, gold); valanceTrim.position.set(0, 2.06, 0.14); cinema.add(valanceTrim);
  // Speakers flanking the giant screen
  [-3.85, 3.85].forEach((x) => {
    const spk = box(0.62, 2.3, 0.55, std("#111827", 0.5, 0.3));
    spk.position.set(x, -0.7, 0.1); cinema.add(spk);
    [0.05, -0.65, -1.25].forEach((y, i) => {
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.2 - i * 0.035, 0.2 - i * 0.035, 0.08, 20), gold);
      cone.rotation.x = Math.PI / 2; cone.position.set(x, y, 0.42); cinema.add(cone);
    });
  });
  // Cinema seats (right foreground, facing the giant screen)
  const seatMat = std("#5b21b6", 0.8, 0.05);
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 4; i++) {
      const seat = new THREE.Group();
      seat.position.set(2.75 + i * 1.18, -2.75 + row * 0.28, 0.9 + row * 1.55);
      seat.rotation.y = -0.30; room.add(seat);
      const back = box(0.92, 1.15, 0.22, seatMat); back.position.y = 0.55; seat.add(back);
      const cushion = box(0.92, 0.2, 0.8, seatMat); cushion.position.set(0, 0.05, -0.32); seat.add(cushion);
      const head = box(0.6, 0.28, 0.16, gold); head.position.set(0, 1.22, 0.02); seat.add(head);
      [-0.52, 0.52].forEach((x) => {
        const arm = box(0.14, 0.5, 0.75, std("#2a1a4a", 0.7, 0.1));
        arm.position.set(x, 0.32, -0.25); seat.add(arm);
      });
    }
  }
  // Projector + light beam to the giant screen
  const projector = box(0.55, 0.34, 0.7, std("#111827", 0.4, 0.5));
  add(projector, 1.7, 5.55, 1.9);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff3c4, toneMapped: false }));
  lens.rotation.x = Math.PI / 2; add(lens, 1.85, 5.5, 1.5);
  const beamFrom = new THREE.Vector3(1.85, 5.5, 1.45);
  const beamTo = new THREE.Vector3(4.65, 2.3, -4.0);
  const beamLen = beamFrom.distanceTo(beamTo);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 1.55, beamLen, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }));
  beam.position.copy(beamFrom).add(beamTo).multiplyScalar(0.5);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0),
    beamFrom.clone().sub(beamTo).normalize());
  room.add(beam);

  // v1.3 architectural office: matte walnut + veined stone desk, tray, charging ring
  const marble = canvasTexture(1024, 512, (g) => {
    g.fillStyle = "#6b4632"; g.fillRect(0, 0, 1024, 512);
    g.strokeStyle = "rgba(232,226,214,.65)"; g.lineWidth = 2;
    for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo((i * 67) % 512, 0); g.bezierCurveTo((i * 91) % 512, 80, (i * 43) % 512, 170, (i * 113) % 512, 256); g.stroke(); }
  });
  // Office desk on the office side (left); cinema floor right.
  const deskMat = new THREE.MeshStandardMaterial({ map: marble, roughness: 0.42, metalness: 0.05 });
  add(new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.32, 6.6), deskMat), -3.6, -2.35, 0.8);
  add(box(8.2, 0.07, 0.07, gold), -3.6, -2.2, 4.05);
  const cinemaFloor = box(7.6, 0.24, 7.2, std("#241040", 0.9, 0.02));
  add(cinemaFloor, 4.3, -3.05, 0.6);
  add(box(7.6, 0.06, 0.06, gold), 4.3, -2.92, 4.15);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), std("#1d3a6e", 0.9, 0));
  rug.rotation.x = -Math.PI / 2; rug.scale.set(1.35, 0.55, 1); add(rug, -3.6, -3.15, 2.6);
  const rugRing = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.05, 6, 64),
    new THREE.MeshBasicMaterial({ color: 0xf2c94c, transparent: true, opacity: 0.8 }));
  rugRing.rotation.x = Math.PI / 2; rugRing.scale.set(1.35, 0.55, 1); add(rugRing, -3.6, -3.12, 2.6);
  add(box(2.4, 2.6, 0.35, std("#2a3350", 0.8, 0.05)), -3.6, -3.4, 4.6); // office chair back
  add(box(2.6, 0.18, 0.4, gold), -3.6, -2.15, 4.6);
  // Clean desk props: stone inlay, cartridge tray, charging ring.
  add(box(5.8, 0.08, 2.2, std("#e8e2d6", 0.28, 0.04)), -3.6, -2.16, 0.4);
  const tray = box(2.5, 0.14, 0.85, std("#2a211c", 0.55, 0.15)); add(tray, -5.7, -2.05, 2.7);
  for (let i = 0; i < 5; i++) add(box(0.08, 0.28, 0.78, gold), -6.75 + i * 0.52, -1.9, 2.7);
  const chargeRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.06, 10, 56),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 }));
  chargeRing.rotation.x = Math.PI / 2; add(chargeRing, -1.4, -2.08, 2.7);
  add(box(0.18, 0.5, 0.18, gold), -1.4, -1.85, 2.7);

  // Monitor left, floor lamp right, desk lamp, plant, books
  const monitorCanvas = document.createElement("canvas"); monitorCanvas.width = 384; monitorCanvas.height = 256;
  const paintMonitor = (cart: Cartridge | null) => { const g = monitorCanvas.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 384, 256);
    grad.addColorStop(0, "#1646b8"); grad.addColorStop(1, "#7c3aed");
    g.fillStyle = grad; g.fillRect(0, 0, 384, 256);
    g.fillStyle = "#ffe9a8"; g.font = "900 64px system-ui,sans-serif"; g.textAlign = "center";
    g.fillText("✝", 192, 110);
    g.fillStyle = "#fff"; g.font = "800 30px system-ui,sans-serif";
    g.fillText("Pie Duo", 192, 165); g.font = "700 20px system-ui,sans-serif";
    g.fillText("Be a light. Be saved.", 192, 205);
    if (cart) {
      g.fillStyle = "rgba(4,16,44,.9)"; g.fillRect(22, 196, 340, 46);
      g.strokeStyle = cart.color; g.lineWidth = 4; g.strokeRect(22, 196, 340, 46);
      g.fillStyle = cart.color;
      const monLabel = `${cart.letter} ${cart.name}`;
      fitFont(g, monLabel, 320, 900, 26);
      g.fillText(monLabel, 192, 228);
    }
  };
  paintMonitor(cartridge(cartInSlot(bayState(), bayState().target)) ?? cartridge(bayState().slot1) ?? cartridge(bayState().slot2));
  const monitorTex = new THREE.CanvasTexture(monitorCanvas); monitorTex.colorSpace = THREE.SRGBColorSpace;
  paintMonitorCart = (cart) => { paintMonitor(cart); monitorTex.needsUpdate = true; dirty = true; };
  const monitor = new THREE.Group(); monitor.position.set(-4.9, -0.4, -1.6); monitor.rotation.y = 0.35; room.add(monitor);
  monitor.add(box(2.7, 1.8, 0.1, std("#111827", 0.4, 0.5)));
  const monitorMat = new THREE.MeshBasicMaterial({ map: monitorTex, toneMapped: false }); dimMats.push(monitorMat);
  const mScreen = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.6), monitorMat);
  mScreen.position.z = 0.06; monitor.add(mScreen);
  const mStand = box(0.16, 1.1, 0.16, gold); mStand.position.y = -1.4; monitor.add(mStand);
  const mBase = box(1.1, 0.08, 0.6, gold); mBase.position.y = -1.95; monitor.add(mBase);

  const floorLamp = new THREE.Group(); floorLamp.position.set(-6.9, -2.2, -0.4); room.add(floorLamp);
  const flBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.12, 20), gold); floorLamp.add(flBase);
  const flStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.4, 10), gold); flStem.position.y = 2.2; floorLamp.add(flStem);
  const flShade = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.9, 24, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xf6e3b4, roughness: 0.6, side: THREE.DoubleSide, emissive: 0xffc46b, emissiveIntensity: 0.7 }));
  flShade.position.y = 4.6; floorLamp.add(flShade);

  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 0.12, 20), gold); add(lampBase, -3.6, -2.12, 1.4);
  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.7, 10), gold);
  lampStem.rotation.z = 0.22; add(lampStem, -3.6, -1.25, 1.4);
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.62, 24, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xf6e3b4, roughness: 0.6, side: THREE.DoubleSide, emissive: 0xffc46b, emissiveIntensity: 0.65 }));
  add(lampShade, -3.4, -0.35, 1.4);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.26, 0.55, 16), std("#8a5a33", 0.8, 0.02));
  add(pot, -0.6, -1.9, 1.2);
  [[0, 0.75, 0], [-0.3, 0.5, 0.12], [0.3, 0.55, -0.1]].forEach(([dx, dy, dz]) => {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), std("#2e6b3e", 0.85, 0));
    leaf.scale.y = 1.25; add(leaf, -0.6 + dx, -1.6 + dy, 1.2 + dz);
  });
  [[-1.9, "#1d4e89", -0.35], [-1.75, "#7c2d12", -0.2]].forEach(([x, c, r], i) => {
    const book = box(1.15, 0.15, 0.85, std(c as string, 0.55, 0.1));
    book.rotation.y = r as number; add(book, x as number, -2.1 + i * 0.16, 2.5);
    const band = box(1.17, 0.05, 0.2, gold); band.rotation.y = r as number;
    add(band, x as number, -2.03 + i * 0.16, 2.5);
  });

  // Gemini glass panels flanking, translucent, theme glow follows CSS accent
  const glassPanels: THREE.MeshStandardMaterial[] = [];
  [-7.5, 7.5].forEach((x) => {
    const mat = std("#38bdf8", 0.08, 0.1, 0.3); glassPanels.push(mat);
    const panel = box(1.1, 6.4, 0.09, mat); panel.rotation.y = x < 0 ? 0.3 : -0.3; add(panel, x, 1.2, -3.4);
  });

  // Actual digital 3D cartridges: clear shelf — thirteen Pie
  // cartridges front row, six Space cartridges back row — on the
  // office desk (tap one in the space to load it) + a glowing slot
  // pedestal centre-front where the loaded cartridge rises.
  const shellC = shellColor(prefs.shell);
  shellMatRef = crystal(shellC.hex, shellC.opacity, 1.8); // slot cartridge crystal too
  const cartMeshes: THREE.Object3D[] = [];
  const shelfCartGrps: { id: string; grp: THREE.Group; face: THREE.Mesh; canvas: HTMLCanvasElement; tex: THREE.CanvasTexture; backCanvas: HTMLCanvasElement; backTex: THREE.CanvasTexture }[] = [];
  const cartFace = (cart: Cartridge) => canvasTexture(128, 176, (g) => {
    paintCartFace(g, 128, 176, cart, prefs.cartFace); // v2.5 crystal label front / circuit back
  });
  const shelfGroup = new THREE.Group(); room.add(shelfGroup); // v3.3 one crystal shelf stands in the office/theater environment
  syncEnvShelf3D = () => { const pose = envShelfPose(lookView);
    shelfGroup.visible = pose.visible; pedestal.visible = lookView === "duo3d"; // v4.2 statue pedestal in hero view
    shelfGroup.position.set(pose.x, pose.y, pose.z); shelfGroup.rotation.y = pose.rotY;
    dirty = true; };
  const shelfRail = box(7.7, 0.12, 0.55, gold); // v3.8 rail actually added (was comment-swallowed)
  shelfRail.position.set(0, -3.9, 4.6); shelfGroup.add(shelfRail);
  const spaceRail = box(3.9, 0.12, 0.55, gold); spaceRail.position.set(0, -3.14, 4.12); shelfGroup.add(spaceRail);
  const pinSpots: [number, number, number][] = []; // v4.3 gold contacts instanced: 132 meshes -> 1 draw
  CARTRIDGES.forEach((cart, i) => {
    const spaceRow = Boolean(cart.spaceSlug);
    const rowI = spaceRow ? SPACE_CARTRIDGES.indexOf(cart) : i;
    const frontN = CARTRIDGES.filter((c) => !c.spaceSlug).length;
    const x = spaceRow ? -1.4 + rowI * 0.56 : -3.6 + i * (7.2 / Math.max(1, frontN - 1)); // v3.0 count-aware: whole front row spaced within the rail
    const grp = new THREE.Group(); grp.position.set(x, spaceRow ? -2.68 : -3.52, spaceRow ? 4.12 : 4.6); grp.rotation.y = 0.04; shelfGroup.add(grp);
    const finMat = crystal(cart.color, cartridgeFinish(cart.id).finish === "translucent" ? 0.42 : 0.58, 1.9); // premium crystal, not flat alpha
    const body = box(0.44, 0.8, 0.14, finMat); // v3.8 crystal crystal body actually added
    body.userData.cartId = cart.id; grp.add(body);
    const caseSpine = box(0.05, 0.8, 0.11, gold); caseSpine.position.x = -0.22; grp.add(caseSpine);
    /* v4.2 actual 3D virtual cartridge: inner board core + chip
     * + gold contacts inside the clearcoat crystal shell. */
    const core = box(0.34, 0.62, 0.045, std("#0e3a2e", 0.45, 0.3)); core.position.z = -0.01; grp.add(core);
    const coreChip = box(0.16, 0.16, 0.03, std("#141c38", 0.35, 0.55)); coreChip.position.set(0, 0.12, 0.025); grp.add(coreChip);
    for (let k = 0; k < 6; k++) pinSpots.push([x - 0.13 + k * 0.052, (spaceRow ? -2.68 : -3.52) - 0.36, (spaceRow ? 4.12 : 4.6) + 0.03]);
    const grip = box(0.46, 0.07, 0.16, gold); grip.position.y = 0.42; grp.add(grip);
    const faceCanvas = document.createElement("canvas"); faceCanvas.width = 128; faceCanvas.height = 176;
    paintCartFace(faceCanvas.getContext("2d")!, 128, 176, cart, prefs.cartFace);
    const faceTex = new THREE.CanvasTexture(faceCanvas); faceTex.colorSpace = THREE.SRGBColorSpace; faceTex.anisotropy = 8;
    const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.72),
      new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, toneMapped: false }));
    faceMesh.position.z = 0.078; faceMesh.userData.cartId = cart.id; grp.add(faceMesh);
    const backCanvas = document.createElement("canvas"); backCanvas.width = 128; backCanvas.height = 176;
    paintCartFace(backCanvas.getContext("2d")!, 128, 176, cart, "back");
    const backTex = new THREE.CanvasTexture(backCanvas); backTex.colorSpace = THREE.SRGBColorSpace; backTex.anisotropy = 8;
    const backMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.72),
      new THREE.MeshBasicMaterial({ map: backTex, transparent: true, toneMapped: false }));
    backMesh.position.z = -0.078; backMesh.rotation.y = Math.PI; backMesh.userData.cartId = cart.id; grp.add(backMesh);
    // Phone-size invisible hit proxy: a clear cartridge is a small
    // target; fingers need the whole shelf slot to count as a tap.
    const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    hitMat.visible = false; // v4.3 raycast still hits, renderer skips the draw
    const hitProxy = box(0.48, 0.9, 0.34, hitMat);
    hitProxy.userData.cartId = cart.id; grp.add(hitProxy);
    cartMeshes.push(hitProxy, body, faceMesh);
    shelfCartGrps.push({ id: cart.id, grp, face: faceMesh, canvas: faceCanvas, tex: faceTex, backCanvas, backTex });
  });
  {
    const pins = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.09, 0.02), gold, pinSpots.length);
    const pinDummy = new THREE.Object3D();
    pinSpots.forEach(([px, py, pz], i) => {
      pinDummy.position.set(px, py, pz); pinDummy.rotation.set(0, 0.04, 0);
      pinDummy.updateMatrix(); pins.setMatrixAt(i, pinDummy.matrix);
    });
    shelfGroup.add(pins);
  }
  // v0.4 reference: lit circular pedestal under Pie Duo, chrome-gold ring.
  const pedestal = new THREE.Group(); pedestal.position.set(0, -2.1, 2.35); room.add(pedestal); // v4.2 lit gold pedestal, jewelry statue — one Duo on it
  const pedLight = new THREE.PointLight(0xffc46b, 10, 9); pedLight.position.set(0, 0.7, 0.6); pedestal.add(pedLight);
  const pedDisc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.7, 0.28, 56), std("#141a2a", 0.3, 0.75));
  pedestal.add(pedDisc);
  const pedAo = new THREE.Mesh(new THREE.CircleGeometry(4.1, 40), // baked-look ambient occlusion
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
  pedAo.rotation.x = -Math.PI / 2; pedAo.position.y = -0.16; pedestal.add(pedAo);
  const pedRing = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.07, 10, 72),
    new THREE.MeshBasicMaterial({ color: 0xf2c94c, transparent: true, opacity: 0.9 }));
  pedRing.rotation.x = Math.PI / 2; pedRing.position.y = 0.16; pedestal.add(pedRing);
  const pedGlow = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.05, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 }));
  pedGlow.rotation.x = Math.PI / 2; pedGlow.position.y = 0.17; pedestal.add(pedGlow);
  // Slot pedestal: loaded cartridge rises and glows, room light answers.
  const slotGroup = new THREE.Group(); slotGroup.visible = false; slotGroup.position.set(0, -3.05, 3.35); room.add(slotGroup); // v3.2 rests — cartridges live in the Duo side slots
  const slotBase = box(1.25, 0.22, 0.7, std("#141a2a", 0.35, 0.6)); slotBase.position.y = 0.1; slotGroup.add(slotBase);
  const slotTrim = box(1.3, 0.07, 0.74, gold); slotTrim.position.y = 0.24; slotGroup.add(slotTrim);
  const slotGlowMat = new THREE.MeshBasicMaterial({ color: 0xf2c94c, transparent: true, opacity: 0.35 });
  const slotGlow = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.045, 8, 48), slotGlowMat);
  slotGlow.rotation.x = Math.PI / 2; slotGlow.position.y = 0.3; slotGroup.add(slotGlow);
  const slotCart = new THREE.Group(); slotGroup.add(slotCart);
  const slotBody = box(0.72, 1.18, 0.13, shellMatRef); slotCart.add(slotBody);
  let slotFaceMat: THREE.MeshBasicMaterial | null = null;
  let slotTargetY = -0.75, slotY = -0.75;
  const setSlotCart = (cart: Cartridge | null) => {
    if (slotFaceMat) { slotFaceMat.map?.dispose(); slotFaceMat.dispose(); slotFaceMat = null; }
    slotCart.children.filter((c) => c !== slotBody).forEach((c) => slotCart.remove(c));
    slotTargetY = cart ? 0.92 : -0.75;
    slotGlowMat.color.set(cart?.color ?? "#f2c94c");
    slotGlowMat.opacity = cart ? 0.9 : 0.35;
    warm.color.set(cart?.color ?? "#ffc46b");
    if (cart) {
      slotFaceMat = new THREE.MeshBasicMaterial({ map: cartFace(cart), transparent: true, toneMapped: false });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.1), slotFaceMat);
      face.position.z = 0.075; slotCart.add(face);
      const backFace = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.1),
        new THREE.MeshBasicMaterial({ map: canvasTexture(128, 176, (g) => paintCartFace(g, 128, 176, cart, "back")), transparent: true, toneMapped: false }));
      backFace.position.z = -0.075; backFace.rotation.y = Math.PI; slotCart.add(backFace);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.03, 8, 48),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(cart.color), transparent: true, opacity: 0.85 }));
      halo.position.z = 0.02; slotCart.add(halo);
    }
    dirty = true;
  };
  setCart3D = setSlotCart;
  syncShelf3D = () => { const inside = new Set(loadedCartIds());
    shelfCartGrps.forEach(({ id, grp, face }) => {
      const gone = inside.has(id);
      grp.position.y = (SPACE_CARTRIDGES.some((c) => c.id === id) ? -2.68 : -3.52) + (gone ? -0.34 : 0);
      (face.material as THREE.MeshBasicMaterial).opacity = gone ? 0.28 : 1;
    }); dirty = true; };
  syncShelf3D();
  repaintCartFaces3D = () => { // v2.5 flip: shelf + slot pedestal + side carts repaint
    shelfCartGrps.forEach(({ id, canvas, tex }) => {
      const c = cartridge(id); if (!c) return;
      paintCartFace(canvas.getContext("2d")!, 128, 176, c, prefs.cartFace); tex.needsUpdate = true;
    });
    setSlotCart(cartridge(cartInSlot(bayState(), bayState().target)) ?? cartridge(bayState().slot1) ?? cartridge(bayState().slot2));
    paintDuo3DScreens?.(); dirty = true;
  };
  slotCart.position.y = slotY;
  setSlotCart(cartridge(cartInSlot(bayState(), bayState().target)) ?? cartridge(bayState().slot1) ?? cartridge(bayState().slot2));
  slotY = slotTargetY; slotCart.position.y = slotY;

  /* v1.4 asset pack hooks: only when Cohen chooses pack-ready.
   * Same-origin assets/manifest.json, sanitized slots, dynamic
   * KTX2/GLB/HDRI/image loaders; any miss keeps procedural. */
  if (prefs.assetQuality === "pack-ready") {
    void (async () => {
      try {
        const res = await fetch("./assets/manifest.json", { cache: "no-cache" });
        if (!res.ok) throw new Error("no pack");
        const manifest = await res.json() as unknown;
        const { rejected } = sanitizeAssetManifest(manifest);
        const plan = assetSwapPlan(manifest).filter((x) => x.source === "pack");
        if (!plan.length) throw new Error("empty pack");
        let loaded = 0;
        for (const item of plan) {
          try {
            if (item.loader === "image" || item.loader === "ktx2") {
              let tex: THREE.Texture;
              if (item.loader === "ktx2") {
                const mod = await import("three/examples/jsm/loaders/KTX2Loader.js");
                const ktx2 = new mod.KTX2Loader().setTranscoderPath("./assets/basis/").detectSupport(renderer);
                tex = await ktx2.loadAsync(`./${item.path}`);
              } else tex = await new THREE.TextureLoader().loadAsync(`./${item.path}`);
              tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
              if (item.id === "stone-desk") { deskMat.map = tex; deskMat.needsUpdate = true; }
              else if (item.id === "shell-pbr" && shellMatRef) { shellMatRef.map = tex; shellMatRef.needsUpdate = true; }
              else if (item.id === "cartridge-inlays") { slotGlowMat.map = tex; slotGlowMat.needsUpdate = true; }
              else { tex.dispose(); continue; }
              loaded++;
            } else if (item.loader === "hdri") {
              const mod = await import("three/examples/jsm/loaders/RGBELoader.js");
              const hdr = await new mod.RGBELoader().loadAsync(`./${item.path}`);
              hdr.mapping = THREE.EquirectangularReflectionMapping;
              const pm = new THREE.PMREMGenerator(renderer);
              const oldEnv = scene.environment;
              scene.environment = pm.fromEquirectangular(hdr).texture;
              oldEnv?.dispose(); hdr.dispose(); pm.dispose();
              loaded++;
            } else if (item.loader === "glb") {
              const mod = await import("three/examples/jsm/loaders/GLTFLoader.js");
              const gltf = await new mod.GLTFLoader().loadAsync(`./${item.path}`);
              const model = gltf.scene as THREE.Object3D;
              model.name = `asset-pack-${item.id}`; model.scale.setScalar(0.62);
              arDuo.add(model); loaded++;
            }
          } catch { /* slot keeps procedural fallback */ }
        }
        assetPackStatus = loaded
          ? `Asset pack: ${loaded} slot${loaded === 1 ? "" : "s"} swapped in, rest procedural${rejected.length ? `, ${rejected.length} rejected` : ""}.`
          : "Asset pack found but nothing loaded — procedural assets here, honest fallback.";
        dirty = true;
      } catch {
        assetPackStatus = "No asset pack beside the site — procedural assets here. Place assets/manifest.json to swap KTX2/GLB/HDRI slots.";
      }
    })();
  }

  // 3D Zen Calm quiet garden around Pie Duo (Cohen directive).
  // Portrait-first: garden lives in the bottom foreground band and
  // bamboo tips above the shrunken device, so it is visible on a
  // phone while Pie Duo stays centre and Pie OS stays on screens.
  // Slow breathing light, still when Reduced Motion. Original only.
  const zenGroup = new THREE.Group(); zenGroup.visible = prefs.zenCalm; room.add(zenGroup);
  const zAdd = (m: THREE.Object3D, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); zenGroup.add(m); return m; };
  // Raised pale gravel deck in front of desk/seats (no intersections)
  const deck = box(4.9, 0.22, 2.0, std("#e8e0c8", 0.95, 0)); zAdd(deck, 0, -3.18, 4.55);
  const deckTrim = box(4.9, 0.07, 0.07, gold); zAdd(deckTrim, 0, -3.08, 5.52);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xf2c94c, transparent: true, opacity: 0.55 });
  const gravelRingMat = std("#b8a888", 0.9, 0);
  [1.55, 1.12, 0.72].forEach((r, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.032, 6, 64),
      i === 0 ? ringMat : gravelRingMat);
    ring.rotation.x = Math.PI / 2; ring.scale.set(1.25, 0.55, 1);
    zAdd(ring, -0.95, -3.05 + i * 0.012, 4.55); // offset: never an eye
  });
  // Still pond right of the rings, on the deck
  const pond = new THREE.Mesh(new THREE.CircleGeometry(0.78, 36),
    new THREE.MeshStandardMaterial({ color: 0x2a7fa8, roughness: 0.08, metalness: 0.05, envMapIntensity: 1.4, transparent: true, opacity: 0.92 })); // still pond, env reflection only — calm by design
  pond.rotation.x = -Math.PI / 2; pond.scale.set(1.25, 0.62, 1); zAdd(pond, 1.35, -3.04, 4.55);
  const pondRim = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.055, 6, 48), std("#8a94a6", 0.9, 0));
  pondRim.rotation.x = Math.PI / 2; pondRim.scale.set(1.25, 0.62, 1); zAdd(pondRim, 1.35, -3.03, 4.55);
  // Smooth stones on the deck
  const stoneMat = std("#8a94a6", 0.85, 0.02);
  [[-0.95, 4.5, 0.3], [0.25, 4.95, 0.24], [1.95, 4.15, 0.28], [-2.0, 4.9, 0.22]]
    .forEach(([x, z, r]) => {
      const stone = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10), stoneMat);
      stone.scale.y = 0.55; zAdd(stone, x, -3.06 + r * 0.4, z);
    });
  // Bamboo clusters flanking the device, tips above it
  const bambooMat = std("#3f9d72", 0.7, 0.02), leafMat = std("#57b47e", 0.85, 0);
  const stalkGeo = new THREE.CylinderGeometry(0.075, 0.095, 1, 8);
  const leafGeo = new THREE.SphereGeometry(0.4, 10, 8);
  [-1.9, 1.9].forEach((baseX) => {
    for (let i = 0; i < 4; i++) {
      const x = baseX + (i - 1.5) * 0.26, h = 7.4 + (i % 3) * 0.7, z = 0.7 + (i % 2) * 0.8;
      const stalk = new THREE.Mesh(stalkGeo, bambooMat);
      stalk.scale.y = h; zAdd(stalk, x, -3.2 + h / 2, z);
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.scale.set(1.6, 0.3, 0.55); leaf.rotation.z = baseX < 0 ? 0.45 : -0.45;
      zAdd(leaf, x + (baseX < 0 ? -0.3 : 0.3), -3.2 + h - 0.35, z);
    }
  });
  // Stone lanterns on the deck corners, gold cross finial
  const lanternMats: THREE.MeshStandardMaterial[] = [];
  [-2.15, 2.15].forEach((x) => {
    const gLantern = new THREE.Group();
    gLantern.position.set(x, -3.07, 4.45); gLantern.scale.setScalar(0.82); zenGroup.add(gLantern);
    const stoneM = std("#7c8698", 0.9, 0.02);
    const base = box(0.72, 0.22, 0.72, stoneM); base.position.y = 0.11; gLantern.add(base);
    const post = box(0.3, 1.05, 0.3, stoneM); post.position.y = 0.74; gLantern.add(post);
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffc46b, emissiveIntensity: 1.1, roughness: 0.4 });
    lanternMats.push(lightMat);
    const lightBox = box(0.62, 0.55, 0.62, lightMat); lightBox.position.y = 1.55; gLantern.add(lightBox);
    const frame = box(0.7, 0.1, 0.7, stoneM); frame.position.y = 1.28; gLantern.add(frame);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.5, 4), stoneM);
    roof.rotation.y = Math.PI / 4; roof.position.y = 2.08; gLantern.add(roof);
    const crossV = box(0.09, 0.42, 0.09, gold); crossV.position.y = 2.52; gLantern.add(crossV);
    const crossH = box(0.3, 0.09, 0.09, gold); crossH.position.y = 2.58; gLantern.add(crossH);
  });
  // Soft mist, low over the deck
  const mistMat = new THREE.MeshBasicMaterial({ color: 0xe8fff2, transparent: true, opacity: 0.1, depthWrite: false });
  [[-1.4, 4.8], [1.4, 4.8]].forEach(([x, z]) => {
    const mist = new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 8), mistMat);
    mist.scale.set(1.5, 0.2, 0.55); zAdd(mist, x, -2.78, z);
  });

  // Star points in room (Gemini starfield, 3D layer)
  const starGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(360 * 3);
  for (let i = 0; i < 360; i++) {
    pos[i * 3] = ((i * 137) % 170) / 10 - 8.5;
    pos[i * 3 + 1] = ((i * 89) % 110) / 10 - 2.5;
    pos[i * 3 + 2] = -4.6 - (i % 4) * 0.3;
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const starPoints = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcfe9ff, size: 0.045, transparent: true, opacity: 0.9 }));
  room.add(starPoints);
  // Zen Calm dims bright screens/walls, rests beam + stars, lowers light.
  const applyZen3D = (on: boolean) => {
    zenGroup.visible = on; syncEnvShelf3D?.(); // v3.3 environment shelf follows the view
    dimMats.forEach((m) => m.color.setScalar(on ? 0.48 : 1));
    beam.visible = !on; starPoints.visible = !on && prefs.starfield;
    ambient.intensity = on ? 1.05 : 1.7; key.intensity = on ? 1.7 : 3.2;
    dirty = true;
  };
  setZen3D = applyZen3D; applyZen3D(prefs.zenCalm);
  markRoomDirty = () => { dirty = true; };
  setStar3D = (on: boolean) => { starPoints.visible = on && !prefs.zenCalm; dirty = true; };
  starPoints.visible = prefs.starfield && !prefs.zenCalm;

  // Orbit: drag the space (stage margins, or horizontal flick on
  // the screens — device covers the stage on a phone). Clamped,
  // damped, no idle spin; glide only when Room flick is on.
  let yaw = 0, pitch = 0, velYaw = 0, dragging = false, dragId = -1, duoDragStartYaw = 0;
  let lastX = 0, lastY = 0, downX = 0, downY = 0, lastT = 0, velX = 0;
  let foldSide: "left" | "right" | null = null; // v3.0 hold + open/close yourself
  /* v3.3 grab a crystal cartridge off the office/theater
   * environment shelf yourself and place it in the Pie Duo. */
  let envDrag: { id: number; cart: Cartridge; x: number; y: number; moved: number; ghost: HTMLElement | null } | null = null;
  const envCartAt = (cx: number, cy: number): Cartridge | null => {
    if (!envShelfPose(lookView).visible || !shelfGroup.visible || !prefs.gestures.tapCart3d) return null;
    const ndc = new THREE.Vector2((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(cartMeshes, false)[0];
    return cartridge(hit?.object.userData.cartId as string | undefined);
  };
  orbitRoomBy = (dx, dy, releaseVel) => {
    if (releaseVel !== 0) { velYaw = releaseVel; dirty = true; return; }
    yaw = orbitClamp(yaw + dx * (prefs.gestureMode === "pro" ? 0.008 : 0.006), -0.65, 0.65);
    pitch = orbitClamp(pitch + dy * 0.003, -0.16, 0.2);
    dirty = true;
  };
  stage.addEventListener("pointerdown", (e) => {
    if (dragging) return;
    dragging = true; dragId = e.pointerId;
    lastX = downX = e.clientX; lastY = downY = e.clientY; lastT = performance.now(); velX = 0; duoDragStartYaw = prefs.deviceYaw;
    foldSide = null; // v3.2 visible gold handles fold; stage drag only turns — no invisible zones
    const grabbed = envCartAt(e.clientX, e.clientY);
    if (grabbed) { envDrag = { id: e.pointerId, cart: grabbed, x: e.clientX, y: e.clientY, moved: 0, ghost: null };
      showGesture(`💎 Grabbed ${grabbed.name} off the ${envShelfPose(lookView).label.toLowerCase()} — drag it onto Pie Duo`); }
    try { stage.setPointerCapture(e.pointerId); } catch { /* mouse */ }
  });
  stage.addEventListener("pointermove", (e) => {
    if (envDrag && e.pointerId === envDrag.id) {
      envDrag.moved = Math.max(envDrag.moved, Math.hypot(e.clientX - envDrag.x, e.clientY - envDrag.y));
      if (envDrag.moved > 10) {
        envDrag.ghost ??= cartGhost(envDrag.cart, e.clientX, e.clientY);
        envDrag.ghost.style.left = `${e.clientX}px`; envDrag.ghost.style.top = `${e.clientY}px`;
        const slot = lookView === "duo3d"
          ? holdShelfDrop(e.clientX, e.clientY, window.innerWidth, window.innerHeight) // v4.4 duo-body hidden in hold view
          : envDropSlot(e.clientX, e.clientY, document.getElementById("duo-body")?.getBoundingClientRect());
        markBayDrag(slot);
        showGesture(slot ? `💎 Let go — ${envDrag.cart.name} into Slot ${slot}` : `💎 Drag ${envDrag.cart.name} onto Pie Duo — left Slot 1, right Slot 2`);
      }
      return;
    }
    if (!dragging || e.pointerId !== dragId || twoFinger) return;
    const now = performance.now(), dt = Math.max(1, now - lastT);
    velX = (e.clientX - lastX) / dt; lastT = now;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) <= 6) { lastX = e.clientX; lastY = e.clientY; return; } // v4.3 deadzone: tap jitter never turns/folds
    if (lookView === "duo3d" && foldSide && prefs.gestures.hingeSwipe) {
      // v3.0 hold the Duo and open/close it yourself: outer edge
      // inward folds shut, outward opens. Middle drag still turns.
      applyHinge(holdFoldDeg(hingeDeg, e.clientX - lastX, foldSide), false);
      if (Math.abs(e.clientX - downX) > 14) showGesture(hingeDeg < 90 ? `🥧 Closing Pie Duo yourself ${Math.round(hingeDeg)}°` : `🥧 Opening Pie Duo yourself ${Math.round(hingeDeg)}°`);
    }
    else if (lookView === "duo3d" && !prefs.viewLock && prefs.gestures.hingeSwipe) {
      // Drag the real 3D Pie Duo itself: turn + tilt, OS stays on screens.
      applyRotate(prefs.deviceYaw + (e.clientX - lastX) * 0.35, prefs.devicePitch + (e.clientY - lastY) * 0.18, false);
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 18) showGesture(`🥧 Turning 3D Pie Duo ${Math.round(prefs.deviceYaw)}°`);
    }
    else if (prefs.viewLock) { if (Math.abs(e.clientX - downX) > 18) poseBlocked("orbit"); }
    else if (prefs.gestures.roomFlick) { orbitRoomBy?.(e.clientX - lastX, e.clientY - lastY, 0); if (Math.abs(e.clientX - downX) > 18) showGesture("🧭 Looking around the space"); }
    lastX = e.clientX; lastY = e.clientY;
  });
  stage.addEventListener("pointerup", (e) => {
    if (envDrag && e.pointerId === envDrag.id) {
      const { cart, moved } = envDrag; envDrag.ghost?.remove(); envDrag = null;
      dragging = false; dragId = -1; markBayDrag(null);
      if (moved <= CART_TAP_PX) { loadCartridge(cart.id); return; } // tap the shelf cartridge: insert chosen slot
      const slot = lookView === "duo3d"
        ? holdShelfDrop(e.clientX, e.clientY, window.innerWidth, window.innerHeight)
        : envDropSlot(e.clientX, e.clientY, document.getElementById("duo-body")?.getBoundingClientRect());
      if (slot) loadCartridge(cart.id, true, slot);
      else { buzzKind("tap"); showGesture("💎 Back on the shelf");
        setStatus(`${cart.name} back on the ${envShelfPose(lookView).label.toLowerCase()} — drag it onto Pie Duo and let go, left half Slot 1, right half Slot 2, or tap it.`); }
      return;
    }
    if (e.pointerId !== dragId) return;
    dragging = false; dragId = -1;
    const tapDist = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (tapDist <= 14) {
      if (lookView === "duo3d") {
        if (hingeState(hingeDeg) === "closed") { applyHinge(174); showGesture("🥧 Pie Duo open — Pie OS live on the 3D screens"); return; }
        if (flipped) { setFlipped(false); return; }
        // Tap a live Pie OS tile on the 3D screens -> that app opens full.
        const ndc = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
        const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(duoScreenMeshes, false)[0];
        const door = hit?.uv ? duo3dTap(hit.object.userData.duoSide, hit.uv.x, hit.uv.y) : null;
        if (door) { buzz(); openInfo(door); return; }
        if (hit) { showGesture("🥧 Pie OS full — one Pie Duo, screens live"); openInfo("home"); return; }
        if (e.clientY < window.innerHeight * 0.62) { openInfo("home"); return; } // v3.2 tap the Duo, Pie OS opens — never a dead tap
        return;
      }
      // Tap (not drag) a clear 3D cartridge on the environment shelf to load it.
      if (!prefs.gestures.tapCart3d || !shelfGroup.visible) return;
      const ndc = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(cartMeshes, false)[0];
      const id = hit?.object.userData.cartId as string | undefined;
      if (id) loadCartridge(id);
      return;
    }
    if (lookView === "duo3d" && prefs.gestures.hingeSwipe && proofNetChange(duoDragStartYaw, prefs.deviceYaw, 6)) proofGesture("drag");
    if (foldSide && Math.abs(e.clientX - downX) > 18) { proofGesture("hinge"); save(); }
    foldSide = null;
    const vel = lookView === "duo3d" || performance.now() - lastT > 80 || prefs.viewLock ? 0
      : flickVelocity(velX * 16, 16, prefs.gestures.roomFlick);
    if (vel !== 0) { velYaw = vel; dirty = true; }
  });
  stage.addEventListener("pointercancel", () => { dragging = false; dragId = -1; velYaw = 0; envDrag?.ghost?.remove(); envDrag = null; markBayDrag(null); });
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault(); setStatus("3D room paused to protect memory — Pie OS on the screens still works.");
  });
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    dirty = true; setStatus("3D room back — office one side, giant cinema the other.");
  });
  // Portrait phones: widen FOV + pull back so office, cinema and
  // Zen garden are actually in frame (Cohen's phone case).
  let aspectDist = 1;
  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    const frame = deskFrame(window.innerWidth, window.innerHeight);
    camera.aspect = frame.aspect; camera.fov = frame.fov; aspectDist = frame.distanceScale;
    camera.updateProjectionMatrix(); dirty = true; syncDuo3D?.();
  };
  resize(); window.addEventListener("resize", resize);
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = motionQuery.matches;
  motionQuery.addEventListener?.("change", (e) => { reduced = e.matches; dirty = true; });
  let last = performance.now(), lastZenRender = 0, camDist = 11.5, lastDuoPoseKey = "";
  const tick = (now: number) => {
    if (!renderer.xr.isPresenting) requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (document.hidden) return;
    if (prefs.viewLock) velYaw = 0; // locked room never glides
    if (!dragging && velYaw !== 0) {
      yaw = orbitClamp(yaw + velYaw * dt * 60, -0.65, 0.65);
      velYaw *= reduced ? 0 : Math.exp(-dt * 11); // same glide 60/120Hz if (Math.abs(velYaw) < 0.0004) velYaw = 0; dirty = true;
    }
    // Ease toward the chosen side: office / cinema / other walls.
    if (Math.abs(targetBaseYaw - baseYaw) > 0.001) {
      baseYaw += (targetBaseYaw - baseYaw) * Math.min(1, dt * (reduced ? 12 : 2.6));
      dirty = true;
    } else if (baseYaw !== targetBaseYaw) { baseYaw = targetBaseYaw; dirty = true; }
    const targetDist = (lookView === "duo3d" ? 7.4 : lookView === "desk" || lookView === "walls" || lookView === "zen" ? 13.5
      : lookView === "screen" ? 9.5 : lookView === "office" || lookView === "cinema" ? 12.2 : 11.5) * aspectDist;
    if (Math.abs(targetDist - camDist) > 0.01) {
      camDist += (targetDist - camDist) * Math.min(1, dt * (reduced ? 12 : 2.6)); dirty = true;
    } else camDist = targetDist;
    // v0.8 perf: Fill screens cover the room — sway/breath rest
    // until Space peek shrinks the Duo and the room is seen.
    const roomCovered = device.dataset.layout === "fill" && viewScale >= 0.99
      && (lookView === "home" || lookView === "screen");
    // Zen Calm breathing light: one slow 8s cycle, still if reduced.
    if (prefs.zenCalm && !roomCovered) {
      const breath = zenBreath(now, reduced);
      ringMat.opacity = 0.32 + breath * 0.42;
      lanternMats.forEach((m) => { m.emissiveIntensity = 0.75 + breath * 0.85; });
      warm.intensity = 13 + breath * 8;
      // ~15fps is plenty for an 8s breath — kinder to phone battery.
      if (!reduced && now - lastZenRender > 66) { lastZenRender = now; dirty = true; }
    } else if (warm.intensity !== 18) { warm.intensity = 18; dirty = true; }
    if (Math.abs(slotTargetY - slotY) > 0.005) {
      slotY += (slotTargetY - slotY) * Math.min(1, dt * (reduced ? 14 : 5));
      slotCart.position.y = slotY; dirty = true;
    }
    if (loadedCartIds().length && !reduced && !prefs.zenCalm && !roomCovered) {
      slotCart.rotation.y = 0; // zero idle auto-spin
      slotGlowMat.opacity = 0.72 + Math.sin(now / 500) * 0.2;
      if (now - lastZenRender > 66) { lastZenRender = now; dirty = true; }
    }
    if (renderer.xr.isPresenting) {
      arDuo.rotation.y = 0; // zero idle auto-spin
      renderer.render(scene, camera); return;
    }
    cinema.visible = true; monitor.visible = true; // v3.3 environment around the held Duo: office + theater stay present
    const poseKey = `${Math.round(hingeDeg)}|${Math.round(prefs.deviceYaw)}|${Math.round(prefs.devicePitch)}|${flipped}|${handheldOn}|${lookView}|${currentApp}`;
    if (poseKey !== lastDuoPoseKey) { lastDuoPoseKey = poseKey; syncDuo3D?.(); paintDuo3DScreens?.(); }
    const totalYaw = yaw + baseYaw;
    camera.position.set(Math.sin(totalYaw) * camDist, 0.6 + pitch * 8, Math.cos(totalYaw) * camDist);
    camera.lookAt(0, 0.4, 0);
    if (document.body.classList.contains("rpg-on") && !renderer.xr.isPresenting) return; // v3.8 room rests under RPG
    if (!dirty && velYaw === 0) return;
    dirty = false; renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);
  renderer.setAnimationLoop((t) => { if (renderer.xr.isPresenting) tick(t); });
  // Glass panels follow theme accent
  let lastAccent = "";
  window.setInterval(() => {
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    if (accent === lastAccent) return; // no idle re-render
    lastAccent = accent;
    glassPanels.forEach((m) => m.color.set(accent || "#38bdf8"));
    dirty = true;
  }, 600);
} catch {
  roomFailed = true;
  setStatus("3D room could not start on this device — Pie OS on the screens still works.");
}

/* Restore prefs last so every control exists. */
applyGlass(prefs.glass); applyShell(prefs.shell); applyOptions(); applyScreenSize(prefs.screenSize, false); applyIdleStyle(prefs.idleStyle, false); applyBlueprint("front");
applyWall("north", prefs.wallNorth, false); applyWall("entry", prefs.wallEntry, false);
applyZen(prefs.zenCalm, false);
applyRotate(prefs.deviceYaw, prefs.devicePitch, false);
syncGestureUi(); syncCartridgeUi(); syncProfile(); checkAchievements(); document.body.dataset.officeStyle=prefs.officeStyle; applyDisplayOrientation(false); applyScreenFocus(false); deviceScale=prefs.deviceScale; applyDeviceScale(); renderApp("home"); syncLayoutPose(); infoTitle.textContent=INFO.home[0]; infoBody.textContent=INFO.home[1];
document.querySelectorAll<HTMLButtonElement>("[data-app]").forEach((b) => { if (b.dataset.app === "home") b.setAttribute("aria-current", "page"); });
syncCartridgeUi(); paintLoadedCarts(); // boot/import: both slots restored, never auto-open
syncDeskProps(); syncPhoneCheck(); withPoseForce(() => { applyView(prefs.lookView); applyHinge(prefs.hingeDeg, false); applyRotate(prefs.deviceYaw, prefs.devicePitch, false); });
syncLockUi(); syncPickupUi(); syncWater(); syncDockHidden(); applyDisplayMode(prefs.displayMode, false); syncShelfFilter(false); // v3.8 hide survives reload
setStatus(hingeState(prefs.hingeDeg) === "closed" ? "Pie Duo closed."
  : "Pie Duo v4.9 — Golden Path Vivid. Tap a cartridge, its game opens full screen and visible — guided golden path, free roam open, cinematic beats, interactive 3D. 22 crystal cartridge worlds, Cohen Series crystal and gold." + (roomFailed ? " 3D room paused — Pie OS still works." : ""));
