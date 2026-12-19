"use strict";

const icons = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M6 12h12"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  list: '<path d="M3 6h2m4 0h12M3 12h2m4 0h12M3 18h2m4 0h12"/>',
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  shelf: '<path d="M3 20h18M5 20V5h4v15M9 7h4v13m1 0 2.5-14 4 1-2.3 13"/>',
  bookmark: '<path d="M6 20V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15l-6-4z"/>',
  star: '<path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  edit: '<path d="m5 15 10-10a2.1 2.1 0 0 1 3 3L8 18l-4 1zM13.5 6.5l4 4"/>',
  settings: '<path d="M4 7h5m4 0h7M4 17h9m4 0h3"/><circle cx="11" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
  photo: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.3"/><path d="m5 16 4-4 3 3 3-4 4 5"/>',
};
const pages = { shelf: "내 책장", library: "읽은 책 목록", quotes: "저장한 문장", stats: "통계" };
const shelfLevels = [4, 5, 6];
const ratingValues = [1, 2, 3, 4, 5];
const propCategories = {
  all: "전체",
  plants: "식물·화병",
  home: "생활소품",
  ornaments: "액자·장식",
  fragrance: "향·캔들",
  miniatures: "미니어처",
};
// The last two values leave a small margin around the visible sides of each sprite.
const propSheets = [
  { sprite: "base", columns: 4, rows: 2, items: [
    ["boxes", "흰 상자", 50, 13, "home", 0.15, 0.84],
    ["frame", "작은 액자", 59, 11, "ornaments", 0.22, 0.78],
    ["candles", "촛대", 49, 8, "fragrance", 0.31, 0.70],
    ["succulent", "다육 화분", 55, 8, "plants", 0.25, 0.73],
    ["sphere", "검은 구", 55, 20, "ornaments", 0.21, 0.79],
    ["pothos", "늘어지는 화분", 67, 18, "plants", 0.15, 0.89],
    ["bowl", "토기 볼", 44, 31, "home", 0.16, 0.83],
    ["round-boxes", "원형 상자", 64, 16, "home", 0.18, 0.81],
  ] },
  { sprite: "extras", columns: 2, rows: 1, firstTile: 1, items: [
    ["jar", "뚜껑 단지", 51, 15, "home", 0.34, 0.66],
  ] },
  { sprite: "decor", columns: 4, rows: 2, items: [
    ["clock", "탁상시계", 56, 9, "ornaments", 0.22, 0.78],
    ["globe", "지구본", 62, 9, "miniatures", 0.23, 0.77],
    ["tower", "에펠탑 모형", 54, 9, "miniatures", 0.28, 0.72],
    ["rattan", "라탄병", 57, 9, "plants", 0.19, 0.82],
    ["diffuser", "디퓨저", 54, 9, "fragrance", 0.35, 0.66],
    ["deer", "사슴 장식", 64, 9, "miniatures", 0.20, 0.76],
    ["teal-vase", "유리 화병", 53, 9, "plants", 0.27, 0.73],
    ["ceramic-pair", "세라믹 오브제", 63, 9, "ornaments", 0.19, 0.81],
  ] },
  { sprite: "objects", columns: 2, rows: 2, items: [
    ["flower-pitcher", "꽃 주전자", 63, 8, "plants", 0.21, 0.77],
    ["bear", "곰 피규어", 60, 8, "miniatures", 0.24, 0.71],
    ["plane", "나무 비행기", 64, 23, "miniatures", 0.11, 0.94],
    ["perfume", "향수병", 54, 23, "fragrance", 0.26, 0.70],
  ] },
  { sprite: "figures", columns: 2, rows: 2, items: [
    ["librarian", "책 읽는 사서", 67, 13, "miniatures", 0.29, 0.81],
    ["explorer", "숲 탐험가", 67, 13, "miniatures", 0.22, 0.74],
    ["fox", "우비 입은 여우", 67, 13, "miniatures", 0.29, 0.82],
    ["astronaut", "우주비행사", 67, 13, "miniatures", 0.20, 0.75],
  ] },
  { sprite: "bunny", columns: 1, rows: 1, items: [
    ["bunny", "토끼 인형", 59, 1, "miniatures", 0.20, 0.78],
  ] },
];
const decorations = propSheets.flatMap(({ sprite, columns, rows, firstTile = 0, items }) =>
  items.map(([id, label, width, ground, category, left, right], index) => {
    const tile = firstTile + index;
    return {
      id, label, width, ground, category, sprite, left, coverage: right - left,
      x: columns > 1 ? (tile % columns) * 100 / (columns - 1) : 0,
      y: rows > 1 ? Math.floor(tile / columns) * 100 / (rows - 1) : 0,
    };
  }),
);
const decorationIds = new Set(decorations.map(prop => prop.id));
const roomRows = [
  { y: 152.26, floor: 249, divider: [154.3, 159.29] },
  { y: 255.66, floor: 352.4, divider: [241.81, 246.8] },
  { y: 359.06, floor: 455.8, divider: [154.3, 159.29] },
  { y: 462.46, floor: 559.2, divider: [241.81, 246.8] },
  { y: 565.86, floor: 662.61, divider: [154.3, 159.29] },
];
const roomScene = {
  src: "reading-room.webp", width: 390, height: 844, rows: roomRows,
  left: 66.79, right: 334.31, padding: 2, cut: 357, ambientCut: 368, step: 103.4,
  cropBottom: 744,
  baseboard: { top: 640, height: 8, textureTop: 632 },
};
const cubbyTopPadding = .02;
const cubbyPropShare = .24;
const cubbyPropMinimum = 40;
const cubbyPropScale = 1.16;
const cubbyPropPadding = 5.25;
const bookSpacing = .8;
const bookPadding = 1.75;
const cubbies = [
  { target: 5, side: "left", props: [] },
  { target: 5, side: "right", props: ["boxes"] },
  { target: 3, side: "left", props: ["frame"] },
  { target: 0, side: "left", props: ["succulent"] },
  { target: 0, side: "left", props: ["sphere"] },
  { target: 4, side: "left", props: ["succulent"] },
  { target: 0, side: "right", props: ["bowl"] },
  { target: 0, side: "left", props: ["pothos"] },
  { target: 0, side: "right", props: [] },
  { target: 0, side: "left", props: ["round-boxes"] },
  { target: 0, side: "left", props: [] },
  { target: 0, side: "left", props: [] },
];
const slotOrders = {
  4: [0, 1, 2, 3, 6, 7, 8, 9],
  5: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  6: [0, 1, 2, 3, 4, 5, 10, 11, 6, 7, 8, 9],
};

const key = "oak-bookshelf.v1";
const exampleVersion = 4;
const previousExampleIds = new Set(previousExampleBooks.map(book => book.id));
const bookCatalog = [...initialBooks, ...previousExampleBooks];
const localCatalogServer = location.hostname === "127.0.0.1" && location.port === "4178";
const main = document.querySelector("#main");
const heading = document.querySelector("#heading");
const actions = document.querySelector("#header-actions");
const shelfQuote = document.querySelector("#shelf-quote");
const sheet = document.querySelector("#sheet");
const sheetContent = document.querySelector("#sheet-content");
const toast = document.querySelector("#toast");
let state = getState();
let current = "shelf";
let featuredQuoteId = "";
let selection = "";
let detailReturn = "library";
let query = "";
const pageSizes = [20, 50, 100];
const pagedLists = {
  library: { page: 1, query: "", unit: "권" },
  quotes: { page: 1, query: "", unit: "개" },
};
let sort = "new";
const categoryFilters = { library: "all", quotes: "all" };
let statsYear = "";
let menuOpen = false;
let propCategory = "all";
let sheetOpener;
let toastTimer;
let shelfDrag;
let touchBook;

function getState() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved?.books) && Array.isArray(saved?.quotes)) {
      if (saved.exampleVersion >= exampleVersion) return saved;
      if ((saved.exampleVersion || 0) < 3) replaceExamples(saved);
      if (!saved.quotes.length) {
        saved.quotes = structuredClone(initialQuotes.filter(quote => saved.books.some(book => book.id === quote.bookId)));
      }
      saved.exampleVersion = exampleVersion;
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        // The migrated library can still be displayed when storage is full.
      }
      return saved;
    }
  } catch {}
  return { books: structuredClone(initialBooks), quotes: structuredClone(initialQuotes), arrangement: {}, layout: "covers", exampleVersion };
}

function replaceExamples(saved) {
  const quotedBooks = new Set(saved.quotes.map(quote => quote.bookId));
  const retired = saved.books.filter(book => previousExampleIds.has(book.id));
  const withRecords = retired.filter(book =>
    quotedBooks.has(book.id)
    || ["startedOn", "finishedOn", "readPages", "rating"].some(field => Object.hasOwn(book, field)),
  );
  if (withRecords.length) saved.archivedExamples = withRecords;
  saved.books = saved.books.filter(book => !previousExampleIds.has(book.id));
  // Install the new examples once so a later upgrade respects deliberate deletions.
  if ((saved.exampleVersion || 0) < 2 && retired.length) {
    const examples = initialBooks.filter(example => !saved.books.some(book =>
      aladinNumber(book.aladin) === aladinNumber(example.aladin)
      || (book.title === example.title && book.publisher === example.publisher),
    ));
    saved.books.unshift(...structuredClone(examples));
  }
  for (const id of Object.keys(saved.placements || {})) {
    if (previousExampleIds.has(id)) delete saved.placements[id];
  }
}

function commit(update) {
  const next = getState();
  update(next);
  try {
    localStorage.setItem(key, JSON.stringify(next));
    state = next;
    return true;
  } catch {
    notify("저장 공간을 확인한 후 다시 시도해 주세요.");
    return false;
  }
}

function notify(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.textContent = ""; }, 2800);
}

function html(text = "") {
  return String(text ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function bookCollection(library, id) {
  return library.archivedExamples?.some(book => book.id === id) ? library.archivedExamples : library.books;
}

function bookById(id) { return bookCollection(state, id).find(book => book.id === id); }

function pickShelfQuote() {
  const alternatives = state.quotes.filter(quote => quote.id !== featuredQuoteId);
  const choices = alternatives.length ? alternatives : state.quotes;
  const quote = choices[Math.floor(Math.random() * choices.length)];
  featuredQuoteId = quote?.id || "";
  return quote;
}

function renderShelfQuote(show = state.showShelfQuote !== false) {
  const quote = current === "shelf" && show
    ? state.quotes.find(entry => entry.id === featuredQuoteId) || pickShelfQuote()
    : null;
  const book = quote && bookById(quote.bookId);
  shelfQuote.hidden = !quote;
  shelfQuote.innerHTML = quote
    ? `<button type="button" data-action="shelf-settings" aria-haspopup="dialog" title="책장 설정">
      <span class="shelf-quote-text">“${html(quote.text.trim())}”</span>
      ${book ? `<span class="shelf-quote-book">『${html(book.title)}』</span>` : ""}
    </button>`
    : "";
}

function renderHeader() {
  renderShelfQuote();
  const subtitle = current === "quotes" ? `${state.quotes.length}개의 문장` : "";
  if (current === "detail") {
    heading.innerHTML = `<button class="icon-button detail-back" type="button" data-action="back" aria-label="이전 화면">${icon("left")}</button>`;
    actions.innerHTML = `<button class="icon-button detail-edit" type="button" data-action="edit-book" data-id="${selection}" aria-label="책 정보 수정" title="책 정보 수정">${icon("edit")}</button>`;
    return;
  }
  heading.innerHTML = `<h1><button class="menu-trigger" type="button" data-action="menu" aria-controls="page-menu" aria-expanded="${menuOpen}">${current === "library" ? "읽은 책" : pages[current]}${icon("down")}</button></h1>
    <nav class="menu" id="page-menu" aria-label="화면 이동" ${menuOpen ? "" : "hidden"}>
      ${Object.entries(pages).map(([view, label]) => `<button type="button" data-action="go" data-view="${view}" ${current === view ? 'aria-current="page"' : ""}>${label}${current === view ? icon("check") : ""}</button>`).join("")}
      ${current === "shelf" ? `<button class="menu-setting" type="button" data-action="shelf-settings">책장 설정 ${icon("settings")}</button>` : ""}
    </nav>
    ${subtitle ? `<p>${subtitle}</p>` : ""}`;
  actions.innerHTML = current === "stats" ? "" : current === "quotes"
    ? `<button class="icon-button header-add" type="button" data-action="new-quote" aria-label="문장 추가" title="문장 추가">${icon("plus")}</button>`
    : `<button class="icon-button header-add" type="button" data-action="edit-book" aria-label="책 추가" title="책 추가">${icon("plus")}</button>`;
}

function navigate(view, id = "") {
  if (view === "detail" && current !== "detail") detailReturn = current;
  if (view === "shelf" && current !== "shelf" && state.showShelfQuote !== false) pickShelfQuote();
  const list = pagedLists[view];
  if (list && (current !== "detail" || detailReturn !== view)) {
    list.query = "";
    list.page = 1;
  }
  current = view;
  selection = id;
  menuOpen = false;
  query = list?.query || "";
  render();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}

function propArt(prop) {
  return `<span class="prop-art" aria-hidden="true" style="--prop-x:${prop.x}%;--prop-y:${prop.y}%;--prop-size:${prop.width * cubbyPropScale}cqh;--prop-drop:${prop.ground}%;--prop-left:${prop.left};--prop-coverage:${prop.coverage}"><span class="prop-image" data-sprite="${prop.sprite}"></span></span>`;
}

function setupFor(id, index) {
  const saved = state.arrangement?.[id];
  if (saved) return { ...saved, props: saved.props.filter(prop => decorationIds.has(prop)).slice(0, 1) };
  const defaults = cubbies[index];
  return { side: defaults.side, props: defaults.props };
}

function spineSize(book) {
  const height = Math.max(62, Math.min(83, (book.h || 225) * .32));
  const ratio = Math.max(.105, Math.min(.34, book.spineRatio || .16));
  return { height, width: height * ratio };
}

function bookPitch(book) {
  return spineSize(book).width + bookSpacing;
}

function spine(book) {
  const { height, width } = spineSize(book);
  return `<button type="button" class="spine-button" draggable="true" data-action="preview-book" data-id="${book.id}" aria-label="${html(book.title)}" ${book.spine ? "data-illustrated" : ""}
    style="--spine-height:${height}cqh;--spine-width:${width}cqh;--spine-color:${book.spineColor};--spine-ink:${book.spineInk}">
    ${book.spine ? `<img class="spine-graphic" src="${html(book.spine)}" alt="" decoding="async" draggable="false">` : ""}
    <span class="spine-title" aria-hidden="true">${html(book.shortTitle || book.title)}</span>
  </button>`;
}

function shelfLevelCount() {
  return shelfLevels.includes(state.levels) ? state.levels : shelfLevels[0];
}

function lineup(levels = shelfLevelCount()) {
  const slots = slotOrders[levels].map((index, position) => {
    const id = `0-${index}`;
    const configuration = setupFor(id, index);
    const bounds = cubbyBounds(index, position);
    const props = configuration.props.map(id => decorations.find(prop => prop.id === id));
    // Match the rendered book widths, gaps and decoration widths in cqh.
    const width = 100 * bounds.width / (bounds.height - roomScene.width * cubbyTopPadding);
    const prop = props[0];
    const decorationWidth = prop ? Math.min(prop.width * cubbyPropScale * prop.coverage, Math.max(width * cubbyPropShare, cubbyPropMinimum)) : 0;
    const decorationSpace = prop ? decorationWidth + 2 * cubbyPropPadding : 0;
    const space = width - decorationSpace - 2 * bookPadding + bookSpacing - .25;
    return { id, index, position, configuration, bounds, props, space, remaining: space, books: [] };
  });
  const slotsById = new Map(slots.map(slot => [slot.id, slot]));
  const queue = [];
  const place = (slot, book) => {
    slot.books.push(book);
    slot.remaining -= bookPitch(book);
  };
  for (const book of state.books) {
    const placement = state.placements?.[book.id];
    if (placement === "off-shelf") continue;
    const slot = slotsById.get(placement);
    if (slot && bookPitch(book) <= slot.remaining) place(slot, book);
    else queue.push(book);
  }
  const fill = (slot, target = Infinity) => {
    while (queue.length && slot.books.length < target) {
      const next = queue.findIndex(book => bookPitch(book) <= slot.remaining);
      if (next === -1) break;
      place(slot, queue.splice(next, 1)[0]);
    }
  };
  slots.forEach(slot => {
    if (state.arrangement?.[slot.id] && !slot.configuration.props.length) fill(slot);
  });
  slots.forEach(slot => fill(slot, cubbies[slot.index].target));
  slots.forEach(slot => fill(slot));
  return slots;
}

function findSlot(id) {
  return lineup().find(slot => slot.id === id);
}

function centerDivider(scene) {
  const [left, right] = scene.rows[2].divider;
  const middle = (scene.left + scene.right) / 2;
  const half = (right - left) / 2;
  return [middle - half, middle + half];
}

function cubbyBounds(index, position) {
  const scene = roomScene;
  const rowIndex = Math.floor(position / 2);
  const sourceIndex = index >= 10 ? 2 : Math.floor(index / 2);
  const row = scene.rows[sourceIndex];
  const divider = index >= 10 ? centerDivider(scene) : row.divider;
  const right = index % 2 === 1;
  const left = right ? divider[1] + scene.padding : scene.left;
  const end = right ? scene.right : divider[0] - scene.padding;
  return { left, width: end - left, top: row.y + (rowIndex - sourceIndex) * scene.step, height: row.floor - row.y };
}

function pictureBands(scene, levels, height, start, centerAdded = false) {
  const end = start + scene.step;
  const bottom = scene.cropBottom ?? scene.height;
  const bands = [[0, levels === 5 ? bottom : start]];
  if (levels !== 5) {
    if (levels === 6) bands.push([start, end], [start, end]);
    bands.push([end, bottom]);
  }
  let top = 0;
  return bands.map(([from, to], index) => {
    const span = to - from;
    const style = `top:${top / height * 100}%;height:${span / height * 100}%`;
    top += span;
    const vertical = `top:${-from / span * 100}%;height:${scene.height / span * 100}%`;
    let pieces = "";
    if (levels === 6 && centerAdded && index === 2) {
      const source = [scene.left, ...scene.rows[2].divider, scene.right];
      const target = [scene.left, ...centerDivider(scene), scene.right];
      // Move the slat with its texture, scaling only the interior panels beside it.
      pieces = target.slice(0, -1).map((left, part) => {
        const sourceWidth = source[part + 1] - source[part];
        const width = target[part + 1] - left;
        return `<div class="scene-band-piece" style="left:${left / scene.width * 100}%;width:${width / scene.width * 100}%">
          <img src="assets/${scene.src}" alt="" style="${vertical};left:${-source[part] / sourceWidth * 100}%;width:${scene.width / sourceWidth * 100}%">
        </div>`;
      }).join("");
    }
    return `<div class="scene-band" style="${style}"><img src="assets/${scene.src}" alt="" ${scene.cropBottom && from === 0 ? 'fetchpriority="high"' : ""} style="${vertical}">${pieces}</div>`;
  }).join("");
}

function cabinet(slots, levels) {
  const scene = roomScene;
  const height = scene.cropBottom + (levels - 5) * scene.step;
  const photo = `<div class="scene-background" role="img" aria-label="의자와 벽 액자, 큰 화분이 놓인 원목 책장">
      ${pictureBands(scene, levels, height, scene.ambientCut)}
      ${levels !== 5 ? `<div class="scene-wood">${pictureBands(scene, levels, height, scene.cut, true)}</div>` : ""}
    </div>`;
  // Continue the neighboring wood grain over the white strip inside the bottom cubbies.
  const baseboard = scene.baseboard;
  const grain = `<div class="scene-bottom-grain" aria-hidden="true" style="top:${(baseboard.top + (levels - 5) * scene.step) / height * 100}%;height:${baseboard.height / height * 100}%;background-size:100% ${scene.height / baseboard.height * 100}%;background-position:0 ${baseboard.textureTop / (scene.height - baseboard.height) * 100}%"></div>`;
  return `<div class="shelf-scene shelf-scene--room" style="--scene-aspect:${scene.width} / ${height};--cubby-top-padding:${cubbyTopPadding * 100}%;--cubby-prop-share:${cubbyPropShare * 100}%;--cubby-prop-minimum:${cubbyPropMinimum}cqh;--cubby-prop-padding:${cubbyPropPadding}cqh;--book-spacing:${bookSpacing}cqh;--book-padding:${bookPadding}cqh" data-levels="${levels}" aria-label="원목 책장">
    ${photo}
    ${grain}
    ${slots.map(slot => {
      const bounds = slot.bounds;
      const label = cubbyLabel(slot);
      const pos = `left:${bounds.left / scene.width * 100}%;width:${bounds.width / scene.width * 100}%;top:${bounds.top / height * 100}%;height:${bounds.height / height * 100}%`;
      return `<div class="cubby${slot.configuration.side === "right" ? " reverse" : ""}" style="${pos}" data-cubby="${slot.id}">
        <button class="cubby-control" type="button" data-action="decorate" data-id="${slot.id}" aria-label="${label} 꾸미기"></button>
        <div class="cubby-books">${slot.books.map(spine).join("")}</div>
        <div class="cubby-props">${slot.props.map(propArt).join("")}</div>
      </div>`;
    }).join("")}
  </div>`;
}

function cubbyLabel(slot) {
  return `${Math.floor(slot.position / 2) + 1}단 ${slot.index % 2 ? "오른쪽" : "왼쪽"} 칸`;
}

function shelfView(levels = shelfLevelCount()) {
  return cabinet(lineup(levels), levels);
}

function cover(book) {
  return `<span class="book-cover" style="--cover-color:${book.spineColor};--cover-ink:${book.spineInk}" aria-hidden="true">
    <span class="cover-label">${html(book.title)}</span>
    ${book.cover ? `<img src="${html(book.cover)}" alt="" loading="lazy" decoding="async">` : ""}
  </span>`;
}

function searchBox(placeholder) {
  return `<label class="search-box">${icon("search")}<input type="search" placeholder="${placeholder}" aria-label="${placeholder}" data-search value="${html(query)}" autocomplete="off"></label>`;
}

function includesQuery(...fields) {
  const needle = query.trim().toLocaleLowerCase("ko");
  return fields.filter(Boolean).join(" ").toLocaleLowerCase("ko").includes(needle);
}

function bookCategory(book) {
  return book?.category?.trim() || "";
}

function categoryNames(books) {
  return [...new Set(books.map(bookCategory).filter(Boolean))].sort((a, b) => a.localeCompare(b, "ko"));
}

function categoryKey(book) {
  const name = bookCategory(book);
  return name ? `category:${name}` : "uncategorized";
}

function categoryFilter(books, view) {
  const options = [["all", "전체 카테고리"], ...categoryNames(books).map(name => [`category:${name}`, name])];
  if (books.some(book => !bookCategory(book))) options.push(["uncategorized", "카테고리 미지정"]);
  if (!options.some(([key]) => key === categoryFilters[view])) categoryFilters[view] = "all";
  return `<select data-category-filter aria-label="카테고리 필터">${options.map(([key, name]) =>
    `<option value="${html(key)}" ${key === categoryFilters[view] ? "selected" : ""}>${html(name)}</option>`,
  ).join("")}</select>`;
}

function matchesCategory(book, view) {
  const selected = categoryFilters[view];
  return selected === "all" || selected === categoryKey(book);
}

function pageSize(view) {
  const size = state.pageSizes?.[view];
  return pageSizes.includes(size) ? size : pageSizes[0];
}

function pageSizeSelect(view) {
  const selected = pageSize(view);
  const label = view === "library" ? "페이지당 책 수" : "페이지당 문장 수";
  return `<label class="page-size"><select data-page-size aria-label="${label}">${pageSizes.map(size =>
    `<option value="${size}" ${size === selected ? "selected" : ""}>${size}${pagedLists[view].unit}씩</option>`,
  ).join("")}</select>${icon("down")}</label>`;
}

function paginate(items, view) {
  const list = pagedLists[view];
  const size = pageSize(view);
  const total = Math.max(1, Math.ceil(items.length / size));
  const page = list.page = Math.max(1, Math.min(list.page, total));
  const start = (page - 1) * size;
  const controls = total > 1 ? `<nav class="pagination" aria-label="${pages[view]} 페이지">
    <button type="button" class="icon-button" data-action="list-page" data-value="${page - 1}" aria-label="이전 페이지" title="이전 페이지" ${page === 1 ? "disabled" : ""}>${icon("left")}</button>
    <label class="page-position"><span aria-hidden="true"><strong>${page}</strong> / ${total}</span>
      <select data-list-page aria-label="페이지 이동">
      ${Array.from({length: total}, (_, index) => `<option value="${index + 1}" ${index + 1 === page ? "selected" : ""}>${index + 1}</option>`).join("")}
      </select>
    </label>
    <button type="button" class="icon-button" data-action="list-page" data-value="${page + 1}" aria-label="다음 페이지" title="다음 페이지" ${page === total ? "disabled" : ""}>${icon("right")}</button>
  </nav>` : "";
  return { items: items.slice(start, start + size), controls };
}

function bookResults() {
  const books = state.books.filter(book =>
    matchesCategory(book, "library") && includesQuery(book.title, book.author, book.publisher, bookCategory(book)),
  );
  if (sort === "title") books.sort((a, b) => a.title.localeCompare(b.title, "ko"));
  else if (sort === "author") books.sort((a, b) => a.author.localeCompare(b.author, "ko"));
  else books.reverse();
  const page = paginate(books, "library");
  if (!books.length) return `<p class="empty">${query || categoryFilters.library !== "all" ? "조건에 맞는 책이 없어요." : "책을 추가해 첫 독서 기록을 남겨 보세요."}</p>`;
  const layout = state.layout === "rows" ? "rows" : "gallery";
  return `<div class="book-${layout}">${page.items.map(book => {
    const publication = layout === "rows" ? [book.publisher, book.pub?.slice(0, 4)].filter(Boolean).join(" · ") : book.publisher;
    const metadata = [[book.author, ""], [publication, ""], [bookCategory(book), "book-category"]]
      .filter(([value]) => value)
      .map(([value, style]) => `<span class="${style}" title="${html(value)}">${html(value)}</span>`)
      .join('<span class="book-meta-divider" aria-hidden="true">·</span>');
    return `<button type="button" class="book-button" data-action="detail" data-id="${book.id}">
      ${cover(book)}<span class="book-copy"><strong>${html(book.title)}</strong>
        ${metadata ? `<small class="book-meta">${metadata}</small>` : ""}
        ${ratingValues.includes(book.rating) ? `<small class="book-rating-summary">${icon("star")}<span class="visually-hidden">별점 </span>${book.rating}<span class="visually-hidden">점</span></small>` : ""}</span>
      ${layout === "rows" ? icon("right") : ""}
    </button>`;
  }).join("")}</div>${page.controls}`;
}

function updateListResults(page = 1, moveFocus = false) {
  pagedLists[current].page = page;
  const results = main.querySelector("#results");
  results.innerHTML = current === "library" ? bookResults() : quoteResults();
  if (moveFocus) {
    window.scrollTo(0, 0);
    results.focus({ preventScroll: true });
  }
}

function libraryView() {
  return `${searchBox("제목, 저자, 출판사 검색")}
    <div class="list-controls library-controls">
      <div class="catalog-filters">${categoryFilter(state.books, "library")}
        <select id="sort" aria-label="도서 정렬">
        ${[["new","최신순"],["title","제목순"],["author","저자순"]].map(([value, label]) =>
          `<option value="${value}" ${sort === value ? "selected" : ""}>${label}</option>`).join("")}
        </select>
      </div>
      <div class="catalog-display">${pageSizeSelect("library")}
        <div class="view-switch catalog-switch" role="group" aria-label="도서 보기 방식">
          <button type="button" data-action="layout" data-value="covers" aria-label="표지" title="표지 보기" aria-pressed="${state.layout !== "rows"}">${icon("grid")}</button>
          <button type="button" data-action="layout" data-value="rows" aria-label="목록" title="목록 보기" aria-pressed="${state.layout === "rows"}">${icon("list")}</button>
        </div>
      </div>
    </div>
    <div id="results" tabindex="-1">${bookResults()}</div>`;
}

function bookMeta(book) {
  const description = [book.publisher, book.pub?.slice(0, 4), book.pages ? `${book.pages.toLocaleString("ko-KR")}쪽` : ""].filter(Boolean).join(" · ");
  return `<div class="detail-meta">
    ${book.author ? `<p>${html(book.author)}</p>` : ""}${description ? `<p>${html(description)}</p>` : ""}
  </div>`;
}

function quoteCard(quote, showBook) {
  const book = bookById(quote.bookId);
  const location = quote.page ? `${quote.page}쪽` : "";
  return `<article class="quote-card">
    <span class="quote-mark" aria-hidden="true">“</span>
    <blockquote>${html(quote.text)}</blockquote>
    <footer>
      ${showBook && book ? `<button class="plain-button quote-book" type="button" data-action="detail" data-id="${book.id}">${html(book.title)}${location ? ` · ${location}` : ""}</button>` : `<p>${location}</p>`}
      <button class="icon-button" type="button" data-action="edit-quote" data-id="${quote.id}" aria-label="문장 수정">${icon("edit")}</button>
    </footer>
  </article>`;
}

function quoteResults() {
  const quotes = state.quotes.filter(quote => {
    const book = bookById(quote.bookId);
    return matchesCategory(book, "quotes") && includesQuery(quote.text, book?.title, book?.author, bookCategory(book));
  });
  const page = paginate(quotes, "quotes");
  if (!quotes.length) return query || categoryFilters.quotes !== "all" ? '<p class="empty">조건에 맞는 문장이 없어요.</p>' : `<div class="quote-empty">
    ${icon("bookmark")}<h2>아직 저장한 문장이 없어요</h2><p>책을 열어 마음에 남은 문장을 적어 보세요.</p>
    <button class="primary-button" type="button" data-action="go" data-view="library">읽은 책 보기</button>
  </div>`;
  return `<div class="quote-list">${page.items.map(quote => quoteCard(quote, true)).join("")}</div>${page.controls}`;
}

function quotesView() {
  return `${searchBox("문장, 책 제목, 저자로 찾기")}
    ${state.quotes.length ? `<div class="list-controls quote-filters">${categoryFilter(state.quotes.map(quote => bookById(quote.bookId)), "quotes")}${pageSizeSelect("quotes")}</div>` : ""}
    <div id="results" class="quotes-main" tabindex="-1">${quoteResults()}</div>`;
}

function completedBooks() {
  return state.books.filter(book => book.finishedOn || (book.pages > 0 && pagesRead(book) >= book.pages));
}

function monthlyChart(books, year) {
  const months = Array(12).fill(0);
  for (const book of books) {
    if (book.finishedOn?.slice(0, 4) !== year) continue;
    const month = Number(book.finishedOn.slice(5, 7));
    if (month >= 1 && month <= 12) months[month - 1]++;
  }
  const max = Math.max(1, ...months);
  const points = months.map((count, index) => ({ x: 15 + index * 30, y: 104 - count / max * 78, count }));
  return `<svg class="month-plot" viewBox="0 0 360 112" aria-hidden="true">
    <path class="month-grid" d="M0 26H360M0 65H360M0 104H360"/>
    <polyline class="month-line" points="${points.map(({ x, y }) => `${x},${y}`).join(" ")}"/>
    ${points.map(({ x, y, count }) => `<circle class="month-dot" cx="${x}" cy="${y}" r="${count ? 3.6 : 2.2}"/>
      ${count ? `<text class="month-count" x="${x}" y="${y - 9}">${count}</text>` : ""}`).join("")}
  </svg>
  <ol class="month-chart" aria-label="${html(year)}년 월별 완독 권수">
    ${months.map((count, index) => `<li>
      <span class="visually-hidden">${index + 1}월 ${count}권</span>
      <span class="month-name" aria-hidden="true">${index + 1}월</span>
    </li>`).join("")}
  </ol>${months.some(Boolean) ? "" : '<p class="stats-note">이 해의 완독일 기록이 없어요.</p>'}`;
}

function categoryChart(books) {
  if (!books.length) return '<p class="stats-note">첫 완독을 기록하면 카테고리별로 모아 볼 수 있어요.</p>';
  const groups = new Map();
  for (const book of books) {
    const name = bookCategory(book);
    groups.set(name, (groups.get(name) || 0) + 1);
  }
  const sorted = [...groups].sort(([a, first], [b, second]) => second - first || Number(!a) - Number(!b) || a.localeCompare(b, "ko"));
  const max = sorted[0][1];
  return `<ul class="category-chart">
    ${sorted.map(([name, count]) => `<li>
      <div><span>${html(name || "카테고리 미지정")}</span><strong>${count.toLocaleString("ko-KR")}권</strong></div>
      <span class="category-track" aria-hidden="true"><span style="--bar-width:${count / max * 100}%"></span></span>
    </li>`).join("")}
  </ul>`;
}

function statsView() {
  const books = completedBooks();
  const thisYear = todayDate().slice(0, 4);
  const years = [...new Set([thisYear, ...books.flatMap(book => book.finishedOn ? [book.finishedOn.slice(0, 4)] : [])])].sort().reverse();
  if (!years.includes(statsYear)) statsYear = thisYear;
  const undated = books.filter(book => !book.finishedOn).length;
  return `<dl class="stats-totals">
    <div><dt>기록한 책</dt><dd>${state.books.length.toLocaleString("ko-KR")}<span>권</span></dd></div>
    <div><dt>완독한 책</dt><dd>${books.length.toLocaleString("ko-KR")}<span>권</span></dd></div>
  </dl>
  <section class="stats-section" aria-labelledby="monthly-heading">
    <div class="section-top"><h2 id="monthly-heading">월별 완독</h2>
      <select id="stats-year" aria-label="통계 연도">${years.map(year => `<option value="${html(year)}" ${year === statsYear ? "selected" : ""}>${html(year)}년</option>`).join("")}</select>
    </div>
    <div id="monthly-chart">${monthlyChart(books, statsYear)}</div>
    ${undated ? `<p class="stats-note">완독일 미기록 ${undated.toLocaleString("ko-KR")}권</p>` : ""}
  </section>
  <section class="stats-section" aria-labelledby="category-stats-heading">
    <div class="section-top"><h2 id="category-stats-heading">카테고리별 완독</h2></div>
    ${categoryChart(books)}
  </section>
  <footer class="stats-footer">
    <a class="stats-credit" href="https://www.threads.com/@ai_aaabbbccc" target="_blank" rel="noopener" aria-label="Threads @ai_aaabbbccc">@ai_aaabbbccc</a>
  </footer>`;
}

function bookDate(date) {
  return date ? `<time datetime="${html(date)}">${html(date.replaceAll("-", ". "))}</time>` : '<span class="date-unset">미기록</span>';
}

function readingStatus(read, total) {
  return read === total ? "완독했어요" : read > 0 ? "읽는 중" : "읽기 전";
}

function pagesRead(book) {
  return book.readPages ?? book.pages ?? 0;
}

function ratingLabel(rating) {
  return ratingValues.includes(rating) ? `${rating} / 5` : "미평가";
}

function bookRating(book) {
  return `<section class="detail-rating" aria-labelledby="rating-heading">
    <div class="section-top"><h2 id="rating-heading">내 별점</h2>
      <button class="plain-button rating-clear" type="button" data-action="clear-rating" ${ratingValues.includes(book.rating) ? "" : "hidden"}>별점 지우기</button>
    </div>
    <div class="rating-control">
      <fieldset class="rating-stars">
        <legend class="visually-hidden">별점 선택</legend>
        ${ratingValues.map(value => `<label class="rating-star">
          <input type="radio" class="visually-hidden" name="rating" value="${value}" aria-label="${value}점" ${value === book.rating ? "checked" : ""}>
          ${icon("star")}
        </label>`).join("")}
      </fieldset>
      <output class="rating-score">${ratingLabel(book.rating)}</output>
    </div>
  </section>`;
}

function detailView() {
  const book = bookById(selection);
  if (!book) return '<p class="empty">이 책을 찾을 수 없어요.</p>';
  const quotes = state.quotes.filter(quote => quote.bookId === book.id);
  const pages = Number(book.pages) || 0;
  const read = Math.min(pages, Math.max(0, pagesRead(book)));
  const percent = pages ? Math.round(read / pages * 100) : 0;
  const publication = [book.publisher, book.pub?.slice(0, 4), bookCategory(book)].filter(Boolean).join(" · ");
  const facts = [
    ["출간일", book.pub?.replaceAll("-", ". ")], ["쪽수", pages ? `${pages.toLocaleString("ko-KR")}쪽` : ""],
    ["판형", book.w && book.h ? `${book.w}×${book.h} mm` : ""],
  ].filter(([, value]) => value);
  return `<div class="detail-hero">
    ${cover(book)}<div>${publication ? `<p class="detail-publication">${html(publication)}</p>` : ""}
      <h1>${html(book.title)}</h1><p class="detail-author">${html(book.author)}</p></div>
  </div>
  ${facts.length ? `<dl class="detail-facts">${facts.map(([key, value]) => `<div><dt>${key}</dt><dd>${html(value)}</dd></div>`).join("")}</dl>` : ""}
  ${pages ? `<section class="detail-progress" aria-labelledby="progress-heading" data-pages="${pages}">
    <div class="section-top"><h2 id="progress-heading">읽기</h2><span data-progress-status>${readingStatus(read, pages)}</span></div>
    <div class="progress-totals"><strong data-progress-percent>${percent}%</strong><span data-progress-count>${read} / ${pages}쪽</span></div>
    <input class="progress-track" type="range" aria-label="읽은 쪽수 조절" min="0" max="${pages}" value="${read}" style="--progress:${percent}%">
    <label class="progress-page">읽은 쪽 <input type="number" min="0" max="${pages}" value="${read}"></label>
  </section>` : ""}
  <dl class="reading-dates" aria-label="독서 기간">
    <div><dt>읽기 시작</dt><dd data-reading-start>${bookDate(book.startedOn)}</dd></div>
    <div><dt>완독</dt><dd data-reading-finish>${bookDate(book.finishedOn)}</dd></div>
  </dl>
  ${bookRating(book)}
  <section class="detail-quotes" aria-labelledby="detail-quote-heading">
    <div class="section-top"><h2 id="detail-quote-heading">인상적인 문장</h2><span>${quotes.length}개</span></div>
    ${quotes.length ? `<div class="quote-list">${quotes.map(quote => quoteCard(quote, false)).join("")}</div>` : ""}
    <form class="form inline-quote" data-form="quote">
      <input type="hidden" name="bookId" value="${book.id}">
      <textarea name="text" aria-label="새 문장" maxlength="1000" placeholder="새 문장 옮겨 적기" required rows="3"></textarea>
      <div class="form-footer">
        <input name="page" type="number" min="1" max="99999" placeholder="쪽수" aria-label="쪽수">
        <button class="plain-button quote-save" type="submit" disabled>저장 ${icon("check")}</button>
      </div><p class="form-error" role="alert" hidden></p>
    </form>
  </section>`;
}

function render() {
  renderHeader();
  main.dataset.view = current;
  main.innerHTML = {
    shelf: shelfView,
    library: libraryView,
    detail: detailView,
    quotes: quotesView,
    stats: statsView,
  }[current]();
}

function showSheet(title, body, focusSelector = "") {
  if (!sheet.open) sheetOpener = document.activeElement;
  sheetContent.innerHTML = `<div class="sheet-top"><h2 id="sheet-title">${html(title)}</h2>
    <button class="icon-button" type="button" aria-label="닫기" data-action="close" autofocus>${icon("close")}</button></div>
    <div class="sheet-body">${body}</div>`;
  if (!sheet.open) sheet.showModal();
  const focus = sheetContent.querySelector(focusSelector || "[autofocus]");
  focus?.focus({ preventScroll: true });
}

function previewBook(id) {
  const book = bookById(id);
  if (!book) return;
  showSheet(book.title, `<div class="preview-hero">${cover(book)}<div>${bookMeta(book)}
    <div class="detail-actions"><button class="primary-button" type="button" data-action="detail" data-id="${book.id}">책 상세</button></div>
  </div></div>`);
}

function decorationSheet(id, focusSelector = "", tab = "books") {
  const slot = findSlot(id);
  if (!slot) return;
  const setup = slot.configuration;
  const label = cubbyLabel(slot);
  const canPlace = booksForPlacement(slot).length > 0;
  const choices = propCategory === "all" ? decorations : decorations.filter(prop => prop.category === propCategory);
  showSheet(label, `<div class="book-tabs cubby-tabs" role="tablist" aria-label="책장 칸 설정">
    ${[["books", "책"], ["props", "소품"]].map(([value, text]) =>
      `<button id="cubby-tab-${value}" type="button" role="tab" aria-controls="cubby-panel-${value}" aria-selected="${tab === value}" tabindex="${tab === value ? 0 : -1}" data-action="cubby-tab" data-id="${id}" data-value="${value}">${text}</button>`).join("")}
    </div>
    <section id="cubby-panel-books" role="tabpanel" aria-labelledby="cubby-tab-books" ${tab === "books" ? "" : "hidden"}>
    <div class="cubby-summary"><output>책 ${slot.books.length}권</output>
      <button type="button" class="secondary-button" data-action="place-book" data-id="${id}" ${canPlace ? "" : "disabled"}>책 더 꽂기</button></div>
    ${slot.books.length ? `<ul class="cubby-book-list" aria-label="현재 꽂힌 책">${slot.books.map(book =>
      `<li><span>${html(book.title)}</span><button type="button" class="icon-button" aria-label="${html(book.title)} 이 칸에서 빼기" title="이 칸에서 빼기" data-action="unplace-book" data-slot="${id}" data-id="${html(book.id)}">${icon("minus")}</button></li>`).join("")}</ul>` : '<p class="sheet-copy">아직 이 칸에 꽂힌 책이 없어요.</p>'}
    <div class="decoration-segment" role="group" aria-label="책을 꽂는 방향">
      ${["left","right"].map(side => `<button type="button" class="secondary-button" data-action="side" data-id="${id}" data-value="${side}" aria-pressed="${setup.side === side}">책 ${side === "left" ? "왼쪽으로" : "오른쪽으로"} 꽂기</button>`).join("")}
    </div>
    </section>
    <section id="cubby-panel-props" role="tabpanel" aria-labelledby="cubby-tab-props" ${tab === "props" ? "" : "hidden"}>
    <div class="prop-categories view-switch" role="group" aria-label="꾸미기 종류">
      ${Object.entries(propCategories).map(([value, text]) => `<button type="button" data-action="prop-category" data-id="${id}" data-value="${value}" aria-pressed="${propCategory === value}">${text}</button>`).join("")}
    </div>
    <div class="prop-grid" role="group" aria-label="책장 소품">${choices.map(prop => {
      const placed = setup.props.includes(prop.id);
      return `<button type="button" class="prop-choice" data-action="prop" data-id="${id}" data-value="${prop.id}" aria-pressed="${placed}">${propArt(prop)}<span>${prop.label}</span></button>`;
    }).join("")}</div>
    </section>
    <div class="form-footer"><button type="button" class="plain-button" data-action="clear-props" data-id="${id}" ${tab === "props" && setup.props.length ? "" : "hidden"}>소품 비우기</button>
    <button type="button" class="primary-button" data-action="close">완료</button></div>`, focusSelector);
}

function booksForPlacement(slot) {
  if (!slot) return [];
  const space = placementSpace(slot);
  const placed = new Set(slot.books.map(book => book.id));
  return state.books.filter(book => !placed.has(book.id) && bookPitch(book) <= space);
}

function placementSpace(slot) {
  const fixedWidth = slot.books.reduce((width, book) =>
    state.placements?.[book.id] === slot.id ? width + bookPitch(book) : width, 0);
  return slot.space - fixedWidth;
}

function placeBookSheet(id) {
  const slot = findSlot(id);
  if (!booksForPlacement(slot).length) return;
  showSheet("이 칸에 책 꽂기", `<form class="form sheet-form" data-form="place" data-id="${id}">
    <div class="sheet-fields">
      ${bookPicker("옮길 책", null, true)}
      <p class="form-error" role="alert" hidden></p>
    </div>
    <div class="form-footer"><button type="button" class="secondary-button" data-action="decorate" data-id="${id}">돌아가기</button>
    <button type="submit" class="primary-button">이 칸에 꽂기</button></div>
  </form>`, "#book-picker-search");
}

function savePlacement(form) {
  const { id } = form.dataset;
  const bookIds = selectedBookIds(form);
  const slot = findSlot(id);
  if (!slot) return issue(form, "이 칸을 다시 열어 주세요.");
  const available = new Map(booksForPlacement(slot).map(book => [book.id, book]));
  const selected = bookIds.map(bookId => available.get(bookId));
  if (!selected.length || selected.some(book => !book)) return issue(form, "검색 결과에서 옮길 책을 선택해 주세요.");
  let remaining = placementSpace(slot) - selected.reduce((width, book) => width + bookPitch(book), 0);
  if (remaining < 0) return issue(form, "선택한 책을 모두 꽂기에는 자리가 부족해요.");
  if (!storePlacement(slot, selected, remaining)) return;
  render();
  decorationSheet(id);
}

function storePlacement(slot, selected, remaining) {
  const { id } = slot;
  const keep = new Set(selected.map(book => book.id));
  for (const book of slot.books) {
    if (state.placements?.[book.id] === id) keep.add(book.id);
    else if (bookPitch(book) <= remaining) {
      keep.add(book.id);
      remaining -= bookPitch(book);
    }
  }
  return commit(next => {
    next.placements ||= {};
    for (const [bookId, slotId] of Object.entries(next.placements)) {
      if (slotId === id && !keep.has(bookId)) delete next.placements[bookId];
    }
    for (const bookId of keep) next.placements[bookId] = id;
  });
}

function unplaceBook(slotId, id) {
  const slot = findSlot(slotId);
  if (!slot?.books.some(book => book.id === id)) return;
  if (!commit(next => {
    next.placements ||= {};
    next.placements[id] = "off-shelf";
  })) return;
  render();
  decorationSheet(slotId, "#cubby-tab-books");
}

function startShelfDrag(button) {
  const book = bookById(button.dataset.id);
  if (!book) return false;
  const source = button.closest(".cubby").dataset.cubby;
  const targets = new Set(lineup().filter(slot => slot.id !== source && bookPitch(book) <= placementSpace(slot)).map(slot => slot.id));
  shelfDrag = { book, button, source, targets };
  button.dataset.dragging = "";
  return true;
}

function markShelfDrop(x, y) {
  const cubby = document.elementFromPoint(x, y)?.closest("[data-cubby]");
  shelfDrag.highlight?.removeAttribute("data-drop-target");
  shelfDrag.highlight = shelfDrag.targets.has(cubby?.dataset.cubby) ? cubby : null;
  shelfDrag.highlight?.setAttribute("data-drop-target", "");
  return cubby?.dataset.cubby;
}

function endShelfDrag(target = "") {
  if (!shelfDrag) return;
  const { book, button, source, highlight, ghost } = shelfDrag;
  shelfDrag = null;
  button.removeAttribute("data-dragging");
  highlight?.removeAttribute("data-drop-target");
  ghost?.remove();
  if (!target || target === source) return;
  const slot = findSlot(target);
  if (!slot) return;
  const remaining = placementSpace(slot) - bookPitch(book);
  if (remaining < 0) return notify("이 칸에 책이 들어갈 자리가 부족해요.");
  if (storePlacement(slot, [book], remaining)) render();
}

function moveTouchBook(touch) {
  const ghost = shelfDrag.ghost;
  ghost.style.left = `${touch.clientX}px`;
  ghost.style.top = `${touch.clientY}px`;
  const distance = 44;
  if (touch.clientY > window.innerHeight - distance) window.scrollBy(0, 9);
  else if (touch.clientY < distance) window.scrollBy(0, -9);
  return markShelfDrop(touch.clientX, touch.clientY);
}

function clearTouchBook() {
  clearTimeout(touchBook?.timer);
  touchBook = null;
}

main.addEventListener("dragstart", event => {
  const button = event.target.closest(".spine-button");
  if (!button) return;
  if (touchBook || !startShelfDrag(button)) return event.preventDefault();
  event.dataTransfer.setData("text/plain", button.dataset.id);
  event.dataTransfer.effectAllowed = "move";
});

main.addEventListener("dragover", event => {
  if (!shelfDrag) return;
  const target = markShelfDrop(event.clientX, event.clientY);
  if (!target || target === shelfDrag.source) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = shelfDrag.targets.has(target) ? "move" : "none";
});

main.addEventListener("drop", event => {
  if (!shelfDrag) return;
  event.preventDefault();
  endShelfDrag(markShelfDrop(event.clientX, event.clientY));
});

main.addEventListener("dragend", () => endShelfDrag());

main.addEventListener("touchstart", event => {
  const button = event.target.closest(".spine-button");
  if (!button || event.touches.length !== 1) return;
  const touch = event.touches[0];
  clearTouchBook();
  touchBook = { x: touch.clientX, y: touch.clientY, timer: setTimeout(() => {
    if (!button.isConnected || !startShelfDrag(button)) return;
    const bounds = button.getBoundingClientRect();
    const ghost = button.cloneNode(true);
    ghost.classList.add("spine-drag-preview");
    ghost.removeAttribute("data-action");
    ghost.removeAttribute("data-dragging");
    ghost.setAttribute("aria-hidden", "true");
    ghost.tabIndex = -1;
    ghost.style.width = `${bounds.width}px`;
    ghost.style.height = `${bounds.height}px`;
    shelfDrag.ghost = ghost;
    document.body.append(ghost);
    moveTouchBook(touch);
  }, 250) };
}, { passive: true });

main.addEventListener("touchmove", event => {
  if (!touchBook) return;
  const touch = event.touches[0];
  if (!shelfDrag?.ghost) {
    if (event.touches.length > 1 || Math.hypot(touch.clientX - touchBook.x, touch.clientY - touchBook.y) > 8) clearTouchBook();
    return;
  }
  event.preventDefault();
  moveTouchBook(touch);
}, { passive: false });

main.addEventListener("touchend", event => {
  if (!touchBook) return;
  clearTouchBook();
  if (!shelfDrag?.ghost) return;
  event.preventDefault();
  const { clientX, clientY } = event.changedTouches[0];
  endShelfDrag(markShelfDrop(clientX, clientY));
}, { passive: false });

main.addEventListener("touchcancel", () => {
  clearTouchBook();
  if (shelfDrag?.ghost) endShelfDrag();
});

function editShelfSettings() {
  const currentLevels = shelfLevelCount();
  showSheet("책장 설정", `<form class="form shelf-settings" data-form="shelf-settings">
    <fieldset class="shelf-level-field">
      <legend>책장 단수</legend>
      <div class="shelf-level-options">
        ${shelfLevels.map(levels => `<label><input class="visually-hidden" type="radio" name="levels" value="${levels}" ${levels === currentLevels ? "checked" : ""}><span>${levels}단</span></label>`).join("")}
      </div>
    </fieldset>
    <label class="shelf-quote-setting">
      <span>저장한 문장 표시</span>
      <input class="visually-hidden" type="checkbox" role="switch" name="showQuote" ${state.showShelfQuote !== false ? "checked" : ""}>
      <span class="switch-track" aria-hidden="true"></span>
    </label>
    <p class="form-error" role="alert" hidden></p>
    <div class="form-footer"><button class="primary-button" type="submit">저장</button></div>
  </form>`);
}

function todayDate() {
  const today = new Date();
  return [today.getFullYear(), today.getMonth() + 1, today.getDate()].map(part => String(part).padStart(2, "0")).join("-");
}

function bookImageField(name, label) {
  return `<label class="book-image-field"><span>${label} <span class="optional">(선택)</span></span>
    <span class="book-image-picker">
      <input name="${name}" type="file" accept="image/jpeg,image/png,image/webp,image/avif">
      <span class="book-image-caption" aria-hidden="true">${icon("photo")}<span>사진 고르기</span></span>
    </span>
  </label>`;
}

function editBook(id) {
  const book = bookById(id);
  const mode = book ? "manual" : "search";
  showSheet(book ? "책 정보 수정" : "책 추가", `<form class="form sheet-form" data-form="book" data-id="${book?.id || ""}">
    <div class="book-tabs" role="tablist" aria-label="책 추가 방법">
      ${[["search","찾기"], ["manual","직접 입력"]].map(([value, label]) =>
        `<button id="book-tab-${value}" type="button" role="tab" aria-controls="book-panel-${value}" aria-selected="${mode === value}" tabindex="${mode === value ? 0 : -1}" data-action="book-mode" data-value="${value}">${label}</button>`).join("")}
    </div>
    <div class="sheet-fields">
    <div class="book-panel" id="book-panel-search" role="tabpanel" aria-labelledby="book-tab-search" ${mode === "search" ? "" : "hidden"}>
    <label for="aladin-item"><span>${localCatalogServer ? "알라딘에서 책 찾기" : "책 찾기"} <span class="optional">(선택)</span></span></label>
    <div class="import-row"><div class="sheet-search-field">${icon("search")}<input id="aladin-item" type="search" aria-describedby="book-search-help" placeholder="${localCatalogServer ? "책 제목 또는 상품 링크" : "책 제목 검색"}" value="${localCatalogServer ? html(book?.aladin) : ""}"></div>
      <button class="secondary-button" type="button" data-action="import">찾기</button></div>
    <p class="field-hint" id="book-search-help">검색이 되지 않는다면 메뉴 &gt; 이 미니앱 신뢰하기 를 눌러주세요</p>
    <p class="field-hint" id="import-feedback" role="status"></p>
    <div id="lookup-results" class="lookup-results book-rows" hidden></div>
    </div>
    <div class="book-panel" id="book-panel-manual" role="tabpanel" aria-labelledby="book-tab-manual" ${mode === "manual" ? "" : "hidden"}>
    <input type="hidden" name="aladin" value="${html(book?.aladin)}">
    <p class="field-hint" id="import-confirmation" role="status" hidden></p>
    <label>책 제목<input name="title" required maxlength="120" value="${html(book?.title)}"></label>
    <div class="form-row">
      <label>저자<input name="author" maxlength="100" value="${html(book?.author)}"></label>
      <label>출판사<input name="publisher" maxlength="80" value="${html(book?.publisher)}"></label>
    </div>
    <div class="form-row book-category-row">
      <label><span>카테고리 <span class="optional">(선택)</span></span><input name="category" list="book-categories" maxlength="40" placeholder="예: 소설" value="${html(bookCategory(book))}"></label>
      <label>전체 쪽수<input name="pages" type="number" min="1" max="99999" value="${book?.pages || ""}"></label>
    </div>
    <datalist id="book-categories">${categoryNames(state.books).map(name => `<option value="${html(name)}"></option>`).join("")}</datalist>
    <div class="sheet-field-group" role="group" aria-labelledby="reading-period-label">
      <p class="sheet-field-heading" id="reading-period-label">독서 기간</p>
      <div class="form-row reading-date-fields">
        <label>읽기 시작일<input name="startedOn" type="date" value="${html(book ? book.startedOn : todayDate())}"></label>
        <label>완독일<input name="finishedOn" type="date" value="${html(book?.finishedOn)}"></label>
      </div>
    </div>
    <div class="form-row">
      ${bookImageField("cover", "앞표지 사진")}
      ${bookImageField("spine", "책등 사진")}
    </div>
    <p class="form-error" role="alert" hidden></p>
    </div>
    </div>
    <div class="form-footer" data-book-footer ${mode === "search" ? "hidden" : ""}>
      ${book ? `<button class="plain-button danger" type="button" data-action="confirm-book" data-id="${book.id}">책 삭제</button>` : ""}
      <button class="primary-button" type="submit">${book ? "저장" : "책장에 추가"} ${icon(book ? "check" : "plus")}</button>
    </div>
  </form>`);
}

function switchBookMode(form, mode) {
  form.querySelectorAll("[role=tab][data-action=book-mode]").forEach(tab => {
    const active = tab.dataset.value === mode;
    tab.setAttribute("aria-selected", active);
    tab.tabIndex = active ? 0 : -1;
    form.querySelector(`#${tab.getAttribute("aria-controls")}`).hidden = !active;
    if (active) tab.focus({ preventScroll: true });
  });
  form.querySelector("[data-book-footer]").hidden = mode !== "manual";
  form.querySelector(".sheet-fields").scrollTop = 0;
}

function editQuote(id, bookId) {
  const quote = state.quotes.find(item => item.id === id);
  const book = bookById(quote?.bookId || bookId);
  if (!state.books.length && !book) {
    showSheet("문장 추가", `<p class="sheet-copy">문장을 남길 책을 먼저 추가해 주세요.</p>
      <div class="form-footer"><button class="primary-button" type="button" data-action="edit-book">책 추가</button></div>`);
    return;
  }
  showSheet(quote ? "문장 수정" : "문장 추가", `<form class="form sheet-form" data-form="quote" data-id="${quote?.id || ""}">
    <div class="sheet-fields quote-fields">
    ${bookPicker("책", book)}
    <label><span id="quote-label">문장</span><textarea name="text" aria-labelledby="quote-label" required rows="4" maxlength="1000" placeholder="기억하고 싶은 문장을 적어 보세요.">${html(quote?.text)}</textarea></label>
    <label class="quote-page-field"><span>쪽수 <span class="optional">(선택)</span></span><input name="page" type="number" min="1" max="99999" value="${quote?.page || ""}"></label>
    <p class="form-error" role="alert" hidden></p>
    </div>
    <div class="form-footer">${quote ? `<button class="plain-button danger" type="button" data-action="confirm-quote" data-id="${quote.id}">문장 삭제</button>` : ""}
      <button class="primary-button" type="submit">저장 ${icon("check")}</button></div>
  </form>`);
}

function bookPicker(label, book, multiple = false) {
  return `<div class="book-picker">
    <label for="book-picker-search">${label}</label>
    <div class="sheet-search-field">${icon("search")}<input id="book-picker-search" type="search" role="combobox" aria-autocomplete="list" aria-controls="book-picker-results" aria-expanded="false" placeholder="책 제목이나 저자 검색" autocomplete="off" value="${html(book?.title)}"></div>
    ${multiple ? `<output class="field-hint" id="placement-count">0권 선택</output>
      <ul id="placement-books" class="placement-books" aria-label="선택한 책" hidden></ul>`
    : `<input type="hidden" name="bookId" value="${html(book?.id)}">`}
    <div id="book-picker-results" class="book-picker-results" role="listbox" aria-label="추천 도서" ${multiple ? 'aria-multiselectable="true"' : ""} hidden></div>
    <p id="book-picker-no-results" class="field-hint" role="status" hidden>검색에 맞는 책이 없어요.</p>
  </div>`;
}

function selectedBookIds(form) {
  return [...new Set(new FormData(form).getAll("bookId").filter(Boolean))];
}

function toggleBookPickerResults(input, open) {
  input.setAttribute("aria-expanded", String(open));
  input.removeAttribute("aria-activedescendant");
  input.form.querySelector("#book-picker-results").hidden = !open;
  input.form.querySelector("#book-picker-no-results").hidden = true;
}

function suggestBooks(input) {
  const query = input.value.trim().toLocaleLowerCase("ko");
  const form = input.form;
  const candidates = form.dataset.form === "place" ? booksForPlacement(findSlot(form.dataset.id)) : state.books;
  const books = candidates.slice().reverse().filter(book =>
    [book.title, book.author, book.publisher].some(text => text?.toLocaleLowerCase("ko").includes(query))
  );
  if (query) {
    books.sort((first, second) => Number(second.title.toLocaleLowerCase("ko").startsWith(query))
      - Number(first.title.toLocaleLowerCase("ko").startsWith(query)));
  }
  const list = form.querySelector("#book-picker-results");
  const selected = selectedBookIds(form);
  list.innerHTML = books.slice(0, 8).map(book => `<button type="button" role="option" tabindex="-1" id="book-option-${html(book.id)}"
    aria-selected="${selected.includes(book.id)}" data-action="pick-book" data-id="${html(book.id)}">
    <strong>${html(book.title)}</strong><small>${html([book.author, book.publisher].filter(Boolean).join(" · "))}</small>
  </button>`).join("");
  toggleBookPickerResults(input, books.length > 0);
  form.querySelector("#book-picker-no-results").hidden = books.length > 0;
}

function togglePlacementBook(input, book) {
  const form = input.form;
  const selected = selectedBookIds(form);
  const removing = selected.includes(book.id);
  const ids = removing ? selected.filter(id => id !== book.id) : [...selected, book.id];
  if (!removing) {
    const slot = findSlot(form.dataset.id);
    const width = ids.reduce((total, id) => total + bookPitch(bookById(id)), 0);
    if (!slot || width > placementSpace(slot)) return issue(form, "선택한 책을 모두 꽂기에는 자리가 부족해요.");
  }
  const list = form.querySelector("#placement-books");
  list.innerHTML = ids.map(id => {
    const title = html(bookById(id)?.title);
    return `<li><input type="hidden" name="bookId" value="${html(id)}"><button type="button" data-action="pick-book" data-id="${html(id)}" aria-label="${title} 선택 해제"><span>${title}</span>${icon("close")}</button></li>`;
  }).join("");
  list.hidden = !ids.length;
  form.querySelector("#placement-count").value = `${ids.length}권 선택`;
  issue(form, "");
  if (!removing) input.value = "";
  input.focus({ preventScroll: true });
  suggestBooks(input);
}

function pickBook(id) {
  const book = bookById(id);
  const input = sheet.querySelector("#book-picker-search");
  if (!book || !input) return;
  if (input.form.dataset.form === "place") {
    togglePlacementBook(input, book);
    return;
  }
  input.value = book.title;
  input.form.elements.bookId.value = id;
  toggleBookPickerResults(input, false);
  const next = input.form.elements.text || input.form.querySelector('[type="submit"]');
  next.focus({ preventScroll: true });
}

function handleBookPickerKeys(event) {
  const input = event.target;
  const { key } = event;
  if (event.isComposing) return;
  if (key === "Escape" && input.getAttribute("aria-expanded") === "true") {
    event.preventDefault();
    toggleBookPickerResults(input, false);
    return;
  }
  if (!["ArrowDown", "ArrowUp", "Enter"].includes(key)) return;
  if (input.getAttribute("aria-expanded") !== "true") {
    if (key === "Enter") return;
    suggestBooks(input);
  }
  const options = [...input.form.querySelectorAll("#book-picker-results [role=option]")];
  if (!options.length) return;
  event.preventDefault();
  const active = options.findIndex(option => option.id === input.getAttribute("aria-activedescendant"));
  if (key === "Enter") {
    pickBook(options[Math.max(0, active)].dataset.id);
    return;
  }
  const next = key === "ArrowDown" ? (active + 1) % options.length : (active > 0 ? active - 1 : options.length - 1);
  input.setAttribute("aria-activedescendant", options[next].id);
  const multiple = input.form.dataset.form === "place";
  options.forEach((option, index) => {
    option.toggleAttribute("data-active", index === next);
    if (!multiple) option.setAttribute("aria-selected", String(index === next));
  });
  options[next].scrollIntoView({ block: "nearest" });
}

function askDelete(kind, id) {
  const book = kind === "book";
  showSheet(book ? "책을 지울까요?" : "문장을 지울까요?", `<p class="sheet-copy">${book ? "이 책에 연결된 문장도 함께 지워져요." : "저장한 문장에서 이 문장을 지워요."}</p>
    <div class="form-footer"><button class="secondary-button" type="button" data-action="close">취소</button>
    <button class="primary-button" type="button" data-action="delete-${kind}" data-id="${id}">삭제</button></div>`);
}

function issue(form, message) {
  const error = form.querySelector(".form-error");
  error.textContent = message;
  error.hidden = !message;
}

function aladinNumber(value) {
  if (/^[1-9]\d{0,10}$/.test(value)) return value;
  try {
    const url = new URL(value);
    if (!["aladin.co.kr", "www.aladin.co.kr", "m.aladin.co.kr", "mall.aladin.co.kr"].includes(url.hostname)) return "";
    return [...url.searchParams].find(([key]) => key.toLowerCase() === "itemid")?.[1] || "";
  } catch { return ""; }
}

async function publicBookSearch(title) {
  const query = title.toLocaleLowerCase("ko");
  const catalog = bookCatalog.filter(book => book.title.toLocaleLowerCase("ko").includes(query));
  if (catalog.length) return catalog.slice(0, 8);
  const parameters = new URLSearchParams({
    title, limit: "8", fields: "key,title,author_name,publisher,cover_i,first_publish_year,number_of_pages_median",
  });
  const response = await fetch(`https://openlibrary.org/search.json?${parameters}`, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error("Open Library search unavailable");
  const { docs } = await response.json();
  return docs.map((book, index) => ({
    id: `lookup-${index}`, title: book.title, author: book.author_name?.join(", ") || "", publisher: book.publisher?.[0] || "",
    pub: String(book.first_publish_year || ""), pages: book.number_of_pages_median || 0,
    cover: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : "", spine: "", aladin: "",
  }));
}

async function importBook(button, item = "") {
  const form = button.closest("form");
  const value = form.querySelector("#aladin-item").value.trim();
  const feedback = form.querySelector("#import-feedback");
  const results = form.querySelector("#lookup-results");
  if (form.importing) return;
  const number = item || aladinNumber(value);
  if (!number && (!value || value.startsWith("https://") || value.startsWith("http://"))) {
    feedback.textContent = "책 제목이나 올바른 알라딘 상품 링크를 입력해 주세요.";
    return;
  }
  form.importing = true;
  button.disabled = true;
  form.querySelector('[type="submit"]').disabled = true;
  results.hidden = true;
  feedback.textContent = number ? "책 정보를 가져오는 중이에요." : "제목으로 책을 찾는 중이에요.";
  try {
    let payload;
    if (localCatalogServer) {
      const url = number ? `/api/book?item=${encodeURIComponent(number)}` : `/api/search?title=${encodeURIComponent(value)}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error();
      payload = await response.json();
    } else if (number) {
      payload = form.publicResults?.find(book => book.id === number)
        || bookCatalog.find(book => aladinNumber(book.aladin) === number);
    } else {
      payload = await publicBookSearch(value);
      form.publicResults = payload;
    }
    if (!form.isConnected || !sheet.open) return;
    if (!number) {
      feedback.textContent = payload.length ? "목록에서 읽은 판본을 고르세요." : "검색 결과가 없어요. 제목을 바꾸거나 직접 입력해 주세요.";
      results.innerHTML = payload.map(book => `<button type="button" class="book-button" data-action="import-result" data-id="${html(book.id)}">
        ${book.cover ? `<img src="${html(book.cover)}" alt="">` : "<span></span>"}
        <span class="book-copy"><strong>${html(book.title)}</strong><small>${html(book.edition || [book.author, book.publisher].filter(Boolean).join(" · "))}</small></span>${icon("right")}
      </button>`).join("");
      results.hidden = !payload.length;
      return;
    }
    const book = payload;
    if (!book?.title) throw new Error();
    form.importedBook = book;
    for (const field of ["title", "author", "publisher", "pages", "aladin"]) {
      form.elements.namedItem(field).value = book[field] || "";
    }
    const confirmation = form.querySelector("#import-confirmation");
    confirmation.textContent = book.spine ? "책 정보와 실제 책등을 가져왔어요." : "책 정보를 가져왔어요. 책등 사진을 직접 넣을 수 있어요.";
    confirmation.hidden = false;
    feedback.textContent = "다른 책을 검색할 수 있어요.";
    switchBookMode(form, "manual");
  } catch {
    feedback.textContent = "책을 불러오지 못했어요. 잠시 뒤 다시 찾거나 직접 입력해 주세요.";
    if (item) results.hidden = false;
  } finally {
    form.importing = false;
    button.disabled = false;
    form.querySelector('[type="submit"]').disabled = false;
  }
}

async function uploadedImage(file) {
  if (!file?.size) return null;
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 360 / bitmap.width, 600 / bitmap.height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return { src: canvas.toDataURL("image/webp", .87), ratio: bitmap.width / bitmap.height };
  } finally {
    bitmap.close();
  }
}

function naturalRatio(src) {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth / image.naturalHeight);
    image.onerror = () => resolve(0);
    image.src = src;
  });
}

function newId() { return globalThis.crypto.randomUUID(); }

async function saveBook(form) {
  const values = new FormData(form);
  const title = values.get("title").trim();
  if (!title) return issue(form, "책 제목을 입력해 주세요.");
  const startedOn = values.get("startedOn");
  const finishedOn = values.get("finishedOn");
  if (startedOn && finishedOn && finishedOn < startedOn) return issue(form, "완독일은 읽기 시작일과 같거나 뒤여야 해요.");
  const [coverFile, spineFile] = await Promise.all(["cover", "spine"].map(field => uploadedImage(values.get(field))));
  const imported = form.importedBook;
  const ratio = spineFile?.ratio || (imported?.spine ? await naturalRatio(imported.spine) : 0);
  if (!form.isConnected || !sheet.open) return;
  const id = form.dataset.id || newId();
  const existing = bookById(id);
  const pages = Number(values.get("pages")) || 0;
  let readPages = existing?.readPages;
  if (finishedOn && (finishedOn !== existing?.finishedOn || pages !== existing?.pages)) readPages = pages;
  else if (!existing) readPages = 0;
  else if (typeof readPages === "number" && pages) readPages = Math.min(pages, readPages);
  const spineColors = [["#465d58","#fff4df"],["#aa654f","#fff2e3"],["#514457","#fff3e6"],["#e6c487","#342b20"]];
  const [spineColor, spineInk] = spineColors[state.books.length % spineColors.length];
  const book = {
    ...existing,
    id, title, author: values.get("author").trim(), publisher: values.get("publisher").trim(),
    pages, readPages, startedOn, finishedOn, category: values.get("category").trim(),
    pub: imported?.pub || existing?.pub || "",
    cover: coverFile?.src || imported?.cover || existing?.cover || "",
    spine: spineFile?.src || (imported ? imported.spine : existing?.spine) || "",
    spineRatio: ratio || existing?.spineRatio || .18,
    spineColor: existing?.spineColor || spineColor,
    spineInk: existing?.spineInk || spineInk,
    aladin: values.get("aladin"),
    shortTitle: existing?.title === title ? existing.shortTitle : "",
  };
  if (!commit(next => {
    const books = bookCollection(next, id);
    const index = books.findIndex(item => item.id === id);
    if (index === -1) books.push(book);
    else books[index] = book;
  })) return;
  sheet.close();
  render();
  notify(existing ? "책 정보를 저장했어요." : "책장에 꽂았어요.");
}

function saveQuote(form) {
  const values = new FormData(form);
  const quote = { id: form.dataset.id || newId(), bookId: values.get("bookId"), text: values.get("text").trim(), page: Number(values.get("page")) || 0 };
  if (!quote.text) return issue(form, "문장을 입력해 주세요.");
  if (!bookById(quote.bookId)) return issue(form, "검색 결과에서 문장을 남길 책을 선택해 주세요.");
  if (!commit(next => {
    if (next.quotes.some(item => item.id === quote.id)) next.quotes = next.quotes.map(item => item.id === quote.id ? quote : item);
    else next.quotes.unshift(quote);
  })) return;
  if (sheet.open) sheet.close();
  render();
  notify("문장을 저장했어요.");
}

function showProgress(section, value) {
  const total = Number(section.dataset.pages);
  const read = Math.min(total, Math.max(0, Math.round(Number(value) || 0)));
  const percent = Math.round(read / total * 100);
  const range = section.querySelector('[type="range"]');
  range.value = read;
  range.style.setProperty("--progress", `${percent}%`);
  section.querySelector('[type="number"]').value = read;
  section.querySelector("[data-progress-status]").textContent = readingStatus(read, total);
  section.querySelector("[data-progress-percent]").textContent = `${percent}%`;
  section.querySelector("[data-progress-count]").textContent = `${read} / ${total}쪽`;
  return read;
}

function saveProgress(section, value) {
  const readPages = showProgress(section, value);
  const date = todayDate();
  if (!commit(next => {
    const book = bookCollection(next, selection).find(item => item.id === selection);
    if (!book) return;
    const previous = pagesRead(book);
    const startedOn = book.startedOn || (previous === 0 && readPages > 0 && !book.finishedOn ? date : "");
    const newlyFinished = previous < book.pages && readPages === book.pages && (!startedOn || startedOn <= date);
    book.readPages = readPages;
    book.startedOn = startedOn;
    book.finishedOn = book.finishedOn || (newlyFinished ? date : "");
  })) {
    const book = bookById(selection);
    showProgress(section, pagesRead(book));
    return;
  }
  const book = bookById(selection);
  main.querySelector("[data-reading-start]").innerHTML = bookDate(book.startedOn);
  main.querySelector("[data-reading-finish]").innerHTML = bookDate(book.finishedOn);
}

function saveRating(rating) {
  if (!bookById(selection) || (rating !== 0 && !ratingValues.includes(rating))) return;
  const saved = commit(next => {
    const book = bookCollection(next, selection).find(item => item.id === selection);
    if (book) {
      if (rating) book.rating = rating;
      else delete book.rating;
    }
  });
  const section = main.querySelector(".detail-rating");
  const currentRating = bookById(selection)?.rating;
  section.querySelectorAll('input[name="rating"]').forEach(input => {
    input.checked = Number(input.value) === currentRating;
  });
  section.querySelector(".rating-score").value = ratingLabel(currentRating);
  section.querySelector(".rating-clear").hidden = !ratingValues.includes(currentRating);
  if (saved && rating === 0) section.querySelector('input[name="rating"]').focus({ preventScroll: true });
}

function updateDecoration(id, action, value) {
  const scrollTop = sheet.querySelector(".prop-grid")?.scrollTop || 0;
  const index = Number(id.split("-")[1]);
  const before = setupFor(id, index);
  const props = action === "clear-props" ? [] : action === "prop"
    ? before.props.includes(value) ? [] : [value]
    : before.props;
  if (!commit(next => {
    next.arrangement ||= {};
    next.arrangement[id] = { props, side: action === "side" ? value : before.side };
  })) return;
  render();
  const selector = value ? `[data-action="${action}"][data-value="${value}"]` : "";
  decorationSheet(id, selector, action === "side" ? "books" : "props");
  const grid = sheet.querySelector(".prop-grid");
  if (grid) grid.scrollTop = scrollTop;
}

document.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  const { action, id, view, value } = button?.dataset || {};
  if (menuOpen && action !== "menu" && action !== "go") {
    menuOpen = false;
    heading.querySelector(".menu")?.setAttribute("hidden", "");
    heading.querySelector(".menu-trigger")?.setAttribute("aria-expanded", "false");
  }
  switch (action) {
    case "menu": {
      menuOpen = !menuOpen;
      heading.querySelector(".menu").hidden = !menuOpen;
      button.setAttribute("aria-expanded", menuOpen);
      break;
    }
    case "go": navigate(view); break;
    case "back": navigate(detailReturn); break;
    case "list-page": updateListResults(Number(value), true); break;
    case "layout":
      if (commit(next => { next.layout = value; })) {
        render();
        main.querySelector(`[data-action="layout"][data-value="${value}"]`).focus();
      }
      break;
    case "preview-book": previewBook(id); break;
    case "detail":
      if (sheet.open) sheet.close();
      navigate("detail", id);
      break;
    case "edit-book": editBook(id); break;
    case "clear-rating": saveRating(0); break;
    case "book-mode": switchBookMode(button.closest("form"), value); break;
    case "import": importBook(button); break;
    case "import-result": importBook(button, id); break;
    case "new-quote": editQuote("", id); break;
    case "edit-quote": editQuote(id); break;
    case "pick-book": pickBook(id); break;
    case "decorate": decorationSheet(id); break;
    case "cubby-tab": decorationSheet(id, `#cubby-tab-${value}`, value); break;
    case "unplace-book": unplaceBook(button.dataset.slot, id); break;
    case "prop-category":
      propCategory = value;
      decorationSheet(id, `[data-action="prop-category"][data-value="${value}"]`, "props");
      break;
    case "place-book": placeBookSheet(id); break;
    case "shelf-settings": editShelfSettings(); break;
    case "prop":
    case "side":
    case "clear-props": updateDecoration(id, action, value); break;
    case "confirm-book": askDelete("book", id); break;
    case "confirm-quote": askDelete("quote", id); break;
    case "delete-book":
      if (commit(next => {
        const books = bookCollection(next, id);
        const index = books.findIndex(book => book.id === id);
        if (index !== -1) books.splice(index, 1);
        next.quotes = next.quotes.filter(quote => quote.bookId !== id);
        if (next.placements) delete next.placements[id];
      })) { sheet.close(); navigate("library"); notify("책을 지웠어요."); }
      break;
    case "delete-quote":
      if (commit(next => { next.quotes = next.quotes.filter(quote => quote.id !== id); })) {
        sheet.close(); render(); notify("문장을 지웠어요.");
      }
      break;
    case "close": sheet.close(); break;
  }
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !menuOpen) return;
  menuOpen = false;
  heading.querySelector(".menu").hidden = true;
  const trigger = heading.querySelector(".menu-trigger");
  trigger.setAttribute("aria-expanded", "false");
  trigger.focus();
});

main.addEventListener("input", event => {
  if (event.target.matches(".inline-quote textarea")) {
    event.target.form.querySelector(".quote-save").disabled = !event.target.value.trim();
    return;
  }
  if (event.target.matches(".progress-track")) {
    showProgress(event.target.closest(".detail-progress"), event.target.value);
    return;
  }
  if (!event.target.matches("[data-search]")) return;
  query = event.target.value;
  pagedLists[current].query = query;
  updateListResults();
});

main.addEventListener("change", event => {
  if (event.target.matches("[data-category-filter]")) {
    categoryFilters[current] = event.target.value;
    updateListResults();
    return;
  }
  if (event.target.matches("[data-list-page]")) {
    updateListResults(Number(event.target.value), true);
    return;
  }
  if (event.target.matches("[data-page-size]")) {
    const size = Number(event.target.value);
    if (pageSizes.includes(size) && commit(next => {
      next.pageSizes = { ...next.pageSizes, [current]: size };
    })) updateListResults();
    else event.target.value = pageSize(current);
    return;
  }
  if (event.target.id === "stats-year") {
    statsYear = event.target.value;
    main.querySelector("#monthly-chart").innerHTML = monthlyChart(completedBooks(), statsYear);
    return;
  }
  if (event.target.matches('.rating-stars input[name="rating"]')) {
    saveRating(Number(event.target.value));
    return;
  }
  const progress = event.target.closest(".detail-progress");
  if (progress) {
    saveProgress(progress, event.target.value);
    return;
  }
  if (event.target.id !== "sort") return;
  sort = event.target.value;
  updateListResults();
});

main.addEventListener("submit", event => {
  if (!event.target.matches(".inline-quote")) return;
  event.preventDefault();
  saveQuote(event.target);
});

sheet.addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.target;
  const submit = form.querySelector('[type="submit"]');
  if (submit.disabled) return;
  submit.disabled = true;
  issue(form, "");
  try {
    switch (form.dataset.form) {
      case "book": await saveBook(form); break;
      case "quote": saveQuote(form); break;
      case "place": savePlacement(form); break;
      case "shelf-settings": {
        const levels = Number(form.elements.levels.value);
        if (shelfLevels.includes(levels) && commit(next => {
          next.levels = levels;
          next.showShelfQuote = form.elements.showQuote.checked;
        })) sheet.close();
        break;
      }
    }
  } catch {
    issue(form, "사진을 읽을 수 없어요. 다른 이미지로 다시 시도해 주세요.");
  } finally {
    submit.disabled = false;
  }
});

sheet.addEventListener("focusin", event => {
  if (event.target.id === "book-picker-search") suggestBooks(event.target);
});

sheet.addEventListener("focusout", event => {
  if (event.target.id === "book-picker-search" && event.relatedTarget && event.relatedTarget !== sheet
    && !event.target.closest(".book-picker").contains(event.relatedTarget)) {
    toggleBookPickerResults(event.target, false);
  }
});

sheet.addEventListener("input", event => {
  if (event.target.id === "book-picker-search") {
    if (event.target.form.dataset.form !== "place") event.target.form.elements.bookId.value = "";
    suggestBooks(event.target);
  }
});

sheet.addEventListener("change", event => {
  if (event.target.form?.dataset.form === "shelf-settings") {
    if (event.target.name === "levels") main.innerHTML = shelfView(Number(event.target.value));
    if (event.target.name === "showQuote") renderShelfQuote(event.target.checked);
    return;
  }
  if (!event.target.matches('.book-image-picker input[type="file"]')) return;
  const filename = event.target.files[0]?.name;
  const caption = event.target.nextElementSibling.querySelector("span");
  caption.textContent = filename || "사진 고르기";
  caption.title = filename || "";
});

sheet.addEventListener("keydown", event => {
  if (event.target.id === "book-picker-search") {
    handleBookPickerKeys(event);
    return;
  }
  const tab = event.target.closest('[role="tab"][data-action="book-mode"]');
  if (tab && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    switchBookMode(tab.closest("form"), tab.dataset.value === "search" ? "manual" : "search");
    return;
  }
  const cubbyTab = event.target.closest('[role="tab"][data-action="cubby-tab"]');
  if (cubbyTab && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    const value = cubbyTab.dataset.value === "books" ? "props" : "books";
    decorationSheet(cubbyTab.dataset.id, `#cubby-tab-${value}`, value);
    return;
  }
  if (event.target.id !== "aladin-item" || event.key !== "Enter" || event.isComposing) return;
  event.preventDefault();
  importBook(sheet.querySelector('[data-action="import"]'));
});

sheet.addEventListener("click", event => {
  const bookSearch = sheet.querySelector('#book-picker-search[aria-expanded="true"]');
  if (bookSearch && !event.target.closest(".book-picker")) toggleBookPickerResults(bookSearch, false);
  if (event.target !== sheet) return;
  const bounds = sheet.getBoundingClientRect();
  if (event.clientY < bounds.top || event.clientY > bounds.bottom || event.clientX < bounds.left || event.clientX > bounds.right) sheet.close();
});

sheet.addEventListener("close", () => {
  if (sheet.open) return;
  if (current === "shelf" && sheet.querySelector('form[data-form="shelf-settings"]')) {
    main.innerHTML = shelfView();
    renderShelfQuote();
  }
  sheetContent.replaceChildren();
  if (sheetOpener?.isConnected && !sheetOpener.closest("[hidden]")) sheetOpener.focus({ preventScroll: true });
  else if (sheetOpener?.matches('[data-action="shelf-settings"]')) heading.querySelector(".menu-trigger")?.focus({ preventScroll: true });
  else main.focus({ preventScroll: true });
});

document.addEventListener("error", event => {
  const image = event.target;
  if (image.matches?.(".book-cover img")) image.hidden = true;
  if (image.matches?.(".spine-graphic")) {
    image.hidden = true;
    image.closest(".spine-button").removeAttribute("data-illustrated");
  }
}, true);

window.addEventListener("storage", event => {
  if (event.key !== key) return;
  state = getState();
  render();
});
render();
