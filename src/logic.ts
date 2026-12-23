// Pie Duo Office / Media Space — separate project (Cohen, 2026-12-23:
// "Take their codes to make a Pie Duo/ office/ media space" then
// "New project separate").
// Merge, honest: Claude's Pie Duo Office Desk artifact was verified
// working (3D desk, fold/drag/pinch, Look at screen, Options
// labels/sound, live Pie OS screen); Gemini's Pie Duo Textures
// Canvas was a translucent-glass / colour-theme / SVG-view study
// whose preview rendered blank — unproven. Their downloads could
// not be captured, so NO code or assets are copied: original Cohen
// code taking Claude's working office interaction and Gemini's
// glass material ideas into one standalone office/media space.
// Canon: Pie Duo parent and visible, Pie OS operating from its
// screens, one unity, no outside button, no double click,
// translucent colour-coded shell, cross/logo only, no menorah, no
// Star of David, no eye button, holy water never Jerusalem sand,
// letters are allies, Bible opened and studied never a weapon.
// This project does not change Pie Duo v4.8 live.
export const PROJECT_NOTE =
  "Pie Duo Office / Media Space v0.2 — separate project. Office space on one side, IMAX-type giant Pie Cinema Wall on the other (original design, not IMAX), options for the other walls (north + entry), plus 3D Zen Calm quiet garden mode. Claude working 3D office + Gemini translucent glass merged: clear cartridges on the desk, speakers, glass colour themes, starfield, SVG blueprint views, Look at office/cinema/other walls, labels/sound options. Original code, no copying; Gemini preview blank and unproven. Cohen phone proof pending.";

export const PREFS_KEY = "pie-duo-office-media-v01";

export interface GlassTheme {
  id: string; name: string; plain: string;
  glassBg: string; glassBorder: string; accent: string; glow: string;
}
/** Gemini glass colour themes, live-switching. Tint glass panels
 *  and glow only — 8 translucent shell colours stay canon. */
export const GLASS_THEMES: GlassTheme[] = [
  { id: "crystal-gold", name: "Crystal Gold", plain: "Clear glass, gold light — Cohen reference", glassBg: "rgba(20,25,40,0.45)", glassBorder: "rgba(255,233,168,0.55)", accent: "#f2c94c", glow: "#38bdf8" },
  { id: "electric-cobalt", name: "Electric Cobalt", plain: "Gemini glass — deep blue light", glassBg: "rgba(10,20,60,0.48)", glassBorder: "rgba(125,211,252,0.6)", accent: "#38bdf8", glow: "#2563eb" },
  { id: "magenta-sunset", name: "Magenta Sunset", plain: "Gemini glass — pink and violet dusk", glassBg: "rgba(50,12,45,0.48)", glassBorder: "rgba(249,168,212,0.6)", accent: "#f472b6", glow: "#a855f7" },
  { id: "emerald-abyss", name: "Emerald Abyss", plain: "Gemini glass — deep green water", glassBg: "rgba(4,40,34,0.48)", glassBorder: "rgba(110,231,183,0.6)", accent: "#2dd4bf", glow: "#059669" },
  { id: "amber-neon", name: "Amber Neon", plain: "Gemini glass — warm amber glow", glassBg: "rgba(45,28,4,0.48)", glassBorder: "rgba(252,211,77,0.62)", accent: "#fbbf24", glow: "#f97316" },
];
export function glassTheme(id: unknown): GlassTheme {
  return GLASS_THEMES.find((t) => t.id === id) ?? GLASS_THEMES[0];
}

/** 8 translucent shell colours, canon names. */
export const SHELL_COLORS = [
  { id: "crystal-clear", name: "Crystal Clear", hex: "#e8f4ff", opacity: 0.34 },
  { id: "dawn-desert-gold", name: "Dawn Desert Gold", hex: "#f2c94c", opacity: 0.42 },
  { id: "earth-brown", name: "Earth Brown", hex: "#a9744f", opacity: 0.46 },
  { id: "stone-gray", name: "Stone Gray", hex: "#9aa7b4", opacity: 0.44 },
  { id: "river-teal", name: "River Teal", hex: "#14b8a6", opacity: 0.44 },
  { id: "sky-blue", name: "Sky Blue", hex: "#38bdf8", opacity: 0.42 },
  { id: "ember-red", name: "Ember Red", hex: "#ef4444", opacity: 0.44 },
  { id: "crown-amethyst-violet", name: "Crown Amethyst Violet", hex: "#a855f7", opacity: 0.44 },
] as const;
export function shellColor(id: unknown): (typeof SHELL_COLORS)[number] {
  return SHELL_COLORS.find((c) => c.id === id) ?? SHELL_COLORS[0];
}

/** Other walls (Cohen 2026-12-23: "Office space on one side and
 *  IMAX type on the other with options for the other walls").
 *  West = office, east = IMAX-type giant Pie Cinema Wall (original,
 *  not IMAX). North + entry (south) walls are Cohen's choice. */
export interface WallOption {
  id: string; name: string; plain: string;
  bg: string; panel: string; accent: string; pattern: string;
}
export const WALL_OPTIONS: WallOption[] = [
  { id: "library", name: "Library", plain: "Bookcases — translucent colour-coded spines, gold crosses", bg: "#2a1f16", panel: "#4a3421", accent: "#f2c94c", pattern: "shelves" },
  { id: "gallery", name: "Gallery", plain: "Journey panels and Christian art in gold frames", bg: "#1c2745", panel: "#2c3d6b", accent: "#ffe9a8", pattern: "frames" },
  { id: "academy", name: "Academy Board", plain: "Hebrew letters board — Alef to Tav, living allies", bg: "#12362e", panel: "#1c5548", accent: "#a7f3d0", pattern: "letters" },
  { id: "storehouse", name: "Storehouse Shelf", plain: "Cards and clear cartridges on shelves — enquiries only", bg: "#33241a", panel: "#5a4030", accent: "#fbbf24", pattern: "shelf-cards" },
  { id: "garden", name: "Garden Window", plain: "Window to green hills and morning light", bg: "#173a2e", panel: "#7dd3a8", accent: "#fef3c7", pattern: "window" },
  { id: "starfield", name: "Starfield Glass", plain: "Translucent glass to the stars — Gemini sky", bg: "#070d24", panel: "#16265c", accent: "#7dd3fc", pattern: "stars" },
  { id: "quiet", name: "Quiet Plain", plain: "Calm plain wall, one gold cross — nothing shouting", bg: "#232c42", panel: "#2e3a58", accent: "#f2c94c", pattern: "cross" },
  { id: "zen-calm", name: "Zen Calm", plain: "Quiet garden wall — bamboo, stones, still water, gold cross light", bg: "#10241f", panel: "#1d3d33", accent: "#f2c94c", pattern: "zen" },
];
export function wallOption(id: unknown): WallOption {
  return WALL_OPTIONS.find((w) => w.id === id) ?? WALL_OPTIONS[0];
}
export const WALL_SIDES = [
  { id: "office", name: "Office side", plain: "West — desk, monitor, lamp, books, plant, skyline window" },
  { id: "cinema", name: "Cinema side", plain: "East — IMAX-type giant Pie Cinema Wall, curtains, seats, projector beam (original, not IMAX)" },
  { id: "north", name: "North wall", plain: "Other wall behind Pie Duo — your choice" },
  { id: "entry", name: "Entry wall", plain: "Other wall behind you — your choice, see it with Look at other walls" },
] as const;

/** 3D Zen Calm (Cohen 2026-12-23): quiet garden rest around the
 *  visible Pie Duo. Original geometry, cross + motto kept, slow
 *  breathing light only, still under Reduced Motion. */
export const ZEN_CALM = {
  id: "zen-calm", name: "Zen Calm",
  plain: "Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked rings, slow breathing gold light. Be a light. Be saved.",
  garden: ["bamboo", "stone lanterns", "still pond", "raked gravel rings", "smooth stones", "soft mist", "breathing gold light"],
  breathMs: 8000,
} as const;
export function zenBreath(tMs: number, reducedMotion: boolean): number {
  if (reducedMotion || !Number.isFinite(tMs)) return 0.5;
  return 0.5 + 0.5 * Math.sin((tMs / ZEN_CALM.breathMs) * Math.PI * 2);
}

export interface Prefs {
  glass: string; shell: string; labels: boolean; sound: boolean;
  starfield: boolean; hingeDeg: number; wallNorth: string; wallEntry: string;
  zenCalm: boolean;
}
export function clampHinge(deg: unknown): number {
  const d = typeof deg === "number" && Number.isFinite(deg) ? deg : 174;
  return Math.round(Math.max(0, Math.min(180, d)));
}
export function sanitizePrefs(raw: unknown): Prefs {
  const o = (raw && typeof raw === "object") ? raw as Record<string, unknown> : {};
  return {
    glass: glassTheme(o.glass).id,
    shell: shellColor(o.shell).id,
    labels: o.labels !== false,
    sound: o.sound === true,
    starfield: o.starfield !== false,
    hingeDeg: clampHinge(o.hingeDeg),
    wallNorth: WALL_OPTIONS.some((w) => w.id === o.wallNorth) ? String(o.wallNorth) : "library",
    wallEntry: WALL_OPTIONS.some((w) => w.id === o.wallEntry) ? String(o.wallEntry) : "gallery",
    zenCalm: o.zenCalm === true,
  };
}

export const HINGE_PRESETS = [
  { id: "closed", label: "Closed", deg: 0 },
  { id: "laptop", label: "Laptop", deg: 105 },
  { id: "book", label: "Book", deg: 135 },
  { id: "flat", label: "Flat", deg: 180 },
] as const;

/** Media doors (cinema side). In this separate space they open honest local
 *  panels; the full experiences live in Pie Duo / Pie OS. */
export const MEDIA_DOORS = [
  { id: "game", label: "Game", icon: "🎮", plain: "Cohen Laban Universe — Shalom Town, 23 levels Alef to Tav (info here, full game in Pie Duo)", live: false },
  { id: "movies", label: "Movies", icon: "🎬", plain: "Giant Pie Cinema Wall — COHEN LABAN trailer panels, not a finished feature (info here)", live: false },
  { id: "music", label: "Music", icon: "🎵", plain: "Shalom Sound Pie — your own music files, on this device, nothing uploaded", live: true },
  { id: "cartridges", label: "Cartridges", icon: "💎", plain: "Clear cartridges — game, movie, music, apps. Concept physical, info here", live: false },
] as const;

export const OFFICE_VIEWS = [
  { id: "screen", label: "Look at screen", plain: "Zoom to both Pie OS screens" },
  { id: "desk", label: "Look at desk", plain: "See the whole office / media space" },
  { id: "office", label: "Office side", plain: "Turn to the office — desk, monitor, lamp, skyline" },
  { id: "cinema", label: "Cinema side", plain: "Turn to the IMAX-type giant Pie Cinema Wall" },
  { id: "walls", label: "Other walls", plain: "Turn around — north and entry walls, your choices" },
  { id: "zen", label: "Zen Calm", plain: "Quiet 3D garden around Pie Duo — bamboo, lanterns, still pond" },
  { id: "home", label: "Home view", plain: "Reset — screens to you, Pie OS live" },
] as const;
export type OfficeViewId = (typeof OFFICE_VIEWS)[number]["id"];

export const BLUEPRINT_VIEWS = [
  { id: "front", label: "Front", plain: "Both screens, gold hinge, cross emblem" },
  { id: "side", label: "Side", plain: "Hinge fold, thin translucent shell" },
  { id: "top", label: "Top", plain: "Cartridge slot and gold spine" },
] as const;
export type BlueprintViewId = (typeof BLUEPRINT_VIEWS)[number]["id"];
export function blueprintView(id: unknown): (typeof BLUEPRINT_VIEWS)[number] {
  return BLUEPRINT_VIEWS.find((v) => v.id === id) ?? BLUEPRINT_VIEWS[0];
}

export const SPACE = {
  name: "Office / Media Space",
  plain: "Office on one side, IMAX-type giant Pie Cinema Wall on the other, options for the other walls — Pie Duo centre, Pie OS on its screens.",
  motto: "Be a light. Be saved.",
  office: ["marble desk", "monitor", "desk lamp", "books", "plant", "skyline window", "chair", "rug", "floor lamp"],
  cinema: ["IMAX-type giant Pie Cinema Wall (original, not IMAX)", "gold curtains", "cinema seats", "projector beam", "speakers"],
  walls: ["north wall — your choice", "entry wall — your choice", "Library", "Gallery", "Academy Board", "Storehouse Shelf", "Garden Window", "Starfield Glass", "Quiet Plain", "Zen Calm"],
  zen: ["3D Zen Calm quiet garden", "bamboo", "stone lanterns", "still pond", "raked rings", "breathing gold light"],
  glass: ["translucent glass panels", "live glass colour themes", "starfield", "SVG blueprint views"],
  media: ["Game, Movies, Music doors", "clear cartridges on the desk", "speakers"],
  credit:
    "Assists: Claude's working office concept and Gemini's glass study, consulted at Cohen's direction. Original Cohen code and geometry here — no code or assets copied, downloads not captured, Gemini preview blank and unproven.",
} as const;

/** Strict input separation: screen touches go to Pie OS, hinge
 *  drag folds, desk/frame drag orbits. Never double click. */
export type InputZone = "screen" | "hinge" | "desk" | "device";
export function inputAction(zone: InputZone): "pie-os" | "fold" | "orbit" {
  if (zone === "screen") return "pie-os";
  if (zone === "hinge") return "fold";
  return "orbit";
}
export function orbitClamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Number.isFinite(v) ? v : 0));
}
