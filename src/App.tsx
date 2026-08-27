import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./components/Reveal";
import { SocialProof } from "./components/SocialProof";
import { ListingSection } from "./components/ListingSection";
import { Footer } from "./components/Footer";
import { StickyContactCTA } from "./components/StickyContactCTA";
import {
  getVerifiedPhone,
  OtpVerificationModal,
  useVerifiedPhonePrefill,
} from "./components/OtpVerificationModal";
import { CATALOGUE, PRICE_GROWTH, RECOMMENDED, type Project } from "./lib/site";
import { LISTINGS } from "./lib/listings";
import { NavContext, useNav, type Route } from "./lib/nav";
import ProjectDetailPage from "./ProjectDetailPage";
import ListingDetailPage from "./ListingDetailPage";

const ALL_PROJECTS: Project[] = [...RECOMMENDED, ...CATALOGUE].filter(
  (p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i,
);

/* --------------------------------------------------------------------- header */

function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["Dự án", "Tin đăng", "Cộng đồng", "Di sản", "Liên hệ"];
  const targets = ["#collection", "#listings", "#community", "#heritage", "#convert"];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "border-b border-line/70 bg-cream/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1240px] items-center justify-between px-6 transition-all duration-500 md:px-10 ${
          solid ? "py-4" : "py-6 md:py-8"
        }`}
      >
        <a
          href="#top"
          className={`font-display tracking-tight text-espresso transition-all duration-500 ${
            solid ? "text-xl" : "text-2xl md:text-[26px]"
          }`}
        >
          Masterise<span className="text-bronze"> Homes</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l, i) => (
            <a
              key={l}
              href={targets[i]}
              className="group relative font-sans text-sm text-espresso/70 transition-colors hover:text-espresso"
            >
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-bronze transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* -------------------------------------------- 02 collection carousel */

function CollectionCard({ p, active }: { p: Project; active: boolean }) {
  const nav = useNav();
  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_30px_60px_-42px_rgba(43,35,26,0.65)] transition-all duration-500 ${
        active ? "scale-100 opacity-100" : "scale-[0.94] opacity-60"
      }`}
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-champagne">
        <img
          src={p.image}
          alt={`${p.name} - ${p.tagline}`}
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-espresso">
          {p.status}
        </span>
        <div className="absolute bottom-4 left-5 right-5 text-cream">
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] opacity-80">{p.collection}</p>
          <p className="font-display text-lg italic">“{p.tagline}”</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5">
        <div className="min-w-0">
          <h3 className="font-display text-2xl leading-tight text-espresso md:text-3xl">{p.name}</h3>
          <p className="mt-1 font-sans text-[12px] text-espresso/50 md:text-[13px]">
            {p.location} · <span className="text-bronze-deep">{p.pricePerSqm}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => nav.goToProject(p.slug)}
          className="shrink-0 rounded-full bg-espresso px-5 py-2.5 font-sans text-sm text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze-deep md:px-6 md:py-3"
        >
          Khám phá →
        </button>
      </div>
    </div>
  );
}

function CollectionCarousel() {
  const scroller = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio > 0.6) {
            const idx = itemRefs.current.findIndex((el) => el === e.target);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { root: scroller.current, threshold: [0.6, 0.9] },
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="collection" className="mx-auto max-w-[1240px] px-6 pt-24 md:px-10 md:pt-32">
      <Reveal delay={80}>
        <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-bronze">Bộ sưu tập</p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
          Khám phá bộ sưu tập dự án.
        </h2>
      </Reveal>
      <div
        ref={scroller}
        className="mt-8 -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-14 pt-4 md:-mx-10 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {ALL_PROJECTS.map((p, i) => (
          <div
            key={p.slug}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className="w-[94%] shrink-0 snap-center sm:w-[86%] lg:w-[74%]"
          >
            <CollectionCard p={p} active={i === active} />
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-2">
        {ALL_PROJECTS.map((p, i) => (
          <button
            key={p.slug}
            aria-label={`Đến ${p.name}`}
            onClick={() => itemRefs.current[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-bronze" : "w-3 bg-line"}`}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------- 04 heritage + price growth */

function PriceGrowthChart() {
  const W = 520;
  const H = 240;
  const pad = { t: 24, r: 20, b: 34, l: 20 };
  const max = Math.max(...PRICE_GROWTH.map((d) => d.pct)) * 1.15;
  const min = 0;
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (iw * i) / (PRICE_GROWTH.length - 1);
  const y = (v: number) => pad.t + ih - (ih * (v - min)) / (max - min);
  const line = PRICE_GROWTH.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(d.pct)}`).join(" ");
  const area = `${line} L ${x(PRICE_GROWTH.length - 1)} ${pad.t + ih} L ${x(0)} ${pad.t + ih} Z`;
  const grid = [0, max / 3, (2 * max) / 3, max];

  return (
    <div className="rounded-2xl border border-line bg-cream p-5 shadow-[0_30px_60px_-46px_rgba(43,35,26,0.55)] md:p-7">
      <div className="flex items-baseline justify-between">
        <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-espresso/50">
          Tỷ lệ tăng giá trung bình
        </p>
        <p className="font-display text-lg text-bronze-deep">4 năm gần nhất</p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label="Biểu đồ tỷ lệ tăng giá trung bình 4 năm gần nhất">
        <defs>
          <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9c7d61" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#9c7d61" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {grid.map((g, i) => (
          <line key={i} x1={pad.l} x2={W - pad.r} y1={y(g)} y2={y(g)} stroke="#e6d9be" strokeWidth="1" />
        ))}
        <path d={area} fill="url(#growthFill)" />
        <path d={line} fill="none" stroke="#9c7d61" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {PRICE_GROWTH.map((d, i) => (
          <g key={d.year}>
            <circle cx={x(i)} cy={y(d.pct)} r="4.5" fill="#faf6ee" stroke="#7a5f45" strokeWidth="2.5" />
            <text x={x(i)} y={y(d.pct) - 14} textAnchor="middle" className="fill-espresso font-sans" fontSize="15" fontWeight="600">
              +{d.pct}%
            </text>
            <text x={x(i)} y={H - 12} textAnchor="middle" className="fill-espresso/50 font-sans" fontSize="12">
              {d.year}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function HeritageBrand() {
  const stats = [
    { n: "18.000+", l: "Căn hộ đã bàn giao" },
    { n: "35+", l: "Dự án đã phát triển" },
    { n: "4,2 tỷ USD", l: "Tổng giá trị bán ra" },
    { n: "98%", l: "Tỷ lệ hấp thụ mở bán" },
  ];
  return (
    <section id="heritage" className="bg-sand/60">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 py-12 md:grid-cols-2 md:gap-12 md:px-10 md:py-20">
        <Reveal>
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-bronze">Di sản & uy tín</p>
          <h2 className="mt-2 font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
            Không chỉ là nơi để ở, mà là di sản để lại.
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/70">
            Hợp tác cùng những tên tuổi hàng đầu thế giới - Savills, SOM, WATG, HBA - Masterise đưa
            chuẩn mực sống hàng hiệu vào từng chi tiết, kiến tạo giá trị bền vững qua thời gian.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 90}>
                <p className="font-sans text-[34px] font-medium text-espresso md:text-[46px]">{s.n}</p>
                <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/50">{s.l}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <PriceGrowthChart />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- 06 conversion module */

function Conversion() {
  const options = [
    { k: "Bảng giá", body: "Nhận bảng giá và chính sách mới nhất" },
    { k: "Tài chính", body: "Tư vấn phương án vay và dòng tiền" },
    { k: "Xem nhà", body: "Đặt lịch tham quan căn hộ mẫu" },
    { k: "Tư vấn", body: "Trò chuyện 1:1 cùng chuyên viên" },
  ];
  const [choice, setChoice] = useState(0);
  const [lead, setLead] = useState({ name: "", phone: "", email: "" });
  const [phoneError, setPhoneError] = useState("");
  const [otpOpen, setOtpOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const prefillPhone = useCallback(
    (phone: string) => setLead((current) => ({ ...current, phone })),
    [],
  );
  useVerifiedPhonePrefill(prefillPhone);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^(0|\+84)\d{9}$/.test(lead.phone.trim())) {
      setPhoneError("Vui lòng nhập số điện thoại hợp lệ (10 số).");
      return;
    }
    setPhoneError("");
    if (getVerifiedPhone() === lead.phone.trim()) {
      setSubmitted(true);
    } else {
      setOtpOpen(true);
    }
  };

  return (
    <section id="convert" className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-16">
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
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-line bg-cream/80 p-8 text-center backdrop-blur">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-2xl text-cream">✓</span>
                <p className="mt-4 font-display text-2xl text-espresso">Đã xác minh và gửi yêu cầu!</p>
                <p className="mt-2 text-sm text-espresso/65">Chuyên viên Masterise sẽ liên hệ với bạn sớm nhất.</p>
              </div>
            ) : (
            <form
              onSubmit={submit}
              className="rounded-2xl border border-line bg-cream/80 p-6 shadow-[0_30px_60px_-40px_rgba(43,35,26,0.5)] backdrop-blur"
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-bronze">
                Tôi cần · {options[choice].k}
              </p>
              <div className="mt-5 space-y-3">
                <input
                  value={lead.name}
                  onChange={(event) => setLead((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Họ và tên"
                  className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/40 focus:border-bronze"
                />
                <div>
                  <input
                    value={lead.phone}
                    onChange={(event) => {
                      setLead((current) => ({ ...current, phone: event.target.value }));
                      setPhoneError("");
                    }}
                    placeholder="Số điện thoại"
                    inputMode="tel"
                    className={`w-full rounded-xl border bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/40 focus:border-bronze ${phoneError ? "border-red-400" : "border-line"}`}
                  />
                  {phoneError && <p className="mt-1 text-xs text-red-600">{phoneError}</p>}
                </div>
                <input
                  value={lead.email}
                  onChange={(event) => setLead((current) => ({ ...current, email: event.target.value }))}
                  placeholder="Email"
                  inputMode="email"
                  className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/40 focus:border-bronze"
                />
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
                <button type="submit" className="mt-1 w-full rounded-xl bg-espresso py-3.5 text-sm text-cream transition-all duration-300 hover:bg-bronze-deep">
                  Gửi yêu cầu - {options[choice].k}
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
        initialPhone={lead.phone}
        actionLabel="gửi yêu cầu tư vấn"
        onClose={() => setOtpOpen(false)}
        onVerified={() => {
          setOtpOpen(false);
          setSubmitted(true);
        }}
      />
    </section>
  );
}

/* ------------------------------------------------------------------- page */

const routeFromUrl = (): Route => {
  const p = new URLSearchParams(window.location.search);
  const listing = p.get("tin");
  if (listing) return { view: "listing", id: listing };
  const slug = p.get("du-an");
  if (slug) return { view: "project", slug };
  return { view: "home" };
};

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromUrl);

  const goToProject = (slug: string) => {
    setRoute({ view: "project", slug });
    window.history.pushState({ slug }, "", `?du-an=${slug}`);
    window.scrollTo({ top: 0 });
  };
  const goToListing = (id: string) => {
    setRoute({ view: "listing", id });
    window.history.pushState({ id }, "", `?tin=${id}`);
    window.scrollTo({ top: 0 });
  };
  const goHome = () => {
    setRoute({ view: "home" });
    window.history.pushState({}, "", window.location.pathname);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const onPop = () => {
      setRoute(routeFromUrl());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <NavContext.Provider value={{ goToProject, goToListing, goHome }}>
      {route.view === "project" ? (
        <ProjectDetailPage slug={route.slug} onBack={goHome} />
      ) : route.view === "listing" ? (
        <ListingDetailPage id={route.id} onBack={goHome} />
      ) : (
        <div id="top" className="min-h-screen bg-cream font-sans text-espresso">
          <Header />
          <main>
            <CollectionCarousel />
            <ListingSection
              listings={LISTINGS}
              title="Tin đăng nổi bật trên HouseNow"
              subtitle="Căn hộ bán và cho thuê tại các dự án Masterise — mỗi tin đều được HouseNow xác thực, kèm video thực tế và môi giới đồng hành."
            />
            <div id="community">
              <SocialProof />
            </div>
            <HeritageBrand />
            <Conversion />
          </main>
          <Footer />
          <StickyContactCTA formId="convert" />
        </div>
      )}
    </NavContext.Provider>
  );
}
