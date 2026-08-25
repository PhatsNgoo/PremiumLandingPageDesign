import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Reveal } from "./components/Reveal";
import { AGENTS, CATALOGUE, IMG, RECOMMENDED, SOCIAL, type Project } from "./lib/site";
import ProjectDetailPage from "./ProjectDetailPage";

/* ------------------------------------------------------------- navigation */

type Route = { view: "home" } | { view: "project"; slug: string };

const NavContext = createContext<{ goToProject: (slug: string) => void; goHome: () => void }>({
  goToProject: () => {},
  goHome: () => {},
});
const useNav = () => useContext(NavContext);

/* --------------------------------------------------------------------- header */

function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["Dự án", "Ưu đãi", "Cộng đồng", "Về Masterise", "Chuyên viên"];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "border-b border-line/70 bg-cream/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="font-display text-xl tracking-tight text-espresso">
          Masterise<span className="text-bronze"> Homes</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l}
              href="#projects"
              className="group relative font-sans text-sm text-espresso/70 transition-colors hover:text-espresso"
            >
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-bronze transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a
          href="#convert"
          className="rounded-full bg-espresso px-5 py-2.5 text-sm text-cream transition-transform duration-300 hover:-translate-y-0.5"
        >
          Nhận tư vấn
        </a>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------ 01 hero + intent */

function Hero() {
  const projectOptions = [...RECOMMENDED, ...CATALOGUE].filter(
    (p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i,
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [project, setProject] = useState(projectOptions[0]?.slug ?? "");

  return (
    <section id="top" className="relative overflow-hidden bg-cream pt-24 md:pt-32">
      <div className="pointer-events-none absolute -right-32 -top-24 h-[520px] w-[520px] rounded-full bg-champagne/50 blur-3xl" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-6 pb-14 md:gap-12 md:px-10 md:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        {/* copy + selector */}
        <div className="relative z-10">
          <Reveal delay={80}>
            <h1 className="font-display text-[38px] font-light leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[52px] sm:leading-[1.06] md:text-[64px]">
              Nơi phong cách sống
              <br />
              hàng hiệu bắt đầu.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-3 max-w-md text-[16px] leading-6 text-espresso/70">
              Bộ sưu tập bất động sản hàng hiệu chuẩn quốc tế. Hãy cho chúng tôi biết bạn đang
              tìm gì - Masterise sẽ tuyển chọn những dự án dành riêng cho bạn.
            </p>
          </Reveal>

          {/* lead capture form */}
          <Reveal delay={240}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-9 rounded-2xl border border-line bg-cream/70 p-5 shadow-[0_30px_60px_-40px_rgba(43,35,26,0.55)] backdrop-blur"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-sans text-[10px] uppercase tracking-[0.2em] text-espresso/50">
                    Họ tên
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full rounded-xl border border-line bg-cream/80 px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/35 focus:border-bronze"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block font-sans text-[10px] uppercase tracking-[0.2em] text-espresso/50">
                    Số điện thoại
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0901 234 567"
                    className="w-full rounded-xl border border-line bg-cream/80 px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/35 focus:border-bronze"
                  />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block font-sans text-[10px] uppercase tracking-[0.2em] text-espresso/50">
                  Dự án quan tâm
                </span>
                <select
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-line bg-cream/80 px-4 py-3 text-sm text-espresso outline-none transition-colors focus:border-bronze"
                >
                  {projectOptions.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name} · {p.location}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-espresso py-3.5 text-sm text-cream transition-all duration-300 hover:bg-bronze-deep"
              >
                Xem dự án phù hợp với tôi
                <span aria-hidden>→</span>
              </button>
            </form>
          </Reveal>
        </div>

        {/* hero image */}
        <Reveal delay={200} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-champagne">
            <img
              src={IMG.heroTower}
              alt="Tháp căn hộ hàng hiệu Masterise vươn lên bầu trời trong xanh"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-cream">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] opacity-80">Lumière Series</p>
                <p className="font-display text-2xl">Ocean Crest</p>
              </div>
              <span className="rounded-full bg-cream/15 px-3 py-1 text-xs backdrop-blur">Xem 360°</span>
            </div>
          </div>
          {/* floating stat card */}
          <div
            className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-line bg-cream/90 px-5 py-4 shadow-xl backdrop-blur md:block"
            style={{ animation: "drift 6s ease-in-out infinite" }}
          >
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-bronze">Mức tăng giá trung bình</p>
            <p className="font-display text-3xl text-espresso">+14.6%<span className="text-base text-espresso/50">/năm</span></p>
          </div>
        </Reveal>
      </div>
      <TrustStrip />
    </section>
  );
}

function TrustStrip() {
  const partners = ["Savills", "McKinsey", "EY", "SOM", "WATG", "HBA"];
  return (
    <div className="border-y border-line bg-sand/50">
      <div className="mx-auto flex max-w-[1240px] items-center gap-8 px-6 py-5 md:px-10">
        <span className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-espresso/50">
          Đối tác chiến lược
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-10">
            {[...partners, ...partners].map((p, i) => (
              <span
                key={i}
                className="font-display text-lg font-medium text-espresso/50 transition-colors hover:text-bronze"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------- 360° spin teaser */

function Spin360() {
  const frames = [IMG.interiorA, IMG.interiorC, IMG.heroInterior, IMG.pool, IMG.interiorB, IMG.towerB];
  const [frame, setFrame] = useState(0);
  const drag = useRef<{ x: number; base: number } | null>(null);

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, base: frame };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const step = Math.round(dx / 26);
    const next = ((drag.current.base + step) % frames.length + frames.length) % frames.length;
    setFrame(next);
  };
  const onUp = () => (drag.current = null);

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-8 md:px-10 md:py-16">
      <div className="grid items-center gap-8 rounded-2xl border border-line bg-gradient-to-br from-sand/70 via-cream to-champagne/40 p-5 md:grid-cols-[1.4fr_1fr] md:p-8">
        <Reveal>
          <div
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
            className="group relative aspect-[16/10] cursor-grab touch-none select-none overflow-hidden rounded-2xl bg-espresso active:cursor-grabbing"
          >
            {frames.map((src, i) => (
              <img
                key={src + i}
                src={src}
                alt={`Góc nhìn 360° khung ${i + 1}`}
                draggable={false}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${
                  i === frame ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            <span className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-cream/90 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.16em] text-espresso">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 3a9 9 0 1 0 9 9" />
                <path d="M12 3l3 3-3 3" />
              </svg>
              Xem 360°
            </span>
            <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ink/45 px-3 py-1.5 text-[11px] text-cream backdrop-blur transition-opacity duration-300 group-active:opacity-0">
              Kéo để xoay không gian
            </span>
            <div className="pointer-events-none absolute bottom-4 right-4 flex gap-1.5">
              {frames.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === frame ? "w-5 bg-champagne" : "w-1.5 bg-cream/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-bronze">Trải nghiệm ngay</p>
          <h2 className="mt-3 font-display text-3xl font-light leading-[1.08] text-espresso md:text-4xl">
            Dạo bước trong căn hộ mẫu, ngay trên màn hình.
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
            Xoay 360° để cảm nhận không gian sống hàng hiệu trước khi đặt lịch tham quan thực tế.
          </p>
          <a
            href="#discover"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3 font-sans text-sm text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze-deep"
          >
            Khám phá dự án
            <span aria-hidden>→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------- 02 projects for you (animated) */

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  const [saved, setSaved] = useState(false);
  const nav = useNav();

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setT({ x: px * 8, y: -py * 8 });
  };

  return (
    <Reveal delay={i * 120} className="h-full">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setT({ x: 0, y: 0 })}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_24px_50px_-40px_rgba(43,35,26,0.6)] transition-shadow duration-500 hover:shadow-[0_36px_70px_-38px_rgba(43,35,26,0.7)]"
        style={{
          transform: `perspective(1000px) rotateY(${t.x}deg) rotateX(${t.y}deg)`,
          transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-champagne">
          <img
            src={p.image}
            alt={`${p.name} - ${p.tagline}`}
            className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
          {/* save / favourite */}
          <button
            type="button"
            aria-label={saved ? "Bỏ lưu dự án" : "Lưu dự án"}
            aria-pressed={saved}
            onClick={(e) => {
              e.preventDefault();
              setSaved((v) => !v);
            }}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream/85 text-espresso backdrop-blur transition-transform duration-300 hover:scale-110 active:scale-95"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={saved ? "#9c7d61" : "none"}
              stroke={saved ? "#9c7d61" : "currentColor"}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </button>
          <div className="absolute bottom-4 left-4 right-4 translate-y-2 text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <p className="font-display text-lg italic">“{p.tagline}”</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <span className="mb-2 w-fit whitespace-nowrap rounded-full bg-sand/70 px-2.5 py-1 text-[11px] text-bronze-deep">
            {p.status}
          </span>
          <h3 className="font-display text-2xl leading-tight text-espresso">{p.name}</h3>
          <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/45">
            {p.location}
          </p>
          <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4">
            <span className="font-display text-xl text-bronze-deep">{p.price}</span>
            <button
              type="button"
              onClick={() => nav.goToProject(p.slug)}
              className="rounded-full bg-espresso px-4 py-2 font-sans text-xs text-cream transition-colors duration-300 hover:bg-bronze-deep"
            >
              Khám phá →
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function ProjectsForYou() {
  return (
    <section id="projects" className="mx-auto max-w-[1240px] px-6 py-8 md:px-10 md:py-12">
      <Reveal delay={80}>
        <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="max-w-xl font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Dự án chọn riêng cho bạn
          </h2>
        </div>
      </Reveal>
      <div className="mt-2 -mx-6 -mb-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-14 pt-4 md:-mx-10 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {RECOMMENDED.map((p, i) => (
          <div key={p.name} className="w-[80%] shrink-0 snap-center sm:w-[46%] lg:w-[31%]">
            <ProjectCard p={p} i={i} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ 03 why buy now */

function WhyBuyNow() {
  const cards = [
    { label: "Ưu đãi", title: "Chiết khấu đến 8%", body: "Chính sách bán hàng giới hạn cho 50 khách hàng đầu tiên trong quý." },
    { label: "Tài chính", title: "Lãi suất 0% trong 24 tháng", body: "Hỗ trợ vay đến 70% giá trị căn hộ, ân hạn nợ gốc đến khi nhận nhà." },
    { label: "Cơ hội", title: "Giá gốc từ chủ đầu tư", body: "Sở hữu trước thời điểm mở bán rộng rãi - dư địa tăng giá còn lớn." },
  ];
  const [active, setActive] = useState(0);
  return (
    <section className="bg-espresso text-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-20">
        <Reveal delay={80}>
          <h2 className="max-w-2xl font-display text-4xl font-light leading-[1.05] md:text-5xl">
            Ba lý do để quyết định ngay hôm nay.
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 120}>
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-pressed={active === i}
                className={`flex h-full w-full flex-col p-8 text-left transition-colors duration-500 ${
                  active === i ? "bg-bronze-deep" : "bg-espresso hover:bg-espresso/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-champagne">
                    {c.label}
                  </p>
                  <span
                    className={`font-display text-lg transition-colors duration-500 ${
                      active === i ? "text-cream" : "text-cream/25"
                    }`}
                  >
                    0{i + 1}
                  </span>
                </div>
                <p className="mt-8 font-display text-3xl text-cream">{c.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">{c.body}</p>
                <span
                  className={`mt-6 h-0.5 bg-champagne transition-all duration-500 ${
                    active === i ? "w-16 opacity-100" : "w-6 opacity-40"
                  }`}
                />
              </button>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-10">
            <a
              href="#convert"
              className="inline-flex items-center gap-2 rounded-full bg-champagne px-8 py-3.5 font-sans text-sm text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:bg-champagne-light"
            >
              Nhận ưu đãi
              <span aria-hidden>→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 04 social feed */

function SocialFeed() {
  const covers = [IMG.interiorC, IMG.pool, IMG.interiorA, IMG.heroInterior, IMG.interiorB, IMG.towerB, IMG.pool, IMG.interiorA, IMG.interiorC, IMG.towerD, IMG.interiorB, IMG.pool];
  const ratios = ["aspect-[4/5]", "aspect-[9/16]", "aspect-[1/1]", "aspect-[9/16]", "aspect-[4/5]", "aspect-[1/1]"];
  const types = ["Tất cả", ...Array.from(new Set(SOCIAL.map((s) => s.type)))];
  const [type, setType] = useState("Tất cả");
  const visible = type === "Tất cả" ? SOCIAL : SOCIAL.filter((s) => s.type === type);
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-8 md:px-10 md:py-12">
      <Reveal delay={80}>
        <h2 className="font-display text-4xl font-light text-espresso md:text-5xl">Cộng đồng đang nói gì.</h2>
        <p className="mt-3 text-sm text-espresso/60">
          Video, review và trải nghiệm thực tế từ cư dân, KOC và Câu lạc bộ Ngôi sao.
        </p>
      </Reveal>

      {/* discovery filter chips */}
      <Reveal delay={120}>
        <div className="mt-8 -mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`shrink-0 rounded-full border px-4 py-2 font-sans text-sm transition-all duration-300 ${
                type === t
                  ? "border-transparent bg-espresso text-cream"
                  : "border-line bg-cream text-espresso/70 hover:border-bronze hover:text-espresso"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 gap-5 [column-fill:balance] columns-2 lg:columns-4">
        {visible.map((s, i) => (
          <Reveal key={s.title} delay={(i % 4) * 80} className="mb-5 block break-inside-avoid">
            <div className={`group relative ${ratios[i % ratios.length]} overflow-hidden rounded-2xl bg-espresso`}>
              <img
                src={covers[i % covers.length]}
                alt={s.title}
                className="h-full w-full object-cover opacity-95 transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/25" />

              {/* tag + views pill */}
              <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-espresso">
                {s.tag}
              </span>
              <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ink/45 px-2.5 py-1 text-[11px] text-cream backdrop-blur">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                {s.views}
              </span>

              {/* center play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/25 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-cream/40">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#faf6ee">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>

              {/* creator + title + engagement */}
              <div className="absolute inset-x-3 bottom-3 text-cream">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-champagne text-[10px] font-semibold text-espresso">
                    {s.handle.replace("@", "").charAt(0).toUpperCase()}
                  </span>
                  <span className="truncate font-sans text-[11px] text-cream/85">{s.handle}</span>
                </div>
                <p className="mt-2 line-clamp-2 font-display text-base leading-snug">{s.title}</p>
                <div className="mt-2 flex items-center gap-4 text-[11px] text-cream/75">
                  <span className="flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21s-7.5-4.6-10-9.2C.4 8.5 2 5 5.3 5c2 0 3.3 1.2 4.7 3 1.4-1.8 2.7-3 4.7-3C18 5 19.6 8.5 22 11.8 19.5 16.4 12 21 12 21z" />
                    </svg>
                    {s.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z" />
                    </svg>
                    {s.views}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-10 flex justify-center">
          <a
            href="#convert"
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-3.5 font-sans text-sm text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze-deep"
          >
            Gia nhập cộng đồng tinh hoa
            <span aria-hidden>→</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------------------------------------- 05 why masterise */

function WhyMasterise() {
  const stats = [
    { n: "18.000+", l: "Căn hộ đã bàn giao" },
    { n: "35+", l: "Dự án đã phát triển" },
    { n: "4,2 tỷ USD", l: "Tổng giá trị bán ra" },
    { n: "98%", l: "Tỷ lệ hấp thụ mở bán" },
  ];
  return (
    <section className="bg-sand/60">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-14 md:grid-cols-2 md:px-10 md:py-20">
        <Reveal className="order-2 md:order-1">
          <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Không chỉ là nơi để ở, mà là di sản để lại.
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
            Hợp tác cùng những tên tuổi hàng đầu thế giới - Savills, SOM, WATG, HBA - Masterise đưa
            chuẩn mực sống hàng hiệu vào từng chi tiết của không gian.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-8">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 90}>
                <p className="font-sans text-[38px] font-medium text-espresso md:text-[52px]">{s.n}</p>
                <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/50">{s.l}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <a
              href="#discover"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-3.5 font-sans text-sm text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze-deep"
            >
              Khám phá di sản Masterise
              <span aria-hidden>→</span>
            </a>
          </div>
        </Reveal>
        <Reveal delay={120} className="order-1 md:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-champagne">
            <img src={IMG.heroInterior} alt="Không gian nội thất hàng hiệu Masterise" className="h-full w-full object-cover" />
            <div className="absolute inset-0 ring-1 ring-inset ring-ink/10" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------- 06 project discovery */

const ALL_PROJECTS: Project[] = [...RECOMMENDED, ...CATALOGUE].filter(
  (p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i,
);

function ProjectDiscovery() {
  const nav = useNav();
  const filters = ["Tất cả", "Đang mở bán", "Sắp mở bán", "Nhận nhà ngay", "Bàn giao 2027"];
  const [filter, setFilter] = useState("Tất cả");
  const list =
    filter === "Tất cả" ? ALL_PROJECTS : ALL_PROJECTS.filter((p) => p.status === filter);

  return (
    <section id="discover" className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-20">
      <Reveal delay={80}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="max-w-xl font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
              Dự án đang được săn đón.
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
              {list.length} dự án phù hợp - cập nhật liên tục dành cho nhà đầu tư nhanh nhạy.
            </p>
          </div>
        </div>
      </Reveal>

      {/* filter chips — Shopee search bar feel */}
      <Reveal delay={120}>
        <div className="mt-8 -mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full border px-4 py-2 font-sans text-sm transition-all duration-300 ${
                filter === f
                  ? "border-transparent bg-espresso text-cream"
                  : "border-line bg-cream text-espresso/70 hover:border-bronze hover:text-espresso"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      {/* uniform result grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 80}>
            <button
              type="button"
              onClick={() => nav.goToProject(p.slug)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-cream text-left transition-shadow duration-500 hover:shadow-[0_24px_50px_-40px_rgba(43,35,26,0.6)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-champagne">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-champagne px-2.5 py-1 font-sans text-[9px] uppercase tracking-[0.14em] text-espresso">
                  {p.status}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-3.5">
                <h3 className="line-clamp-1 font-display text-lg leading-tight text-espresso">{p.name}</h3>
                <p className="mt-0.5 line-clamp-1 font-sans text-[10px] uppercase tracking-[0.12em] text-espresso/45">
                  {p.location}
                </p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="font-display text-lg text-bronze-deep">{p.price}</span>
                  <span className="text-bronze transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- 07 star club */

function StarClub() {
  return (
    <section className="bg-espresso text-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-20">
        <Reveal delay={80}>
          <h2 className="max-w-xl font-display text-4xl font-light leading-[1.05] md:text-5xl">
            Đồng hành cùng những chuyên viên hàng đầu.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {AGENTS.map((a, i) => (
            <Reveal key={a.name} delay={i * 120}>
              <div className="group flex h-full flex-col rounded-2xl border border-cream/10 bg-cream/[0.04] p-4 transition-colors duration-500 hover:bg-cream/[0.08]">
                <div className="flex items-center gap-5">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-bronze-deep">
                    <img src={a.image} alt={a.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div>
                    <p className="font-display text-xl">{a.name}</p>
                    <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-champagne">{a.title}</p>
                    <p className="mt-2 text-xs text-cream/65">
                      ★ {a.rating} · {a.deals}
                    </p>
                  </div>
                </div>
                <a
                  href={`tel:${a.phone}`}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-champagne px-6 py-2.5 font-sans text-sm text-espresso transition-all duration-300 hover:bg-champagne-light"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Liên hệ
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- 08 conversion module */

function Conversion() {
  const options = [
    { k: "Bảng giá", body: "Nhận bảng giá và chính sách mới nhất" },
    { k: "Tài chính", body: "Tư vấn phương án vay và dòng tiền" },
    { k: "Xem nhà", body: "Đặt lịch tham quan căn hộ mẫu" },
    { k: "Tư vấn", body: "Trò chuyện 1:1 cùng chuyên viên" },
  ];
  const [choice, setChoice] = useState(0);
  return (
    <section id="convert" className="mx-auto max-w-[1240px] px-6 py-8 md:px-10 md:py-12">
      <div className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-champagne-light via-cream to-champagne/70 p-8 md:p-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal delay={80}>
            <h2 className="font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
              Bước tiếp theo, chỉ một chạm.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-espresso/70">
              Chọn nhu cầu của bạn và để lại thông tin - chuyên viên Masterise sẽ liên hệ tư vấn
              riêng, gửi bảng giá, phương án tài chính hoặc đặt lịch tham quan căn hộ mẫu.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-2xl border border-line bg-cream/80 p-6 shadow-[0_30px_60px_-40px_rgba(43,35,26,0.5)] backdrop-blur"
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-bronze">
                Tôi cần · {options[choice].k}
              </p>
              <div className="mt-5 space-y-3">
                {["Họ và tên", "Số điện thoại", "Email"].map((ph) => (
                  <input
                    key={ph}
                    placeholder={ph}
                    className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/40 focus:border-bronze"
                  />
                ))}
                <select
                  value={choice}
                  onChange={(e) => setChoice(Number(e.target.value))}
                  className="w-full appearance-none rounded-xl border border-line bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors focus:border-bronze"
                >
                  {options.map((o, i) => (
                    <option key={o.k} value={i}>
                      {o.body}
                    </option>
                  ))}
                </select>
                <button className="mt-1 w-full rounded-xl bg-espresso py-3.5 text-sm text-cream transition-all duration-300 hover:bg-bronze-deep">
                  Gửi yêu cầu - {options[choice].k}
                </button>
              </div>
              <p className="mt-3 text-center text-[11px] text-espresso/45">
                Chuyên viên Masterise phản hồi trong vòng 15 phút.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- 09 follow + footer */

function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="overflow-hidden border-b border-cream/10 py-6">
        <div className="marquee-track flex w-max gap-10 font-sans text-2xl font-bold uppercase tracking-[0.12em] text-cream/25">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10">
              {["Branded Living", "·", "Không gian sống hàng hiệu", "·", "Di sản trường tồn", "·"].map((w, i) => (
                <span key={i}>{w}</span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <p className="font-display text-2xl text-cream">Masterise Homes</p>
          <p className="mt-3 max-w-sm text-sm text-cream/55">
            Đăng ký để nhận thông tin dự án mới, ưu đãi giới hạn và sự kiện dành riêng cho khách hàng.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-5 flex max-w-sm gap-2">
            <input
              placeholder="Email của bạn"
              className="w-full rounded-full border border-cream/15 bg-cream/[0.06] px-4 py-2.5 text-sm outline-none placeholder:text-cream/40 focus:border-champagne"
            />
            <button className="whitespace-nowrap rounded-full bg-champagne px-5 py-2.5 text-sm text-espresso transition-transform hover:-translate-y-0.5">
              Đăng ký
            </button>
          </form>
        </div>
        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-champagne">Theo dõi</p>
          <ul className="mt-4 space-y-2 text-sm">
            {["Facebook", "Instagram", "YouTube", "TikTok", "Zalo OA"].map((s) => (
              <li key={s}>
                <a href="#top" className="transition-colors hover:text-champagne">{s}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-champagne">Dự án</p>
          <ul className="mt-4 space-y-2 text-sm">
            {["Lumière Series", "Masteri Collection", "Branded Residences", "The Global City"].map((s) => (
              <li key={s}>
                <a href="#discover" className="transition-colors hover:text-champagne">{s}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center font-sans text-[11px] uppercase tracking-[0.16em] text-cream/40">
        © 2026 Masterise Homes · Branded Living
      </div>
    </footer>
  );
}

/* --------------------------------------------------------- sticky CTA */

function StickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto mb-4 flex w-fit items-center gap-3 rounded-full border border-line bg-cream/90 py-2 pl-5 pr-2 shadow-[0_20px_50px_-20px_rgba(43,35,26,0.6)] backdrop-blur-xl">
        <p className="whitespace-nowrap text-sm text-espresso/70">Cần hỗ trợ tư vấn?</p>
        <a
          href="#convert"
          className="flex items-center justify-center whitespace-nowrap rounded-full bg-espresso px-5 py-2.5 text-sm text-cream transition-colors hover:bg-bronze-deep"
        >
          Liên hệ
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- page */

export default function App() {
  const [route, setRoute] = useState<Route>(() => {
    const slug = new URLSearchParams(window.location.search).get("du-an");
    return slug ? { view: "project", slug } : { view: "home" };
  });

  const goToProject = (slug: string) => {
    setRoute({ view: "project", slug });
    window.history.pushState({ slug }, "", `?du-an=${slug}`);
    window.scrollTo({ top: 0 });
  };
  const goHome = () => {
    setRoute({ view: "home" });
    window.history.pushState({}, "", window.location.pathname);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const onPop = () => {
      const slug = new URLSearchParams(window.location.search).get("du-an");
      setRoute(slug ? { view: "project", slug } : { view: "home" });
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <NavContext.Provider value={{ goToProject, goHome }}>
      {route.view === "project" ? (
        <ProjectDetailPage slug={route.slug} onBack={goHome} />
      ) : (
        <div className="min-h-screen bg-cream font-sans text-espresso">
          <Header />
          <main>
            <Hero />
            <Spin360 />
            <ProjectDiscovery />
            <StarClub />
            <SocialFeed />
            <ProjectsForYou />
            <Conversion />
          </main>
          <Footer />
          <StickyCTA />
        </div>
      )}
    </NavContext.Provider>
  );
}
