import { useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import App from "./App"
import { Reveal } from "./components/Reveal"
import { IMG } from "./lib/site"

function DeveloperProfile() {
  return (
    <div id="developer-profile" className="bg-cream">
      <section className="pt-24 md:pt-32">
        <div className="mx-auto max-w-[1040px] px-0 sm:px-6 md:px-10">
          <Reveal delay={60}>
            <article className="overflow-hidden border-y border-line bg-cream sm:rounded-3xl sm:border sm:shadow-[0_30px_80px_-55px_rgba(43,35,26,0.65)]">
              <div className="relative h-[190px] overflow-hidden bg-champagne sm:h-[280px] md:h-[340px]">
                <img
                  src={IMG.towerB}
                  alt="Không gian kiến trúc Masterise Homes"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-cream/25 bg-ink/35 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-cream backdrop-blur md:left-6 md:top-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                  Hồ sơ chủ đầu tư
                </div>
                <p className="absolute bottom-4 right-4 text-[10px] uppercase tracking-[0.2em] text-cream/70 md:bottom-6 md:right-6">
                  Branded Living
                </p>
              </div>

              <div className="relative px-4 pb-6 sm:px-7 sm:pb-8 md:px-9">
                <div className="flex items-end justify-between gap-3">
                  <div className="-mt-11 flex h-[88px] w-[88px] items-center justify-center rounded-full border-[5px] border-cream bg-espresso text-cream shadow-lg sm:-mt-14 sm:h-28 sm:w-28">
                    <span className="font-display text-2xl tracking-[-0.04em] sm:text-3xl">
                      MH
                    </span>
                  </div>
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-sand/70 px-3 py-1.5 text-[11px] font-medium text-espresso/65">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden
                    >
                      <path d="M12 3 5 6v5c0 4.6 2.8 8.2 7 10 4.2-1.8 7-5.4 7-10V6l-7-3Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    HouseNow Profile
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-center gap-2">
                    <h1 className="font-display text-[32px] font-medium leading-none tracking-[-0.025em] text-espresso sm:text-4xl">
                      Masterise Homes
                    </h1>
                    <span
                      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze text-cream"
                      aria-label="Hồ sơ đã xác thực"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        aria-hidden
                      >
                        <path d="m6 12 4 4 8-9" />
                      </svg>
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] text-espresso/50">
                    @masterisehomes · Nhà phát triển bất động sản
                  </p>
                  <p className="mt-4 max-w-2xl text-[15px] leading-6 text-espresso/75">
                    Kiến tạo những không gian sống cao cấp với tư duy quốc tế,
                    thiết kế chỉn chu và trải nghiệm lấy con người làm trung
                    tâm.
                  </p>
                </div>

                <div className="mt-4 -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {[
                    "Bất động sản cao cấp",
                    "Branded residences",
                    "Việt Nam",
                  ].map((item) => (
                    <span
                      key={item}
                      className="shrink-0 rounded-full border border-line px-3 py-1.5 text-xs text-espresso/65"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-[1fr_auto] gap-2 sm:flex">
                  <a
                    href="#collection"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-espresso px-6 text-sm font-medium text-cream transition-colors hover:bg-bronze-deep sm:rounded-full"
                  >
                    Xem các dự án
                    <span aria-hidden>→</span>
                  </a>
                  <a
                    href="#developer-overview"
                    aria-label="Xem giới thiệu Masterise Homes"
                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line px-4 text-sm text-espresso transition-colors hover:border-bronze hover:bg-sand/40 sm:rounded-full sm:px-6"
                  >
                    <span className="hidden sm:inline">Giới thiệu</span>
                    <svg
                      className="sm:hidden"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v6M12 7.5v.5" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section
        id="developer-overview"
        className="scroll-mt-24 px-4 py-8 sm:px-6 md:px-10 md:py-12"
      >
        <Reveal>
          <div className="mx-auto max-w-[1040px] rounded-2xl border border-line bg-sand/45 p-5 sm:p-7 md:p-9">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-deep">
                  About
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                  Giới thiệu
                </h2>
              </div>
              <span className="rounded-full border border-line bg-cream/70 px-3 py-1.5 text-[11px] text-espresso/55">
                Masterise Homes
              </span>
            </div>

            <p className="mt-5 text-[15px] leading-7 text-espresso/75 md:max-w-3xl md:text-base">
              Masterise Homes phát triển những bộ sưu tập nhà ở cao cấp, nơi
              kiến trúc, tiện ích và cộng đồng được kết nối thành một trải
              nghiệm sống nhất quán và dài lâu.
            </p>
            <details className="group mt-2 md:hidden">
              <summary className="cursor-pointer list-none py-2 text-sm font-medium text-bronze-deep [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Xem thêm</span>
                <span className="hidden group-open:inline">Thu gọn</span>
              </summary>
              <p className="pb-3 text-[15px] leading-7 text-espresso/65">
                Trên HouseNow, bạn có thể xem dự án, tin đăng đã xác thực, video
                thực tế và kết nối với chuyên viên phù hợp trong hệ sinh thái
                Masterise Homes.
              </p>
            </details>
            <p className="mt-3 hidden max-w-3xl text-[15px] leading-7 text-espresso/65 md:block">
              Trên HouseNow, bạn có thể xem dự án, tin đăng đã xác thực, video
              thực tế và kết nối với chuyên viên phù hợp trong hệ sinh thái
              Masterise Homes.
            </p>

            <dl className="mt-5 divide-y divide-line border-y border-line sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {[
                ["Lĩnh vực", "Bất động sản cao cấp"],
                ["Phạm vi", "Việt Nam"],
                ["Trên HouseNow", "Dự án · Tin đăng · Video"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 py-3 sm:block sm:px-5 sm:first:pl-0 sm:last:pr-0"
                >
                  <dt className="text-xs text-espresso/45">{label}</dt>
                  <dd className="text-right text-sm font-medium text-espresso/75 sm:mt-1 sm:text-left">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

function IntroPortal({ root }: { root: HTMLDivElement | null }) {
  const [target, setTarget] = useState<HTMLElement | null>(null)

  useLayoutEffect(() => {
    if (!root) return
    const main = root.querySelector("main")
    if (!main) return

    const mount = document.createElement("div")
    mount.dataset.applicationIntro = "true"
    main.prepend(mount)
    setTarget(mount)

    return () => {
      setTarget(null)
      mount.remove()
    }
  }, [root])

  return target ? createPortal(<DeveloperProfile />, target) : null
}

export default function ApplicationPage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [root, setRoot] = useState<HTMLDivElement | null>(null)

  useLayoutEffect(() => setRoot(rootRef.current), [])

  return (
    <div ref={rootRef}>
      <App />
      <IntroPortal root={root} />
    </div>
  )
}
