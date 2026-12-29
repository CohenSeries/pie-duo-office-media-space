/**
 * Cohen Series Bible Cartridge — reader surface.
 * Two illustrative sample passages only; not a complete Bible text pack or a scholarly-verified interlinear edition.
 * Progress is stored locally under a versioned key and never overwrites Pie OS saves.
 */
type WordUnit = { source: string; transliteration: string; gloss: string; kjv: string };
type Passage = {
  id: string; book: string; chapter: number; verse: number; color: string;
  sourceLanguage: "Hebrew" | "Greek"; sourceLabel: string; sourceText: string;
  transliteration: string; kjv: string; note: string; words: WordUnit[];
};
type ReaderState = { index: number; bookmarks: string[]; notes: Record<string, string>; fontScale: number };
const KEY = "cohen-series-bible-cartridge-v1";
const PASSAGES: Passage[] = [
  {
    id: "genesis-1-1", book: "Genesis", chapter: 1, verse: 1, color: "#d6b45c",
    sourceLanguage: "Hebrew", sourceLabel: "Biblical Hebrew",
    sourceText: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ",
    transliteration: "Bereshit bara Elohim et hashamayim ve'et ha'aretz",
    kjv: "In the beginning God created the heaven and the earth.",
    note: "Hebrew source text with the King James Version. The word cards show a study gloss and the corresponding KJV phrase; אֵת is a grammatical object marker and has no separate English word.",
    words: [
      { source: "בְּרֵאשִׁית", transliteration: "Bereshit", gloss: "beginning", kjv: "In the beginning" },
      { source: "בָּרָא", transliteration: "bara", gloss: "created", kjv: "created" },
      { source: "אֱלֹהִים", transliteration: "Elohim", gloss: "God", kjv: "God" },
      { source: "אֵת", transliteration: "et", gloss: "direct-object marker", kjv: "(not separately translated)" },
      { source: "הַשָּׁמַיִם", transliteration: "hashamayim", gloss: "the heavens", kjv: "the heaven" },
      { source: "וְאֵת", transliteration: "ve'et", gloss: "and + direct-object marker", kjv: "and" },
      { source: "הָאָרֶץ", transliteration: "ha'aretz", gloss: "the earth", kjv: "the earth" }
    ]
  },
  {
    id: "john-1-1", book: "John", chapter: 1, verse: 1, color: "#77b9c2",
    sourceLanguage: "Greek", sourceLabel: "Koine Greek",
    sourceText: "Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.",
    transliteration: "En archē ēn ho logos, kai ho logos ēn pros ton theon, kai theos ēn ho logos.",
    kjv: "In the beginning was the Word, and the Word was with God, and the Word was God.",
    note: "Koine Greek source text with the King James Version. Each token has a concise lexical gloss; articles and word order do not map one-to-one to English grammar.",
    words: [
      { source: "Ἐν", transliteration: "En", gloss: "in", kjv: "In" },
      { source: "ἀρχῇ", transliteration: "archē", gloss: "beginning", kjv: "the beginning" },
      { source: "ἦν", transliteration: "ēn", gloss: "was", kjv: "was" },
      { source: "ὁ", transliteration: "ho", gloss: "the (masculine article)", kjv: "the" },
      { source: "λόγος", transliteration: "logos", gloss: "word / Logos", kjv: "Word" },
      { source: "καὶ", transliteration: "kai", gloss: "and", kjv: "and" },
      { source: "ὁ", transliteration: "ho", gloss: "the (masculine article)", kjv: "the" },
      { source: "λόγος", transliteration: "logos", gloss: "word / Logos", kjv: "Word" },
      { source: "ἦν", transliteration: "ēn", gloss: "was", kjv: "was" },
      { source: "πρὸς", transliteration: "pros", gloss: "toward / with", kjv: "with" },
      { source: "τὸν", transliteration: "ton", gloss: "the (masculine accusative article)", kjv: "the" },
      { source: "θεόν", transliteration: "theon", gloss: "God", kjv: "God" },
      { source: "καὶ", transliteration: "kai", gloss: "and", kjv: "and" },
      { source: "θεὸς", transliteration: "theos", gloss: "God", kjv: "God" },
      { source: "ἦν", transliteration: "ēn", gloss: "was", kjv: "was" },
      { source: "ὁ", transliteration: "ho", gloss: "the (masculine article)", kjv: "the" },
      { source: "λόγος.", transliteration: "logos", gloss: "Word", kjv: "Word." }
    ]
  }
];
const fresh = (): ReaderState => ({ index: 0, bookmarks: [], notes: {}, fontScale: 1 });
function load(): ReaderState {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as (Partial<ReaderState> & { note?: unknown }) | null;
    if (!raw) return fresh();
    return {
      index: Number.isInteger(raw.index) ? Math.max(0, Math.min(PASSAGES.length - 1, raw.index as number)) : 0,
      bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks.filter((x): x is string => typeof x === "string" && PASSAGES.some(p => p.id === x)) : [],
      notes: raw.notes && typeof raw.notes === "object" && !Array.isArray(raw.notes)
        ? Object.fromEntries(Object.entries(raw.notes).filter(([id, value]) => PASSAGES.some(p => p.id === id) && typeof value === "string").map(([id, value]) => [id, (value as string).slice(0, 1200)]))
        : typeof raw.note === "string" && raw.note.length
          ? { [PASSAGES[Number.isInteger(raw.index) ? Math.max(0, Math.min(PASSAGES.length - 1, raw.index as number)) : 0].id]: raw.note.slice(0, 1200) }
          : {},
      fontScale: typeof raw.fontScale === "number" ? Math.max(.85, Math.min(1.35, raw.fontScale)) : 1
    };
  } catch { return fresh(); }
}
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const btn = (label: string, action: () => void, extra = "") => {
  const b = el("button", "bible-action " + extra, label);
  b.type = "button"; b.addEventListener("click", action); return b;
};
export function renderBibleCartridge(root: HTMLElement): void {
  const state = load();
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private browsing: reader remains usable */ } };
  const paint = () => {
    const p = PASSAGES[state.index];
    root.replaceChildren();
    root.classList.add("bible-cartridge");
    const top = el("header", "bible-top");
    const brand = el("div", "bible-brand");
    brand.append(el("span", "bible-seal", "✝"), el("div", "bible-brand-copy", "COHEN SERIES · BIBLE CARTRIDGE"));
    brand.append(el("small", "bible-subtitle", "A translucent, color-coded study reader"));
    top.append(brand, el("span", "bible-pack-status", "SAMPLE TEXT · 2 PASSAGES"));
    root.append(top);

    const toolbar = el("div", "bible-toolbar");
    const selector = el("select", "bible-passage-select") as HTMLSelectElement;
    selector.setAttribute("aria-label", "Choose sample Bible passage");
    PASSAGES.forEach((passage, i) => {
      const option = el("option", "", passage.book + " " + passage.chapter + ":" + passage.verse) as HTMLOptionElement;
      option.value = String(i); selector.append(option);
    });
    selector.value = String(state.index);
    selector.addEventListener("change", () => { state.index = Number(selector.value); persist(); paint(); });
    toolbar.append(selector,
      btn("A−", () => { state.fontScale = Math.max(.85, state.fontScale - .05); persist(); paint(); }),
      btn("A+", () => { state.fontScale = Math.min(1.35, state.fontScale + .05); persist(); paint(); }),
      btn(state.bookmarks.includes(p.id) ? "★ Saved" : "☆ Bookmark", () => {
        state.bookmarks = state.bookmarks.includes(p.id) ? state.bookmarks.filter(x => x !== p.id) : [...state.bookmarks, p.id];
        persist(); paint();
      }, "bible-bookmark"));
    root.append(toolbar);

    const scrollFrame = el("section", "bible-scroll-frame");
    scrollFrame.setAttribute("aria-label", "Translucent Bible scroll reader");
    const scrollStyle = el("style", "bible-scroll-style");
    scrollStyle.textContent = `
      .bible-scroll-frame{position:relative;max-width:980px;margin:1rem auto 1.35rem;padding:0 12px}
      .bible-scroll-roller{height:18px;border-radius:999px;border:1px solid rgba(196,157,83,.72);background:linear-gradient(180deg,#fff9e9 0%,#d9bd83 38%,#fff0c8 58%,#b58b49 100%);box-shadow:0 5px 14px rgba(75,54,24,.18),inset 0 2px 3px rgba(255,255,255,.9)}
      .bible-scroll-sheet{position:relative;margin:-5px 7px;padding:clamp(1rem,3vw,2rem);border:1px solid color-mix(in srgb,var(--book-tint) 48%,white);border-radius:12px;background:linear-gradient(112deg,rgba(255,255,255,.94),color-mix(in srgb,var(--book-tint) 12%,rgba(255,255,255,.91)) 48%,rgba(255,255,255,.94));box-shadow:0 12px 30px rgba(36,44,54,.12),inset 0 0 30px rgba(255,255,255,.65);backdrop-filter:blur(10px);overflow:hidden}
      .bible-scroll-sheet:before{content:"";position:absolute;inset:0 auto 0 0;width:5px;background:linear-gradient(90deg,var(--book-tint),transparent);opacity:.5}
      .bible-scroll-kicker{font-size:.72rem;letter-spacing:.12em;font-weight:800;color:#78633d}
      .bible-scroll-reference{font-size:clamp(1.25rem,3vw,1.65rem);margin:.4rem 0 .9rem;color:#27313a}
      .bible-scroll-source{font-family:Georgia,"Times New Roman",serif;font-size:clamp(1.35rem,3.4vw,2rem);line-height:1.9;color:#1f2933;overflow-wrap:anywhere}
      .bible-scroll-transliteration{font-size:clamp(.9rem,2vw,1.05rem);line-height:1.65;color:#5b6470;margin:.55rem 0 1rem}
      .bible-scroll-divider{height:1px;background:linear-gradient(90deg,transparent,var(--book-tint),transparent);margin:1rem 0}
      .bible-scroll-kjv-label{font-size:.72rem;letter-spacing:.12em;font-weight:800;color:#78633d}
      .bible-scroll-kjv{font-family:Georgia,"Times New Roman",serif;line-height:1.75;color:#202b34;margin:.45rem 0;font-size:1.16rem}
      .bible-scroll-note{font-size:.84rem;line-height:1.55;color:#626b74;margin:.9rem 0 0}
      .bible-scroll-foot{font-size:.72rem;color:#81765f;margin-top:1rem}
      @media(max-width:560px){.bible-scroll-frame{padding:0 2px}.bible-scroll-sheet{padding:1rem}.bible-scroll-source{line-height:1.8}.bible-scroll-roller{height:15px}}
      @media(prefers-reduced-motion:no-preference){.bible-scroll-sheet{animation:bibleScrollReveal .45s ease-out both}@keyframes bibleScrollReveal{from{opacity:.65;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}}
    `;
    root.append(scrollStyle);
    const topRoller = el("div", "bible-scroll-roller");
    topRoller.setAttribute("aria-hidden", "true");
    const sheet = el("article", "bible-scroll-sheet");
    sheet.style.setProperty("--book-tint", p.color);
    sheet.append(el("div", "bible-scroll-kicker", p.book.toUpperCase() + " · " + p.sourceLabel.toUpperCase()));
    sheet.append(el("h3", "bible-scroll-reference", p.book + " " + p.chapter + ":" + p.verse));
    const sourceText = el("div", "bible-scroll-source", p.sourceText);
    sourceText.dir = p.sourceLanguage === "Hebrew" ? "rtl" : "ltr";
    sourceText.lang = p.sourceLanguage === "Hebrew" ? "he" : "el";
    sheet.append(sourceText);
    sheet.append(el("div", "bible-scroll-transliteration", p.transliteration));
    sheet.append(el("div", "bible-scroll-divider", ""));
    sheet.append(el("div", "bible-scroll-kjv-label", "KING JAMES VERSION · ENGLISH"));
    const verse = el("p", "bible-scroll-kjv", p.kjv);
    verse.style.fontSize = (1.16 * state.fontScale) + "rem";
    sheet.append(verse);
    sheet.append(el("p", "bible-scroll-note", p.note));
    sheet.append(el("div", "bible-scroll-foot", "COHEN SERIES · BE A LIGHT. BE SAVED."));
    const bottomRoller = el("div", "bible-scroll-roller");
    bottomRoller.setAttribute("aria-hidden", "true");
    scrollFrame.append(topRoller, sheet, bottomRoller);
    root.append(scrollFrame);

    const interlinear = el("section", "bible-interlinear");
    interlinear.append(el("h3", "", "Word-by-word study"));
    interlinear.append(el("p", "bible-integrity-note",
      "Each source token is shown with transliteration, a preliminary study gloss, and a contextual KJV phrase. The KJV phrase is not necessarily a one-to-one translation of that source token. Hebrew/Greek glosses and transliterations require scholarly review before publication."));
    const wordGrid = el("div", "bible-interlinear-grid");
    wordGrid.style.display = "grid";
    wordGrid.style.gridTemplateColumns = "repeat(auto-fit, minmax(132px, 1fr))";
    wordGrid.style.gap = "0.55rem";
    p.words.forEach((word, index) => {
      const tile = el("article", "bible-word-tile");
      tile.style.border = "1px solid rgba(190, 160, 100, .34)";
      tile.style.borderRadius = "12px";
      tile.style.padding = ".7rem";
      tile.style.background = "linear-gradient(145deg, rgba(255,255,255,.78), rgba(220,205,170,.16))";
      const source = el("div", "bible-word-source", word.source);
      source.dir = p.sourceLanguage === "Hebrew" ? "rtl" : "ltr";
      source.lang = p.sourceLanguage === "Hebrew" ? "he" : "el";
      source.style.fontSize = (1.35 * state.fontScale) + "rem";
      source.style.fontWeight = "700";
      source.style.textAlign = p.sourceLanguage === "Hebrew" ? "right" : "left";
      const translit = el("div", "bible-word-transliteration", word.transliteration);
      translit.style.fontSize = ".82rem";
      translit.style.opacity = ".78";
      const gloss = el("div", "bible-word-gloss", word.gloss);
      gloss.style.fontWeight = "650";
      gloss.style.marginTop = ".35rem";
      const kjvWord = el("div", "bible-word-kjv", "KJV phrase (context): " + word.kjv);
      kjvWord.style.fontSize = ".88rem";
      kjvWord.style.marginTop = ".35rem";
      tile.setAttribute("aria-label", "Word " + (index + 1) + ": " + word.transliteration + ", " + word.gloss + ", KJV " + word.kjv);
      tile.append(source, translit, gloss, kjvWord);
      wordGrid.append(tile);
    });
    interlinear.append(wordGrid);
    root.append(interlinear);

    const tools = el("section", "bible-study-tools");
    tools.append(el("h3", "", "Study desk"));
    const language = el("div", "bible-language-state");
    language.append(el("span", "bible-language-chip", p.sourceLanguage + " source"),
      el("span", "bible-language-chip", "KJV English"),
      el("span", "bible-language-chip bible-language-pending", p.sourceLanguage === "Hebrew" ? "Greek NT layer · select John 1:1" : "Hebrew OT layer · select Genesis 1:1"));
    tools.append(language);
    tools.append(el("p", "bible-integrity-note", "The two-page spread provides parallel source-language and KJV reading. The word cards provide preliminary token-level study alignment, not a certified interlinear edition. Source text, transliteration, and glosses require independent Hebrew/Greek scholarly review. Verified lexicon, Strong’s concordance, complete book text, and audio packs remain to be integrated."));
    const noteLabel = el("label", "bible-note-label", "Personal study notes");
    const note = el("textarea", "bible-note", "") as HTMLTextAreaElement;
    note.value = state.notes[p.id] ?? ""; note.maxLength = 1200; note.placeholder = "Write an observation, question, or cross-reference…";
    note.setAttribute("aria-label", "Personal Bible study notes");
    note.addEventListener("input", () => { state.notes[p.id] = note.value; persist(); });
    noteLabel.append(note); tools.append(noteLabel);
    if (state.bookmarks.length) {
      const saved = el("div", "bible-saved-list");
      saved.append(el("strong", "", "Saved passages"));
      state.bookmarks.forEach(id => {
        const item = PASSAGES.find(x => x.id === id);
        if (item) saved.append(btn(item.book + " " + item.chapter + ":" + item.verse, () => {
          state.index = PASSAGES.findIndex(x => x.id === id); persist(); paint();
        }));
      });
      tools.append(saved);
    }
    root.append(tools);

    const footer = el("footer", "bible-navigation");
    footer.append(btn("← Previous passage", () => { state.index = (state.index + PASSAGES.length - 1) % PASSAGES.length; persist(); paint(); }),
      el("span", "bible-page-count", (state.index + 1) + " / " + PASSAGES.length),
      btn("Next passage →", () => { state.index = (state.index + 1) % PASSAGES.length; persist(); paint(); }));
    root.append(footer);
  };
  paint();
}
