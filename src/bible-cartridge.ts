import { BIBLE_BOOKS } from "./bible-books";
/**
 * Cohen Series Bible Cartridge — reader surface.
 * Verified sample passages only; this is not a complete Bible text pack.
 * Progress is stored locally under a versioned key and never overwrites Pie OS saves.
 */
type Passage = {
  id: string; book: string; chapter: number; verse: number; color: string;
  sourceLanguage: "Hebrew" | "Greek"; sourceLabel: string; sourceText: string;
  transliteration: string; kjv: string; note: string;
};
type ReaderState = { index: number; selectedBookId: string; bookmarks: string[]; note: string; fontScale: number };
const KEY = "cohen-series-bible-cartridge-v1";
const selectedName = (id: string): string => BIBLE_BOOKS.find(book => book.id === id)?.name ?? "Genesis";
const PASSAGES: Passage[] = [
  {
    id: "genesis-1-1", book: "Genesis", chapter: 1, verse: 1, color: "#d6b45c",
    sourceLanguage: "Hebrew", sourceLabel: "Biblical Hebrew",
    sourceText: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ",
    transliteration: "Bereshit bara Elohim et hashamayim ve'et ha'aretz",
    kjv: "In the beginning God created the heaven and the earth.",
    note: "Hebrew source text with the King James Version alongside it. Word-level alignment and verified Strong’s links are not yet enabled."
  },
  {
    id: "john-1-1", book: "John", chapter: 1, verse: 1, color: "#77b9c2",
    sourceLanguage: "Greek", sourceLabel: "Koine Greek",
    sourceText: "Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.",
    transliteration: "En archē ēn ho logos, kai ho logos ēn pros ton theon, kai theos ēn ho logos.",
    kjv: "In the beginning was the Word, and the Word was with God, and the Word was God.",
    note: "Greek source text with the King James Version alongside it. Word-level alignment and verified Strong’s links are not yet enabled."
  }
];
const fresh = (): ReaderState => ({ index: 0, selectedBookId: "genesis", bookmarks: [], note: "", fontScale: 1 });
function load(): ReaderState {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<ReaderState> | null;
    if (!raw) return fresh();
    return {
      index: Number.isInteger(raw.index) ? Math.max(0, Math.min(PASSAGES.length - 1, raw.index as number)) : 0,
      selectedBookId: typeof raw.selectedBookId === "string" && BIBLE_BOOKS.some(book => book.id === raw.selectedBookId) ? raw.selectedBookId : (BIBLE_BOOKS.find(book => book.name === PASSAGES[Math.max(0, Math.min(PASSAGES.length - 1, Number.isInteger(raw.index) ? raw.index as number : 0))].book)?.id ?? "genesis"),
      bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks.filter((x): x is string => typeof x === "string" && PASSAGES.some(p => p.id === x)) : [],
      note: typeof raw.note === "string" ? raw.note.slice(0, 1200) : "",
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
    const selectedBook = BIBLE_BOOKS.find(book => book.id === state.selectedBookId) ?? BIBLE_BOOKS[0];
    const hasSelectedSample = p.book === selectedBook.name;
    root.replaceChildren();
    root.classList.add("bible-cartridge");
    const top = el("header", "bible-top");
    const brand = el("div", "bible-brand");
    brand.append(el("span", "bible-seal", "✝"), el("div", "bible-brand-copy", "COHEN SERIES · BIBLE CARTRIDGE"));
    brand.append(el("small", "bible-subtitle", "A translucent, color-coded study reader"));
    top.append(brand, el("span", "bible-pack-status", "66 BOOKS · 2 VERIFIED SAMPLE PASSAGES"));
    root.append(top);

    const toolbar = el("div", "bible-toolbar");
    const selector = el("select", "bible-passage-select") as HTMLSelectElement;
    selector.setAttribute("aria-label", "Choose verified sample Bible passage");
    PASSAGES.forEach((passage, i) => {
      const option = el("option", "", passage.book + " " + passage.chapter + ":" + passage.verse) as HTMLOptionElement;
      option.value = String(i); selector.append(option);
    });
    selector.value = String(state.index);
    selector.addEventListener("change", () => { state.index = Number(selector.value); state.selectedBookId = BIBLE_BOOKS.find(book => book.name === PASSAGES[state.index].book)?.id ?? "genesis"; persist(); paint(); });
    const bookSelector = el("select", "bible-book-select") as HTMLSelectElement;
    bookSelector.setAttribute("aria-label", "Browse all 66 books of the Bible");
    const oldGroup = el("optgroup", "") as HTMLOptGroupElement;
    oldGroup.label = "Old Testament · 39 books";
    const newGroup = el("optgroup", "") as HTMLOptGroupElement;
    newGroup.label = "New Testament · 27 books";
    BIBLE_BOOKS.forEach(book => {
      const option = el("option", "", book.name + " · " + book.chapters + " chapters") as HTMLOptionElement;
      option.value = book.id;
      (book.testament === "Old Testament" ? oldGroup : newGroup).append(option);
    });
    bookSelector.append(oldGroup, newGroup);
    bookSelector.value = state.selectedBookId;
    bookSelector.addEventListener("change", () => {
      state.selectedBookId = bookSelector.value;
      const matchingSample = PASSAGES.findIndex(passage => passage.book === selectedName(state.selectedBookId));
      if (matchingSample >= 0) state.index = matchingSample;
      persist(); paint();
    });
    toolbar.append(bookSelector, selector,
      btn("A−", () => { state.fontScale = Math.max(.85, state.fontScale - .05); persist(); paint(); }),
      btn("A+", () => { state.fontScale = Math.min(1.35, state.fontScale + .05); persist(); paint(); }),
      btn(state.bookmarks.includes(p.id) ? "★ Saved" : "☆ Bookmark", () => {
        state.bookmarks = state.bookmarks.includes(p.id) ? state.bookmarks.filter(x => x !== p.id) : [...state.bookmarks, p.id];
        persist(); paint();
      }, "bible-bookmark"));
    root.append(toolbar);

    const spread = el("section", "bible-spread");
    spread.setAttribute("aria-label", "Translucent two-page Bible reader");
    const sourcePage = el("article", "bible-page bible-source-page");
    sourcePage.style.setProperty("--book-tint", selectedBook.color);
    sourcePage.append(el("div", "bible-page-kicker", selectedBook.name.toUpperCase() + " · " + (hasSelectedSample ? p.sourceLabel.toUpperCase() : selectedBook.testament.toUpperCase())));
    sourcePage.append(el("h3", "bible-reference", hasSelectedSample ? p.book + " " + p.chapter + ":" + p.verse : selectedBook.name + " · " + selectedBook.chapters + " chapters"));
    sourcePage.append(el("div", "bible-original", hasSelectedSample ? p.sourceText : "Verified original-language text pack not yet installed."));
    sourcePage.append(el("div", "bible-transliteration", hasSelectedSample ? p.transliteration : "Transliteration will appear here when the source text is verified."));
    sourcePage.append(el("p", "bible-page-note", hasSelectedSample ? p.note : "This book is included in the complete 66-book catalog. Its verse-level source text is still being prepared."));
    const englishPage = el("article", "bible-page bible-english-page");
    englishPage.style.setProperty("--book-tint", selectedBook.color);
    englishPage.append(el("div", "bible-page-kicker", "KING JAMES VERSION · ENGLISH"));
    englishPage.append(el("h3", "bible-reference", hasSelectedSample ? p.book + " " + p.chapter + ":" + p.verse : selectedBook.name));
    const verse = el("p", "bible-kjv", hasSelectedSample ? p.kjv : "The verified KJV text pack for this book is not yet installed.");
    verse.style.fontSize = (1.16 * state.fontScale) + "rem";
    englishPage.append(verse, el("div", "bible-page-foot", "Cohen Series · Be a light. Be saved."));
    spread.append(sourcePage, el("div", "bible-page-spine", ""), englishPage);
    root.append(spread);

    const catalogCard = el("section", "bible-catalog-card");
    const catalogHeading = el("div", "bible-catalog-heading");
    const catalogSwatch = el("span", "bible-book-swatch", "");
    catalogSwatch.style.backgroundColor = selectedBook.color;
    catalogHeading.append(catalogSwatch, el("div", "bible-catalog-title", selectedBook.name),
      el("span", "bible-catalog-testament", selectedBook.testament));
    catalogCard.append(catalogHeading,
      el("p", "bible-catalog-meta", selectedBook.chapters + " chapters · " + (selectedBook.testament === "Old Testament" ? "Book 1–39 of 66" : "Book " + (39 + BIBLE_BOOKS.indexOf(selectedBook) - 39 + 1) + " of 66")));
    const hasSample = PASSAGES.some(passage => passage.book === selectedBook.name);
    catalogCard.append(el("p", "bible-catalog-status", hasSample
      ? "A verified sample passage is available. Complete chapter and verse text for this book is still being integrated."
      : "Included in the 66-book canon. Its verified chapter and verse text pack is not installed yet."));
    root.append(catalogCard);

    const tools = el("section", "bible-study-tools");
    tools.append(el("h3", "", "Study desk"));
    const language = el("div", "bible-language-state");
    language.append(el("span", "bible-language-chip", hasSelectedSample ? p.sourceLanguage + " source" : "Original-language layer pending"),
      el("span", "bible-language-chip", "KJV English"),
      el("span", "bible-language-chip bible-language-pending", hasSelectedSample ? (p.sourceLanguage === "Hebrew" ? "Greek NT layer · select John 1:1" : "Hebrew OT layer · select Genesis 1:1") : "Verified source-language pack pending"));
    tools.append(language);
    tools.append(el("p", "bible-integrity-note", "The catalog includes all 66 books (39 Old Testament, 27 New Testament). The two current sample passages are parallel source-language/KJV readings, not word-by-word interlinear alignment. Complete verse text, verified lexicon, Strong’s concordance, and audio packs remain to be integrated."));
    const noteLabel = el("label", "bible-note-label", "Personal study notes");
    const note = el("textarea", "bible-note", "") as HTMLTextAreaElement;
    note.value = state.note; note.maxLength = 1200; note.placeholder = "Write an observation, question, or cross-reference…";
    note.setAttribute("aria-label", "Personal Bible study notes");
    note.addEventListener("input", () => { state.note = note.value; persist(); });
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
    footer.append(btn("← Previous sample", () => { state.index = (state.index + PASSAGES.length - 1) % PASSAGES.length; state.selectedBookId = BIBLE_BOOKS.find(book => book.name === PASSAGES[state.index].book)?.id ?? "genesis"; persist(); paint(); }),
      el("span", "bible-page-count", (state.index + 1) + " / " + PASSAGES.length),
      btn("Next sample →", () => { state.index = (state.index + 1) % PASSAGES.length; state.selectedBookId = BIBLE_BOOKS.find(book => book.name === PASSAGES[state.index].book)?.id ?? "genesis"; persist(); paint(); }));
    root.append(footer);
  };
  paint();
}
