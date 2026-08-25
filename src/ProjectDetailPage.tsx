import { useEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { Reveal } from "./components/Reveal";
import { AGENTS } from "./lib/site";
import {
  getProjectDetail,
  vnd,
  STATUS_LABEL,
  MILESTONE_LABEL,
  type Unit,
  type UnitStatus,
} from "./lib/project-detail";

/* ---------------------------------------------------------------- shared bits */

function Pill({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition-all duration-300 ${
        active
          ? "border-transparent bg-espresso text-cream shadow-[0_8px_24px_-12px_rgba(43,35,26,0.7)]"
          : "border-line bg-cream/60 text-espresso/70 hover:border-bronze hover:text-espresso"
      }`}
    >
      {children}
    </button>
  );
}

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
const scrollToForm = () => scrollTo("consult");
const scrollToInventory = () => scrollTo("inventory");

/* ----------------------------------------------------------- conversion band */

function CtaBand({
  eyebrow,
  title,
  sub,
  primary,
  onPrimary,
  secondary,
  onSecondary,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  primary: string;
  onPrimary: () => void;
  secondary?: string;
  onSecondary?: () => void;
}) {
  return (
    <section className="mx-auto max-w-[1240px] px-6 md:px-10">
      <Reveal>
        <div className="flex flex-col items-start gap-6 overflow-hidden rounded-2xl bg-espresso px-6 py-8 text-cream md:flex-row md:items-center md:justify-between md:px-10 md:py-10">
          <div className="max-w-2xl">
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-champagne">{eyebrow}</p>
            <h3 className="mt-2 font-display text-2xl font-light leading-[1.15] md:text-3xl">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/70">{sub}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              onClick={onPrimary}
              className="rounded-full bg-champagne px-7 py-3.5 font-sans text-sm text-espresso transition-transform duration-300 hover:-translate-y-0.5"
            >
              {primary}
            </button>
            {secondary && onSecondary && (
              <button
                onClick={onSecondary}
                className="rounded-full border border-cream/30 px-7 py-3.5 font-sans text-sm text-cream transition-colors duration-300 hover:border-champagne hover:text-champagne"
              >
                {secondary}
              </button>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------------------------------------------- 00 header */

function DetailHeader({ onBack }: { onBack: () => void }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "border-b border-line/70 bg-cream/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-4 md:px-10">
        <button onClick={onBack} className="font-display text-xl tracking-tight text-espresso">
          Masterise<span className="text-bronze"> Homes</span>
        </button>
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="hidden items-center gap-1 font-sans text-sm text-espresso/70 transition-colors hover:text-espresso sm:flex"
          >
            <span aria-hidden>←</span> Về trang chủ
          </button>
          <button
            onClick={scrollToForm}
            className="rounded-full bg-espresso px-5 py-2.5 text-sm text-cream transition-transform duration-300 hover:-translate-y-0.5"
          >
            Nhận bảng giá
          </button>
        </div>
      </div>
    </header>
  );
}

/* --------------------------------------------------------------- 01 hero */

function DetailHero({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  return (
    <section className="relative overflow-hidden bg-espresso pt-24 text-cream md:pt-32">
      <div className="absolute inset-0">
        <img src={d.heroImage} alt={d.name} className="h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      </div>
      <div className="relative mx-auto max-w-[1240px] px-6 pb-14 pt-10 md:px-10 md:pb-20 md:pt-16">
        <Reveal>
          <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-champagne">
            {d.developer} · Branded Residences
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[38px] font-light leading-[1.08] tracking-[-0.02em] sm:text-[52px] sm:leading-[1.06] md:text-[64px]">
            {d.name}
          </h1>
          <p className="mt-4 flex items-center gap-2 font-sans text-sm text-cream/80">
            <span aria-hidden>◍</span> {d.location}
          </p>
        </Reveal>
        <Reveal delay={140}>
          <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-6">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-cream/55">Giá bán từ</p>
              <p className="font-display text-4xl text-champagne md:text-5xl">{vnd(d.priceFrom)}</p>
            </div>
            <button
              onClick={scrollToForm}
              className="rounded-full bg-champagne px-7 py-3.5 font-sans text-sm text-espresso transition-transform duration-300 hover:-translate-y-0.5"
            >
              Nhận bảng giá &amp; chính sách →
            </button>
            <button
              onClick={scrollToInventory}
              className="rounded-full border border-cream/30 px-7 py-3.5 font-sans text-sm text-cream transition-colors duration-300 hover:border-champagne hover:text-champagne"
            >
              Xem bảng hàng ↓
            </button>
          </div>
          <p className="mt-4 flex items-center gap-2 font-sans text-[13px] text-cream/75">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
            Ưu đãi đợt mở bán giới hạn - chỉ còn vài giỏ hàng đẹp trong tháng này.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cream/15 bg-cream/10 sm:grid-cols-4">
            {[
              { l: "Bàn giao", v: d.handover },
              { l: "Quy mô", v: `${d.totalUnits.toLocaleString("vi-VN")} căn` },
              { l: "Diện tích", v: d.landArea },
              { l: "Số tòa", v: `${d.towers.length} tòa` },
            ].map((f) => (
              <div key={f.l} className="bg-espresso/60 px-4 py-4 backdrop-blur">
                <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-champagne">{f.l}</p>
                <p className="mt-1 font-display text-lg text-cream">{f.v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- 02 overview + amenities */

function AmenityIcon({ name }: { name: string }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, ReactElement> = {
    pool: <><path d="M2 16c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1" /><path d="M6 14V5a2 2 0 0 1 4 0M14 14V5a2 2 0 0 1 4 0" /></>,
    gym: <><path d="M6.5 6.5 17.5 17.5M4 10l-1 1 3 3-1 1M20 14l1-1-3-3 1-1M8 8 6 6M16 16l2 2" /></>,
    spa: <><path d="M12 22c4-3 7-6 7-11a7 7 0 0 0-14 0c0 5 3 8 7 11Z" /><path d="M12 15a3 3 0 0 0 0-6 3 3 0 0 0 0 6Z" /></>,
    park: <><path d="M12 22v-6M8 16a4 4 0 0 1-1-8 5 5 0 0 1 10 0 4 4 0 0 1-1 8Z" /></>,
    kids: <><circle cx="12" cy="6" r="2.5" /><path d="M5 21c0-4 3-7 7-7s7 3 7 7" /></>,
    lounge: <><path d="M4 18v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6M4 14h16M7 9V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" /></>,
    shop: <><path d="M4 9h16l-1 11H5L4 9ZM8 9V6a4 4 0 0 1 8 0v3" /></>,
    security: <><path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
  };
  return <svg {...common}>{paths[name] ?? paths.security}</svg>;
}

function OverviewAmenities({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Tổng quan dự án
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-espresso/70">{d.overview}</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5">
            {[
              { l: "Chủ đầu tư", v: d.developer },
              { l: "Vị trí", v: d.location },
              { l: "Thời gian bàn giao", v: d.handover },
              { l: "Tổng số căn", v: `${d.totalUnits.toLocaleString("vi-VN")} căn hộ` },
            ].map((f) => (
              <div key={f.l}>
                <dt className="font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/45">{f.l}</dt>
                <dd className="mt-1 font-display text-lg text-espresso">{f.v}</dd>
              </div>
            ))}
          </dl>
          <button
            onClick={scrollToForm}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 font-sans text-sm text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze-deep"
          >
            Đăng ký tư vấn
            <span aria-hidden>→</span>
          </button>
        </Reveal>
        <Reveal delay={120}>
          <h3 className="font-display text-2xl font-light text-espresso">Tiện ích đẳng cấp</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {d.amenities.map((a) => (
              <div
                key={a.label}
                className="flex gap-4 rounded-2xl border border-line bg-cream p-4 transition-shadow duration-500 hover:shadow-[0_20px_44px_-36px_rgba(43,35,26,0.6)]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand text-bronze-deep">
                  <AmenityIcon name={a.icon} />
                </span>
                <div>
                  <p className="font-display text-lg leading-tight text-espresso">{a.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-espresso/60">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- 03 tour 360 */

function Tour360({ frames }: { frames: string[] }) {
  const [frame, setFrame] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const drag = useRef<{ startX: number; startFrame: number } | null>(null);
  const ready = loaded >= frames.length;

  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { startX: e.clientX, startFrame: frame };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.startX;
    const step = Math.round(dx / 22);
    const next = (((drag.current.startFrame - step) % frames.length) + frames.length) % frames.length;
    setFrame(next);
  };
  const onUp = () => (drag.current = null);

  return (
    <section className="bg-sand/60">
      <div className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Tham quan căn hộ 360°
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
            Kéo ngang để xoay và khám phá không gian căn hộ mẫu như đang có mặt tại đó.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="relative mt-8 aspect-[16/10] cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-line bg-espresso md:aspect-[16/8]"
          >
            {/* preload all frames; only the active one is visible */}
            {frames.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Khung cảnh 360° ${i + 1}`}
                draggable={false}
                onLoad={() => setLoaded((n) => n + 1)}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${
                  i === frame ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            {!ready && (
              <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-espresso to-bronze-deep/60" />
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4 md:p-6">
              <span className="rounded-full bg-ink/50 px-3 py-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-cream backdrop-blur">
                ↔ Kéo để xoay 360°
              </span>
              <span className="rounded-full bg-ink/50 px-3 py-1.5 font-sans text-[11px] text-cream backdrop-blur">
                {frame + 1}/{frames.length}
              </span>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {frames.map((_, i) => (
              <button
                key={i}
                onClick={() => setFrame(i)}
                aria-label={`Khung ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === frame ? "w-8 bg-bronze" : "w-3 bg-line"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 04 progress timeline */

const milestoneChip: Record<string, string> = {
  done: "bg-bronze text-cream",
  "in-progress": "bg-champagne text-espresso",
  upcoming: "bg-sand text-espresso/60",
};

function ProgressTimeline({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  const scroller = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  // Index of the "latest" milestone: the in-progress one, else the last completed.
  const latest = useMemo(() => {
    const ip = d.timeline.findIndex((m) => m.status === "in-progress");
    if (ip !== -1) return ip;
    let last = 0;
    d.timeline.forEach((m, i) => m.status === "done" && (last = i));
    return last;
  }, [d.timeline]);

  // Auto-focus the latest milestone horizontally (without scrolling the page vertically).
  useEffect(() => {
    const box = scroller.current;
    const card = cardRefs.current[latest];
    if (!box || !card) return;
    const left = card.offsetLeft - (box.clientWidth - card.clientWidth) / 2;
    box.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [latest, d.slug]);

  return (
    <section className="py-12 md:py-24">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Tiến độ xây dựng
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
            Kéo ngang để xem các mốc thi công. Tiến độ mới nhất được tự động lấy nét.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 font-sans text-sm text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze-deep"
            >
              Liên hệ với tư vấn
              <span aria-hidden>→</span>
            </button>
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-sans text-sm text-espresso transition-colors duration-300 hover:border-bronze"
            >
              Tham khảo chính sách bán hàng
            </button>
          </div>
        </Reveal>
      </div>

      <div
        ref={scroller}
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {d.timeline.map((m, i) => {
          const active = i === latest;
          return (
            <article
              key={m.date}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`group flex w-[76vw] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border bg-cream transition-all duration-500 sm:w-[340px] ${
                active
                  ? "border-bronze shadow-[0_30px_60px_-42px_rgba(156,125,97,0.9)]"
                  : "border-line shadow-[0_24px_50px_-42px_rgba(43,35,26,0.5)]"
              } first:ml-[calc(50%-38vw)] last:mr-[calc(50%-38vw)] sm:first:ml-0 sm:last:mr-0`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-champagne">
                <img
                  src={m.image}
                  alt={m.title}
                  className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] ${milestoneChip[m.status]}`}
                  >
                    {MILESTONE_LABEL[m.status]}
                  </span>
                  {active && (
                    <span className="rounded-full bg-cream/90 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-bronze-deep">
                      Mới nhất
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-bronze">{m.date}</p>
                <h3 className="mt-1 font-display text-xl text-espresso">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso/60">{m.desc}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 05 inventory table */

const AREA_BUCKETS = [
  { k: "all", label: "Mọi diện tích", test: () => true },
  { k: "s", label: "< 70 m²", test: (a: number) => a < 70 },
  { k: "m", label: "70 – 100 m²", test: (a: number) => a >= 70 && a <= 100 },
  { k: "l", label: "> 100 m²", test: (a: number) => a > 100 },
];
const PRICE_BUCKETS = [
  { k: "all", label: "Mọi mức giá", test: () => true },
  { k: "s", label: "< 8 tỷ", test: (p: number) => p < 8e9 },
  { k: "m", label: "8 – 15 tỷ", test: (p: number) => p >= 8e9 && p <= 15e9 },
  { k: "l", label: "> 15 tỷ", test: (p: number) => p > 15e9 },
];

const statusChip: Record<UnitStatus, string> = {
  available: "bg-bronze/15 text-bronze-deep",
  hold: "bg-champagne/50 text-espresso/80",
  sold: "bg-sand text-espresso/40 line-through",
};

function InventoryTable({
  d,
  onSelect,
}: {
  d: ReturnType<typeof getProjectDetail>;
  onSelect: (u: Unit) => void;
}) {
  const [tower, setTower] = useState("all");
  const [beds, setBeds] = useState<number | "all">("all");
  const [status, setStatus] = useState<UnitStatus | "all">("all");
  const [area, setArea] = useState("all");
  const [price, setPrice] = useState("all");
  const [phase, setPhase] = useState<"loading" | "ready" | "empty" | "error">("loading");
  const [expanded, setExpanded] = useState(false);
  const COLLAPSED = 6;

  const filtered = useMemo(() => {
    const areaB = AREA_BUCKETS.find((b) => b.k === area)!;
    const priceB = PRICE_BUCKETS.find((b) => b.k === price)!;
    return d.units.filter(
      (u) =>
        (tower === "all" || u.tower === tower) &&
        (beds === "all" || u.bedrooms === beds) &&
        (status === "all" || u.status === status) &&
        areaB.test(u.area) &&
        priceB.test(u.price),
    );
  }, [d.units, tower, beds, status, area, price]);

  // Simulate async load whenever filters change.
  useEffect(() => {
    let cancelled = false;
    setPhase("loading");
    setExpanded(false);
    const t = setTimeout(() => {
      if (cancelled) return;
      try {
        setPhase(filtered.length ? "ready" : "empty");
      } catch {
        setPhase("error");
      }
    }, 450);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [filtered]);

  const reset = () => {
    setTower("all");
    setBeds("all");
    setStatus("all");
    setArea("all");
    setPrice("all");
  };

  const selectClass =
    "rounded-xl border border-line bg-cream px-3 py-2 text-sm text-espresso outline-none transition-colors focus:border-bronze";

  return (
    <section id="inventory" className="bg-sand/40">
      <div className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Bảng hàng &amp; giỏ căn
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
            Lọc theo nhu cầu để tìm nhanh căn hộ phù hợp. Nhấn vào một căn để xem chi tiết.
          </p>
        </Reveal>

        {/* filter bar */}
        <Reveal delay={100}>
          <div className="mt-8 rounded-2xl border border-line bg-cream p-4 md:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/45">Tòa</span>
              <Pill active={tower === "all"} onClick={() => setTower("all")}>Tất cả</Pill>
              {d.towers.map((t) => (
                <Pill key={t} active={tower === t} onClick={() => setTower(t)}>{t}</Pill>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/45">Phòng ngủ</span>
              <Pill active={beds === "all"} onClick={() => setBeds("all")}>Tất cả</Pill>
              {[1, 2, 3, 4].map((b) => (
                <Pill key={b} active={beds === b} onClick={() => setBeds(b)}>{b} PN</Pill>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/45">Tình trạng</span>
              <Pill active={status === "all"} onClick={() => setStatus("all")}>Tất cả</Pill>
              {(["available", "hold", "sold"] as UnitStatus[]).map((s) => (
                <Pill key={s} active={status === s} onClick={() => setStatus(s)}>{STATUS_LABEL[s]}</Pill>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <select value={area} onChange={(e) => setArea(e.target.value)} className={selectClass}>
                {AREA_BUCKETS.map((b) => <option key={b.k} value={b.k}>{b.label}</option>)}
              </select>
              <select value={price} onChange={(e) => setPrice(e.target.value)} className={selectClass}>
                {PRICE_BUCKETS.map((b) => <option key={b.k} value={b.k}>{b.label}</option>)}
              </select>
              <button
                onClick={reset}
                className="rounded-full border border-line px-4 py-2 text-sm text-espresso/70 transition-colors hover:border-bronze hover:text-espresso"
              >
                Xóa bộ lọc
              </button>
              {phase === "ready" && (
                <span className="ml-auto font-sans text-sm text-espresso/60">
                  {filtered.length} căn phù hợp
                </span>
              )}
            </div>
          </div>
        </Reveal>

        {/* results */}
        <div className="mt-6">
          {phase === "loading" && (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-16 animate-pulse rounded-2xl bg-sand" />
              ))}
            </div>
          )}

          {phase === "error" && (
            <div className="rounded-2xl border border-line bg-cream py-16 text-center">
              <p className="font-display text-2xl text-espresso">Không tải được bảng hàng</p>
              <p className="mt-2 text-sm text-espresso/60">Đã có lỗi xảy ra, vui lòng thử lại.</p>
              <button
                onClick={() => setPhase(filtered.length ? "ready" : "empty")}
                className="mt-5 rounded-full bg-espresso px-6 py-2.5 text-sm text-cream transition-colors hover:bg-bronze-deep"
              >
                Thử lại
              </button>
            </div>
          )}

          {phase === "empty" && (
            <div className="rounded-2xl border border-line bg-cream py-16 text-center">
              <p className="font-display text-2xl text-espresso">Không có căn phù hợp bộ lọc</p>
              <p className="mt-2 text-sm text-espresso/60">Hãy thử nới rộng tiêu chí tìm kiếm.</p>
              <button
                onClick={reset}
                className="mt-5 rounded-full bg-espresso px-6 py-2.5 text-sm text-cream transition-colors hover:bg-bronze-deep"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}

          {phase === "ready" && (
            <>
              {/* desktop table */}
              <div className="hidden overflow-hidden rounded-2xl border border-line bg-cream md:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-sand/60 font-sans text-[11px] uppercase tracking-[0.12em] text-espresso/55">
                    <tr>
                      {["Mã căn", "Tòa", "Loại", "PN", "Diện tích", "Hướng", "View", "Giá", "Tình trạng", ""].map((h) => (
                        <th key={h} className="px-4 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(expanded ? filtered : filtered.slice(0, COLLAPSED)).map((u) => (
                      <tr
                        key={u.code}
                        onClick={() => onSelect(u)}
                        className="cursor-pointer border-t border-line/70 transition-colors hover:bg-sand/40"
                      >
                        <td className="px-4 py-3 font-display text-base text-espresso">{u.code}</td>
                        <td className="px-4 py-3 text-espresso/75">{u.tower}</td>
                        <td className="px-4 py-3 text-espresso/75">{u.type}</td>
                        <td className="px-4 py-3 text-espresso/75">{u.bedrooms}</td>
                        <td className="px-4 py-3 text-espresso/75">{u.area} m²</td>
                        <td className="px-4 py-3 text-espresso/75">{u.direction}</td>
                        <td className="px-4 py-3 text-espresso/75">{u.view}</td>
                        <td className="px-4 py-3 font-display text-base text-bronze-deep">{vnd(u.price)}</td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2.5 py-1 text-[11px] ${statusChip[u.status]}`}>
                            {STATUS_LABEL[u.status]}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right text-bronze">→</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* mobile cards */}
              <div className="grid gap-3 md:hidden">
                {(expanded ? filtered : filtered.slice(0, COLLAPSED)).map((u) => (
                  <button
                    key={u.code}
                    onClick={() => onSelect(u)}
                    className="rounded-2xl border border-line bg-cream p-4 text-left"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg text-espresso">{u.code}</span>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] ${statusChip[u.status]}`}>
                        {STATUS_LABEL[u.status]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-espresso/60">
                      {u.tower} · {u.type} · {u.bedrooms} PN · {u.area} m²
                    </p>
                    <p className="mt-1 text-xs text-espresso/60">{u.direction} · {u.view}</p>
                    <p className="mt-2 font-display text-xl text-bronze-deep">{vnd(u.price)}</p>
                  </button>
                ))}
              </div>

              {filtered.length > COLLAPSED && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => setExpanded((v) => !v)}
                    className="rounded-full border border-line bg-cream px-7 py-3 text-sm text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze"
                  >
                    {expanded
                      ? "Thu gọn bảng hàng"
                      : `Xem thêm ${filtered.length - COLLAPSED} căn`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- unit modal */

function UnitModal({ unit, onClose }: { unit: Unit | null; onClose: () => void }) {
  useEffect(() => {
    if (!unit) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [unit, onClose]);

  if (!unit) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-cream sm:rounded-2xl"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img src={unit.image} alt={unit.code} className="h-full w-full object-cover" />
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-espresso backdrop-blur transition-transform hover:scale-110"
          >
            ✕
          </button>
          <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] ${statusChip[unit.status]}`}>
            {STATUS_LABEL[unit.status]}
          </span>
        </div>
        <div className="p-6">
          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-bronze">{unit.tower}</p>
          <h3 className="mt-1 font-display text-3xl text-espresso">{unit.code}</h3>
          <p className="mt-1 font-display text-2xl text-bronze-deep">{vnd(unit.price)}</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
            {[
              { l: "Loại căn", v: unit.type },
              { l: "Phòng ngủ", v: `${unit.bedrooms} PN` },
              { l: "Diện tích", v: `${unit.area} m²` },
              { l: "Tầng", v: `Tầng ${unit.floor}` },
              { l: "Hướng ban công", v: unit.direction },
              { l: "Tầm nhìn", v: unit.view },
            ].map((f) => (
              <div key={f.l}>
                <dt className="font-sans text-[11px] uppercase tracking-[0.13em] text-espresso/45">{f.l}</dt>
                <dd className="mt-0.5 font-display text-lg text-espresso">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => {
                onClose();
                scrollToForm();
              }}
              className="flex-1 rounded-full bg-espresso py-3 text-sm text-cream transition-colors hover:bg-bronze-deep"
            >
              Nhận bảng giá
            </button>
            <a
              href="tel:0901234567"
              className="flex-1 rounded-full border border-line py-3 text-center text-sm text-espresso transition-colors hover:border-bronze"
            >
              Liên hệ chuyên viên
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- 06 agent directory */

function AgentDirectory() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-24">
      <Reveal>
        <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
          Chuyên viên phụ trách dự án
        </h2>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
          Đội ngũ được xác thực, đồng hành cùng bạn từ tư vấn đến khi nhận nhà.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {AGENTS.map((a, i) => (
          <Reveal key={a.name} delay={i * 120}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-cream p-5 shadow-[0_24px_50px_-44px_rgba(43,35,26,0.6)]">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                  <img src={a.image} alt={a.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-display text-xl text-espresso">{a.name}</p>
                    <span
                      title="Đã xác thực"
                      className="flex h-4 w-4 items-center justify-center rounded-full bg-bronze text-[9px] text-cream"
                    >
                      ✓
                    </span>
                  </div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-bronze">{a.title}</p>
                  <p className="mt-1 text-xs text-espresso/60">★ {a.rating} · {a.deals}</p>
                </div>
              </div>
              <div className="mt-5 flex gap-2">
                <a
                  href={`tel:${a.phone}`}
                  className="flex-1 rounded-full bg-espresso py-2.5 text-center text-sm text-cream transition-colors hover:bg-bronze-deep"
                >
                  Gọi ngay
                </a>
                <a
                  href={`https://zalo.me/${a.zalo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-full border border-line py-2.5 text-center text-sm text-espresso transition-colors hover:border-bronze"
                >
                  Zalo
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 07 consult form */

function ConsultForm({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  const [form, setForm] = useState({ name: "", phone: "", unit: "", time: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Vui lòng nhập họ tên.";
    if (!/^(0|\+84)\d{9}$/.test(form.phone.trim())) e.phone = "Số điện thoại không hợp lệ (10 số).";
    if (!form.time) e.time = "Vui lòng chọn thời gian liên hệ.";
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setPhase("submitting");
    setTimeout(() => {
      // simulate: fail if phone ends with 0000, else success
      setPhase(form.phone.endsWith("0000") ? "error" : "success");
    }, 1100);
  };

  const field = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const inputClass = (k: string) =>
    `w-full rounded-xl border bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/40 focus:border-bronze ${
      errors[k] ? "border-red-400" : "border-line"
    }`;

  return (
    <section id="consult" className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-24">
      <div className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-champagne-light via-cream to-champagne/70 p-6 md:p-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-bronze">Đăng ký tư vấn</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
              Nhận bảng giá &amp; chính sách {d.name}
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-espresso/70">
              Để lại thông tin, chuyên viên Masterise sẽ gửi bảng hàng chi tiết và tư vấn phương án
              phù hợp trong vòng 15 phút.
            </p>
          </Reveal>

          <Reveal delay={120}>
            {phase === "success" ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-line bg-cream/80 p-8 text-center backdrop-blur">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-2xl text-cream">✓</span>
                <p className="mt-4 font-display text-2xl text-espresso">Đã gửi yêu cầu thành công!</p>
                <p className="mt-2 text-sm text-espresso/65">
                  Cảm ơn {form.name.split(" ").slice(-1)[0] || "bạn"}, chuyên viên sẽ liên hệ với bạn sớm nhất.
                </p>
                <button
                  onClick={() => {
                    setForm({ name: "", phone: "", unit: "", time: "" });
                    setPhase("idle");
                  }}
                  className="mt-6 rounded-full border border-line px-6 py-2.5 text-sm text-espresso transition-colors hover:border-bronze"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={submit}
                noValidate
                className="rounded-2xl border border-line bg-cream/80 p-6 shadow-[0_30px_60px_-40px_rgba(43,35,26,0.5)] backdrop-blur"
              >
                <div className="space-y-3">
                  <div>
                    <input
                      value={form.name}
                      onChange={(e) => field("name", e.target.value)}
                      onBlur={() => setErrors(validate())}
                      placeholder="Họ và tên"
                      className={inputClass("name")}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      value={form.phone}
                      onChange={(e) => field("phone", e.target.value)}
                      onBlur={() => setErrors(validate())}
                      placeholder="Số điện thoại"
                      inputMode="tel"
                      className={inputClass("phone")}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                  </div>
                  <select
                    value={form.unit}
                    onChange={(e) => field("unit", e.target.value)}
                    className={`${inputClass("unit")} ${form.unit ? "" : "text-espresso/40"}`}
                  >
                    <option value="">Loại căn quan tâm (tùy chọn)</option>
                    {[1, 2, 3, 4].map((b) => (
                      <option key={b} value={`${b} PN`}>{b} phòng ngủ</option>
                    ))}
                    <option value="Penthouse">Penthouse / Duplex</option>
                  </select>
                  <div>
                    <select
                      value={form.time}
                      onChange={(e) => field("time", e.target.value)}
                      className={`${inputClass("time")} ${form.time ? "" : "text-espresso/40"}`}
                    >
                      <option value="">Thời gian liên hệ mong muốn</option>
                      <option>Trong hôm nay</option>
                      <option>Sáng mai</option>
                      <option>Chiều mai</option>
                      <option>Cuối tuần</option>
                    </select>
                    {errors.time && <p className="mt-1 text-xs text-red-500">{errors.time}</p>}
                  </div>

                  {phase === "error" && (
                    <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-600">
                      Gửi thất bại, vui lòng thử lại.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={phase === "submitting"}
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-espresso py-3.5 text-sm text-cream transition-all duration-300 hover:bg-bronze-deep disabled:opacity-70"
                  >
                    {phase === "submitting" ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />
                        Đang gửi...
                      </>
                    ) : (
                      "Gửi yêu cầu tư vấn"
                    )}
                  </button>
                </div>
                <p className="mt-3 text-center text-[11px] text-espresso/45">
                  Chuyên viên Masterise phản hồi trong vòng 15 phút.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- sticky mobile CTA */

function DetailStickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 transition-all duration-500 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto mb-4 flex max-w-md items-center gap-2 rounded-full border border-line bg-cream/90 p-2 shadow-[0_20px_50px_-20px_rgba(43,35,26,0.6)] backdrop-blur-xl">
        <a
          href="tel:0901234567"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-cream py-3 text-sm text-espresso transition-colors hover:border-bronze"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> Gọi ngay
        </a>
        <button
          onClick={scrollToForm}
          className="flex flex-[1.3] items-center justify-center rounded-full bg-espresso py-3 text-sm text-cream transition-colors hover:bg-bronze-deep"
        >
          Nhận bảng giá
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- page */

export default function ProjectDetailPage({
  slug,
  onBack,
}: {
  slug: string;
  onBack: () => void;
}) {
  const d = useMemo(() => getProjectDetail(slug), [slug]);
  const [unit, setUnit] = useState<Unit | null>(null);

  return (
    <div className="min-h-screen bg-cream font-sans text-espresso">
      <DetailHeader onBack={onBack} />
      <main>
        <DetailHero d={d} />
        <OverviewAmenities d={d} />
        <Tour360 frames={d.tourFrames} />
        <CtaBand
          eyebrow="Trải nghiệm thực tế"
          title="Ấn tượng với không gian? Đặt lịch tham quan căn hộ mẫu."
          sub="Cảm nhận chất sống hàng hiệu tận tay và nhận tư vấn 1:1 cùng chuyên viên dự án."
          primary="Đặt lịch tham quan"
          onPrimary={scrollToForm}
          secondary="Xem bảng hàng ↓"
          onSecondary={scrollToInventory}
        />
        <ProgressTimeline d={d} />
        <InventoryTable d={d} onSelect={setUnit} />
        <CtaBand
          eyebrow="Giữ chỗ ưu tiên"
          title={`Chốt căn đẹp tại ${d.name} với chính sách tốt nhất.`}
          sub="Giỏ hàng đẹp đang được giao dịch nhanh. Để lại thông tin để nhận bảng giá và giữ chỗ ưu tiên hôm nay."
          primary="Nhận bảng giá & giữ chỗ"
          onPrimary={scrollToForm}
        />
        <AgentDirectory />
        <ConsultForm d={d} />
      </main>
      <UnitModal unit={unit} onClose={() => setUnit(null)} />
      <DetailStickyCTA />
    </div>
  );
}
