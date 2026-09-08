import { useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import App from "./App"
import { IMG } from "./lib/site"

type MasonryItem = {
  image: string
  label: string
  meta: string
  height: string
}

const columns: MasonryItem[][] = [
  [
    {
      image: IMG.towerA,
      label: "Lumière Riverside",
      meta: "TP. Thủ Đức",
      height: "h-56 sm:h-72",
    },
    {
      image: IMG.interiorC,
      label: "Không gian sống",
      meta: "Video tour",
      height: "h-40 sm:h-52",
    },
    {
      image: IMG.pool,
      label: "Sky pool",
      meta: "Trải nghiệm",
      height: "h-52 sm:h-64",
    },
    {
      image: IMG.towerC,
      label: "Masteri Collection",
      meta: "Hà Nội",
      height: "h-64 sm:h-80",
    },
  ],
  [
    {
      image: IMG.heroInterior,
      label: "Branded Living",
      meta: "Interior",
      height: "h-44 sm:h-56",
    },
    {
      image: IMG.heroTower,
      label: "Ocean Crest",
      meta: "Lumière Series",
      height: "h-72 sm:h-96",
    },
    {
      image: IMG.interiorA,
      label: "Căn hộ mẫu",
      meta: "Khám phá 360°",
      height: "h-48 sm:h-64",
    },
    {
      image: IMG.towerB,
      label: "The Global City",
      meta: "TP.HCM",
      height: "h-52 sm:h-72",
    },
  ],
  [
    {
      image: IMG.towerD,
      label: "Biểu tượng mới",
      meta: "Đang mở bán",
      height: "h-60 sm:h-80",
    },
    {
      image: IMG.interiorB,
      label: "Sống tinh tuyển",
      meta: "Masterise Homes",
      height: "h-44 sm:h-56",
    },
    {
      image: IMG.pool,
      label: "Resort tại gia",
      meta: "Lifestyle",
      height: "h-56 sm:h-72",
    },
    {
      image: IMG.interiorC,
      label: "Bộ sưu tập nhà",
      meta: "HouseNow",
      height: "h-48 sm:h-60",
    },
  ],
]

function MasonryTile({ item }: { item: MasonryItem }) {
  return (
    <article
      className={`group relative shrink-0 overflow-hidden rounded-2xl bg-espresso ${item.height}`}
    >
      <img
        src={item.image}
        alt={item.label}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-3 text-cream sm:p-4">
        <p className="text-[9px] uppercase tracking-[0.16em] text-cream/60">
          {item.meta}
        </p>
        <h2 className="mt-0.5 font-display text-base leading-tight sm:text-xl">
          {item.label}
        </h2>
      </div>
    </article>
  )
}

function V1MasonryHero() {
  return (
    <section className="relative h-[92svh] min-h-[660px] overflow-hidden bg-ink text-cream md:h-[96svh] md:min-h-[720px]">
      <div className="absolute -inset-x-[18%] -top-40 bottom-0 grid grid-cols-3 gap-2.5 opacity-90 sm:-inset-x-[8%] sm:gap-4 lg:inset-x-0 lg:grid-cols-4">
        {columns.map((items, columnIndex) => (
          <div
            key={columnIndex}
            className={`flex min-w-0 flex-col gap-2.5 sm:gap-4 ${
              columnIndex === 1 ? "v1-flow-down" : "v1-flow-up"
            }`}
            style={{ animationDuration: `${30 + columnIndex * 5}s` }}
          >
            {[...items, ...items, ...items].map((item, itemIndex) => (
              <MasonryTile key={`${columnIndex}-${itemIndex}`} item={item} />
            ))}
          </div>
        ))}
        <div
          className="v1-flow-down hidden min-w-0 flex-col gap-4 lg:flex"
          style={{ animationDuration: "42s" }}
        >
          {[...columns[1], ...columns[1], ...columns[1]].map(
            (item, itemIndex) => (
              <MasonryTile key={`desktop-${itemIndex}`} item={item} />
            ),
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/5 to-ink/95" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/80 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1240px] px-5 pb-7 sm:px-8 sm:pb-10 md:px-10 md:pb-12">
        <div className="flex items-end justify-between gap-5">
          <div className="max-w-2xl rounded-[28px] border border-cream/15 bg-ink/65 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-md sm:p-7">
            <h1
              aria-label="Nâng tầm trải nghiệm sống bền vững"
              className="font-display text-[clamp(1.5rem,7.5vw,4rem)] font-normal leading-[0.98] tracking-[-0.03em] text-cream"
            >
              <span aria-hidden className="block whitespace-nowrap">
                Nâng tầm trải nghiệm
              </span>
              <span aria-hidden className="block whitespace-nowrap">
                sống bền vững
              </span>
            </h1>
            <p className="mt-4 max-w-md text-[14px] leading-6 text-cream/85 sm:text-base">
              Lướt qua dự án, không gian, video và những câu chuyện thật trong
              hệ sinh thái Masterise Homes.
            </p>
            <div className="mt-5 flex max-w-full gap-2 overflow-hidden">
              {["Dự án", "Tin đăng", "Video", "Cộng đồng"].map((item) => (
                <span
                  key={item}
                  className="shrink-0 rounded-full border border-cream/25 bg-cream/15 px-3 py-1.5 text-[11px] text-cream/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <a
            href="#collection"
            aria-label="Bắt đầu khám phá"
            className="mb-1 hidden h-16 w-16 shrink-0 items-center justify-center rounded-full bg-champagne text-2xl text-espresso transition-transform hover:-translate-y-1 sm:flex"
          >
            ↓
          </a>
        </div>
        <a
          href="#collection"
          className="mt-5 flex min-h-12 w-full items-center justify-between rounded-full bg-champagne px-5 text-sm font-medium text-espresso sm:hidden"
        >
          Bắt đầu khám phá
          <span aria-hidden>↓</span>
        </a>
      </div>
    </section>
  )
}

function V1HeroPortal({ root }: { root: HTMLDivElement | null }) {
  const [target, setTarget] = useState<HTMLElement | null>(null)

  useLayoutEffect(() => {
    if (!root) return
    let mount: HTMLDivElement | null = null

    const sync = () => {
      const collection = root.querySelector("#collection")
      const homeMain = collection?.closest("main")
      if (!homeMain) {
        mount?.remove()
        mount = null
        setTarget(null)
        return
      }
      if (mount?.parentElement === homeMain) return
      mount?.remove()
      mount = document.createElement("div")
      mount.dataset.v1Hero = "true"
      homeMain.prepend(mount)
      setTarget(mount)
    }

    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mount?.remove()
    }
  }, [root])

  return target ? createPortal(<V1MasonryHero />, target) : null
}

export default function V1Page() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [root, setRoot] = useState<HTMLDivElement | null>(null)

  useLayoutEffect(() => setRoot(rootRef.current), [])

  return (
    <div ref={rootRef}>
      <App />
      <V1HeroPortal root={root} />
    </div>
  )
}
