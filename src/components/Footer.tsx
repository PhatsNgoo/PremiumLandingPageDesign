export function Footer() {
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
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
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
                <a href="#top" className="transition-colors hover:text-champagne">{s}</a>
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
