# Plan: Masterise Homes — Property Project Detail Page

## Context
The Masterise Homes landing page (`src/App.tsx`) is a single-page scrolling site. Its project
cards have a "Khám phá →" button that is currently **inert** (no `onClick`, goes nowhere). We need
a dedicated, responsive **project detail page** that opens when a user clicks "Khám phá", so buyers
can evaluate available units and submit a qualified consultation request — without leaving the
premium champagne/bronze/espresso aesthetic of the existing site.

Note on palette: the feature brief mentions "emerald green and champagne gold", but the actual
existing landing page uses the **champagne → bronze → espresso** token system (`src/index.css`).
Per the brief's core instruction ("preserving the … visual style of the existing landing page"), we
**preserve the real existing tokens** — no emerald is introduced.

## Approach (decisions)
- **Navigation: lifted view-state in `App` + a tiny `NavContext`, NO router.** The site has no
  existing routes and only needs two views (landing ↔ detail); installing `react-router-dom` is not
  justified. `App` becomes stateful and conditionally renders either the existing landing tree or
  the detail page. A small context (`useNav()` → `{ goToProject(slug), goHome() }`) avoids
  prop-drilling through `ProjectsForYou`. Add cheap browser-back + shareable URLs via
  `history.pushState`/`popstate` and a `?du-an=<slug>` query param (zero new deps).
- **File organization mirrors the existing idiom** (App.tsx already holds many components in one
  file): the whole detail page + its subsections live in **one new `src/ProjectDetailPage.tsx`**;
  the rich sample data + types live in **one new `src/lib/project-detail.ts`**. No `components/project/`
  sprawl.
- **Project identity:** add `id`/`slug` to the `Project` type (it currently has none). Detail data
  is a keyed `Record<slug, ProjectDetail>` with `getProjectDetail(slug)` that falls back to a DEFAULT
  detail whose hero fields (name/location/price/image) are overridden from the matching `Project` —
  so every card opens a coherent page while only the hero projects need fully authored data.
- **Reuse** existing primitives: `Reveal` (`@/components/Reveal`), `Pill` (export it from App.tsx or
  re-declare a local one in the detail file), design tokens, the `StickyCTA` pattern, section layout
  (`mx-auto max-w-[1240px] px-6 py-20 md:px-10 md:py-28`), fluid hero type (`text-[38px] … md:text-[64px]`).

## Files to change / create

### 1. `src/lib/site.ts` (MODIFY)
- Add `id: string` and `slug: string` to the `Project` type.
- Add `id`/`slug` (slugified name) to every `RECOMMENDED` and `CATALOGUE` entry.
- Export the currently-private `u(id,w,h)` Unsplash helper (needed by detail data), or add the new
  interior/floorplan image keys the detail page needs to the existing `IMG` object.

### 2. `src/lib/project-detail.ts` (NEW) — data + types
Types and a `PROJECT_DETAILS: Record<string, ProjectDetail>` keyed by slug, plus
`getProjectDetail(slug): ProjectDetail` (keyed lookup with Project-derived fallback) and a small
`vnd(n)` formatter ("9,8 tỷ" / "980 triệu").
```ts
type Unit = { code; tower; type; bedrooms; area /*m²*/; price /*VND*/; direction; view; floor;
              status: "available" | "hold" | "sold" };
type Amenity = { icon: string; label: string; desc: string };
type Milestone = { date /*"05/2026"*/; title; status: "done"|"in-progress"|"upcoming"; desc; image };
type ProjectDetail = { slug; overview; developer; handover; location; landArea; totalUnits;
                       towers: string[]; priceFrom: number; heroImages: string[];
                       tourFrames: string[]; amenities: Amenity[]; timeline: Milestone[];
                       units: Unit[] /* ~24 for realistic filtering */ };
```
Author realistic Vietnamese data for the 3 `RECOMMENDED` projects (towers "Tòa Lumière 1/2",
unit types "Điển hình/Căn góc/Duplex/Penthouse", views "View sông Sài Gòn/nội khu/thành phố",
directions "Đông Nam" …, prices in VND, handover "Quý IV/2027", developer "Masterise Homes").

### 3. `src/ProjectDetailPage.tsx` (NEW) — the page + all its sections in one file
Exports `default function ProjectDetailPage({ slug, onBack })`. Resolves
`detail = getProjectDetail(slug)`. Runs a scroll-to-top effect on mount. Composes (each wrapped in
`Reveal`):
1. **DetailHeader** — logo (→ `goHome`), "← Về trang chủ" back link, primary "Nhận bảng giá" CTA
   (scrolls to consult form). Reuses the fixed/blur-on-scroll pattern from `Header`.
2. **DetailHero** — project name (fluid `text-[38px]…md:text-[64px]`), location, "Giá từ {priceFrom}",
   "Nhận bảng giá" CTA, hero image with gradient overlay + key-fact chips (handover, totalUnits, landArea).
3. **OverviewAmenities** — overview paragraph + key-facts row + amenities grid (icon + label + desc).
4. **Tour360** — simulated drag-to-rotate 360° tour over `detail.tourFrames` using Pointer Events
   (mouse + touch, no dep); "Kéo để xoay 360°" hint, frame preloading to avoid flicker, loading shimmer.
5. **ProgressTimeline** — monthly milestones (image + date + status chip Hoàn thành/Đang thi công/Sắp tới + desc).
6. **InventoryTable** — filter bar + results with **loading/empty/error/ready** states (see below).
7. **AgentDirectory** — agent cards (photo, name, title, verified ★ rating, deals) with "Gọi" (`tel:`)
   + "Zalo" (`https://zalo.me/…`) buttons. Extend `AGENTS` with `phone`/`zalo` (in project-detail.ts).
8. **ConsultForm** — name / phone / preferred unit / contact time with validation +
   loading/success/error (see below).
9. **UnitModal** — controlled by InventoryTable; fixed overlay + `rounded-2xl` panel (see below).
10. **DetailStickyCTA** — mobile-only (`lg:hidden`) sticky pill after `scrollY>500`: "Gọi ngay" (`tel:`)
    + "Nhận bảng giá" (scroll to form). Clones `StickyCTA`.

#### Stateful behaviour
- **InventoryTable:** filters = `{ tower, unitType, bedrooms, areaBucket, priceBucket, status }`;
  discrete facets reuse `Pill`, ranges use `rounded-xl` `<select>`; "Xóa bộ lọc" reset. On mount and
  on any filter change: set `loading` → `setTimeout(~450ms)` → client-side filter `detail.units`
  inside try/catch → `ready` | `empty` | `error`. States: skeleton pulse rows (loading); "Không có
  căn phù hợp bộ lọc" + reset (empty); "Không tải được bảng hàng" + "Thử lại" (error); responsive
  results (real `<table>` on md+, stacked cards on mobile) with status chips
  (available=bronze, hold=champagne, sold=muted/strikethrough) and a "Xem chi tiết" action per row.
- **UnitModal:** `selectedUnit` state in InventoryTable; renders when non-null. `bg-ink/60 backdrop-blur`
  overlay, `rounded-2xl bg-cream` panel with all unit fields + image + price + CTAs ("Nhận bảng giá"
  → form, "Liên hệ chuyên viên"). Close on X / backdrop / Escape; lock body scroll while open;
  `role="dialog"` `aria-modal`, focus close button on open.
- **ConsultForm:** validate on submit + blur — name non-empty, phone `/^(0|\+84)\d{9}$/`, contact
  time required; inline errors; submit disabled while invalid. On submit: `submitting` (spinner) →
  `setTimeout` → `success` (confirmation card, replaces form) or `error` (message + retained values +
  retry). No backend.
- **Tour360:** `frame`/`dragging`/`startX`/`startFrame`; `onPointerDown/Move/Up` + `setPointerCapture`
  map drag distance to frame delta (modulo wrap); render active frame, preload others; loading shimmer
  until decoded.

### 4. `src/App.tsx` (MODIFY)
- **`App` (lines 784-802):** add `route` state (`{view:"home"} | {view:"project"; slug}`); create +
  provide `NavContext` with `goToProject(slug)` (setRoute + `window.scrollTo(0,0)` + `pushState`) and
  `goHome()`; parse `?du-an=` on first mount; add `popstate` listener; conditionally render existing
  landing tree vs `<ProjectDetailPage slug={route.slug} onBack={goHome} />`.
- **`ProjectCard` "Khám phá" button (lines 275-281):** add `onClick={() => useNav().goToProject(p.slug)}`.
- Export `Pill` (or the detail file re-declares its own minimal copy) for reuse.
- **Optional:** repoint `ProjectDiscovery` catalogue cards (lines 495-592) from `#convert` to
  `goToProject(slug)` for consistency.

## Verification
1. `npx tsc --noEmit` — new files type-check; the `Project` id/slug change compiles across `site.ts` consumers.
2. Dev server (already running): click "Khám phá" on each recommended card → detail page opens,
   scrolls to top, hero reflects the clicked project; landing page remains intact via back link and
   browser Back; refreshing a `?du-an=<slug>` URL restores the detail view.
3. Inventory: toggle each filter → loading skeleton → results; impossible filter combo → empty state;
   trigger error branch → error + "Thử lại" recovers.
4. UnitModal: open from a row; Escape/backdrop/X close; body scroll locked while open.
5. ConsultForm: empty submit → validation errors; bad phone → error; valid → submitting → success.
6. Tour360: drag rotates frames on desktop (mouse) and mobile (touch) without flicker.
7. Responsive audit at 375 / 768 / 1280px: table collapses to cards, mobile sticky CTA shows, header
   CTA visible on lg.
8. Confirm no emerald/green introduced and no new dependency added to `package.json`.
