# Plan: Property Project Detail Page — Masterise Homes

## Goal
Add an ADDITIONAL responsive project detail page that opens when a user clicks "Khám phá" on a
`ProjectCard`. Preserve the existing single-page landing fully. Reuse existing tokens
(champagne / bronze / espresso — NOT emerald), `Reveal`, `Pill`, `IMG`/`u`, StickyCTA pattern.

---

## (a) Navigation / State Approach — RECOMMENDED: lifted view state in `App` (no router)

**Decision: do NOT install react-router.** The site is one file, has no existing routes, and only
needs two views (landing + detail). A lightweight lifted-state view switch is simpler, ships zero
new deps, and matches the codebase's "local useState per section" idiom. (react-router would add a
dependency, a `<BrowserRouter>` wrapper, and route config for a 2-view app — not justified. If deep
linking / shareable URLs / browser-back were hard requirements we would reconsider; they are not
stated, and we can still get browser-back cheaply via `history.pushState` + `popstate` — see below.)

### State shape (in `App`)
```ts
// App becomes stateful
const [route, setRoute] = useState<{ view: "home" } | { view: "project"; slug: string }>({ view: "home" });
```

### Wiring (exact file changes in App.tsx)
1. **`App` (lines 784-802)** — convert to hold `route` state and conditionally render:
   - `route.view === "home"` -> existing tree (`Header` + `main`{Hero..Conversion} + `Footer` + `StickyCTA`).
   - `route.view === "project"` -> `<ProjectDetailPage slug={route.slug} onBack={goHome} />`.
   - Pass a `navigate` callback DOWN. Cleanest without prop-drilling through many sections: create a
     tiny `NavContext` (React context) in App.tsx exporting `useNav()` returning
     `{ goToProject(slug), goHome() }`. Only `ProjectCard` and the detail page consume it, so a
     context avoids threading props through `ProjectsForYou`.
   - Alternative (no context): pass `onExplore` prop `ProjectsForYou -> ProjectCard`. Acceptable;
     context is cleaner since `ProjectDiscovery` cards may later navigate too. **Recommend context.**

2. **`ProjectCard` (lines 275-281)** — the inert `<button type="button">` "Khám phá →" gets
   `onClick={() => nav.goToProject(p.slug)}` (via `useNav()`). Because tilt/hover transforms live on
   the card, keep it a button (not an anchor) to avoid nested-interactive issues.

3. **Scroll-to-top on navigate** — inside `goToProject`/`goHome`, call
   `window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })` right after `setRoute`.
   Also run it in a `useEffect([route])` in `App` to guarantee reset even on browser-back.

4. **Back-to-home** — `ProjectDetailPage` header shows a "← Về trang chủ" link calling `onBack`
   (== `goHome`). Also make the detail page's own logo link call `goHome`.

5. **Browser back button (cheap, optional but recommended)** — in `goToProject`,
   `history.pushState({ slug }, "", `?du-an=${slug}`)`; in `App` add a `popstate` listener that reads
   `event.state` (or the query param) and sets `route` accordingly. On first mount, parse
   `location.search` so a refresh on a project URL restores the detail view. This gives shareable
   URLs + working back button with ZERO new dependencies. If we want to keep it maximally simple,
   omit this and rely purely on the in-app back link — call this out as a follow-up.

### Header on detail page
Reuse a slimmed variant. Simplest: render the existing `Header` (its nav anchors like `#projects`
won't resolve on the detail view — acceptable) OR add a small `DetailHeader` with logo (goHome) +
"← Về trang chủ" + primary "Nhận bảng giá" CTA. **Recommend a dedicated `DetailHeader`** so the
back affordance is obvious and anchor links don't dangle.

---

## (b) New Files & Component Trees

### File organization (RECOMMEND creating `src/pages/` + `src/lib/project-detail.ts`)
```
src/
  App.tsx                      (MODIFY: route state, NavContext, ProjectCard onClick)
  pages/
    ProjectDetailPage.tsx      (NEW: page shell + section composition)
  components/
    project/                   (NEW: detail-only subcomponents)
      DetailHeader.tsx
      DetailHero.tsx
      OverviewAmenities.tsx
      Tour360.tsx
      ProgressTimeline.tsx
      InventoryTable.tsx       (includes filters + row -> UnitModal)
      UnitModal.tsx
      AgentDirectory.tsx
      ConsultForm.tsx
      DetailStickyCTA.tsx
  lib/
    site.ts                    (MODIFY: add `slug` + `id` to Project type & arrays)
    project-detail.ts          (NEW: rich detail dataset + types)
    format.ts                  (OPTIONAL NEW: shared vnd()/area formatters)
```
Rationale: keeping detail subcomponents out of the 803-line App.tsx keeps that file readable and
matches the one-off nature of the page. Small teams could instead put everything in a single
`src/pages/ProjectDetailPage.tsx`; splitting is preferred for the 9 required sections.

### Component tree
```
ProjectDetailPage (slug)
  ├─ resolves detail = getProjectDetail(slug); project = findProject(slug)
  ├─ DetailHeader (onBack, onCTA -> scroll to ConsultForm)
  ├─ DetailHero            (name, location, priceFrom, "Nhận bảng giá" CTA, hero image)
  ├─ OverviewAmenities     (overview text, key facts, amenities grid)
  ├─ Tour360               (drag-to-rotate simulated panorama)
  ├─ ProgressTimeline      (monthly milestones w/ image + status)
  ├─ InventoryTable        (filter bar + table + loading/empty/error) -> opens UnitModal
  ├─ AgentDirectory        (agent cards, Call + Zalo)
  ├─ ConsultForm           (name/phone/unit/time + validation/loading/success/error)
  ├─ UnitModal             (portal-ish fixed overlay; controlled by InventoryTable state)
  └─ DetailStickyCTA       (mobile sticky "Nhận bảng giá" / "Gọi ngay")
```
All sections wrapped in `Reveal` for scroll fade-in, consistent with landing.

---

## (c) Data Model Additions

### 1. Extend `Project` in `src/lib/site.ts`
Add a stable identifier so a clicked card maps to detail data.
```ts
export type Project = {
  id: string;          // NEW  e.g. "lumiere-ocean-crest"
  slug: string;        // NEW  URL-safe; = id here
  name: string; collection: string; location: string; tagline: string;
  price: string; status: string; match: number; image: string;
};
```
Add `id`/`slug` to each RECOMMENDED + CATALOGUE entry (slugify the name).

### 2. Decision: per-project detail record vs single shared dataset
**Recommend a keyed detail dataset (`Record<slug, ProjectDetail>`)** with a graceful fallback:
`getProjectDetail(slug)` returns the specific record if present, else a DEFAULT detail whose hero
fields (name/location/price/image) are overridden from the matching `Project`. This lets us author
rich data for the 3 hero projects now while every card still opens a coherent page (adapts hero to
the clicked project) — capturing the upside of both options without authoring 7 full datasets.

### 3. `src/lib/project-detail.ts` shapes (realistic Vietnamese sample data)
```ts
export type Unit = {
  code: string;        // "L1-A-2508"
  tower: string;       // "Tòa Lumière 1"
  type: string;        // "Căn góc" | "Điển hình" | "Duplex" | "Penthouse"
  bedrooms: number;    // 1 | 2 | 3 | 4
  area: number;        // m² e.g. 78.5
  price: number;       // VND, e.g. 9_800_000_000
  direction: string;   // "Đông Nam"
  view: string;        // "View sông Sài Gòn" | "View nội khu" | "View thành phố"
  floor: number;       // 25
  status: "available" | "hold" | "sold"; // Còn hàng / Đang giữ chỗ / Đã bán
};

export type Amenity = { icon: string; label: string; desc: string };
// e.g. { icon:"pool", label:"Hồ bơi vô cực", desc:"Hồ bơi tràn bờ tầng 8, dài 50m" }

export type Milestone = {
  date: string;        // "05/2026"
  title: string;       // "Cất nóc tòa Lumière 1"
  status: "done" | "in-progress" | "upcoming"; // Hoàn thành / Đang thi công / Sắp tới
  desc: string;
  image: string;       // IMG.towerA etc
};

export type ProjectDetail = {
  slug: string;
  overview: string;        // 2-3 câu giới thiệu
  developer: string;       // "Masterise Homes"
  handover: string;        // "Quý IV/2027"
  location: string;        // full address
  landArea: string;        // "6.2 ha"
  totalUnits: number;      // 1200
  towers: string[];        // ["Tòa Lumière 1","Tòa Lumière 2"]
  priceFrom: number;       // 9_800_000_000
  heroImages: string[];    // used by hero + fed to Tour360
  tourFrames: string[];    // 6-8 IMG interior URLs for 360 simulation
  amenities: Amenity[];    // ~8
  timeline: Milestone[];   // ~5-6
  units: Unit[];           // ~20-30 for realistic filtering
};

export const PROJECT_DETAILS: Record<string, ProjectDetail> = { /* keyed by slug */ };
export function getProjectDetail(slug: string): ProjectDetail { /* keyed or default-from-Project */ }
```
Sample unit rows (illustrative):
`{ code:"L1-A-2508", tower:"Tòa Lumière 1", type:"Căn góc", bedrooms:2, area:78.5, price:9_800_000_000, direction:"Đông Nam", view:"View sông Sài Gòn", floor:25, status:"available" }`

Add `format.ts` helper `vnd(n)` -> "9,8 tỷ" / "980 triệu" for consistent price display, and reuse
`u()` — since `u` is module-private in site.ts, either export `u` from site.ts or add new image keys
to the existing `IMG` object (recommend exporting a couple of new IMG keys / exporting `u`).

---

## (d) Stateful UI Behaviour

### InventoryTable (filters + loading/empty/error)
- Local state: `filters` (tower, unitType, bedrooms, areaRange, priceRange, status), `status`
  ("loading" | "ready" | "empty" | "error"), `rows`.
- Simulate async: on mount + on filter change, set `loading`, then `setTimeout(~500ms)` filter the
  `detail.units` array client-side and set result. Wrap in try/catch to allow an `error` state; add
  a deterministic "Thử lại" (retry) button that re-runs the load. (Optionally trigger the error
  branch when a debug flag/param set, so the error UI is demonstrable.)
- **Filters UI:** reuse `Pill` for discrete facets (bedrooms 1/2/3/4, status Còn hàng/Giữ chỗ/Đã bán,
  tower). Use range `<select>`s (rounded-xl) for area & price buckets (e.g. "< 70m²", "70–90m²",
  "> 90m²"; "< 8 tỷ", "8–12 tỷ", "> 12 tỷ"). "Xóa bộ lọc" reset pill.
- **States:**
  - loading -> skeleton rows (animate-pulse bg-sand blocks) matching column layout.
  - empty -> centered message "Không có căn phù hợp bộ lọc" + reset button.
  - error -> "Không tải được bảng hàng" + "Thử lại".
  - ready -> responsive table: real `<table>` on md+, stacked cards on mobile. Each row/card has a
    "Xem chi tiết" action opening `UnitModal`. Status shown as colored chip (available=bronze,
    hold=champagne, sold=muted/strikethrough).

### UnitModal
- Lifted state in InventoryTable: `selectedUnit: Unit | null`. Modal renders when non-null.
- Fixed overlay `bg-ink/60 backdrop-blur`, panel `rounded-2xl bg-cream`. Shows all unit fields,
  a floorplan/interior image, price (vnd), and CTAs ("Nhận bảng giá" -> scroll to form,
  "Liên hệ chuyên viên"). Close on backdrop click, X button, and `Escape` (keydown effect).
  Lock body scroll while open (`document.body.style.overflow="hidden"` in effect, restore on close).
  Focus-trap-lite: focus the close button on open; `role="dialog"` `aria-modal`.

### ConsultForm (validation/loading/success/error)
- Fields: `name`, `phone`, `preferredUnit` (select of towers/types or free text), `contactTime`
  (select: "Trong hôm nay" / "Sáng mai" / "Chiều mai" / "Cuối tuần").
- Validation (on submit + on blur): name non-empty; phone matches VN pattern
  `/^(0|\+84)\d{9}$/`; contactTime required. Show inline error text under fields (text-red-ish but
  use a token-friendly warning color, e.g. bronze-deep/`#b4442e`-style — keep within palette
  spirit). Disable submit while invalid.
- Submit: set `status="submitting"` (spinner + disabled button), simulate `setTimeout`, then
  `success` (replace form with confirmation card "Cảm ơn bạn, chuyên viên sẽ liên hệ...") or `error`
  ("Gửi thất bại, vui lòng thử lại" + retained field values + retry). No real backend.

### Tour360 (simulated drag-to-rotate)
- State: `frame` (index into `detail.tourFrames`), `dragging`, `startX`, `startFrame`.
- Pointer events (`onPointerDown/Move/Up`, `setPointerCapture`): map horizontal drag distance to
  frame delta (`Math.round(dx / stepPx)`, wrap with modulo). Render only the active frame `<img>`
  (preload all via hidden `<link rel=prefetch>` or offscreen imgs to avoid fl-flicker).
- Affordances: "Kéo để xoay 360°" hint overlay, a drag cursor, optional prev/next buttons and a
  progress dot row. Touch + mouse supported via Pointer Events (no dep). `aria-label` describing it.
- Loading: show first frame with a subtle shimmer until images decode (`onLoad` counter).

### DetailStickyCTA
- Clone StickyCTA pattern (App.tsx 756-780): fixed bottom pill appearing after `scrollY>500`.
  Two actions on mobile: "Gọi ngay" (`tel:`) + "Nhận bảng giá" (scroll to ConsultForm). Hidden on
  lg+ where the header CTA is always visible (`lg:hidden`).

### AgentDirectory
- Reuse `AGENTS` data (extend with `phone` + `zalo` fields, or add to detail). Cards with photo,
  name, title, `rating` (star + verified badge), `deals`. Two buttons: "Gọi" (`tel:`) primary
  espresso, "Zalo" (`https://zalo.me/<phone>`) secondary outline. Reuse card `rounded-2xl` styling.

---

## Visual / responsive rules (honor existing system)
- Fluid hero heading like existing Hero: `text-[38px] ... md:text-[64px]` (clamp acceptable).
- Cards `rounded-2xl`, inputs/selects `rounded-xl`, pills/CTAs `rounded-full`.
- Primary CTA `bg-espresso text-cream hover:bg-bronze-deep`. Section padding mirrors landing
  (`mx-auto max-w-[1240px] px-6 py-20 md:px-10 md:py-28`).
- Fonts: `font-display` for headings + prices, `font-sans` for body/labels/table.
- ONLY existing tokens (champagne / champagne-light / bronze / bronze-deep / espresso / ink / cream /
  sand / line). NO emerald.

---

## (e) Verification Steps (read-only / manual; no state changes here)
1. `npm run build` (or `tsc --noEmit`) — type-check new files, Project type change compiles across
   site.ts consumers.
2. Run dev server; click "Khám phá" on each RECOMMENDED card -> detail page opens, scrolls to top,
   hero reflects the clicked project.
3. Back link + browser back (if pushState implemented) return to landing at top; landing intact.
4. Inventory: toggle each filter -> loading skeleton -> results; force empty (impossible filter
   combo) -> empty state; trigger error branch -> error + retry works.
5. Open UnitModal from a row: Escape/backdrop/X close, body scroll locked while open.
6. ConsultForm: submit empty -> validation errors; bad phone -> error; valid -> submitting ->
   success; simulate error -> retry.
7. Tour360: drag on desktop (mouse) and mobile (touch) rotates frames without flicker.
8. Responsive audit at 375px / 768px / 1280px: table collapses to cards, sticky mobile CTA shows,
   header CTA visible on lg.
9. Confirm no emerald introduced (grep for emerald/green) and no new deps in package.json.

---

## Exact insertion points in App.tsx
- **Lines 784-802 (`App`)**: add route state + NavContext provider + conditional render of
  `ProjectDetailPage`; add scroll-to-top effect + optional popstate listener.
- **Lines 275-281 (`ProjectCard` "Khám phá" button)**: add `onClick` -> `useNav().goToProject(p.slug)`.
- **Lines 204 / 288-305 (`ProjectCard` / `ProjectsForYou`)**: consume NavContext (no prop change if
  context used).
- **`src/lib/site.ts` (type at 18-27; arrays 30-69)**: add `id`/`slug` fields.
- **Optionally lines 495-628 (`ProjectDiscovery`)**: repoint catalogue cards from `#convert` to
  `goToProject(slug)` for consistency (optional enhancement).

## Critical Files for Implementation
- /workspaces/default/code/src/App.tsx
- /workspaces/default/code/src/lib/site.ts
- /workspaces/default/code/src/lib/project-detail.ts   (new)
- /workspaces/default/code/src/pages/ProjectDetailPage.tsx  (new)
- /workspaces/default/code/src/components/project/InventoryTable.tsx  (new)
