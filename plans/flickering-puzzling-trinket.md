# Plan: Restructure Masterise Homepage & Project Detail (mobile-first)

## Context
The user wants both pages re-architected around a new information order and interaction model —
closer to Airbnb/Shopee listing-detail logic — while **keeping the existing design language
intact**: champagne→bronze→espresso tokens (`src/index.css`), Playfair Display + Manrope,
`rounded-2xl` cards, Unsplash imagery, and the current card visual style. Only **structure +
interaction** change, per the user's constraint: "Giữ nguyên design language, typography, màu sắc,
hình ảnh và phong cách card; chỉ thay đổi cấu trúc và interaction."

Current homepage (`src/App.tsx`) leads with a hero banner + intent form, a homepage 360° teaser
(`Spin360`), a Shopee-style project grid (`ProjectDiscovery`), an agents section (`StarClub`),
social masonry (`SocialFeed`), a project carousel (`ProjectsForYou`), and a conversion form. The
detail page (`src/ProjectDetailPage.tsx`) currently: header → banner hero → overview/amenities →
360° → CtaBand → timeline → CtaBand → inventory → agents → form, with no gallery, no social, no
3D tour, and no footer.

### Decided defaults (adjust at review)
- **Loyalty section = membership tiers** (Silver / Gold / Diamond), each with a short perk list.
- **CTA density**: honor "không lặp lại CTA quá nhiều" — remove the two mid-page `CtaBand`s and the
  extra Overview/Timeline buttons added in prior turns. Keep only: main-info CTA, agent contact,
  the form, and the sticky bar.
- **Price "Từ xx triệu/m²"**: add authored `pricePerSqm` to each `Project`; on detail derive the
  "từ" figure as `min(unit.price / unit.area)` across `d.units`.
- **Price-growth chart**: custom inline SVG (no chart lib in `package.json`); follow the `dataviz`
  skill for palette/marks. 4 points (2023–2026) authored in `site.ts`.
- **No instructional microcopy** (kéo/vuốt/chạm…) anywhere; keep numeric counters only.

## Shared refactors (do first)
Extract inline pieces from `App.tsx` into reusable components (the detail page reuses social + footer):
- `src/components/SocialProof.tsx` — the masonry video grid (type-filter chips + varied aspect
  ratios) currently inside `SocialFeed`. Reads `SOCIAL` from `src/lib/site.ts`. Prop `compact?`.
- `src/components/Footer.tsx` — move the existing `Footer` out of `App.tsx`; import in both pages.
- `src/components/StickyContactCTA.tsx` — one sticky bar: **"Gọi tư vấn"** (`tel:`) + **"Để lại
  thông tin"** (scroll to form). Replaces homepage `StickyCTA` and `DetailStickyCTA`; takes a
  `formId` prop ("convert" | "consult"); appears after `scrollY>500`. Remove the `bg-emerald-500`
  dot — use bronze/champagne.

## Data — `src/lib/site.ts`
- Add `pricePerSqm: string` (e.g. `"Từ 125 triệu/m²"`) to `Project` + every RECOMMENDED/CATALOGUE entry.
- `export const PRICE_GROWTH = [{ year, pct }]` — 4 points (2023–2026) for the chart.
- `export const LOYALTY_TIERS = [{ tier, tagline, perks: string[] }]` — Silver/Gold/Diamond.

## Homepage — `src/App.tsx` (new order)
Tree: `Header → CollectionCarousel → SocialProof → HeritageBrand → LoyaltyProgram → Conversion →
Footer → StickyContactCTA`.
- **Remove** `Hero`, `Spin360`, `ProjectDiscovery`, `StarClub`, `ProjectsForYou`, and the dead
  `WhyBuyNow` from the tree (delete now-unused functions). No hero banner, no 360° on home.
- **CollectionCarousel** ("Khám phá bộ sưu tập dự án"): rework the existing `ProjectsForYou` snap
  scroller (~line 382) over `ALL_PROJECTS` into a **large, center-focused** carousel (peeking
  neighbors, e.g. `w-[86%] sm:w-[64%] lg:w-[46%]`, `snap-center`). Each card reuses `ProjectCard`
  visual, showing image, name, location, `pricePerSqm`, and single CTA **"Khám phá dự án"** →
  `nav.goToProject(slug)`. Keep the shadow-clip fix (generous `pb`, negative `mb`).
- **SocialProof**: `<SocialProof />` — placed before living-space/brand content per "social proof
  phải xuất hiện trước phần trải nghiệm không gian sống".
- **HeritageBrand** ("Di sản và uy tín"): reuse `WhyMasterise` stats and **add the price-growth
  chart** (inline SVG from `PRICE_GROWTH`, `dataviz` palette) in place of the static image column.
- **LoyaltyProgram** (new): 3 tier cards from `LOYALTY_TIERS` in the existing card style.
- **Conversion**: keep form section (id `convert`); single submit CTA.

## Detail page — `src/ProjectDetailPage.tsx` (new order)
Tree: `DetailHeader → Gallery → MainInfo → Tour360(per-unit) → Overview(collapsible) → SocialProof
→ RoomTour3D → Amenities(collapsible) → ProgressTimeline → InventoryTable → AgentDirectory →
ConsultForm → Footer → StickyContactCTA`.
- **Remove** `DetailHero` (banner) and both `CtaBand` usages + the `CtaBand` component. Move key CTA
  into `MainInfo`.
- **Gallery** (new, top): swipeable track over `[d.heroImage, ...d.gallery]` using the pointer-drag/
  snap technique already in `Tour360`; **image counter** `n/total` overlay. No hint text.
- **MainInfo** (new): name, location, price "Từ {min triệu/m²}"; one primary CTA "Đăng ký tư vấn".
- **Tour360 (per-unit)**: add a unit selector (chips from a representative subset of `d.units`),
  label **only `"{bedrooms} PN · {area} m²"`**; swap the frame set per selected unit (deterministic
  mapping over existing frames). Remove the "↔ Kéo để xoay 360°" hint; keep `frame/total` counter.
- **Overview** (split from `OverviewAmenities`): always show **Vị trí + Thời gian bàn giao**; other
  facts (chủ đầu tư, tổng số căn, overview paragraph) behind a collapse/expand toggle.
- **SocialProof**: `<SocialProof compact />` — same component as homepage.
- **RoomTour3D** (new): CTA **"Trải nghiệm mô hình 3D"** opening a fixed overlay simulating a 3D
  model viewer of the **selected unit** (drag-rotate frames + wireframe/HUD styling + unit label;
  Escape/backdrop close, body-scroll lock like `UnitModal`). No instruction text.
- **Amenities** ("Tiện ích và không gian sống"): keep icon+label+desc, add an image per item (reuse
  `IMG.*`), show first ~4 with collapse/expand toggle.
- **ProgressTimeline**: keep scroller + auto-focus latest; **remove** the "Kéo ngang…" hint and the
  two CTA buttons added earlier.
- **InventoryTable**: change price display to **"{triệu/m²}"** (`price/area`) in desktop table +
  mobile cards; keep filters/collapse/states. Update `UnitModal` price line similarly.
- **AgentDirectory**, **ConsultForm**: keep; ConsultForm stays the single late-page form.
- **Footer**: add `<Footer />` (shared) — detail page currently has none.
- **StickyContactCTA**: shared bar (`formId="consult"`).

## Interaction / craft rules applied
- Mobile-first, one-hand: swipeable carousels/gallery; sticky bar at thumb reach; targets ≥44px.
- Tight vertical rhythm: keep tuned mobile paddings (`py-8/py-10` mobile, `md:py-12/py-20`); apply
  same scale to new sections.
- No swipe/drag/tap microcopy; counters allowed. Single sticky CTA + few conversion-point CTAs.

## Files
- `src/lib/site.ts` — `pricePerSqm`, `PRICE_GROWTH`, `LOYALTY_TIERS`, Project type.
- `src/components/SocialProof.tsx`, `Footer.tsx`, `StickyContactCTA.tsx` — new shared components.
- `src/App.tsx` — new homepage tree + CollectionCarousel + HeritageBrand chart + LoyaltyProgram; drop dead sections.
- `src/ProjectDetailPage.tsx` — new order + Gallery, MainInfo, per-unit Tour360, collapsible
  Overview/Amenities, RoomTour3D, per-m² inventory, shared Footer/Sticky.
- Invoke the `dataviz` skill before building the price-growth chart.

## Verification
1. `npx tsc --noEmit` (filter `npm notice`) — clean.
2. `figma make verify-bootstrap` — `{"state":"success"…}`.
3. Manual at **375px first**:
   - Home order: carousel → social → heritage(+chart) → loyalty → form → footer; no hero banner /
     no home 360°; carousel centers active card; cards show `triệu/m²` + "Khám phá dự án" → detail.
   - Detail order matches spec; gallery swipes with working counter; 360° changes per unit and labels
     show only "PN · diện tích"; overview & amenities collapse/expand; "Trải nghiệm mô hình 3D" opens
     the simulated viewer for the selected unit and closes via Escape/backdrop; inventory prices read
     "triệu/m²"; footer present.
   - Sticky bar shows "Gọi tư vấn" + "Để lại thông tin" and scrolls to the form on both pages.
   - No swipe/drag/tap instruction text; spacing tight; no emerald/green; no new dependency.
