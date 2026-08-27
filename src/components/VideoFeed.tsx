import { useEffect, useRef, useState } from "react";
import { VerifiedCallButton } from "./OtpVerificationModal";

export type FeedItem = {
  handle: string;
  title: string;
  tag: string;
  views: string;
  likes: string;
  cover: string;
  phone?: string;
};

/**
 * Trình xem video dọc kiểu TikTok: chạm mở, vuốt/scroll xuống video kế tiếp.
 * Mỗi video có CTA: gọi môi giới, đăng ký tư vấn và chia sẻ.
 */
export function VideoFeed({
  items,
  startIndex = 0,
  onClose,
  onConsult,
}: {
  items: FeedItem[];
  startIndex?: number;
  onClose: () => void;
  onConsult: () => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(startIndex);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [toast, setToast] = useState("");

  useEffect(() => {
    const box = scroller.current;
    if (!box) return;
    box.scrollTo({ top: startIndex * box.clientHeight });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [startIndex, onClose]);

  const onScroll = () => {
    const box = scroller.current;
    if (!box) return;
    setActive(Math.round(box.scrollTop / box.clientHeight));
  };

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2200);
  };

  const share = async (it: FeedItem) => {
    const shareData = {
      title: it.title,
      text: `${it.title} · ${it.handle}`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard?.writeText(shareData.url);
      flash("Đã sao chép liên kết");
    } catch {
      flash("Đã sao chép liên kết");
    }
  };

  return (
    <div className="fixed inset-0 z-[70] bg-ink" role="dialog" aria-modal="true">
      {/* thanh trên */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-4">
        <span className="pointer-events-auto rounded-full bg-cream/15 px-3 py-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-cream backdrop-blur">
          HouseNow · Video
        </span>
        <button
          onClick={onClose}
          aria-label="Đóng"
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur transition-colors hover:bg-cream/25"
        >
          ✕
        </button>
      </div>

      <div
        ref={scroller}
        onScroll={onScroll}
        className="h-full snap-y snap-mandatory overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((it, i) => {
          const isLiked = liked[i];
          return (
            <section
              key={`${it.title}-${i}`}
              className="relative flex h-full w-full shrink-0 snap-start snap-always items-end justify-center overflow-hidden"
            >
              <img
                src={it.cover}
                alt={it.title}
                className="absolute inset-0 h-full w-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/40" />

              {/* nút play giả lập */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream/15 backdrop-blur-sm">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="#faf6ee">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>

              {/* action rail bên phải */}
              <div className="absolute bottom-32 right-3 z-10 flex flex-col items-center gap-5 text-cream sm:bottom-28">
                <button
                  onClick={() => setLiked((m) => ({ ...m, [i]: !m[i] }))}
                  className="flex flex-col items-center gap-1"
                  aria-label="Thích"
                >
                  <span className={`flex h-12 w-12 items-center justify-center rounded-full backdrop-blur transition-colors ${isLiked ? "bg-bronze" : "bg-cream/15"}`}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21s-7.5-4.6-10-9.2C.4 8.5 2 5 5.3 5c2 0 3.3 1.2 4.7 3 1.4-1.8 2.7-3 4.7-3C18 5 19.6 8.5 22 11.8 19.5 16.4 12 21 12 21z" />
                    </svg>
                  </span>
                  <span className="text-[11px]">{it.likes}</span>
                </button>
                <button onClick={() => share(it)} className="flex flex-col items-center gap-1" aria-label="Chia sẻ">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream/15 backdrop-blur transition-colors hover:bg-cream/25">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
                    </svg>
                  </span>
                  <span className="text-[11px]">Chia sẻ</span>
                </button>
              </div>

              {/* thông tin + CTA */}
              <div className="relative z-10 w-full max-w-lg px-5 pb-8">
                <div className="flex items-center gap-2 text-cream">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-champagne text-[12px] font-semibold text-espresso">
                    {it.handle.replace("@", "").charAt(0).toUpperCase()}
                  </span>
                  <span className="font-sans text-sm text-cream/90">{it.handle}</span>
                  <span className="rounded-full bg-cream/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] backdrop-blur">
                    {it.tag}
                  </span>
                </div>
                <p className="mt-3 font-display text-lg leading-snug text-cream">{it.title}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <VerifiedCallButton
                    phone={it.phone ?? "0901234567"}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cream px-4 py-3 text-sm font-medium text-espresso transition-transform hover:-translate-y-0.5"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    Gọi môi giới
                  </VerifiedCallButton>
                  <button
                    onClick={() => {
                      onClose();
                      onConsult();
                    }}
                    className="flex flex-1 items-center justify-center rounded-full bg-bronze px-4 py-3 text-sm font-medium text-cream transition-transform hover:-translate-y-0.5"
                  >
                    Đăng ký tư vấn
                  </button>
                </div>
              </div>

              {/* gợi ý cuộn tiếp */}
              {i === active && i < items.length - 1 && (
                <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 animate-bounce text-cream/60">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              )}
            </section>
          );
        })}
      </div>

      {toast && (
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-30 -translate-x-1/2 rounded-full bg-cream px-4 py-2 text-sm text-espresso shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
