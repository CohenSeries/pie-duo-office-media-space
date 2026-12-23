// Pie Duo Office / Media Space — separate project entry.
// Claude working office interaction + Gemini glass, original code.
// Defensive init (Gemini blank-preview lesson): DOM/OS first in
// index.html, 3D room in try/catch — if WebGL fails, Pie OS on the
// screens still works and the room is labelled paused.
import * as THREE from "three";
import {
  BLUEPRINT_VIEWS, GLASS_THEMES, HINGE_PRESETS, MEDIA_DOORS, OFFICE_VIEWS,
  PREFS_KEY, SHELL_COLORS, SPACE, blueprintView, clampHinge, glassTheme,
  orbitClamp, sanitizePrefs, shellColor, type BlueprintViewId, type OfficeViewId, type Prefs,
} from "./logic";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const statusEl = $("status"), infoTitle = $("info-title"), infoBody = $("info-body"), infoExtra = $("info-extra");
let prefs: Prefs = sanitizePrefs(null);
try { prefs = sanitizePrefs(JSON.parse(window.localStorage.getItem(PREFS_KEY) ?? "null")); } catch { /* private mode */ }
const save = () => { try { window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch { /* private mode */ } };
const setStatus = (t: string) => { statusEl.textContent = t; };

/* Optional generated sound cues, off by default (Claude Options). */
let audio: AudioContext | null = null;
function chime() {
  if (!prefs.sound) return;
  try {
    audio ??= new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = "sine"; o.frequency.value = 659.25;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.1, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.55);
  } catch { /* sound is polish, never break play */ }
}
function buzz(pattern: number | number[] = 12) {
  try { navigator.vibrate?.(pattern); } catch { /* visual only */ }
}

/* ---------- Pie OS on the screens ---------- */
const MENU = [
  ["⌂", "Home", "Pie OS home — both screens yours", "home"],
  ["🌍", "Explore 3D World", "Shalom Town 3D", "game"],
  ["🎓", "Cohen Academy", "Learn Hebrew with Ren", "learn"],
  ["📖", "Bible Hub", "Read the Bible — opened and studied", "bible"],
  ["⚔️", "Game Duel", "Cluster Dual — letters are allies", "game"],
  ["🎬", "Gallery", "Movie and journey panels", "movies"],
  ["🛒", "Store", "Shop designs — enquiries only", "store"],
  ["👥", "Community", "AI helpers — no chat yet", "community"],
] as const;
const TILES = [
  ["📖", "Bible", "Read", "bible"], ["א", "Hebrew", "Learn", "learn"],
  ["🎮", "Games", "Play", "game"], ["🎬", "Movies", "Watch", "movies"],
  ["🎵", "Music", "Listen", "music"], ["🖼️", "Gallery", "Panels", "movies"],
  ["🛒", "Store", "Enquiries", "store"], ["✝️", "Charity", "Give", "community"],
] as const;
const INFO: Record<string, [string, string]> = {
  home: ["Pie OS Home", "Both screens are yours. Tap a tile, a media door, or type to search."],
  game: ["🎮 Game — Cohen Laban Universe", "Shalom Town, 23 levels Alef to Tav, living letter companions, Command Duel Arena. The full game lives in Pie Duo; this separate space is its office/media home."],
  movies: ["🎬 Movies — COHEN LABAN", "130-second trailer and journey panels — honestly not a finished feature film. Watch in the Pie Duo Theater."],
  music: ["🎵 Music — Shalom Sound Pie", "Pick your own music files and listen here on this device. Nothing is uploaded, no streaming claimed."],
  cartridges: ["💎 Clear cartridges", "Game, Movie, Music and app cartridges: load in, open, unload out, swap — nothing lost. Physical cartridges are a concept only, not made or sold."],
  learn: ["🎓 Cohen Academy", "Learn Biblical Hebrew with Ren — letters, sounds, meanings, one word at a time."],
  bible: ["📖 Bible Hub", "Interlinear KJV, every word tappable. The Bible is opened and studied, never a weapon."],
  store: ["🛒 Storehouse", "Real designs, honest labels, enquiries only — no fake checkout, no invented prices."],
  community: ["👥 Community", "AI helpers consulted at Cohen's direction — no chat yet, nothing faked."],
};
function openInfo(id: string) {
  const [title, body] = INFO[id] ?? INFO.home;
  infoTitle.textContent = title; infoBody.textContent = body; infoExtra.innerHTML = "";
  if (id === "music") {
    const label = document.createElement("label");
    label.innerHTML = `<span>Pick music files from this device</span>`;
    const input = document.createElement("input");
    input.type = "file"; input.accept = "audio/*"; input.multiple = true;
    input.setAttribute("aria-label", "Pick music files from this device");
    const list = document.createElement("div");
    input.addEventListener("change", () => {
      list.innerHTML = "";
      [...(input.files ?? [])].forEach((f) => {
        const row = document.createElement("p");
        const play = document.createElement("button");
        play.type = "button"; play.textContent = `▶ ${f.name.replace(/\.[a-z0-9]+$/i, "")}`;
        const url = URL.createObjectURL(f);
        const el = new Audio(url);
        play.addEventListener("click", () => { void el.play(); setStatus(`Playing ${f.name} — on this device only.`); });
        row.append(play); list.append(row);
      });
      if (input.files?.length) setStatus("Your music stays on this device — nothing uploaded.");
    });
    label.append(input); infoExtra.append(label, list);
  }
  if (id === "cartridges") {
    infoExtra.innerHTML = MEDIA_DOORS.slice(0, 3).map((d) =>
      `<p>💎 <strong>${d.label} Pie Cartridge</strong> — clear translucent, gold letter light. Insert in Pie OS, open, eject any time.</p>`).join("");
  }
  setStatus(`${title} — on the Pie Duo screens.`);
  chime(); buzz();
}
const menuEl = $("menu");
MENU.forEach(([icon, label, plain, id]) => {
  const b = document.createElement("button"); b.type = "button";
  b.innerHTML = `<span aria-hidden="true">${icon}</span> ${label}<small>${plain}</small>`;
  b.setAttribute("aria-label", `${label} — ${plain}`);
  b.addEventListener("click", () => openInfo(id)); menuEl.append(b);
});
const tilesEl = $("tiles");
TILES.forEach(([icon, label, plain, id]) => {
  const b = document.createElement("button"); b.type = "button";
  b.innerHTML = `<span class="ic" aria-hidden="true">${icon}</span><strong>${label}</strong><small>${plain}</small>`;
  b.setAttribute("aria-label", `${label} — ${plain}`);
  b.addEventListener("click", () => openInfo(id)); tilesEl.append(b);
});
const doorsEl = $("media-doors");
MEDIA_DOORS.forEach((d) => {
  const b = document.createElement("button"); b.type = "button";
  b.innerHTML = `<span aria-hidden="true">${d.icon}</span> ${d.label}<small>${d.plain}</small>`;
  b.setAttribute("aria-label", `${d.label} — ${d.plain}`);
  b.addEventListener("click", () => openInfo(d.id)); doorsEl.append(b);
});
document.querySelectorAll<HTMLButtonElement>("[data-door]").forEach((b) =>
  b.addEventListener("click", () => openInfo(b.dataset.door ?? "home")));
$("hero").addEventListener("click", () => openInfo("game"));
const GEMS = [["א", "Alef", "#e8edf2"], ["ב", "Bet", "#f5b841"], ["ג", "Gimel", "#d97706"], ["ד", "Dalet", "#cbd5e1"],
  ["ה", "He", "#14b8a6"], ["ו", "Vav", "#2563eb"], ["ז", "Zayin", "#dc2626"], ["ת", "Tav 👑", "#7c3aed"]] as const;
$("gems").innerHTML = GEMS.map(([h, n, c]) =>
  `<span class="gem" style="--gem:${c}" title="${n} — living ally"><strong lang="he">${h}</strong><small>${n}</small></span>`).join("");

/* Live clock (Claude live screen). */
function tickClock() {
  const now = new Date();
  $("clock-time").textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  $("clock-date").textContent = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}
tickClock(); window.setInterval(tickClock, 20000);

/* Search filters menu + tiles + doors, typing owns its touch. */
$("search").addEventListener("input", (e) => {
  const q = (e.target as HTMLInputElement).value.trim().toLowerCase();
  document.querySelectorAll<HTMLButtonElement>("#menu button, #tiles button, #media-doors button")
    .forEach((b) => { b.style.display = !q || (b.textContent ?? "").toLowerCase().includes(q) ? "" : "none"; });
  if (q) setStatus(`Searching Pie OS for “${q}” — tap a match. You cannot get lost.`);
});

/* ---------- Hinge / fold / flip ---------- */
const device = $("device"), closedEl = $("closed"), backEl = $("back");
let hingeDeg = prefs.hingeDeg;
function applyHinge(deg: number, announce = true) {
  hingeDeg = clampHinge(deg); prefs.hingeDeg = hingeDeg; save();
  const fold = Math.min(14, Math.max(0, (180 - hingeDeg) / 2 * 0.22));
  document.documentElement.style.setProperty("--fold", `${fold}deg`);
  $("hinge-deg").textContent = `${hingeDeg}°`;
  ($("hinge-slider") as HTMLInputElement).value = String(hingeDeg);
  document.querySelectorAll<HTMLButtonElement>("#hinge-presets button")
    .forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.deg) === hingeDeg)));
  const open = hingeDeg >= 70;
  closedEl.hidden = open; backEl.hidden = true;
  $("btn-fold").textContent = open ? "Fold" : "◐ Unfold";
  $("btn-fold").setAttribute("aria-expanded", String(open));
  if (announce) setStatus(open
    ? `Hinge ${hingeDeg}° — Pie Duo open on the desk, Pie OS on the screens.`
    : "Pie Duo folded — Pie OS rests inside. Unfold any time.");
}
$("btn-fold").addEventListener("click", () => { buzz([10, 30, 10]); applyHinge(hingeDeg >= 70 ? 0 : 174); });
$("btn-unfold").addEventListener("click", () => applyHinge(174));
$("btn-flip").addEventListener("click", () => { backEl.hidden = false; buzz(); setStatus("Gold cross book lamp emblem — tap to flip back."); });
$("btn-flip-back").addEventListener("click", () => { backEl.hidden = true; setStatus("Screens to you — Pie OS live."); });
const hingeEl = $("hinge");
let hingeDrag: { y: number; deg: number; moved: number } | null = null;
hingeEl.addEventListener("pointerdown", (e) => { hingeDrag = { y: e.clientY, deg: hingeDeg, moved: 0 }; hingeEl.setPointerCapture(e.pointerId); });
hingeEl.addEventListener("pointermove", (e) => {
  if (!hingeDrag) return;
  hingeDrag.moved = Math.max(hingeDrag.moved, Math.abs(e.clientY - hingeDrag.y));
  if (hingeDrag.moved > 6) applyHinge(hingeDrag.deg - (e.clientY - hingeDrag.y) * 0.6, false);
});
hingeEl.addEventListener("pointerup", () => {
  if (hingeDrag && hingeDrag.moved <= 6) applyHinge(hingeDeg >= 70 ? 0 : 174);
  else if (hingeDrag) { buzz(); applyHinge(hingeDeg); }
  hingeDrag = null;
});

/* Pinch on the screens: distance zooms device, centroid folds. */
const pointers = new Map<number, { x: number; y: number }>();
let pinchDist = 0, pinchY = 0, deviceScale = 1;
device.addEventListener("pointerdown", (e) => { pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); });
device.addEventListener("pointermove", (e) => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size !== 2) return;
  const [a, b] = [...pointers.values()];
  const dist = Math.hypot(a.x - b.x, a.y - b.y), cy = (a.y + b.y) / 2;
  if (pinchDist > 0) {
    deviceScale = orbitClamp(deviceScale * dist / pinchDist, 0.72, 1.06);
    document.documentElement.style.setProperty("--device-scale", String(deviceScale));
    if (Math.abs(cy - pinchY) > 2) applyHinge(hingeDeg - (cy - pinchY) * 0.25, false);
  }
  pinchDist = dist; pinchY = cy;
});
const endPointer = (e: PointerEvent) => { pointers.delete(e.pointerId); if (pointers.size < 2) pinchDist = 0; };
device.addEventListener("pointerup", endPointer);
device.addEventListener("pointercancel", endPointer);

/* ---------- Customize: views, glass, shell, options, blueprint ---------- */
const customizeEl = $("customize");
const setCustomize = (open: boolean) => {
  customizeEl.hidden = !open;
  $("btn-customize").setAttribute("aria-expanded", String(open));
};
$("btn-customize").addEventListener("click", () => setCustomize(customizeEl.hidden));
$("btn-customize-close").addEventListener("click", () => setCustomize(false));

let lookView: OfficeViewId = "home";
function applyView(id: OfficeViewId) {
  lookView = id;
  deviceScale = id === "screen" ? 1.04 : id === "desk" ? 0.76 : 1;
  document.documentElement.style.setProperty("--device-scale", String(deviceScale));
  document.querySelectorAll<HTMLButtonElement>("#views button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === id)));
  setStatus(id === "screen" ? "Look at screen — both Pie OS screens, gold hinge crease."
    : id === "desk" ? "Look at desk — whole office / media space: media wall, monitor, lamp, chair, rug, cartridges."
    : "Home view — screens to you, Pie OS live.");
  buzz(); chime();
}
OFFICE_VIEWS.forEach((v) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = v.label;
  b.dataset.view = v.id; b.title = v.plain; b.setAttribute("aria-pressed", String(v.id === "home"));
  b.addEventListener("click", () => applyView(v.id)); $("views").append(b);
});
HINGE_PRESETS.forEach((p) => {
  const b = document.createElement("button"); b.type = "button";
  b.textContent = `${p.label} ${p.deg}°`; b.dataset.deg = String(p.deg);
  b.setAttribute("aria-label", `Hinge ${p.label} ${p.deg} degrees`);
  b.addEventListener("click", () => { buzz(); applyHinge(p.deg); });
  $("hinge-presets").append(b);
});
$("hinge-slider").addEventListener("input", (e) => applyHinge(Number((e.target as HTMLInputElement).value), false));

function applyGlass(id: string) {
  const t = glassTheme(id); prefs.glass = t.id; save();
  const r = document.documentElement.style;
  r.setProperty("--glass-bg", t.glassBg); r.setProperty("--glass-border", t.glassBorder);
  r.setProperty("--accent", t.accent); r.setProperty("--glow", t.glow);
  document.querySelectorAll<HTMLButtonElement>("#glass-themes button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.glass === t.id)));
  setStatus(`${t.name} glass — ${t.plain}. Shell colour stays yours.`);
}
GLASS_THEMES.forEach((t) => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = t.name;
  b.dataset.glass = t.id; b.title = t.plain;
  b.addEventListener("click", () => { buzz(); applyGlass(t.id); });
  $("glass-themes").append(b);
});
let shellMatRef: THREE.MeshStandardMaterial | null = null;
function applyShell(id: string) {
  const c = shellColor(id); prefs.shell = c.id; save();
  document.documentElement.style.setProperty("--shell", c.hex);
  if (shellMatRef) { shellMatRef.color.set(c.hex); shellMatRef.opacity = c.opacity; }
  document.querySelectorAll<HTMLButtonElement>("#shell-colors button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.shell === c.id)));
  setStatus(`${c.name} — clear translucent shell with gold trim, inside still visible.`);
}
SHELL_COLORS.forEach((c) => {
  const b = document.createElement("button"); b.type = "button"; b.className = "swatch";
  b.dataset.shell = c.id; b.title = c.name; b.setAttribute("aria-label", `${c.name} translucent shell`);
  b.style.setProperty("--sw", c.hex);
  b.addEventListener("click", () => { buzz(); applyShell(c.id); });
  $("shell-colors").append(b);
});
function applyOptions() {
  document.body.classList.toggle("no-labels", !prefs.labels);
  $("opt-labels").setAttribute("aria-pressed", String(prefs.labels));
  $("opt-sound").setAttribute("aria-pressed", String(prefs.sound));
  $("opt-starfield").setAttribute("aria-pressed", String(prefs.starfield));
  ($("starfield") as HTMLCanvasElement).style.display = prefs.starfield ? "" : "none";
  save();
}
$("opt-labels").addEventListener("click", () => { prefs.labels = !prefs.labels; applyOptions(); setStatus(prefs.labels ? "Labels on — plain words everywhere." : "Labels off — clean screens."); });
$("opt-sound").addEventListener("click", () => { prefs.sound = !prefs.sound; applyOptions(); chime(); setStatus(prefs.sound ? "Sound on — gentle chimes." : "Sound off."); });
$("opt-starfield").addEventListener("click", () => { prefs.starfield = !prefs.starfield; applyOptions(); setStatus(prefs.starfield ? "Starfield on — Gemini glass sky." : "Starfield off."); });

function blueprintSvg(id: BlueprintViewId): string {
  const stroke = "var(--glow)", gold = "var(--accent)";
  if (id === "side") return `<svg viewBox="0 0 320 180" role="img" aria-label="Side blueprint — hinge fold"><path d="M60 150 L160 60 L260 150" fill="none" stroke="${stroke}" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="60" r="12" fill="${gold}"/><path d="M30 160 H290" stroke="${gold}" stroke-width="3" stroke-dasharray="8 6"/><text x="160" y="40" fill="#fff" text-anchor="middle" font-size="13">gold hinge 0–180°</text></svg>`;
  if (id === "top") return `<svg viewBox="0 0 320 180" role="img" aria-label="Top blueprint — cartridge slot"><rect x="40" y="45" width="240" height="90" rx="24" fill="none" stroke="${stroke}" stroke-width="5"/><rect x="150" y="45" width="20" height="90" fill="${gold}"/><rect x="205" y="70" width="52" height="14" rx="7" fill="none" stroke="${gold}" stroke-width="4"/><text x="160" y="160" fill="#fff" text-anchor="middle" font-size="13">cartridge slot · gold spine</text></svg>`;
  return `<svg viewBox="0 0 320 180" role="img" aria-label="Front blueprint — both screens"><rect x="35" y="25" width="118" height="130" rx="16" fill="none" stroke="${stroke}" stroke-width="5"/><rect x="167" y="25" width="118" height="130" rx="16" fill="none" stroke="${stroke}" stroke-width="5"/><rect x="153" y="25" width="14" height="130" fill="${gold}"/><text x="160" y="95" fill="${gold}" text-anchor="middle" font-size="26">✝</text><text x="160" y="175" fill="#fff" text-anchor="middle" font-size="13">both screens · Pie OS live</text></svg>`;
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
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
try {
  const stage = $("stage");
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  scene.add(new THREE.AmbientLight(0xdbeafe, 1.7));
  const key = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(4, 7, 6); scene.add(key);
  const warm = new THREE.PointLight(0xffc46b, 18, 14); warm.position.set(-3.4, 1.2, 2); scene.add(warm);
  const std = (color: string, rough = 0.5, metal = 0.15, opacity = 1) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, transparent: opacity < 1, opacity, envMapIntensity: 1.2 });
  const gold = std("#f2c94c", 0.26, 0.9); gold.emissive = new THREE.Color(0x6b4e00); gold.emissiveIntensity = 0.4;
  const room = new THREE.Group(); scene.add(room);
  const add = (m: THREE.Object3D, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); room.add(m); return m; };
  const box = (w: number, h: number, d: number, mat: THREE.Material) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);

  // Wall + skyline window (centre stays clear for Pie Duo)
  add(new THREE.Mesh(new THREE.PlaneGeometry(18, 10), std("#232c42", 0.9, 0.02)), 0, 1.4, -5.2);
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
  add(box(8.4, 4.6, 0.14, std("#141a2a", 0.4, 0.6)), 0, 2.7, -5.1);
  add(new THREE.Mesh(new THREE.PlaneGeometry(8, 4.2), new THREE.MeshBasicMaterial({ map: skyline, toneMapped: false })), 0, 2.7, -5.0);
  [-2, 0, 2].forEach((x) => add(box(0.09, 4.2, 0.05, std("#141a2a", 0.4, 0.6)), x, 2.7, -4.95));

  // Media wall above window line: Game / Movies / Music
  const mediaTex = canvasTexture(1024, 192, (g) => {
    g.fillStyle = "#071224"; g.fillRect(0, 0, 1024, 192);
    [["🎮 GAME", "#38bdf8"], ["🎬 MOVIES", "#f472b6"], ["🎵 MUSIC", "#2dd4bf"]].forEach(([t, c], i) => {
      g.strokeStyle = c; g.lineWidth = 5; g.strokeRect(24 + i * 338, 24, 310, 144);
      g.fillStyle = "#fff"; g.font = "900 52px system-ui,sans-serif"; g.textAlign = "center";
      g.fillText(t, 179 + i * 338, 112);
    });
  });
  add(box(9.2, 1.85, 0.12, std("#0b1226", 0.35, 0.5)), 0, 5.9, -5.05);
  add(new THREE.Mesh(new THREE.PlaneGeometry(8.9, 1.65), new THREE.MeshBasicMaterial({ map: mediaTex, toneMapped: false })), 0, 5.9, -4.97);
  // Speakers flanking media wall
  [-5.1, 5.1].forEach((x) => {
    add(box(0.7, 2.2, 0.6, std("#111827", 0.5, 0.3)), x, 4.6, -4.8);
    [5.25, 4.55, 3.95].forEach((y, i) => {
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.22 - i * 0.04, 0.22 - i * 0.04, 0.08, 20), gold);
      cone.rotation.x = Math.PI / 2; add(cone, x, y, -4.46);
    });
  });

  // Marble desk + rug + chair silhouette
  const marble = canvasTexture(512, 256, (g) => {
    g.fillStyle = "#e8e2d6"; g.fillRect(0, 0, 512, 256);
    g.strokeStyle = "rgba(150,140,120,.55)"; g.lineWidth = 2;
    for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo((i * 67) % 512, 0); g.bezierCurveTo((i * 91) % 512, 80, (i * 43) % 512, 170, (i * 113) % 512, 256); g.stroke(); }
  });
  add(new THREE.Mesh(new THREE.BoxGeometry(14, 0.32, 6.6),
    new THREE.MeshStandardMaterial({ map: marble, roughness: 0.24, metalness: 0.08 })), 0, -2.35, 0.8);
  add(box(14, 0.07, 0.07, gold), 0, -2.2, 4.05);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), std("#1d3a6e", 0.9, 0));
  rug.rotation.x = -Math.PI / 2; rug.scale.set(1.35, 0.55, 1); add(rug, 0, -3.15, 2.6);
  const rugRing = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.05, 6, 64),
    new THREE.MeshBasicMaterial({ color: 0xf2c94c, transparent: true, opacity: 0.8 }));
  rugRing.rotation.x = Math.PI / 2; rugRing.scale.set(1.35, 0.55, 1); add(rugRing, 0, -3.12, 2.6);
  add(box(2.4, 2.6, 0.35, std("#2a3350", 0.8, 0.05)), 0, -3.4, 4.6); // chair back, bottom centre
  add(box(2.6, 0.18, 0.4, gold), 0, -2.15, 4.6);

  // Monitor left, floor lamp right, desk lamp, plant, books
  const monitorTex = canvasTexture(384, 256, (g) => {
    const grad = g.createLinearGradient(0, 0, 384, 256);
    grad.addColorStop(0, "#1646b8"); grad.addColorStop(1, "#7c3aed");
    g.fillStyle = grad; g.fillRect(0, 0, 384, 256);
    g.fillStyle = "#ffe9a8"; g.font = "900 64px system-ui,sans-serif"; g.textAlign = "center";
    g.fillText("✝", 192, 110);
    g.fillStyle = "#fff"; g.font = "800 30px system-ui,sans-serif";
    g.fillText("Pie Duo", 192, 165); g.font = "700 20px system-ui,sans-serif";
    g.fillText("Be a light. Be saved.", 192, 205);
  });
  const monitor = new THREE.Group(); monitor.position.set(-4.9, -0.4, -1.6); monitor.rotation.y = 0.35; room.add(monitor);
  monitor.add(box(2.7, 1.8, 0.1, std("#111827", 0.4, 0.5)));
  const mScreen = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.6), new THREE.MeshBasicMaterial({ map: monitorTex, toneMapped: false }));
  mScreen.position.z = 0.06; monitor.add(mScreen);
  const mStand = box(0.16, 1.1, 0.16, gold); mStand.position.y = -1.4; monitor.add(mStand);
  const mBase = box(1.1, 0.08, 0.6, gold); mBase.position.y = -1.95; monitor.add(mBase);

  const floorLamp = new THREE.Group(); floorLamp.position.set(5.2, -2.2, -0.6); room.add(floorLamp);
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
  add(pot, 3.9, -1.9, 1.5);
  [[0, 0.75, 0], [-0.3, 0.5, 0.12], [0.3, 0.55, -0.1]].forEach(([dx, dy, dz]) => {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), std("#2e6b3e", 0.85, 0));
    leaf.scale.y = 1.25; add(leaf, 3.9 + dx, -1.6 + dy, 1.5 + dz);
  });
  [[3.1, "#1d4e89", -0.35], [3.25, "#7c2d12", -0.2]].forEach(([x, c, r], i) => {
    const book = box(1.15, 0.15, 0.85, std(c as string, 0.55, 0.1));
    book.rotation.y = r as number; add(book, x as number, -2.1 + i * 0.16, 2.5);
    const band = box(1.17, 0.05, 0.2, gold); band.rotation.y = r as number;
    add(band, x as number, -2.03 + i * 0.16, 2.5);
  });

  // Gemini glass panels flanking, translucent, theme glow follows CSS accent
  const glassPanels: THREE.MeshStandardMaterial[] = [];
  [-6.2, 6.2].forEach((x) => {
    const mat = std("#38bdf8", 0.08, 0.1, 0.3); glassPanels.push(mat);
    const panel = box(1.1, 6.4, 0.09, mat); panel.rotation.y = x < 0 ? 0.3 : -0.3; add(panel, x, 1.2, -3.4);
  });

  // Clear cartridges on the desk, gold letters, shell material shared
  const shellC = shellColor(prefs.shell);
  shellMatRef = std(shellC.hex, 0.08, 0.18, shellC.opacity);
  [["א", -2.5, "#38bdf8"], ["ת", -1.7, "#f472b6"], ["ש", 2.2, "#2dd4bf"]].forEach(([letter, x, c]) => {
    const cart = new THREE.Group(); cart.position.set(x as number, -1.72, 2.9); cart.rotation.y = (x as number) * 0.08; room.add(cart);
    cart.add(box(0.62, 0.85, 0.1, shellMatRef!));
    const face = canvasTexture(128, 176, (g) => {
      g.clearRect(0, 0, 128, 176); g.strokeStyle = c as string; g.lineWidth = 6; g.strokeRect(6, 6, 116, 164);
      g.fillStyle = "#f2c94c"; g.font = "900 72px system-ui,sans-serif"; g.textAlign = "center";
      g.fillText(letter as string, 64, 105); g.font = "800 22px system-ui,sans-serif"; g.fillText("✝ Pie", 64, 150);
    });
    const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.78),
      new THREE.MeshBasicMaterial({ map: face, transparent: true, toneMapped: false }));
    faceMesh.position.z = 0.06; cart.add(faceMesh);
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
  room.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcfe9ff, size: 0.045, transparent: true, opacity: 0.9 })));

  // Orbit: drag room only (desk zone), clamped, damped, no idle spin.
  let yaw = 0, pitch = 0, velYaw = 0, dragging = false, lastX = 0, lastY = 0, dirty = true;
  stage.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    velYaw = (e.clientX - lastX) * 0.00035;
    yaw = orbitClamp(yaw + (e.clientX - lastX) * 0.0035, -0.32, 0.32);
    pitch = orbitClamp(pitch + (e.clientY - lastY) * 0.002, -0.1, 0.14);
    lastX = e.clientX; lastY = e.clientY; dirty = true;
  });
  const stopDrag = () => { dragging = false; };
  stage.addEventListener("pointerup", stopDrag); stage.addEventListener("pointercancel", stopDrag);
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault(); setStatus("3D room paused to protect memory — Pie OS on the screens still works.");
  });
  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); dirty = true;
  };
  resize(); window.addEventListener("resize", resize);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let last = performance.now();
  const tick = (now: number) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (document.hidden) return;
    if (!dragging && velYaw !== 0) {
      yaw = orbitClamp(yaw + velYaw * dt * 60, -0.32, 0.32);
      velYaw *= reduced ? 0 : 0.82; if (Math.abs(velYaw) < 0.0004) velYaw = 0; dirty = true;
    }
    const targetDist = lookView === "desk" ? 13.5 : lookView === "screen" ? 9.5 : 11.5;
    camera.position.set(Math.sin(yaw) * targetDist, 0.6 + pitch * 8, Math.cos(yaw) * targetDist);
    camera.lookAt(0, 0.4, 0);
    if (!dirty && velYaw === 0) return;
    dirty = false; renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);
  // Glass panels follow theme accent
  window.setInterval(() => {
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    glassPanels.forEach((m) => m.color.set(accent || "#38bdf8"));
  }, 600);
} catch {
  setStatus("3D room could not start on this device — Pie OS on the screens still works.");
}

/* Restore prefs last so every control exists. */
applyGlass(prefs.glass); applyShell(prefs.shell); applyOptions(); applyBlueprint("front");
applyHinge(prefs.hingeDeg, false);
setStatus("Pie Duo Office / Media Space ✝️ Separate project — Pie OS on both screens, media wall behind. Customize for glass, views and blueprint.");
