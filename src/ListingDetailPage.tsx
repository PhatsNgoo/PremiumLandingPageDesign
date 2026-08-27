import { useEffect, useRef, useState } from "react";
import { Reveal } from "./components/Reveal";
import { Footer } from "./components/Footer";
import { LeadForm } from "./components/LeadForm";
import { ListingSection } from "./components/ListingSection";
import { StickyContactCTA } from "./components/StickyContactCTA";
import { VerifiedCallButton } from "./components/OtpVerificationModal";
import { useNav } from "./lib/nav";
import { getListing, agentForListing, LISTINGS, type Listing } from "./lib/listings";

/* ------------------------------------------------------------------ header */

function ListingHeader({ onBack }: { onBack: () => void }) {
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
        <button
          onClick={onBack}
          className="flex items-center gap-1 font-sans text-sm text-espresso/70 transition-colors hover:text-espresso"
        >
          <span aria-hidden>←</span> Tất cả tin đăng
        </button>
      </div>
    </header>
  );
}

/* ----------------------------------------------------------------- gallery */

function ListingGallery({ images, title }: { images: string[]; title: string }) {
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
                <img src={src} alt={`${title} - hình ${i + 1}`} className="h-full w-full object-cover" draggable={false} />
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

/* ------------------------------------------------------------------- page */

export default function ListingDetailPage({ id, onBack }: { id: string; onBack: () => void }) {
  const nav = useNav();
  const l: Listing = getListing(id) ?? LISTINGS[0];
  const agent = agentForListing(l);
  const facts = [
    { l: "Diện tích", v: `${l.area} m²` },
    { l: "Phòng ngủ", v: `${l.bedrooms} PN` },
    { l: "Phòng tắm", v: `${l.bathrooms} WC` },
    { l: "Tầng", v: l.floor },
    { l: "Hướng ban công", v: l.direction },
    { l: "Tầm nhìn", v: l.view },
  ];
  const similar = LISTINGS.filter((x) => x.id !== l.id && x.deal === l.deal).slice(0, 6);

  const toForm = () => document.getElementById("lead")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="min-h-screen bg-cream font-sans text-espresso">
      <ListingHeader onBack={onBack} />
      <main>
        <ListingGallery images={l.images} title={l.title} />

        {/* main info */}
        <section className="mx-auto max-w-[1240px] px-6 pb-6 pt-8 md:px-10 md:pt-12">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-espresso px-3 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-cream">
                  {l.deal}
                </span>
                {l.tag && (
                  <span className="rounded-full bg-champagne px-3 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-espresso">
                    {l.tag}
                  </span>
                )}
                {l.verified && (
                  <span className="flex items-center gap-1 rounded-full border border-line px-3 py-1 font-sans text-[10px] uppercase tracking-[0.12em] text-bronze-deep">
                    <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-bronze text-[8px] text-cream">✓</span>
                    HouseNow xác thực
                  </span>
                )}
              </div>
              <h1 className="mt-4 max-w-2xl font-display text-[30px] font-light leading-[1.12] tracking-[-0.01em] text-espresso sm:text-[40px]">
                {l.title}
              </h1>
              <button
                onClick={() => nav.goToProject(l.projectSlug)}
                className="mt-3 inline-flex items-center gap-1.5 font-sans text-sm text-espresso/70 transition-colors hover:text-bronze-deep"
              >
                <span aria-hidden>◍</span> {l.projectName} · {l.location} <span aria-hidden>→</span>
              </button>

              <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.l}>
                    <dt className="font-sans text-[11px] uppercase tracking-[0.14em] text-espresso/45">{f.l}</dt>
                    <dd className="mt-1 font-display text-lg text-espresso">{f.v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <h2 className="font-display text-2xl text-espresso">Mô tả</h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-espresso/70">{l.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {l.highlights.map((h) => (
                    <span key={h} className="rounded-full border border-line bg-cream px-4 py-2 font-sans text-sm text-espresso/75">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* price + agent card */}
            <Reveal delay={120}>
              <div className="lg:sticky lg:top-24">
                <div className="rounded-2xl border border-line bg-cream p-6 shadow-[0_30px_60px_-46px_rgba(43,35,26,0.55)]">
                  <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-espresso/50">
                    {l.deal === "Bán" ? "Giá bán" : "Giá thuê"}
                  </p>
                  <p className="font-display text-4xl text-bronze-deep">{l.price}</p>
                  {l.pricePerSqm && <p className="mt-1 font-sans text-sm text-espresso/55">≈ {l.pricePerSqm}</p>}

                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-6">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-sand">
                      <img src={agent.image} alt={agent.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="font-display text-lg text-espresso">{agent.name}</p>
                        <span title="Đã xác thực" className="flex h-4 w-4 items-center justify-center rounded-full bg-bronze text-[9px] text-cream">✓</span>
                      </div>
                      <p className="text-xs text-espresso/60">★ {agent.rating} · {agent.deals}</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <VerifiedCallButton
                      phone={agent.phone}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-espresso py-3.5 text-sm text-cream transition-colors hover:bg-bronze-deep"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      Gọi môi giới
                    </VerifiedCallButton>
                    <div className="flex gap-2.5">
                      <a
                        href={`https://zalo.me/${agent.zalo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-full border border-line py-3 text-center text-sm text-espresso transition-colors hover:border-bronze"
                      >
                        Zalo
                      </a>
                      <button
                        onClick={toForm}
                        className="flex-1 rounded-full border border-line py-3 text-center text-sm text-espresso transition-colors hover:border-bronze"
                      >
                        Đăng ký tư vấn
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 text-center text-[11px] text-espresso/45">Đăng {l.postedAt} · qua HouseNow</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {similar.length > 0 && (
          <ListingSection
            listings={similar}
            eyebrow="HouseNow · Gợi ý"
            title="Tin đăng tương tự"
            subtitle="Những căn hộ cùng nhu cầu, đã được HouseNow xác thực."
          />
        )}

        <LeadForm
          id="lead"
          title={`Quan tâm ${l.projectName}?`}
          subtitle="Để lại thông tin, môi giới HouseNow sẽ gửi bảng giá, video thực tế và tư vấn phương án phù hợp trong vòng 15 phút."
        />
      </main>
      <Footer />
      <StickyContactCTA formId="lead" phone={agent.phone} />
    </div>
  );
}
