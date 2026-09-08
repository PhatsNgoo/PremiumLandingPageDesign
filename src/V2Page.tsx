import { useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import App from "./App"
import { IMG } from "./lib/site"

type RailItem = {
  image: string
  label: string
  meta: string
  width: string
}

const rails: RailItem[][] = [
  [
    {
      image: IMG.towerA,
      label: "Lumière Riverside",
      meta: "TP. Thủ Đức",
      width: "w-52 sm:w-72",
    },
    {
      image: IMG.heroInterior,
      label: "Branded Living",
      meta: "Interior",
      width: "w-72 sm:w-96",
    },
    {
      image: IMG.towerC,
      label: "Masteri Collection",
      meta: "Hà Nội",
      width: "w-48 sm:w-64",
    },
    {
      image: IMG.pool,
      label: "Sky Pool",
      meta: "Lifestyle",
      width: "w-64 sm:w-80",
    },
  ],
  [
    {
      image: IMG.interiorA,
      label: "Căn hộ mẫu",
      meta: "Khám phá 360°",
      width: "w-72 sm:w-[28rem]",
    },
    {
      image: IMG.heroTower,
      label: "Ocean Crest",
      meta: "Lumière Series",
      width: "w-48 sm:w-64",
    },
    {
      image: IMG.towerB,
      label: "The Global City",
      meta: "TP.HCM",
      width: "w-64 sm:w-96",
    },
    {
      image: IMG.interiorB,
      label: "Sống tinh tuyển",
      meta: "Masterise Homes",
      width: "w-56 sm:w-72",
    },
  ],
  [
    {
      image: IMG.towerD,
      label: "Biểu tượng mới",
      meta: "Đang mở bán",
      width: "w-48 sm:w-64",
    },
    {
      image: IMG.interiorC,
      label: "Không gian sống",
      meta: "Video tour",
      width: "w-72 sm:w-96",
    },
    {
      image: IMG.pool,
      label: "Resort tại gia",
      meta: "Trải nghiệm",
      width: "w-64 sm:w-80",
    },
    {
      image: IMG.towerA,
      label: "Bộ sưu tập dự án",
      meta: "HouseNow",
      width: "w-52 sm:w-72",
    },
  ],
]

const v3LocalImages = [
  [
    "/v3-images/tower-a.jpg",
    "/v3-images/hero-interior.jpg",
    "/v3-images/tower-c.jpg",
    "/v3-images/pool.jpg",
  ],
  [
    "/v3-images/interior-a.jpg",
    "/v3-images/hero-tower.jpg",
    "/v3-images/tower-b.jpg",
    "/v3-images/interior-b.jpg",
  ],
  [
    "/v3-images/tower-d.jpg",
    "/v3-images/interior-c.jpg",
    "/v3-images/pool.jpg",
    "/v3-images/tower-a.jpg",
  ],
]

function RailTile({ item, eager = false }: { item: RailItem; eager?: boolean }) {
  return (
    <article
      className={`group relative h-full shrink-0 overflow-hidden rounded-2xl bg-espresso ${item.width}`}
    >
      <img
        src={item.image}
        alt={item.label}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        draggable={false}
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

export function V2HorizontalHero({ textPanel = true, localImages = false }: {
  textPanel?: boolean
  localImages?: boolean
} = {}) {
  const activeRails = localImages
    ? rails.map((items, railIndex) =>
        items.map((item, itemIndex) => ({
          ...item,
          image: v3LocalImages[railIndex][itemIndex],
        })),
      )
    : rails

  return (
    <section className="relative h-[92svh] min-h-[660px] overflow-hidden bg-ink text-cream md:h-[96svh] md:min-h-[720px]">
      <div className="absolute inset-x-0 -top-12 bottom-0 flex flex-col gap-2.5 py-2 opacity-90 sm:gap-4">
        {activeRails.map((items, railIndex) => (
          <div
            key={railIndex}
            className={`flex min-h-0 flex-1 gap-2.5 sm:gap-4 ${
              railIndex === 1 ? "v2-flow-right" : "v2-flow-left"
            }`}
            style={{ animationDuration: `${34 + railIndex * 6}s` }}
          >
            {[...items, ...items, ...items].map((item, itemIndex) => (
              <RailTile
                key={`${railIndex}-${itemIndex}`}
                item={item}
                eager={localImages}
              />
            ))}
          </div>
        ))}
      </div>

      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${
          textPanel
            ? "from-ink/45 via-ink/5 to-ink/95"
            : "from-ink/45 via-ink/15 to-ink"
        }`}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/80 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1240px] px-5 pb-7 sm:px-8 sm:pb-10 md:px-10 md:pb-12">
        <div className="flex items-end justify-between gap-5">
          <div
            className={
              textPanel
                ? "max-w-2xl rounded-[28px] border border-cream/15 bg-ink/65 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-md sm:p-7"
                : "max-w-2xl"
            }
          >
            <h1
              className="font-display text-[42px] font-light leading-[0.98] tracking-[-0.03em] text-cream sm:text-6xl md:text-7xl"
              style={
                textPanel
                  ? undefined
                  : {
                      textShadow:
                        "0 4px 28px rgba(0, 0, 0, 0.95), 0 1px 3px rgba(0, 0, 0, 0.9)",
                    }
              }
            >
              Lướt ngang qua
              <br />
              những chuẩn sống mới.
            </h1>
            <p
              className="mt-4 max-w-md text-[14px] leading-6 text-cream/90 sm:text-base"
              style={
                textPanel
                  ? undefined
                  : { textShadow: "0 2px 14px rgba(0, 0, 0, 1)" }
              }
            >
              Một dòng chảy liên tục của dự án, không gian, video và trải nghiệm
              từ Masterise Homes.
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

function V2HeroPortal({ root }: { root: HTMLDivElement | null }) {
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
      mount.dataset.v2Hero = "true"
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

  return target ? createPortal(<V2HorizontalHero />, target) : null
}

export default function V2Page() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [root, setRoot] = useState<HTMLDivElement | null>(null)

  useLayoutEffect(() => setRoot(rootRef.current), [])

  return (
    <div ref={rootRef}>
      <App />
      <V2HeroPortal root={root} />
    </div>
  )
}
