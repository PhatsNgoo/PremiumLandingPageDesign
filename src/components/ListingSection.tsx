import { Reveal } from "./Reveal";
import { useNav } from "../lib/nav";
import { agentForListing, type Listing } from "../lib/listings";

function ListingCard({ l }: { l: Listing }) {
  const nav = useNav();
  const agent = agentForListing(l);
  return (
    <button
      type="button"
      onClick={() => nav.goToListing(l.id)}
      className="group flex h-full w-[82%] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-line bg-cream text-left shadow-[0_24px_50px_-44px_rgba(43,35,26,0.6)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(43,35,26,0.6)] sm:w-[52%] lg:w-[31%]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-champagne">
        <img
          src={l.images[0]}
          alt={l.title}
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-espresso px-3 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-cream">
            {l.deal}
          </span>
          {l.tag && (
            <span className="rounded-full bg-cream/90 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-bronze-deep">
              {l.tag}
            </span>
          )}
        </div>
        {l.verified && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-cream/90 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.12em] text-espresso backdrop-blur">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-bronze text-[8px] text-cream">✓</span>
            HouseNow xác thực
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-2xl text-bronze-deep">{l.price}</p>
        <h3 className="mt-1 line-clamp-2 font-display text-lg leading-snug text-espresso">{l.title}</h3>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[13px] text-espresso/60">
          <span>{l.bedrooms} PN</span>
          <span aria-hidden>·</span>
          <span>{l.bathrooms} WC</span>
          <span aria-hidden>·</span>
          <span>{l.area} m²</span>
        </p>
        <p className="mt-1 font-sans text-[12px] text-espresso/50">{l.location}</p>

        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 overflow-hidden rounded-full bg-sand">
              <img src={agent.image} alt={agent.name} className="h-full w-full object-cover" />
            </span>
            <span className="font-sans text-[12px] text-espresso/60">{l.postedAt}</span>
          </div>
          <span className="font-sans text-sm text-bronze transition-transform duration-300 group-hover:translate-x-1">
            Xem tin →
          </span>
        </div>
      </div>
    </button>
  );
}

export function ListingSection({
  listings,
  eyebrow = "HouseNow · Tin đăng",
  title = "Tin đăng nổi bật",
  subtitle,
}: {
  listings: Listing[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  if (!listings.length) return null;
  return (
    <section id="listings" className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-20">
      <Reveal delay={80}>
        <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-bronze">{eyebrow}</p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl font-light leading-[1.05] text-espresso md:text-5xl">
          {title}
        </h2>
        {subtitle && <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-espresso/65">{subtitle}</p>}
      </Reveal>

      <div className="mt-8 -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:-mx-10 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {listings.map((l) => (
          <ListingCard key={l.id} l={l} />
        ))}
      </div>
    </section>
  );
}
