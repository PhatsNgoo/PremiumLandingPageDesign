import { useCallback, useEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { Reveal } from "./components/Reveal";
import { SocialProof } from "./components/SocialProof";
import { ListingSection } from "./components/ListingSection";
import { Footer } from "./components/Footer";
import { StickyContactCTA } from "./components/StickyContactCTA";
import {
  getVerifiedPhone,
  OtpVerificationModal,
  useVerifiedPhonePrefill,
  VerifiedCallButton,
} from "./components/OtpVerificationModal";
import { AGENTS, IMG } from "./lib/site";
import { listingsByProject } from "./lib/listings";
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

/** Đơn giá triệu/m² của một căn. */
const perSqm = (u: Unit) => Math.round(u.price / u.area / 1_000_000);
const unitLabel = (u: Unit) => `${u.bedrooms} PN · ${u.area} m²`;

/** Xoay danh sách khung hình theo offset để nội dung đổi theo căn được chọn. */
function framesFor(base: string[], offset: number) {
  const k = ((offset % base.length) + base.length) % base.length;
  return [...base.slice(k), ...base.slice(0, k)];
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

/* --------------------------------------------------------------- 02 gallery */

function Gallery({ images, name }: { images: string[]; name: string }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  const onScroll = () => {
    const box = scroller.current;
    if (!box) return;
    setIdx(Math.round(box.scrollLeft / box.clientWidth));
  };

  return (
    <section className="pt-[60px] md:pt-[68px]">
      <div className="relative">
        <div
          ref={scroller}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <div key={i} className="w-full shrink-0 snap-center">
              <div className="aspect-[4/3] overflow-hidden bg-champagne md:aspect-[16/8]">
                <img src={src} alt={`${name} - hình ${i + 1}`} className="h-full w-full object-cover" draggable={false} />
              </div>
            </div>
          ))}
        </div>
        <span className="absolute bottom-4 right-4 rounded-full bg-ink/55 px-3 py-1.5 font-sans text-[12px] text-cream backdrop-blur">
          {idx + 1}/{images.length}
        </span>
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-champagne" : "w-1.5 bg-cream/50"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- 03 main info */

function MainInfo({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  const fromPerSqm = Math.min(...d.units.map(perSqm));
  return (
    <section className="mx-auto max-w-[1240px] px-6 pb-10 pt-8 md:px-10 md:pb-16 md:pt-12">
      <Reveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-bronze">
              {d.developer} · Branded Residences
            </p>
            <h1 className="mt-2 max-w-2xl font-display text-[34px] font-light leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[46px] md:text-[56px]">
              {d.name}
            </h1>
            <p className="mt-3 flex items-center gap-2 font-sans text-sm text-espresso/70">
              <span aria-hidden>◍</span> {d.location}
            </p>
          </div>
          <div className="shrink-0">
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-espresso/50">Giá bán</p>
            <p className="font-display text-4xl text-bronze-deep">Từ {fromPerSqm} triệu/m²</p>
            <button
              onClick={scrollToForm}
              className="mt-4 w-full rounded-full bg-espresso px-7 py-3.5 font-sans text-sm text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze-deep md:w-auto"
            >
              Đăng ký tư vấn →
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------------------------------------------- 04 tour 360 */

function Tour360({
  d,
  units,
  selected,
  onSelect,
}: {
  d: ReturnType<typeof getProjectDetail>;
  units: Unit[];
  selected: number;
  onSelect: (i: number) => void;
}) {
  const [frame, setFrame] = useState(0);
  const drag = useRef<{ startX: number; startFrame: number } | null>(null);
  const frames = useMemo(() => framesFor(d.tourFrames, selected * 2), [d.tourFrames, selected]);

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
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Trải nghiệm căn hộ 360°
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-6 -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:flex-wrap md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {units.map((u, i) => (
              <Pill key={u.code} active={i === selected} onClick={() => onSelect(i)}>
                {unitLabel(u)}
              </Pill>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="relative mt-6 aspect-[16/10] cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-line bg-espresso md:aspect-[16/8]"
          >
            {frames.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Góc nhìn 360° ${i + 1}`}
                draggable={false}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${
                  i === frame ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4 md:p-6">
              <span className="rounded-full bg-ink/50 px-3 py-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-cream backdrop-blur">
                {unitLabel(units[selected])}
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
                className={`h-1.5 rounded-full transition-all duration-300 ${i === frame ? "w-8 bg-bronze" : "w-3 bg-line"}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------- 05 overview (collapsible) */

function Overview({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  const [open, setOpen] = useState(false);
  const always = [
    { l: "Vị trí", v: d.location },
    { l: "Thời gian bàn giao", v: d.handover },
  ];
  const more = [
    { l: "Chủ đầu tư", v: d.developer },
    { l: "Tổng số căn", v: `${d.totalUnits.toLocaleString("vi-VN")} căn hộ` },
    { l: "Diện tích khu đất", v: d.landArea },
    { l: "Số tòa", v: `${d.towers.length} tòa` },
  ];
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
      <Reveal>
        <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
          Tổng quan dự án
        </h2>
        <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-2">
          {always.map((f) => (
            <div key={f.l}>
              <dt className="font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/45">{f.l}</dt>
              <dd className="mt-1 font-display text-lg text-espresso">{f.v}</dd>
            </div>
          ))}
        </dl>

        <div
          className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-5">
              {more.map((f) => (
                <div key={f.l}>
                  <dt className="font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/45">{f.l}</dt>
                  <dd className="mt-1 font-display text-lg text-espresso">{f.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-espresso/70">{d.overview}</p>
          </div>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-6 py-2.5 font-sans text-sm text-espresso transition-colors duration-300 hover:border-bronze"
        >
          {open ? "Thu gọn" : "Xem thêm thông tin"}
          <span aria-hidden className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>↓</span>
        </button>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------ 07 room tour / 3D model */

function RoomTour3D({ unit }: { unit: Unit }) {
  const [open, setOpen] = useState(false);
  const [frame, setFrame] = useState(0);
  const drag = useRef<{ startX: number; startFrame: number } | null>(null);
  const frames = useMemo(() => framesFor([IMG.interiorA, IMG.interiorB, IMG.interiorC, IMG.heroInterior, IMG.pool], unit.bedrooms), [unit.bedrooms]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { startX: e.clientX, startFrame: frame };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.startX;
    const step = Math.round(dx / 20);
    setFrame((((drag.current.startFrame - step) % frames.length) + frames.length) % frames.length);
  };
  const onUp = () => (drag.current = null);

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
      <Reveal>
        <div className="grid items-center gap-8 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-espresso to-bronze-deep p-6 text-cream md:grid-cols-[1.2fr_1fr] md:p-10">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-champagne">Room tour</p>
            <h2 className="mt-2 font-display text-3xl font-light leading-[1.1] md:text-4xl">
              Bước vào mô hình 3D của căn {unitLabel(unit)}.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/70">
              Xoay, quan sát bố cục và cảm nhận không gian sống hàng hiệu theo đúng căn hộ bạn quan tâm.
            </p>
            <button
              onClick={() => setOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-champagne px-7 py-3.5 font-sans text-sm text-espresso transition-transform duration-300 hover:-translate-y-0.5"
            >
              Trải nghiệm mô hình 3D
              <span aria-hidden>→</span>
            </button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink/40 ring-1 ring-inset ring-cream/15">
            <img src={frames[0]} alt="" className="h-full w-full object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream/25 backdrop-blur-sm">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#faf6ee" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2 2 7l10 5 10-5-10-5Z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/80 p-0 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-4xl flex-col overflow-hidden bg-ink sm:h-auto sm:rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-cream/10 px-5 py-3 text-cream">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-champagne">Mô hình 3D</p>
                <p className="font-display text-lg">{unitLabel(unit)}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Đóng"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20"
              >
                ✕
              </button>
            </div>
            <div
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="relative aspect-[16/10] flex-1 cursor-ew-resize touch-none select-none overflow-hidden bg-ink"
            >
              {frames.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Mô hình 3D khung ${i + 1}`}
                  draggable={false}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${i === frame ? "opacity-100" : "opacity-0"}`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 border-[3px] border-champagne/20" />
              <div className="pointer-events-none absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-champagne/60" />
              <div className="pointer-events-none absolute right-4 top-4 h-8 w-8 border-r-2 border-t-2 border-champagne/60" />
              <div className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-champagne/60" />
              <div className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-champagne/60" />
              <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-cream/10 px-3 py-1.5 font-sans text-[11px] text-cream backdrop-blur">
                {frame + 1}/{frames.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* --------------------------------------------- 08 amenities (collapsible) */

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

const AMENITY_IMAGES = [IMG.pool, IMG.interiorA, IMG.interiorB, IMG.interiorC, IMG.heroInterior, IMG.interiorC, IMG.towerB, IMG.interiorA];

function Amenities({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  const [open, setOpen] = useState(false);
  const COLLAPSED = 4;
  const shown = open ? d.amenities : d.amenities.slice(0, COLLAPSED);
  return (
    <section className="bg-sand/40">
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Tiện ích và không gian sống
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {shown.map((a, i) => (
            <Reveal key={a.label} delay={(i % 2) * 80}>
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-cream transition-shadow duration-500 hover:shadow-[0_24px_50px_-40px_rgba(43,35,26,0.6)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-champagne">
                  <img
                    src={AMENITY_IMAGES[d.amenities.indexOf(a) % AMENITY_IMAGES.length]}
                    alt={a.label}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-bronze-deep">
                    <AmenityIcon name={a.icon} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display text-xl leading-tight text-espresso">{a.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-espresso/60">{a.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        {d.amenities.length > COLLAPSED && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setOpen((v) => !v)}
              className="rounded-full border border-line bg-cream px-7 py-3 text-sm text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze"
            >
              {open ? "Thu gọn tiện ích" : `Xem thêm ${d.amenities.length - COLLAPSED} tiện ích`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 09 progress timeline */

const milestoneChip: Record<string, string> = {
  done: "bg-bronze text-cream",
  "in-progress": "bg-champagne text-espresso",
  upcoming: "bg-sand text-espresso/60",
};

function ProgressTimeline({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  const scroller = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const latest = useMemo(() => {
    const ip = d.timeline.findIndex((m) => m.status === "in-progress");
    if (ip !== -1) return ip;
    let last = 0;
    d.timeline.forEach((m, i) => m.status === "done" && (last = i));
    return last;
  }, [d.timeline]);

  useEffect(() => {
    const box = scroller.current;
    const card = cardRefs.current[latest];
    if (!box || !card) return;
    const left = card.offsetLeft - (box.clientWidth - card.clientWidth) / 2;
    box.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [latest, d.slug]);

  return (
    <section className="py-10 md:py-16">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Tiến độ dự án
          </h2>
        </Reveal>
      </div>

      <div
        ref={scroller}
        className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                  <span className={`rounded-full px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] ${milestoneChip[m.status]}`}>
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

/* --------------------------------------------------------- 10 inventory table */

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
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Bảng hàng &amp; giỏ căn
          </h2>
        </Reveal>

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
                        <td className="px-4 py-3 font-display text-base text-bronze-deep">Từ {perSqm(u)} triệu/m²</td>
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
                    <p className="mt-2 font-display text-xl text-bronze-deep">Từ {perSqm(u)} triệu/m²</p>
                  </button>
                ))}
              </div>

              {filtered.length > COLLAPSED && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => setExpanded((v) => !v)}
                    className="rounded-full border border-line bg-cream px-7 py-3 text-sm text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze"
                  >
                    {expanded ? "Thu gọn bảng hàng" : `Xem thêm ${filtered.length - COLLAPSED} căn`}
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
          <p className="mt-1 font-display text-2xl text-bronze-deep">
            Từ {perSqm(unit)} triệu/m² <span className="text-base text-espresso/50">· {vnd(unit.price)}</span>
          </p>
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
            <VerifiedCallButton
              phone="0901234567"
              className="flex-1 rounded-full border border-line py-3 text-center text-sm text-espresso transition-colors hover:border-bronze"
            >
              Liên hệ chuyên viên
            </VerifiedCallButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- 11 agent directory */

function AgentDirectory() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
      <Reveal>
        <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
          Chuyên viên tư vấn
        </h2>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
          Đội ngũ được xác thực, đồng hành cùng bạn từ tư vấn đến khi nhận nhà.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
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
                    <span title="Đã xác thực" className="flex h-4 w-4 items-center justify-center rounded-full bg-bronze text-[9px] text-cream">✓</span>
                  </div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-bronze">{a.title}</p>
                  <p className="mt-1 text-xs text-espresso/60">★ {a.rating} · {a.deals}</p>
                </div>
              </div>
              <div className="mt-5 flex gap-2">
                <VerifiedCallButton
                  phone={a.phone}
                  className="flex-1 rounded-full bg-espresso py-2.5 text-center text-sm text-cream transition-colors hover:bg-bronze-deep"
                >
                  Gọi ngay
                </VerifiedCallButton>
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

/* --------------------------------------------------------- 12 consult form */

function ConsultForm({ d }: { d: ReturnType<typeof getProjectDetail> }) {
  const [form, setForm] = useState({ name: "", phone: "", unit: "", time: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [otpOpen, setOtpOpen] = useState(false);
  const prefillPhone = useCallback(
    (phone: string) => setForm((current) => ({ ...current, phone })),
    [],
  );
  useVerifiedPhonePrefill(prefillPhone);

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
    if (getVerifiedPhone() === form.phone.trim()) {
      completeSubmit();
      return;
    }
    setOtpOpen(true);
  };

  const completeSubmit = () => {
    setOtpOpen(false);
    setPhase("submitting");
    setTimeout(() => {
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
    <section id="consult" className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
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
      <OtpVerificationModal
        open={otpOpen}
        initialPhone={form.phone}
        actionLabel="gửi yêu cầu tư vấn"
        onClose={() => setOtpOpen(false)}
        onVerified={completeSubmit}
      />
    </section>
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
  const [selectedRep, setSelectedRep] = useState(0);

  // Căn đại diện: mỗi loại phòng ngủ một căn, dùng cho 360° và mô hình 3D.
  const repUnits = useMemo(() => {
    const seen = new Set<number>();
    const out: Unit[] = [];
    for (const u of [...d.units].sort((a, b) => a.bedrooms - b.bedrooms)) {
      if (!seen.has(u.bedrooms)) {
        seen.add(u.bedrooms);
        out.push(u);
      }
    }
    return out;
  }, [d.units]);

  useEffect(() => setSelectedRep(0), [slug]);

  const selectedUnit = repUnits[selectedRep] ?? repUnits[0];

  return (
    <div className="min-h-screen bg-cream font-sans text-espresso">
      <DetailHeader onBack={onBack} />
      <main>
        <Gallery images={[d.heroImage, ...d.gallery]} name={d.name} />
        <MainInfo d={d} />
        <Tour360 d={d} units={repUnits} selected={selectedRep} onSelect={setSelectedRep} />
        <Overview d={d} />
        <div id="community">
          <SocialProof compact formId="consult" />
        </div>
        <RoomTour3D unit={selectedUnit} />
        <Amenities d={d} />
        <ProgressTimeline d={d} />
        <InventoryTable d={d} onSelect={setUnit} />
        <ListingSection
          listings={listingsByProject(d.slug)}
          title={`Tin đăng tại ${d.name}`}
          subtitle="Các căn đang bán và cho thuê tại dự án, xác thực bởi HouseNow."
        />
        <AgentDirectory />
        <ConsultForm d={d} />
      </main>
      <Footer />
      <UnitModal unit={unit} onClose={() => setUnit(null)} />
      <StickyContactCTA formId="consult" />
    </div>
  );
}
