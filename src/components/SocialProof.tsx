import { useState } from "react";
import { Reveal } from "./Reveal";
import { IMG, SOCIAL, AGENTS } from "../lib/site";
import { VideoFeed, type FeedItem } from "./VideoFeed";

const COVERS = [
  IMG.interiorC, IMG.pool, IMG.interiorA, IMG.heroInterior, IMG.interiorB, IMG.towerB,
  IMG.pool, IMG.interiorA, IMG.interiorC, IMG.towerD, IMG.interiorB, IMG.pool,
];
const RATIOS = ["aspect-[4/5]", "aspect-[9/16]", "aspect-[1/1]", "aspect-[9/16]", "aspect-[4/5]", "aspect-[1/1]"];

export function SocialProof({ compact = false, formId = "convert" }: { compact?: boolean; formId?: string }) {
  const types = ["Tất cả", ...Array.from(new Set(SOCIAL.map((s) => s.type)))];
  const [type, setType] = useState("Tất cả");
  const visible = type === "Tất cả" ? SOCIAL : SOCIAL.filter((s) => s.type === type);

  const [feed, setFeed] = useState<number | null>(null);
  const feedItems: FeedItem[] = visible.map((s, i) => ({
    handle: s.handle,
    title: s.title,
    tag: s.tag,
    views: s.views,
    likes: s.likes,
    cover: COVERS[i % COVERS.length],
    phone: AGENTS[i % AGENTS.length].phone,
  }));
  const toForm = () =>
    document.getElementById(formId)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section className={`mx-auto max-w-[1240px] px-6 md:px-10 ${compact ? "py-8 md:py-14" : "py-8 md:py-12"}`}>
      <Reveal delay={80}>
        <h2 className="font-display text-4xl font-light text-espresso md:text-5xl">Cộng đồng đang nói gì.</h2>
        <p className="mt-3 text-sm text-espresso/60">
          Video, review và trải nghiệm thực tế từ cư dân, KOC và Câu lạc bộ Ngôi sao.
        </p>
      </Reveal>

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
            <button
              type="button"
              onClick={() => setFeed(i)}
              className={`group relative block w-full text-left ${RATIOS[i % RATIOS.length]} overflow-hidden rounded-2xl bg-espresso`}
            >
              <img
                src={COVERS[i % COVERS.length]}
                alt={s.title}
                className="h-full w-full object-cover opacity-95 transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/25" />

              <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-espresso">
                {s.tag}
              </span>
              <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ink/45 px-2.5 py-1 text-[11px] text-cream backdrop-blur">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                {s.views}
              </span>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/25 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-cream/40">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#faf6ee">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>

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
            </button>
          </Reveal>
        ))}
      </div>

      {feed !== null && (
        <VideoFeed
          items={feedItems}
          startIndex={feed}
          onClose={() => setFeed(null)}
          onConsult={toForm}
        />
      )}
    </section>
  );
}
